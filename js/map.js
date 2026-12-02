const mapButton = document.querySelector("#map-toggle"); // Grab the button that opens or hides the map.
const mapTemplate = document.querySelector("#map-template"); // Find the stored iframe. A template won't load it yet.
const mapView = document.querySelector("#map-view"); // This box holds either the preview or the live map.
const mapPreview = document.querySelector("#map-preview"); // Find the picture wrapper so its SVG and PNG choices can be hidden together.

mapButton.hidden = false; // Show the button now that the script can handle a click.
mapButton.addEventListener("click", () => { // Let the visitor choose when the map makes its first request.
    const frame = mapView.querySelector("iframe"); // Check whether the live map is already in the box.

    if (frame) { // If the map is open, this click should close it.
        frame.remove(); // Take the iframe off the page instead of just hiding it.
        mapPreview.hidden = false; // Bring the local illustration back.
        mapButton.textContent = "Load interactive map"; // Offer to load the map again next time.
        mapButton.setAttribute("aria-expanded", "false"); // Tell assistive technology the map is closed.
        return; // Stop here so we don't open it again on the same click.
    } // That handles the click when the map is already open.

    mapPreview.hidden = true; // Hide the illustration so it doesn't sit behind the map.
    mapView.append(mapTemplate.content.cloneNode(true)); // Copy the iframe from the template. This is when the map can start loading.
    mapButton.textContent = "Hide interactive map"; // Tell the visitor what the button will do on the next click.
    mapButton.setAttribute("aria-expanded", "true"); // Let screen readers know the map is open.
}); // End the open-or-close handler.

const weatherButton = document.querySelector("#weather-button"); // Find the button that starts a weather request.
const weatherStatus = document.querySelector("#weather-status"); // This line on the page tells visitors how the request is going.
const weatherResult = document.querySelector("#weather-result"); // Keep the result panel hidden until there's data to show.
const weatherTime = document.querySelector("#weather-time"); // Find the empty span that will hold the model's time element.
const weatherFields = [ // Match each API field with its place on the page and its unit.
    { key: "temperature_2m", element: document.querySelector("#temperature"), unit: "°C" }, // Put the model's air temperature in the Temperature card.
    { key: "apparent_temperature", element: document.querySelector("#apparent-temperature"), unit: "°C" }, // Show how warm or cold it feels in a separate card.
    { key: "wind_speed_10m", element: document.querySelector("#wind-speed"), unit: "km/h" }, // Show the wind speed in kilometres per hour.
    { key: "precipitation", element: document.querySelector("#precipitation"), unit: "mm" } // Show precipitation in millimetres.
]; // That's all four values we need from the API.

const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast"); // Use Open-Meteo's forecast endpoint for the current estimates.
weatherUrl.search = new URLSearchParams({ // Build the query without joining URL pieces by hand.
    latitude: "51.24746", // Use the trailhead latitude rather than asking for the visitor's location.
    longitude: "-115.49527", // Pair it with the longitude used by the map.
    current: weatherFields.map(({ key }) => key).join(","), // Ask for just the four values we'll display.
    timezone: "America/Edmonton" // Use Alberta's local time for the model timestamp.
}); // The request URL is ready, but nothing has been sent yet.

const formatNumber = new Intl.NumberFormat("en-CA", { maximumFractionDigits: 1 }); // Show at most one decimal place using Canadian English formatting.

async function fetchCurrentWeather() { // Keep network and data checks separate from the page updates.
    const controller = new AbortController(); // Give the request a way to be cancelled.
    const timeout = setTimeout(() => controller.abort(), 8000); // Give up after eight seconds instead of waiting indefinitely.

    try { // Network errors and bad responses go to the same fallback.
        const response = await fetch(weatherUrl, { // Ask for the latest weather estimate and wait for a response.
            signal: controller.signal, // Connect the request to the timeout's cancel signal.
            credentials: "omit", // Don't send cookies or other credentials to the weather service.
            referrerPolicy: "no-referrer", // Leave this page's address out of the request.
            cache: "no-store" // Don't reuse a cached answer when the visitor asks for current weather.
        }); // The request has returned a response; check it before using it.

        if (!response.ok) throw new Error("The weather request failed."); // Fetch also returns for HTTP errors, so check that the server said OK.
        const { current } = await response.json(); // Read the current estimates from the JSON response.
        const hasNumbers = weatherFields.every(({ key }) => Number.isFinite(current?.[key])); // Check that every value we show is a finite number.
        const hasTime = typeof current?.time === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(current.time); // Expect a timestamp with the date, hour, and minute.
        if (!hasNumbers || !hasTime) throw new Error("Weather data was incomplete."); // Use the fallback if anything we need is missing or invalid.
        return current; // Give the button handler the current data after checking the values it needs.
    } finally { // Release the timer for both successful and failed requests.
        clearTimeout(timeout); // Don't let a finished request's timeout fire later.
    } // The network request is done.
} // End the weather fetch helper.

weatherButton.hidden = false; // Show the weather button once its click can be handled.
weatherButton.addEventListener("click", async () => { // Wait for a click before contacting the weather service.
    weatherButton.disabled = true; // Don't start a second request while this one is running.
    weatherResult.hidden = true; // Hide old values so they don't look like the latest result.
    weatherStatus.classList.remove("is-error"); // Clear the red styling from any previous error.
    weatherStatus.textContent = "Checking weather for Lake Minnewanka…"; // Let the visitor know we're waiting for the weather service.

    try { // Only show the cards if the fetch helper returns usable data.
        const current = await fetchCurrentWeather(); // Get the four validated readings and the model time.
        for (const { key, element, unit } of weatherFields) { // Fill in the cards only after all four values pass the check.
            element.textContent = formatNumber.format(current[key]) + " " + unit; // Put the number and unit on the page as plain text.
        } // All four cards now have a value.

        const modelTime = document.createElement("time"); // Create the semantic time element once we have a real timestamp.
        modelTime.dateTime = current.time; // Keep the original timestamp in the machine-readable attribute.
        modelTime.textContent = current.time.replace("T", " "); // Use a space instead of the T so the time is easier to read.
        weatherTime.replaceChildren(modelTime); // Replace the old timestamp in one update, without interpreting HTML.
        weatherResult.hidden = false; // Show the weather cards now that they're ready.
        weatherStatus.textContent = "Weather estimates are ready."; // Update the status so visitors know the request succeeded.
    } catch { // Come here if the request times out, fails, or returns incomplete data.
        weatherStatus.classList.add("is-error"); // Use the red error style to make the fallback easy to spot.
        weatherStatus.textContent = "Live weather is unavailable right now. Try again or use the official Banff forecast link below."; // Offer a retry and point to the forecast link that's already on the page.
    } finally { // Do this cleanup whether or not the request worked.
        weatherButton.disabled = false; // Let the visitor ask for the weather again.
    } // Cleanup is finished.
}); // End the weather button handler.
