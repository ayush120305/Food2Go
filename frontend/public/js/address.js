// Address Management System for Delhi & Greater Noida (100% Offline)
const AddressManager = {
  defaultAddresses: [
    {
      id: "addr_1",
      title: "Hostel / College",
      type: "Other",
      flat: "Room 304, Block B",
      street: "Knowledge Park III",
      area: "Knowledge Park III",
      details: "Room 304, Block B, Knowledge Park III",
      city: "Greater Noida",
      pincode: "201310",
      isDefault: true
    },
    {
      id: "addr_2",
      title: "Home",
      type: "Home",
      flat: "House #142",
      street: "Commercial Belt Road",
      area: "Alpha 1",
      details: "House #142, Commercial Belt Road, Alpha 1",
      city: "Greater Noida",
      pincode: "201308",
      isDefault: false
    },
    {
      id: "addr_3",
      title: "Office",
      type: "Work",
      flat: "Suite 402, Regus Towers",
      street: "Outer Circle",
      area: "Connaught Place",
      details: "Suite 402, Regus Towers, Connaught Place",
      city: "Delhi",
      pincode: "110001",
      isDefault: false
    },
    {
      id: "addr_4",
      title: "South Delhi Residence",
      type: "Home",
      flat: "Flat 12-A, Gulmohar Enclave",
      street: "Aurobindo Marg",
      area: "Hauz Khas",
      details: "Flat 12-A, Gulmohar Enclave, Hauz Khas",
      city: "Delhi",
      pincode: "110016",
      isDefault: false
    }
  ],

  currentFilter: "All",

  getAddresses() {
    const saved = localStorage.getItem("food2go_addresses");
    if (!saved) {
      localStorage.setItem("food2go_addresses", JSON.stringify(this.defaultAddresses));
      return this.defaultAddresses;
    }
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length ? parsed : this.defaultAddresses;
    } catch {
      return this.defaultAddresses;
    }
  },

  getActiveAddress() {
    const list = this.getAddresses();
    const activeId = localStorage.getItem("food2go_active_address_id");
    const found = list.find(a => a.id === activeId);
    return found || list[0];
  },

  setActiveAddress(id) {
    localStorage.setItem("food2go_active_address_id", id);
    this.updateNavbarAddress();
    window.dispatchEvent(new CustomEvent("addressChanged", { detail: this.getActiveAddress() }));
    window.dispatchEvent(new CustomEvent("food2go_address_changed", { detail: this.getActiveAddress() }));
  },

  addAddress(newAddr) {
    const list = this.getAddresses();
    const details = newAddr.details || ((newAddr.flat ? newAddr.flat + ", " : "") + (newAddr.street || newAddr.area || ""));
    const created = {
      id: "addr_" + Date.now(),
      title: newAddr.title || "My Address",
      type: newAddr.type || "Home",
      flat: newAddr.flat || "",
      street: newAddr.street || "",
      area: newAddr.area || "",
      details: details,
      city: newAddr.city || "Greater Noida",
      pincode: newAddr.pincode || "201310",
      isDefault: false
    };
    list.unshift(created);
    localStorage.setItem("food2go_addresses", JSON.stringify(list));
    this.setActiveAddress(created.id);
    return created;
  },

  deleteAddress(id) {
    let list = this.getAddresses();
    if (list.length <= 1) {
      alert("At least one address must be saved.");
      return;
    }
    list = list.filter(a => a.id !== id);
    localStorage.setItem("food2go_addresses", JSON.stringify(list));
    this.setActiveAddress(list[0].id);
  },

  updateNavbarAddress() {
    const active = this.getActiveAddress();
    const areaEl = document.getElementById("navCurrentArea") || document.getElementById("headerCurrentArea");
    const cityEl = document.getElementById("navCurrentCity") || document.getElementById("headerCurrentCity");
    if (areaEl) areaEl.textContent = active.area || active.street || active.title;
    if (cityEl) cityEl.textContent = active.city;
  },

  openAddressModal() {
    let modal = document.getElementById("addressModal");
    if (!modal) {
      this.renderAddressModalHtml();
      modal = document.getElementById("addressModal");
    }
    this.renderAddressListInModal();
    if (modal) modal.style.display = "flex";
  },

  openModal() {
    this.openAddressModal();
  },

  closeAddressModal() {
    const modal = document.getElementById("addressModal");
    if (modal) modal.style.display = "none";
  },

  closeModal() {
    this.closeAddressModal();
  },

  filterCity(city) {
    this.currentFilter = city;
    document.querySelectorAll(".addr-filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });
    if (city === "All" && document.getElementById("filterBtnAll")) document.getElementById("filterBtnAll").classList.add("active");
    if (city === "Delhi" && document.getElementById("filterBtnDelhi")) document.getElementById("filterBtnDelhi").classList.add("active");
    if (city === "Greater Noida" && document.getElementById("filterBtnNoida")) document.getElementById("filterBtnNoida").classList.add("active");
    this.renderAddressListInModal();
  },

  showNewAddressForm() {
    const f = document.getElementById("newAddressForm");
    if (f) f.style.display = "block";
  },

  hideNewAddressForm() {
    const f = document.getElementById("newAddressForm");
    if (f) f.style.display = "none";
  },

  onCitySelectChange(val) {},

  saveNewAddress(e) {
    e.preventDefault();
    const title = (document.getElementById("newAddrTitle") || {}).value || "New Address";
    const city = (document.getElementById("newAddrCity") || {}).value || "Greater Noida";
    const area = (document.getElementById("newAddrArea") || {}).value || "";
    const details = (document.getElementById("newAddrDetails") || {}).value || "";
    this.addAddress({ title, city, area, details, flat: details, street: area });
    this.hideNewAddressForm();
    this.closeModal();
  },

  renderAddressModalHtml() {
    const div = document.createElement("div");
    div.id = "addressModal";
    div.className = "modal-backdrop";
    div.style.display = "none";
    div.innerHTML = `
      <div class="modal-card">
        <div class="modal-header" style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 14px; border-bottom: 1px solid var(--border-color);">
          <div>
            <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 4px;">Choose Delivery Location</h3>
            <p style="font-size: 0.85rem; color: var(--text-muted);">Serving premier zones across Delhi & Greater Noida</p>
          </div>
          <button onclick="AddressManager.closeModal()" class="modal-close-btn" style="cursor: pointer; background: none; border: none; font-size: 1.5rem;">&times;</button>
        </div>

        <div class="modal-body" style="padding-top: 16px;">
          <div style="display: flex; gap: 8px; margin-bottom: 16px;">
            <button onclick="AddressManager.filterCity('All')" class="btn btn-outline addr-filter-btn active" id="filterBtnAll" style="flex: 1; padding: 6px 12px; font-size: 0.82rem;">All</button>
            <button onclick="AddressManager.filterCity('Delhi')" class="btn btn-outline addr-filter-btn" id="filterBtnDelhi" style="flex: 1; padding: 6px 12px; font-size: 0.82rem;">Delhi</button>
            <button onclick="AddressManager.filterCity('Greater Noida')" class="btn btn-outline addr-filter-btn" id="filterBtnNoida" style="flex: 1; padding: 6px 12px; font-size: 0.82rem;">Greater Noida</button>
          </div>

          <div class="saved-address-list" id="savedAddressList"></div>

          <div style="margin-top: 20px; border-top: 1px dashed var(--border-color); padding-top: 16px;">
            <button onclick="AddressManager.showNewAddressForm()" class="btn btn-primary" style="width: 100%; font-size: 0.9rem;">
              + ADD NEW ADDRESS
            </button>
          </div>

          <form id="newAddressForm" onsubmit="AddressManager.saveNewAddress(event)" style="display: none; margin-top: 16px; background: #fdfdfd; border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 16px;">
            <h4 style="font-weight: 700; font-size: 0.95rem; margin-bottom: 12px;">Add New Delivery Address</h4>
            <div style="display: grid; gap: 10px;">
              <input type="text" id="newAddrTitle" placeholder="Label (e.g. Hostel, Home, Office)" required class="search-input" style="background: white;" />
              <select id="newAddrCity" required class="search-input" style="background: white;">
                <option value="Greater Noida">Greater Noida</option>
                <option value="Delhi">Delhi</option>
              </select>
              <input type="text" id="newAddrArea" placeholder="Area / Sector (e.g. Knowledge Park III, Alpha 1, CP)" required class="search-input" style="background: white;" />
              <input type="text" id="newAddrDetails" placeholder="House / Flat / Room / Tower No." required class="search-input" style="background: white;" />
              <div style="display: flex; gap: 8px; margin-top: 6px;">
                <button type="submit" class="btn btn-primary" style="flex: 1;">Save Address</button>
                <button type="button" onclick="AddressManager.hideNewAddressForm()" class="btn btn-outline" style="flex: 1;">Cancel</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(div);
  },

  renderAddressListInModal() {
    const container = document.getElementById("savedAddressList");
    if (!container) return;
    let addresses = this.getAddresses();
    if (this.currentFilter && this.currentFilter !== "All") {
      addresses = addresses.filter(a => a.city && a.city.toLowerCase() === this.currentFilter.toLowerCase());
    }
    const active = this.getActiveAddress();

    if (!addresses.length) {
      container.innerHTML = '<div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 0.9rem;">No addresses found for this city.</div>';
      return;
    }

    container.innerHTML = addresses.map(addr => `
      <div class="address-item-card ${addr.id === active.id ? 'active-addr' : ''}" onclick="AddressManager.selectAndClose('${addr.id}')" style="border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 12px; margin-bottom: 10px; cursor: pointer;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
          <span style="font-weight: 700; font-size: 0.95rem;">${addr.title || addr.type}</span>
          <span style="font-size: 0.8rem; font-weight: 700; color: var(--primary);">${addr.city}</span>
        </div>
        <div style="font-size: 0.85rem; color: var(--text-muted);">${addr.details || (addr.flat + ', ' + addr.area)}</div>
      </div>
    `).join('');
  },

  selectAndClose(id) {
    this.setActiveAddress(id);
    this.closeModal();
  },

  handleNewAddressSubmit(e) {
    this.saveNewAddress(e);
  }
};

window.AddressManager = AddressManager;
window.AddressEngine = AddressManager;
