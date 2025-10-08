
// Mobile nav
const toggleBtn = document.querySelector('#navToggle');
const links = document.querySelector('.nav-links');
toggleBtn?.addEventListener('click', () => {
  if(!links) return;
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
});

// Smooth scroll for older browsers
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
      if (window.innerWidth < 900 && links && links.style.display === 'flex') {
        links.style.display = 'none';
      }
    }
  });
});

// Lightbox modal for gallery
const modal = document.querySelector('#imgModal');
const modalImg = document.querySelector('#modalImg');
const modalCap = document.querySelector('#modalCap');
document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    modalImg.src = img.src;
    modalCap.textContent = img.dataset.caption || '';
    modal.classList.add('open');
  });
});
modal?.addEventListener('click', (e)=>{
  if(e.target === modal) modal.classList.remove('open');
});

// Tiny quiz
const quizForm = document.querySelector('#quizForm');
const quizResult = document.querySelector('#quizResult');
quizForm?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const a1 = (quizForm.q1.value || '').toLowerCase().trim();
  const score = a1.includes('venus') ? 1 : 0;
  quizResult.textContent = `You scored ${score}/1`;
});
