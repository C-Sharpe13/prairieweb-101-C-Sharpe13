const form = document.querySelector("#enquiry-form"); // Grab the form so we can handle typing and submission.
const formStatus = document.querySelector("#form-status"); // This is where the form shows errors or confirms success.
const submitButton = form.querySelector('[type="submit"]'); // Keep the demo disabled until its submit handler is ready.

const fields = [ // List the fields in the order visitors reach them.
    document.querySelector("#name"), // The visitor's name.
    document.querySelector("#email"), // The address they can be reached at.
    document.querySelector("#trail-length"), // The length they pick from the menu.
    document.querySelector("#message") // The question they want to ask.
]; // That’s all four fields.

const timers = new Map(); // Each field gets its own timer, so typing in one won't cancel another.
const isLocalPreview = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname); // Print sample JSON only when the page is served from this computer's local address.

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // A basic email check: look for an @ and a dot in the domain.
const allowedTrailLengths = new Set(["short", "medium", "long"]); // These are the three values the dropdown can submit.

function getErrorMessage(field) { // Give back a message for a bad value, or an empty string if it's fine.
    const value = field.value.trim(); // A field with just spaces should count as empty.

    switch (field.name) { // Use the HTML name to tell which field we're checking.
        case "name": // A name only needs to be non-blank.
            return value === "" // Is anything left after trimming?
                ? "Enter your name." // If not, ask for a name.
                : ""; // A non-blank name is fine.

        case "email": // Check that the email is present and looks like an address.
            if (value === "") { // Start by checking whether they entered anything.
                return "Enter your email address."; // Give a specific message when the field is empty.
            } // Now we know there's something to check.

            return emailPattern.test(value) // Does it look like an email address?
                ? "" // If so, there's nothing to fix.
                : "Enter a valid email address, such as name@example.com."; // Otherwise, show an example of the expected format.

        case "trailLength": // The dropdown must have a real choice selected.
            return allowedTrailLengths.has(value) // Look for the selected value in the list of allowed lengths.
                ? "" // A listed length is fine.
                : "Select your preferred trail length."; // Ask for a choice if they left the placeholder selected.

        case "message": // The message needs text and has a length limit.
            if (value === "") { // Spaces by themselves don't count as a message.
                return "Enter a message."; // Ask the visitor to write a question.
            } // If there's a message, check its length next.

            return field.value.length <= 500 // Count spaces too, so we check what they actually typed.
                ? "" // A message of 500 characters or less is fine.
                : "Your message must contain 500 characters or fewer."; // Tell the visitor how much text the form accepts.

        default: // In case an unfamiliar field gets passed in.
            return ""; // There isn't a rule for that field.
    } // Done picking a rule for this field.
} // All the field checks live above this line.

function findFieldError(field) { // Use the same lookup when writing an error and building the summary.
    return document.getElementById(`${field.id}-error`); // The error paragraph uses the field's ID plus -error.
} // End the shared lookup.

function validateField(field) { // Check one field and show the result next to it.
    const errorElement = findFieldError(field); // Find the paragraph next to this field.
    const errorMessage = getErrorMessage(field); // An empty message means the field is OK.

    field.setAttribute( // Let assistive technology know whether this field needs attention.
        "aria-invalid", // This is the attribute screen readers and our CSS look at.
        errorMessage === "" ? "false" : "true" // Mark it invalid only when there is an error.
    ); // The input now has its up-to-date validation state.

    errorElement.textContent = errorMessage; // Show the message as plain text, or clear an old error.

    return errorMessage === ""; // Let the submit handler know whether this field passed.
} // The field and its error text are now in sync.

function announceErrors() { // Pull the field errors together for the screen reader.
    const messages = fields // Start with the same list of fields used for validation.
        .map((field) => findFieldError(field).textContent) // Read the text already shown under each field.
        .filter((message) => message !== ""); // Leave out blanks for fields that are fine.

    const announcement = messages.length > 0 // Only show an error summary if something needs fixing.
        ? `Please correct the following: ${messages.join(" ")}` // Put the errors together so they can be read as one update.
        : ""; // Clear the summary when there are no errors.

    if (formStatus.textContent !== announcement) { // Leave the live region alone if the message hasn't changed.
        formStatus.textContent = announcement; // Changing the text lets a screen reader announce the update.
    } // Unchanged text won't trigger another announcement.

    formStatus.classList.toggle( // Keep the colour in step with the error summary.
        "contact-form__status--error", // This class makes the summary red.
        messages.length > 0 // Take the class off when the last error is gone.
    ); // The summary now has the right style.
} // The live region is up to date.

function sanitizeText(value) { // Escape characters for this demo's output. This isn't an HTML sanitizer.
    const entities = { // Here's what each special character turns into.
        "&": "&amp;", // Escape & so it stays a literal ampersand.
        "<": "&lt;", // Escape < so it can't start a tag in HTML text.
        ">": "&gt;", // Escape > so it's shown as a literal character.
        '"': "&quot;", // Escape a double quote.
        "'": "&#39;" // Escape a single quote.
    }; // That's the full set of replacements used here.

    return String(value) // Turn the submitted value into text before trimming and escaping it.
        .trim() // Drop extra spaces at either end.
        .replace(/[&<>"']/g, (character) => entities[character]); // Swap in the matching entity wherever a special character appears.
} // Return the cleaned-up text for logging.

form.addEventListener("input", (event) => { // One listener on the form can handle changes to all four fields.
    const field = event.target; // The event tells us which field just changed.

    if (!fields.includes(field)) { // Only run validation on fields we know about.
        return; // Skip anything outside our field list.
    } // Past this point, the event is from a field we check.

    clearTimeout(timers.get(field)); // If they're still typing, stop the old timer.

    const timer = setTimeout(() => { // Start a fresh timer for this field.
        validateField(field); // Once typing pauses, check what they entered.
        announceErrors(); // Update the summary if the result changed.
        timers.delete(field); // The timer is done, so there's no need to keep it.
    }, 300); // Give them about a third of a second before showing feedback.

    timers.set(field, timer); // Remember this timer in case they type again.
}); // That covers validation while the visitor types.

form.addEventListener("submit", (event) => { // Run this when they submit with the button or keyboard.
    event.preventDefault(); // Keep the page open instead of sending the form to a server.

    timers.forEach((timer) => clearTimeout(timer)); // Stop waiting on typing timers because we're checking everything now.
    timers.clear(); // Clear out the timers we just cancelled.

    let firstInvalidField = null; // We don't know which field needs focus until we check them.

    fields.forEach((field) => { // Check all four fields, even if the first one fails.
        const isValid = validateField(field); // Update this field's error message and remember the result.

        if (!isValid && firstInvalidField === null) { // Only keep the first field that fails.
            firstInvalidField = field; // This is where the visitor should land if submission fails.
        } // Keep the first invalid field when later fields also fail.
    }); // Every field has now been checked.

    if (firstInvalidField !== null) { // If anything failed, help the visitor fix it before continuing.
        announceErrors(); // Give the visitor a list of what needs fixing.
        firstInvalidField.focus(); // Put the cursor where they can start correcting the form.
        return; // Don't collect or log values from an invalid form.
    } // Past this point, all the fields are valid.

    formStatus.classList.remove("contact-form__status--error"); // The success message shouldn't keep the red error style.

    if (isLocalPreview) { // Keep the original console exercise for local grading with sample values.
        const data = Object.fromEntries(new FormData(form).entries()); // Collect the named fields for this local demonstration.
        Object.keys(data).forEach((key) => { // Prepare each value before printing it.
            data[key] = sanitizeText(data[key]); // Escape HTML-sensitive characters in the sample values.
        }); // The sample values are ready.
        console.log(JSON.stringify(data, null, 2)); // Print the local sample as readable JSON.
        formStatus.textContent = "Enquiry validated. Sample values were printed to this local console. No message was sent."; // Say what the local demo did.
        return; // The public success text below is for the hosted page only.
    } // End the local-only demo.

    formStatus.textContent = "Enquiry validated. This demo does not send or store messages."; // Confirm success on the hosted page without printing personal details.
}); // That covers both successful and unsuccessful submissions.
submitButton.disabled = false; // The listener is ready, so visitors can now try the form.
