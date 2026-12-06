const form = document.getElementById('signupForm');

const fields = {
  name: document.getElementById('name'),
  email: document.getElementById('email'),
  password: document.getElementById('password'),
  confirmPassword: document.getElementById('confirmPassword')
};

function showError(fieldName, message) {
  document.getElementById(`${fieldName}Error`).textContent = message;
  if (fields[fieldName]) {
    fields[fieldName].classList.toggle('invalid', Boolean(message));
    fields[fieldName].classList.toggle('valid', !message);
  }
}

function validateForm() {
  let isValid = true;
  const name = fields.name.value.trim();
  const email = fields.email.value.trim();
  const password = fields.password.value;
  const confirmPassword = fields.confirmPassword.value;

  const checks = {
    name: name.length >= 2 ? '' : 'Please enter your name (at least 2 characters).',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid email address.',
    password: password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password)
      ? '' : 'Password must be 8+ characters and include a letter and a number.',
    confirmPassword: confirmPassword && confirmPassword === password
      ? '' : 'Passwords do not match.'
  };

  Object.entries(checks).forEach(([key, message]) => {
    showError(key, message);
    if (message) isValid = false;
  });

  const termsAccepted = document.getElementById('terms').checked;
  document.getElementById('termsError').textContent = termsAccepted
    ? '' : 'You must agree before continuing.';
  if (!termsAccepted) isValid = false;

  return isValid;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('successMessage').textContent = '';

  if (validateForm()) {
    document.getElementById('successMessage').textContent =
      'Success! Your form has passed validation.';
    form.reset();
    Object.keys(fields).forEach((key) => fields[key].classList.remove('valid', 'invalid'));
  }
});

Object.entries(fields).forEach(([key, input]) => {
  input.addEventListener('input', () => {
    document.getElementById(`${key}Error`).textContent = '';
    input.classList.remove('invalid', 'valid');
    document.getElementById('successMessage').textContent = '';
  });
});
