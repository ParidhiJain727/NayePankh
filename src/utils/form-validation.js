export function initFormValidation(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  const inputs = form.querySelectorAll('input[required], textarea[required]');

  const validateInput = (input) => {
    const errorMsg = input.nextElementSibling;
    let isValid = true;

    if (!input.value.trim()) {
      isValid = false;
      if (errorMsg && errorMsg.classList.contains('form-error')) {
        errorMsg.innerText = 'This field is required';
        errorMsg.classList.add('visible');
      }
    } else if (input.type === 'email' && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(input.value)) {
      isValid = false;
      if (errorMsg && errorMsg.classList.contains('form-error')) {
        errorMsg.innerText = 'Please enter a valid email address';
        errorMsg.classList.add('visible');
      }
    } else {
      if (errorMsg && errorMsg.classList.contains('form-error')) {
        errorMsg.classList.remove('visible');
      }
    }

    if (!isValid) {
      input.classList.add('error');
    } else {
      input.classList.remove('error');
    }

    return isValid;
  };

  inputs.forEach(input => {
    input.addEventListener('blur', () => validateInput(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        validateInput(input);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isFormValid = true;

    inputs.forEach(input => {
      if (!validateInput(input)) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      // Simulate form submission
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerText;
      btn.innerText = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerText = originalText;
        btn.disabled = false;
        form.reset();
        
        // Show toast
        showToast('Message sent successfully! We will get back to you soon.');
      }, 1500);
    }
  });
}

function showToast(message) {
  let toast = document.getElementById('global-toast');
  
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.innerText = message;
  
  // Trigger reflow
  void toast.offsetWidth;
  
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
