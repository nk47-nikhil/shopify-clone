// Store datasets provided by user with exact figures
const STORES_DATA = {
  1: {
    id: 1,
    name: "Store 01",
    tagline: "EVOC LAB Official",
    period: "Last 60 days",
    productPrice: 76,
    totalOrders: 1086,
    sessions: "1,78,783",
    totalSales: "AED 82,536",
    totalSalesRaw: 82536,
    orderCount: "1,086",
    conversionRate: "2.43%",
    growthSessions: "+14.7%",
    growthSales: "+18.2%",
    growthOrders: "+12.5%",
    growthConversion: "+0.3%",
    pendingOrdersCount: 37,
    todayOrders: 0,
    todayItems: 0,
    todaySalesReversals: "AED 0",
    todayFulfilled: 0,
    currencySymbol: "AED",
    avatarBg: "bg-[#e5a000]",
    avatarText: "EM",
    color: "#e5a000",
    startOrderNum: 1052,
    channelName: "Releasit COD Form",
    customerPool: [
      "Anoop Hameed", "Nadia -", "Jamal -", "jirata -", "Jahangeerkhan -",
      "Ahmed -", "محمد -", "حسن -", "Jawad Hassan", "Selva Kumar Kalidasan",
      "هرى ايكر جرى محمد", "عسكر -", "Imran Ali", "Aslam Farooqui", "Rashid Al-Nuaimi"
    ]
  },
  2: {
    id: 2,
    name: "Store 02",
    tagline: "YOUTH RC",
    period: "Last 90 days",
    productPrice: 599,
    totalOrders: 3847,
    sessions: "6,78,235",
    totalSales: "₹ 20,88,713",
    totalSalesRaw: 2088713,
    orderCount: "3,847",
    conversionRate: "3.67%",
    growthSessions: "+28.4%",
    growthSales: "+34.1%",
    growthOrders: "+26.8%",
    growthConversion: "+0.8%",
    pendingOrdersCount: 64,
    todayOrders: 2,
    todayItems: 3,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 1,
    currencySymbol: "₹",
    avatarBg: "bg-[#008060]",
    avatarText: "02",
    color: "#008060",
    startOrderNum: 2847,
    channelName: "Online Store",
    customerPool: [
      "Aarav Patel", "Rohan Sharma", "Priya Singh", "Ananya Gupta", "Vikram Verma",
      "Rahul Mehta", "Sneha Joshi", "Aditya Jain", "Deepak Rao", "Pooja Mishra",
      "Kavita Nair", "Amit Saxena", "Kunal Tiwari", "Sanjay Chauhan", "Divya Agarwal"
    ]
  },
  3: {
    id: 3,
    name: "Store 03",
    tagline: "Dropdash Prime",
    period: "Last 30 days",
    productPrice: 499,
    totalOrders: 846,
    sessions: "51,342",
    totalSales: "₹ 4,22,154",
    totalSalesRaw: 422154,
    orderCount: "846",
    conversionRate: "1.46%",
    growthSessions: "+8.3%",
    growthSales: "+11.0%",
    growthOrders: "+7.9%",
    growthConversion: "+0.15%",
    pendingOrdersCount: 22,
    todayOrders: 1,
    todayItems: 1,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 0,
    currencySymbol: "₹",
    avatarBg: "bg-[#2c6ecb]",
    avatarText: "03",
    color: "#2c6ecb",
    startOrderNum: 1846,
    channelName: "Dropdash COD Form",
    customerPool: [
      "Naveen Kumar", "Mohit Agarwal", "Sanjay Sharma", "Vikas Rathore", "Kunal Tiwari",
      "Mayank Sen", "Harsh Vardhan", "Sumit Roy", "Tarun Malhotra", "Vishal Dubey"
    ]
  },
  4: {
    id: 4,
    name: "Store 04",
    tagline: "Dropdash Plus",
    period: "Last 90 days",
    productPrice: 549,
    totalOrders: 2048,
    sessions: "2,87,121",
    totalSales: "₹ 11,24,352",
    totalSalesRaw: 1124352,
    orderCount: "2,046",
    conversionRate: "3.46%",
    growthSessions: "+21.5%",
    growthSales: "+23.9%",
    growthOrders: "+19.4%",
    growthConversion: "+0.5%",
    pendingOrdersCount: 45,
    todayOrders: 0,
    todayItems: 0,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 0,
    currencySymbol: "₹",
    avatarBg: "bg-[#8040b2]",
    avatarText: "04",
    color: "#8040b2",
    startOrderNum: 2046,
    channelName: "Releasit COD Form",
    customerPool: [
      "Divya Prakash", "Swati Reddy", "Simran Kaur", "Tarun Malhotra", "Kartik Chauhan",
      "Vishal Dubey", "Sachin Yadav", "Gaurav Soni", "Abhishek Tiwari", "Manish Rawat"
    ]
  },
  5: {
    id: 5,
    name: "Store 05",
    tagline: "Dropdash Express",
    period: "Last 90 days",
    productPrice: 549,
    totalOrders: 7486,
    sessions: "3,87,121",
    totalSales: "₹ 41,09,814",
    totalSalesRaw: 4109814,
    orderCount: "7,486",
    conversionRate: "4.12%",
    growthSessions: "+45.2%",
    growthSales: "+52.7%",
    growthOrders: "+48.9%",
    growthConversion: "+0.92%",
    pendingOrdersCount: 118,
    todayOrders: 5,
    todayItems: 7,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 3,
    currencySymbol: "₹",
    avatarBg: "bg-[#d72c0d]",
    avatarText: "05",
    color: "#d72c0d",
    startOrderNum: 7486,
    channelName: "Releasit COD Form",
    customerPool: [
      "Akash Bhatia", "Abhinav Shukla", "Rajesh Pillai", "Sunil Deshmukh", "Nikhil Trivedi",
      "Alok Pandey", "Prashant Bhatt", "Manish Rawat", "Bhupesh Goswami", "Dinesh Kulkarni"
    ]
  },
  6: {
    id: 6,
    name: "Store 06",
    tagline: "Test Store",
    period: "Last 30 days",
    productPrice: 449,
    totalOrders: 653,
    sessions: "23,451",
    totalSales: "₹ 2,93,197",
    totalSalesRaw: 293197,
    orderCount: "653",
    conversionRate: "2.72%",
    growthSessions: "+5.1%",
    growthSales: "+7.4%",
    growthOrders: "+6.0%",
    growthConversion: "+0.2%",
    pendingOrdersCount: 19,
    todayOrders: 0,
    todayItems: 0,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 0,
    currencySymbol: "₹",
    avatarBg: "bg-[#5c6ac4]",
    avatarText: "06",
    color: "#5c6ac4",
    startOrderNum: 653,
    channelName: "Online Store",
    customerPool: [
      "Test User Alpha", "Beta Customer", "Gamma Buyer", "Delta Client", "Epsilon Shopper"
    ]
  },
  7: {
    id: 7,
    name: "Store 07",
    tagline: "Emirflow Global",
    period: "Last 60 days",
    productPrice: 120,
    totalOrders: 4287,
    sessions: "73,973",
    totalSales: "AED 5,14,440",
    totalSalesRaw: 514440,
    orderCount: "4,287",
    conversionRate: "6.72%",
    growthSessions: "+38.6%",
    growthSales: "+62.4%",
    growthOrders: "+45.3%",
    growthConversion: "+1.85%",
    pendingOrdersCount: 52,
    todayOrders: 3,
    todayItems: 4,
    todaySalesReversals: "AED 0",
    todayFulfilled: 2,
    currencySymbol: "AED",
    avatarBg: "bg-[#00848e]",
    avatarText: "07",
    color: "#00848e",
    startOrderNum: 4287,
    channelName: "Releasit COD Form",
    customerPool: [
      "Tariq Al-Mansoor", "Fatima Al-Zahra", "Omar Farooq", "Zaid Bin-Khalid", "Layla Qasim",
      "Hamza Al-Sayed", "Rashid Al-Nuaimi", "Sultan Al-Ghamdi", "Majid Al-Hassan"
    ]
  }
};

// State
let currentStoreId = 2; // Default to Store 02 as shown in user screenshot
let currentView = "home"; // 'home' | 'orders'
let currentOrderTab = "all";
let orderSearchQuery = "";
let selectedOrderIds = new Set();
let storeSwitcherOpen = false;

// DOM Elements
const elements = {
  viewHome: document.getElementById("view-home"),
  viewOrders: document.getElementById("view-orders"),
  navHome: document.getElementById("nav-home"),
  navOrders: document.getElementById("nav-orders"),
  ordersSubmenu: document.getElementById("orders-submenu"),
  navOrdersBadge: document.getElementById("nav-orders-badge"),
  currentStoreAvatar: document.getElementById("current-store-avatar"),
  currentStoreName: document.getElementById("current-store-name"),
  storeSwitcherModal: document.getElementById("store-switcher-modal"),
  storesListContainer: document.getElementById("stores-list-container"),
  
  // Home elements
  homeDateBanner: document.getElementById("home-date-banner"),
  homeSessions: document.getElementById("home-sessions"),
  homeSessionsGrowth: document.getElementById("home-sessions-growth"),
  homeSales: document.getElementById("home-sales"),
  homeOrders: document.getElementById("home-orders"),
  homeConvRate: document.getElementById("home-conv-rate"),
  homeFulfillPill: document.getElementById("home-fulfill-pill"),
  homeCapturePill: document.getElementById("home-capture-pill"),
  homeGreeting: document.getElementById("home-greeting"),
  
  // Orders elements
  ordersTableBody: document.getElementById("orders-table-body"),
  ordersCountToday: document.getElementById("orders-count-today"),
  ordersItemsToday: document.getElementById("orders-items-today"),
  ordersReversalsToday: document.getElementById("orders-reversals-today"),
  ordersFulfilledToday: document.getElementById("orders-fulfilled-today"),
  ordersPaginationLabel: document.getElementById("orders-pagination-label"),
  ordersSearchInput: document.getElementById("orders-search-input")
};

function init() {
  const hash = window.location.hash.replace("#", "");
  if (hash === "orders") {
    currentView = "orders";
  } else {
    currentView = "home";
  }

  const savedStore = localStorage.getItem("shopify_selected_store");
  if (savedStore && STORES_DATA[savedStore]) {
    currentStoreId = parseInt(savedStore, 10);
  }

  setupEventListeners();
  renderStoreSwitcherList();
  applyStoreData();
  switchView(currentView, false);
}

// Generate distinct orders for the chosen store
function generateOrdersForStore(store) {
  const orders = [];
  const startOrderNum = store.startOrderNum || 1052;
  const price = store.productPrice;
  const custPool = store.customerPool || ["Customer A", "Customer B"];

  const orderDatesList = [
    "Nov 16 at 6:22 pm",
    "Nov 16 at 5:52 am",
    "Nov 15 at 6:36 am",
    "Nov 15 at 4:29 am",
    "Nov 15 at 12:55 am",
    "Nov 14 at 1:09 pm",
    "Nov 13 at 11:06 pm",
    "Nov 13 at 9:21 pm",
    "Nov 13 at 1:27 pm",
    "Nov 13 at 12:17 pm",
    "Nov 13 at 5:20 am",
    "Nov 13 at 1:45 am",
    "Nov 13 at 12:05 am",
    "Nov 12 at 8:54 pm",
    "Nov 12 at 3:15 pm",
    "Nov 11 at 10:20 am",
    "Nov 10 at 4:45 pm"
  ];

  for (let i = 0; i < 50; i++) {
    const orderNum = startOrderNum - i;
    const customer = custPool[i % custPool.length];
    
    let paymentStatus = "Payment pending";
    let fulfillmentStatus = "Unfulfilled";
    let isVoided = false;
    let itemsCount = "1 item";
    let orderTotal = `${store.currencySymbol} ${price}.00`;

    // Realistic voided rows matching screenshot pattern
    if (i === 3 || i === 6 || i === 7 || i === 8 || i === 9 || i === 15 || i === 22) {
      paymentStatus = "Voided";
      fulfillmentStatus = "Fulfillment not required";
      itemsCount = "0 items";
      orderTotal = `${store.currencySymbol} 0.00`;
      isVoided = true;
    }

    orders.push({
      id: orderNum,
      orderCode: `#${orderNum}`,
      date: orderDatesList[i % orderDatesList.length],
      customer: customer,
      channel: store.channelName || "Releasit COD Form",
      total: orderTotal,
      paymentStatus: paymentStatus,
      fulfillmentStatus: fulfillmentStatus,
      items: itemsCount,
      hasItemDropdown: i === 1,
      deliveryStatus: "",
      deliveryMethod: "Free shipping",
      tags: "releasit_cod_form",
      isVoided: isVoided,
      hasAlert: !isVoided
    });
  }

  return orders;
}

// Render Orders Table
function renderOrdersTable() {
  const store = STORES_DATA[currentStoreId] || STORES_DATA[2];
  const allOrders = generateOrdersForStore(store);
  
  const filtered = allOrders.filter(order => {
    if (orderSearchQuery.trim()) {
      const q = orderSearchQuery.toLowerCase();
      const match = order.orderCode.toLowerCase().includes(q) ||
                    order.customer.toLowerCase().includes(q) ||
                    order.channel.toLowerCase().includes(q) ||
                    order.total.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (currentOrderTab === "unfulfilled") {
      return order.fulfillmentStatus === "Unfulfilled";
    }
    if (currentOrderTab === "unpaid") {
      return order.paymentStatus === "Payment pending";
    }
    if (currentOrderTab === "open") {
      return !order.isVoided;
    }
    if (currentOrderTab === "closed") {
      return order.isVoided;
    }
    return true;
  });

  if (!elements.ordersTableBody) return;
  elements.ordersTableBody.innerHTML = "";

  if (filtered.length === 0) {
    elements.ordersTableBody.innerHTML = `
      <tr>
        <td colspan="9" class="py-12 text-center text-[#616161] text-[13px]">
          No orders found for this view
        </td>
      </tr>
    `;
    return;
  }

  filtered.forEach(order => {
    const isSelected = selectedOrderIds.has(order.id);
    const tr = document.createElement("tr");
    tr.className = `border-b border-[#e1e3e5] text-[12.5px] hover:bg-[#fafafa] transition-colors ${order.isVoided ? 'text-[#8c9196]' : 'text-[#303030]'} ${isSelected ? 'bg-[#f4f7fa]' : ''}`;
    
    let paymentBadge = "";
    if (order.paymentStatus === "Payment pending") {
      paymentBadge = `<span class="badge-pending inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium tracking-tight">
        <span class="badge-dot w-2 h-2 rounded-full border border-[#422400]"></span>
        Payment pending
      </span>`;
    } else {
      paymentBadge = `<span class="badge-voided inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium tracking-tight">
        <span class="w-1.5 h-1.5 rounded-full bg-[#474747]"></span>
        Voided
      </span>`;
    }

    let fulfillBadge = "";
    if (order.fulfillmentStatus === "Unfulfilled") {
      fulfillBadge = `<span class="badge-unfulfilled inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium tracking-tight">
        <span class="badge-dot w-2 h-2 rounded-full border border-[#453a00]"></span>
        Unfulfilled
      </span>`;
    } else {
      fulfillBadge = `<span class="badge-voided inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium tracking-tight">
        <span class="w-1.5 h-1.5 rounded-full bg-[#474747]"></span>
        Fulfillment not required
      </span>`;
    }

    const hasOrderChevron = order.orderCode === `#${store.startOrderNum - 2}`;
    const hasCustomerChevron = order.customer.includes("Jamal") || order.customer.includes("Singh");

    tr.innerHTML = `
      <td class="w-10 pl-4 pr-2 py-2.5">
        <input type="checkbox" data-order-id="${order.id}" ${isSelected ? 'checked' : ''} class="order-checkbox rounded-[3px] border-[#8c9196] text-[#1a1a1a] focus:ring-0 cursor-pointer w-4 h-4">
      </td>
      <td class="px-3.5 py-2.5 font-semibold whitespace-nowrap text-[#303030]">
        <div class="flex items-center gap-2">
          <span>${order.orderCode}</span>
          ${order.hasAlert ? `
            <img src="assets/alert_icon.svg" class="w-[17px] h-[17px] object-contain flex-shrink-0" alt="Alert">
          ` : ''}
          ${hasOrderChevron ? `
            <svg class="w-3 h-3 text-[#616161]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7 7"/></svg>
          ` : ''}
        </div>
      </td>
      <td class="px-3.5 py-2.5 whitespace-nowrap text-[#616161] ${order.isVoided ? 'line-through' : ''}">
        ${order.date}
      </td>
      <td class="px-3.5 py-2.5 whitespace-nowrap font-medium text-[#303030] ${order.isVoided ? 'line-through text-[#8c9196]' : ''}">
        <div class="flex items-center gap-1.5">
          <span>${order.customer}</span>
          ${hasCustomerChevron ? `
            <svg class="w-3 h-3 text-[#616161]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7 7"/></svg>
          ` : ''}
        </div>
      </td>
      <td class="px-3.5 py-2.5 whitespace-nowrap text-[#8c9196]"></td>
      <td class="px-3.5 py-2.5 whitespace-nowrap ${order.isVoided ? 'line-through text-[#8c9196]' : 'text-[#303030]'}">
        ${order.channel}
      </td>
      <td class="px-3.5 py-2.5 whitespace-nowrap ${order.isVoided ? 'line-through text-[#8c9196]' : 'text-[#303030]'}">
        ${order.total}
      </td>
      <td class="px-3.5 py-2.5 whitespace-nowrap">
        ${paymentBadge}
      </td>
      <td class="px-3.5 py-2.5 whitespace-nowrap pr-4">
        ${fulfillBadge}
      </td>
    `;
    elements.ordersTableBody.appendChild(tr);
  });

  document.querySelectorAll(".order-checkbox").forEach(cb => {
    cb.addEventListener("change", (e) => {
      const id = parseInt(e.target.dataset.orderId, 10);
      if (e.target.checked) selectedOrderIds.add(id);
      else selectedOrderIds.delete(id);
    });
  });
}

// Apply Store Data to entire UI
function applyStoreData() {
  const store = STORES_DATA[currentStoreId] || STORES_DATA[2];
  
  localStorage.setItem("shopify_selected_store", store.id);

  // 1. Sidebar Bottom Profile
  const storeAvatar = document.getElementById("current-store-avatar");
  const storeName = document.getElementById("current-store-name");
  if (storeAvatar) {
    storeAvatar.className = `w-6 h-6 rounded ${store.avatarBg} text-white font-bold text-[11px] flex items-center justify-center flex-shrink-0 shadow`;
    storeAvatar.textContent = store.avatarText;
  }
  if (storeName) {
    storeName.textContent = store.name;
  }

  // 2. Orders Nav Badge
  const navOrdersBadge = document.getElementById("nav-orders-badge");
  if (navOrdersBadge) {
    navOrdersBadge.textContent = store.pendingOrdersCount;
  }

  // 3. Home Metrics
  const homeDateBanner = document.getElementById("home-date-banner");
  if (homeDateBanner) {
    homeDateBanner.textContent = `${store.period} · All channels`;
  }

  const homeSessions = document.getElementById("home-sessions");
  if (homeSessions) {
    homeSessions.textContent = store.sessions;
  }

  const homeSessionsGrowth = document.getElementById("home-sessions-growth");
  if (homeSessionsGrowth) {
    homeSessionsGrowth.innerHTML = `
      <svg class="w-2.5 h-2.5 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>
      ${store.growthSessions}
    `;
  }

  const homeSales = document.getElementById("home-sales");
  if (homeSales) {
    homeSales.textContent = store.totalSales;
  }

  const homeOrders = document.getElementById("home-orders");
  if (homeOrders) {
    homeOrders.textContent = store.orderCount;
  }

  const homeConvRate = document.getElementById("home-conv-rate");
  if (homeConvRate) {
    homeConvRate.textContent = store.conversionRate;
  }

  // 4. Action Pills
  const fulfillPill = document.getElementById("home-fulfill-pill");
  if (fulfillPill) {
    fulfillPill.textContent = store.pendingOrdersCount;
  }

  const capturePill = document.getElementById("home-capture-pill");
  if (capturePill) {
    capturePill.textContent = store.pendingOrdersCount;
  }

  // 5. Orders Page Today Summary Cards
  const ordersCountToday = document.getElementById("orders-count-today");
  if (ordersCountToday) {
    ordersCountToday.textContent = store.todayOrders;
  }

  const ordersItemsToday = document.getElementById("orders-items-today");
  if (ordersItemsToday) {
    ordersItemsToday.textContent = store.todayItems;
  }

  const ordersReversalsToday = document.getElementById("orders-reversals-today");
  if (ordersReversalsToday) {
    ordersReversalsToday.textContent = store.todaySalesReversals;
  }

  const ordersFulfilledToday = document.getElementById("orders-fulfilled-today");
  if (ordersFulfilledToday) {
    ordersFulfilledToday.textContent = store.todayFulfilled;
  }

  // Re-render orders table with store-specific orders
  renderOrdersTable();
}

function switchStore(storeId) {
  currentStoreId = storeId;
  closeStoreSwitcher();
  applyStoreData();
  renderStoreSwitcherList();
}

function renderStoreSwitcherList() {
  const container = document.getElementById("stores-list-container");
  if (!container) return;
  container.innerHTML = "";

  Object.values(STORES_DATA).forEach(store => {
    const isCurrent = store.id === currentStoreId;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `w-full text-left p-2.5 rounded-xl flex items-center justify-between transition-all cursor-pointer ${
      isCurrent 
        ? "bg-[#252525] text-white ring-1 ring-[#3a3a3a]" 
        : "hover:bg-[#1f1f1f] text-gray-300"
    }`;

    btn.innerHTML = `
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-lg ${store.avatarBg} text-white font-bold text-xs flex items-center justify-center flex-shrink-0 shadow">
          ${store.avatarText}
        </div>
        <div>
          <div class="flex items-center gap-1.5">
            <span class="font-semibold text-xs text-white">${store.name}</span>
            <span class="text-[10px] px-1.5 py-0.2 rounded bg-[#333] text-gray-400">${store.period}</span>
          </div>
          <div class="text-[11px] text-[#8c9196] mt-0.5 flex items-center gap-1.5">
            <span>Price: <strong class="text-gray-200">${store.currencySymbol}${store.productPrice}</strong></span>
            <span>•</span>
            <span>Orders: <strong class="text-gray-200">${store.orderCount}</strong></span>
            <span>•</span>
            <span>Sales: <strong class="text-emerald-400">${store.totalSales}</strong></span>
          </div>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-[11px] font-semibold text-gray-400">${store.conversionRate}</span>
        ${isCurrent ? `
          <div class="w-4 h-4 rounded-full bg-[#008060] flex items-center justify-center text-white">
            <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
        ` : `
          <div class="w-4 h-4 rounded-full border border-gray-600"></div>
        `}
      </div>
    `;

    btn.addEventListener("click", () => {
      switchStore(store.id);
    });

    container.appendChild(btn);
  });
}

function switchView(viewName, updateHash = true) {
  currentView = viewName;
  if (updateHash) window.location.hash = viewName;

  if (viewName === "home") {
    elements.viewHome.classList.remove("hidden");
    elements.viewOrders.classList.add("hidden");
    
    elements.navHome.className = "flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-[13px] font-medium bg-[#242424] text-white";
    elements.navOrders.className = "flex items-center justify-between px-3 py-1.5 rounded-lg text-[13px] font-normal text-gray-300 hover:bg-[#1a1a1a] hover:text-white transition-colors cursor-pointer";
    elements.ordersSubmenu.classList.add("hidden");
  } else {
    elements.viewHome.classList.add("hidden");
    elements.viewOrders.classList.remove("hidden");
    
    elements.navHome.className = "flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-[13px] font-normal text-gray-300 hover:bg-[#1a1a1a] hover:text-white transition-colors cursor-pointer";
    elements.navOrders.className = "flex items-center justify-between px-3 py-1.5 rounded-lg text-[13px] font-medium bg-[#242424] text-white";
    elements.ordersSubmenu.classList.remove("hidden");

    renderOrdersTable();
  }
}

function openStoreSwitcher() {
  storeSwitcherOpen = true;
  elements.storeSwitcherModal.classList.remove("hidden");
}

function closeStoreSwitcher() {
  storeSwitcherOpen = false;
  elements.storeSwitcherModal.classList.add("hidden");
}

function toggleStoreSwitcher() {
  if (storeSwitcherOpen) closeStoreSwitcher();
  else openStoreSwitcher();
}

function setupEventListeners() {
  elements.navHome.addEventListener("click", (e) => {
    e.preventDefault();
    switchView("home");
  });

  elements.navOrders.addEventListener("click", (e) => {
    e.preventDefault();
    switchView("orders");
  });

  const profileBtn = document.getElementById("store-profile-btn");
  if (profileBtn) {
    profileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleStoreSwitcher();
    });
  }

  document.addEventListener("click", (e) => {
    if (storeSwitcherOpen && !elements.storeSwitcherModal.contains(e.target) && !document.getElementById("store-profile-btn").contains(e.target)) {
      closeStoreSwitcher();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && storeSwitcherOpen) closeStoreSwitcher();
  });

  document.querySelectorAll(".orders-filter-tab").forEach(tab => {
    tab.addEventListener("click", (e) => {
      document.querySelectorAll(".orders-filter-tab").forEach(t => {
        t.className = "orders-filter-tab px-2.5 py-1 text-[12px] font-normal text-[#616161] hover:text-[#303030] rounded cursor-pointer";
      });
      e.target.className = "orders-filter-tab px-2.5 py-1 text-[12px] font-medium text-[#303030] bg-[#ebebeb] rounded shadow-none cursor-pointer";
      currentOrderTab = e.target.dataset.tab;
      renderOrdersTable();
    });
  });

  if (elements.ordersSearchInput) {
    elements.ordersSearchInput.addEventListener("input", (e) => {
      orderSearchQuery = e.target.value;
      renderOrdersTable();
    });
  }

  const selectAll = document.getElementById("select-all-orders");
  if (selectAll) {
    selectAll.addEventListener("change", (e) => {
      const store = STORES_DATA[currentStoreId];
      const allOrders = generateOrdersForStore(store);
      if (e.target.checked) allOrders.forEach(o => selectedOrderIds.add(o.id));
      else selectedOrderIds.clear();
      renderOrdersTable();
    });
  }

  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "orders" || hash === "home") {
      switchView(hash, false);
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
