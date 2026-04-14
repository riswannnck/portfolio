document.addEventListener('DOMContentLoaded', () => {
  const typingText = document.getElementById('typing-text');
  const themeToggle = document.getElementById('themeToggle');
  const heroText = 'Building clean, efficient, and scalable code...';
  const speed = 60;

  let index = 0;
  const typeWrite = () => {
    if (index <= heroText.length) {
      typingText.textContent = heroText.slice(0, index);
      index += 1;
      setTimeout(typeWrite, speed);
    }
  };

  typeWrite();

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeToggle.textContent = isLight ? 'DARK' : 'LIGHT';
  });

  const links = document.querySelectorAll('.sidebar nav a');
  links.forEach((link) => {
    link.addEventListener('click', () => {
      links.forEach((navLink) => navLink.classList.remove('active'));
      link.classList.add('active');
    });
  });

  const fillElements = document.querySelectorAll('.meter-fill, .signal-fill');
  fillElements.forEach((fill) => {
    const width = fill.className.match(/fill-(\d+)/);
    if (width) {
      fill.style.width = '0%';
      requestAnimationFrame(() => {
        fill.style.width = `${width[1]}%`;
      });
    }
  });

  const panel = document.querySelector('.hero-panel');
  const hero = document.querySelector('.hero-section');
  hero.addEventListener('mousemove', (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    panel.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });

  hero.addEventListener('mouseleave', () => {
    panel.style.transform = 'translate3d(0, 0, 0)';
  });

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.submit-btn');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());

      fetch("https://formsubmit.co/ajax/risur207@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      })
      .then(response => response.json())
      .then(result => {
        contactForm.reset();
        
        formStatus.textContent = '> Message successfully transmitted.';
        formStatus.className = 'form-status success';
        formStatus.style.display = 'block';

        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        setTimeout(() => {
          formStatus.style.display = 'none';
        }, 5000);
      })
      .catch(error => {
        formStatus.textContent = '> Error: Transmission failed.';
        formStatus.className = 'form-status error';
        formStatus.style.display = 'block';

        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        console.error("Form submission error:", error);
      });
    });
  }
});
