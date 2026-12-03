(function () {
    var form = document.getElementById('signup-form');
    if (!form) return;

    var nameInput = document.getElementById('signup-name');
    var emailInput = document.getElementById('signup-email');
    var success = document.getElementById('signup-success');
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setError(input, message) {
        var error = document.getElementById(input.id + '-error');
        error.textContent = message;
        input.classList.toggle('is-invalid', !!message);
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    function validateName() {
        var ok = nameInput.value.trim() !== '';
        setError(nameInput, ok ? '' : 'Please enter your name.');
        return ok;
    }

    function validateEmail() {
        var value = emailInput.value.trim();
        var message = '';
        if (value === '') message = 'Please enter your email.';
        else if (!EMAIL_RE.test(value)) message = 'Please enter a valid email, like you@store.com.';
        setError(emailInput, message);
        return message === '';
    }

    // re-check a field once the user fixes it
    nameInput.addEventListener('input', function () {
        if (nameInput.classList.contains('is-invalid')) validateName();
    });
    emailInput.addEventListener('input', function () {
        if (emailInput.classList.contains('is-invalid')) validateEmail();
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var nameOk = validateName();
        var emailOk = validateEmail();

        if (!nameOk) { nameInput.focus(); return; }
        if (!emailOk) { emailInput.focus(); return; }

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({event: "generate_lead", plan: "starter"});

        success.textContent = 'Thanks, ' + nameInput.value.trim() + '! Check ' + emailInput.value.trim() + ' for your install link.';
        form.hidden = true;
        success.hidden = false;
        success.focus();
    });
})();
