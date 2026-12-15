// Store datasets provided by user with exact figures
const STORES_DATA = {
  1: {
    id: 1,
    name: "Store 01",
    tagline: "EVOC LAB Official",
    period: "Last 60 days",
    productPrice: 499,
    totalOrders: 1086,
    sessions: "1,78,783",
    totalSales: "₹ 5,41,914",
    totalSalesRaw: 541914,
    orderCount: "1,086",
    conversionRate: "2.43%",
    growthSessions: "+14.7%",
    growthSales: "+18.2%",
    growthOrders: "+12.5%",
    growthConversion: "+0.3%",
    pendingOrdersCount: 37,
    todayOrders: 18,
    todayItems: 18,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 14,
    todayDelivered: 0,
    currencySymbol: "₹",
    avatarBg: "bg-[#e5a000]",
    avatarText: "01",
    color: "#e5a000",
    startOrderNum: 1086,
    channelName: "Releasit COD Form",
    customerPool: [
      "Aarav Patel", "Priya Sharma", "Rohan Verma", "Sneha Iyer", "Aditya Nair",
      "Ananya Gupta", "Vikram Singh", "Deepak Joshi", "Pooja Mishra", "Rahul Mehta",
      "Kavita Reddy", "Amit Saxena", "Kunal Tiwari", "Sanjay Chauhan", "Divya Agarwal",
      "Naveen Kumar", "Mohit Agarwal", "Vikas Rathore", "Mayank Sen", "Harsh Vardhan",
      "Sumit Roy", "Tarun Malhotra", "Vishal Dubey", "Sachin Yadav", "Gaurav Soni"
    ],
    abandonedCheckouts: [
      { id: "#41948726886592", created: "Nov 30 at 6:28 pm", customer: "rohan.sharma92@gmail.com", region: "India", status: "Not recovered", total: "₹ 499.00" },
      { id: "#41797245731008", created: "Nov 29 at 2:18 am", customer: "priya.patel@yahoo.co.in", region: "India", status: "Not recovered", total: "₹ 499.00" },
      { id: "#41797242192064", created: "Nov 28 at 2:18 am", customer: "ananya.gupta@outlook.com", region: "India", status: "Not recovered", total: "₹ 499.00" }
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
    pendingOrdersCount: 42,
    todayOrders: 42,
    todayItems: 42,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 34,
    todayDelivered: 0,
    currencySymbol: "₹",
    avatarBg: "bg-[#008060]",
    avatarText: "02",
    color: "#008060",
    startOrderNum: 3847,
    channelName: "Online Store",
    customerPool: [
      "Rajesh Pillai", "Sunil Deshmukh", "Nikhil Trivedi", "Alok Pandey", "Prashant Bhatt",
      "Manish Rawat", "Bhupesh Goswami", "Dinesh Kulkarni", "Neha Kapoor", "Siddharth Rao",
      "Ritu Sen", "Arun Varma", "Swati Kulkarni", "Gautam Gambhir", "Karan Johar",
      "Varun Dhawan", "Kiara Advani", "Kartik Aaryan", "Akash Bhatia", "Abhinav Shukla",
      "Pankaj Tripathi", "Ayushmann Khurrana", "Manoj Bajpayee", "Rajkummar Rao", "Vicky Kaushal"
    ],
    abandonedCheckouts: [
      { id: "#41948726886595", created: "Nov 30 at 4:18 pm", customer: "rajesh.pillai@gmail.com", region: "India", status: "Not recovered", total: "₹ 599.00" },
      { id: "#41797245731012", created: "Nov 29 at 11:20 am", customer: "nikhil.trivedi@outlook.com", region: "India", status: "Not recovered", total: "₹ 599.00" }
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
    todayOrders: 28,
    todayItems: 28,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 22,
    todayDelivered: 0,
    currencySymbol: "₹",
    avatarBg: "bg-[#2c6ecb]",
    avatarText: "03",
    color: "#2c6ecb",
    startOrderNum: 846,
    channelName: "Dropdash COD Form",
    customerPool: [
      "Naveen Kumar", "Mohit Agarwal", "Sanjay Sharma", "Vikas Rathore", "Kunal Tiwari",
      "Mayank Sen", "Harsh Vardhan", "Sumit Roy", "Tarun Malhotra", "Vishal Dubey",
      "Rohit Deshmukh", "Aman Verma", "Suresh Raina", "Ashwin Kumar", "Karthik Raja",
      "Ajay Devgn", "Devendra Fadnavis", "Anupam Kher", "Shreyas Iyer", "Ravindra Jadeja"
    ],
    abandonedCheckouts: [
      { id: "#41948726886598", created: "Nov 30 at 2:05 pm", customer: "naveen.k@gmail.com", region: "India", status: "Not recovered", total: "₹ 499.00" }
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
    todayOrders: 23,
    todayItems: 23,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 18,
    todayDelivered: 0,
    currencySymbol: "₹",
    avatarBg: "bg-[#8040b2]",
    avatarText: "04",
    color: "#8040b2",
    startOrderNum: 2048,
    channelName: "Releasit COD Form",
    customerPool: [
      "Divya Prakash", "Swati Reddy", "Simran Kaur", "Tarun Malhotra", "Kartik Chauhan",
      "Vishal Dubey", "Sachin Yadav", "Gaurav Soni", "Abhishek Tiwari", "Manish Rawat",
      "Chetan Bhagat", "Anil Kumble", "Harbhajan Singh", "Hardik Pandya", "KL Rahul",
      "Rishabh Pant", "Jasprit Bumrah", "Mohammed Shami", "Suryakumar Yadav", "Axar Patel"
    ],
    abandonedCheckouts: [
      { id: "#41948726886602", created: "Nov 30 at 7:15 pm", customer: "divya.p@yahoo.com", region: "India", status: "Not recovered", total: "₹ 549.00" }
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
    conversionRate: "3.46%",
    growthSessions: "+45.2%",
    growthSales: "+52.7%",
    growthOrders: "+48.9%",
    growthConversion: "+0.92%",
    pendingOrdersCount: 118,
    todayOrders: 83,
    todayItems: 83,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 65,
    todayDelivered: 0,
    currencySymbol: "₹",
    avatarBg: "bg-[#d72c0d]",
    avatarText: "05",
    color: "#d72c0d",
    startOrderNum: 7486,
    channelName: "Releasit COD Form",
    customerPool: [
      "Akash Bhatia", "Abhinav Shukla", "Rajesh Pillai", "Sunil Deshmukh", "Nikhil Trivedi",
      "Alok Pandey", "Prashant Bhatt", "Manish Rawat", "Bhupesh Goswami", "Dinesh Kulkarni",
      "Deepak Chahar", "Shardul Thakur", "Yuzvendra Chahal", "Kuldeep Yadav", "Ishant Sharma",
      "Umesh Yadav", "Wriddhiman Saha", "Dinesh Karthik", "Robin Uthappa", "Murali Vijay"
    ],
    abandonedCheckouts: [
      { id: "#41948726886606", created: "Nov 30 at 10:45 am", customer: "akash.bhatia@gmail.com", region: "India", status: "Not recovered", total: "₹ 549.00" }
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
    todayOrders: 22,
    todayItems: 22,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 17,
    todayDelivered: 0,
    currencySymbol: "₹",
    avatarBg: "bg-[#5c6ac4]",
    avatarText: "06",
    color: "#5c6ac4",
    startOrderNum: 653,
    channelName: "Online Store",
    customerPool: [
      "Rohan Roy", "Kavita Singh", "Amit Kumar", "Neha Sharma", "Vipin Joshi",
      "Pooja Hegde", "Siddharth Sen", "Ananya Mishra", "Varun Dhawan", "Kiara Advani",
      "Aditi Rao Hydari", "Taapsee Pannu", "Bhumi Pednekar", "Kriti Sanon", "Shraddha Kapoor",
      "Alia Bhatt", "Deepika Padukone", "Anushka Sharma", "Katrina Kaif", "Priyanka Chopra"
    ],
    abandonedCheckouts: [
      { id: "#41948726886610", created: "Nov 30 at 8:30 pm", customer: "rohan.roy@gmail.com", region: "India", status: "Not recovered", total: "₹ 449.00" }
    ]
  },
  7: {
    id: 7,
    name: "Store 07",
    tagline: "Trend Pulse",
    period: "Last 60 days",
    productPrice: 499,
    totalOrders: 4287,
    sessions: "73,973",
    totalSales: "₹ 21,39,213",
    totalSalesRaw: 2139213,
    orderCount: "4,287",
    conversionRate: "6.72%",
    growthSessions: "+38.6%",
    growthSales: "+42.1%",
    growthOrders: "+36.3%",
    growthConversion: "+1.2%",
    pendingOrdersCount: 52,
    todayOrders: 71,
    todayItems: 71,
    todaySalesReversals: "₹ 0",
    todayFulfilled: 55,
    todayDelivered: 0,
    currencySymbol: "₹",
    avatarBg: "bg-[#00848e]",
    avatarText: "07",
    color: "#00848e",
    startOrderNum: 4287,
    channelName: "Releasit COD Form",
    customerPool: [
      "Ananya Mishra", "Gautam Gambhir", "Siddharth Sen", "Pooja Hegde", "Varun Dhawan",
      "Karan Johar", "Aditya Roy", "Tara Sutaria", "Kiara Advani", "Kartik Aaryan",
      "Ranbir Kapoor", "Ranveer Singh", "Shahid Kapoor", "Hrithik Roshan", "Tiger Shroff",
      "Arjun Kapoor", "Sidharth Malhotra", "Vicky Kaushal", "Ayushmann Khurrana", "Rajkummar Rao"
    ],
    abandonedCheckouts: [
      { id: "#41948726886614", created: "Nov 30 at 1:12 pm", customer: "ananya.m@outlook.com", region: "India", status: "Not recovered", total: "₹ 499.00" }
    ]
  },
  8: {
    id: 8,
    name: "Shopify UAE - Store 01",
    tagline: "EVOC UAE Official",
    period: "Last 6 months",
    productPrice: 95,
    totalOrders: 7592,
    sessions: "73,973",
    totalSales: "AED 7,21,240",
    totalSalesRaw: 721240,
    orderCount: "7,592",
    conversionRate: "6.72%",
    growthSessions: "+24.1%",
    growthSales: "+31.8%",
    growthOrders: "+28.5%",
    growthConversion: "+0.95%",
    pendingOrdersCount: 88,
    todayOrders: 126,
    todayItems: 126,
    todaySalesReversals: "AED 0",
    todayFulfilled: 98,
    todayDelivered: 0,
    currencySymbol: "AED",
    avatarBg: "bg-[#b28b00]",
    avatarText: "U1",
    color: "#b28b00",
    startOrderNum: 7592,
    channelName: "Releasit COD Form",
    customerPool: [
      "Mohammed Al-Maktoum", "Fatima Al-Zahra", "Ahmed Al-Mansoor", "Rashid Al-Nuaimi", "Omar Farooq",
      "Zaid Bin-Khalid", "Layla Qasim", "Hamza Al-Sayed", "Sultan Al-Ghamdi", "Majid Al-Hassan",
      "Yasser Gaber", "Abdullah Al-Falasi", "Khalid Al-Marzouqi", "Saud Al-Shehhi", "Mariam Al-Kaabi",
      "Mustafa Al-Balooshi", "Ibrahim Al-Zaabi", "Nasser Al-Ketbi", "Bilal Al-Ali", "Waleed Al-Mazrouei",
      "Anoop Hameed", "Nadia Al-Hashimi", "Jamal Al-Ghurair", "Jahangeerkhan -", "Jawad Hassan",
      "Mohammad Abkar", "Askar Al-Qasim", "Imran Ali", "Aslam Farooqui", "Zubair Al-Ansari"
    ],
    abandonedCheckouts: [
      { id: "#41948726886592", created: "Nov 30 at 6:28 pm", customer: "m.javedzamin@gmail.com", region: "United Arab Emirates", status: "Not recovered", total: "AED 95.00" },
      { id: "#41797245731008", created: "Nov 29 at 2:18 am", customer: "tariq.mansoor@emirates.net.ae", region: "United Arab Emirates", status: "Not recovered", total: "AED 95.00" },
      { id: "#41797242192064", created: "Nov 28 at 2:18 am", customer: "fatima.alzahra@gmail.com", region: "United Arab Emirates", status: "Not recovered", total: "AED 95.00" }
    ]
  },
  9: {
    id: 9,
    name: "Shopify UAE - Store 02",
    tagline: "Emirflow RC",
    period: "Last 90 days",
    productPrice: 78,
    totalOrders: 2647,
    sessions: "3,76,067",
    totalSales: "AED 2,06,466",
    totalSalesRaw: 206466,
    orderCount: "2,647",
    conversionRate: "3.07%",
    growthSessions: "+19.4%",
    growthSales: "+22.7%",
    growthOrders: "+18.6%",
    growthConversion: "+0.42%",
    pendingOrdersCount: 42,
    todayOrders: 29,
    todayItems: 29,
    todaySalesReversals: "AED 0",
    todayFulfilled: 22,
    todayDelivered: 0,
    currencySymbol: "AED",
    avatarBg: "bg-[#108043]",
    avatarText: "U2",
    color: "#108043",
    startOrderNum: 2647,
    channelName: "Online Store",
    customerPool: [
      "Tariq Al-Mansoor", "Fatima Al-Hashimi", "Omar Farooq", "Zaid Bin-Khalid", "Layla Qasim",
      "Hamza Al-Sayed", "Rashid Al-Nuaimi", "Sultan Al-Ghamdi", "Majid Al-Hassan", "Yasser Gaber",
      "Salim Al-Busaidi", "Noura Al-Suwaidi", "Hazza Al-Nahyan", "Sheikha Al-Qasimi", "Bader Al-Mutawa",
      "Fahad Al-Kuwari", "Hessa Al-Sabah", "Mubarak Al-Thani", "Zuhair Al-Husseini", "Khadija Al-Majid",
      "Said Mohyy", "Abdulraheem -", "Shamas Al-Din", "Shafi Al-Dawsari", "Mohammed Al-Otaibi"
    ],
    abandonedCheckouts: [
      { id: "#41948726886620", created: "Nov 30 at 5:40 pm", customer: "omar.farooq@gmail.com", region: "United Arab Emirates", status: "Not recovered", total: "AED 78.00" },
      { id: "#41797245731030", created: "Nov 29 at 8:22 am", customer: "layla.qasim@yahoo.com", region: "United Arab Emirates", status: "Not recovered", total: "AED 78.00" }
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
let currentOrdersPage = 1;
const ORDERS_PAGE_SIZE = 50;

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
  ordersPrevPage: document.getElementById("orders-prev-page"),
  ordersNextPage: document.getElementById("orders-next-page"),
  ordersSearchInput: document.getElementById("orders-search-input")
};

function init() {
  const hash = window.location.hash.replace("#", "");
  currentView = ["orders", "drafts", "abandoned"].includes(hash) ? hash : "home";

  const savedStore = localStorage.getItem("shopify_selected_store");
  if (savedStore && STORES_DATA[savedStore]) {
    currentStoreId = parseInt(savedStore, 10);
  }

  const savedPeriod = localStorage.getItem("shopify_selected_period");
  if (savedPeriod) {
    currentPeriod = savedPeriod;
  } else {
    const store = STORES_DATA[currentStoreId] || STORES_DATA[2];
    currentPeriod = periodStringToKey(store.period);
  }

  setupEventListeners();
  setupMetricPopup();
  renderStoreSwitcherList();
  applyStoreData();
  switchView(currentView, false);
}

// Generate distinct orders for the chosen store
function generateOrdersForStore(store) {
  if (Array.isArray(store.dbOrders) && store.dbOrders.length > 0) {
    return store.dbOrders;
  }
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
  const startOrderNum = store.startOrderNum || store.totalOrders || 1052;
  const price = store.productPrice;
  const custPool = store.customerPool || ["Customer A", "Customer B"];

  const times = [
    "11:42 pm", "10:55 pm", "10:18 pm", "9:45 pm", "9:12 pm", "8:50 pm", 
    "8:15 pm", "7:45 pm", "7:10 pm", "6:22 pm", "5:50 pm", "5:12 pm", 
    "4:35 pm", "4:02 pm", "3:41 pm", "3:15 pm", "2:48 pm", "2:20 pm", 
    "1:55 pm", "1:27 pm", "12:50 pm", "12:17 pm", "11:42 am", "11:05 am", 
    "10:30 am", "10:02 am", "9:45 am", "9:18 am", "8:50 am", "8:15 am", 
    "7:30 am", "6:52 am", "5:20 am", "4:29 am", "3:15 am", "2:04 am"
  ];
  
  const orderDatesList = [];
  // Nov 30: 25 orders
  for (let t = 0; t < 25; t++) {
    orderDatesList.push(`Nov 30 at ${times[t % times.length]}`);
  }
  // Nov 29: 25 orders
  for (let t = 0; t < 25; t++) {
    orderDatesList.push(`Nov 29 at ${times[(t * 2 + 1) % times.length]}`);
  }
  // Nov 28: 20 orders
  for (let t = 0; t < 20; t++) {
    orderDatesList.push(`Nov 28 at ${times[(t * 3 + 2) % times.length]}`);
  }
  // Nov 27: 20 orders
  for (let t = 0; t < 20; t++) {
    orderDatesList.push(`Nov 27 at ${times[(t * 2 + 4) % times.length]}`);
  }
  // Nov 26: 15 orders
  for (let t = 0; t < 15; t++) {
    orderDatesList.push(`Nov 26 at ${times[(t * 3 + 1) % times.length]}`);
  }
  // Nov 25: 15 orders
  for (let t = 0; t < 15; t++) {
    orderDatesList.push(`Nov 25 at ${times[(t * 4 + 3) % times.length]}`);
  }
  // Nov 24: 15 orders
  for (let t = 0; t < 15; t++) {
    orderDatesList.push(`Nov 24 at ${times[(t * 2 + 5) % times.length]}`);
  }
  // Nov 23: 15 orders
  for (let t = 0; t < 15; t++) {
    orderDatesList.push(`Nov 23 at ${times[(t * 3 + 7) % times.length]}`);
  }

  // Voided indices for realistic cancelled/refunded checkouts pattern (matching authentic Shopify)
  const voidedIndices = new Set([
    3, 6, 7, 8, 9, 15, 22, 38, 44,
    53, 56, 58, 67, 74, 82, 89, 95,
    104, 109, 115, 123, 131, 138, 145
  ]);

  // Generate 150 orders (3 full pages of 50 orders each)
  for (let i = 0; i < 150; i++) {
    const orderNum = startOrderNum - i;
    const customer = custPool[i % custPool.length];
    const isVoided = voidedIndices.has(i);

    orders.push({
      id: orderNum,
      orderCode: `#${orderNum}`,
      date: orderDatesList[i % orderDatesList.length],
      customer: customer,
      channel: store.channelName || "Releasit COD Form",
      total: `${store.currencySymbol} ${isVoided ? "0.00" : price + ".00"}`,
      paymentStatus: isVoided ? "Voided" : "Payment pending",
      fulfillmentStatus: isVoided ? "Fulfillment not required" : "Unfulfilled",
      items: isVoided ? "0 items" : "1 item",
      hasItemDropdown: i % 15 === 1,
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

  const totalFiltered = filtered.length;
  const totalPages = Math.ceil(totalFiltered / ORDERS_PAGE_SIZE) || 1;
  if (currentOrdersPage > totalPages) currentOrdersPage = totalPages;
  if (currentOrdersPage < 1) currentOrdersPage = 1;

  const startIdx = (currentOrdersPage - 1) * ORDERS_PAGE_SIZE;
  const endIdx = Math.min(startIdx + ORDERS_PAGE_SIZE, totalFiltered);
  const paginatedOrders = filtered.slice(startIdx, endIdx);

  // Update pagination label and button states
  const paginationLabel = document.getElementById("orders-pagination-label");
  if (paginationLabel) {
    if (totalFiltered === 0) {
      paginationLabel.textContent = "0–0";
    } else {
      paginationLabel.textContent = `${startIdx + 1}–${endIdx}`;
    }
  }

  const prevBtn = document.getElementById("orders-prev-page");
  if (prevBtn) {
    prevBtn.disabled = (currentOrdersPage <= 1);
  }

  const nextBtn = document.getElementById("orders-next-page");
  if (nextBtn) {
    nextBtn.disabled = (currentOrdersPage >= totalPages);
  }

  if (paginatedOrders.length === 0) {
    elements.ordersTableBody.innerHTML =
      '<tr><td colspan="13" style="height:96px;text-align:center;color:#616161;border-bottom:0">No orders found for this view</td></tr>';
    return;
  }

  const chev = ORDER_CHEVRON;
  const alertIcon = '<svg class="op-alert" viewBox="0 0 20 20" fill="none"><path d="M10 3.4a5.35 5.35 0 0 0-5.35 5.35c0 2.62 1.86 4.6 4.5 6.78a1.35 1.35 0 0 0 1.7 0c2.64-2.18 4.5-4.16 4.5-6.78A5.35 5.35 0 0 0 10 3.4Z" stroke="#e2221a" stroke-width="1.5"/><path d="M10 6.1v3.4" stroke="#e2221a" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="11.75" r=".95" fill="#e2221a"/></svg>';

  const badge = (cls, text) =>
    `<span class="op-badge ${cls}"><span class="op-badge-dot"></span>${text}</span>`;

  paginatedOrders.forEach(order => {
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
// Dynamic Date Range Calculation
let currentPeriod = "30days";

function periodStringToKey(periodStr) {
  const p = String(periodStr || "").toLowerCase();
  if (p.includes("3 month")) return "3months";
  if (p.includes("6 month")) return "6months";
  if (p.includes("9 month")) return "9months";
  if (p.includes("12 month")) return "12months";
  if (p.includes("30")) return "30days";
  if (p.includes("60")) return "60days";
  if (p.includes("90")) return "90days";
  if (p.includes("7")) return "7days";
  if (p.includes("today")) return "today";
  return "30days";
}

function getTodayDate() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function formatYMD(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseYMD(s) {
  if (!s) return null;
  const parts = String(s).split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function addDays(d, delta) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + delta);
}

function addMonths(d, delta) {
  return new Date(d.getFullYear(), d.getMonth() + delta, d.getDate());
}

function diffDaysInclusive(a, b) {
  const ms = new Date(b.getFullYear(), b.getMonth(), b.getDate()) - new Date(a.getFullYear(), a.getMonth(), a.getDate());
  return Math.max(1, Math.round(ms / 86400000) + 1);
}

function formatRangeSummary(start, end) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const sd = start.getDate();
  const sm = months[start.getMonth()];
  const sy = start.getFullYear();
  const ed = end.getDate();
  const em = months[end.getMonth()];
  const ey = end.getFullYear();
  if (sy === ey && start.getMonth() === end.getMonth() && sd === ed) {
    return `${ed} ${em} ${ey}`;
  }
  if (sy === ey) {
    return `${sd} ${sm} – ${ed} ${em} ${ey}`;
  }
  return `${sd} ${sm} ${sy} – ${ed} ${em} ${ey}`;
}

function parsePeriodDescriptor(period) {
  const today = getTodayDate();
  const p = String(period || "30days");

  if (p === "today") {
    return { rangeKey: "today", start: today, end: today, targetDays: 1, periodLabel: "Today", preset: "today" };
  }
  if (p === "yesterday") {
    const y = addDays(today, -1);
    return { rangeKey: "yesterday", start: y, end: y, targetDays: 1, periodLabel: "Yesterday", preset: "yesterday" };
  }
  if (p === "bfcm2026") {
    const s = new Date(2026, 10, 27);
    const e = new Date(2026, 10, 30);
    return { rangeKey: "bfcm2026", start: s, end: e, targetDays: 4, periodLabel: "BFCM 2026", preset: "bfcm2026" };
  }
  if (p === "bfcm_prev") {
    const s = new Date(2025, 10, 28);
    const e = new Date(2025, 11, 1);
    return { rangeKey: "bfcm_prev", start: s, end: e, targetDays: 4, periodLabel: "BFCM 2025", preset: "bfcm_prev" };
  }
  if (p === "period_to_date") {
    const s = new Date(today.getFullYear(), today.getMonth(), 1);
    return { rangeKey: "period_to_date", start: s, end: today, targetDays: diffDaysInclusive(s, today), periodLabel: "Month to date", preset: "period_to_date" };
  }
  if (p === "quarters") {
    const qStartMonth = Math.floor(today.getMonth() / 3) * 3;
    const s = new Date(today.getFullYear(), qStartMonth, 1);
    return { rangeKey: "quarters", start: s, end: today, targetDays: diffDaysInclusive(s, today), periodLabel: `Q${Math.floor(today.getMonth() / 3) + 1} ${today.getFullYear()}`, preset: "quarters" };
  }
  if (p.startsWith("custom:")) {
    const parts = p.split(":");
    const s = parseYMD(parts[1]) || addDays(today, -30);
    const e = parseYMD(parts[2]) || today;
    const start = s <= e ? s : e;
    const end = s <= e ? e : s;
    return { rangeKey: "custom", start, end, targetDays: diffDaysInclusive(start, end), periodLabel: formatRangeSummary(start, end), preset: "custom" };
  }
  if (p.startsWith("last:")) {
    const [, numStr, unit, incStr] = p.split(":");
    const num = Math.max(1, parseInt(numStr, 10) || 30);
    const incToday = incStr !== "0";
    const end = incToday ? today : addDays(today, -1);
    let start;
    let targetDays = num;
    if (unit === "weeks") {
      targetDays = num * 7;
      start = addDays(end, -targetDays);
    } else if (unit === "months") {
      start = addMonths(end, -num);
      targetDays = num === 3 ? 90 : (num === 6 ? 180 : (num === 9 ? 270 : (num === 12 ? 365 : diffDaysInclusive(start, end))));
    } else if (unit === "years") {
      start = new Date(end.getFullYear() - num, end.getMonth(), end.getDate());
      targetDays = num * 365;
    } else {
      targetDays = num;
      start = addDays(end, -num);
    }
    const unitLabel = num === 1 ? unit.slice(0, -1) : unit;
    const rangeKey = `${num}${unit}`;
    return { rangeKey, start, end, targetDays, periodLabel: `Last ${num} ${unitLabel}`, preset: "last", num, unit, incToday };
  }

  // Standard shorthand keys: 7days, 30days, 60days, 90days, 3months, 6months, 9months, 12months
  if (p === "3months" || p.includes("3 month")) {
    const start = addMonths(today, -3);
    return { rangeKey: "3months", start, end: today, targetDays: 90, periodLabel: "Last 3 months", preset: "last", num: 3, unit: "months", incToday: true };
  }
  if (p === "6months" || p.includes("6 month")) {
    const start = addMonths(today, -6);
    return { rangeKey: "6months", start, end: today, targetDays: 180, periodLabel: "Last 6 months", preset: "last", num: 6, unit: "months", incToday: true };
  }
  if (p === "9months" || p.includes("9 month")) {
    const start = addMonths(today, -9);
    return { rangeKey: "9months", start, end: today, targetDays: 270, periodLabel: "Last 9 months", preset: "last", num: 9, unit: "months", incToday: true };
  }
  if (p === "12months" || p.includes("12 month")) {
    const start = addMonths(today, -12);
    return { rangeKey: "12months", start, end: today, targetDays: 365, periodLabel: "Last 12 months", preset: "last", num: 12, unit: "months", incToday: true };
  }
  const dayMatch = p.match(/(\d+)/);
  const days = dayMatch ? parseInt(dayMatch[1], 10) : 30;
  const start = addDays(today, -days);
  return { rangeKey: `${days}days`, start, end: today, targetDays: days, periodLabel: `Last ${days} days`, preset: "last", num: days, unit: "days", incToday: true };
}

function getStoreMetricsForPeriod(store, period) {
  let baseDays = 90;
  const sp = String(store.period || "").toLowerCase();
  if (sp.includes("3 month")) baseDays = 90;
  else if (sp.includes("6 month")) baseDays = 180;
  else if (sp.includes("9 month")) baseDays = 270;
  else if (sp.includes("12 month")) baseDays = 365;
  else if (sp.includes("30")) baseDays = 30;
  else if (sp.includes("60")) baseDays = 60;
  else if (sp.includes("90")) baseDays = 90;

  const desc = parsePeriodDescriptor(period);
  const targetDays = desc.targetDays;
  const startStr = formatYMD(desc.start);
  const endStr = formatYMD(desc.end);

  const baseOrders = store.totalOrders || parseNum(store.orderCount);
  const baseSessions = parseNum(store.sessions);
  const baseSales = store.totalSalesRaw || (baseOrders * store.productPrice);

  const isIndia = store.currencySymbol === "₹";
  const numFmt = new Intl.NumberFormat(isIndia ? "en-IN" : "en-US");

  // Check Turso dateRangeOverrides first
  const overrides = Array.isArray(store.dateRangeOverrides) ? store.dateRangeOverrides : [];
  const ov = overrides.find(o => o.startDate && o.endDate && o.startDate === startStr && o.endDate === endStr)
    || overrides.find(o => o.rangeKey && o.rangeKey === desc.rangeKey)
    || overrides.find(o => !o.startDate && !o.endDate && o.daysCount === targetDays);

  if (ov) {
    const orders = parseInt(ov.ordersCount, 10) || 0;
    const sessions = ov.sessionsCount ? parseNum(ov.sessionsCount) : Math.round(baseSessions * (orders / Math.max(1, baseOrders)));
    const salesRaw = ov.totalSales ? parseNum(ov.totalSales) : Math.round(orders * (store.productPrice || (baseSales / Math.max(1, baseOrders))));
    const salesFormatted = ov.totalSales && String(ov.totalSales).trim() ? ov.totalSales : `${store.currencySymbol} ${numFmt.format(salesRaw)}`;
    return {
      sessions: numFmt.format(sessions),
      sessionsRaw: sessions,
      orders: numFmt.format(orders),
      ordersRaw: orders,
      sales: salesFormatted,
      salesRaw: salesRaw,
      conversionRate: ov.conversionRate || store.conversionRate,
      growthSessions: store.growthSessions,
      periodLabel: desc.periodLabel
    };
  }

  const ratio = targetDays / baseDays;

  let orders = Math.round(baseOrders * ratio);
  let sessions = Math.round(baseSessions * ratio);
  let salesRaw = Math.round(baseSales * ratio);

  // Exact figures when matching baseline
  if (targetDays === baseDays) {
    orders = baseOrders;
    sessions = baseSessions;
    salesRaw = baseSales;
  }

  return {
    sessions: numFmt.format(sessions),
    sessionsRaw: sessions,
    orders: numFmt.format(orders),
    ordersRaw: orders,
    sales: `${store.currencySymbol} ${numFmt.format(salesRaw)}`,
    salesRaw: salesRaw,
    conversionRate: store.conversionRate,
    growthSessions: store.growthSessions,
    periodLabel: desc.periodLabel
  };
}

function applyStoreData() {
  const store = STORES_DATA[currentStoreId] || STORES_DATA[2];
  
  localStorage.setItem("shopify_selected_store", store.id);

  const isIndia = store.currencySymbol === "₹";
  const numFmt = new Intl.NumberFormat(isIndia ? "en-IN" : "en-US");

  // Dynamic metrics based on current selected period (default: store base period)
  const metrics = getStoreMetricsForPeriod(store, currentPeriod);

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

  // 2. Orders Nav Badge (shows full order count in thousands matching store volume)
  const navOrdersBadge = document.getElementById("nav-orders-badge");
  if (navOrdersBadge) {
    navOrdersBadge.textContent = metrics.orders;
  }

  // 3. Home Metrics with dynamic period support
  const homeDateBannerText = document.getElementById("home-date-banner-text");
  if (homeDateBannerText) {
    homeDateBannerText.textContent = `${metrics.periodLabel} · All channels`;
  } else {
    const homeDateBanner = document.getElementById("home-date-banner");
    if (homeDateBanner) homeDateBanner.textContent = `${metrics.periodLabel} · All channels`;
  }

  const homeSessions = document.getElementById("home-sessions");
  if (homeSessions) {
    homeSessions.textContent = metrics.sessions;
  }

  const homeSessionsGrowth = document.getElementById("home-sessions-growth");
  if (homeSessionsGrowth) {
    homeSessionsGrowth.textContent = metrics.growthSessions;
  }

  const homeSales = document.getElementById("home-sales");
  if (homeSales) {
    homeSales.textContent = metrics.sales;
  }

  const homeOrders = document.getElementById("home-orders");
  if (homeOrders) {
    homeOrders.textContent = metrics.orders;
  }

  const homeConvRate = document.getElementById("home-conv-rate");
  if (homeConvRate) {
    homeConvRate.textContent = metrics.conversionRate;
  }

  // Update checkmarks in date menu
  document.querySelectorAll(".hm-date-opt").forEach(btn => {
    const isSelected = btn.dataset.period === currentPeriod;
    btn.classList.toggle("bg-gray-100", isSelected);
    btn.classList.toggle("font-semibold", isSelected);
    let check = btn.querySelector(".date-check-icon");
    if (isSelected) {
      if (!check) {
        check = document.createElement("span");
        check.className = "date-check-icon text-[#008060] font-bold text-xs";
        check.textContent = "✓";
        btn.appendChild(check);
      }
    } else {
      if (check) check.remove();
    }
  });

  // 4. Action Pills (proportional to store orders volume in thousands)
  const fulfillPill = document.getElementById("home-fulfill-pill");
  if (fulfillPill) {
    const unfulfilledCount = Math.round(metrics.ordersRaw * 0.15) || 12;
    fulfillPill.textContent = numFmt.format(unfulfilledCount);
  }

  const capturePill = document.getElementById("home-capture-pill");
  if (capturePill) {
    const captureCount = Math.round(metrics.ordersRaw * 0.12) || 9;
    capturePill.textContent = numFmt.format(captureCount);
  }

  // 5. Orders Page Summary KPI Cards (shows full order figures in thousands)
  const ordersPeriodLabel = document.getElementById("orders-period-label") || document.querySelector(".op-today span");
  if (ordersPeriodLabel) {
    ordersPeriodLabel.textContent = "Nov 30";
  }

  const ordersCountToday = document.getElementById("orders-count-today");
  if (ordersCountToday) {
    ordersCountToday.textContent = metrics.orders;
  }

  const ordersItemsToday = document.getElementById("orders-items-today");
  if (ordersItemsToday) {
    ordersItemsToday.textContent = metrics.orders;
  }

  const ordersReversalsToday = document.getElementById("orders-reversals-today");
  if (ordersReversalsToday) {
    ordersReversalsToday.textContent = `${store.currencySymbol} 0`;
  }

  const ordersFulfilledToday = document.getElementById("orders-fulfilled-today");
  if (ordersFulfilledToday) {
    const fulfilledNum = Math.round(metrics.ordersRaw * 0.85);
    ordersFulfilledToday.textContent = numFmt.format(fulfilledNum);
  }

  const ordersDeliveredToday = document.getElementById("orders-delivered-today");
  if (ordersDeliveredToday) {
    const deliveredNum = Math.round(metrics.ordersRaw * 0.81);
    ordersDeliveredToday.textContent = numFmt.format(deliveredNum);
  }

  const ordersPaginationLabel = document.getElementById("orders-pagination-label");
  if (ordersPaginationLabel) {
    ordersPaginationLabel.textContent = `1-50 of ${metrics.orders}`;
  }

  // Re-render orders table with store-specific orders
  renderOrdersTable();
  renderAbandonedTable();

  // Header sparklines / open chart pop-up follow the selected store
  refreshHeaderCharts();
}

function switchStore(storeId) {
  currentStoreId = storeId;
  currentOrdersPage = 1;
  const store = STORES_DATA[storeId];
  if (store) {
    currentPeriod = periodStringToKey(store.period);
    localStorage.setItem("shopify_selected_period", currentPeriod);
  }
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
  // Interactive Shopify-style Calendar Date Range Picker
  const homeDateBanner = document.getElementById("home-date-banner");
  const homeDateMenu = document.getElementById("home-date-menu");
  const homeDateChevron = document.getElementById("home-date-chevron");

  if (homeDateBanner && homeDateMenu) {
    const dpLastNum = document.getElementById("dp-last-num");
    const dpLastUnit = document.getElementById("dp-last-unit");
    const dpIncludeToday = document.getElementById("dp-include-today");
    const dpLeftTitle = document.getElementById("dp-left-month-title");
    const dpRightTitle = document.getElementById("dp-right-month-title");
    const dpLeftGrid = document.getElementById("dp-left-grid");
    const dpRightGrid = document.getElementById("dp-right-grid");
    const dpSummary = document.getElementById("dp-range-summary");
    const dpPrevMonth = document.getElementById("dp-prev-month");
    const dpNextMonth = document.getElementById("dp-next-month");
    const dpCancelBtn = document.getElementById("dp-cancel-btn");
    const dpApplyBtn = document.getElementById("dp-apply-btn");

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    let draftPreset = "last";
    let draftStart = addDays(getTodayDate(), -30);
    let draftEnd = getTodayDate();
    let draftNum = 30;
    let draftUnit = "days";
    let draftIncludeToday = true;
    let viewRightYear = getTodayDate().getFullYear();
    let viewRightMonth = getTodayDate().getMonth();
    let customClickAnchor = null;

    function syncDraftFromCurrent() {
      const desc = parsePeriodDescriptor(currentPeriod);
      draftPreset = desc.preset || "last";
      draftStart = new Date(desc.start.getTime());
      draftEnd = new Date(desc.end.getTime());
      draftNum = desc.num || 30;
      draftUnit = desc.unit || "days";
      draftIncludeToday = desc.incToday !== false;
      viewRightYear = draftEnd.getFullYear();
      viewRightMonth = draftEnd.getMonth();
      customClickAnchor = null;
      renderCalendarUI();
    }

    function renderMonthGrid(container, year, month) {
      if (!container) return;
      container.innerHTML = "";
      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const todayTime = getTodayDate().getTime();
      const startTime = new Date(draftStart.getFullYear(), draftStart.getMonth(), draftStart.getDate()).getTime();
      const endTime = new Date(draftEnd.getFullYear(), draftEnd.getMonth(), draftEnd.getDate()).getTime();

      for (let i = 0; i < firstDay; i++) {
        const blank = document.createElement("span");
        blank.className = "h-8";
        container.appendChild(blank);
      }

      for (let d = 1; d <= daysInMonth; d++) {
        const cellDate = new Date(year, month, d);
        const t = cellDate.getTime();
        const isStart = t === startTime;
        const isEnd = t === endTime;
        const isBetween = t > startTime && t < endTime;
        const isFuture = t > todayTime;

        const wrap = document.createElement("div");
        wrap.className = "h-8 flex items-center justify-center relative";
        if (isBetween) wrap.className += " bg-[#f1f1f1]";
        else if (isStart && startTime < endTime) wrap.className += " bg-gradient-to-r from-transparent via-transparent to-[#f1f1f1]";
        else if (isEnd && startTime < endTime) wrap.className += " bg-gradient-to-l from-transparent via-transparent to-[#f1f1f1]";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = String(d);
        btn.className = "w-7 h-7 rounded-full text-[12px] flex items-center justify-center cursor-pointer transition-colors relative z-10 ";
        if (isStart || isEnd) {
          btn.className += "bg-[#1a1a1a] text-white font-semibold";
        } else if (isFuture) {
          btn.className += "text-[#b5b5b5] hover:bg-[#f5f5f5]";
        } else {
          btn.className += "text-[#303030] hover:bg-[#e8e8e8]";
        }

        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          draftPreset = "custom";
          if (!customClickAnchor) {
            customClickAnchor = cellDate;
            draftStart = cellDate;
            draftEnd = cellDate;
          } else {
            if (cellDate.getTime() < customClickAnchor.getTime()) {
              draftStart = cellDate;
              draftEnd = customClickAnchor;
            } else {
              draftStart = customClickAnchor;
              draftEnd = cellDate;
            }
            customClickAnchor = null;
          }
          renderCalendarUI();
        });

        wrap.appendChild(btn);
        container.appendChild(wrap);
      }
    }

    function renderCalendarUI() {
      document.querySelectorAll(".dp-preset-btn").forEach(btn => {
        const active = btn.dataset.preset === draftPreset;
        btn.classList.toggle("bg-[#f1f1f1]", active);
        btn.classList.toggle("font-medium", active);
      });

      if (dpLastNum) dpLastNum.value = String(draftNum);
      if (dpLastUnit) dpLastUnit.value = draftUnit;
      if (dpIncludeToday) dpIncludeToday.checked = draftIncludeToday;

      const leftDate = new Date(viewRightYear, viewRightMonth - 1, 1);
      const rightDate = new Date(viewRightYear, viewRightMonth, 1);

      if (dpLeftTitle) dpLeftTitle.textContent = `${monthNames[leftDate.getMonth()]} ${leftDate.getFullYear()}`;
      if (dpRightTitle) dpRightTitle.textContent = `${monthNames[rightDate.getMonth()]} ${rightDate.getFullYear()}`;

      renderMonthGrid(dpLeftGrid, leftDate.getFullYear(), leftDate.getMonth());
      renderMonthGrid(dpRightGrid, rightDate.getFullYear(), rightDate.getMonth());

      if (dpSummary) dpSummary.textContent = formatRangeSummary(draftStart, draftEnd);
    }

    function applyLastControlsToDates() {
      draftPreset = "last";
      draftNum = Math.max(1, parseInt(dpLastNum?.value, 10) || 30);
      draftUnit = dpLastUnit?.value || "days";
      draftIncludeToday = dpIncludeToday ? dpIncludeToday.checked : true;
      const key = `last:${draftNum}:${draftUnit}:${draftIncludeToday ? 1 : 0}`;
      const desc = parsePeriodDescriptor(key);
      draftStart = desc.start;
      draftEnd = desc.end;
      viewRightYear = draftEnd.getFullYear();
      viewRightMonth = draftEnd.getMonth();
      renderCalendarUI();
    }

    document.querySelectorAll(".dp-preset-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const preset = btn.dataset.preset;
        draftPreset = preset;
        customClickAnchor = null;
        if (preset === "last") {
          applyLastControlsToDates();
          return;
        }
        const desc = parsePeriodDescriptor(preset);
        draftStart = desc.start;
        draftEnd = desc.end;
        viewRightYear = draftEnd.getFullYear();
        viewRightMonth = draftEnd.getMonth();
        renderCalendarUI();
      });
    });

    if (dpLastNum) dpLastNum.addEventListener("input", applyLastControlsToDates);
    if (dpLastUnit) dpLastUnit.addEventListener("change", applyLastControlsToDates);
    if (dpIncludeToday) dpIncludeToday.addEventListener("change", applyLastControlsToDates);

    if (dpPrevMonth) dpPrevMonth.addEventListener("click", (e) => {
      e.stopPropagation();
      const d = new Date(viewRightYear, viewRightMonth - 1, 1);
      viewRightYear = d.getFullYear();
      viewRightMonth = d.getMonth();
      renderCalendarUI();
    });

    if (dpNextMonth) dpNextMonth.addEventListener("click", (e) => {
      e.stopPropagation();
      const d = new Date(viewRightYear, viewRightMonth + 1, 1);
      viewRightYear = d.getFullYear();
      viewRightMonth = d.getMonth();
      renderCalendarUI();
    });

    if (dpCancelBtn) dpCancelBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      homeDateMenu.classList.add("hidden");
      if (homeDateChevron) homeDateChevron.style.transform = "rotate(0deg)";
    });

    if (dpApplyBtn) dpApplyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (draftPreset === "last") {
        if (draftUnit === "days" && draftIncludeToday && [7, 30, 60, 90].includes(draftNum)) {
          currentPeriod = `${draftNum}days`;
        } else if (draftUnit === "months" && draftIncludeToday && [6, 12].includes(draftNum)) {
          currentPeriod = `${draftNum}months`;
        } else {
          currentPeriod = `last:${draftNum}:${draftUnit}:${draftIncludeToday ? 1 : 0}`;
        }
      } else if (draftPreset === "custom") {
        currentPeriod = `custom:${formatYMD(draftStart)}:${formatYMD(draftEnd)}`;
      } else {
        currentPeriod = draftPreset;
      }
      localStorage.setItem("shopify_selected_period", currentPeriod);
      homeDateMenu.classList.add("hidden");
      if (homeDateChevron) homeDateChevron.style.transform = "rotate(0deg)";
      applyStoreData();
    });

    homeDateBanner.addEventListener("click", (e) => {
      e.stopPropagation();
      const isHidden = homeDateMenu.classList.contains("hidden");
      if (isHidden) syncDraftFromCurrent();
      homeDateMenu.classList.toggle("hidden", !isHidden);
      if (homeDateChevron) {
        homeDateChevron.style.transform = isHidden ? "rotate(180deg)" : "rotate(0deg)";
      }
    });

    document.addEventListener("click", (e) => {
      if (!homeDateMenu.contains(e.target) && !homeDateBanner.contains(e.target)) {
        homeDateMenu.classList.add("hidden");
        if (homeDateChevron) homeDateChevron.style.transform = "rotate(0deg)";
      }
    });
  }
  elements.navHome.addEventListener("click", (e) => {
    e.preventDefault();
    switchView("home");
  });

  elements.navOrders.addEventListener("click", (e) => {
    e.preventDefault();
    switchView("orders");
  });

  const ordersPrevBtn = document.getElementById("orders-prev-page");
  if (ordersPrevBtn) {
    ordersPrevBtn.addEventListener("click", () => {
      if (currentOrdersPage > 1) {
        currentOrdersPage--;
        renderOrdersTable();
      }
    });
  }

  const ordersNextBtn = document.getElementById("orders-next-page");
  if (ordersNextBtn) {
    ordersNextBtn.addEventListener("click", () => {
      const store = STORES_DATA[currentStoreId] || STORES_DATA[2];
      const allOrders = generateOrdersForStore(store);
      const totalPages = Math.ceil(allOrders.length / ORDERS_PAGE_SIZE) || 1;
      if (currentOrdersPage < totalPages) {
        currentOrdersPage++;
        renderOrdersTable();
      }
    });
  }

  const ordersPeriodBtn = document.getElementById("orders-period-btn");
  if (ordersPeriodBtn) {
    ordersPeriodBtn.addEventListener("click", () => {
      const store = STORES_DATA[currentStoreId] || STORES_DATA[2];
      const basePeriodKey = periodStringToKey(store.period);
      currentPeriod = (currentPeriod === "today") ? basePeriodKey : "today";
      localStorage.setItem("shopify_selected_period", currentPeriod);
      applyStoreData();
    });
  }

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
      currentOrdersPage = 1;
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
      currentOrdersPage = 1;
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
const DEFAULT_CHART_SHAPE = {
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
};
const SHAPE = (STORES_DATA[2] && STORES_DATA[2].charts) ? STORES_DATA[2].charts : DEFAULT_CHART_SHAPE;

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

// Series for a store: scaled dynamically based on store and period metrics
function getStoreCharts(store) {
  const metrics = typeof getStoreMetricsForPeriod === "function" ? getStoreMetricsForPeriod(store, currentPeriod) : null;
  const sessionsTotal = metrics ? metrics.sessionsRaw : parseNum(store.sessions);
  const ordersTotal = metrics ? metrics.ordersRaw : (store.totalOrders || parseNum(store.orderCount));
  const salesTotal = metrics ? metrics.salesRaw : (store.totalSalesRaw || 0);
  const conv = parseNum(store.conversionRate);
  const salesShape = SHAPE.orders.current.map((v, i) => v + (i % 5 === 0 && v ? 0.4 : 0));
  const cur = {
    sessions: scaleSeries(SHAPE.sessions.current, sessionsTotal, true),
    sales: scaleSeries(salesShape, salesTotal, false),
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
  const end = new Date(2026, 10, 30);
  end.setHours(0, 0, 0, 0);
  let days = 90;
  if (currentPeriod === "30days") days = 30;
  else if (currentPeriod === "60days") days = 60;
  else if (currentPeriod === "7days") days = 7;
  else if (currentPeriod === "today") days = 1;
  const start = new Date(end); start.setDate(end.getDate() - (days - 1));
  const prevEnd = new Date(start); prevEnd.setDate(start.getDate() - 1);
  const prevStart = new Date(start); prevStart.setDate(start.getDate() - days);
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

document.addEventListener("DOMContentLoaded", async () => {
  // Wait for DB data to load (falls back to hardcoded if it fails)
  if (window._shopifyDBReady) {
    try { await window._shopifyDBReady; } catch(e) { /* fallback data used */ }
  }
  init();
});
