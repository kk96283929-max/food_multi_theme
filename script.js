/* Simple menu + cart script */
const menuData = [
  {id:1,name:'Margherita Pizza',price:250, img:'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=800&q=60'},
  {id:2,name:'Cheeseburger',price:150, img:'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=60'},
  {id:3,name:'Creamy Pasta',price:180, img:'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800&q=60'},
  {id:4,name:'Sushi Platter',price:420, img:'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=60'},
  {id:5,name:'Caesar Salad',price:140, img:'https://images.unsplash.com/photo-1556911220-e15b29be8c9a?w=800&q=60'},
  {id:6,name:'Chocolate Cake',price:120, img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60'}
];

const menuGrid = document.getElementById('menu-grid');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItemsEl = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout');
const themeSelect = document.getElementById('theme-select');

let cart = JSON.parse(localStorage.getItem('food_cart')) || [];

function renderMenu(){
  menuGrid.innerHTML = '';
  menuData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" loading="lazy" />
      <h4>${item.name}</h4>
      <p class="price">₹${item.price}</p>
      <div class="row">
        <button onclick='addToCart(${item.id})'>Add to Cart</button>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

function saveCart(){
  localStorage.setItem('food_cart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(id){
  const item = menuData.find(m=>m.id===id);
  cart.push({...item, qty:1});
  saveCart();
  alert(item.name + ' added to cart ✅');
}

function updateCartUI(){
  cartCount.textContent = cart.length;
  cartItemsEl.innerHTML = '';
  let total = 0;
  cart.forEach((it,idx) => {
    total += it.price * it.qty;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${it.img}" alt="${it.name}" />
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong>${it.name}</strong>
          <span>₹${it.price}</span>
        </div>
        <div style="display:flex;gap:8px;margin-top:6px;align-items:center">
          <button onclick="changeQty(${idx}, -1)">-</button>
          <span>${it.qty}</span>
          <button onclick="changeQty(${idx}, 1)">+</button>
          <button style="margin-left:auto;background:transparent;border:0;color:var(--muted);cursor:pointer" onclick="removeItem(${idx})">Remove</button>
        </div>
      </div>
    `;
    cartItemsEl.appendChild(div);
  });
  cartTotal.textContent = total;
}

function changeQty(index, delta){
  cart[index].qty = Math.max(1, cart[index].qty + delta);
  saveCart();
}

function removeItem(index){
  cart.splice(index,1);
  saveCart();
}

cartBtn.addEventListener('click', ()=>{
  cartModal.setAttribute('aria-hidden','false');
});

closeCart.addEventListener('click', ()=>{
  cartModal.setAttribute('aria-hidden','true');
});

checkoutBtn.addEventListener('click', ()=>{
  if(cart.length===0){ alert('Cart is empty! Add some items.'); return; }
  // simple checkout simulation
  alert('Order placed! Total: ₹' + cart.reduce((s,i)=>s + i.price*i.qty,0));
  cart = [];
  saveCart();
  cartModal.setAttribute('aria-hidden','true');
});

function initTheme(){
  const saved = localStorage.getItem('food_theme') || 'theme-minimal';
  document.body.className = saved;
  themeSelect.value = saved;
}

themeSelect.addEventListener('change', (e)=>{
  const v = e.target.value;
  document.body.className = v;
  localStorage.setItem('food_theme', v);
});

function removeAllCartsFromStorage(){
  // helper: not used automatically
  localStorage.removeItem('food_cart');
  localStorage.removeItem('food_theme');
}

window.addEventListener('load', ()=>{
  renderMenu();
  updateCartUI();
  initTheme();
  document.getElementById('year').textContent = new Date().getFullYear();
});
