// Global App Initialization
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Address Bar
  if (window.AddressManager) {
    AddressManager.updateNavbarAddress();
  }

  // Initialize Cart Badges
  if (window.CartEngine) {
    CartEngine.updateCartBadge();
  }

  // Initialize Header Auth state
  if (window.AuthManager) {
    AuthManager.updateHeaderAuth();
  }

  // Address changed listener to update listings if on home or restaurants page
  window.addEventListener("addressChanged", (e) => {
    if (typeof renderRestaurants === "function") {
      renderRestaurants();
    }
  });
});

// Helper to get URL query params
function getUrlParam(param) {
  const params = new URLSearchParams(window.location.search);
  return params.get(param);
}