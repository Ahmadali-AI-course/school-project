document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.nav-links a');
  const menuToggle = document.querySelector('.menu-toggle');
  const navList = document.querySelector('.nav-links');
  const animatedItems = document.querySelectorAll('.fade-in');
  const contactForm = document.querySelector('#contact-form');
  const messageBox = document.querySelector('#form-message');

  if (navLinks.length) {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach((link) => {
      const linkPage = link.getAttribute('href');
      if (linkPage === currentPage) {
        link.classList.add('active');
      }
    });
  }

  if (menuToggle && navList) {
    menuToggle.addEventListener('click', function () {
      navList.classList.toggle('open');
      this.setAttribute('aria-expanded', navList.classList.contains('open'));
    });
  }

  if (animatedItems.length) {
    requestAnimationFrame(() => {
      animatedItems.forEach((item, index) => {
        setTimeout(() => item.classList.add('visible'), index * 100);
      });
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const nameField = this.querySelector('input[name="name"]');
      const emailField = this.querySelector('input[name="email"]');
      const messageField = this.querySelector('textarea[name="message"]');
      const name = nameField.value.trim();
      const email = emailField.value.trim();
      const message = messageField.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let error = '';

      if (!name) {
        error = 'Please enter your name.';
      } else if (!email || !emailPattern.test(email)) {
        error = 'Please enter a valid email address.';
      } else if (!message) {
        error = 'Please enter your message.';
      }

      if (error) {
        messageBox.textContent = error;
        messageBox.className = 'error-message';
        messageBox.style.display = 'block';
        return;
      }

      messageBox.textContent = 'Thank you! Your message has been received. We will be in touch soon.';
      messageBox.className = 'success-message';
      messageBox.style.display = 'block';
      contactForm.reset();
    });
  }
});
