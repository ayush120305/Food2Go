// Authentication & User Session Manager (100% Offline)
const AuthManager = {
  getUsers() {
    const data = localStorage.getItem("food2go_registered_users");
    if (!data) {
      // Default demo accounts
      const defaults = [
        {
          id: "usr_1",
          name: "Ayush Sharma",
          email: "ayush@food2go.in",
          phone: "+91 98765 43210",
          password: "password123",
          city: "Greater Noida"
        }
      ];
      localStorage.setItem("food2go_registered_users", JSON.stringify(defaults));
      return defaults;
    }
    return JSON.parse(data);
  },

  getCurrentUser() {
    const user = localStorage.getItem("food2go_current_user");
    return user ? JSON.parse(user) : null;
  },

  isLoggedIn() {
    return !!this.getCurrentUser();
  },

  login(email, password) {
    const users = this.getUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!found) {
      // For friendly experience, if user isn't in mock DB, create a dynamic profile
      const newUser = {
        id: "usr_" + Date.now(),
        name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, l => l.toUpperCase()),
        email: email,
        phone: "+91 98765 43210",
        password: password,
        city: "Delhi"
      };
      users.push(newUser);
      localStorage.setItem("food2go_registered_users", JSON.stringify(users));
      localStorage.setItem("food2go_current_user", JSON.stringify(newUser));
      this.updateHeaderAuth();
      return { success: true, user: newUser };
    }

    if (found.password && found.password !== password) {
      return { success: false, message: "Incorrect password. Please try again." };
    }

    localStorage.setItem("food2go_current_user", JSON.stringify(found));
    this.updateHeaderAuth();
    return { success: true, user: found };
  },

  register(userData) {
    const users = this.getUsers();
    const exists = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());

    if (exists) {
      return { success: false, message: "An account with this email already exists." };
    }

    const newUser = {
      id: "usr_" + Date.now(),
      name: userData.name,
      email: userData.email,
      phone: userData.phone || "+91 98765 43210",
      password: userData.password,
      city: userData.city || "Greater Noida"
    };

    users.push(newUser);
    localStorage.setItem("food2go_registered_users", JSON.stringify(users));
    localStorage.setItem("food2go_current_user", JSON.stringify(newUser));
    this.updateHeaderAuth();
    return { success: true, user: newUser };
  },

  logout() {
    localStorage.removeItem("food2go_current_user");
    this.updateHeaderAuth();
    window.location.reload();
  },

  updateHeaderAuth() {
    const user = this.getCurrentUser();
    const navAccountLink = document.getElementById("navAccountLink");
    if (!navAccountLink) return;

    if (user) {
      const firstName = user.name.split(" ")[0];
      navAccountLink.innerHTML = `<span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:4px;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span><span>${firstName}</span>`;
      navAccountLink.href = "profile.html";
    } else {
      navAccountLink.innerHTML = `<span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:4px;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span><span>Sign In</span>`;
      navAccountLink.href = "login.html";
    }
  }
};

window.AuthManager = AuthManager;