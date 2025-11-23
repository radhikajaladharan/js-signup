document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('signupForm');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');
  const email = document.getElementById('email');
  const fullName = document.getElementById('fullName');
  const formAlert = document.getElementById('formAlert');

  // Email format validation
  function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }


  // Real-time validation for confirm password
  function validateConfirmPassword() {
  if (confirmPassword.value === '') {
  confirmPassword.setCustomValidity('Confirm password is required');
  return false;
  }
  if (password.value !== confirmPassword.value) {
  confirmPassword.setCustomValidity('Passwords do not match');
  return false;
  }
  confirmPassword.setCustomValidity('');
  return true;
  }


  // Real-time email validation
  email.addEventListener('input', function () {
  if (email.value === '' || !isValidEmail(email.value)) {
  email.setCustomValidity('Invalid email');
  } else {
  email.setCustomValidity('');
  }
  });


  // Real-time full name minimal length check
  fullName.addEventListener('input', function () {
  if (fullName.value.trim().length < 2) {
  fullName.setCustomValidity('Name too short');
  } else {
  fullName.setCustomValidity('');
  }
  });


  // Re-validate confirmPassword while typing
  confirmPassword.addEventListener('input', validateConfirmPassword);
  password.addEventListener('input', validateConfirmPassword);

  // Form submission handler
  form.addEventListener('submit', function (event) {
    // Clear previous alert
    formAlert.classList.add('d-none');
    formAlert.textContent = '';
    // Custom checks before built-in validation
    validateConfirmPassword();

    // Check email validity
    if (!isValidEmail(email.value)) {
    email.setCustomValidity('Invalid email');
    } else {
    email.setCustomValidity('');
    }
    // Check full name length
    if (!form.checkValidity()) {
      event.preventDefault();
      form.classList.add('was-validated');
      // Show a small alert for the user
      formAlert.classList.remove('d-none', 'alert-success');
      formAlert.classList.add('alert-danger');
      formAlert.textContent = 'Please fix the highlighted errors and try again...';
      return;
    }
  });

});