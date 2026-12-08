document.addEventListener("DOMContentLoaded",()=>{
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
 if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});}
 const tabs=[...document.querySelectorAll(".tab")],cards=[...document.querySelectorAll(".product-card")],count=document.getElementById("result-count");
 function filterProducts(filter){
   tabs.forEach(t=>{const active=t.dataset.filter===filter;t.classList.toggle("active",active);t.setAttribute("aria-pressed",String(active));});
   let shown=0;cards.forEach(card=>{const visible=filter==="all"||card.dataset.category===filter;card.hidden=!visible;if(visible)shown++;});
   if(count)count.textContent=shown;
 }
 tabs.forEach(tab=>tab.addEventListener("click",()=>filterProducts(tab.dataset.filter)));
 const initial=new URLSearchParams(location.search).get("category");
 if(initial&&tabs.some(t=>t.dataset.filter===initial))filterProducts(initial);
});