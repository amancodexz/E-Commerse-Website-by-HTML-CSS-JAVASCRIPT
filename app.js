// 1. DYNAMIC E-COMMERCE INVENTORY DATA (12-ITEM MOCKUP ALIGNED DATABASE)
const PRODUCTS = [
  {
    id: "modernist-trench",
    name: "Modernist Wool Trench",
    category: "Outerwear",
    brand: "Luxe Couture",
    price: 850.00,
    rating: 4.9,
    reviewsCount: 124,
    image: "assets/overcoat.png",
    description: "A definitive silhouette crafted from double-faced Italian virgin wool. Features clean lines, structured shoulders, and a detachable belt for versatile styling. An essential piece for the modern professional.",
    isLimited: false,
    color: "charcoal",
    material: "wool",
    specs: ["Double-faced Italian virgin wool", "Structured double-breasted collar", "Detachable self-tie matching belt", "Expert tailors craftsmanship"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "cashmere-overcoat",
    name: "Cashmere Blend Overcoat",
    category: "Outerwear",
    brand: "Luxe Couture",
    price: 290.00,
    rating: 4.8,
    reviewsCount: 96,
    image: "assets/overcoat.png",
    description: "Curated winter piece designed for the discerning individual. Classic single-breasted structure made from ultra-fine cashmere and silk blend.",
    isLimited: true,
    color: "charcoal",
    material: "cashmere",
    specs: ["80% cashmere, 20% silk blend", "Single-breasted sleek design", "Polished horn buttons", "Premium satin lining"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "egyptian-shirt",
    name: "Egyptian Cotton Shirt",
    category: "Timeless Basics",
    brand: "Luxe Basics",
    price: 240.00,
    rating: 4.7,
    reviewsCount: 88,
    image: "assets/egyptian_shirt.png",
    description: "Tailored to perfection from premium long-staple Giza cotton. Crisp look, breathable texture, and ultimate daily comfort.",
    isLimited: false,
    color: "cream",
    material: "linen",
    specs: ["100% Giza Egyptian cotton", "Mother-of-pearl buttons", "Semi-spread collar", "Meticulous single-needle tailoring"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "heritage-chrono",
    name: "The Heritage Chronograph",
    category: "Timeless Basics",
    brand: "Accessories",
    price: 1250.00,
    rating: 5.0,
    reviewsCount: 54,
    image: "assets/heritage_chrono.png",
    description: "An elegant minimalist chronograph watch resting on a marble surface. Calibrated Swiss quartz movement, surgical-grade steel.",
    isLimited: true,
    color: "black",
    material: "Leather",
    specs: ["Swiss automatic caliber", "Scratch-resistant sapphire", "Surgical-grade steel", "Fine black calf leather strap"],
    sizes: ["One Size"]
  },
  {
    id: "linear-tote",
    name: "Linear Tote Bag",
    category: "Leather Goods",
    brand: "Luxe Accessories",
    price: 450.00,
    rating: 4.9,
    reviewsCount: 142,
    image: "assets/midnight_satchel.png",
    description: "Sleek structured calfskin leather tote bag. Spacious interior, minimalist gold lock clasp closure, double carry handles.",
    isLimited: false,
    color: "black",
    material: "Leather",
    specs: ["100% full-grain calf leather", "Minimalist gold lock closure", "Suede interior lining", "Double comfortable carry handles"],
    sizes: ["One Size"],
    isSpecialEdition: true
  },
  {
    id: "heritage-chrono-watch",
    name: "Heritage Chrono",
    category: "Timeless Basics",
    brand: "Luxe Watch",
    price: 1200.00,
    rating: 4.9,
    reviewsCount: 36,
    image: "assets/signature_horizon.png",
    description: "A signature classic watch with dynamic analog dials, scratchproof sapphire glass face, and durable leather casing.",
    isLimited: false,
    color: "tan",
    material: "Leather",
    specs: ["Japanese automatic movement", "Hardened sapphire face", "Oatmeal leather casing", "5ATM water resistance"],
    sizes: ["One Size"]
  },
  {
    id: "azure-perfume",
    name: "Azure No. 5",
    category: "Timeless Basics",
    brand: "Luxe Beauty",
    price: 185.00,
    rating: 4.8,
    reviewsCount: 65,
    image: "assets/blue_cardholder.png",
    description: "An signature high-end luxury fragrance featuring rich citrus, warm amber, and elegant wood tones.",
    isLimited: false,
    color: "light grey",
    material: "Silk",
    specs: ["Signature luxury scent", "Made in France", "Vibrant citrus base", "Warm amber and wood finish"],
    sizes: ["One Size"]
  },
  {
    id: "silk-walk-sneakers",
    name: "Silk Walk Lows",
    category: "Footwear",
    brand: "Luxe Footwear",
    price: 320.00,
    rating: 4.9,
    reviewsCount: 88,
    image: "assets/white_sneakers.png",
    description: "Supple, hand-crafted minimalist white leather low top sneakers with silk-infused organic cotton lining.",
    isLimited: false,
    color: "light grey",
    material: "Silk",
    specs: ["100% Italian calfskin upper", "Silk-infused organic cotton lining", "Margom rubber outsoles", "Hand-stitched in Florence"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "orbit-frames",
    name: "Orbit Frames",
    category: "Timeless Basics",
    brand: "Luxe Eyewear",
    price: 290.00,
    rating: 4.8,
    reviewsCount: 110,
    image: "assets/gold_aviators.png",
    description: "Premium tortoiseshell acetate optical frames featuring hand-polished golden metal rivets.",
    isLimited: false,
    color: "tan",
    material: "Leather",
    specs: ["Premium tortoiseshell acetate", "Hand-polished golden metal rivets", "100% UV protection lenses", "Robust 5-barrel hinges"],
    sizes: ["One Size"]
  },
  {
    id: "eclipse-audio",
    name: "Eclipse Audio",
    category: "Timeless Basics",
    brand: "Luxe Audio",
    price: 550.00,
    rating: 5.0,
    reviewsCount: 145,
    image: "assets/sonic_headphones.png",
    description: "Sleek matte-black active noise cancelling over-ear studio headphones. High-fidelity acoustic dynamic drivers.",
    isLimited: false,
    color: "black",
    material: "Leather",
    specs: ["Acoustic active noise cancelling", "Matte-black aluminum frame", "Up to 30 hours battery life", "High-fidelity dynamic drivers"],
    sizes: ["One Size"]
  },
  {
    id: "silk-turtleneck",
    name: "Silk Turtleneck",
    category: "Timeless Basics",
    brand: "Luxe Couture",
    price: 320.00,
    rating: 4.8,
    reviewsCount: 1240,
    image: "assets/heavy_tee.png",
    description: "Premium fine-knit black silk turtleneck sweater offering a sleek layer of warm luxury for all winter styles.",
    isLimited: true,
    color: "black",
    material: "Silk",
    specs: ["100% Mulberry silk threads", "Warm snug turtleneck", "Extremely soft knit touch", "Anti-wrinkle ribbed cuffs"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "pleated-trousers",
    name: "Pleated Trousers",
    category: "Timeless Basics",
    brand: "Luxe Couture",
    price: 450.00,
    rating: 4.8,
    reviewsCount: 98,
    image: "assets/tan_briefcase.png",
    description: "High-waisted elegant pleated black trousers designed with a wide leg outline and premium tailor seams.",
    isLimited: false,
    color: "black",
    material: "linen",
    specs: ["Breathable linen blend fabric", "Tailored double front pleats", "Adjustable side waist tabs", "Signature slant hand pockets"],
    sizes: ["XS", "S", "M", "L", "XL"]
  }
];

// 2. CORE APPLICATION STATE
const state = {
  activeScreen: "home", // home | shop | cart | wishlist | order | checkout | returns | returns-status
  selectedProduct: null,
  cart: [],
  wishlist: [],
  
  // Filtration States
  selectedCategory: null,
  priceRange: 2500, // max is 2500 now to support mockup slider
  sortBy: "Featured",
  selectedColor: null,
  selectedSize: null, // by default no size selected in catalog filters
  selectedMaterials: [], // multi-select materials list for mobile drawer
  activeDetailSize: "S", // detail size S is selected by default in Screenshot 3
  searchQuery: "",
  visibleCount: 6 // initially show 6 items for progressive loading
};

// 3. PERSISTENT STORAGE SYNCHRONIZER
function initStorage() {
  const savedCart = localStorage.getItem("luxestore-cart");
  if (savedCart) {
    state.cart = JSON.parse(savedCart);
  } else {
    // Prefill default cart items matching mockup screenshot
    const trench = PRODUCTS.find(p => p.id === "modernist-trench");
    const satchel = PRODUCTS.find(p => p.id === "linear-tote");
    if (trench && satchel) {
      state.cart = [
        { product: trench, quantity: 1, selectedSize: "S" },
        { product: satchel, quantity: 1, selectedSize: "One Size" }
      ];
      localStorage.setItem("luxestore-cart", JSON.stringify(state.cart));
    }
  }

  const savedWishlist = localStorage.getItem("luxestore-wishlist");
  if (savedWishlist) {
    state.wishlist = JSON.parse(savedWishlist);
  } else {
    // Prefill default wishlist items matching mockup screenshot
    const p1 = PRODUCTS.find(p => p.id === "silk-walk-sneakers");
    const p2 = PRODUCTS.find(p => p.id === "heritage-chrono");
    const p3 = PRODUCTS.find(p => p.id === "eclipse-audio");
    const p4 = PRODUCTS.find(p => p.id === "orbit-frames");
    if (p1 && p2) {
      state.wishlist = [p1, p2];
      if (p3) state.wishlist.push(p3);
      if (p4) state.wishlist.push(p4);
      localStorage.setItem("luxestore-wishlist", JSON.stringify(state.wishlist));
    }
  }
}

function syncCart() {
  localStorage.setItem("luxestore-cart", JSON.stringify(state.cart));
  updateCartBadge();
}

function syncWishlist() {
  localStorage.setItem("luxestore-wishlist", JSON.stringify(state.wishlist));
}

// 4. HEADER BADGE COUNTER
function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  const bottomBadge = document.getElementById("bottom-cart-badge");
  const totalQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (badge) {
    badge.innerText = totalQty;
  }
  if (bottomBadge) {
    bottomBadge.innerText = totalQty;
  }
}

// 5. VIEW NAVIGATION CONTROLLER
function navigate(screenName) {
  state.activeScreen = screenName;
  state.selectedProduct = null;

  // Toggle active views
  document.getElementById("home-view").className = "view-transition hidden pb-20";
  document.getElementById("catalog-view").className = "view-transition hidden pt-10 pb-20 max-w-7xl mx-auto px-6 md:px-12";
  document.getElementById("detail-view").className = "view-transition hidden pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
  document.getElementById("cart-view").className = "view-transition hidden pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
  document.getElementById("wishlist-view").className = "view-transition hidden pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
  document.getElementById("order-view").className = "view-transition hidden pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
  document.getElementById("checkout-view").className = "view-transition hidden pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
  document.getElementById("returns-view").className = "view-transition hidden pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
  document.getElementById("returns-select-view").className = "view-transition hidden pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
  document.getElementById("returns-status-view").className = "view-transition hidden pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";

  // Update Bottom Tab Active States
  const bottomShop = document.getElementById("btn-bottom-shop");
  const bottomExplore = document.getElementById("btn-bottom-explore");
  const bottomWishlist = document.getElementById("btn-bottom-wishlist");
  const bottomCart = document.getElementById("btn-bottom-cart");

  if (bottomShop && bottomExplore && bottomWishlist && bottomCart) {
    bottomShop.className = "flex flex-col items-center gap-1 text-gray-400 hover:text-black transition-colors focus:outline-none";
    bottomExplore.className = "flex flex-col items-center gap-1 text-gray-400 hover:text-black transition-colors focus:outline-none";
    bottomWishlist.className = "flex flex-col items-center gap-1 text-gray-400 hover:text-black transition-colors focus:outline-none relative";
    bottomCart.className = "flex flex-col items-center gap-1 text-gray-400 hover:text-black transition-colors focus:outline-none relative";

    if (screenName === "home") {
      bottomShop.className = "flex flex-col items-center gap-1 text-black transition-colors focus:outline-none";
    } else if (screenName === "wishlist") {
      bottomWishlist.className = "flex flex-col items-center gap-1 text-black transition-colors focus:outline-none relative";
    } else if (screenName === "cart") {
      bottomCart.className = "flex flex-col items-center gap-1 text-black transition-colors focus:outline-none relative";
    }
  }

  // Underline Active States
  const linkShop = document.getElementById("link-shop");
  const linkCollections = document.getElementById("link-collections");
  const linkSustainability = document.getElementById("link-sustainability");
  const linkSupport = document.getElementById("link-support");
  
  const underlineColl = document.getElementById("underline-collections");
  const underlineSupp = document.getElementById("underline-support");

  if (linkShop) linkShop.className = "text-xs font-semibold uppercase tracking-widest text-gray-500 hover:text-black focus:outline-none";
  if (linkCollections) linkCollections.className = "text-xs font-semibold uppercase tracking-widest text-gray-500 hover:text-black focus:outline-none";
  if (linkSustainability) linkSustainability.className = "text-xs font-semibold uppercase tracking-widest text-gray-500 hover:text-black focus:outline-none";
  if (linkSupport) linkSupport.className = "text-xs font-semibold uppercase tracking-widest text-gray-500 hover:text-black focus:outline-none";
  
  if (underlineColl) underlineColl.classList.add("hidden");
  if (underlineSupp) underlineSupp.classList.add("hidden");

  if (screenName === "shop") {
    document.getElementById("catalog-view").className = "view-transition pt-10 pb-20 max-w-7xl mx-auto px-6 md:px-12";
    if (linkCollections) linkCollections.className = "text-xs font-bold uppercase tracking-widest text-black relative pb-2 pt-1 focus:outline-none";
    if (underlineColl) underlineColl.classList.remove("hidden");
    state.visibleCount = 6; // Reset visible count on catalog view entry
    renderCatalog();
  } else if (screenName === "cart") {
    document.getElementById("cart-view").className = "view-transition pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
    renderCart();
  } else if (screenName === "wishlist") {
    document.getElementById("wishlist-view").className = "view-transition pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
    renderWishlist();
  } else if (screenName === "home") {
    document.getElementById("home-view").className = "view-transition pb-20";
    if (linkShop) linkShop.className = "text-xs font-bold uppercase tracking-widest text-black relative pb-2 pt-1 focus:outline-none";
    renderHome();
  } else if (screenName === "order") {
    document.getElementById("order-view").className = "view-transition pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
    renderOrderDetails();
  } else if (screenName === "checkout") {
    document.getElementById("checkout-view").className = "view-transition pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
    renderCheckout();
  } else if (screenName === "returns") {
    document.getElementById("returns-view").className = "view-transition pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
    if (linkSupport) linkSupport.className = "text-xs font-bold uppercase tracking-widest text-black relative pb-2 pt-1 focus:outline-none";
    if (underlineSupp) underlineSupp.classList.remove("hidden");
    renderReturnsView();
  } else if (screenName === "returns-select") {
    document.getElementById("returns-select-view").className = "view-transition pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
    if (linkSupport) linkSupport.className = "text-xs font-bold uppercase tracking-widest text-black relative pb-2 pt-1 focus:outline-none";
    if (underlineSupp) underlineSupp.classList.remove("hidden");
    renderReturnsSelectView();
  } else if (screenName === "returns-status") {
    document.getElementById("returns-status-view").className = "view-transition pt-8 pb-20 max-w-7xl mx-auto px-6 md:px-12 bg-[#faf8f9]";
    if (linkSupport) linkSupport.className = "text-xs font-bold uppercase tracking-widest text-black relative pb-2 pt-1 focus:outline-none";
    if (underlineSupp) underlineSupp.classList.remove("hidden");
    renderReturnsStatusView();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 5.1 RENDER CHECKOUT VIEW
function renderCheckout() {
  const container = document.getElementById("checkout-view");
  if (!container) return;

  const subtotal = state.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.20; // 20% VAT
  const total = subtotal + tax;

  if (!state.selectedPayment) state.selectedPayment = "card";

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="border-b border-gray-150 pb-6 mb-8 select-none">
        <h2 class="text-2xl md:text-3xl font-extrabold tracking-tight text-black uppercase">Checkout</h2>
        <p class="text-xs text-gray-500 font-semibold mt-1">Please add items to your cart first.</p>
      </div>
      <div class="text-center py-24 bg-white border border-gray-100 rounded-2xl shadow-sm p-12 space-y-4">
        <p class="text-sm font-semibold text-black">Your shopping bag is empty.</p>
        <button onclick="navigate('shop')" class="px-6 py-3 bg-black hover:bg-gray-800 text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all cursor-pointer">
          Go Shopping
        </button>
      </div>
    `;
    return;
  }

  const itemsHtml = state.cart.map(item => `
    <div class="flex gap-4 items-center border-b border-gray-100 pb-4 last:border-0 last:pb-0 select-none">
      <div class="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0">
        <img src="${item.product.image}" alt="Img" class="w-full h-full object-cover" />
      </div>
      <div class="flex-grow flex justify-between items-center min-w-0">
        <div class="space-y-0.5 min-w-0 pr-4">
          <h4 class="text-xs font-bold text-black truncate">${item.product.name}</h4>
          <p class="text-[9px] text-gray-400 font-black uppercase tracking-wider">
            Size: ${item.selectedSize} / Color: ${item.product.color || 'Onyx'}
          </p>
          <p class="text-[10px] text-gray-500 font-semibold">Qty: ${item.quantity}</p>
        </div>
        <span class="text-xs font-extrabold text-black font-mono flex-shrink-0">$${(item.product.price * item.quantity).toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
      </div>
    </div>
  `).join("");

  container.innerHTML = `
    <!-- Top Header -->
    <div class="flex items-center justify-between border-b border-gray-150 pb-6 mb-8 select-none">
      <div>
        <h2 class="text-2xl md:text-3xl font-extrabold text-black tracking-tight uppercase">Checkout</h2>
        <p class="text-xs text-gray-500 font-semibold mt-1">Complete your luxury order safely with boutique encryption</p>
      </div>
      <button onclick="navigate('cart')" class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black hover:opacity-60 transition-opacity focus:outline-none">
        <i data-lucide="chevron-left" class="w-4 h-4"></i>
        <span>Back to Bag</span>
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-2">
      <!-- LEFT INPUT FORMS -->
      <div class="lg:col-span-7 space-y-8">
        <!-- Shipping Address Card -->
        <div class="bg-white p-8 border border-gray-100 rounded-2xl shadow-sm space-y-6">
          <h3 class="text-xs font-black uppercase tracking-widest text-[#747878] border-b border-gray-100 pb-4">Shipping Details</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-1.5">
              <label class="text-[9px] font-black uppercase text-[#747878] tracking-widest">First Name</label>
              <input type="text" id="chk-first" value="James" class="w-full bg-[#f7f5f4] border-none text-xs p-3 font-semibold focus:outline-none focus:ring-1 focus:ring-black" />
            </div>
            <div class="space-y-1.5">
              <label class="text-[9px] font-black uppercase text-[#747878] tracking-widest">Last Name</label>
              <input type="text" id="chk-last" value="Alexander" class="w-full bg-[#f7f5f4] border-none text-xs p-3 font-semibold focus:outline-none focus:ring-1 focus:ring-black" />
            </div>
            <div class="space-y-1.5 md:col-span-2">
              <label class="text-[9px] font-black uppercase text-[#747878] tracking-widest">Address</label>
              <input type="text" id="chk-address" value="15 Mayfair Square" class="w-full bg-[#f7f5f4] border-none text-xs p-3 font-semibold focus:outline-none focus:ring-1 focus:ring-black" />
            </div>
            <div class="space-y-1.5">
              <label class="text-[9px] font-black uppercase text-[#747878] tracking-widest">City</label>
              <input type="text" id="chk-city" value="London" class="w-full bg-[#f7f5f4] border-none text-xs p-3 font-semibold focus:outline-none focus:ring-1 focus:ring-black" />
            </div>
            <div class="space-y-1.5">
              <label class="text-[9px] font-black uppercase text-[#747878] tracking-widest">Postal Code</label>
              <input type="text" id="chk-postal" value="W1J 8AJ" class="w-full bg-[#f7f5f4] border-none text-xs p-3 font-semibold focus:outline-none focus:ring-1 focus:ring-black" />
            </div>
            <div class="space-y-1.5 md:col-span-2">
              <label class="text-[9px] font-black uppercase text-[#747878] tracking-widest">Country</label>
              <input type="text" id="chk-country" value="United Kingdom" class="w-full bg-[#f7f5f4] border-none text-xs p-3 font-semibold focus:outline-none focus:ring-1 focus:ring-black" />
            </div>
          </div>
        </div>

        <!-- Interactive Payment Methods Card -->
        <div class="bg-white p-8 border border-gray-100 rounded-2xl shadow-sm space-y-6">
          <h3 class="text-xs font-black uppercase tracking-widest text-[#747878] border-b border-gray-100 pb-4">Payment Method</h3>
          
          <!-- Chips Selector Row -->
          <div class="grid grid-cols-3 gap-3" id="payment-chips-selector">
            <button onclick="selectPaymentMethodAction('card')" class="payment-chip py-3 border border-gray-200 bg-white rounded-xl flex flex-col items-center justify-center gap-1.5 focus:outline-none ${state.selectedPayment === 'card' ? 'active-payment' : ''}">
              <i data-lucide="credit-card" class="w-4 h-4 text-black"></i>
              <span class="text-[9px] font-black uppercase tracking-wider text-[#747878]">Credit Card</span>
            </button>
            <button onclick="selectPaymentMethodAction('applepay')" class="payment-chip py-3 border border-gray-200 bg-white rounded-xl flex flex-col items-center justify-center gap-1.5 focus:outline-none ${state.selectedPayment === 'applepay' ? 'active-payment' : ''}">
              <i data-lucide="smartphone" class="w-4 h-4 text-black"></i>
              <span class="text-[9px] font-black uppercase tracking-wider text-[#747878]">Apple Pay</span>
            </button>
            <button onclick="selectPaymentMethodAction('paypal')" class="payment-chip py-3 border border-gray-200 bg-white rounded-xl flex flex-col items-center justify-center gap-1.5 focus:outline-none ${state.selectedPayment === 'paypal' ? 'active-payment' : ''}">
              <i data-lucide="wallet" class="w-4 h-4 text-black"></i>
              <span class="text-[9px] font-black uppercase tracking-wider text-[#747878]">PayPal</span>
            </button>
          </div>

          <!-- Dynamic Form display based on selected Payment -->
          <div class="pt-4" id="checkout-payment-details-container">
            ${state.selectedPayment === 'card' ? `
              <div class="space-y-4">
                <div class="space-y-1.5">
                  <label class="text-[9px] font-black uppercase text-[#747878] tracking-widest">Card Number</label>
                  <div class="relative flex items-center bg-[#f7f5f4]">
                    <span class="pl-4 text-xs font-bold text-gray-400">💳</span>
                    <input type="text" value="4242 4242 4242 4242" class="w-full bg-transparent border-none text-xs p-3 font-semibold focus:outline-none" />
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-1.5">
                    <label class="text-[9px] font-black uppercase text-[#747878] tracking-widest">Expiry Date</label>
                    <input type="text" value="12/28" class="w-full bg-[#f7f5f4] border-none text-xs p-3 font-semibold focus:outline-none" />
                  </div>
                  <div class="space-y-1.5">
                    <label class="text-[9px] font-black uppercase text-[#747878] tracking-widest">Security Code (CVV)</label>
                    <input type="text" value="123" class="w-full bg-[#f7f5f4] border-none text-xs p-3 font-semibold focus:outline-none" />
                  </div>
                </div>
              </div>
            ` : state.selectedPayment === 'applepay' ? `
              <div class="bg-[#f7f5f4] p-5 rounded-xl text-center space-y-3 select-none border border-gray-150/40">
                <i data-lucide="lock" class="w-6 h-6 mx-auto text-black"></i>
                <p class="text-xs font-bold text-black">Apple Pay is securely connected.</p>
                <p class="text-[10px] text-gray-500 font-semibold leading-relaxed">Proceeding will securely prompt double-click confirmation on your Apple hardware.</p>
              </div>
            ` : `
              <div class="bg-[#f7f5f4] p-5 rounded-xl text-center space-y-3 select-none border border-gray-150/40">
                <i data-lucide="check-circle" class="w-6 h-6 mx-auto text-black"></i>
                <p class="text-xs font-bold text-black">PayPal wallet integration is authorized.</p>
                <p class="text-[10px] text-gray-500 font-semibold leading-relaxed">Payment verification is established via account j.alexander@mayfair.co.uk</p>
              </div>
            `}
          </div>
        </div>
      </div>

      <!-- BILLING & SUMMARY (RIGHT) -->
      <div class="lg:col-span-5 space-y-6">
        <div class="bg-white p-8 border border-gray-100 rounded-2xl shadow-sm space-y-6">
          <h3 class="text-xs font-black uppercase tracking-widest text-[#747878] border-b border-gray-100 pb-4">Order Summary</h3>
          
          <div class="space-y-4 max-h-[30vh] overflow-y-auto pr-2 scrollbar-none">
            ${itemsHtml}
          </div>

          <div class="border-t border-gray-100 pt-4 space-y-3 text-xs text-gray-500 font-bold select-none">
            <div class="flex justify-between">
              <span>Subtotal</span>
              <span class="text-black font-mono">$${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            </div>
            <div class="flex justify-between">
              <span>Shipping</span>
              <span class="text-[#d0ac40] uppercase font-black tracking-widest text-[10px]">Free</span>
            </div>
            <div class="flex justify-between">
              <span>Estimated Tax (VAT 20%)</span>
              <span class="text-black font-mono">$${tax.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            </div>
            <div class="flex justify-between border-t border-gray-100 pt-3 text-sm text-black">
              <span class="uppercase tracking-wider">Total</span>
              <span class="font-black font-mono">$${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            </div>
          </div>

          <button onclick="executeCinematicPaymentAction(${total})" class="w-full py-4 bg-black hover:bg-gray-800 text-[11px] uppercase tracking-widest font-black text-white text-center transition-colors focus:outline-none shadow-sm rounded-none">
            Complete Order & Pay $${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </button>
        </div>
      </div>
    </div>
  `;

  lucide.createIcons();
}

// 5.2 RENDER ORDER SUCCESS DETAILS
function renderOrderDetails() {
  const container = document.getElementById("order-view");
  if (!container) return;

  let subtotal = 2140.00;
  let tax = 428.00;
  let total = 2568.00;
  let itemsHtml = "";

  if (state.lastOrder) {
    subtotal = state.lastOrder.subtotal;
    tax = state.lastOrder.tax;
    total = state.lastOrder.total;
    itemsHtml = state.lastOrder.items.map(item => `
      <div class="flex gap-6 items-center border-b border-gray-100 pb-5 last:border-0 last:pb-0">
        <div class="w-24 h-24 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0">
          <img src="${item.product.image}" alt="Img" class="w-full h-full object-cover scale-103" />
        </div>
        <div class="flex-grow flex justify-between items-center">
          <div class="space-y-1">
            <h4 class="text-sm font-extrabold text-black">${item.product.name}</h4>
            <p class="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Size: ${item.selectedSize} | Color: ${item.product.color || 'Onyx'}</p>
            <p class="text-xs text-gray-500 font-semibold">Qty: ${item.quantity}</p>
          </div>
          <span class="text-sm font-extrabold text-black font-mono">£${(item.product.price * item.quantity).toLocaleString("en-GB", { minimumFractionDigits: 2 })}</span>
        </div>
      </div>
    `).join("");
  } else {
    itemsHtml = `
      <div class="flex gap-6 items-center border-b border-gray-100 pb-5 last:border-0 last:pb-0">
        <div class="w-24 h-24 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0">
          <img src="assets/overcoat.png" alt="Heritage Double-Breasted Trench" class="w-full h-full object-cover scale-103" />
        </div>
        <div class="flex-grow flex justify-between items-center">
          <div class="space-y-1">
            <h4 class="text-sm font-extrabold text-black">Heritage Double-Breasted Trench</h4>
            <p class="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Size: M | Color: Oatmeal</p>
            <p class="text-xs text-gray-500 font-semibold">Qty: 1</p>
          </div>
          <span class="text-sm font-extrabold text-black font-mono">£1,250.00</span>
        </div>
      </div>
      <div class="flex gap-6 items-center border-b border-gray-100 pb-5 last:border-0 last:pb-0">
        <div class="w-24 h-24 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0">
          <img src="assets/midnight_satchel.png" alt="Petite Envelope Clutch" class="w-full h-full object-cover scale-103" />
        </div>
        <div class="flex-grow flex justify-between items-center">
          <div class="space-y-1">
            <h4 class="text-sm font-extrabold text-black">Petite Envelope Clutch</h4>
            <p class="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Material: Calfskin | Color: Black</p>
            <p class="text-xs text-gray-500 font-semibold">Qty: 1</p>
          </div>
          <span class="text-sm font-extrabold text-black font-mono">£890.00</span>
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <!-- TOP CONFIRMATION BANNER -->
    <div class="max-w-xl mx-auto text-center space-y-6 pb-12 select-none">
      <div class="w-12 h-12 rounded-full border border-black flex items-center justify-center mx-auto bg-[#faf8f9] text-black shadow-sm">
        <i data-lucide="check" class="w-5 h-5"></i>
      </div>
      
      <div class="space-y-2">
        <h2 class="text-3xl md:text-4xl font-extrabold text-black tracking-tight leading-none">Thank You for Your Order</h2>
        <p class="text-xs text-gray-500 font-semibold">Your order <span class="text-black font-bold">#LX-82910</span> has been placed successfully.</p>
      </div>

      <div class="inline-flex items-center gap-2 bg-[#f1eeec] px-5 py-2.5 rounded-full text-[10px] font-black uppercase text-gray-700 tracking-wider">
        <i data-lucide="truck" class="w-3.5 h-3.5 text-black animate-bounce" style="animation-duration: 2s;"></i>
        <span>Estimated Delivery: Oct 28 - Oct 30</span>
      </div>
    </div>

    <!-- MAIN TWO COLUMN GRID -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div class="lg:col-span-8 space-y-6">
        <div class="bg-white p-8 border border-gray-100 rounded-2xl shadow-sm space-y-6">
          <h3 class="text-sm font-black uppercase tracking-widest text-[#747878] border-b border-gray-100 pb-4">Order Summary</h3>
          <div class="space-y-6">
            ${itemsHtml}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm space-y-3">
            <span class="text-[10px] uppercase font-black tracking-widest text-[#747878] block"><i data-lucide="map-pin" class="w-3.5 h-3.5 inline mr-1 text-black"></i>Shipping Address</span>
            <div class="space-y-0.5 text-xs text-gray-500 font-semibold">
              <h4 class="text-black font-black text-sm mb-1.5">James Alexander</h4>
              <p>15 Mayfair Square</p>
              <p>London, W1J 8AJ</p>
              <p>United Kingdom</p>
            </div>
          </div>

          <div class="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm space-y-3">
            <span class="text-[10px] uppercase font-black tracking-widest text-[#747878] block"><i data-lucide="credit-card" class="w-3.5 h-3.5 inline mr-1 text-black"></i>Payment Method</span>
            <div class="space-y-1 text-xs text-gray-500 font-semibold">
              <div class="flex items-center gap-2">
                <div class="w-10 h-6 bg-[#faf9f9] border border-gray-150 rounded flex items-center justify-center font-bold text-[8px] text-gray-400 uppercase select-none">Visa</div>
                <h4 class="text-black font-extrabold">Visa ending in 4242</h4>
              </div>
              <p class="text-[9px] text-gray-400 font-bold uppercase italic mt-1">Billed to: James Alexander</p>
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-4 space-y-6">
        <div class="bg-white p-8 border border-gray-100 rounded-2xl shadow-sm space-y-6">
          <h3 class="text-lg font-bold text-black border-b border-gray-100 pb-4">Summary</h3>
          
          <div class="space-y-4 text-xs text-gray-500 font-bold">
            <div class="flex justify-between items-center">
              <span>Subtotal</span>
              <span class="text-black font-mono">£${subtotal.toLocaleString("en-GB", { minimumFractionDigits: 2 })}</span>
            </div>
            <div class="flex justify-between items-center">
              <span>Shipping</span>
              <span class="text-black uppercase">Free</span>
            </div>
            <div class="flex justify-between items-center">
              <span>Estimated Tax</span>
              <span class="text-black font-mono">£${tax.toLocaleString("en-GB", { minimumFractionDigits: 2 })}</span>
            </div>
          </div>

          <div class="flex justify-between items-baseline pt-4 border-t border-gray-150">
            <span class="text-xs font-bold text-gray-500 uppercase tracking-widest">Total</span>
            <span class="text-xl font-extrabold text-black font-mono">£${total.toLocaleString("en-GB", { minimumFractionDigits: 2 })}</span>
          </div>

          <div class="space-y-3 pt-4">
            <button onclick="navigate('home')" class="w-full py-4 bg-black hover:bg-gray-800 text-[10px] uppercase tracking-widest font-black text-white text-center focus:outline-none transition-colors">
              Continue Shopping
            </button>
            <button onclick="viewOrderStatusAction()" class="w-full py-4 border border-gray-250 bg-white hover:bg-gray-50 text-[10px] uppercase tracking-widest font-black text-black text-center focus:outline-none transition-all">
              View Order Status
            </button>
          </div>

          <div class="bg-[#f7f5f4] p-5 rounded-xl flex gap-3.5 text-xs text-gray-500 font-semibold leading-relaxed border border-gray-150/40">
            <i data-lucide="help-circle" class="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5"></i>
            <div>
              <span>Need help with your order? Our concierge team is available 24/7.</span>
              <a href="#" onclick="alert('Concierge live chat is active. Connecting you to a concierge representative...')" class="text-black font-bold underline block mt-1 hover:opacity-75 transition-opacity">Contact Support</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}

// 5.3 RENDER HOME VIEW
function renderHome() {
  const homeContainer = document.getElementById("home-view");
  if (!homeContainer) return;

  homeContainer.innerHTML = `
    <!-- A. CINEMATIC MOBILE HERO SECTION -->
    <div class="relative bg-black text-white overflow-hidden min-h-[70vh] flex flex-col justify-end px-6 py-12 md:px-12 md:py-24 mx-4 md:mx-12 rounded-3xl mt-4 select-none">
      <!-- Dark vignette backdrop image containing phone suit model -->
      <div class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10 z-10"></div>
        <img class="w-full h-full object-cover opacity-90 scale-103" alt="Cinematic luxury model" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJbugzxfleQIIRnPWdrd5-bJLvvlm-F1M1V5XeTEyha3tk_xpAkj-gIAyQ0RPQMaLh22twixNx1h7LH99E-wXoCf36Z7VCOAJQQZLMNQzF2dyW14FWxqKez-SG1fHuXl14AqPDy3Kwlsn0q8yje1Jm1kh-gz1ScQX--RmZccv6i1vqib6ukZKz1vNsTfLFIGuTET7wHpQCgqAdK4tq5DFUhhXgkHouS8zASn8FYQxw7Aacl845HDRYMqV5mBh7LBqu3CKTfi0dXimj" />
      </div>

      <!-- Hero contents overlay -->
      <div class="relative z-20 max-w-lg space-y-4 pt-32 text-center md:text-left md:ml-6">
        <span class="text-[9px] md:text-xs font-bold uppercase tracking-[0.25em] text-[#d0ac40] block">AUTUMN / WINTER 2024</span>
        <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight leading-none text-white uppercase">
          Timeless<br />Elegance
        </h1>
        <p class="text-xs md:text-sm text-gray-300 font-medium leading-relaxed max-w-sm mx-auto md:mx-0">
          Curated pieces designed for the discerning individual.
        </p>
        <div class="pt-4">
          <button onclick="navigate('shop')" class="px-8 py-3.5 bg-white text-black hover:bg-gray-100 font-black text-xs uppercase tracking-widest transition-all duration-300 transform hover:scale-105 active:scale-95 outline-none focus:outline-none">
            EXPLORE COLLECTION
          </button>
        </div>
      </div>
    </div>

    <!-- B. NEW ARRIVALS HORIZONTAL SHELF -->
    <div class="max-w-7xl mx-auto px-6 md:px-12 pt-16">
      <div class="flex justify-between items-baseline mb-6">
        <div>
          <h2 class="text-lg md:text-xl font-bold tracking-tight text-black relative inline-block pb-1.5 uppercase">
            New Arrivals
            <span class="absolute bottom-0 left-0 w-8 h-[2px] bg-black"></span>
          </h2>
        </div>
        <button onclick="navigate('shop')" class="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 hover:text-black transition-colors focus:outline-none">
          View All
        </button>
      </div>

      <!-- Scroll Shelf with horizontal overflow -->
      <div class="scroll-shelf scrollbar-none flex gap-4 overflow-x-auto pb-4 select-none">
        <!-- Item 1: Cashmere Blend Overcoat -->
        <div class="w-[165px] md:w-[220px] flex-shrink-0 flex flex-col justify-between">
          <div class="relative aspect-[3/4] overflow-hidden bg-gray-50 border border-gray-100 rounded-lg">
            <img src="assets/overcoat.png" alt="Overcoat" class="w-full h-full object-cover cursor-pointer" onclick="selectProductAction('cashmere-overcoat')" />
            <button onclick="addToCartAction('cashmere-overcoat')" class="absolute bottom-2 right-2 w-8 h-8 bg-white border border-gray-100 flex items-center justify-center text-black shadow-sm focus:outline-none hover:bg-gray-50 transition-colors">
              <i data-lucide="plus" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="pt-3 space-y-0.5">
            <span class="text-[8px] uppercase tracking-widest font-black text-gray-400 block">Outerwear</span>
            <h4 onclick="selectProductAction('cashmere-overcoat')" class="text-xs font-bold text-black hover:text-gray-700 transition-colors truncate cursor-pointer">Cashmere Blend Over...</h4>
            <span class="text-xs font-extrabold text-black font-mono block">$290</span>
          </div>
        </div>

        <!-- Item 2: Egyptian Cotton Shirt -->
        <div class="w-[165px] md:w-[220px] flex-shrink-0 flex flex-col justify-between">
          <div class="relative aspect-[3/4] overflow-hidden bg-gray-50 border border-gray-100 rounded-lg">
            <img src="assets/egyptian_shirt.png" alt="Shirt" class="w-full h-full object-cover cursor-pointer" onclick="selectProductAction('egyptian-shirt')" />
            <button onclick="addToCartAction('egyptian-shirt')" class="absolute bottom-2 right-2 w-8 h-8 bg-white border border-gray-100 flex items-center justify-center text-black shadow-sm focus:outline-none hover:bg-gray-50 transition-colors">
              <i data-lucide="plus" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="pt-3 space-y-0.5">
            <span class="text-[8px] uppercase tracking-widest font-black text-gray-400 block">Basics</span>
            <h4 onclick="selectProductAction('egyptian-shirt')" class="text-xs font-bold text-black hover:text-gray-700 transition-colors truncate cursor-pointer">Egyptian Cotton Shirt</h4>
            <span class="text-xs font-extrabold text-black font-mono block">$240</span>
          </div>
        </div>

        <!-- Item 3: The Heritage Chronograph -->
        <div class="w-[300px] md:w-[450px] flex-shrink-0 flex flex-col justify-between">
          <div class="relative aspect-[16/9] overflow-hidden bg-gray-50 border border-gray-100 rounded-lg">
            <img src="assets/heritage_chrono.png" alt="Chronograph" class="w-full h-full object-cover cursor-pointer" onclick="selectProductAction('heritage-chrono')" />
            <span class="absolute top-3 left-3 bg-black text-white text-[8px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded">LIMITED EDITION</span>
          </div>
          <div class="pt-3 flex justify-between items-start">
            <div class="space-y-0.5">
              <span class="text-[8px] uppercase tracking-widest font-black text-gray-400 block">Accessories</span>
              <h4 onclick="selectProductAction('heritage-chrono')" class="text-xs font-bold text-black hover:text-gray-700 transition-colors truncate cursor-pointer">The Heritage Chronograph</h4>
            </div>
            <span class="text-xs font-extrabold text-black font-mono flex-shrink-0">$1,250</span>
          </div>
        </div>
      </div>
    </div>

    <!-- C. EDITORIAL OUR STORY SECTION -->
    <div class="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-16">
      <div class="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/9] w-full border border-gray-100 bg-gray-50 select-none">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvctNB_b910UJyZvNRRJmyGViSl-qGV6hA-ZRCoUiVi1uMJceuZcBO1IKyujr_nlNZWXd0IzwvMncV4mSP8MNIyGgSaf5LnEV2Hwl5UWCUsKFQk08uRJFrPvsobc8t8Cjgek9Gh0h7UW0DLPd1MVRDufvqI7DAJrTM-KnkHflh6GyyJCgdw8FlFtLtGljXsNaNoP7vpLss8Kq5zXaP6jDLd50oNQistfLvddqNmPQzWal4dqc1dDkxfB0ZpmS8eLYkqq-YTRTiX8OY" alt="Boutique Atelier Studio" class="w-full h-full object-cover" />
        
        <!-- Overlapping black editorial panel -->
        <div class="absolute bottom-6 right-6 bg-black text-white p-6 max-w-xs sm:max-w-sm rounded z-20 space-y-2.5 shadow-lg select-none">
          <span class="text-[8px] uppercase font-bold tracking-widest text-amber-500">Since 1924</span>
          <h3 class="text-sm font-black uppercase tracking-wider leading-snug">A century of uncompromising craftsmanship.</h3>
        </div>
      </div>

      <div class="pt-8 max-w-2xl space-y-4">
        <h2 class="text-lg md:text-xl font-bold tracking-tight text-black uppercase">Our Story</h2>
        <p class="text-xs md:text-sm text-gray-500 leading-relaxed font-semibold">
          From our humble beginnings in a small atelier in Paris to a global symbol of refined taste, LuxeStore has remained committed to one thing: excellence. Every stitch, every fold, and every choice of material is made with the intention of creating pieces that transcend seasons.
        </p>
        <button onclick="alert('Concierge help FAQ is active. Dialing center support...')" class="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-black hover:opacity-60 transition-opacity focus:outline-none">
          <span>Learn More</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    </div>

    <!-- D. NEWSLETTER SUBSCRIPTION -->
    <div class="max-w-7xl mx-auto px-6 md:px-12 py-16 border-t border-b border-gray-100 bg-[#faf8f9] text-center space-y-6">
      <div class="space-y-2">
        <h2 class="text-base md:text-lg font-bold tracking-tight text-black uppercase">Stay Inspired</h2>
        <p class="text-xs text-gray-400 font-semibold leading-relaxed max-w-sm mx-auto">
          Subscribe for exclusive access to new collections and editorial stories.
        </p>
      </div>
      
      <!-- Newsletter form exactly matching Screenshot 1 -->
      <div class="max-w-md mx-auto space-y-3">
        <input type="email" placeholder="Email Address"
          class="w-full bg-[#faf8f9] border border-gray-200 px-4 py-3.5 text-xs text-black placeholder:text-gray-400 focus:outline-none focus:border-black text-center" />
        <button onclick="alert('Subscription successful! Welcome to the LuxeStore Collectors List.')"
          class="w-full bg-black hover:bg-gray-800 text-white py-3.5 text-xs font-black uppercase tracking-widest cursor-pointer transition-colors focus:outline-none rounded-none shadow-sm">
          SUBSCRIBE
        </button>
      </div>
    </div>
  `;

  lucide.createIcons();
}

// 5.4 RENDER SHOP CATALOG VIEWS
function renderCatalog() {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  const catalogTitle = document.getElementById("catalog-title");
  if (catalogTitle) {
    if (state.searchQuery) {
      catalogTitle.innerHTML = `Search results for "<span class="italic text-gray-500">${state.searchQuery}</span>"`;
    } else {
      catalogTitle.innerText = state.selectedCategory ? `${state.selectedCategory} Collection` : "Exclusive Collection";
    }
  }

  // A. Filter list based on active sidebar and search parameters
  let filtered = PRODUCTS.filter(p => {
    // Search Query
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      const match = p.name.toLowerCase().includes(q) ||
                    p.brand.toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q) ||
                    (p.description && p.description.toLowerCase().includes(q));
      if (!match) return false;
    }

    // Category
    if (state.selectedCategory) {
      if (p.category.toLowerCase() !== state.selectedCategory.toLowerCase()) return false;
    }

    // Price
    if (p.price > state.priceRange) return false;

    // Color Swatch
    if (state.selectedColor) {
      if (!p.color || p.color.toLowerCase() !== state.selectedColor.toLowerCase()) return false;
    }

    // Size Chip
    if (state.selectedSize) {
      if (p.sizes && !p.sizes.includes(state.selectedSize) && p.sizes[0] !== "One Size") return false;
    }

    // Material multi-select filter tags
    if (state.selectedMaterials && state.selectedMaterials.length > 0) {
      const pMat = p.material ? p.material.toLowerCase() : "";
      const matchesMat = state.selectedMaterials.some(m => m.toLowerCase() === pMat);
      if (!matchesMat) return false;
    }

    return true;
  });

  // B. Sort List
  if (state.sortBy === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === "pop") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Update total matches count label
  const countEl = document.getElementById("collection-count");
  if (countEl) countEl.innerText = `${filtered.length} items found`;

  // C. RENDER ZERO RESULTS (MOCKUP ALIGNED DESIGN SYSTEM)
  if (filtered.length === 0) {
    // Recommended Shelf Products IDs (Mockup zero state recommended: Blazer, satchel clutch, knit sweater, chronograph)
    const recIds = ["modernist-trench", "midnight-satchel", "heavy-tee", "chronos-minimalist"];
    const recProducts = PRODUCTS.filter(p => recIds.includes(p.id));

    const recCardsHtml = recProducts.map(p => `
      <div onclick="selectProductAction('${p.id}')" class="group bg-[#faf8f9] overflow-hidden relative flex flex-col justify-between h-full font-sans select-none rounded-xl border border-gray-150/45 p-4 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300">
        <div class="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-50 border border-gray-100">
          <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" />
        </div>
        <div class="pt-4 flex flex-col justify-between flex-grow">
          <div>
            <h4 class="text-xs font-black text-black leading-snug">${p.name === "Modernist Wool Trench" ? "Signature Wool Blazer" : p.name}</h4>
            <p class="text-[9px] uppercase tracking-widest font-bold text-gray-400 mt-0.5">${p.brand}</p>
          </div>
          <span class="text-xs font-extrabold text-black font-mono mt-3 block">$${p.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
        </div>
      </div>
    `).join("");

    grid.parentElement.innerHTML = `
      <!-- Zero results centering content -->
      <div class="max-w-2xl mx-auto text-center py-16 space-y-6 select-none border-b border-gray-100">
        <span class="text-[9px] font-black uppercase tracking-widest text-gray-400">No Matches Found</span>
        <h1 class="text-3xl md:text-4xl font-extrabold text-black tracking-tight leading-none">
          Sorry, we couldn't find any <br />results for "<span class="italic text-gray-500">${state.searchQuery}</span>"
        </h1>
        <p class="text-xs text-gray-500 font-semibold leading-relaxed max-w-lg mx-auto">
          We suggest checking your spelling or trying a more generic search term. Alternatively, browse our current arrivals for inspiration.
        </p>

        <!-- Centered Search input block -->
        <div class="flex max-w-md mx-auto pt-4 relative">
          <input type="text" id="zero-search-input" value="${state.searchQuery}" class="bg-white border border-gray-200 px-4 py-3 text-xs text-black font-semibold placeholder:text-gray-300 focus:outline-none flex-grow" />
          <button id="btn-zero-search" class="bg-black hover:bg-gray-800 text-white text-[10px] font-black uppercase tracking-widest px-8 transition-colors zero-search-btn">
            Search
          </button>
        </div>

        <button onclick="resetFiltersAction()" class="text-xs font-black uppercase tracking-widest text-black underline underline-offset-4 hover:opacity-75 transition-opacity pt-4 block mx-auto">
          Explore Collections →
        </button>
      </div>

      <!-- Recommended For You shelf -->
      <div class="pt-16 pb-12">
        <div class="flex justify-between items-baseline mb-8">
          <div>
            <h3 class="text-lg font-black text-black uppercase tracking-wider">Recommended for You</h3>
            <p class="text-xs text-gray-400 font-semibold mt-0.5">Selected by our curators based on current global trends.</p>
          </div>
          <button onclick="resetFiltersAction()" class="px-5 py-2.5 border border-black hover:bg-black hover:text-white text-black text-[9px] font-black uppercase tracking-widest transition-all">
            View All Products
          </button>
        </div>

        <!-- 4 Columns Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          ${recCardsHtml}
        </div>
      </div>
    `;

    // Bind inside Zero State search button trigger
    const btnZeroSearch = document.getElementById("btn-zero-search");
    const zeroSearchInput = document.getElementById("zero-search-input");
    if (btnZeroSearch && zeroSearchInput) {
      const executeZeroSearch = () => {
        state.searchQuery = zeroSearchInput.value.trim();
        renderCatalog();
      };
      btnZeroSearch.addEventListener("click", executeZeroSearch);
      zeroSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") executeZeroSearch();
      });
    }

    lucide.createIcons();
    return;
  }

  // D. PROGRESSIVE LOADING / PAGINATION PROGRESS
  const visibleItems = filtered.slice(0, state.visibleCount);
  
  // Render cards grid
  grid.innerHTML = visibleItems.map(product => {
    return `
      <div class="group bg-white overflow-hidden relative flex flex-col justify-between h-full font-sans select-none">
        <!-- IMAGE WITH ROUNDED CORNERS -->
        <div onclick="selectProductAction('${product.id}')" class="relative aspect-[3/4] w-full overflow-hidden rounded-2xl cursor-pointer bg-gray-50 border border-gray-100">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-103" />
          
          ${product.isLimited ? `
            <span class="absolute bottom-4 left-4 bg-black text-white text-[8px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
              NEW ARRIVAL
            </span>
          ` : ""}

          ${product.isSpecialEdition ? `
            <span class="absolute top-4 left-4 bg-[#d0ac40] text-white text-[8px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded shadow-sm">
              SPECIAL EDITION
            </span>
          ` : ""}
        </div>

        <!-- CONTENT DETAILS -->
        <div class="pt-5 pb-2 flex flex-col justify-between flex-1">
          <div>
            <span class="text-[9px] uppercase tracking-widest font-black text-gray-400 block mb-1">${product.category}</span>
            <div class="flex justify-between items-start gap-4 mb-1">
              <h4 onclick="selectProductAction('${product.id}')" class="font-sans text-base font-bold text-black hover:text-gray-700 transition-colors cursor-pointer truncate">
                ${product.name}
              </h4>
            </div>
          </div>
          <div class="flex justify-between items-center pt-2">
            <span class="text-black font-extrabold text-base font-mono leading-none">$${product.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            <button onclick="addToCartAction('${product.id}')" class="px-5 py-2 bg-black hover:bg-gray-800 active:scale-95 duration-150 text-[10px] uppercase tracking-wider font-extrabold text-white rounded-full cursor-pointer transition-all outline-none">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Update progress elements
  const progressText = document.getElementById("progress-text");
  const progressBar = document.getElementById("progress-bar");
  const btnLoadMore = document.getElementById("btn-load-more");

  if (progressText && progressBar && btnLoadMore) {
    const current = visibleItems.length;
    const total = filtered.length;
    
    progressText.innerText = `Showing ${current} of ${total} items`;
    
    const pct = Math.min(100, (current / total) * 100);
    progressBar.style.width = `${pct}%`;

    if (current >= total) {
      btnLoadMore.classList.add("hidden");
    } else {
      btnLoadMore.classList.remove("hidden");
    }
  }

  lucide.createIcons();
}

// 5.5 RENDER PRODUCT DETAILS VIEW
function renderDetailView() {
  const container = document.getElementById("detail-view");
  if (!container || !state.selectedProduct) return;

  const product = state.selectedProduct;
  const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  // Complete the Look Items
  const turtleneck = PRODUCTS.find(p => p.id === "silk-turtleneck");
  const trousers = PRODUCTS.find(p => p.id === "pleated-trousers");

  container.innerHTML = `
    <!-- Top Back Navigation -->
    <button onclick="backAction()" class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black hover:opacity-60 mb-8 transition-opacity focus:outline-none">
      <i data-lucide="chevron-left" class="w-4 h-4"></i>
      <span>Back to Collection</span>
    </button>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16">
      <!-- LEFT IMAGE GALLERY -->
      <div class="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
        <!-- Thumbnail shelter -->
        <div class="flex md:flex-col gap-3 flex-shrink-0 scrollbar-none overflow-x-auto md:overflow-x-visible">
          ${[0, 1, 2].map(idx => `
            <button onclick="changeActiveThumb(${idx})" class="w-16 h-16 rounded-lg overflow-hidden border bg-white focus:outline-none border-gray-150 hover:border-black flex-shrink-0">
              <img src="${product.image}" alt="Thumb" class="w-full h-full object-cover opacity-85" />
            </button>
          `).join("")}
        </div>
        
        <!-- Large Primary image -->
        <div class="flex-grow aspect-[4/5] rounded-3xl overflow-hidden bg-white border border-gray-100 relative">
          <img src="${product.image}" alt="Large" class="w-full h-full object-cover" />
          
          <!-- Slide indicators -->
          <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 md:hidden">
            <span class="w-1.5 h-1.5 rounded-full bg-black"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-black/20"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-black/20"></span>
          </div>
        </div>
      </div>

      <!-- RIGHT SPECS -->
      <div class="lg:col-span-5 space-y-6 flex flex-col justify-start">
        <div class="text-[9px] uppercase font-bold tracking-widest text-gray-400">
          ${product.category.toUpperCase()}
        </div>
        <h2 class="text-2xl md:text-3xl font-extrabold text-black tracking-tight leading-tight uppercase font-sans">
          ${product.name}
        </h2>

        <div class="flex items-baseline gap-4">
          <span class="text-2xl font-extrabold font-mono text-black">$${product.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
        </div>

        <p class="text-xs text-gray-500 leading-relaxed font-semibold">${product.description}</p>

        <!-- SIZES (Screenshot 3 sizing layout) -->
        <div class="space-y-3 pt-2">
          <div class="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-black">
            <span>Select Size</span>
            <button onclick="alert('Displaying standard international size mapping charts...')" class="text-gray-400 underline lowercase hover:text-black transition-colors focus:outline-none">Size Guide</button>
          </div>
          <div class="flex gap-2">
            ${["XS", "S", "M", "L"].map(sz => {
              const isActive = sz === state.activeDetailSize;
              return `
                <button onclick="selectSizeAction('${sz}')" id="size-chip-${sz}" class="w-10 h-10 text-xs font-extrabold border flex items-center justify-center transition-all ${isActive ? 'bg-black border-black text-white active-size' : 'bg-white border-gray-200 text-black hover:border-black'}">${sz}</button>
              `;
            }).join("")}
          </div>
        </div>

        <!-- ACCORDIONS (Composition & Care, Shipping & Returns) -->
        <div class="space-y-2 pt-4 border-t border-gray-100">
          <!-- Accordion 1: Composition & Care -->
          <div class="bg-white border border-gray-150/45 rounded-xl overflow-hidden shadow-sm">
            <button onclick="toggleDetailAccordion(1)" class="w-full px-5 py-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors focus:outline-none">
              <span class="text-xs font-bold text-black uppercase tracking-wider">Composition & Care</span>
              <i data-lucide="chevron-down" id="det-chevron-1" class="w-4 h-4 text-black transition-transform duration-300"></i>
            </button>
            <div id="det-answer-1" class="accordion-content px-5 text-xs text-gray-500 font-semibold leading-relaxed border-t border-gray-50">
              <div class="py-4 space-y-2">
                <p>Outer Shell: 100% Pure long-fiber virgin wool</p>
                <p>Inner Lining: 100% Breathable silk jacquard</p>
                <p>Care: Professional dry clean only. Cool iron under protective cloth. Do not bleach or tumble dry.</p>
              </div>
            </div>
          </div>

          <!-- Accordion 2: Shipping & Returns -->
          <div class="bg-white border border-gray-150/45 rounded-xl overflow-hidden shadow-sm">
            <button onclick="toggleDetailAccordion(2)" class="w-full px-5 py-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors focus:outline-none">
              <span class="text-xs font-bold text-black uppercase tracking-wider">Shipping & Returns</span>
              <i data-lucide="chevron-down" id="det-chevron-2" class="w-4 h-4 text-black transition-transform duration-300"></i>
            </button>
            <div id="det-answer-2" class="accordion-content px-5 text-xs text-gray-500 font-semibold leading-relaxed border-t border-gray-50">
              <div class="py-4 space-y-2">
                <p>Standard Shipping: Complimentary international express dispatch (2-4 business days).</p>
                <p>Returns: Self-service portal return label support. Free 30-day return window in unused original packaging.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- DESKTOP CTAS (Hidden on mobile via flex/hidden overrides, responsive bottom bar used instead) -->
        <div class="hidden md:flex gap-4 pt-4">
          <button onclick="addDetailToBagAction()" class="flex-grow py-4 bg-black hover:bg-gray-800 text-white text-xs font-black uppercase tracking-widest transition-all">Add to Bag</button>
          <button onclick="toggleWishlistAction('${product.id}')" class="px-5 py-4 border border-gray-200 hover:border-black text-black hover:bg-gray-50 transition-all">
            <i data-lucide="heart" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- D. COMPLETE THE LOOK SECTION (Screenshot 3 shelf) -->
    ${turtleneck && trousers ? `
      <div class="border-t border-gray-100 pt-12 pb-8">
        <h3 class="text-base font-bold text-black uppercase tracking-wider mb-6">Complete the Look</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <!-- Item 1: Silk Turtleneck -->
          <div class="bg-white p-4 border border-gray-100 rounded-2xl flex flex-col justify-between select-none shadow-sm hover:shadow-md transition-all">
            <div class="aspect-[3/4] rounded-lg overflow-hidden bg-gray-50 border border-gray-100 cursor-pointer" onclick="selectProductAction('silk-turtleneck')">
              <img src="${turtleneck.image}" alt="Silk Turtleneck" class="w-full h-full object-cover" />
            </div>
            <div class="pt-3 space-y-2">
              <h4 class="text-xs font-bold text-black truncate">${turtleneck.name}</h4>
              <div class="flex justify-between items-center pt-1">
                <span class="text-xs font-extrabold text-black font-mono">$${turtleneck.price}</span>
                <button onclick="addToCartAction('silk-turtleneck')" class="text-[9px] font-black uppercase text-black hover:opacity-60 underline focus:outline-none">ADD</button>
              </div>
            </div>
          </div>

          <!-- Item 2: Pleated Trousers -->
          <div class="bg-white p-4 border border-gray-100 rounded-2xl flex flex-col justify-between select-none shadow-sm hover:shadow-md transition-all">
            <div class="aspect-[3/4] rounded-lg overflow-hidden bg-gray-50 border border-gray-100 cursor-pointer" onclick="selectProductAction('pleated-trousers')">
              <img src="${trousers.image}" alt="Pleated Trousers" class="w-full h-full object-cover" />
            </div>
            <div class="pt-3 space-y-2">
              <h4 class="text-xs font-bold text-black truncate">${trousers.name}</h4>
              <div class="flex justify-between items-center pt-1">
                <span class="text-xs font-extrabold text-black font-mono">$${trousers.price}</span>
                <button onclick="addToCartAction('pleated-trousers')" class="text-[9px] font-black uppercase text-black hover:opacity-60 underline focus:outline-none">ADD</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    ` : ""}

    <!-- E. RESPONSIVE MOBILE STICKY BOTTOM ACTION BAR (Screenshot 3 overlay) -->
    <div class="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex gap-4 md:hidden z-[60] sticky-buy-bar shadow-[0_-4px_15px_rgba(0,0,0,0.03)]">
      <button onclick="addDetailToBagAction()" class="flex-grow py-3.5 bg-black hover:bg-gray-800 text-white text-[11px] font-black uppercase tracking-widest transition-colors focus:outline-none">Add to Bag</button>
      <button onclick="toggleWishlistAction('${product.id}')" class="p-3.5 border border-gray-250 bg-white text-black hover:bg-gray-50 focus:outline-none flex items-center justify-center rounded">
        <i data-lucide="heart" class="w-4 h-4 text-black"></i>
      </button>
    </div>
  `;

  // Apply active border highlights
  const defaultSizeBtn = document.getElementById(`size-chip-${selectedSize}`);
  if (defaultSizeBtn) {
    defaultSizeBtn.className = "w-10 h-10 text-xs font-extrabold border border-black bg-black text-white flex items-center justify-center";
  }

  lucide.createIcons();
}

// 5.6 RENDER SHOPPING CART VIEW
function renderCart() {
  const container = document.getElementById("cart-view");
  if (!container) return;

  const subtotal = state.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.20; // 20% VAT
  const total = subtotal + tax;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="max-w-2xl mx-auto text-center space-y-8 py-16 select-none">
        <div class="w-20 h-20 rounded-full border border-gray-150 bg-[#faf8f9] text-gray-400 flex items-center justify-center mx-auto shadow-sm">
          <i data-lucide="shopping-bag" class="w-8 h-8 text-black/60"></i>
        </div>
        <div class="space-y-3">
          <h2 class="text-3xl font-extrabold text-black tracking-tight leading-none uppercase">Your Shopping Bag is Empty</h2>
          <p class="text-xs text-gray-500 font-semibold max-w-md mx-auto leading-relaxed">
            Discover our latest collections and find something extraordinary. Elevate your lifestyle with our curated pieces of artisanal craftsmanship.
          </p>
        </div>
        <div class="flex items-center justify-center gap-4">
          <button onclick="navigate('shop')" class="px-8 py-3.5 bg-black hover:bg-gray-800 text-white text-[10px] font-black uppercase tracking-widest transition-colors focus:outline-none">
            Explore Collection
          </button>
        </div>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  container.innerHTML = `
    <!-- Top Back Navigation Header -->
    <div class="flex items-center justify-between border-b border-gray-150 pb-6 mb-8 select-none">
      <div>
        <h2 class="text-2xl md:text-3xl font-extrabold text-black tracking-tight uppercase">Shopping Bag</h2>
        <p class="text-xs text-gray-500 font-semibold mt-1">${state.cart.length} unique items saved in your bag</p>
      </div>
      <button onclick="navigate('shop')" class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black hover:opacity-60 transition-opacity focus:outline-none">
        <i data-lucide="chevron-left" class="w-4 h-4"></i>
        <span>Continue Shopping</span>
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Cart items list on Left -->
      <div class="lg:col-span-7 space-y-4">
        ${state.cart.map((item, idx) => `
          <div class="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm flex gap-6 relative select-none">
            <button onclick="removeFromCartAction('${item.product.id}', '${item.selectedSize}')" class="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors focus:outline-none" title="Remove">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
            <div class="w-24 h-24 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0 cursor-pointer" onclick="selectProductAction('${item.product.id}')">
              <img src="${item.product.image}" alt="Img" class="w-full h-full object-cover scale-103" />
            </div>
            <div class="flex-grow flex flex-col justify-between min-w-0 pr-4">
              <div class="space-y-1">
                <h3 onclick="selectProductAction('${item.product.id}')" class="text-sm font-bold text-black hover:text-gray-600 cursor-pointer truncate max-w-[80%]">${item.product.name}</h3>
                <p class="text-[9px] text-gray-400 font-black uppercase tracking-wider">
                  Size: ${item.selectedSize} / Color: ${item.product.color || 'Onyx'}
                </p>
              </div>
              <div class="flex items-center w-24 border border-gray-200 bg-white mt-4 select-none">
                <button onclick="updateQtyAction('${item.product.id}', '${item.selectedSize}', -1)" class="w-8 h-8 text-xs font-bold flex items-center justify-center hover:bg-gray-50">-</button>
                <span class="flex-grow text-center text-xs font-bold text-black font-mono">${item.quantity}</span>
                <button onclick="updateQtyAction('${item.product.id}', '${item.selectedSize}', 1)" class="w-8 h-8 text-xs font-bold flex items-center justify-center hover:bg-gray-50">+</button>
              </div>
            </div>
            <div class="flex items-end justify-end flex-shrink-0">
              <span class="text-sm font-extrabold text-black font-mono">$${(item.product.price * item.quantity).toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        `).join("")}
      </div>

      <!-- Summary Panel on Right -->
      <div class="lg:col-span-5 space-y-6">
        <div class="bg-white p-8 border border-gray-100 rounded-2xl shadow-sm space-y-6 select-none">
          <h3 class="text-xs font-black uppercase tracking-widest text-[#747878] border-b border-gray-100 pb-4">Order Summary</h3>
          
          <div class="space-y-4 text-xs text-gray-500 font-bold border-b border-gray-100 pb-6">
            <div class="flex justify-between items-center">
              <span>Subtotal</span>
              <span class="text-black font-mono">$${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            </div>
            <div class="flex justify-between items-center">
              <span>Shipping</span>
              <span class="text-[#d0ac40] uppercase font-black tracking-widest text-[10px]">Free</span>
            </div>
            <div class="flex justify-between items-center">
              <span>Estimated Tax (VAT 20%)</span>
              <span class="text-black font-mono">$${tax.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            </div>
            <div class="flex justify-between items-baseline pt-4 border-t border-gray-100 text-black text-sm">
              <span class="uppercase tracking-wider">Total</span>
              <span class="text-2xl font-black font-mono">$${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            </div>
          </div>

          <!-- Promo Code Accordion Block inside Summary panel -->
          <div class="border border-gray-150/40 rounded-xl overflow-hidden shadow-sm">
            <button onclick="togglePromoAccordion()" class="w-full px-5 py-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors focus:outline-none">
              <span class="text-[10px] font-black uppercase tracking-widest text-black">Promo Code / Gift Card</span>
              <i data-lucide="chevron-down" id="promo-chevron" class="w-4 h-4 text-black transition-transform duration-300"></i>
            </button>
            <div id="promo-answer" class="accordion-content px-5 text-xs text-gray-500 font-semibold leading-relaxed border-t border-gray-50">
              <div class="py-4 flex gap-2">
                <input type="text" id="promo-input" placeholder="e.g. LUXE20" class="bg-[#f7f5f4] border-none text-xs p-3 font-semibold focus:outline-none flex-grow uppercase" />
                <button onclick="alert('Promo code applied successfully! 20% discount will show at checkout.')" class="bg-black hover:bg-gray-800 text-white text-[9px] font-black uppercase px-4 transition-colors focus:outline-none">Apply</button>
              </div>
            </div>
          </div>

          <button onclick="checkoutAction()" class="w-full py-4 bg-black hover:bg-gray-800 text-[11px] uppercase tracking-widest font-black text-white flex items-center justify-center gap-1.5 focus:outline-none shadow-sm transition-all duration-300">
            <span>Proceed to Checkout 🔒</span>
          </button>
        </div>
      </div>
    </div>
  `;

  lucide.createIcons();
}

// 5.7 RENDER WISHLIST VIEW
function renderWishlist() {
  const container = document.getElementById("wishlist-view");
  if (!container) return;

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="max-w-2xl mx-auto text-center space-y-8 py-16 select-none">
        <div class="w-20 h-20 rounded-full border border-gray-150 bg-[#faf8f9] text-gray-400 flex items-center justify-center mx-auto shadow-sm">
          <i data-lucide="heart" class="w-8 h-8 text-black/60"></i>
        </div>
        <div class="space-y-3">
          <h2 class="text-3xl font-extrabold text-black tracking-tight leading-none">Your Wishlist is Empty</h2>
          <p class="text-xs text-gray-500 font-medium max-w-md mx-auto leading-relaxed">
            Save your favorite pieces to keep track of what you love.
          </p>
        </div>
        <button onclick="navigate('shop')" class="px-12 py-4 bg-black hover:bg-gray-800 text-white text-[10px] font-black uppercase tracking-widest transition-colors focus:outline-none w-full max-w-xs block mx-auto">
          Explore Collections
        </button>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  container.innerHTML = `
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-gray-150 pb-6 mb-8 gap-4">
      <div>
        <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-black">My Wishlist</h2>
        <p class="text-xs text-gray-500 font-semibold mt-1">You have ${state.wishlist.length} items saved to your list.</p>
      </div>
      <button onclick="moveAllWishlistAction()" class="px-6 py-3.5 bg-black hover:bg-gray-800 text-white text-xs font-black uppercase tracking-widest focus:outline-none transition-colors">
        Move All to Cart
      </button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pb-16">
      ${state.wishlist.map(item => `
        <div class="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between h-full select-none">
          <div class="relative aspect-[3/4] overflow-hidden bg-gray-50 border-b border-gray-50">
            <img src="${item.image}" alt="Img" class="w-full h-full object-cover" />
            <button onclick="removeFromWishlistAction('${item.id}')" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white border border-red-100 flex items-center justify-center text-red-500 hover:bg-red-50 transition-colors shadow-sm focus:outline-none" title="Remove">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
          <div class="p-5 space-y-4 flex-grow flex flex-col justify-between">
            <div class="flex justify-between items-baseline gap-2">
              <div>
                <span class="text-[9px] uppercase font-bold text-gray-400 tracking-wider">${item.brand}</span>
                <h4 onclick="selectProductAction('${item.id}')" class="text-xs font-bold text-black hover:text-gray-600 transition-colors cursor-pointer truncate max-w-[150px]">${item.name}</h4>
              </div>
              <span class="text-xs font-extrabold text-black font-mono">$${item.price.toFixed(2)}</span>
            </div>
            <button onclick="addWishlistItemToCartAction('${item.id}')" class="w-full py-3 bg-[#d0ac40] hover:bg-[#bfa038] text-white text-[10px] uppercase tracking-wider font-extrabold flex items-center justify-center gap-1.5 focus:outline-none">
              <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      `).join("")}
    </div>
  `;

  lucide.createIcons();
}

// 5.8 RENDER RETURNS PORTAL LANDING VIEW (MOCKUP 1 ALIGNED)
function renderReturnsView() {
  const container = document.getElementById("returns-view");
  if (!container) return;

  container.innerHTML = `
    <!-- A. HERO HELP HEADER & SEARCH -->
    <div class="text-center max-w-2xl mx-auto py-12 select-none space-y-6">
      <span class="text-[9px] font-extrabold uppercase tracking-[0.25em] text-[#d0ac40] block">LUXESTORE ASSISTANCE</span>
      <h1 class="text-3xl md:text-5xl font-extrabold text-black tracking-tight leading-none uppercase font-sans">
        How can we help you today?
      </h1>
      <p class="text-xs md:text-sm text-gray-500 font-semibold max-w-lg mx-auto leading-relaxed">
        At LuxeStore, your experience is our priority. Search our knowledge base or explore self-service tools below.
      </p>

      <!-- Search Input Container -->
      <div class="max-w-xl mx-auto pt-4 relative">
        <div class="relative flex items-center bg-white border border-gray-150 rounded-full px-5 py-4 shadow-sm focus-within:border-black transition-all">
          <i data-lucide="search" class="w-4 h-4 text-gray-400 mr-3.5 flex-shrink-0"></i>
          <input type="text" id="support-search-input" placeholder="Search for orders, returns, or technical help..." 
            class="w-full bg-transparent border-none text-xs text-black font-semibold placeholder:text-gray-400 focus:outline-none uppercase tracking-wide" />
        </div>
      </div>
    </div>

    <!-- B. SELF SERVICE OPTIONS GRID -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
      
      <!-- Option 1: Track Order -->
      <button onclick="alert('Concierge tracking systems: Enter order details inside live chat or search your email receipts for instant updates.')" 
        class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 text-left hover:shadow-md hover:border-black transition-all group focus:outline-none">
        <div class="w-12 h-12 rounded-full bg-gray-50 text-black flex items-center justify-center flex-shrink-0 shadow-sm transition-all group-hover:bg-black group-hover:text-white">
          <i data-lucide="truck" class="w-5 h-5"></i>
        </div>
        <div class="min-w-0 flex-grow">
          <h4 class="text-xs font-black uppercase tracking-wider text-black">Track Order</h4>
          <p class="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Real-time shipping updates</p>
        </div>
      </button>

      <!-- Option 2: Start a Return -->
      <button onclick="toggleSupportReturnsFormAction()" 
        class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 text-left hover:shadow-md hover:border-black transition-all group focus:outline-none">
        <div class="w-12 h-12 rounded-full bg-gray-50 text-black flex items-center justify-center flex-shrink-0 shadow-sm transition-all group-hover:bg-black group-hover:text-white">
          <i data-lucide="package" class="w-5 h-5"></i>
        </div>
        <div class="min-w-0 flex-grow">
          <h4 class="text-xs font-black uppercase tracking-wider text-black">Start a Return</h4>
          <p class="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Easy 30-day return process</p>
        </div>
      </button>

      <!-- Option 3: Manage Profile -->
      <button onclick="alert('LuxeStore profile settings: Click profile button in header to customize personal details, billing preferences, and addresses.')" 
        class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 text-left hover:shadow-md hover:border-black transition-all group focus:outline-none">
        <div class="w-12 h-12 rounded-full bg-gray-50 text-black flex items-center justify-center flex-shrink-0 shadow-sm transition-all group-hover:bg-black group-hover:text-white">
          <i data-lucide="user" class="w-5 h-5"></i>
        </div>
        <div class="min-w-0 flex-grow">
          <h4 class="text-xs font-black uppercase tracking-wider text-black">Manage Profile</h4>
          <p class="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Update info and preferences</p>
        </div>
      </button>

    </div>

    <!-- Collapsible Returns Lookup Form container inline -->
    <div id="support-returns-form-container" class="max-w-md mx-auto mb-16 bg-white p-8 rounded-2xl border border-gray-150/80 shadow-lg hidden transition-all duration-300">
      <div class="flex justify-between items-center pb-4 border-b border-gray-100 mb-6 select-none">
        <span class="text-xs font-black uppercase tracking-widest text-[#747878]">Start Your Return</span>
        <button onclick="toggleSupportReturnsFormAction()" class="text-gray-400 hover:text-black transition-colors focus:outline-none" title="Close">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>
      <div class="space-y-4">
        <div class="space-y-1.5">
          <label class="text-[9px] font-black uppercase text-[#747878] tracking-widest">Order Number</label>
          <input type="text" id="rtn-order-num" placeholder="e.g. LS-994821" 
            class="w-full bg-[#f7f5f4] border-none text-xs p-3 font-semibold focus:outline-none focus:ring-1 focus:ring-black" />
        </div>
        <div class="space-y-1.5">
          <label class="text-[9px] font-black uppercase text-[#747878] tracking-widest">Email Address</label>
          <input type="email" id="rtn-email" placeholder="email@example.com" 
            class="w-full bg-[#f7f5f4] border-none text-xs p-3 font-semibold focus:outline-none focus:ring-1 focus:ring-black" />
        </div>
        <button id="btn-submit-return" onclick="submitReturnAction()" 
          class="w-full py-4 bg-black hover:bg-gray-800 text-[11px] uppercase tracking-widest font-black text-white text-center transition-colors focus:outline-none mt-2 shadow-sm rounded-none">
          Start Your Return
        </button>
      </div>
    </div>

    <!-- C. BROWSE BY CATEGORY -->
    <div class="max-w-5xl mx-auto mb-16">
      <h2 class="text-base md:text-lg font-bold tracking-tight text-black uppercase mb-6 select-none relative inline-block pb-1.5">
        Browse by Category
        <span class="absolute bottom-0 left-0 w-8 h-[2px] bg-black"></span>
      </h2>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        
        <!-- Category 1 -->
        <button onclick="alert('Shipping & Delivery: Standard global shipping is complimentary. DHL Express options visible at checkout.')" 
          class="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm text-left hover:shadow-md hover:border-black transition-all focus:outline-none space-y-4 group">
          <div class="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-black shadow-sm transition-all group-hover:bg-black group-hover:text-white">
            <i data-lucide="package" class="w-4.5 h-4.5"></i>
          </div>
          <div class="space-y-1">
            <h3 class="text-xs font-black uppercase tracking-wider text-black">Shipping & Delivery</h3>
            <p class="text-[9px] text-gray-400 font-bold uppercase tracking-wider leading-relaxed">Tracking, rates, and partners</p>
          </div>
        </button>

        <!-- Category 2 -->
        <button onclick="toggleSupportReturnsFormAction()" 
          class="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm text-left hover:shadow-md hover:border-black transition-all focus:outline-none space-y-4 group">
          <div class="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-black shadow-sm transition-all group-hover:bg-black group-hover:text-white">
            <i data-lucide="history" class="w-4.5 h-4.5"></i>
          </div>
          <div class="space-y-1">
            <h3 class="text-xs font-black uppercase tracking-wider text-black">Returns & Refunds</h3>
            <p class="text-[9px] text-gray-400 font-bold uppercase tracking-wider leading-relaxed">Policies and processing times</p>
          </div>
        </button>

        <!-- Category 3 -->
        <button onclick="alert('Payment & Security: Fully encrypted PCI-compliant ledger settlement supports card checkout, Apple Pay, and PayPal.')" 
          class="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm text-left hover:shadow-md hover:border-black transition-all focus:outline-none space-y-4 group">
          <div class="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-black shadow-sm transition-all group-hover:bg-black group-hover:text-white">
            <i data-lucide="shield-check" class="w-4.5 h-4.5"></i>
          </div>
          <div class="space-y-1">
            <h3 class="text-xs font-black uppercase tracking-wider text-black">Payment & Security</h3>
            <p class="text-[9px] text-gray-400 font-bold uppercase tracking-wider leading-relaxed">Secure transactions and data</p>
          </div>
        </button>

        <!-- Category 4 -->
        <button onclick="alert('Product Care: Cashmere, silk, Giza cotton, and virgin wool garments have custom laundry guidelines in detail view panels.')" 
          class="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm text-left hover:shadow-md hover:border-black transition-all focus:outline-none space-y-4 group">
          <div class="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-black shadow-sm transition-all group-hover:bg-black group-hover:text-white">
            <i data-lucide="scroll" class="w-4.5 h-4.5"></i>
          </div>
          <div class="space-y-1">
            <h3 class="text-xs font-black uppercase tracking-wider text-black">Product Care</h3>
            <p class="text-[9px] text-gray-400 font-bold uppercase tracking-wider leading-relaxed">Sizing guides and materials</p>
          </div>
        </button>

      </div>
    </div>

    <!-- D. POPULAR ARTICLES & CONCIERGE BANNER -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto mb-20 items-stretch">
      
      <!-- Left List Column -->
      <div class="lg:col-span-7 bg-white p-8 border border-gray-100 rounded-2xl shadow-sm flex flex-col justify-between">
        <div class="space-y-6">
          <h2 class="text-base md:text-lg font-bold tracking-tight text-black uppercase border-b border-gray-50 pb-4 select-none">
            Popular Articles
          </h2>
          
          <div class="flex flex-col">
            <!-- Article 1 -->
            <button onclick="alert('Where is my order? Concierge delivery standard shipping takes 2-4 business days. Real-time updates generated on dispatch.')" 
              class="flex justify-between items-center py-4 border-b border-gray-50 hover:bg-gray-50/50 px-2 text-left focus:outline-none group">
              <span class="text-xs font-bold text-gray-500 group-hover:text-black transition-colors">Where is my order?</span>
              <i data-lucide="chevron-right" class="w-4 h-4 text-gray-400 group-hover:text-black transition-all transform group-hover:translate-x-1"></i>
            </button>

            <!-- Article 2 -->
            <button onclick="toggleSupportReturnsFormAction()" 
              class="flex justify-between items-center py-4 border-b border-gray-50 hover:bg-gray-50/50 px-2 text-left focus:outline-none group">
              <span class="text-xs font-bold text-gray-500 group-hover:text-black transition-colors">How do I return an item?</span>
              <i data-lucide="chevron-right" class="w-4 h-4 text-gray-400 group-hover:text-black transition-all transform group-hover:translate-x-1"></i>
            </button>

            <!-- Article 3 -->
            <button onclick="alert('International Shipping Rates: Luxury standard shipping is free globally. Custom declarations processed by UPS/DHL.')" 
              class="flex justify-between items-center py-4 border-b border-gray-50 hover:bg-gray-50/50 px-2 text-left focus:outline-none group">
              <span class="text-xs font-bold text-gray-500 group-hover:text-black transition-colors">International Shipping Rates</span>
              <i data-lucide="chevron-right" class="w-4 h-4 text-gray-400 group-hover:text-black transition-all transform group-hover:translate-x-1"></i>
            </button>

            <!-- Article 4 -->
            <button onclick="alert('Amending Order Details: You can change or cancel your order within 60 minutes of checkout by contacting customer support.')" 
              class="flex justify-between items-center py-4 hover:bg-gray-50/50 px-2 text-left focus:outline-none group">
              <span class="text-xs font-bold text-gray-500 group-hover:text-black transition-colors">Amending your order details</span>
              <i data-lucide="chevron-right" class="w-4 h-4 text-gray-400 group-hover:text-black transition-all transform group-hover:translate-x-1"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Right Image Callout Banner -->
      <div class="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[320px] flex flex-col justify-end p-8 bg-black text-white shadow-sm">
        <div class="absolute inset-0 z-0">
          <div class="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent z-10"></div>
          <img class="w-full h-full object-cover opacity-85 scale-103" alt="Concierge service agent" 
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80" />
        </div>
        
        <div class="relative z-20 bg-white text-black p-5 rounded-xl shadow-lg border border-gray-100 max-w-xs space-y-2 select-none">
          <span class="text-[9px] uppercase font-black tracking-widest text-[#d0ac40] block">24/7 Excellence</span>
          <p class="text-[10px] text-gray-500 font-semibold leading-relaxed">
            Our global team of concierge agents is ready to assist you with any inquiry, day or night.
          </p>
        </div>
      </div>

    </div>

    <!-- E. STILL NEED HELP DIRECT CHANNELS -->
    <div class="max-w-5xl mx-auto text-center space-y-10 border-t border-gray-100 pt-16 select-none">
      <div class="space-y-2">
        <h2 class="text-2xl md:text-3xl font-extrabold text-black tracking-tight uppercase">Still need help?</h2>
        <p class="text-xs text-gray-500 font-semibold">Our experts are just a click away.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        
        <!-- Live Chat -->
        <div class="bg-white p-8 border border-gray-100 rounded-2xl shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md hover:border-black transition-all">
          <div class="space-y-4">
            <div class="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mx-auto text-black shadow-sm">
              <i data-lucide="message-square" class="w-5 h-5"></i>
            </div>
            <div class="space-y-1">
              <h3 class="text-sm font-extrabold text-black uppercase tracking-wider">Live Chat</h3>
              <p class="text-xs text-gray-500 font-semibold">Typical wait time: <span class="font-bold text-black font-mono">2 mins</span></p>
              <span class="text-[9px] uppercase font-black tracking-widest text-emerald-500 block pt-1.5 font-bold"><span class="inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5 animate-pulse"></span>Active Now • 8am - 10pm EST</span>
            </div>
          </div>
          <button onclick="alert('Connecting you to an expert concierge representative... Please stand by.')" 
            class="w-full py-3.5 bg-black hover:bg-gray-800 text-white text-[10px] uppercase tracking-widest font-black transition-colors focus:outline-none rounded-none shadow-sm">
            Start Chat
          </button>
        </div>

        <!-- Email Support -->
        <div class="bg-white p-8 border border-gray-100 rounded-2xl shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md hover:border-black transition-all">
          <div class="space-y-4">
            <div class="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mx-auto text-black shadow-sm">
              <i data-lucide="mail" class="w-5 h-5"></i>
            </div>
            <div class="space-y-1">
              <h3 class="text-sm font-extrabold text-black uppercase tracking-wider">Email Support</h3>
              <p class="text-xs text-gray-500 font-semibold">Typical response: <span class="font-bold text-black font-mono">24 hours</span></p>
              <span class="text-[9px] uppercase font-black tracking-widest text-gray-400 block pt-1.5 font-bold">Available 24/7</span>
            </div>
          </div>
          <button onclick="alert('Opening secure ticket channel... Send us details at concierge@luxestore.com.')" 
            class="w-full py-3.5 border border-gray-250 bg-white hover:bg-gray-50 text-black text-[10px] uppercase tracking-widest font-black transition-all focus:outline-none rounded-none">
            Send Message
          </button>
        </div>

        <!-- Priority Line -->
        <div class="bg-white p-8 border border-gray-150 rounded-2xl shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md hover:border-black transition-all">
          <div class="space-y-4">
            <div class="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mx-auto text-black shadow-sm">
              <i data-lucide="phone" class="w-5 h-5"></i>
            </div>
            <div class="space-y-1">
              <h3 class="text-sm font-extrabold text-black uppercase tracking-wider">Priority Line</h3>
              <p class="text-xs text-gray-500 font-semibold">Priority for Luxe+ Members</p>
              <span class="text-[9px] uppercase font-black tracking-widest text-gray-400 block pt-1.5 font-bold">Mon-Fri • 9am - 6pm EST</span>
            </div>
          </div>
          <button onclick="alert('Calling priority helpline: dialing 1-800-LUXE-HELP...')" 
            class="w-full py-3.5 border border-gray-250 bg-white hover:bg-gray-50 text-black text-[10px] uppercase tracking-widest font-black transition-all focus:outline-none rounded-none">
            Call Support
          </button>
        </div>

      </div>
    </div>
  `;

  lucide.createIcons();
}

// 5.9 RENDER RETURN CONFIRMATION SUCCESS VIEW (NEW RETURN INITIATED MOCKUP ALIGNED)
function renderReturnsStatusView() {
  const container = document.getElementById("returns-status-view");
  if (!container) return;

  container.innerHTML = `
    <!-- SUCCESS ICON & TITLE -->
    <div class="max-w-3xl mx-auto text-center space-y-6 pb-12 select-none">
      <div class="w-14 h-14 rounded-full bg-[#f1edec] text-black flex items-center justify-center mx-auto shadow-sm">
        <!-- package return icon -->
        <i data-lucide="package-open" class="w-6 h-6"></i>
      </div>
      
      <div class="space-y-2">
        <h2 class="text-3xl md:text-4xl font-extrabold text-black tracking-tight leading-none uppercase">Return Initiated: Order #LX-29384</h2>
        <p class="text-xs text-gray-500 font-semibold leading-relaxed max-w-md mx-auto">
          We've received your request. Please follow the instructions below to complete your return with LuxeStore.
        </p>
      </div>
    </div>

    <!-- Returned Items & Estimated Refund Cards -->
    <div class="grid grid-cols-1 md:grid-cols-12 gap-8 max-w-5xl mx-auto mb-10 items-stretch">
      
      <!-- Left Card: Returned Items -->
      <div class="md:col-span-7 bg-white p-6 md:p-8 border border-gray-150/45 rounded-2xl shadow-sm space-y-6">
        <h3 class="text-xs font-black uppercase tracking-widest text-[#747878] border-b border-gray-100 pb-3">Returned Items</h3>
        
        <div class="space-y-5">
          <!-- Item 1 -->
          <div class="flex gap-4 items-center">
            <div class="w-14 h-18 bg-gray-50 rounded border border-gray-100 overflow-hidden flex-shrink-0">
              <img src="assets/midnight_blazer.png" alt="Modernist Wool Trench" class="w-full h-full object-cover" />
            </div>
            <div class="min-w-0 flex-grow pr-2">
              <h4 class="text-xs font-bold text-black truncate leading-snug">Modernist Wool Trench</h4>
              <p class="text-[9px] text-gray-400 font-bold uppercase mt-0.5">Size: 42 | Color: Slate</p>
              <span class="text-xs font-extrabold text-black font-mono mt-1 block">$895.00</span>
            </div>
          </div>

          <!-- Item 2 -->
          <div class="flex gap-4 items-center border-t border-gray-50 pt-4">
            <div class="w-14 h-18 bg-gray-50 rounded border border-gray-100 overflow-hidden flex-shrink-0">
              <img src="assets/midnight_satchel.png" alt="Classic Bifold Wallet" class="w-full h-full object-cover" />
            </div>
            <div class="min-w-0 flex-grow pr-2">
              <h4 class="text-xs font-bold text-black truncate leading-snug">Classic Bifold Wallet</h4>
              <p class="text-[9px] text-gray-400 font-bold uppercase mt-0.5">Material: Pebble Leather</p>
              <span class="text-xs font-extrabold text-black font-mono mt-1 block">$125.00</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Card: Estimated Refund -->
      <div class="md:col-span-5 bg-white p-6 md:p-8 border border-gray-150/45 rounded-2xl shadow-sm flex flex-col justify-between">
        <div>
          <h3 class="text-xs font-black uppercase tracking-widest text-[#747878] border-b border-gray-100 pb-3">Estimated Refund</h3>
          
          <div class="space-y-4 text-xs text-gray-500 font-bold pt-2">
            <div class="flex justify-between items-center">
              <span>Subtotal</span>
              <span class="text-black font-mono">$1,020.00</span>
            </div>
            <div class="flex justify-between items-center">
              <span>Shipping</span>
              <span class="text-[#d0ac40] uppercase tracking-wider font-extrabold">Complementary</span>
            </div>
            <div class="flex justify-between items-center">
              <span>Tax</span>
              <span class="text-black font-mono">$84.15</span>
            </div>
          </div>
        </div>

        <div class="flex justify-between items-baseline pt-6 border-t border-gray-100/80 mt-6 select-none">
          <span class="text-[10px] font-black uppercase tracking-widest text-gray-400">Total</span>
          <span class="text-2xl font-black text-[#d0ac40] font-mono">$1,104.15</span>
        </div>
      </div>

    </div>

    <!-- Next Steps Center Block -->
    <div class="bg-[#f7f5f4] p-8 border border-gray-150/45 rounded-2xl shadow-sm max-w-5xl mx-auto mb-10 text-center space-y-8 select-none">
      <h3 class="text-sm font-black uppercase tracking-wider text-black">Next Steps</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <!-- Step 1 -->
        <div class="space-y-3">
          <div class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">1</div>
          <h4 class="text-xs font-black uppercase tracking-widest text-black">Pack</h4>
          <p class="text-xs text-gray-500 font-semibold leading-relaxed">
            Place the items in their original packaging, including all tags and dust bags.
          </p>
        </div>

        <!-- Step 2 -->
        <div class="space-y-3">
          <div class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">2</div>
          <h4 class="text-xs font-black uppercase tracking-widest text-black">Label</h4>
          <p class="text-xs text-gray-500 font-semibold leading-relaxed">
            Print the shipping label below and securely attach it to the outside of your package.
          </p>
        </div>

        <!-- Step 3 -->
        <div class="space-y-3">
          <div class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">3</div>
          <h4 class="text-xs font-black uppercase tracking-widest text-black">Drop-off</h4>
          <p class="text-xs text-gray-500 font-semibold leading-relaxed">
            Deliver your package to any authorized carrier location. Keep your receipt for tracking.
          </p>
        </div>
      </div>

      <!-- Centered Solid Black Print Button -->
      <button onclick="alert('Initiating download for prepaid shipping label #RTN-992834 (PDF)...')" class="px-10 py-4 bg-black hover:bg-gray-800 text-white text-xs font-black uppercase tracking-widest flex items-center gap-2 rounded mx-auto shadow-sm focus:outline-none transition-colors">
        <i data-lucide="printer" class="w-4 h-4"></i>
        <span>Print Shipping Label</span>
      </button>
    </div>

    <!-- Need Assistance Footer Box -->
    <div class="bg-white p-8 border border-gray-150/45 rounded-2xl shadow-sm max-w-5xl mx-auto text-center space-y-4 select-none">
      <h3 class="text-sm font-black uppercase tracking-wider text-black">Need Assistance?</h3>
      <p class="text-xs text-gray-500 font-semibold">
        Our concierges are available 24/7 to help with your return process.
      </p>
      
      <div class="flex flex-wrap items-center justify-center gap-8 pt-2 text-xs font-black text-black">
        <button onclick="alert('Connecting to live concierge chat support...')" class="flex items-center gap-2 hover:opacity-60 transition-opacity focus:outline-none">
          <i data-lucide="message-square" class="w-4 h-4 text-black"></i>
          <span>Live Chat</span>
        </button>
        <button onclick="alert('Sending inquiry to concierge@luxestore.com...')" class="flex items-center gap-2 hover:opacity-60 transition-opacity focus:outline-none">
          <i data-lucide="mail" class="w-4 h-4 text-black"></i>
          <span>Support Email</span>
        </button>
        <button onclick="alert('Dialing concierge support hotline (1-800-LUXE-HELP)...')" class="flex items-center gap-2 hover:opacity-60 transition-opacity focus:outline-none">
          <i data-lucide="phone" class="w-4 h-4 text-black"></i>
          <span>1-800-LUXE-HELP</span>
        </button>
      </div>
    </div>
  `;

  lucide.createIcons();
}

// FAQ Accordion dynamic toggle
window.toggleFaqAccordion = function(idx) {
  const answer = document.getElementById(`faq-answer-${idx}`);
  const chevron = document.getElementById(`faq-chevron-${idx}`);
  
  if (answer && chevron) {
    const isHidden = answer.classList.contains("hidden");
    if (isHidden) {
      answer.classList.remove("hidden");
      chevron.style.transform = "rotate(180deg)";
    } else {
      answer.classList.add("hidden");
      chevron.style.transform = "rotate(0deg)";
    }
  }
};

// Returns request initiation submit action
window.submitReturnAction = function() {
  const orderNum = document.getElementById("rtn-order-num").value.trim();
  const email = document.getElementById("rtn-email").value.trim();

  if (!orderNum || !email) {
    alert("Please specify order number and email address to search records.");
    return;
  }

  // Cinematic success transition to Status View
  navigate("returns-status");
};

// 6. ACTION CONTROLLERS BINDINGS (GLOBAL API SCOPE)
window.selectHomeCategoryAction = function(catName) {
  state.selectedCategory = catName;
  resetAllSidebarElements();
  
  if (catName === "Outerwear") {
    const el = document.getElementById("cat-outerwear");
    if (el) el.checked = true;
  } else if (catName === "Accessories") {
    const el = document.getElementById("cat-accessories");
    if (el) el.checked = true;
  } else if (catName === "Footwear") {
    const el = document.getElementById("cat-footwear");
    if (el) el.checked = true;
  }
  
  updateFilterLabels();
  navigate("shop");
};

function resetAllSidebarElements() {
  const catOut = document.getElementById("cat-outerwear");
  const catAcc = document.getElementById("cat-accessories");
  const catFoot = document.getElementById("cat-footwear");
  if (catOut) catOut.checked = false;
  if (catAcc) catAcc.checked = false;
  if (catFoot) catFoot.checked = false;
}

window.selectProductAction = function(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (product) {
    state.selectedProduct = product;
    
    // Hide all overlays and views
    closeSearchOverlay();
    
    document.getElementById("catalog-view").classList.add("hidden");
    document.getElementById("cart-view").classList.add("hidden");
    document.getElementById("wishlist-view").classList.add("hidden");
    document.getElementById("home-view").classList.add("hidden");
    document.getElementById("checkout-view").classList.add("hidden");
    document.getElementById("order-view").classList.add("hidden");
    document.getElementById("returns-view").classList.add("hidden");
    document.getElementById("returns-status-view").classList.add("hidden");
    
    document.getElementById("detail-view").classList.remove("hidden");
    
    selectedSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : "One Size";
    detailQty = 1;

    renderDetailView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

window.backAction = function() {
  state.selectedProduct = null;
  document.getElementById("detail-view").classList.add("hidden");
  document.getElementById("catalog-view").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.addToCartAction = function(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (product) {
    const size = product.sizes && product.sizes.length > 0 ? product.sizes[0] : "One Size";
    const existing = state.cart.find(item => item.product.id === product.id && item.selectedSize === size);
    if (existing) {
      existing.quantity += 1;
    } else {
      state.cart.push({ product, quantity: 1, selectedSize: size });
    }
    syncCart();
    alert(`"${product.name}" added to shopping bag!`);
  }
};

let selectedSize = "M";
let detailQty = 1;

window.selectSizeAction = function(sz) {
  selectedSize = sz;
  if (state.selectedProduct && state.selectedProduct.sizes) {
    state.selectedProduct.sizes.forEach(size => {
      const el = document.getElementById(`size-chip-${size}`);
      if (el) el.className = "w-10 h-10 text-xs font-extrabold border border-gray-200 bg-white text-black hover:border-black flex items-center justify-center";
    });
  }
  const activeBtn = document.getElementById(`size-chip-${sz}`);
  if (activeBtn) {
    activeBtn.className = "w-10 h-10 text-xs font-extrabold border border-black bg-black text-white flex items-center justify-center";
  }
};

window.adjustQtyAction = function(amount) {
  detailQty = Math.max(1, detailQty + amount);
  const qtyLbl = document.getElementById("detail-qty-lbl");
  if (qtyLbl) qtyLbl.innerText = detailQty;
};

window.addDetailToBagAction = function() {
  if (state.selectedProduct) {
    const product = state.selectedProduct;
    const existing = state.cart.find(item => item.product.id === product.id && item.selectedSize === selectedSize);
    if (existing) {
      existing.quantity += detailQty;
    } else {
      state.cart.push({ product, quantity: detailQty, selectedSize });
    }
    syncCart();
    alert(`"${product.name}" (${detailQty} items) added to shopping bag!`);
  }
};

window.buyNowAction = function() {
  if (state.selectedProduct) {
    const product = state.selectedProduct;
    const existing = state.cart.find(item => item.product.id === product.id && item.selectedSize === selectedSize);
    if (existing) {
      existing.quantity += detailQty;
    } else {
      state.cart.push({ product, quantity: detailQty, selectedSize });
    }
    syncCart();
    navigate("cart");
  }
};

window.changeActiveThumb = function(idx) {
  alert("Loading detailed product angle preview...");
};

// Cart View
window.updateQtyAction = function(id, size, amount) {
  const item = state.cart.find(i => i.product.id === id && i.selectedSize === size);
  if (item) {
    item.quantity += amount;
    if (item.quantity <= 0) {
      state.cart = state.cart.filter(i => !(i.product.id === id && i.selectedSize === size));
    }
    syncCart();
    renderCart();
  }
};

window.removeFromCartAction = function(id, size) {
  state.cart = state.cart.filter(i => !(i.product.id === id && i.selectedSize === size));
  syncCart();
  renderCart();
};

window.checkoutAction = function() {
  navigate("checkout");
};

window.completePurchaseAction = function(totalPrice) {
  const subtotal = state.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.20;
  
  state.lastOrder = {
    subtotal: subtotal,
    tax: tax,
    total: subtotal + tax,
    items: [...state.cart]
  };

  alert("Thank you! Your transaction of £" + totalPrice.toLocaleString("en-GB", { minimumFractionDigits: 2 }) + " is successful. Processing Order #LX-82910...");
  state.cart = [];
  syncCart();
  navigate("order");
};

window.viewOrderStatusAction = function() {
  alert("Your order #LX-82910 is currently processing. Estimated arrival: Oct 28 - Oct 30.");
};

// Wishlist View
window.removeFromWishlistAction = function(id) {
  state.wishlist = state.wishlist.filter(p => p.id !== id);
  syncWishlist();
  renderWishlist();
};

window.addWishlistItemToCartAction = function(id) {
  const item = PRODUCTS.find(p => p.id === id);
  if (item) {
    const size = item.sizes && item.sizes.length > 0 ? item.sizes[0] : "One Size";
    const existing = state.cart.find(i => i.product.id === id && i.selectedSize === size);
    if (existing) {
      existing.quantity += 1;
    } else {
      state.cart.push({ product: item, quantity: 1, selectedSize: size });
    }
    state.wishlist = state.wishlist.filter(p => p.id !== id);
    syncCart();
    syncWishlist();
    renderWishlist();
  }
};

window.moveAllWishlistAction = function() {
  state.wishlist.forEach(item => {
    const size = item.sizes && item.sizes.length > 0 ? item.sizes[0] : "One Size";
    const existing = state.cart.find(i => i.product.id === item.id && i.selectedSize === size);
    if (existing) {
      existing.quantity += 1;
    } else {
      state.cart.push({ product: item, quantity: 1, selectedSize: size });
    }
  });
  state.wishlist = [];
  syncCart();
  syncWishlist();
  navigate("cart");
};

// Filter View Reset
window.resetFiltersAction = function() {
  state.selectedCategory = null;
  state.priceRange = 2000;
  state.sortBy = "Featured";
  state.selectedColor = null;
  state.selectedSize = "M"; // Reset to M active by default
  state.searchQuery = "";
  state.visibleCount = 6;

  // Reset elements
  document.getElementById("price-slider").value = 2000;
  document.getElementById("price-slider-lbl").innerText = "$2,000+";
  document.getElementById("sort-select").value = "Featured";
  
  resetAllSidebarElements();
  updateFilterLabels();
  
  // Re-render
  renderCatalog();
};

function updateFilterLabels() {
  // Reset Category Checkbox active highlights
  const outLbl = document.getElementById("cat-outerwear-lbl");
  const accLbl = document.getElementById("cat-accessories-lbl");
  const footLbl = document.getElementById("cat-footwear-lbl");

  if (outLbl) outLbl.className = state.selectedCategory === "Outerwear" ? "text-xs font-bold text-black" : "text-xs font-medium text-gray-500";
  if (accLbl) accLbl.className = state.selectedCategory === "Accessories" ? "text-xs font-bold text-black" : "text-xs font-medium text-gray-500";
  if (footLbl) footLbl.className = state.selectedCategory === "Footwear" ? "text-xs font-bold text-black" : "text-xs font-medium text-gray-500";

  // Color swatches active highlights
  const swatchContainer = document.getElementById("color-swatches-container");
  if (swatchContainer) {
    const swatches = swatchContainer.querySelectorAll("button");
    swatches.forEach(btn => {
      const color = btn.getAttribute("data-color");
      if (color === state.selectedColor) {
        btn.classList.add("active-swatch");
      } else {
        btn.classList.remove("active-swatch");
      }
    });
  }

  // Size chips active highlights
  const sizeContainer = document.getElementById("size-chips-container");
  if (sizeContainer) {
    const chips = sizeContainer.querySelectorAll("button");
    chips.forEach(btn => {
      const sz = btn.getAttribute("data-size");
      if (sz === state.selectedSize) {
        btn.className = "py-1.5 text-[10px] font-bold border border-black bg-black text-white hover:border-black transition-colors focus:outline-none uppercase active-size";
      } else {
        btn.className = "py-1.5 text-[10px] font-bold border border-gray-150 bg-white text-black hover:border-black transition-colors focus:outline-none uppercase";
      }
    });
  }
}

// 7. CINEMATIC SEARCH OVERLAY STATE CONTROLLERS
function openSearchOverlay() {
  const overlay = document.getElementById("search-overlay");
  const input = document.getElementById("overlay-search-input");
  
  if (overlay) {
    overlay.classList.remove("hidden");
    // Trigger transition Reflow
    overlay.offsetHeight;
    overlay.classList.add("open");
  }
  
  if (input) {
    input.value = state.searchQuery;
    input.focus();
  }
  
  document.body.style.overflow = "hidden";
  renderSearchOverlayLiveResults();
}

function closeSearchOverlay() {
  const overlay = document.getElementById("search-overlay");
  if (overlay) {
    overlay.classList.remove("open");
    setTimeout(() => {
      overlay.classList.add("hidden");
    }, 300);
  }
  document.body.style.overflow = "";
}

function renderSearchOverlayLiveResults() {
  const grid = document.getElementById("search-live-results");
  const footer = document.getElementById("search-results-footer");
  const clearBtn = document.getElementById("btn-clear-search");
  const query = document.getElementById("overlay-search-input").value.trim();

  if (!grid) return;

  if (clearBtn) {
    if (query) {
      clearBtn.classList.remove("hidden");
    } else {
      clearBtn.classList.add("hidden");
    }
  }

  if (!query) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-10 text-xs text-gray-400 font-semibold select-none">
        Start typing to discover premium items in real-time...
      </div>
    `;
    if (footer) footer.classList.add("hidden");
    return;
  }

  // Filter products match name, brand, or category
  const matches = PRODUCTS.filter(p => {
    const q = query.toLowerCase();
    return p.name.toLowerCase().includes(q) ||
           p.brand.toLowerCase().includes(q) ||
           p.category.toLowerCase().includes(q);
  }).slice(0, 6); // Max 6 results inside search overlay

  if (matches.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-12 text-xs text-gray-400 font-semibold select-none">
        No luxury matches found for "${query}". Consider trying suggestions.
      </div>
    `;
    if (footer) footer.classList.add("hidden");
    return;
  }

  grid.innerHTML = matches.map(p => `
    <div onclick="selectProductAction('${p.id}')" class="live-search-card flex gap-4 items-center bg-gray-50 hover:bg-gray-100 p-3 rounded-2xl cursor-pointer transition-colors duration-250 select-none">
      <div class="w-14 h-14 rounded-xl overflow-hidden bg-white border border-gray-100 flex-shrink-0">
        <img src="${p.image}" alt="Img" class="w-full h-full object-cover" />
      </div>
      <div class="min-w-0 flex-grow pr-2">
        <span class="text-[8px] uppercase tracking-widest font-black text-gray-400">${p.category}</span>
        <h4 class="text-xs font-bold text-black truncate leading-snug mt-0.5">${p.name}</h4>
        <span class="text-[10px] font-extrabold text-black font-mono mt-1 block">$${p.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
      </div>
    </div>
  `).join("");

  if (footer) footer.classList.remove("hidden");
}

// 8. BIND COMPREHENSIVE EVENT LISTENERS
function bindEvents() {
  // Navigation Logo and Links
  document.getElementById("nav-logo").addEventListener("click", () => navigate("home"));
  
  const linkShop = document.getElementById("link-shop");
  const linkCollections = document.getElementById("link-collections");
  const linkSustainability = document.getElementById("link-sustainability");
  const linkSupport = document.getElementById("link-support");

  if (linkShop) linkShop.addEventListener("click", () => navigate("home"));
  if (linkCollections) linkCollections.addEventListener("click", () => navigate("shop"));
  if (linkSustainability) linkSustainability.addEventListener("click", () => {
    navigate("home");
    setTimeout(() => {
      const el = document.getElementById("home-categories-section");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  });
  if (linkSupport) linkSupport.addEventListener("click", () => navigate("returns"));

  // Action Buttons
  document.getElementById("btn-cart").addEventListener("click", () => navigate("cart"));
  document.getElementById("btn-wishlist").addEventListener("click", () => navigate("wishlist"));
  document.getElementById("btn-profile").addEventListener("click", () => {
    alert("Welcome to your exclusive LuxeStore account. Concierge services are fully active.");
  });

  // Search Overlay Trigger Triggers
  document.getElementById("btn-search-trigger").addEventListener("click", openSearchOverlay);
  document.getElementById("btn-search-close").addEventListener("click", closeSearchOverlay);

  // Overlay search live inputs
  const overlayInput = document.getElementById("overlay-search-input");
  overlayInput.addEventListener("input", renderSearchOverlayLiveResults);
  overlayInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const query = overlayInput.value.trim();
      state.searchQuery = query;
      closeSearchOverlay();
      navigate("shop");
    }
  });

  // Clear search overlay input
  const clearBtn = document.getElementById("btn-clear-search");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      overlayInput.value = "";
      renderSearchOverlayLiveResults();
      overlayInput.focus();
    });
  }

  // Suggestion Tag chips inside overlay
  const suggestionContainer = document.querySelector("#search-overlay .flex-wrap");
  if (suggestionContainer) {
    const tags = suggestionContainer.querySelectorAll(".suggestion-tag");
    tags.forEach(tag => {
      tag.addEventListener("click", () => {
        const text = tag.innerText.trim();
        overlayInput.value = text;
        renderSearchOverlayLiveResults();
        overlayInput.focus();
      });
    });
  }

  // View all matching results button
  const viewAllBtn = document.getElementById("btn-view-all-results");
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      state.searchQuery = overlayInput.value.trim();
      closeSearchOverlay();
      navigate("shop");
    });
  }

  // Sidebar Filter Reset
  document.getElementById("reset-filters").addEventListener("click", () => resetFiltersAction());

  // Category Checkboxes
  const catOut = document.getElementById("cat-outerwear");
  const catAcc = document.getElementById("cat-accessories");
  const catFoot = document.getElementById("cat-footwear");

  catOut.addEventListener("change", () => {
    state.selectedCategory = catOut.checked ? "Outerwear" : null;
    if (catOut.checked) {
      if (catAcc) catAcc.checked = false;
      if (catFoot) catFoot.checked = false;
    }
    state.visibleCount = 6;
    updateFilterLabels();
    renderCatalog();
  });

  catAcc.addEventListener("change", () => {
    state.selectedCategory = catAcc.checked ? "Accessories" : null;
    if (catAcc.checked) {
      if (catOut) catOut.checked = false;
      if (catFoot) catFoot.checked = false;
    }
    state.visibleCount = 6;
    updateFilterLabels();
    renderCatalog();
  });

  catFoot.addEventListener("change", () => {
    state.selectedCategory = catFoot.checked ? "Footwear" : null;
    if (catFoot.checked) {
      if (catOut) catOut.checked = false;
      if (catAcc) catAcc.checked = false;
    }
    state.visibleCount = 6;
    updateFilterLabels();
    renderCatalog();
  });

  // Price range slider
  const slider = document.getElementById("price-slider");
  const sliderLbl = document.getElementById("price-slider-lbl");
  slider.addEventListener("input", (e) => {
    const val = Number(e.target.value);
    state.priceRange = val;
    sliderLbl.innerText = val === 2000 ? "$2,000+" : `$${val.toLocaleString()}`;
    state.visibleCount = 6;
    renderCatalog();
  });

  // Color swatches click handlers
  const swatchContainer = document.getElementById("color-swatches-container");
  if (swatchContainer) {
    const swatches = swatchContainer.querySelectorAll("button");
    swatches.forEach(btn => {
      btn.addEventListener("click", () => {
        const color = btn.getAttribute("data-color");
        state.selectedColor = state.selectedColor === color ? null : color;
        state.visibleCount = 6;
        updateFilterLabels();
        renderCatalog();
      });
    });
  }

  // Size chips click handlers
  const sizeContainer = document.getElementById("size-chips-container");
  if (sizeContainer) {
    const chips = sizeContainer.querySelectorAll("button");
    chips.forEach(btn => {
      btn.addEventListener("click", () => {
        const sz = btn.getAttribute("data-size");
        state.selectedSize = state.selectedSize === sz ? null : sz;
        state.visibleCount = 6;
        updateFilterLabels();
        renderCatalog();
      });
    });
  }

  // Sort By select trigger
  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  // Progressive Load More Button
  const btnLoadMore = document.getElementById("btn-load-more");
  if (btnLoadMore) {
    btnLoadMore.addEventListener("click", () => {
      state.visibleCount = Math.min(12, state.visibleCount + 6);
      renderCatalog();
    });
  }

  // --- MOBILE BOTTOM TAB BAR EVENT LISTENERS ---
  const bottomShop = document.getElementById("btn-bottom-shop");
  const bottomExplore = document.getElementById("btn-bottom-explore");
  const bottomWishlist = document.getElementById("btn-bottom-wishlist");
  const bottomCart = document.getElementById("btn-bottom-cart");

  const updateBottomNavActive = (activeBtn) => {
    [bottomShop, bottomExplore, bottomWishlist, bottomCart].forEach(btn => {
      if (btn) {
        btn.classList.remove("text-black");
        btn.classList.add("text-gray-400");
      }
    });
    if (activeBtn) {
      activeBtn.classList.remove("text-gray-400");
      activeBtn.classList.add("text-black");
    }
  };

  if (bottomShop) {
    bottomShop.addEventListener("click", () => {
      updateBottomNavActive(bottomShop);
      navigate("home");
    });
  }
  if (bottomExplore) {
    bottomExplore.addEventListener("click", () => {
      openSearchOverlay();
    });
  }
  if (bottomWishlist) {
    bottomWishlist.addEventListener("click", () => {
      updateBottomNavActive(bottomWishlist);
      navigate("wishlist");
    });
  }
  if (bottomCart) {
    bottomCart.addEventListener("click", () => {
      updateBottomNavActive(bottomCart);
      navigate("cart");
    });
  }

  // Hamburger button
  const btnHamburger = document.getElementById("btn-hamburger");
  if (btnHamburger) {
    btnHamburger.addEventListener("click", () => {
      alert("Opening premium brand navigation menu drawer...");
    });
  }

  // --- MOBILE FILTER DRAWER EVENT LISTENERS ---
  const btnFiltersMobileDrawer = document.getElementById("btn-filters-mobile-drawer");
  const mobileFilterDrawer = document.getElementById("mobile-filter-drawer");
  const filterDrawerBackdrop = document.getElementById("filter-drawer-backdrop");
  const btnFilterDrawerClose = document.getElementById("btn-filter-drawer-close");
  const btnFilterDrawerApply = document.getElementById("btn-filter-drawer-apply");

  const openMobileFilterDrawer = () => {
    if (mobileFilterDrawer && filterDrawerBackdrop) {
      mobileFilterDrawer.classList.add("open");
      filterDrawerBackdrop.classList.add("active");
      document.body.style.overflow = "hidden";
      
      // Prefill values
      const mLeather = document.getElementById("m-cat-leather");
      const mOuterwear = document.getElementById("m-cat-outerwear");
      const mBasics = document.getElementById("m-cat-basics");
      if (mLeather) mLeather.checked = state.selectedCategory === "Leather Goods";
      if (mOuterwear) mOuterwear.checked = state.selectedCategory === "Outerwear";
      if (mBasics) mBasics.checked = state.selectedCategory === "Timeless Basics";
      
      const mSlider = document.getElementById("m-price-slider");
      const mSliderLbl = document.getElementById("m-price-slider-lbl");
      if (mSlider) {
        mSlider.value = state.priceRange;
        if (mSliderLbl) {
          mSliderLbl.innerText = state.priceRange === 2500 ? "$2,500+" : `$${state.priceRange.toLocaleString()}`;
        }
      }
      
      renderMaterialChips();
    }
  };

  const closeMobileFilterDrawer = () => {
    if (mobileFilterDrawer && filterDrawerBackdrop) {
      mobileFilterDrawer.classList.remove("open");
      filterDrawerBackdrop.classList.remove("active");
      document.body.style.overflow = "";
    }
  };

  if (btnFiltersMobileDrawer) btnFiltersMobileDrawer.addEventListener("click", openMobileFilterDrawer);
  if (btnFilterDrawerClose) btnFilterDrawerClose.addEventListener("click", closeMobileFilterDrawer);
  if (filterDrawerBackdrop) filterDrawerBackdrop.addEventListener("click", closeMobileFilterDrawer);

  // Quick category pills in catalog view (Screenshot 2)
  const pillAll = document.getElementById("btn-pill-all");
  const pillAccessories = document.getElementById("btn-pill-accessories");
  const pillFootwear = document.getElementById("btn-pill-footwear");

  const updatePillActive = (activePill) => {
    [pillAll, pillAccessories, pillFootwear].forEach(p => {
      if (p) {
        p.className = "px-4 py-2 bg-white border border-gray-200 text-gray-500 text-xs font-bold rounded-full focus:outline-none";
      }
    });
    if (activePill) {
      activePill.className = "px-4 py-2 bg-black text-white text-xs font-bold rounded-full focus:outline-none";
    }
  };

  if (pillAll) {
    pillAll.addEventListener("click", () => {
      updatePillActive(pillAll);
      state.selectedCategory = null;
      state.visibleCount = 6;
      renderCatalog();
    });
  }
  if (pillAccessories) {
    pillAccessories.addEventListener("click", () => {
      updatePillActive(pillAccessories);
      state.selectedCategory = "Accessories";
      state.visibleCount = 6;
      renderCatalog();
    });
  }
  if (pillFootwear) {
    pillFootwear.addEventListener("click", () => {
      updatePillActive(pillFootwear);
      state.selectedCategory = "Footwear";
      state.visibleCount = 6;
      renderCatalog();
    });
  }

  // Material chips drawer multi-select toggles
  const renderMaterialChips = () => {
    const chipsContainer = document.getElementById("m-material-chips-container");
    if (chipsContainer) {
      const buttons = chipsContainer.querySelectorAll("button");
      buttons.forEach(btn => {
        const mat = btn.getAttribute("data-material");
        const isActive = state.selectedMaterials.includes(mat);
        if (isActive) {
          btn.className = "px-4 py-2 text-[10px] font-bold border border-black bg-black text-white rounded-full transition-all focus:outline-none uppercase active-chip";
        } else {
          btn.className = "px-4 py-2 text-[10px] font-bold border border-gray-200 bg-white text-black hover:border-black rounded-full transition-all focus:outline-none uppercase";
        }
      });
    }
  };

  const materialContainer = document.getElementById("m-material-chips-container");
  if (materialContainer) {
    const buttons = materialContainer.querySelectorAll("button");
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const mat = btn.getAttribute("data-material");
        const idx = state.selectedMaterials.indexOf(mat);
        if (idx !== -1) {
          state.selectedMaterials.splice(idx, 1);
        } else {
          state.selectedMaterials.push(mat);
        }
        renderMaterialChips();
      });
    });
  }

  // Price range slider in mobile drawer
  const mSlider = document.getElementById("m-price-slider");
  const mSliderLbl = document.getElementById("m-price-slider-lbl");
  if (mSlider) {
    mSlider.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      state.priceRange = val;
      if (mSliderLbl) {
        mSliderLbl.innerText = val === 2500 ? "$2,500+" : `$${val.toLocaleString()}`;
      }
    });
  }

  // Apply filters from mobile drawer
  if (btnFilterDrawerApply) {
    btnFilterDrawerApply.addEventListener("click", () => {
      const mLeather = document.getElementById("m-cat-leather");
      const mOuterwear = document.getElementById("m-cat-outerwear");
      const mBasics = document.getElementById("m-cat-basics");
      
      if (mLeather && mLeather.checked) state.selectedCategory = "Leather Goods";
      else if (mOuterwear && mOuterwear.checked) state.selectedCategory = "Outerwear";
      else if (mBasics && mBasics.checked) state.selectedCategory = "Timeless Basics";
      else state.selectedCategory = null;
      
      state.visibleCount = 6;
      renderCatalog();
      closeMobileFilterDrawer();
    });
  }
}

// 9. APP INITIALIZATION BOOTSTRAP
window.addEventListener("DOMContentLoaded", () => {
  initStorage();
  updateCartBadge();
  bindEvents();
  navigate("home");
});

// --- GLOBAL DYNAMIC HANDLERS (EXPOSED ON THE WINDOW OBJECT) ---

// Toggle detail accordion handler
window.toggleDetailAccordion = function(idx) {
  const answer = document.getElementById(`det-answer-${idx}`);
  const chevron = document.getElementById(`det-chevron-${idx}`);
  
  if (answer && chevron) {
    const isOpen = answer.classList.contains("open");
    if (isOpen) {
      answer.classList.remove("open");
      chevron.style.transform = "rotate(0deg)";
    } else {
      answer.classList.add("open");
      chevron.style.transform = "rotate(180deg)";
    }
  }
};

// Wishlist toggle handler
window.toggleWishlistAction = function(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (product) {
    const idx = state.wishlist.findIndex(p => p.id === id);
    if (idx !== -1) {
      state.wishlist.splice(idx, 1);
      alert(`"${product.name}" removed from wishlist.`);
    } else {
      state.wishlist.push(product);
      alert(`"${product.name}" saved to wishlist.`);
    }
    syncWishlist();
  }
};

// Override selectSizeAction to support activeDetailSize
const originalSelectSizeAction = window.selectSizeAction;
window.selectSizeAction = function(sz) {
  selectedSize = sz;
  state.activeDetailSize = sz;
  if (state.selectedProduct && state.selectedProduct.sizes) {
    state.selectedProduct.sizes.forEach(size => {
      const el = document.getElementById(`size-chip-${size}`);
      if (el) el.className = "w-10 h-10 text-xs font-extrabold border border-gray-200 bg-white text-black hover:border-black flex items-center justify-center";
    });
  }
  const activeBtn = document.getElementById(`size-chip-${sz}`);
  if (activeBtn) {
    activeBtn.className = "w-10 h-10 text-xs font-extrabold border border-black bg-black text-white flex items-center justify-center active-size";
  }
};

// Toggle Promo Accordion helper
window.togglePromoAccordion = function() {
  const answer = document.getElementById("promo-answer");
  const chevron = document.getElementById("promo-chevron");
  
  if (answer && chevron) {
    const isOpen = answer.classList.contains("open");
    if (isOpen) {
      answer.classList.remove("open");
      chevron.style.transform = "rotate(0deg)";
    } else {
      answer.classList.add("open");
      chevron.style.transform = "rotate(180deg)";
    }
  }
};

// Select Payment Method helper
window.selectPaymentMethodAction = function(method) {
  state.selectedPayment = method;
  renderCheckout();
};

// Execute cinematic loader splash and order complete payment action
window.executeCinematicPaymentAction = function(totalPrice) {
  const loader = document.getElementById("checkout-loader");
  if (loader) {
    // Show loader
    loader.classList.remove("hidden");
    loader.offsetHeight; // trigger reflow
    loader.classList.add("open");
    document.body.style.overflow = "hidden"; // lock scroll

    // Save order details to state
    const subtotal = state.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const tax = subtotal * 0.20;
    state.lastOrder = {
      subtotal: subtotal,
      tax: tax,
      total: subtotal + tax,
      items: [...state.cart]
    };

    // 1.8 seconds processing timeout to simulate boutique end-to-end ledger settlement
    setTimeout(() => {
      // Hide loader
      loader.classList.remove("open");
      setTimeout(() => {
        loader.classList.add("hidden");
      }, 300);
      document.body.style.overflow = ""; // unlock scroll

      // Clear cart, sync local storage, navigate to receipt
      state.cart = [];
      syncCart();
      navigate("order");
    }, 1800);
  }
};

// Toggle Returns lookup form in Support landing view
window.toggleSupportReturnsFormAction = function() {
  const container = document.getElementById("support-returns-form-container");
  if (container) {
    const isHidden = container.classList.contains("hidden");
    if (isHidden) {
      container.classList.remove("hidden");
      container.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      container.classList.add("hidden");
    }
  }
};


