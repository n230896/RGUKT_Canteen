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
  [['Chicken Biryani', 150],[['Pepsi',]] ['Fresh Juice', 40]].forEach(([name, price]) => {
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
  showPopup('Welcome to NAYUDU Gari Canteen!', '<p>Fresh, tasty and affordable food for our campus. Browse the menu, add your favourites to the cart and track your demo order.</p>', ['OK']);
});
