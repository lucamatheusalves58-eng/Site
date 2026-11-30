// NEXORA FIT — personalize os dados abaixo antes de publicar.
const WHATSAPP_NUMBER = "5588999999999"; // Troque pelo número real com DDI + DDD, somente números.

const products = [
  {id:1,name:"Camiseta Performance",category:"roupas",label:"ROUPAS",price:69.90,symbol:"NF",chip:"MAIS VENDIDO"},
  {id:2,name:"Garrafa esportiva",category:"acessorios",label:"ACESSÓRIOS",price:39.90,symbol:"◒",chip:"DIA A DIA"},
  {id:3,name:"Kit faixa elástica",category:"acessorios",label:"ACESSÓRIOS",price:49.90,symbol:"〰",chip:"TREINO"},
  {id:4,name:"Whey Protein",category:"suplementos",label:"SUPLEMENTOS",price:119.90,symbol:"＋",chip:"NUTRIÇÃO"}
];
let cart = JSON.parse(localStorage.getItem("nexoraCart") || "[]");
const money = value => value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const productGrid = document.getElementById("productGrid");

function renderProducts(filter="todos"){
  const shown = products.filter(p=>filter==="todos"||p.category===filter);
  document.getElementById("productTotal").textContent = `${shown.length} produto(s)`;
  productGrid.innerHTML = shown.map(p=>`<article class="product-card"><div class="product-visual"><span class="product-chip">${p.chip}</span><span class="product-symbol">${p.symbol}</span></div><div class="product-info"><small>${p.label}</small><h3>${p.name}</h3><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="add-button" aria-label="Adicionar ${p.name}" onclick="addToCart(${p.id})">+</button></div></div></article>`).join("");
}
function saveCart(){localStorage.setItem("nexoraCart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0);
  document.getElementById("cartCount").textContent=count;
  const host=document.getElementById("cartItems");
  if(!cart.length){host.innerHTML='<p class="empty-cart">Sua sacola está vazia.</p>';document.getElementById("cartTotal").textContent=money(0);return;}
  host.innerHTML=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-line"><div><strong>${p.name}</strong><small>${money(p.price)} cada</small></div><div class="quantity"><button onclick="changeQty(${p.id},-1)" aria-label="Diminuir">−</button><b>${x.qty}</b><button onclick="changeQty(${p.id},1)" aria-label="Aumentar">+</button></div></div>`}).join("");
  document.getElementById("cartTotal").textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));
}
function openCart(){document.getElementById("cartOverlay").classList.add("open");document.getElementById("cartOverlay").setAttribute("aria-hidden","false");}
function closeCart(){document.getElementById("cartOverlay").classList.remove("open");document.getElementById("cartOverlay").setAttribute("aria-hidden","true");}
document.getElementById("filters").addEventListener("click",e=>{const btn=e.target.closest("[data-filter]");if(!btn)return;document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderProducts(btn.dataset.filter);});
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("cartOverlay").addEventListener("click",e=>{if(e.target.id==="cartOverlay")closeCart();});
document.getElementById("checkout").addEventListener("click",()=>{
  if(!cart.length){alert("Adicione produtos à sacola primeiro.");return;}
  if(WHATSAPP_NUMBER==="5588999999999"){alert("Antes de receber pedidos, configure o número de WhatsApp no início do arquivo script.js.");return;}
  const lines=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `• ${p.name} — ${x.qty} x ${money(p.price)}`;});
  const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  const msg=`Olá! Quero fazer um pedido na NEXORA FIT:\n${lines.join("\n")}\n\nTotal estimado: ${money(total)}\n\nPoderiam confirmar disponibilidade e formas de pagamento?`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");
});
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(WHATSAPP_NUMBER==="5588999999999"){alert("Configure primeiro o número de WhatsApp no arquivo script.js.");return;}
  const data=new FormData(e.currentTarget);
  const msg=`Olá! Meu nome é ${data.get("name")}.\nAssunto: ${data.get("subject")}.\nMensagem: ${data.get("message")}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");
});
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav");const open=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(open));});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
