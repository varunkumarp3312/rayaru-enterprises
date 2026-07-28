/**
 * Contact form — client-side validation and submission.
 *
 * Validation here is for UX only. The endpoint in config.js MUST re-validate
 * everything server-side; anything sent from the browser can be forged.
 */
(function () {
  "use strict";

  var form = document.querySelector("[data-contact-form]");
  if (!form) return;

  var status = form.querySelector(".form__status");
  var submitBtn = form.querySelector("[type='submit']");
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* --- Field-level validation --------------------------------------------- */

  function validateField(input) {
    var field = input.closest(".field");
    if (!field) return true;

    var errorEl = field.querySelector(".field__error");
    var value = input.value.trim();
    var message = "";

    if (input.required && !value) {
      message = "This field is required.";
    } else if (value && input.type === "email" && !EMAIL_RE.test(value)) {
      message = "Enter a valid email address.";
    } else if (value && input.minLength > 0 && value.length < input.minLength) {
      message = "Please enter at least " + input.minLength + " characters.";
    }

    field.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (errorEl) errorEl.textContent = message;

    return !message;
  }

  function validatableFields() {
    return Array.prototype.slice.call(
      form.querySelectorAll("input:not([type='hidden']), textarea, select")
    ).filter(function (input) {
      return !input.closest(".field--honeypot");
    });
  }

  // Re-check on blur, and live once a field is already flagged.
  validatableFields().forEach(function (input) {
    input.addEventListener("blur", function () {
      validateField(input);
    });

    input.addEventListener("input", function () {
      var field = input.closest(".field");
      if (field && field.classList.contains("has-error")) validateField(input);
    });
  });

  /* --- Submission ---------------------------------------------------------- */

  function setStatus(text, type) {
    if (!status) return;
    status.textContent = text;
    status.className = "form__status" + (type ? " form__status--" + type : "");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    setStatus("", null);

    // Bot filled the hidden field — pretend it worked, send nothing.
    var honeypot = form.querySelector("[name='company_website']");
    if (honeypot && honeypot.value) {
      setStatus("Thank you. Your message has been sent.", "success");
      form.reset();
      return;
    }

    var fields = validatableFields();
    var firstInvalid = null;

    fields.forEach(function (input) {
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      setStatus("Please correct the highlighted fields.", "error");
      firstInvalid.focus();
      return;
    }

    var endpoint = (window.SITE_CONFIG || {}).formEndpoint;

    if (!endpoint) {
      // No backend wired up yet — see README for how to connect one.
      setStatus(
        "Form endpoint is not configured yet. Set formEndpoint in assets/js/config.js.",
        "error"
      );
      return;
    }

    submitBtn.disabled = true;
    var originalLabel = submitBtn.textContent;
    submitBtn.textContent = "Sending…";

    fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    })
      .then(function (response) {
        if (!response.ok) throw new Error("Request failed: " + response.status);
        setStatus("Thank you. We'll get back to you within one business day.", "success");
        form.reset();
      })
      .catch(function () {
        setStatus(
          "Something went wrong. Please email us directly at " +
            ((window.SITE_CONFIG || {}).email || "our address") + ".",
          "error"
        );
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      });
  });
})();
