
// scripts.js - interactive behavior, localStorage usage and carousel controls
document.addEventListener('DOMContentLoaded', function(){
  const techCards = document.querySelectorAll('.tech-card');
  const techContainer = document.getElementById('techContainer');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const sharedSubtitle = document.getElementById('sharedSubtitle');
  const nameTitle = document.getElementById('nameTitle');

  // Restore selected tech from localStorage
  const selectedTech = localStorage.getItem('selectedTech');
  if(selectedTech){
    techCards.forEach(c=>{
      if(c.dataset.tech === selectedTech) c.classList.add('selected');
    });
    sharedSubtitle.textContent = 'Tecnología seleccionada: ' + selectedTech;
  }

  techCards.forEach(card => {
    card.addEventListener('click', ()=>{
      techCards.forEach(c=>c.classList.remove('selected'));
      card.classList.add('selected');
      const tech = card.dataset.tech;
      // share between screens using localStorage
      localStorage.setItem('selectedTech', tech);
      sharedSubtitle.textContent = 'Tecnología seleccionada: ' + tech;
    });
  });

  // Simple carousel scroll logic
  const scrollAmount = 200;
  prevBtn.addEventListener('click', ()=> techContainer.scrollBy({left:-scrollAmount, behavior:'smooth'}));
  nextBtn.addEventListener('click', ()=> techContainer.scrollBy({left:scrollAmount, behavior:'smooth'}));

  // Contact form - store name in localStorage and show a quick alert
  const form = document.getElementById('contactForm');
  const inputName = document.getElementById('inputName');
  const inputEmail = document.getElementById('inputEmail');
  const inputMessage = document.getElementById('inputMessage');

  // Restore name from localStorage
  const storedName = localStorage.getItem('visitorName');
  if(storedName) inputName.value = storedName;

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    localStorage.setItem('visitorName', inputName.value || '');
    // Show simple confirmation using built-in alert to keep it dependency free
    alert('Mensaje guardado localmente. Gracias, ' + (inputName.value || 'visitante') + '!');
    form.reset();
  });

  // Accessibility: allow keyboard selection of tech cards using Enter
  techCards.forEach(card => {
    card.setAttribute('tabindex','0');
    card.addEventListener('keydown', (ev)=>{
      if(ev.key === 'Enter' || ev.key === ' '){
        ev.preventDefault();
        card.click();
      }
    });
  });

});
