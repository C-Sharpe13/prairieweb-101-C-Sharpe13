const mapButton = document.querySelector("#map-toggle");
const mapTemplate = document.querySelector("#map-template");
const mapView = document.querySelector("#map-view");
const mapPreview = document.querySelector("#map-preview");

mapButton.hidden = false; // The regular map link also works without JavaScript.
mapButton.addEventListener("click", () => {
    const frame = mapView.querySelector("iframe");

    if (frame) {
        frame.remove();
        mapPreview.hidden = false;
        mapButton.textContent = "Load interactive map";
        mapButton.setAttribute("aria-expanded", "false");
        return;
    }

    mapPreview.hidden = true;
    mapView.append(mapTemplate.content.cloneNode(true)); // The external request only starts here.
    mapButton.textContent = "Hide interactive map";
    mapButton.setAttribute("aria-expanded", "true");
});

const weatherButton = document.querySelector("#weather-button");
const weatherStatus = document.querySelector("#weather-status");
const weatherResult = document.querySelector("#weather-result");
const weatherTime = document.querySelector("#weather-time");
const weatherFields = [
    { key: "temperature_2m", element: document.querySelector("#temperature"), unit: "°C" },
    { key: "apparent_temperature", element: document.querySelector("#apparent-temperature"), unit: "°C" },
    { key: "wind_speed_10m", element: document.querySelector("#wind-speed"), unit: "km/h" },
    { key: "precipitation", element: document.querySelector("#precipitation"), unit: "mm" }
];

const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
weatherUrl.search = new URLSearchParams({
    latitude: "51.24746", // Use the map's trailhead, not the visitor's location.
    longitude: "-115.49527",
    current: weatherFields.map(({ key }) => key).join(","),
    timezone: "America/Edmonton"
});

const formatNumber = new Intl.NumberFormat("en-CA", { maximumFractionDigits: 1 });

weatherButton.hidden = false;
weatherButton.addEventListener("click", async () => {
    weatherButton.disabled = true;
    weatherResult.hidden = true;
    weatherStatus.classList.remove("is-error");
    weatherStatus.textContent = "Checking weather for Lake Minnewanka…";

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000); // Don't leave visitors waiting on a stalled request.

    try {
        const response = await fetch(weatherUrl, {
            signal: controller.signal,
            credentials: "omit",
            referrerPolicy: "no-referrer",
            cache: "no-store"
        });

        if (!response.ok) throw new Error("The weather request failed.");
        const { current } = await response.json();
        const hasNumbers = weatherFields.every(({ key }) => Number.isFinite(current?.[key]));
        const hasTime = typeof current?.time === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(current.time);
        if (!hasNumbers || !hasTime) throw new Error("Weather data was incomplete.");

        for (const { key, element, unit } of weatherFields) {
            element.textContent = formatNumber.format(current[key]) + " " + unit; // Show the data as plain text.
        }

        weatherTime.dateTime = current.time;
        weatherTime.textContent = current.time.replace("T", " ");
        weatherResult.hidden = false;
        weatherStatus.textContent = "Weather estimates are ready.";
    } catch {
        weatherStatus.classList.add("is-error");
        weatherStatus.textContent = "Live weather is unavailable right now. Try again or use the official Banff forecast link below.";
    } finally {
        clearTimeout(timeout);
        weatherButton.disabled = false;
    }
});
