"use strict";

$(document).ready(() => {
<<<<<<< HEAD
=======
    // Regular Expression for email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
>>>>>>> 0e6d45f80d258acb6494165e682ebd981bce7a2b

    // Email validation pattern
    const emailPattern = /^[a-zA-Z0-9_-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    const processEntries = (event) => {
        event.preventDefault();

        let isValid = true;

<<<<<<< HEAD
        // Clear previous messages
        $(".error-msg").text("");
        $("#form_output").text("");

        // Get values
=======
        // 1. Get values and trim whitespace from text inputs
>>>>>>> 0e6d45f80d258acb6494165e682ebd981bce7a2b
        const email = $("#email_address").val().trim();
        const pass1 = $("#password1").val().trim();
        const pass2 = $("#password2").val().trim();
        const phone = $("#phone").val().trim();
        const country = $("#country").val();
        const terms = $("#terms").is(":checked");
        
        // Get the value of the selected radio button
        const contactMethod = $("input[name='contact']:checked").val();

<<<<<<< HEAD
        // EMAIL VALIDATION
=======
        // 2. Validate Email
>>>>>>> 0e6d45f80d258acb6494165e682ebd981bce7a2b
        if (email === "") {
            $("#email_error").text("Email is required.");
            isValid = false;
        } else if (!emailPattern.test(email)) {
            $("#email_error").text("Enter valid email.");
            isValid = false;
        }

<<<<<<< HEAD
        // PASSWORD VALIDATION
        if (pass1 === "" || pass2 === "") {
            $("#password_error").text("Both password fields required.");
            isValid = false;
        } else if (pass1 !== pass2) {
            $("#password_error").text("Passwords do not match.");
            isValid = false;
        }

        // PHONE VALIDATION
=======
        // 3. Validate Phone
>>>>>>> 0e6d45f80d258acb6494165e682ebd981bce7a2b
        if (phone === "") {
            $("#phone_error").text("Phone is required.");
            isValid = false;
        }

<<<<<<< HEAD
        // COUNTRY VALIDATION
=======
        // 4. Validate Country
>>>>>>> 0e6d45f80d258acb6494165e682ebd981bce7a2b
        if (country === "") {
            $("#country_error").text("Select a country.");
            isValid = false;
        }

<<<<<<< HEAD
        // TERMS VALIDATION
=======
        // 5. Validate Contact Method
        // Because 'Text' is checked by default in HTML, this usually stays valid.
        if (contactMethod === undefined) {
            $("#contact_error").text("Please select a contact method.");
            isValid = false;
        } else {
            $("#contact_error").text("");
        }

        // 6. Validate Terms
>>>>>>> 0e6d45f80d258acb6494165e682ebd981bce7a2b
        if (!terms) {
            $("#terms_error").text("You must accept terms.");
            isValid = false;
        }

<<<<<<< HEAD
        // FINAL OUTPUT
=======
        // 7. Submit the form if all fields pass
>>>>>>> 0e6d45f80d258acb6494165e682ebd981bce7a2b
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
        } else {
            $("#form_output").append(
                `<p style="color:red;">Please fix the errors above.</p>`
            );
        }
    };

    const resetForm = () => {
<<<<<<< HEAD
        $("#registration_form")[0].reset();
        $(".error-msg").text("");
        $("#form_output").text("");
=======
        // Resets text, dropdowns, and returns radio buttons to HTML defaults
        $("#registration_form")[0].reset();
        
        // Grouped selector clears all error messages at once
        $("#email_error, #phone_error, #country_error, #contact_error, #terms_error").text("");

        // Move focus back to the first field
>>>>>>> 0e6d45f80d258acb6494165e682ebd981bce7a2b
        $("#email_address").focus();
    };

    $("#register").on("click", processEntries);
    $("#reset_form").on("click", resetForm);

    $("#email_address").focus();

});