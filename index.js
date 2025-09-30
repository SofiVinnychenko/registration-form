      const form = document.getElementById('regForm');
      const nameInput = document.getElementById('name');
      const surnameInput = document.getElementById('surname');
      const emailInput = document.getElementById('email');
      const phoneInput = document.getElementById('phone');
      const passwordInput = document.getElementById('password');
      const confirmPasswordInput = document.getElementById('confirm-password');
      const birthInput = document.getElementById('birth');
      const togglePassword = document.getElementById('toggle-password');
      const toggleConfirm = document.getElementById('toggle-confirm');

      togglePassword.addEventListener('click', () => {
        const type = passwordInput.type === 'password' ? 'text' : 'password';
        passwordInput.type = type;
        togglePassword.textContent = type === 'password' ? '🐵' : '🙈';
      });

      toggleConfirm.addEventListener('click', () => {
        const type = confirmPasswordInput.type === 'password' ? 'text' : 'password';
        confirmPasswordInput.type = type;
        toggleConfirm.textContent = type === 'password' ? '🐵' : '🙈';
      });

      nameInput.addEventListener('input', () => validateName());
      surnameInput.addEventListener('input', () => validateSurname());
      emailInput.addEventListener('input', () => validateEmail());
      phoneInput.addEventListener('input', () => validatePhone());
      passwordInput.addEventListener('input', () => {
        validatePassword();
        if (confirmPasswordInput.value) validateConfirmPassword();
      });
      confirmPasswordInput.addEventListener('input', () => validateConfirmPassword());
      birthInput.addEventListener('input', () => validateBirth());

      function showError(input, message) {
        const errorElement = document.getElementById(`${input.id}-error`);
        errorElement.textContent = message;
        errorElement.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
      }

      function showSuccess(input) {
        const errorElement = document.getElementById(`${input.id}-error`);
        errorElement.classList.remove('show');
        input.classList.remove('error');
        input.classList.add('success');
      }

      function validateName() {
        const value = nameInput.value.trim();
        if (value === '') {
          showError(nameInput, 'Name is required');
          return false;
        } else if (value.length < 2) {
          showError(nameInput, 'Name must be at least 2 characters');
          return false;
        } else {
          showSuccess(nameInput);
          return true;
        }
      }

      function validateSurname() {
        const value = surnameInput.value.trim();
        if (value === '') {
          showError(surnameInput, 'Surname is required');
          return false;
        } else if (value.length < 2) {
          showError(surnameInput, 'Surname must be at least 2 characters');
          return false;
        } else {
          showSuccess(surnameInput);
          return true;
        }
      }

      function validateEmail() {
        const value = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value === '') {
          showError(emailInput, 'Email is required');
          return false;
        } else if (!emailRegex.test(value)) {
          showError(emailInput, 'Please enter a valid email');
          return false;
        } else {
          showSuccess(emailInput);
          return true;
        }
      }

      function validatePhone() {
        const value = phoneInput.value.trim();
        const phoneRegex = /^[1-9]{2}-[0-9]{3}-[0-9]{2}-[0-9]{2}$/;
        if (value === '') {
          showError(phoneInput, 'Phone number is required');
          return false;
        } else if (!phoneRegex.test(value)) {
          showError(phoneInput, 'Format: 12-345-67-89');
          return false;
        } else {
          showSuccess(phoneInput);
          return true;
        }
      }

      function validatePassword() {
        const value = passwordInput.value;
        if (value === '') {
          showError(passwordInput, 'Password is required');
          return false;
        } else if (value.length < 6) {
          showError(passwordInput, 'Password must be at least 6 characters');
          return false;
        } else {
          showSuccess(passwordInput);
          return true;
        }
      }

      function validateConfirmPassword() {
        const value = confirmPasswordInput.value;
        if (value === '') {
          showError(confirmPasswordInput, 'Please confirm your password');
          return false;
        } else if (value !== passwordInput.value) {
          showError(confirmPasswordInput, 'Passwords do not match');
          return false;
        } else {
          showSuccess(confirmPasswordInput);
          return true;
        }
      }

      function validateBirth() {
        const value = birthInput.value;
        if (value === '') {
          showError(birthInput, 'Date of birth is required');
          return false;
        } else {
          const birthDate = new Date(value);
          const today = new Date();
          const age = today.getFullYear() - birthDate.getFullYear();
          if (age < 13) {
            showError(birthInput, 'You must be at least 13 years old');
            return false;
          } else if (age > 120) {
            showError(birthInput, 'Please enter a valid date');
            return false;
          } else {
            showSuccess(birthInput);
            return true;
          }
        }
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateName();
        const isSurnameValid = validateSurname();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        const isBirthValid = validateBirth();

        if (isNameValid && isSurnameValid && isEmailValid && isPhoneValid && 
            isPasswordValid && isConfirmPasswordValid && isBirthValid) {
          
          const userName = `${nameInput.value} ${surnameInput.value}`;
          document.getElementById('userName').textContent = userName;
          document.getElementById('overlay').classList.add('show');
          document.getElementById('successPopup').classList.add('show');
          
          console.log('Form Data:', {
            name: nameInput.value,
            surname: surnameInput.value,
            email: emailInput.value,
            phone: phoneInput.value,
            birth: birthInput.value,
            sex: document.querySelector('input[name="sex"]:checked').value
          });
        }
      });

      function closePopup() {
        document.getElementById('overlay').classList.remove('show');
        document.getElementById('successPopup').classList.remove('show');
        form.reset();
        document.querySelectorAll('input').forEach(input => {
          input.classList.remove('success', 'error');
        });
      }