// Global Cart Engine for Food2Go (100% Offline)
const CURR = '\u20B9';

const CartEngine = {
  getCart() {
    try {
      const data = localStorage.getItem("food2go_cart_data");
      const cart = data ? JSON.parse(data) : { restaurantId: null, items: [], appliedCoupon: null, discount: 0 };
      if (!cart || typeof cart !== "object") {
        return { restaurantId: null, items: [], appliedCoupon: null, discount: 0 };
      }
      if (!Array.isArray(cart.items)) {
        cart.items = [];
      }
      return cart;
    } catch (e) {
      return { restaurantId: null, items: [], appliedCoupon: null, discount: 0 };
    }
  },

  getItems() {
    return this.getCart().items;
  },

  saveCart(cart) {
    localStorage.setItem("food2go_cart_data", JSON.stringify(cart));
    this.updateCartBadge();
    window.dispatchEvent(new CustomEvent("cartUpdated", { detail: cart }));
  },

  addToCart(foodId, restaurantId) {
    const cart = this.getCart();
    let restaurant = null;
    if (typeof RESTAURANTS !== "undefined") {
      restaurant = RESTAURANTS.find(r => r.id === Number(restaurantId));
    }
    if (!restaurant) return;
    const food = restaurant.menu.find(f => f.id === Number(foodId));
    if (!food) return;

    if (cart.restaurantId && cart.restaurantId !== Number(restaurantId) && cart.items.length > 0) {
      if (!confirm("Your cart has items from another kitchen. Clear cart and add from " + restaurant.name + "?")) {
        return;
      }
      cart.items = [];
    }

    cart.restaurantId = Number(restaurantId);
    const existing = cart.items.find(i => i.id === Number(foodId));
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.items.push({
        id: food.id,
        restaurantId: Number(restaurantId),
        restaurantName: restaurant.name,
        name: food.name,
        price: food.price,
        isVeg: food.isVeg,
        image: food.image,
        quantity: 1
      });
    }

    this.saveCart(cart);
    this.showToast('Added ' + food.name + ' to cart!');
  },

  updateQuantity(foodId, delta) {
    const cart = this.getCart();
    const item = cart.items.find(i => i.id === Number(foodId));
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      cart.items = cart.items.filter(i => i.id !== Number(foodId));
    }
    if (cart.items.length === 0) {
      cart.restaurantId = null;
      cart.appliedCoupon = null;
      cart.discount = 0;
    }
    this.saveCart(cart);
  },

  clearCart() {
    this.saveCart({ restaurantId: null, items: [], appliedCoupon: null, discount: 0 });
  },

  applyCoupon(code) {
    const cart = this.getCart();
    const subtotal = this.calculateTotals().subtotal;
    const cleanCode = (code || "").trim().toUpperCase();

    if (cleanCode === "WELCOME50") {
      cart.appliedCoupon = cleanCode;
      cart.discount = Math.min(100, Math.round(subtotal * 0.5));
    } else if (cleanCode === "FOOD2GO") {
      if (subtotal < 499) {
        alert("FOOD2GO coupon is valid only on orders above " + CURR + "499.");
        return { success: false, message: "Valid only on orders above " + CURR + "499" };
      }
      cart.appliedCoupon = cleanCode;
      cart.discount = 120;
    } else if (cleanCode === "FREEDEL") {
      cart.appliedCoupon = cleanCode;
      cart.discount = 40;
    } else {
      alert("Invalid promo code. Available codes: WELCOME50, FOOD2GO, FREEDEL");
      return { success: false, message: "Invalid promo code." };
    }

    this.saveCart(cart);
    return { success: true, discount: cart.discount, message: "Coupon applied!" };
  },

  removeCoupon() {
    const cart = this.getCart();
    cart.appliedCoupon = null;
    cart.discount = 0;
    this.saveCart(cart);
  },

  calculateTotals() {
    const cart = this.getCart();
    let restaurant = null;
    if (typeof RESTAURANTS !== "undefined") {
      restaurant = RESTAURANTS.find(r => r.id === cart.restaurantId);
    }
    const subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

    let deliveryFee = 0;
    if (subtotal > 0) {
      const activeAddr = (window.AddressManager || window.AddressEngine) ? (window.AddressManager || window.AddressEngine).getActiveAddress() : null;
      const isSameCity = activeAddr && restaurant && activeAddr.city && restaurant.city && activeAddr.city.toLowerCase() === restaurant.city.toLowerCase();
      const baseFee = isSameCity ? 30 : 65;
      deliveryFee = subtotal >= 499 ? 0 : baseFee;
    }

    const platformFee = subtotal > 0 ? 5 : 0;
    const taxes = Math.round(subtotal * 0.05); // 5% GST
    const discount = cart.discount || 0;
    const grandTotal = Math.max(0, subtotal + deliveryFee + platformFee + taxes - discount);

    return {
      subtotal,
      itemCount,
      deliveryFee,
      platformFee,
      taxes,
      discount,
      grandTotal,
      restaurant
    };
  },

  getTotals() {
    return this.calculateTotals();
  },

  updateCartBadge() {
    const badge = document.getElementById("navCartCount");
    const bottomPill = document.getElementById("bottomCartPill");
    const { itemCount, grandTotal } = this.calculateTotals();

    if (badge) {
      badge.textContent = itemCount;
      badge.style.display = itemCount > 0 ? "inline-flex" : "none";
    }

    if (bottomPill) {
      if (itemCount > 0) {
        bottomPill.style.display = "flex";
        const countText = bottomPill.querySelector(".pill-count");
        const totalText = bottomPill.querySelector(".pill-total");
        if (countText) countText.textContent = itemCount + ' item' + (itemCount > 1 ? 's' : '');
        if (totalText) totalText.textContent = CURR + grandTotal;
      } else {
        bottomPill.style.display = "none";
      }
    }
  },

  showToast(msg) {
    let toast = document.getElementById("globalToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "globalToast";
      toast.className = "toast-notification";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  }
};

window.CartEngine = CartEngine;
