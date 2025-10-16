/* scripts.js - DOM manipulation and client-side form validation
   Project requirements: Ensure all fields are filled, validate phone number (9 or 10 digits),
   ensure name contains only letters and spaces. No server-side processing. */

document.addEventListener('DOMContentLoaded', () => {
  // Update year in all footers dynamically
  const currentYear = new Date().getFullYear();
  ['year', 'year2', 'year3', 'year4'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = currentYear;
  });

  // Attach validation if contact form exists
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault(); // Prevent actual submission
      clearErrors();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const errors = [];

      // (a) Ensure all fields are filled
      if (!name) errors.push('Please enter your full name.');
      if (!phone) errors.push('Please enter your phone number.');
      if (!email) errors.push('Please enter your email address.');
      if (!message) errors.push('Please describe your order.');

      // (b) Check that the phone number entered is numeric and 9 or 10 digits long
      const phoneCleaned = phone.replace(/\D/g, ''); // remove tudo que não for número
      if (!/^\d{9,10}$/.test(phoneCleaned)) {
        errors.push('Phone number must contain only numbers and be 9 or 10 digits long.');
      }

      // (c) Name validation: letters and spaces only
      if (name && !/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(name)) {
        errors.push('Name should contain only letters and spaces (no numbers or symbols).');
      }

      // (d) Email: simple client-side validation
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push('Please enter a valid email address.');
      }

      if (errors.length) {
        showErrors(errors);
        // Focus first input field for accessibility
        const firstInvalid = document.querySelector('#contactForm input:invalid, #contactForm textarea:invalid') || document.querySelector('#contactForm input, #contactForm textarea');
        firstInvalid?.focus();
        return false;
      }

      // Simulate successful submission (no backend)
      alert('Form successfully validated!\nThank you — we will contact you shortly.');
      form.reset();
      return true;
    });
  }
});

/**
 * Display errors in the DOM
 * @param {Array} errors - Array of error messages
 */
function showErrors(errors) {
  const container = document.getElementById('formErrors');
  if (!container) return;

  const ul = document.createElement('ul');
  ul.setAttribute('aria-live', 'polite');
  ul.classList.add('error-list');

  errors.forEach(err => {
    const li = document.createElement('li');
    li.textContent = err;
    ul.appendChild(li);
  });

  container.appendChild(ul);
}

/**
 * Clear all displayed errors
 */
function clearErrors() {
  const container = document.getElementById('formErrors');
  if (container) container.innerHTML = '';
}

/* End of scripts.js */

