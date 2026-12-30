const cart = [];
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
  const message = document.getElementById('order-message');
  if (!cart.length) {
    message.textContent = 'Please add at least one item before placing your order.';
    return;
  }
  message.textContent = 'Order prepared! Please complete your pickup details below. (Demo only — no payment or server submission.)';
  document.getElementById('pickup').scrollIntoView({ behavior: 'smooth' });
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

document.getElementById('notice-btn').addEventListener('click', () => {
  document.getElementById('special-message').textContent = 'Notice: Please keep your student ID ready when collecting your order.';
});
document.getElementById('combo-price').addEventListener('click', () => {
  document.getElementById('special-message').textContent = 'Chicken Biryani + Fresh Juice: ₹190 before the student discount.';
});

document.getElementById('pickup-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('student-name').value.trim();
  const slot = document.getElementById('pickup-slot').value;
  if (!name || !slot) return;
  document.getElementById('pickup-message').textContent = `Thanks, ${name}! Your pickup slot is ${slot}. (Demo booking only.)`;
});

updateCart();
