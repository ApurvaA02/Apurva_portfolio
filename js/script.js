const theme = document.querySelector('#theme');
function setTheme(value){document.documentElement.dataset.theme=value;theme.textContent=value==='dark'?'☀':'☾';theme.setAttribute('aria-pressed',String(value==='dark'));}
let saved;try{saved=localStorage.getItem('portfolio-figma-theme')}catch{}
setTheme(saved==='dark'||saved==='light'?saved:'dark');
theme.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(next);try{localStorage.setItem('portfolio-figma-theme',next)}catch{}});
const menu=document.querySelector('#menu'),links=document.querySelector('#links');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(links.classList.toggle('open'))));links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('[data-category]').forEach(card=>card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter)}));
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('section').forEach(s=>observer.observe(s));}
document.querySelector('#year').textContent=new Date().getFullYear();
// Project detail dialogs and scroll progress.
const dialog=document.querySelector('#project-dialog');
document.querySelectorAll('.project-open').forEach(b=>b.addEventListener('click',()=>{const card=b.closest('article');const content=document.querySelector('#project-content');content.replaceChildren(...Array.from(card.querySelectorAll('h3,p,small')).map(n=>n.cloneNode(true)));dialog.showModal()}));
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('#scroll-progress').style.width=(max>0?scrollY/max*100:0)+'%'},{passive:true});
