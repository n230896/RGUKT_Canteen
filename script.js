const cart = [];
let currentOrder = null;
let orderNumber = 1001;
const money = value => `₹${Math.round(value)}`;

function updateCart() {
  const cartItems = document.getElementById('cart-items');
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-count').textContent = count;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty">Your cart is empty. Add items from the menu above.</p>';
  } else {
    cartItems.innerHTML = cart.map((item, index) => `
      <div class="cart-row">
        <span><strong>${item.name}</strong> × ${item.qty}</span>
        <span>${money(item.price * item.qty)} <button class="remove" data-remove="${index}">Remove</button></span>
      </div>`).join('');
  }


  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = subtotal * 0.05;
  const discount = subtotal * 0.10;
  const total = subtotal + gst - discount;
  document.getElementById('subtotal').textContent = money(subtotal);
  document.getElementById('gst').textContent = money(gst);
  document.getElementById('discount').textContent = `−${money(discount)}`;
  document.getElementById('total').textContent = money(total);
}

document.querySelectorAll('.add-btn').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.food-card');
    const name = card.dataset.name;
    const existing = cart.find(item => item.name === name);
    if (existing) existing.qty += 1;
    else cart.push({ name, price: Number(card.dataset.price), qty: 1 });
    updateCart();
    button.textContent = 'Added ✓';
    setTimeout(() => button.textContent = 'Add to Cart', 850);
  });
});

document.getElementById('cart-items').addEventListener('click', event => {
  const index = event.target.dataset.remove;
  if (index === undefined) return;
  cart.splice(Number(index), 1);
  updateCart();
});

document.getElementById('clear-cart').addEventListener('click', () => {
  if (!cart.length) { showPopup('Cart is empty', '<p>There are no items to clear.</p>', ['OK']); return; }
  if (!window.confirm('Are you sure you want to clear all items from your cart?')) return;
  cart.length = 0;
  updateCart();
  document.getElementById('order-message').textContent = 'Your cart has been cleared.';
});

document.getElementById('combo').addEventListener('click', () => {
  [['Chicken Biryani', 150], ['Fresh Juice', 40]].forEach(([name, price]) => {
    const existing = cart.find(item => item.name === name);
    if (existing) existing.qty += 1;
    else cart.push({ name, price, qty: 1 });
  });
  updateCart();
  document.getElementById('order-message').textContent = 'Chef’s special combo added to your tray!';
});

document.getElementById('place-order').addEventListener('click', () => {
  if (!cart.length) {
    showPopup('Your cart is empty', '<p>Please add food items before confirming your order.</p>', ['OK']);
    return;
  }
  if (!window.confirm('Confirm your canteen order?')) return;
  currentOrder = { id: `RGK${orderNumber++}`, items: cart.map(item => ({ ...item })), status: 1 };
  document.getElementById('order-message').textContent = `Order ${currentOrder.id} confirmed! This is a demo order.`;
  showTracking();
});

let activeFilter = 'All';
function filterMenu() {
  const query = document.getElementById('search').value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll('.food-card').forEach(card => {
    const matchesType = activeFilter === 'All' || card.dataset.type === activeFilter;
    const matchesText = card.dataset.name.toLowerCase().includes(query) || card.textContent.toLowerCase().includes(query);
    const show = matchesType && matchesText;
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });
  document.getElementById('no-results').classList.toggle('hidden', visible !== 0);
}
document.getElementById('search').addEventListener('input', filterMenu);
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll('.filter').forEach(item => item.classList.toggle('active', item === button));
    filterMenu();
  });
});

updateCart();

// AOS: gentle reveal effects while scrolling.
if (window.AOS) {
  AOS.init({
    duration: 650,
    once: true,
    offset: 70
  });
}

// Vanilla Tilt: light 3D movement on food cards.
if (window.VanillaTilt) {
  VanillaTilt.init(document.querySelectorAll('.food-card'), {
    max: 5,
    speed: 450,
    glare: true,
    'max-glare': 0.12
  });
}

// Typed.js: rotating welcome messages in the hero section.
if (window.Typed && document.getElementById('hero-typed')) {
  new Typed('#hero-typed', {
    strings: [
      'Fresh, hygienic and affordable meals.',
      'Your campus favourites, served fresh.',
      'Order easily and enjoy your meal!'
    ],
    typeSpeed: 38,
    backSpeed: 22,
    backDelay: 1700,
    loop: true,
    smartBackspace: true
  });
}

function showPopup(title, content, buttons = ['OK']) {
  document.getElementById('popup-title').textContent = title;
  document.getElementById('popup-content').innerHTML = content;
  const actions = document.getElementById('popup-actions');
  actions.innerHTML = '';
  buttons.forEach(label => {
    const button = document.createElement('button');
    button.className = 'button' + (label === 'Cancel' ? ' button-light' : '');
    button.textContent = label;
    button.addEventListener('click', () => {
      if (label === 'View Menu') document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
      closePopup();
    });
    actions.appendChild(button);
  });
  document.getElementById('popup').hidden = false;
}

function closePopup() {
  document.getElementById('popup').hidden = true;
}

function showTracking() {
  if (!currentOrder) {
    showPopup('No active order', '<p>You have not placed an order yet. Add items to your cart and confirm your order to track it here.</p>', ['OK', 'View Menu']);
    return;
  }
  const steps = ['Order received by canteen', 'Food is being prepared', 'Ready for pickup'];
  const progress = steps.map((step, index) => `<div class="track-step ${index < currentOrder.status ? 'done' : ''}"><span class="track-dot"></span>${step}</div>`).join('');
  showPopup('Track Your Order', `<p><strong>Order ID: ${currentOrder.id}</strong></p><div class="track-steps">${progress}</div><p>Your order status is shown here as a demonstration. Live canteen tracking is not connected.</p>`, ['OK', 'Refresh Status']);
  const refresh = [...document.querySelectorAll('#popup-actions button')].find(button => button.textContent === 'Refresh Status');
  if (refresh) refresh.addEventListener('click', () => {
    currentOrder.status = Math.min(currentOrder.status + 1, 3);
    showTracking();
  });
}

document.getElementById('track-order').addEventListener('click', showTracking);
document.getElementById('canteen-alert').addEventListener('click', () => {
  showPopup('Canteen Alert', '<p>Welcome to NAYUDU Canteen! Please check your cart before confirming an order. Keep your student ID ready when collecting food.</p>', ['OK']);
});
document.getElementById('popup-close').addEventListener('click', closePopup);
document.getElementById('popup').addEventListener('click', event => {
  if (event.target.id === 'popup') closePopup();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closePopup();
});

window.addEventListener('load', () => {
    showPopup(
        'Welcome to NAYUDU Gari Canteen!',
        `
        <div class="welcome-popup">
            <img src="images/image.png" alt="NAYUDU Gari Canteen">
            <p>Fresh, tasty and affordable food for our campus.</p>
            <p>Browse the menu, add your favourites and enjoy!</p>
        </div>
        `,
        ['OK']
    );
});

// GSAP and ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Smooth scrolling with Lenis
const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    wheelMultiplier: 0.9
});

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// Hero entrance animation
gsap.from(".hero", {
    opacity: 0,
    y: 70,
    duration: 1.3,
    ease: "power3.out"
});

// Heading animation
gsap.from("h1", {
    opacity: 0,
    y: -35,
    duration: 1,
    ease: "back.out(1.7)"
});

// Menu heading reveal
gsap.from("#menu h2", {
    scrollTrigger: {
        trigger: "#menu",
        start: "top 80%"
    },
    opacity: 0,
    x: -60,
    duration: 0.9,
    ease: "power2.out"
});

// Food card stagger animation
gsap.from(".food-card", {
    scrollTrigger: {
        trigger: ".food-card",
        start: "top 85%"
    },
    opacity: 0,
    y: 65,
    scale: 0.85,
    duration: 0.8,
    stagger: 0.15,
    ease: "back.out(1.5)"
});

// 3D food card hover
if (typeof VanillaTilt !== "undefined") {
    VanillaTilt.init(document.querySelectorAll(".food-card"), {
        max: 7,
        speed: 500,
        glare: true,
        "max-glare": 0.2,
        scale: 1.03
    });
}

// Cart section reveal
gsap.from("#cart", {
    scrollTrigger: {
        trigger: "#cart",
        start: "top 85%"
    },
    opacity: 0,
    x: 80,
    duration: 1,
    ease: "power2.out"
});

// Button click animation
document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        gsap.fromTo(button,
            { scale: 0.92 },
            {
                scale: 1,
                duration: 0.35,
                ease: "elastic.out(1, 0.4)"
            }
        );
    });
});

// Popup entrance animation
const originalShowPopup = showPopup;

showPopup = function(title, content, buttons = ["OK"]) {
    originalShowPopup(title, content, buttons);

    const popupCard = document.querySelector(".popup-card");

    if (popupCard) {
        gsap.fromTo(popupCard,
            {
                opacity: 0,
                scale: 0.75,
                y: 60
            },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.65,
                ease: "back.out(1.7)"
            }
        );
    }
};

// Footer reveal
gsap.from("footer", {
    scrollTrigger: {
        trigger: "footer",
        start: "top 95%"
    },
    opacity: 0,
    y: 40,
    duration: 0.8
});