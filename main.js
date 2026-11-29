document.addEventListener('DOMContentLoaded', () => {
  // Highlight active navigation link based on current page path
  const navLinks = document.querySelectorAll('nav a');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

  // Hover animations for product cards
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-4px)';
      card.style.transition = 'transform 0.3s ease, border-color 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });

  // Contact form validation
  const archiveForm = document.getElementById('archiveForm');
  if (archiveForm) {
    archiveForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('userName').value.trim();
      const email = document.getElementById('userEmail').value.trim();
      const message = document.getElementById('userMessage').value.trim();
      const feedback = document.getElementById('formFeedback');

      if (!name) {
        feedback.textContent = 'Error: Please enter your name before submitting.';
        feedback.className = 'form-feedback error';
        return;
      }

      if (!email.includes('@') || !email.includes('.')) {
        feedback.textContent = 'Error: Please enter a valid email address.';
        feedback.className = 'form-feedback error';
        return;
      }

      if (message.length < 5) {
        feedback.textContent = 'Error: Please enter an inquiry of at least 5 characters.';
        feedback.className = 'form-feedback error';
        return;
      }

      feedback.textContent = 'Inquiry received. Our Tokyo archive team will respond shortly.';
      feedback.className = 'form-feedback success';
      archiveForm.reset();
    });
  }
});