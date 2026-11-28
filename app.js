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
    period: "Last 30 days",
    productPrice: 76,
    totalOrders: 52,
    sessions: "737",
    totalSales: "AED 2,812",
    totalSalesRaw: 2812,
    orderCount: "52",
    conversionRate: "0%",
    growthSessions: "+8.1K%",
    growthSales: "+34.1%",
    growthOrders: "+26.8%",
    growthConversion: "+0.8%",
    pendingOrdersCount: 37,
    todayOrders: 0,
    todayItems: 0,
    todaySalesReversals: "AED 0",
    todayFulfilled: 0,
    todayDelivered: 0,
    currencySymbol: "AED",
    // Exact order list from the Shopify admin (newest first). v = voided.
    orders: [
      [1052,"Nov 16 at 6:22 pm","Anoop Hameed"],[1051,"Nov 16 at 5:52 am","Nadia -"],[1050,"Nov 15 at 6:36 am","Jamal -"],
      [1049,"Nov 15 at 4:29 am","Jirata -","v"],[1048,"Nov 15 at 12:55 am","Jahangeerkhan -"],[1047,"Nov 14 at 1:09 pm","Ahmed -"],
      [1046,"Nov 13 at 11:06 pm","سمير -","v"],[1045,"Nov 13 at 9:21 pm","حسن -","v"],[1044,"Nov 13 at 1:27 pm","Jawad Hassan","v"],
      [1043,"Nov 13 at 12:17 pm","Selva Kumar Kalidasan","v"],[1042,"Nov 13 at 5:20 am","هری ابکر جری محمد"],[1041,"Nov 13 at 1:45 am","عسكر -"],
      [1040,"Nov 13 at 12:05 am","Imran Ali"],[1039,"Nov 12 at 9:36 pm","Said Mohyy","v"],[1038,"Nov 12 at 2:05 pm","Abdulraheem -"],
      [1037,"Nov 12 at 12:32 pm","Vishnu -"],[1036,"Nov 12 at 10:09 am","Shamas -"],[1035,"Nov 12 at 1:28 am","Majed -"],
      [1034,"Nov 12 at 12:18 am","Shafi -"],[1033,"Nov 11 at 10:16 pm","Mohammed -"],[1032,"Nov 11 at 9:56 pm","Arundas Karunakaran"],
      [1031,"Nov 11 at 8:50 pm","سعيد -"],[1030,"Nov 10 at 9:23 pm","Syed Asif"],[1029,"Nov 10 at 7:54 am","Raees -"],
      [1028,"Nov 9 at 9:30 pm","Safiallah -"],[1027,"Nov 9 at 8:52 pm","TIPTUR SYED MOULA SHARIFF"],[1026,"Nov 9 at 4:32 pm","Rathan Castelino"],
      [1025,"Nov 9 at 4:19 pm","Ali akbar."],[1024,"Nov 9 at 4:09 pm","Ali -"],[1023,"Nov 9 at 7:21 am","Sreekumar Sree"],
      [1022,"Nov 8 at 9:21 pm","Md Wadood"],[1021,"Nov 8 at 4:05 pm","Jahir Khan"],[1020,"Nov 8 at 3:06 pm","Joseph Leenachen","v"],
      [1019,"Nov 8 at 1:11 pm","Yasser Gaber"],[1018,"Nov 8 at 2:21 am","احمد مخلف عبدالنبي"],[1017,"Nov 8 at 12:32 am","Ahmad -","v"],
      [1016,"Nov 7 at 5:39 pm","Mehboob -"],[1015,"Nov 7 at 4:43 pm","احمد الاحمد"],[1014,"Nov 7 at 9:01 am","Frank sheja","v"],
      [1013,"Nov 7 at 12:51 am","Muhammad -"],[1012,"Nov 6 at 10:52 pm","Najmudheen -","v"],[1011,"Nov 6 at 5:04 pm","William -"],
      [1010,"Nov 6 at 4:40 pm","VINOD -"],[1009,"Nov 6 at 3:02 pm","Alexvarghese -"],[1008,"Nov 6 at 3:46 am","Hussen Sammaan Jamaal","v"],
      [1007,"Nov 5 at 5:16 pm","حليمة سالم"],[1006,"Nov 5 at 4:25 pm","Saeed ullah"],[1005,"Nov 4 at 2:54 am","Md Habib khan","v"],
      [1004,"Nov 4 at 1:05 am","Harrison Arewoh","v"],[1003,"Nov 3 at 4:27 pm","Ali -","v"]
    ],
    abandonedCheckouts: [
      { id: "#41948726886592", created: "Nov 11 at 6:28 pm", customer: "m.javedzamin@gmail.com", region: "India", status: "Not recovered", total: "AED 76.00" },
      { id: "#41797245731008", created: "Oct 31 at 2:18 am", customer: "quiet.harbor503+emirflow.com@ilovemyemail.net", region: "India", status: "Not recovered", total: "AED 89.00" },
      { id: "#41797242192064", created: "Oct 31 at 2:18 am", customer: "quiet.harbor503+emirflow.com@ilovemyemail.net", region: "India", status: "Not recovered", total: "AED 89.00" }
    ],
    // Daily series for the home header charts (oldest -> today, 31 days),
    // read from the Shopify admin "Last 30 days" charts.
    charts: {
      sessions: {
        current:  [16,23,11,14,29,15,16,41,62,45,54,55,52,48,60,51,59,50,29,0,0,0,0,0,1,0,2,1,1,2,0],
        previous: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,1,1,1,1,2],
        ticks: [0, 20, 40, 60, 80],
        plotLeft: 64
      },
      sales: {
        current:  [0,0,0,0,76,152,198,-116,392,301,455,455,-312,227,378,378,0,152,76,0,0,0,0,0,0,0,0,0,0,0,0],
        previous: new Array(31).fill(0),
        ticks: [-500, 0, 500, 1000],
        plotLeft: 112.8
      },
      orders: {
        current:  [0,0,0,0,1,2,2,2,5,4,6,6,2,3,6,7,1,3,2,0,0,0,0,0,0,0,0,0,0,0,0],
        previous: new Array(31).fill(0),
        ticks: [0, 2, 4, 6, 8],
        plotLeft: 56.8
      },
      conversion: {
        current:  new Array(31).fill(0),
        previous: new Array(31).fill(0),
        ticks: [0, 50, 100],
        plotLeft: 80.8
      }
    },
    avatarBg: "bg-[#008060]",
    avatarText: "02",
    color: "#008060",
    startOrderNum: 1052,
    channelName: "Releasit COD Form",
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
  currentView = ["orders", "drafts", "abandoned"].includes(hash) ? hash : "home";

  const savedStore = localStorage.getItem("shopify_selected_store");
  if (savedStore && STORES_DATA[savedStore]) {
    currentStoreId = parseInt(savedStore, 10);
  }

  setupEventListeners();
  setupMetricPopup();
  renderStoreSwitcherList();
  applyStoreData();
  switchView(currentView, false);
}

// Generate distinct orders for the chosen store
function generateOrdersForStore(store) {
  if (Array.isArray(store.orders)) {
    const price = store.productPrice;
    return store.orders.map(([num, date, customer, flag]) => {
      const isVoided = flag === "v";
      return {
        id: num,
        orderCode: `#${num}`,
        date,
        customer,
        channel: store.channelName || "Releasit COD Form",
        total: `${store.currencySymbol} ${isVoided ? "0" : price}.00`,
        paymentStatus: isVoided ? "Voided" : "Payment pending",
        fulfillmentStatus: isVoided ? "Fulfillment not required" : "Unfulfilled",
        items: isVoided ? "0 items" : "1 item",
        deliveryStatus: "",
        deliveryMethod: "Free shipping",
        tags: "releasit_cod_form",
        isVoided,
        hasAlert: true
      };
    });
  }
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
    elements.ordersTableBody.innerHTML =
      '<tr><td colspan="13" style="height:96px;text-align:center;color:#616161;border-bottom:0">No orders found for this view</td></tr>';
    return;
  }

  const chev = ORDER_CHEVRON;
  const alertIcon = '<svg class="op-alert" viewBox="0 0 20 20" fill="none"><path d="M10 3.4a5.35 5.35 0 0 0-5.35 5.35c0 2.62 1.86 4.6 4.5 6.78a1.35 1.35 0 0 0 1.7 0c2.64-2.18 4.5-4.16 4.5-6.78A5.35 5.35 0 0 0 10 3.4Z" stroke="#e2221a" stroke-width="1.5"/><path d="M10 6.1v3.4" stroke="#e2221a" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="11.75" r=".95" fill="#e2221a"/></svg>';

  const badge = (cls, text) =>
    `<span class="op-badge ${cls}"><span class="op-badge-dot"></span>${text}</span>`;

  filtered.forEach(order => {
    const isSelected = selectedOrderIds.has(order.id);
    const v = order.isVoided;
    const st = v ? "op-strike" : "";
    const tr = document.createElement("tr");
    tr.className = `op-row${v ? " is-voided" : ""}${isSelected ? " is-selected" : ""}`;
    const paymentBadge = order.paymentStatus === "Payment pending"
      ? badge("op-badge-pending", "Payment pending")
      : badge("op-badge-neutral", order.paymentStatus);
    const fulfillBadge = order.fulfillmentStatus === "Unfulfilled"
      ? badge("op-badge-unfulfilled", "Unfulfilled")
      : badge("op-badge-neutral", order.fulfillmentStatus);

    tr.innerHTML = `
      <td style="padding-left:14.4px"><input type="checkbox" data-order-id="${order.id}" ${isSelected ? "checked" : ""} class="order-checkbox op-check" aria-label="Select order ${order.orderCode}"></td>
      <td><span class="op-num ${st}">${order.orderCode}</span></td>
      <td><span class="op-cell-inner">${order.hasAlert ? alertIcon : ""}${chev}</span></td>
      <td><span class="${st}">${order.date}</span></td>
      <td><span class="op-cell-inner"><span class="op-cust ${st}">${order.customer}</span>${chev}</span></td>
      <td></td>
      <td><span class="${st}">${order.channel}</span></td>
      <td class="op-right"><span class="${st}">${order.total}</span></td>
      <td style="padding-left:28px">${paymentBadge}</td>
      <td>${fulfillBadge}</td>
      <td><span class="op-cell-inner"><span class="${st}">${order.items}</span>${chev}</span></td>
      <td>${order.deliveryStatus || ""}</td>
      <td><span class="${st}">${order.deliveryMethod}</span></td>`;
    elements.ordersTableBody.appendChild(tr);
  });

  document.querySelectorAll(".order-checkbox").forEach(cb => {
    cb.addEventListener("click", e => e.stopPropagation());
    cb.addEventListener("change", (e) => {
      const id = parseInt(e.target.dataset.orderId, 10);
      if (e.target.checked) selectedOrderIds.add(id);
      else selectedOrderIds.delete(id);
      e.target.closest("tr").classList.toggle("is-selected", e.target.checked);
    });
  });
}

const ORDER_CHEVRON = '<svg class="op-hchev" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.72 8.47a.75.75 0 0 1 1.06 0l3.47 3.47 3.47-3.47a.75.75 0 1 1 1.06 1.06l-4 4a.75.75 0 0 1-1.06 0l-4-4a.75.75 0 0 1 0-1.06Z"/></svg>';

// Abandoned checkouts table
function renderAbandonedTable() {
  const body = document.getElementById("abandoned-table-body");
  if (!body) return;
  const store = STORES_DATA[currentStoreId] || STORES_DATA[2];
  const input = document.getElementById("abandoned-search-input");
  const q = input ? input.value.trim().toLowerCase() : "";
  const rows = (store.abandonedCheckouts || []).filter(r =>
    !q || [r.id, r.customer, r.region, r.total].join(" ").toLowerCase().includes(q));
  if (!rows.length) {
    body.innerHTML = '<tr><td colspan="8" style="height:96px;text-align:center;color:#616161;border-bottom:0">No abandoned checkouts found</td></tr>';
    return;
  }
  body.innerHTML = rows.map(r => `
    <tr class="op-row">
      <td class="op-nolast" style="padding-left:14.4px"><input type="checkbox" class="op-check" aria-label="Select checkout ${r.id}"></td>
      <td class="op-nolast"><span class="op-num op-num-light">${r.id}</span></td>
      <td class="op-nolast">${r.created}</td>
      <td class="op-nolast"><span class="op-cell-inner"><span>${r.customer}</span>${ORDER_CHEVRON}</span></td>
      <td class="op-nolast">${r.region}</td>
      <td class="op-nolast"><span class="op-badge op-badge-pending op-badge-plain">${r.status}</span></td>
      <td class="op-nolast op-right">${r.total}</td>
      <td class="op-nolast"></td>
    </tr>`).join("");
  body.querySelectorAll(".op-check").forEach(cb => cb.addEventListener("click", e => e.stopPropagation()));
}

// Apply Store Data to entire UI
function applyStoreData() {
  const store = STORES_DATA[currentStoreId] || STORES_DATA[2];
  
  localStorage.setItem("shopify_selected_store", store.id);

  // 1. Sidebar Bottom Profile
  const storeAvatar = document.getElementById("current-store-avatar");
  const storeName = document.getElementById("current-store-name");
  if (storeAvatar) {
    storeAvatar.className = `sb-store-avatar ${store.avatarBg} text-white`;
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
    homeSessionsGrowth.textContent = store.growthSessions;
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

  const ordersDeliveredToday = document.getElementById("orders-delivered-today");
  if (ordersDeliveredToday) {
    ordersDeliveredToday.textContent = store.todayDelivered || 0;
  }

  // Re-render orders table with store-specific orders
  renderOrdersTable();
  renderAbandonedTable();

  // Header sparklines / open chart pop-up follow the selected store
  refreshHeaderCharts();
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

const ORDER_VIEWS = ["orders", "drafts", "abandoned"];
const VALID_VIEWS = ["home"].concat(ORDER_VIEWS);

function switchView(viewName, updateHash = true) {
  if (!VALID_VIEWS.includes(viewName)) viewName = "home";
  currentView = viewName;
  if (updateHash) window.location.hash = viewName;

  const views = {
    home: elements.viewHome,
    orders: elements.viewOrders,
    drafts: document.getElementById("view-drafts"),
    abandoned: document.getElementById("view-abandoned")
  };
  Object.entries(views).forEach(([name, el]) => {
    if (el) el.classList.toggle("hidden", name !== viewName);
  });

  const inOrders = ORDER_VIEWS.includes(viewName);
  elements.navHome.classList.toggle("is-active", viewName === "home");
  elements.navOrders.classList.toggle("is-active", viewName === "orders");
  elements.navOrders.classList.toggle("is-parent", viewName === "drafts" || viewName === "abandoned");
  elements.ordersSubmenu.classList.toggle("hidden", !inOrders);
  const navDrafts = document.getElementById("nav-drafts");
  const navAbandoned = document.getElementById("nav-abandoned");
  if (navDrafts) navDrafts.classList.toggle("is-active", viewName === "drafts");
  if (navAbandoned) navAbandoned.classList.toggle("is-active", viewName === "abandoned");

  if (viewName !== "home" && typeof closeMetricPopup === "function") closeMetricPopup();
  if (viewName === "orders") renderOrdersTable();
  if (viewName === "abandoned") renderAbandonedTable();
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

  const viewSelect = document.getElementById("orders-view-select");
  const viewMenu = document.getElementById("orders-view-menu");
  if (viewSelect && viewMenu) {
    viewSelect.addEventListener("click", (e) => {
      e.stopPropagation();
      viewMenu.classList.toggle("hidden");
    });
    document.addEventListener("click", (e) => {
      if (!viewMenu.contains(e.target)) viewMenu.classList.add("hidden");
    });
  }
  document.querySelectorAll(".orders-filter-tab").forEach(tab => {
    tab.addEventListener("click", (e) => {
      document.querySelectorAll(".orders-filter-tab").forEach(t => t.classList.remove("is-current"));
      e.currentTarget.classList.add("is-current");
      currentOrderTab = e.currentTarget.dataset.tab;
      const label = document.getElementById("orders-view-label");
      if (label) label.textContent = e.currentTarget.textContent;
      if (viewMenu) viewMenu.classList.add("hidden");
      renderOrdersTable();
    });
  });

  ["drafts", "abandoned"].forEach(name => {
    const link = document.getElementById(`nav-${name}`);
    if (link) link.addEventListener("click", (e) => {
      e.preventDefault();
      switchView(name);
    });
  });

  const abandonedSearch = document.getElementById("abandoned-search-input");
  if (abandonedSearch) abandonedSearch.addEventListener("input", renderAbandonedTable);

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
    if (VALID_VIEWS.includes(hash)) {
      switchView(hash, false);
    }
  });
}

/* ==========================================================================
   HOME HEADER METRICS — sparklines + hover chart pop-up
   ========================================================================== */

const METRIC_META = {
  sessions:   { title: "Sessions over time",        desc: "Number of user sessions in your online store",                                   kind: "count" },
  sales:      { title: "Total sales over time",     desc: "Amount spent (subtotal, taxes, shipping, sales reversals, discounts, fees, etc.)", kind: "money" },
  orders:     { title: "Orders over time",          desc: "Number of orders across all sales channels",                                     kind: "count" },
  conversion: { title: "Conversion rate over time", desc: "Percentage of online store sessions that result in a sale",                      kind: "percent" }
};

const CHART = { top: 120, bottom: 344, right: 592, labelGap: 22.4, xLabelY: 369.6, days: 31 };
const SHAPE = STORES_DATA[2].charts; // reference shapes used to synthesise other stores' series

let activeMetric = null;
let metricHideTimer = null;

function parseNum(str) {
  return parseFloat(String(str).replace(/[^0-9.\-]/g, "")) || 0;
}

function scaleSeries(shape, total, integer) {
  const sum = shape.reduce((a, b) => a + b, 0) || 1;
  return shape.map(v => {
    const x = (v / sum) * total;
    return integer ? Math.round(x) : Math.round(x * 100) / 100;
  });
}

// Series for a store: hand-entered data when available, otherwise derived from its totals.
function getStoreCharts(store) {
  if (store.charts) return store.charts;
  if (store._generatedCharts) return store._generatedCharts;
  const sessionsTotal = parseNum(store.sessions);
  const ordersTotal = store.totalOrders || parseNum(store.orderCount);
  const conv = parseNum(store.conversionRate);
  const salesShape = SHAPE.orders.current.map((v, i) => v + (i % 5 === 0 && v ? 0.4 : 0));
  const cur = {
    sessions: scaleSeries(SHAPE.sessions.current, sessionsTotal, true),
    sales: scaleSeries(salesShape, store.totalSalesRaw || 0, false),
    orders: scaleSeries(SHAPE.orders.current, ordersTotal, true),
    conversion: SHAPE.sessions.current.map(v => (v ? Math.round(conv * 100) / 100 : 0))
  };
  const prevFactor = 0.82;
  const charts = {};
  Object.keys(cur).forEach(key => {
    charts[key] = {
      current: cur[key],
      previous: cur[key].map(v => Math.round(v * prevFactor * 100) / 100)
    };
  });
  store._generatedCharts = charts;
  return charts;
}

// d3-style "nice" ticks (always include 0)
function niceTicks(min, max) {
  min = Math.min(0, min);
  max = Math.max(max, min + 1);
  const span = max - min;
  const raw = span / 4;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map(m => m * pow).find(s => s >= raw) || 10 * pow;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step / 1000; v += step) ticks.push(Math.round(v * 1000) / 1000);
  return ticks;
}

function abbrev(n) {
  const a = Math.abs(n);
  const fmt = v => (Math.round(v * 10) / 10).toString();
  if (a >= 1e6) return fmt(a / 1e6) + "M";
  if (a >= 1e3) return fmt(a / 1e3) + "K";
  return fmt(a);
}

function formatTick(v, kind, store) {
  if (kind === "money") return (v < 0 ? "-" : "") + store.currencySymbol + " " + abbrev(v);
  if (kind === "percent") return abbrev(v) + "%";
  return (v < 0 ? "-" : "") + abbrev(v);
}

function formatMoney2(store, value) {
  const locale = store.currencySymbol === "₹" ? "en-IN" : "en-US";
  return store.currencySymbol + " " + Number(value).toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Monotone cubic interpolation (same behaviour as d3.curveMonotoneX)
function monotonePath(pts) {
  const n = pts.length;
  if (n === 0) return "";
  if (n === 1) return `M${pts[0][0]},${pts[0][1]}`;
  const dx = [], dy = [], m = [];
  for (let i = 0; i < n - 1; i++) {
    dx.push(pts[i + 1][0] - pts[i][0]);
    dy.push(pts[i + 1][1] - pts[i][1]);
    m.push(dy[i] / dx[i]);
  }
  const t = new Array(n);
  t[0] = m[0];
  t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (m[i - 1] * m[i] <= 0) t[i] = 0;
    else {
      const w1 = 2 * dx[i] + dx[i - 1];
      const w2 = dx[i] + 2 * dx[i - 1];
      t[i] = (w1 + w2) / (w1 / m[i - 1] + w2 / m[i]);
    }
  }
  if (n === 2) { t[0] = t[1] = m[0]; }
  let d = `M${pts[0][0].toFixed(2)},${pts[0][1].toFixed(2)}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3;
    d += `C${(pts[i][0] + h).toFixed(2)},${(pts[i][1] + h * t[i]).toFixed(2)} ` +
         `${(pts[i + 1][0] - h).toFixed(2)},${(pts[i + 1][1] - h * t[i + 1]).toFixed(2)} ` +
         `${pts[i + 1][0].toFixed(2)},${pts[i + 1][1].toFixed(2)}`;
  }
  return d;
}

// Horizontal-tangent smoothing (d3.curveBumpX) — the curve style Shopify uses for its line charts
function bumpPath(pts) {
  if (!pts.length) return "";
  let d = `M${pts[0][0].toFixed(2)},${pts[0][1].toFixed(2)}`;
  for (let i = 1; i < pts.length; i++) {
    const mx = ((pts[i - 1][0] + pts[i][0]) / 2).toFixed(2);
    d += `C${mx},${pts[i - 1][1].toFixed(2)} ${mx},${pts[i][1].toFixed(2)} ${pts[i][0].toFixed(2)},${pts[i][1].toFixed(2)}`;
  }
  return d;
}

function shortDate(d) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function rangeLabel(start, end) {
  const sameYear = start.getFullYear() === end.getFullYear();
  const s = sameYear ? shortDate(start) : `${shortDate(start)}, ${start.getFullYear()}`;
  return `${s} – ${shortDate(end)}, ${end.getFullYear()}`;
}

function chartDates() {
  const end = new Date();
  end.setHours(0, 0, 0, 0);
  const start = new Date(end); start.setDate(end.getDate() - (CHART.days - 1));
  const prevEnd = new Date(start); prevEnd.setDate(start.getDate() - 1);
  const prevStart = new Date(start); prevStart.setDate(start.getDate() - CHART.days);
  return { start, end, prevStart, prevEnd };
}

let measureCtx = null;
function textWidth(str) {
  if (!measureCtx) measureCtx = document.createElement("canvas").getContext("2d");
  measureCtx.font = '420 11px "Inter", sans-serif';
  return measureCtx.measureText(str).width;
}

function renderMetricChart(metric, store) {
  const svg = document.getElementById("hm-pop-chart");
  if (!svg) return;
  const meta = METRIC_META[metric];
  const data = getStoreCharts(store)[metric];
  const all = data.current.concat(data.previous);
  const ticks = data.ticks || niceTicks(Math.min(...all), Math.max(...all));
  const labels = ticks.map(v => formatTick(v, meta.kind, store));
  const left = data.plotLeft || (25.6 + Math.max(...labels.map(textWidth)) + 24);
  const t0 = ticks[0], tN = ticks[ticks.length - 1];
  const yOf = v => CHART.bottom - ((v - t0) / (tN - t0 || 1)) * (CHART.bottom - CHART.top);
  const n = data.current.length;
  const xOf = i => left + i * (CHART.right - left) / (n - 1);

  let out = "";
  ticks.forEach((v, i) => {
    const y = yOf(v);
    out += `<line x1="${left}" x2="${CHART.right}" y1="${y}" y2="${y}" stroke="#ebebeb" stroke-width="1"/>`;
    out += `<text x="${left - CHART.labelGap}" y="${y + 4}" text-anchor="end">${labels[i]}</text>`;
  });

  const { start } = chartDates();
  for (let i = 0; i < n - 1; i += 4) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    out += `<text x="${xOf(i)}" y="${CHART.xLabelY}" text-anchor="middle">${shortDate(d)}</text>`;
  }

  const prevPts = data.previous.map((v, i) => [xOf(i), yOf(v)]);
  const curPts = data.current.map((v, i) => [xOf(i), yOf(v)]);
  out += `<path d="${bumpPath(prevPts)}" fill="none" stroke="#73c6e8" stroke-width="2" stroke-dasharray="3 4"/>`;
  out += `<path d="${bumpPath(curPts.slice(0, n - 1))}" fill="none" stroke="#00a0ee" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  out += `<path d="${bumpPath(curPts.slice(n - 2))}" fill="none" stroke="#00a0ee" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="0.01 4"/>`;
  svg.innerHTML = out;
}

function renderMetricPopup(metric) {
  const store = STORES_DATA[currentStoreId] || STORES_DATA[2];
  const meta = METRIC_META[metric];
  const valueEl = document.getElementById("hm-pop-value");
  const pctEl = document.getElementById("hm-pop-pct");
  let value = "";
  if (metric === "sessions") value = store.sessions;
  else if (metric === "sales") value = formatMoney2(store, store.totalSalesRaw || parseNum(store.totalSales));
  else if (metric === "orders") value = store.orderCount;
  else value = store.conversionRate;
  valueEl.textContent = value;
  pctEl.textContent = metric === "sessions" ? store.growthSessions : "";
  document.getElementById("hm-pop-title").textContent = meta.title;
  document.getElementById("hm-pop-desc").textContent = meta.desc;
  const { start, end, prevStart, prevEnd } = chartDates();
  document.getElementById("hm-pop-range-cur").textContent = rangeLabel(start, end);
  document.getElementById("hm-pop-range-prev").textContent = rangeLabel(prevStart, prevEnd);
  renderMetricChart(metric, store);
}

// Mini sparklines in the header, drawn from the same series as the pop-up charts
function renderHeaderSparklines() {
  const store = STORES_DATA[currentStoreId] || STORES_DATA[2];
  const charts = getStoreCharts(store);
  document.querySelectorAll(".hm-spark[data-spark]").forEach(svg => {
    const key = svg.dataset.spark;
    const series = charts[key].current;
    // light smoothing so the mini line reads like Shopify's
    const sm = series.map((v, i) => {
      const w = series.slice(Math.max(0, i - 2), i + 3);
      return w.reduce((a, b) => a + b, 0) / w.length;
    });
    const min = Math.min(...sm), max = Math.max(...sm);
    const flat = max - min < 1e-9;
    const W = 19.2, H = 12, pad = 1.2;
    const pts = sm.map((v, i) => [
      pad + i * (W - 2 * pad) / (sm.length - 1),
      flat ? H / 2 + 0.4 : H - pad - ((v - min) / (max - min)) * (H - 2 * pad)
    ]);
    const id = `hmSpark-${key}`;
    let stops;
    if (flat) stops = '<stop offset="0" stop-color="#8f8f8f"/><stop offset="1" stop-color="#e6e6e6"/>';
    else if (key === "sessions") stops = '<stop offset="0" stop-color="#8fdc86"/><stop offset="1" stop-color="#17a409"/>';
    else stops = '<stop offset="0" stop-color="#dedede"/><stop offset="1" stop-color="#8a8a8a"/>';
    svg.innerHTML =
      `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="${W}" y1="0" y2="0">${stops}</linearGradient></defs>` +
      `<path d="${flat ? `M${pad},${pts[0][1]}H${W - pad}` : monotonePath(pts)}" stroke="url(#${id})" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  });
}

function openMetricPopup(metric) {
  clearTimeout(metricHideTimer);
  const wrap = document.getElementById("home-metrics");
  const pop = document.getElementById("home-metric-pop");
  if (!wrap || !pop) return;
  activeMetric = metric;
  wrap.classList.add("has-active");
  wrap.querySelectorAll(".hm-metric").forEach(b => b.classList.toggle("is-active", b.dataset.metric === metric));
  renderMetricPopup(metric);
  pop.classList.add("is-open");
  pop.setAttribute("aria-hidden", "false");
}

function closeMetricPopup() {
  const wrap = document.getElementById("home-metrics");
  const pop = document.getElementById("home-metric-pop");
  activeMetric = null;
  if (wrap) {
    wrap.classList.remove("has-active");
    wrap.querySelectorAll(".hm-metric").forEach(b => b.classList.remove("is-active"));
  }
  if (pop) {
    pop.classList.remove("is-open");
    pop.setAttribute("aria-hidden", "true");
  }
}

function scheduleMetricClose() {
  clearTimeout(metricHideTimer);
  metricHideTimer = setTimeout(closeMetricPopup, 160);
}

function setupMetricPopup() {
  const wrap = document.getElementById("home-metrics");
  const pop = document.getElementById("home-metric-pop");
  if (!wrap || !pop) return;
  wrap.querySelectorAll(".hm-metric").forEach(btn => {
    btn.addEventListener("mouseenter", () => openMetricPopup(btn.dataset.metric));
    btn.addEventListener("focus", () => openMetricPopup(btn.dataset.metric));
    btn.addEventListener("click", () => openMetricPopup(btn.dataset.metric));
    btn.addEventListener("mouseleave", scheduleMetricClose);
    btn.addEventListener("blur", scheduleMetricClose);
  });
  pop.addEventListener("mouseenter", () => clearTimeout(metricHideTimer));
  pop.addEventListener("mouseleave", scheduleMetricClose);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && activeMetric) closeMetricPopup();
  });
}

function refreshHeaderCharts() {
  renderHeaderSparklines();
  if (activeMetric) renderMetricPopup(activeMetric);
}

document.addEventListener("DOMContentLoaded", init);
