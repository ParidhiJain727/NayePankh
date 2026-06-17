export function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Optional: Stop observing once revealed
        // observer.unobserve(entry.target);
      } else {
        // Optional: Remove class when out of view to re-animate
        // entry.target.classList.remove('active');
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

export function animateCounters() {
  const counters = document.querySelectorAll('.counter-number');
  const speed = 200; // The lower the slower

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const updateCount = () => {
          const target = +counter.getAttribute('data-target');
          const count = +counter.innerText.replace(/,/g, '');
          const inc = target / speed;

          if (count < target) {
            counter.innerText = Math.ceil(count + inc).toLocaleString();
            setTimeout(updateCount, 15);
          } else {
            counter.innerText = target.toLocaleString() + '+';
          }
        };

        updateCount();
        observer.unobserve(counter);
      }
    });
  }, observerOptions);

  counters.forEach(counter => {
    counter.innerText = '0';
    observer.observe(counter);
  });
}
