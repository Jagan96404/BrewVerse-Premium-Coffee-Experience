/* BrewVerse Shopping Cart Manager */
class CartManager {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem('brewverse_cart')) || [
      {
        id: 'ethiopian-espresso',
        name: 'Ethiopian Espresso',
        price: 6.50,
        img: 'assets/images/ethiopian_espresso.png',
        quantity: 1
      }
    ];
    this.init();
  }

  init() {
    this.cartDrawer = document.getElementById('cart-drawer');
    this.cartTrigger = document.getElementById('cart-trigger');
    this.cartClose = document.getElementById('cart-close');
    this.cartBadge = document.getElementById('cart-badge');
    this.cartContainer = document.getElementById('cart-items-body');
    this.cartTotalEl = document.getElementById('cart-total');

    if (this.cartTrigger) {
      this.cartTrigger.addEventListener('click', () => this.openCart());
    }
    if (this.cartClose) {
      this.cartClose.addEventListener('click', () => this.closeCart());
    }

    // Delegate Add To Cart button events
    document.addEventListener('click', (e) => {
      const addBtn = e.target.closest('.add-to-cart-btn');
      if (addBtn) {
        const id = addBtn.dataset.id;
        const name = addBtn.dataset.name;
        const price = parseFloat(addBtn.dataset.price);
        const img = addBtn.dataset.img;
        this.addItem({ id, name, price, img });
        this.openCart();
      }
    });

    this.renderCart();
  }

  openCart() {
    if (this.cartDrawer) this.cartDrawer.classList.add('active');
  }

  closeCart() {
    if (this.cartDrawer) this.cartDrawer.classList.remove('active');
  }

  addItem(item) {
    const existing = this.cart.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({ ...item, quantity: 1 });
    }
    this.save();
  }

  removeItem(id) {
    this.cart = this.cart.filter(i => i.id !== id);
    this.save();
  }

  updateQuantity(id, change) {
    const item = this.cart.find(i => i.id === id);
    if (item) {
      item.quantity += change;
      if (item.quantity <= 0) {
        this.removeItem(id);
      } else {
        this.save();
      }
    }
  }

  save() {
    localStorage.setItem('brewverse_cart', JSON.stringify(this.cart));
    this.renderCart();
  }

  renderCart() {
    if (!this.cartContainer) return;

    let total = 0;
    let itemCount = 0;

    if (this.cart.length === 0) {
      this.cartContainer.innerHTML = `
        <div style="text-align: center; padding: 40px 0; color: var(--text-muted);">
          <i class="fa-solid fa-mug-hot" style="font-size: 3rem; margin-bottom: 16px; color: var(--color-gold);"></i>
          <p>Your coffee cart is empty.</p>
        </div>
      `;
    } else {
      this.cartContainer.innerHTML = this.cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        itemCount += item.quantity;

        return `
          <div class="cart-item-row">
            <img src="${item.img}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">$${item.price.toFixed(2)}</div>
              <div class="cart-item-qty">
                <button class="qty-btn" onclick="window.cart.updateQuantity('${item.id}', -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="window.cart.updateQuantity('${item.id}', 1)">+</button>
              </div>
            </div>
            <button onclick="window.cart.removeItem('${item.id}')" style="color: var(--text-muted);">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        `;
      }).join('');
    }

    if (this.cartBadge) this.cartBadge.textContent = itemCount;
    if (this.cartTotalEl) this.cartTotalEl.textContent = `$${total.toFixed(2)}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.cart = new CartManager();
});
