const btn=document.querySelector('.menu-btn');const nav=document.querySelector('.nav');if(btn&&nav){btn.addEventListener('click',()=>{nav.classList.toggle('open');btn.setAttribute('aria-expanded',nav.classList.contains('open'));});}
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
