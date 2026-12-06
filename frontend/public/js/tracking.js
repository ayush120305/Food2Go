// Offline Live Order Tracking Engine
const TrackingEngine = {
  currentStep: 2, // 1: Placed, 2: Preparing, 3: On The Way, 4: Delivered
  etaMinutes: 24,

  init(orderId) {
    this.renderOrderDetails(orderId);
    this.startLiveSimulation();
  },

  renderOrderDetails(orderId) {
    const orders = JSON.parse(localStorage.getItem("food2go_orders") || "[]");
    const order = orders.find(o => o.id === orderId) || {
      id: orderId || "ORD-982143",
      restaurantName: "The Biryani House",
      restaurantAddress: "Block M, Outer Circle, Connaught Place, Delhi",
      deliveryAddress: "Room 304, Block B, Knowledge Park III, Greater Noida",
      totalAmount: 512,
      createdAt: new Date().toISOString()
    };

    const idEl = document.getElementById("trackOrderId");
    const restEl = document.getElementById("trackRestName");
    const restAddrEl = document.getElementById("trackRestAddr");
    const userAddrEl = document.getElementById("trackUserAddr");
    const totalEl = document.getElementById("trackTotalPaid");

    if (idEl) idEl.textContent = `#${order.id}`;
    if (restEl) restEl.textContent = order.restaurantName || "Partner Restaurant";
    if (restAddrEl) restAddrEl.textContent = order.restaurantAddress || "Restaurant Hub";
    if (userAddrEl) userAddrEl.textContent = order.deliveryAddress || "Your Selected Delivery Address";
    if (totalEl) totalEl.textContent = `\u20B9${order.totalAmount}`;
  },

  startLiveSimulation() {
    const etaEl = document.getElementById("trackEtaCountdown");
    const scooter = document.getElementById("mapScooterMarker");
    const routeLine = document.getElementById("mapRouteActivePath");

    let progress = 35; // 0 to 100%

    const interval = setInterval(() => {
      this.etaMinutes = Math.max(2, this.etaMinutes - 1);
      if (etaEl) etaEl.textContent = `${this.etaMinutes} mins`;

      progress += 5;
      if (progress >= 60 && this.currentStep < 3) {
        this.currentStep = 3;
        this.updateStepUi();
      }

      if (scooter && routeLine) {
        // Move scooter along SVG coordinate path (from x:100, y:260 to x:640, y:120)
        const x = 100 + (progress / 100) * 540;
        const y = 260 - Math.sin((progress / 100) * Math.PI) * 90 - ((progress / 100) * 80);
        scooter.setAttribute("transform", `translate(${x}, ${y})`);
      }

      if (progress >= 100) {
        clearInterval(interval);
        this.currentStep = 4;
        this.updateStepUi();
        if (etaEl) etaEl.textContent = "Delivered!";
      }
    }, 4000);
  },

  updateStepUi() {
    const steps = document.querySelectorAll(".stepper-step");
    steps.forEach((step, idx) => {
      const stepNum = idx + 1;
      if (stepNum <= this.currentStep) {
        step.classList.add("active");
        if (stepNum < this.currentStep) step.classList.add("completed");
      } else {
        step.classList.remove("active", "completed");
      }
    });
  }
};

window.TrackingEngine = TrackingEngine;