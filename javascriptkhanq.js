// Simple intersection observer to reveal elements
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting) en.target.classList.add('visible');
  });
}, {threshold: 0.12});

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Hero subtle parallax on mouse move
(function(){
  const bg = document.getElementById('hero-bg');
  window.addEventListener('mousemove', (e)=>{
    const x = (e.clientX / window.innerWidth - 0.5) * 6;
    const y = (e.clientY / window.innerHeight - 0.5) * 4;
    bg.style.transform = `scale(1.03) translate(${x}px, ${y}px)`;
  });
  window.addEventListener('scroll', ()=>{
    const s = window.scrollY;
    bg.style.transform = `translateY(${s * -0.06}px) scale(1.03)`;
  });
})();

// Modal
const openBtns = [document.getElementById('open-reserve'), document.getElementById('open-reserve-2')];
const modalBack = document.getElementById('modal-back');
const closeModal = document.getElementById('close-modal');
const sendBtn = document.getElementById('send-waitlist');

openBtns.forEach(b=>{
  if(b) b.addEventListener('click', ()=> modalBack.style.display='flex');
});
if(closeModal) closeModal.addEventListener('click', ()=> modalBack.style.display='none');
modalBack.addEventListener('click', (e)=> { if(e.target === modalBack) modalBack.style.display='none'; });

// Simple "send" action — mailto
sendBtn.addEventListener('click', ()=>{
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const note = document.getElementById('note').value.trim();
  if(!email && !phone){ alert('Please add email or phone'); return; }
  const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nNote: ${note}`);
  const mail = `mailto:info@thekhanq.com?subject=Waitlist%20Request&body=${body}`;
  window.location.href = mail;
});