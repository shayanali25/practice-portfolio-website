

// DOMContent loaded
document.addEventListener('DOMContentLoaded', function(){
  // AOS init
  if(window.AOS) AOS.init({ duration: 700, once: true });

  // Fill year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Simple typing effect
  const names = ['a Web Developer.', 'a Designer.', 'an Aviation Geek.'];
  let i = 0, j = 0, current = '', isDeleting = false;
  const typedEl = document.getElementById('typed-name');
  function type(){
    const full = names[i];
    current = isDeleting ? full.substring(0, j--) : full.substring(0, j++);
    typedEl.textContent = current;
    if(!isDeleting && j === full.length + 1){ isDeleting = true; setTimeout(type, 900); return; }
    if(isDeleting && j === 0){ isDeleting = false; i = (i+1) % names.length; setTimeout(type, 200); return; }
    setTimeout(type, isDeleting ? 60 : 120);
  }
  if(typedEl) type();

  // Smooth scroll for nav links (additional JS handling to close navbar on click)
  document.querySelectorAll('a.nav-link').forEach(function(link){
    link.addEventListener('click', function(e){
      // Collapse navbar on mobile
      const bsCollapse = document.querySelector('.navbar-collapse');
      if(bsCollapse && bsCollapse.classList.contains('show')){
        new bootstrap.Collapse(bsCollapse).hide();
      }
    });
  });

  // Back to top button
  const backBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', function(){
    if(window.scrollY > 400) backBtn.style.display = 'block'; else backBtn.style.display = 'none';
  });
  backBtn.addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); });

  // Form validation and storage
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    let valid = true;

    // Simple required checks
    if(!name.value.trim()){ name.classList.add('is-invalid'); valid = false; } else name.classList.remove('is-invalid');
    const emailRegex = /^\S+@\S+\.\S+$/;
    if(!email.value.trim() || !emailRegex.test(email.value)){ email.classList.add('is-invalid'); valid = false; } else email.classList.remove('is-invalid');

    if(!valid) return;

    // Save to localStorage (demo purpose)
    const submissions = JSON.parse(localStorage.getItem('contacts') || '[]');
    submissions.push({ name: name.value.trim(), email: email.value.trim(), message: message.value.trim(), date: new Date().toISOString() });
    localStorage.setItem('contacts', JSON.stringify(submissions));

    // Show success alert
    const alertPlaceholder = document.getElementById('alert-placeholder');
    alertPlaceholder.innerHTML = `<div class="alert alert-success alert-dismissible fade show" role="alert">
      <strong>Thanks!</strong> Your message has been received.
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>`;

    form.reset();
  });

});
