"use strict";

$(document).ready(() => {

    // Email validation pattern
    const emailPattern = /^[a-zA-Z0-9_-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    const processEntries = (event) => {
        event.preventDefault(); // Prevent page reload

        let isValid = true;

        // Clear old messages
        $(".error-msg").text("");
        $("#form_output").text("");

        // Get form values
        const email = $("#email_address").val().trim();
        const pass1 = $("#password1").val().trim();
        const pass2 = $("#password2").val().trim();
        const phone = $("#phone").val().trim();
        const country = $("#country").val();
        const terms = $("#terms").is(":checked");

        // Validate email
        if (email === "") {
            $("#email_error").text("Email is required.");
            isValid = false;
        } else if (!emailPattern.test(email)) {
            $("#email_error").text("Please enter a valid email.");
            isValid = false;
        }

        // Validate passwords
        if (pass1 === "" || pass2 === "") {
            $("#password_error").text("Both password fields are required.");
            isValid = false;
        } else if (pass1 !== pass2) {
            $("#password_error").text("Passwords do not match.");
            isValid = false;
        }

        // Validate phone
        if (phone === "") {
            $("#phone_error").text("Phone number is required.");
            isValid = false;
        }

        // Validate country
        if (country === "") {
            $("#country_error").text("Please select a country.");
            isValid = false;
        }

        // Validate terms checkbox
        if (!terms) {
            $("#terms_error").text("You must accept the Terms of Service.");
            isValid = false;
        }

        // If valid, show results and go to success page
        if (isValid) {
            $("#form_output").append(
                `<p>Email: <strong>${email}</strong></p>`
            );

            $("#form_output").append(
                `<p>Passwords match ✔</p>`
            );

            $("#form_output").append(
                `<p>Registration successful!</p>`
            );

            // Redirect after short delay
            setTimeout(() => {
                window.location.href = "register_account.html";
            }, 1200);

        } else {
            $("#form_output").append(
                `<p style="color:red;">Please fix the errors above.</p>`
            );
        }
    };

    const resetForm = () => {
        $("#registration_form")[0].reset();
        $(".error-msg").text("");
        $("#form_output").text("");
        $("#email_address").focus();
    };

    // Button events
    $("#register").on("click", processEntries);
    $("#reset_form").on("click", resetForm);

    // Initial focus
    $("#email_address").focus();

});
