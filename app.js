// MOLDIFY — Next-Generation Luxury Kitchenware Application Logic
const WHATSAPP_PHONE = "918758198212";
const DISPLAY_PHONE = "+91 8758198212";

let customProducts = [];

function loadCustomProducts() {
  try {
    const saved = localStorage.getItem("moldify_custom_products");
    if (saved) {
      customProducts = JSON.parse(saved);
    }
  } catch (e) {
    customProducts = [];
  }
}

function saveCustomProducts() {
  localStorage.setItem("moldify_custom_products", JSON.stringify(customProducts));
  renderProducts();
}

const PRODUCTS = [
  {
    id: 1,
    code: "MLD-01",
    name: "Window Storage Container – Pink (Round Shape)",
    category: "Kitchen Storage",
    price: 63,
    mrp: 149,
    moq: 120,
    image: "extracted_images/product_01.png",
    badge: "BEST SELLER",
    isBestSeller: true,
    highlight: "1500ml • Transparent Viewing Window",
    description: "Premium cylindrical food storage container crafted with high-clarity viewing window. Ergonomic airtight lid keeps dry staples, snacks, grains, and pulses crisp and fresh. Stackable space-saving design with food-grade virgin polymer.",
    specs: {
      "Material": "100% Virgin Food-Grade PP (BPA Free)",
      "Capacity": "Approx. 1500 ml",
      "Design": "Cylindrical with Clear-View Vertical Window",
      "Lid Style": "Airtight Snap-Lock Pink Lid",
      "Master Carton": "120 Units / Carton",
      "Suitability": "Pulses, Flour, Dry Fruits, Snacks, Cereals"
    }
  },
  {
    id: 2,
    code: "MLD-02",
    name: "Window Storage Container – Pink (Square Shape)",
    category: "Kitchen Storage",
    price: 66,
    mrp: 159,
    moq: 120,
    image: "extracted_images/product_02.jpg",
    badge: "Modular Design",
    highlight: "Modular Stackable • Space Saver",
    description: "Square-profile modular kitchen storage jar engineered for maximum cupboard and pantry efficiency. Features ultra-clear inspection window and secure moisture-blocking airtight pastel pink lid.",
    specs: {
      "Material": "Food Grade Polypropylene",
      "Capacity": "Approx. 1400 ml",
      "Shape": "Square Modular (Zero Wasted Shelf Space)",
      "Lid Color": "Pastel Pink Airtight Cap",
      "Master Carton": "120 Units / Carton",
      "Dishwasher Safe": "Yes (Top Rack Safe)"
    }
  },
  {
    id: 3,
    code: "MLD-03",
    name: "Window Storage Container – Mint Green (Square Shape)",
    category: "Kitchen Storage",
    price: 66,
    mrp: 159,
    moq: 120,
    image: "extracted_images/product_03.png",
    badge: "Trending Shade",
    highlight: "Fresh Mint Finish • Airtight Seal",
    description: "Contemporary mint-green square pantry container. Modern Nordic aesthetic paired with high-durability food safety. Transparent front aperture allows instant content identification without opening.",
    specs: {
      "Material": "Virgin Polymer (100% Odourless & Non-Toxic)",
      "Capacity": "Approx. 1400 ml",
      "Aesthetic": "Nordic Mint Green with Clear Window",
      "Groove Base": "Interlocking Base for Stacking Stability",
      "Master Carton": "120 Units / Carton",
      "Temperature": "-10°C to +80°C"
    }
  },
  {
    id: 4,
    code: "MLD-04",
    name: "Ribbed Dry Fruit & Storage Jars – Set of 6 with Tray",
    category: "Kitchen Storage",
    price: 187,
    mrp: 449,
    moq: 48,
    image: "extracted_images/product_04.png",
    badge: "BEST SELLER",
    isBestSeller: true,
    highlight: "6 Jars + Luxury Serving Tray",
    description: "Exquisite 6-piece ribbed textured container set resting upon an elegant serving caddy tray. Adorned with gold-accented crown knobs, perfect for dry fruits, mukhwas, mouth fresheners, and festive Diwali/wedding corporate gifting.",
    specs: {
      "Contents": "6 Airtight Fluted Jars + 1 Designer Serving Tray",
      "Material": "Heavy Crystal-Clear Food Grade Acrylic / PET",
      "Accents": "Electroplated Gold Crown Knobs",
      "Packaging": "Gift Box Packaging Ready",
      "Master Carton": "48 Sets / Master Carton",
      "Application": "Dry Fruits, Sweets, Condiments, Gifting"
    }
  },
  {
    id: 5,
    code: "MLD-05",
    name: "Transparent Round Storage Jars – Set of 2",
    category: "Kitchen Storage",
    price: 66,
    mrp: 149,
    moq: 96,
    image: "extracted_images/product_05.png",
    badge: "Value Pack",
    highlight: "Twin Pack • Ultra-Clear PET Finish",
    description: "Twin-pack of high-clarity cylindrical containers featuring tactile ribbed grip bodies and airtight screw-twist lids. Ideal for compact countertop spice, tea, coffee, and snack preservation.",
    specs: {
      "Set Includes": "2 Matching Cylindrical Jars",
      "Capacity": "750 ml each (approx. 1.5L combined)",
      "Material": "Unbreakable Food-Grade PET Resin",
      "Closure": "Wide-Mouth Twist Thread Lid",
      "Master Carton": "96 Sets / Master Carton",
      "Visibility": "360° Glass-Like Optical Clarity"
    }
  },
  {
    id: 6,
    code: "MLD-06",
    name: "Hungry Monster Lunch Box – Assorted Colours",
    category: "Lunch Boxes",
    price: 61,
    mrp: 149,
    moq: 100,
    image: "extracted_images/product_06.png",
    badge: "Kids Favorite",
    highlight: "Playful Monster Face • 3 Compartments",
    description: "Vibrant and cheerful kids' lunchbox embossed with cute cartoon 'Hungry' monster expression. Equipped with dual child-friendly side snap latches and interior partitioned compartments for balanced school meals.",
    specs: {
      "Material": "100% Food-Grade BPA-Free PP",
      "Compartments": "3-Portion Food Dividers",
      "Locking": "Dual Snap Latches (Child Friendly)",
      "Colours": "Assorted Pastel Sky Blue, Mint & Coral",
      "Master Carton": "100 Units / Carton",
      "Safety": "Smooth rounded burr-free edges"
    }
  },
  {
    id: 7,
    code: "MLD-07",
    name: "Executive Double-Layer Lunch Box with Cutlery",
    category: "Lunch Boxes",
    price: 65,
    mrp: 299,
    moq: 60,
    image: "extracted_images/product_07.png",
    badge: "BEST SELLER",
    isBestSeller: true,
    highlight: "Dual Tier Bento • Integrated Fork & Spoon",
    description: "High-end 2-tier bento tiffin box engineered for office professionals and college students. Features separated upper and lower meal tiers, leak-resistant silicone gaskets, and a dedicated top cutlery tray complete with reusable fork and spoon.",
    specs: {
      "Structure": "2 Stackable Tiers + Top Cutlery Chamber",
      "Included Accessories": "Reusable Fork & Spoon Set",
      "Material": "Microwave-Safe Food-Grade Polypropylene",
      "Capacity": "Approx. 1200 ml total volume",
      "Sealing": "Heavy-Duty Side Buckles & Silicone Ring",
      "Master Carton": "60 Units / Master Carton"
    }
  },
  {
    id: 8,
    code: "MLD-08",
    name: "Ballerina Utensil & Fruit Fork Stand – Assorted Colours",
    category: "Kitchen Tools",
    price: 30,
    mrp: 89,
    moq: 150,
    image: "extracted_images/product_08.png",
    badge: "High Margin",
    highlight: "Tabletop Art • Multi-Fork Fruit Tree",
    description: "Charming decorative dining accessory featuring an artistic tree and ballerina silhouette. Holds an array of reusable colourful fruit picks and cocktail forks. Adds a delightful touch to fruit platters, desserts, and party buffets.",
    specs: {
      "Material": "Durable Virgin ABS Plastic",
      "Components": "1 Tree/Ballerina Caddy + Set of 6 Reusable Forks",
      "Colours": "Assorted Bright Contemporary Shades",
      "Maintenance": "100% Washable & Reusable",
      "Master Carton": "150 Units / Master Carton",
      "Usage": "Fruit picks, Appetizers, Hors d'oeuvres"
    }
  },
  {
    id: 9,
    code: "MLD-09",
    name: "4-in-1 Multi-Compartment Masala & Spice Box",
    category: "Kitchen Tools",
    price: 63,
    mrp: 149,
    moq: 80,
    image: "extracted_images/product_09.png",
    badge: "NEW LAUNCH",
    isNewLaunch: true,
    highlight: "4 Sections • 4 Mini Spoons Included",
    description: "The indispensable Indian kitchen condiment organizer. Houses 4 distinct spice compartments under a single transparent one-touch flip cover. Includes 4 dedicated individual serving spoons to prevent spice contamination.",
    specs: {
      "Compartments": "4 Divided Internal Cavities",
      "Accessories": "4 Dedicated Serving Teaspoons Included",
      "Lid": "Clear One-Touch Flip Top with Dust Guard",
      "Material": "Virgin Food Grade Polymer",
      "Master Carton": "80 Units / Master Carton",
      "Applications": "Turmeric, Chilli, Mustard Seeds, Salt, Cumin"
    }
  },
  {
    id: 11,
    code: "MLD-10",
    name: "Faceted Diamond Glass Tumbler Set – Pack of 4",
    category: "Kitchen Tools",
    price: 69,
    mrp: 199,
    moq: 72,
    image: "extracted_images/product_11.png",
    badge: "Unbreakable",
    highlight: "Diamond Cut • Crystal Clear Polycarbonate",
    description: "Sophisticated geometric textured beverage tumblers. Diamond-faceted outer surface refracts light beautifully while offering a secure non-slip tactile grip. Shatterproof construction makes it ideal for everyday family and outdoor catering.",
    specs: {
      "Set Composition": "Pack of 4 Identical Tumblers",
      "Capacity": "300 ml per glass",
      "Material": "Unbreakable Food-Grade Polycarbonate Resin",
      "Features": "Scratch-resistant, Faceted Prism Design",
      "Master Carton": "72 Sets / Master Carton",
      "Dishwasher Safe": "Yes, Commercial Dishwasher Tested"
    }
  },
  {
    id: 12,
    code: "MLD-11",
    name: "Nordic Deer Antler Wall Hook & Key Hanger",
    category: "Home Living",
    price: 22,
    mrp: 69,
    moq: 200,
    image: "extracted_images/product_12.png",
    badge: "Volume Fast-Mover",
    highlight: "Heavy-Duty Adhesive • No Drilling Required",
    description: "Architectural Nordic stag head decorative hook. The intricate multi-branch antlers provide versatile hanging points for keys, hats, coats, jewelry, watches, and towels. Installs effortlessly with included damage-free adhesive.",
    specs: {
      "Material": "High-Impact Engineered Polystyrene",
      "Mounting": "Industrial Strength Self-Adhesive Backing (No Drill)",
      "Weight Capacity": "Tested up to 3 kg load",
      "Dimensions": "Approx. 18.5 cm x 17 cm",
      "Master Carton": "200 Units / Carton",
      "Surfaces": "Tiles, Glass, Laminate, Painted Walls, Metal"
    }
  },
  {
    id: 10,
    code: "MLD-12",
    name: "Rope Challenge Puzzle Board Game",
    category: "Home Living",
    price: 93,
    mrp: 249,
    moq: 50,
    image: "extracted_images/product_10.png",
    badge: "STEM & Toys",
    highlight: "Family Brain Teaser • Dexterity Game",
    description: "Intriguing hands-on puzzle game that sharpens spatial reasoning, fine motor coordination, and problem-solving skills. Players maneuver high-elastic braided cords across pegs to match challenge pattern diagrams.",
    specs: {
      "Category": "STEM Educational & Leisure Board Game",
      "Base Material": "Heavy Rigid ABS Baseboard",
      "Contents": "Peg Board + Elastic Braided Cords + Challenge Cards",
      "Age Group": "Ages 4 to Adult (Family Fun)",
      "Master Carton": "50 Sets / Carton",
      "Safety": "Non-toxic rounded plastic pegs"
    }
  },
  {
    id: 13,
    code: "MLD-13",
    name: "Multi-Compartment Cutlery & Drawer Organizer Tray",
    category: "Home Living",
    price: 64,
    mrp: 169,
    moq: 90,
    image: "extracted_images/product_13.png",
    badge: "Multi-Purpose",
    highlight: "Modular Cutlery Box • 5 Sorted Sections",
    description: "Heavy-duty multi-section cutlery box and drawer organizer caddy designed to transform cluttered drawers into immaculate compartments. Perfect for organizing spoons, forks, cutlery, cosmetics, skincare tubes, and office stationery.",
    specs: {
      "Compartments": "5 Distinct Sorted Sections",
      "Material": "Thick-Walled Virgin Polypropylene",
      "Corners": "Curved radius interior for zero dust traps",
      "Dimensions": "Approx. 31 cm x 24 cm x 5 cm",
      "Master Carton": "90 Units / Carton",
      "Applications": "Cutlery Box, Drawer Organizer, Vanity & Office Tools"
    }
  },
  {
    id: 14,
    code: "MLD-14",
    name: "Luxury Embossed Liquid Soap & Sanitizer Dispenser",
    category: "Home Living",
    price: 29,
    mrp: 89,
    moq: 150,
    image: "extracted_images/product_14.png",
    badge: "BEST SELLER",
    isBestSeller: true,
    highlight: "400ml • Chrome Finish Spring Pump",
    description: "Contemporary bathroom and kitchen sink soap dispenser featuring a textured diamond geometric body and a smooth chrome-accented pump mechanism. Refillable wide neck suitable for hand wash, dish liquid, sanitizer, and body lotions.",
    specs: {
      "Capacity": "400 ml",
      "Pump Head": "High-Durability Stainless Steel Spring Pump",
      "Texture": "Prismatic Diamond Embossed Cylinder",
      "Material": "Durable PET Polymer",
      "Master Carton": "150 Units / Carton",
      "Compatibility": "Liquid Soap, Sanitizer, Shampoo, Dishwash"
    }
  },
  {
    id: 15,
    name: "Insulated Cartoon Character Tumbler Mug with Straw & Handle (500ml)",
    code: "MLD-15",
    category: "Home Living",
    badge: "NEW LAUNCH",
    isNewLaunch: true,
    isBestSeller: true,
    price: 185,
    moq: 60,
    image: "extracted_images/product_new_launch_1.jpg",
    gallery: [
      "extracted_images/product_new_launch_1.jpg",
      "extracted_images/product_new_launch_2.jpg",
      "extracted_images/product_new_launch_3.jpg"
    ],
    highlight: "Double-wall 304 stainless steel vacuum insulation with 3D DIY cartoon charms, leakproof lid & silicone straw.",
    description: "Premium double-wall insulated tumbler mug designed for modern hydration, school, travel, and office use. Features food-grade 304 stainless steel interior, comfortable ergonomic carry handle, leakproof silicone sealed flip lid, removable silicone sipping straw, and adorable 3D charms. Keeps beverages hot for 6 hours or icy cold for 12 hours.",
    specs: {
      "Capacity": "500 ml / 17 fl oz",
      "Thermal Insulation": "Hot for 6 hrs · Icy Cold for 12 hrs",
      "Interior Material": "Food-Grade 304 Stainless Steel",
      "Outer Shell": "100% BPA-Free Virgin Polymer",
      "Lid & Straw": "Leakproof Flip Lock + Food-Grade Silicone Straw",
      "Character Editions": "Pochacco (White), Kuromi (Purple), My Melody (Pink), Cinnamoroll (Blue)",
      "Standard Packaging": "Individual Gift Box · 60 Pcs / Master Carton"
    }
  }
];

function getAllProducts() {
  return [...PRODUCTS, ...customProducts];
}

// ==============================================================
// 5 CINEMATIC ADVERTISEMENT SLIDES CONFIGURATION
// ==============================================================
const AD_SLIDES = [
  {
    id: 1,
    productId: 1,
    badge: "01 / 05 · STORAGE COLLECTION",
    headline: "Upgrade Your Kitchen.",
    subheadline: "Airtight Food Storage & Pantry Systems",
    spec1: "100% Virgin Food-Safe PP",
    spec2: "Airtight Freshness Seal",
    image: "extracted_images/product_01.png",
    productName: "Window Storage Container – 1500ml",
    productCode: "MLD-01",
    bgClass: "ad-bg-kitchen-1"
  },
  {
    id: 2,
    productId: 7,
    badge: "02 / 05 · ON-THE-GO DINING",
    headline: "Organize Beautifully.",
    subheadline: "Dual-Tier Leakproof Bento Lunchboxes",
    spec1: "Dual Independent Food Tiers",
    spec2: "Microwave & Dishwasher Safe",
    image: "extracted_images/product_07.png",
    productName: "Executive Double-Layer Lunch Box",
    productCode: "MLD-07",
    bgClass: "ad-bg-kitchen-2"
  },
  {
    id: 3,
    productId: 9,
    badge: "03 / 05 · CULINARY PRECISION",
    headline: "Everyday Essentials.",
    subheadline: "One-Touch Modular Spice Organizers",
    spec1: "4 Removable Chambers",
    spec2: "4 Measuring Spoons Included",
    image: "extracted_images/product_09.png",
    productName: "4-in-1 Modular Masala Box",
    productCode: "MLD-09",
    bgClass: "ad-bg-kitchen-3"
  },
  {
    id: 4,
    productId: 4,
    badge: "04 / 05 · DINING & SERVING",
    headline: "Designed for Modern Homes.",
    subheadline: "Crystal-Clear Fluted Acrylic Jars with Serving Tray",
    spec1: "Gold Crown Knobs",
    spec2: "Designer Serving Tray",
    image: "extracted_images/product_04.png",
    productName: "6-Piece Fluted Storage Set with Tray",
    productCode: "MLD-04",
    bgClass: "ad-bg-kitchen-4"
  },
  {
    id: 5,
    productId: 14,
    badge: "05 / 05 · LIVING ESSENTIALS",
    headline: "Elevate Everyday Living.",
    subheadline: "Contemporary Living Accents & Liquid Dispensers",
    spec1: "Embossed Luxury Pattern",
    spec2: "Smooth Chrome Pump Action",
    image: "extracted_images/product_14.png",
    productName: "Luxury Embossed Liquid Dispenser",
    productCode: "MLD-14",
    bgClass: "ad-bg-kitchen-5"
  }
];

// Slider State
let currentSlideIndex = 0;
let slideIntervalTimer = null;
let isSliderHovered = false;

// App State
let currentCategory = "All";
let searchQuery = "";
let sortBy = "featured";
let currentView = "grid";
let showWholesalePrices = false; // Default: hidden per prompt
let quoteCart = []; // [{ product, quantity }]

// ==============================================================
// SLIDER FUNCTIONS — SMOOTH HORIZONTAL AUTO-SCROLL
// ==============================================================
const AUTO_SCROLL_DURATION = 3800; // 3.8 seconds auto-scroll interval

function renderSlideContent(prevIndex = -1, isBackwards = false) {
  const slides = document.querySelectorAll(".ad-slide");
  const dots = document.querySelectorAll(".slide-indicator-dot");
  
  if (!slides || slides.length === 0) return;

  slides.forEach((slide, idx) => {
    slide.classList.remove("active", "slide-prev", "slide-next");
    if (idx === currentSlideIndex) {
      slide.classList.add("active");
    } else if (idx < currentSlideIndex) {
      slide.classList.add("slide-prev");
    } else {
      slide.classList.add("slide-next");
    }
  });

  dots.forEach((dot, idx) => {
    if (idx === currentSlideIndex) {
      dot.classList.add("active");
      dot.style.width = "38px";
      dot.style.background = "#FF7100";
    } else {
      dot.classList.remove("active");
      dot.style.width = "8px";
      dot.style.background = "rgba(16, 38, 75, 0.18)";
    }
  });

  // Animate the top auto-scroll progress indicator
  restartAdProgressBar();
}

function restartAdProgressBar() {
  const fill = document.getElementById("adProgressBarFill");
  if (!fill) return;

  fill.style.transition = "none";
  fill.style.width = "0%";
  
  // Trigger DOM reflow to restart CSS transition cleanly
  void fill.offsetWidth;

  fill.style.transition = `width ${AUTO_SCROLL_DURATION}ms linear`;
  fill.style.width = "100%";
}

function goToSlide(index) {
  if (index >= 0 && index < AD_SLIDES.length && index !== currentSlideIndex) {
    const prev = currentSlideIndex;
    currentSlideIndex = index;
    renderSlideContent(prev, index < prev);
    resetSliderTimer();
  }
}

function nextSlide() {
  const prev = currentSlideIndex;
  currentSlideIndex = (currentSlideIndex + 1) % AD_SLIDES.length;
  renderSlideContent(prev, false);
}

function prevSlide() {
  const prev = currentSlideIndex;
  currentSlideIndex = (currentSlideIndex - 1 + AD_SLIDES.length) % AD_SLIDES.length;
  renderSlideContent(prev, true);
}

function resetSliderTimer() {
  if (slideIntervalTimer) clearInterval(slideIntervalTimer);
  slideIntervalTimer = setInterval(() => {
    nextSlide();
  }, AUTO_SCROLL_DURATION);
  restartAdProgressBar();
}

// Touch swipe support for smooth mobile auto-scroll
function setupSliderTouch() {
  const container = document.getElementById("adSliderContainer");
  if (!container) return;

  let startX = 0;
  let endX = 0;

  container.addEventListener("touchstart", (e) => {
    startX = e.changedTouches[0].screenX;
  }, { passive: true });

  container.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].screenX;
    if (startX - endX > 45) {
      nextSlide();
      resetSliderTimer();
    } else if (endX - startX > 45) {
      prevSlide();
      resetSliderTimer();
    }
  }, { passive: true });
}

// Open active slide product in WhatsApp
function enquireActiveSlide(productId) {
  const all = getAllProducts();
  const p = all.find(item => item.id === productId) || all[0];
  const msg = `Hello Moldify! I am interested in inquiring about ${p.name} (${p.code}) featured in your homepage advertisement.`;
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}

// ==============================================================
// CATEGORY FILTERING & NAVIGATION
// ==============================================================
function getCategoryFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("category") || params.get("cat");
    if (!raw) return null;
    const decoded = decodeURIComponent(raw.replace(/\+/g, " ")).trim();
    const lower = decoded.toLowerCase();
    if (lower === "all") return "All";
    if (lower.includes("storage")) return "Kitchen Storage";
    if (lower.includes("lunch")) return "Lunch Boxes";
    if (lower.includes("tool") || lower.includes("accessories") || lower.includes("masala")) return "Kitchen Tools";
    if (lower.includes("living") || lower.includes("home") || lower.includes("drinkware") || lower.includes("tumbler") || lower.includes("bathroom") || lower.includes("utility")) return "Home Living";
    return decoded;
  } catch (e) {
    return null;
  }
}

function filterByCategory(cat, updateHistory = true, scroll = false) {
  const container = document.getElementById("productGrid");
  if (!container) {
    // If not on products page, navigate to products.html with this category parameter
    window.location.href = `products.html?cat=${encodeURIComponent(cat)}`;
    return;
  }

  currentCategory = cat;
  
  // Update pills active styling
  document.querySelectorAll(".category-filter-btn").forEach(btn => {
    const btnCat = btn.getAttribute("data-category");
    const isMatch = btnCat && (
      btnCat.toLowerCase() === cat.toLowerCase() ||
      (cat === "All" && btnCat === "All") ||
      (cat === "Kitchen Storage" && (btnCat === "Kitchen Storage" || btnCat === "Storage")) ||
      (cat === "Kitchen Tools" && (btnCat === "Kitchen Tools" || btnCat === "Tools")) ||
      (cat === "Home Living" && (btnCat === "Home Living" || btnCat === "Living"))
    );

    if (isMatch) {
      btn.className = "category-filter-btn px-4 py-2 rounded-full text-xs font-bold transition bg-brandNavy text-white shadow-xs";
    } else {
      btn.className = "category-filter-btn px-4 py-2 rounded-full text-xs font-bold transition bg-slate-100 text-slate-600 hover:bg-slate-200";
    }
  });

  if (updateHistory && window.history && window.history.replaceState) {
    const newUrl = cat === "All" 
      ? window.location.pathname 
      : `${window.location.pathname}?cat=${encodeURIComponent(cat)}`;
    window.history.replaceState({ category: cat }, "", newUrl);
  }

  renderProducts();

  if (scroll) {
    const productsSection = document.getElementById("products") || document.getElementById("productGrid");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  }
}

// ==============================================================
// CATEGORIES PAGE INTERACTION (categories.html)
// ==============================================================
function filterCategoriesPage(catId) {
  const tabs = document.querySelectorAll('.cat-page-tab');
  tabs.forEach(tab => {
    const tabKey = tab.getAttribute('data-cat-tab');
    if (tabKey === catId) {
      tab.className = "cat-page-tab px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold transition bg-[#071F4F] text-white shadow-xs flex items-center gap-2 cursor-pointer";
      const icon = tab.querySelector('.tab-icon');
      if (icon) {
        icon.classList.remove('text-slate-400');
        icon.classList.add('text-[#FF6900]');
      }
      const countBadge = tab.querySelector('.tab-badge');
      if (countBadge) {
        countBadge.className = "tab-badge ml-1 px-1.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-black";
      }
    } else {
      tab.className = "cat-page-tab px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold transition bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 flex items-center gap-2 cursor-pointer";
      const icon = tab.querySelector('.tab-icon');
      if (icon) {
        icon.classList.remove('text-[#FF6900]');
        icon.classList.add('text-slate-400');
      }
      const countBadge = tab.querySelector('.tab-badge');
      if (countBadge) {
        countBadge.className = "tab-badge ml-1 px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold";
      }
    }
  });

  const blocks = document.querySelectorAll('.category-block');
  const resetBanner = document.getElementById('catResetBanner');
  const catTitleSpan = document.getElementById('catFilterTitle');

  if (catId === 'all') {
    blocks.forEach(b => {
      b.classList.remove('hidden');
      b.style.opacity = '1';
    });
    if (resetBanner) resetBanner.classList.add('hidden');
  } else {
    let foundName = '';
    blocks.forEach(b => {
      const bCat = b.getAttribute('data-category');
      if (bCat === catId) {
        b.classList.remove('hidden');
        b.style.opacity = '1';
        foundName = b.querySelector('h2') ? b.querySelector('h2').innerText : '';
        b.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        b.classList.add('hidden');
      }
    });

    if (resetBanner && foundName) {
      if (catTitleSpan) catTitleSpan.innerText = foundName;
      resetBanner.classList.remove('hidden');
    }
  }

  // Update URL search or hash without reloading
  if (window.history && window.history.replaceState) {
    const newUrl = catId === 'all'
      ? window.location.pathname
      : `${window.location.pathname}?cat=${encodeURIComponent(catId)}`;
    window.history.replaceState({ cat: catId }, '', newUrl);
  }
}

function initCategoriesPage() {
  const container = document.getElementById("categoriesContainer");
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const rawCat = urlParams.get("cat") || urlParams.get("category");
  const hash = window.location.hash ? window.location.hash.replace('#', '').toLowerCase() : '';

  let targetCat = 'all';
  if (rawCat) {
    const lower = decodeURIComponent(rawCat.replace(/\+/g, ' ')).toLowerCase();
    if (lower.includes('storage')) targetCat = 'kitchen-storage';
    else if (lower.includes('lunch')) targetCat = 'lunch-boxes';
    else if (lower.includes('tool') || lower.includes('accessories') || lower.includes('masala')) targetCat = 'kitchen-tools';
    else if (lower.includes('living') || lower.includes('home') || lower.includes('drinkware') || lower.includes('tumbler')) targetCat = 'home-living';
  } else if (hash) {
    if (hash.includes('storage')) targetCat = 'kitchen-storage';
    else if (hash.includes('lunch')) targetCat = 'lunch-boxes';
    else if (hash.includes('tool')) targetCat = 'kitchen-tools';
    else if (hash.includes('living') || hash.includes('home')) targetCat = 'home-living';
  }

  if (targetCat !== 'all') {
    filterCategoriesPage(targetCat);
  }
}

function setCategory(cat) {
  filterByCategory(cat);
}

function handleSearch(val) {
  searchQuery = val;
  renderProducts();
}

function handleSort(val) {
  sortBy = val;
  renderProducts();
}

function setView(view) {
  currentView = view;
  const gridBtn = document.getElementById("viewGridBtn");
  const listBtn = document.getElementById("viewListBtn");
  if (gridBtn && listBtn) {
    if (view === "grid") {
      gridBtn.className = "p-1.5 rounded-full bg-white text-brandNavy shadow-xs";
      listBtn.className = "p-1.5 rounded-full text-slate-500 hover:text-slate-800";
    } else {
      gridBtn.className = "p-1.5 rounded-full text-slate-500 hover:text-slate-800";
      listBtn.className = "p-1.5 rounded-full bg-white text-brandNavy shadow-xs";
    }
  }
  renderProducts();
}

function resetFilters() {
  currentCategory = "All";
  searchQuery = "";
  sortBy = "featured";
  const searchInput = document.getElementById("searchInput");
  if (searchInput) searchInput.value = "";
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) sortSelect.value = "featured";
  filterByCategory("All");
}

// Toggle Wholesale Prices
function toggleWholesalePrices(forceState) {
  if (typeof forceState === "boolean") {
    showWholesalePrices = forceState;
  } else {
    showWholesalePrices = !showWholesalePrices;
  }

  const toggle = document.getElementById("wholesaleToggleCheckbox");
  if (toggle) toggle.checked = showWholesalePrices;

  const statusLabel = document.getElementById("wholesaleToggleStatus");
  if (statusLabel) {
    statusLabel.innerText = showWholesalePrices ? "Wholesale Rates Active" : "Show Wholesale Rates";
    statusLabel.className = showWholesalePrices ? "text-xs font-bold text-brandOrange select-none" : "text-xs font-semibold text-slate-600 select-none";
  }

  renderProducts();

  if (activeModalProduct) {
    updateModalCalculator();
  }
}

// ==============================================================
// BULK DISCOUNT CALCULATOR UTILITIES
// ==============================================================
function getTierDiscountPercent(qty) {
  if (qty >= 1000) return 0.15; // 15%
  if (qty >= 500) return 0.10;  // 10%
  if (qty >= 200) return 0.05;  // 5%
  return 0.00;
}

function calculateTierPrice(basePrice, qty) {
  const discount = getTierDiscountPercent(qty);
  return Math.round(basePrice * (1 - discount));
}

// ==============================================================
// PRODUCT CATALOG RENDERING
// ==============================================================
function renderProducts() {
  const container = document.getElementById("productGrid");
  if (!container) return;

  const allItems = getAllProducts();

  let filtered = allItems.filter(p => {
    // Robust category matching supporting both "Kitchen Storage" and "Storage"
    let matchesCat = false;
    if (!currentCategory || currentCategory === "All") {
      matchesCat = true;
    } else {
      const cur = currentCategory.toLowerCase().trim();
      const prodCat = (p.category || "").toLowerCase().trim();
      
      if (cur === prodCat) {
        matchesCat = true;
      } else if ((cur === "kitchen storage" || cur === "storage") && (prodCat === "kitchen storage" || prodCat === "storage")) {
        matchesCat = true;
      } else if ((cur === "kitchen tools" || cur === "tools") && (prodCat === "kitchen tools" || prodCat === "tools")) {
        matchesCat = true;
      } else if (cur.replace(/kitchen\s*/i, "") === prodCat.replace(/kitchen\s*/i, "")) {
        matchesCat = true;
      }
    }

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || 
      p.name.toLowerCase().includes(q) || 
      p.code.toLowerCase().includes(q) || 
      (p.category && p.category.toLowerCase().includes(q)) ||
      (p.highlight && p.highlight.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  // Sorting
  if (sortBy === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === "moq-low") {
    filtered.sort((a, b) => a.moq - b.moq);
  } else if (sortBy === "name-az" || sortBy === "nameAsc") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "name-za" || sortBy === "nameDesc") {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  }

  const countEl = document.getElementById("productCount");
  if (countEl) {
    countEl.innerText = (currentCategory && currentCategory !== "All")
      ? `Showing ${filtered.length} products in ${currentCategory}`
      : `Showing ${filtered.length} products`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center bg-white rounded-3xl border border-slate-200">
        <i class="fa-solid fa-box-open text-4xl text-slate-300 mb-3"></i>
        <h3 class="text-lg font-bold text-slate-800">No products found</h3>
        <p class="text-slate-500 text-xs mt-1">Try clearing your search terms or filters.</p>
        <button onclick="resetFilters()" class="mt-4 px-5 py-2 bg-brandNavy text-white font-semibold text-xs rounded-full hover:bg-brandOrange transition">
          Reset Filters
        </button>
      </div>
    `;
    return;
  }

  container.className = currentView === "grid" 
    ? "grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
    : "flex flex-col gap-4";

  container.innerHTML = filtered.map(p => {
    const tier500Price = calculateTierPrice(p.price, 500);
    const inCart = quoteCart.find(item => item.product.id === p.id);
    const isCustom = p.isCustom;

    if (currentView === "list") {
      return `
        <div class="product-card-luxury flex flex-col md:flex-row gap-5 items-center relative">
          ${isCustom ? `
            <button onclick="deleteCustomProduct(${p.id})" class="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition p-1 text-xs" title="Delete">
              <i class="fa-solid fa-trash"></i>
            </button>
          ` : ''}
          <div class="w-full md:w-48 h-48 flex-shrink-0 bg-[#F9FAFB] rounded-xl overflow-hidden relative border border-slate-100 flex items-center justify-center p-4 cursor-pointer" onclick="openProductModal(${p.id})">
            <img src="${p.image}" alt="${p.name}" class="w-full h-full object-contain mix-blend-multiply" loading="lazy" />
            <span class="absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-bold rounded-full bg-white/95 text-brandNavy shadow-xs border border-slate-200/50">${p.code}</span>
          </div>
          <div class="flex-grow w-full">
            <div class="flex items-center gap-2 mb-1">
              <span class="text-[10px] font-bold uppercase tracking-wider text-brandOrange">${p.category}</span>
              <span class="text-slate-300">•</span>
              <span class="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">${p.badge}</span>
            </div>
            <h3 class="text-base font-bold text-slate-900 mb-1 hover:text-brandOrange cursor-pointer transition-colors" onclick="openProductModal(${p.id})">${p.name}</h3>
            <p class="text-xs text-slate-500 mb-3">${p.highlight || ''}</p>
            
            ${showWholesalePrices ? `
              <div class="flex items-baseline gap-2 pt-2 border-t border-slate-100">
                <span class="text-xl font-black text-brandNavy font-heading">₹${p.price}</span>
                <span class="text-[11px] text-slate-400">/ unit (MOQ: ${p.moq} pcs)</span>
              </div>
            ` : ''}
          </div>

          <div class="flex flex-col sm:flex-row md:flex-col gap-2 w-full md:w-40 flex-shrink-0">
            <button onclick="openProductModal(${p.id})" class="w-full py-2 px-3 rounded-xl bg-brandNavy hover:bg-brandOrange text-white font-semibold text-xs transition flex items-center justify-center gap-1.5 shadow-xs">
              <i class="fa-regular fa-eye"></i> Quick View
            </button>
            <a href="https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('Hello Moldify! I would like to enquire about ' + p.name + ' (' + p.code + ')')}" target="_blank" class="w-full py-2 px-3 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white border border-emerald-200 font-semibold text-xs transition flex items-center justify-center gap-1.5">
              <i class="fa-brands fa-whatsapp text-sm"></i> WhatsApp
            </a>
            <button onclick="addToQuoteCart(${p.id}, ${p.moq})" class="w-full py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs transition flex items-center justify-center gap-1">
              <i class="fa-solid fa-cart-plus text-[10px]"></i> Quote
            </button>
          </div>
        </div>
      `;
    }

    // Default Minimal Grid Card (4 per row on desktop, 2 on mobile)
    return `
      <div class="product-card-luxury relative group flex flex-col justify-between">
        ${isCustom ? `
          <button onclick="deleteCustomProduct(${p.id})" class="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition p-1 text-xs z-20" title="Delete">
            <i class="fa-solid fa-trash"></i>
          </button>
        ` : ''}

        <!-- Image Container -->
        <div class="product-image-container" onclick="openProductModal(${p.id})">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          
          <!-- Top Badges -->
          <div class="absolute top-2.5 left-2.5 z-10">
            <span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-white/95 text-brandNavy border border-slate-200/50 shadow-xs">
              ${p.code}
            </span>
          </div>

          <div class="absolute top-2.5 right-2.5 z-10">
            <span class="px-2 py-0.5 text-[9px] font-bold rounded-full bg-orange-50 text-brandOrange border border-orange-100">
              ${p.badge}
            </span>
          </div>
        </div>

        <!-- Minimal Details -->
        <div class="mb-3">
          <div class="text-[10px] font-bold uppercase tracking-wider text-brandOrange mb-1">${p.category}</div>
          <h3 class="font-bold text-slate-900 text-sm leading-snug hover:text-brandOrange transition-colors cursor-pointer truncate" onclick="openProductModal(${p.id})" title="${p.name}">
            ${p.name}
          </h3>
          ${showWholesalePrices ? `
            <div class="mt-1 text-xs font-bold text-brandNavy font-heading">₹${p.price} <span class="text-[10px] text-slate-400 font-normal">/ MOQ: ${p.moq}</span></div>
          ` : ''}
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-1.5 pt-2 border-t border-slate-100">
          <button onclick="openProductModal(${p.id})" class="flex-1 py-2 px-2.5 rounded-xl bg-brandNavy hover:bg-brandOrange text-white font-semibold text-[11px] transition duration-200 flex items-center justify-center gap-1 shadow-xs">
            <i class="fa-regular fa-eye text-[10px]"></i> Quick View
          </button>
          
          <a href="https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('Hello Moldify! I would like to enquire about ' + p.name + ' (' + p.code + ')')}" target="_blank" class="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white border border-emerald-200 flex items-center justify-center text-xs transition" title="WhatsApp Enquiry">
            <i class="fa-brands fa-whatsapp"></i>
          </a>

          <button onclick="addToQuoteCart(${p.id}, ${p.moq})" class="w-8 h-8 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center text-[10px] transition" title="Add to Quote">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// ==============================================================
// PRODUCT DETAIL MODAL & RELATED PRODUCTS
// ==============================================================
let activeModalProduct = null;
let activeModalQty = 100;

function ensureProductModalExists() {
  let modal = document.getElementById("productModal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "productModal";
  modal.className = "fixed inset-0 z-50 hidden overflow-y-auto bg-slate-900/60 backdrop-blur-sm p-4 items-center justify-center";
  modal.setAttribute("onclick", "if (event.target === this) closeProductModal()");
  modal.innerHTML = `
    <div class="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
      <button onclick="closeProductModal()" class="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition" aria-label="Close modal">
        <i class="fa-solid fa-xmark text-sm"></i>
      </button>
      <div class="overflow-y-auto p-6 sm:p-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-8">
          <div>
            <div class="w-full h-80 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-6 overflow-hidden relative mb-4">
              <img id="modalImage" src="" alt="Product" class="max-w-full max-h-full object-contain mix-blend-multiply transition duration-300" />
            </div>
            <div id="modalHighlight" class="text-xs text-center font-bold text-slate-500"></div>
          </div>
          <div>
            <div class="flex items-center gap-2 mb-3 flex-wrap">
              <span id="modalCategory" class="px-3 py-1 text-[11px] font-bold rounded-full bg-slate-100 text-brandNavy"></span>
              <span id="modalCode" class="text-xs font-bold text-slate-400"></span>
              <span id="modalBadge" class="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-orange-100 text-brandOrange"></span>
            </div>
            <h3 id="modalTitle" class="text-2xl font-black font-heading text-brandNavy mb-2"></h3>
            <p id="modalDescription" class="text-xs text-slate-600 leading-relaxed mb-4"></p>
            <div class="mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <h4 class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">Specifications</h4>
              <div id="modalSpecs" class="space-y-1.5 text-xs text-slate-700"></div>
            </div>
            <div id="modalPricingSection" class="hidden mb-6 p-4 rounded-2xl bg-orange-50/50 border border-brandOrange/20">
              <div class="flex items-center justify-between mb-3">
                <div>
                  <span class="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">Wholesale Rate</span>
                  <div class="flex items-baseline gap-2">
                    <span id="modalActiveUnitPrice" class="text-2xl font-black text-brandNavy">&#8377;0</span>
                    <span id="modalBasePrice" class="text-xs text-slate-400 line-through">&#8377;0</span>
                  </div>
                </div>
                <div class="flex items-center border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs">
                  <button onclick="stepModalQty(-1)" class="px-3 py-1 hover:bg-slate-100 text-slate-600 font-bold text-xs">-</button>
                  <input type="number" id="modalQtyInput" onchange="updateModalQty(this.value)" class="w-16 text-center text-xs font-bold border-0 focus:outline-none" />
                  <button onclick="stepModalQty(1)" class="px-3 py-1 hover:bg-slate-100 text-slate-600 font-bold text-xs">+</button>
                </div>
              </div>
              <div class="flex items-center justify-between text-xs">
                <span id="modalDiscountTag" class="text-[11px] text-emerald-600 font-semibold"></span>
                <span class="text-slate-600">Total: <strong id="modalTotalAmount" class="text-brandNavy">&#8377;0</strong></span>
              </div>
            </div>
            <div id="modalUnpricedNotice" class="mb-6 p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <span class="text-[11px] font-bold text-brandOrange uppercase tracking-wider block">Direct Manufacturer Supply</span>
                <span class="text-xs text-slate-600">Pan-India retail &amp; wholesale dispatch available</span>
              </div>
              <button onclick="toggleWholesalePrices(true)" class="text-xs font-semibold text-brandOrange hover:underline flex items-center gap-1">
                <i class="fa-solid fa-lock-open text-[10px]"></i> View Rates
              </button>
            </div>
            <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
              <a id="modalWhatsAppBtn" href="#" target="_blank" class="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center justify-center gap-2 shadow-sm">
                <i class="fa-brands fa-whatsapp text-sm"></i>
                <span>Enquire on WhatsApp</span>
              </a>
              <button onclick="addModalItemToQuote()" class="py-3 px-4 rounded-xl bg-brandNavy hover:bg-brandOrange text-white font-bold text-xs transition flex items-center justify-center gap-2">
                <i class="fa-solid fa-cart-plus text-xs"></i>
                <span>Add to Quote Cart</span>
              </button>
              <a id="modalFullDetailsLink" href="#" class="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-brandNavy font-bold text-xs transition flex items-center justify-center gap-1.5">
                <i class="fa-solid fa-up-right-from-square text-[11px]"></i>
                <span>Details</span>
              </a>
            </div>
          </div>
        </div>
        <div class="border-t border-slate-100 pt-6">
          <h4 class="text-xs font-bold uppercase tracking-wider text-brandNavy mb-4">Related Essentials</h4>
          <div id="modalRelatedProducts" class="grid grid-cols-2 sm:grid-cols-4 gap-4"></div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  return modal;
}

function openProductModal(productId) {
  const all = getAllProducts();
  const product = all.find(p => Number(p.id) === Number(productId));
  if (!product) return;
  activeModalProduct = product;
  activeModalQty = product.moq || 1;

  const modal = ensureProductModalExists();
  if (!modal) return;

  const fullDetailsLink = document.getElementById("modalFullDetailsLink");
  if (fullDetailsLink) {
    fullDetailsLink.href = `product-detail.html?id=${product.id}`;
  }

  const modalImg = document.getElementById("modalImage");
  if (modalImg) {
    modalImg.src = product.image;
    modalImg.alt = product.name;
  }
  
  const modalCode = document.getElementById("modalCode");
  if (modalCode) modalCode.innerText = product.code;

  const modalBadge = document.getElementById("modalBadge");
  if (modalBadge) modalBadge.innerText = product.badge;

  const modalCategory = document.getElementById("modalCategory");
  if (modalCategory) modalCategory.innerText = product.category;

  const modalTitle = document.getElementById("modalTitle");
  if (modalTitle) modalTitle.innerText = product.name;

  const modalDesc = document.getElementById("modalDescription");
  if (modalDesc) modalDesc.innerText = product.description;

  const modalHighlight = document.getElementById("modalHighlight");
  if (modalHighlight) modalHighlight.innerText = product.highlight || '';

  // Specs Table
  const specsContainer = document.getElementById("modalSpecs");
  if (specsContainer) {
    if (product.specs) {
      specsContainer.innerHTML = Object.entries(product.specs).map(([k, v]) => `
        <div class="flex py-1.5 border-b border-slate-100 text-xs">
          <span class="w-1/3 text-slate-400 font-medium">${k}</span>
          <span class="w-2/3 text-slate-800 font-semibold">${v}</span>
        </div>
      `).join("");
    } else {
      specsContainer.innerHTML = `<div class="text-xs text-slate-500">Standard Moldify Specification</div>`;
    }
  }

  // Related Products (Same category, excluding current)
  const relatedContainer = document.getElementById("modalRelatedProducts");
  if (relatedContainer) {
    const related = all.filter(item => {
      const pCat = (product.category || "").toLowerCase().replace(/kitchen\s*/i, "").trim();
      const iCat = (item.category || "").toLowerCase().replace(/kitchen\s*/i, "").trim();
      return (pCat === iCat || item.category === product.category) && item.id !== product.id;
    }).slice(0, 4);
    if (related.length > 0) {
      relatedContainer.innerHTML = related.map(rel => `
        <div onclick="openProductModal(${rel.id})" class="p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-brandOrange cursor-pointer transition flex items-center gap-2.5 group">
          <div class="w-10 h-10 rounded-lg bg-white p-1 flex-shrink-0 flex items-center justify-center border border-slate-100">
            <img src="${rel.image}" alt="${rel.name}" class="max-h-full max-w-full object-contain mix-blend-multiply" />
          </div>
          <div class="min-w-0 flex-grow">
            <div class="text-[10px] font-bold text-brandOrange">${rel.code}</div>
            <div class="text-xs font-semibold text-slate-800 truncate group-hover:text-brandOrange transition-colors">${rel.name}</div>
          </div>
        </div>
      `).join("");
    } else {
      relatedContainer.innerHTML = `<div class="text-xs text-slate-400">No related items in this collection.</div>`;
    }
  }

  updateModalCalculator();

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
}

function closeProductModal() {
  const modal = document.getElementById("productModal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
}

function updateModalQty(newQty) {
  if (!activeModalProduct) return;
  const min = activeModalProduct.moq;
  let parsed = parseInt(newQty, 10);
  if (isNaN(parsed) || parsed < min) {
    parsed = min;
  }
  activeModalQty = parsed;
  updateModalCalculator();
}

function stepModalQty(amount) {
  if (!activeModalProduct) return;
  const current = activeModalQty;
  const step = activeModalProduct.moq >= 100 ? 50 : 24;
  let next = current + (amount * step);
  if (next < activeModalProduct.moq) next = activeModalProduct.moq;
  activeModalQty = next;
  updateModalCalculator();
}

function updateModalCalculator() {
  if (!activeModalProduct) return;
  const qtyInput = document.getElementById("modalQtyInput");
  if (qtyInput) qtyInput.value = activeModalQty;

  const basePrice = activeModalProduct.price;
  const tierPrice = calculateTierPrice(basePrice, activeModalQty);
  const discountPercent = getTierDiscountPercent(activeModalQty) * 100;
  const totalAmount = tierPrice * activeModalQty;
  const savings = (basePrice - tierPrice) * activeModalQty;

  const basePriceEl = document.getElementById("modalBasePrice");
  if (basePriceEl) basePriceEl.innerText = `₹${basePrice}`;

  const unitPriceEl = document.getElementById("modalActiveUnitPrice");
  if (unitPriceEl) unitPriceEl.innerText = `₹${tierPrice}`;

  const totalAmountEl = document.getElementById("modalTotalAmount");
  if (totalAmountEl) totalAmountEl.innerText = `₹${totalAmount.toLocaleString('en-IN')}`;
  
  const discountTag = document.getElementById("modalDiscountTag");
  if (discountTag) {
    if (discountPercent > 0) {
      discountTag.innerText = `${discountPercent}% Bulk Tier Applied (Save ₹${savings.toLocaleString('en-IN')})`;
      discountTag.className = "text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded border border-emerald-200 inline-block";
    } else {
      discountTag.innerText = `Standard MOQ Pricing`;
      discountTag.className = "text-xs font-medium text-slate-500 inline-block";
    }
  }

  // Update Modal WhatsApp Link
  const modalWaBtn = document.getElementById("modalWhatsAppBtn");
  if (modalWaBtn) {
    const waMsg = showWholesalePrices 
      ? `Hello Moldify! I would like to inquire/order for:\n- Product: ${activeModalProduct.name} (${activeModalProduct.code})\n- Quantity: ${activeModalQty} units\n- Quoted Unit Rate: ₹${tierPrice}\n- Estimated Value: ₹${totalAmount.toLocaleString('en-IN')}\n\nPlease share GST proforma and delivery timeline.`
      : `Hello Moldify! I would like to enquire about ${activeModalProduct.name} (${activeModalProduct.code}). Please share product specifications, catalogue, and availability.`;
    modalWaBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(waMsg)}`;
  }

  // Toggle Pricing Section
  const pricingSection = document.getElementById("modalPricingSection");
  const unpricedNotice = document.getElementById("modalUnpricedNotice");
  if (pricingSection && unpricedNotice) {
    if (showWholesalePrices) {
      pricingSection.classList.remove("hidden");
      unpricedNotice.classList.add("hidden");
    } else {
      pricingSection.classList.add("hidden");
      unpricedNotice.classList.remove("hidden");
    }
  }
}

function addModalItemToQuote() {
  if (!activeModalProduct) return;
  addToQuoteCart(activeModalProduct.id, activeModalQty);
  closeProductModal();
}

// ==============================================================
// QUOTE DRAWER FUNCTIONS
// ==============================================================
function loadCart() {
  try {
    const saved = localStorage.getItem("moldify_quote_cart");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        const all = getAllProducts();
        quoteCart = parsed
          .filter(item => item && item.product && item.product.id != null)
          .map(item => {
            const latest = all.find(p => Number(p.id) === Number(item.product.id));
            return {
              product: latest || item.product,
              quantity: item.quantity
            };
          });
      } else {
        quoteCart = [];
      }
    }
  } catch (e) {
    quoteCart = [];
  }
  updateCartBadge();
}

function saveCart() {
  try {
    localStorage.setItem("moldify_quote_cart", JSON.stringify(quoteCart));
  } catch (e) {
    // Ignore storage quota errors so UI still updates
  }
  updateCartBadge();
  renderQuoteDrawer();
  if (document.getElementById("cartPageItems")) {
    renderCartPage();
  }
}

function addToQuoteCart(productId, qty) {
  const all = getAllProducts();
  const product = all.find(p => Number(p.id) === Number(productId));
  if (!product) return;

  const safeQty = Math.max(1, parseInt(qty, 10) || product.moq || 1);
  const existingIndex = quoteCart.findIndex(item => Number(item.product.id) === Number(productId));
  if (existingIndex > -1) {
    quoteCart[existingIndex].quantity = (Number(quoteCart[existingIndex].quantity) || 0) + safeQty;
  } else {
    quoteCart.push({
      product: product,
      quantity: safeQty
    });
  }

  saveCart();
  showToast(`Added ${product.code} (${safeQty} units) to your Quote Cart!`);
}

function updateQuoteItemQty(productId, newQty) {
  const item = quoteCart.find(i => Number(i.product.id) === Number(productId));
  if (!item) return;

  const min = item.product.moq || 1;
  let parsed = parseInt(newQty, 10);
  if (isNaN(parsed) || parsed < min) {
    parsed = min;
  }
  item.quantity = parsed;
  saveCart();
}

function stepQuoteItemQty(productId, delta) {
  const item = quoteCart.find(i => Number(i.product.id) === Number(productId));
  if (!item) return;
  const min = item.product.moq || 1;
  const step = min >= 100 ? 50 : 20;
  let next = item.quantity + (delta * step);
  if (next < min) next = min;
  item.quantity = next;
  saveCart();
}

function removeFromQuoteCart(productId) {
  quoteCart = quoteCart.filter(item => Number(item.product.id) !== Number(productId));
  saveCart();
  showToast("Item removed from Quote Cart.");
}

function clearQuoteCart() {
  if (quoteCart.length === 0) return;
  if (confirm("Are you sure you want to clear your Quote Cart?")) {
    quoteCart = [];
    saveCart();
    showToast("Quote Cart cleared.");
  }
}

function updateCartBadge() {
  const count = quoteCart.reduce((sum, item) => sum + (item.quantity > 0 ? 1 : 0), 0);

  const navBadge = document.getElementById("navQuoteBadge");
  if (navBadge) {
    navBadge.innerText = count;
  }

  const badge = document.getElementById("cartCountBadge");
  if (badge) {
    badge.innerText = count;
    badge.className = count > 0 
      ? "absolute -top-1 -right-1 w-5 h-5 rounded-full bg-brandOrange text-white font-bold text-[10px] flex items-center justify-center shadow-xs"
      : "absolute -top-1 -right-1 w-5 h-5 rounded-full bg-slate-300 text-white font-bold text-[10px] flex items-center justify-center shadow-xs";
  }

  const drawerBadge = document.getElementById("drawerCountBadge");
  if (drawerBadge) drawerBadge.innerText = `${count} items`;
}

function toggleQuoteDrawer() {
  const drawer = document.getElementById("quoteDrawer");
  if (!drawer) return;
  const isClosed = drawer.classList.contains("translate-x-full");
  if (isClosed) {
    drawer.classList.remove("translate-x-full");
    renderQuoteDrawer();
    document.body.classList.add("overflow-hidden");
  } else {
    drawer.classList.add("translate-x-full");
    document.body.classList.remove("overflow-hidden");
  }
}

function renderQuoteDrawer() {
  const listContainer = document.getElementById("quoteDrawerItems");
  if (!listContainer) return;

  if (quoteCart.length === 0) {
    listContainer.innerHTML = `
      <div class="py-16 text-center text-slate-400">
        <i class="fa-solid fa-clipboard-list text-4xl mb-3 text-slate-300"></i>
        <h4 class="font-bold text-slate-700 text-base">Your Quote List is Empty</h4>
        <p class="text-xs text-slate-500 mt-1 max-w-xs mx-auto">Add products from the catalogue to request a consolidated wholesale quote.</p>
        <a href="products.html" onclick="toggleQuoteDrawer()" class="inline-block mt-4 px-5 py-2.5 rounded-full bg-brandNavy text-white font-semibold text-xs hover:bg-brandOrange transition">
          Browse Collection
        </a>
      </div>
    `;
    const subEl = document.getElementById("quoteCartSubtotal");
    if (subEl) subEl.innerText = "₹0";
    return;
  }

  let grandTotal = 0;
  let totalUnits = 0;

  listContainer.innerHTML = quoteCart.map(item => {
    const p = item.product;
    const qty = item.quantity;
    const unitPrice = calculateTierPrice(p.price, qty);
    const lineTotal = unitPrice * qty;
    grandTotal += lineTotal;
    totalUnits += qty;

    return `
      <div class="p-3.5 rounded-2xl bg-white border border-slate-100 shadow-xs flex gap-3 items-center relative">
        <button onclick="removeFromQuoteCart(${p.id})" class="absolute top-2 right-2 text-slate-300 hover:text-red-500 transition p-1 text-xs" title="Remove">
          <i class="fa-solid fa-xmark"></i>
        </button>
        <div class="w-14 h-14 rounded-xl bg-[#F9FAFB] p-2 flex-shrink-0 flex items-center justify-center border border-slate-100">
          <img src="${p.image}" alt="${p.name}" class="max-h-full max-w-full object-contain mix-blend-multiply" />
        </div>
        <div class="flex-grow min-w-0 pr-4">
          <div class="text-[10px] font-bold uppercase tracking-wider text-brandOrange">${p.code}</div>
          <h4 class="text-xs font-bold text-slate-900 truncate">${p.name}</h4>
          <div class="text-[11px] text-slate-500 mt-0.5">Rate: ₹${unitPrice} / pc</div>
          
          <div class="flex items-center gap-2 mt-2">
            <div class="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 overflow-hidden">
              <button onclick="stepQuoteItemQty(${p.id}, -1)" class="px-2 py-1 hover:bg-slate-200 text-slate-600 text-xs transition">-</button>
              <input type="number" value="${qty}" min="${p.moq}" onchange="updateQuoteItemQty(${p.id}, this.value)" class="w-14 text-center text-xs font-bold bg-transparent border-0 focus:outline-none" />
              <button onclick="stepQuoteItemQty(${p.id}, 1)" class="px-2 py-1 hover:bg-slate-200 text-slate-600 text-xs transition">+</button>
            </div>
            <span class="text-xs font-bold text-brandNavy font-heading ml-auto">₹${lineTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const subEl = document.getElementById("quoteCartSubtotal");
  if (subEl) subEl.innerText = `₹${grandTotal.toLocaleString('en-IN')}`;
}

function sendQuoteViaWhatsApp() {
  if (quoteCart.length === 0) {
    showToast("Your quote list is empty! Please add products first.");
    return;
  }

  let msg = `*📋 MOLDIFY - WHOLESALE ENQUIRY / ORDER LIST*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `Date: ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  let grandTotal = 0;
  let totalUnits = 0;

  quoteCart.forEach((item, idx) => {
    const p = item.product;
    const qty = item.quantity;
    const unitPrice = calculateTierPrice(p.price, qty);
    const lineTotal = unitPrice * qty;
    grandTotal += lineTotal;
    totalUnits += qty;

    msg += `*${idx + 1}. ${p.name} (${p.code})*\n`;
    msg += `   • Category: ${p.category}\n`;
    msg += `   • Quantity: ${qty} units (MOQ: ${p.moq})\n`;
    msg += `   • Quoted Rate: ₹${unitPrice} / pc\n`;
    msg += `   • Total: ₹${lineTotal.toLocaleString('en-IN')}\n\n`;
  });

  msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `📦 *Total Quantity:* ${totalUnits} units across ${quoteCart.length} lines\n`;
  msg += `💰 *Estimated Value:* ₹${grandTotal.toLocaleString('en-IN')} (Ex-Factory)\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `_Please generate official GST Proforma Invoice and share dispatch schedule._`;

  const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank");
}

function printProformaQuotation() {
  if (quoteCart.length === 0) {
    showToast("Add products to quote drawer before generating invoice.");
    return;
  }

  const printArea = document.getElementById("printableQuotation");
  if (!printArea) return;

  let grandTotal = 0;
  let totalQty = 0;

  const rows = quoteCart.map((item, idx) => {
    const p = item.product;
    const qty = item.quantity;
    const unitPrice = calculateTierPrice(p.price, qty);
    const lineTotal = unitPrice * qty;
    grandTotal += lineTotal;
    totalQty += qty;

    return `
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 10px; font-size: 12px;">${idx + 1}</td>
        <td style="padding: 10px;">
          <strong style="font-size: 13px; color: #0f172a;">${p.name}</strong><br/>
          <span style="font-size: 11px; color: #64748b;">Code: ${p.code} | Cat: ${p.category}</span>
        </td>
        <td style="padding: 10px; text-align: center; font-size: 12px;">${qty} pcs</td>
        <td style="padding: 10px; text-align: right; font-size: 12px;">₹${unitPrice}</td>
        <td style="padding: 10px; text-align: right; font-size: 13px; font-weight: bold;">₹${lineTotal.toLocaleString('en-IN')}</td>
      </tr>
    `;
  }).join("");

  const invoiceNo = `MLD-${Date.now().toString().slice(-6)}`;
  const dateStr = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  printArea.innerHTML = `
    <div style="max-width: 800px; margin: 0 auto; font-family: 'Plus Jakarta Sans', Arial, sans-serif; color: #1e293b;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #10264B; padding-bottom: 20px; margin-bottom: 24px;">
        <div>
          <h1 style="margin: 0; font-size: 26px; color: #10264B; font-weight: 900;">MOLDIFY</h1>
          <p style="margin: 4px 0 0; font-size: 13px; color: #64748b;">Kitchenware, Airtight Storage &amp; Household Essentials</p>
          <p style="margin: 2px 0 0; font-size: 12px; color: #475569;">Customer Care: ${DISPLAY_PHONE} | contact@moldify.in</p>
        </div>
        <div style="text-align: right;">
          <span style="display: inline-block; padding: 4px 10px; background: #FFF2E6; color: #FF7100; font-size: 11px; font-weight: bold; border-radius: 4px; text-transform: uppercase;">Proforma Quotation</span>
          <div style="font-size: 12px; color: #475569; margin-top: 6px;">Invoice No: <strong>${invoiceNo}</strong></div>
          <div style="font-size: 12px; color: #475569;">Date: ${dateStr}</div>
        </div>
      </div>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <thead>
          <tr style="background: #f8fafc; border-bottom: 2px solid #e2e8f0; font-size: 12px; color: #475569;">
            <th style="padding: 10px; text-align: left;">#</th>
            <th style="padding: 10px; text-align: left;">Item Description</th>
            <th style="padding: 10px; text-align: center;">Quantity</th>
            <th style="padding: 10px; text-align: right;">Unit Rate (Ex-Factory)</th>
            <th style="padding: 10px; text-align: right;">Amount (INR)</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
        <tfoot>
          <tr style="border-top: 2px solid #10264B; background: #f8fafc;">
            <td colspan="2" style="padding: 14px 10px; font-weight: bold; font-size: 14px; color: #10264B;">Consolidated Ex-Factory Total</td>
            <td style="padding: 14px 10px; text-align: center; font-weight: bold; font-size: 13px;">${totalQty} pcs</td>
            <td style="padding: 14px 10px;"></td>
            <td style="padding: 14px 10px; text-align: right; font-size: 16px; font-weight: 900; color: #10264B;">₹${grandTotal.toLocaleString('en-IN')}</td>
          </tr>
        </tfoot>
      </table>

      <div style="background: #f8fafc; padding: 14px; border-radius: 8px; font-size: 11px; color: #64748b; line-height: 1.6;">
        <strong>Terms &amp; Dispatch Information:</strong><br/>
        1. <strong>Production:</strong> 100% Virgin Food-Grade Polymers (BPA Free).<br/>
        2. <strong>Dispatch Hub:</strong> Gujarat, India (Pan-India delivery in 24–48 hours).<br/>
        3. <strong>Confirmation:</strong> Confirm this proforma order by WhatsApp to <strong>${DISPLAY_PHONE}</strong>.
      </div>
    </div>
  `;

  window.print();
}

// ==============================================================
// ADD PRODUCT & RFQ HANDLERS
// ==============================================================
function openAddProductModal() {
  const modal = document.getElementById("addProductModal");
  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
  }
}

function closeAddProductModal() {
  const modal = document.getElementById("addProductModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
  }
}

function handleAddProductSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.productName.value.trim();
  const category = form.productCategory.value;
  const price = parseFloat(form.productPrice.value);
  const mrp = parseFloat(form.productMrp.value) || Math.round(price * 2.2);
  const moq = parseInt(form.productMoq.value, 10) || 50;
  const badge = form.productBadge.value.trim() || "New";
  const highlight = form.productHighlight.value.trim() || "Premium Moldify Essential";
  const description = form.productDesc.value.trim() || "Manufactured with food-safe virgin polymers.";
  
  const fileInput = form.productImageFile;
  const urlInput = form.productImageUrl.value.trim();

  function proceedWithImage(imgSrc) {
    const nextId = Date.now();
    const count = getAllProducts().length + 1;
    const code = `MLD-${count < 10 ? '0' + count : count}`;

    const newProd = {
      id: nextId,
      code: code,
      name: name,
      category: category,
      price: price,
      mrp: mrp,
      moq: moq,
      image: imgSrc,
      badge: badge,
      highlight: highlight,
      description: description,
      isCustom: true,
      specs: {
        "Material": "100% Virgin Food-Grade Polymer",
        "Manufacturing": "Moldify Precision Injection Tooling",
        "Carton Standard": `${moq} Units / Master Carton`,
        "Safety": "BPA Free & Non-Toxic"
      }
    };

    customProducts.push(newProd);
    saveCustomProducts();
    closeAddProductModal();
    form.reset();
    showToast(`${name} added to catalogue!`);
  }

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(evt) {
      proceedWithImage(evt.target.result);
    };
    reader.readAsDataURL(fileInput.files[0]);
  } else if (urlInput) {
    proceedWithImage(urlInput);
  } else {
    proceedWithImage("extracted_images/product_01.png");
  }
}

function deleteCustomProduct(id) {
  if (confirm("Are you sure you want to delete this custom product?")) {
    customProducts = customProducts.filter(p => p.id !== id);
    saveCustomProducts();
    showToast("Product removed.");
  }
}

function handleRfqSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.rfqName ? form.rfqName.value.trim() : "";
  const phone = form.rfqPhone ? form.rfqPhone.value.trim() : "";
  const city = form.rfqCity ? form.rfqCity.value.trim() : "";
  const product = form.rfqProduct ? form.rfqProduct.value : "";
  const message = form.rfqMessage ? form.rfqMessage.value.trim() : "";

  let msg = `*✨ PRODUCT ENQUIRY - MOLDIFY*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `👤 *Name:* ${name}\n`;
  msg += `📞 *Phone / WhatsApp:* ${phone}\n`;
  if (city) msg += `📍 *City:* ${city}\n`;
  if (product) msg += `📦 *Product:* ${product}\n`;
  if (message) msg += `📝 *Message:* ${message}\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `_Please share product specifications, pricing and availability._`;

  const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank");

  form.reset();
  showToast("Opening WhatsApp with your enquiry...");
}

function toggleMobileMenu() {
  const menu = document.getElementById("mobileMenu");
  if (menu) {
    menu.classList.toggle("hidden");
  }
}

// Toast Notifications
let moldifyToastTimer = null;
function showToast(message) {
  let toast = document.getElementById("moldifyToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "moldifyToast";
    toast.className = "fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-[#071F4F] text-white text-xs font-semibold shadow-2xl flex items-center gap-2.5 transition-all duration-300 opacity-0 pointer-events-none transform translate-y-3";
    document.body.appendChild(toast);
  }

  if (moldifyToastTimer) clearTimeout(moldifyToastTimer);

  toast.innerHTML = `<i class="fa-solid fa-circle-check text-[#FF6900]"></i> <span>${message}</span>`;
  toast.classList.remove("hidden", "opacity-0", "pointer-events-none", "translate-y-3");
  toast.classList.add("flex", "opacity-100", "translate-y-0");

  moldifyToastTimer = setTimeout(() => {
    toast.classList.remove("opacity-100", "translate-y-0");
    toast.classList.add("opacity-0", "pointer-events-none", "translate-y-3");
    setTimeout(() => {
      toast.classList.add("hidden");
    }, 300);
  }, 3200);
}

// ==============================================================
// INITIALIZATION ON DOM READY
// ==============================================================
document.addEventListener("DOMContentLoaded", () => {
  loadCustomProducts();
  loadCart();
  loadWishlist();

  // Multi-page specific view loaders
  if (document.getElementById("productDetailContainer")) {
    loadProductDetailPage();
  }
  if (document.getElementById("wishlistGrid")) {
    renderWishlistPage();
  }
  if (document.getElementById("bestSellersGrid")) {
    renderBestSellersPage();
  }
  if (document.getElementById("newArrivalsGrid")) {
    renderNewArrivalsPage();
  }
  if (document.getElementById("cartPageItems")) {
    renderCartPage();
  }

  // URL query parameter category & search filter handler
  const urlCat = getCategoryFromUrl();
  const urlParams = new URLSearchParams(window.location.search);
  const urlSearch = urlParams.get("search") || urlParams.get("q");
  if (urlSearch) {
    searchQuery = decodeURIComponent(urlSearch.replace(/\+/g, " ")).trim();
    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.value = searchQuery;
  }

  if (urlCat) {
    filterByCategory(urlCat, false, false);
  } else {
    renderProducts();
  }

  // Categories page interaction initialization
  initCategoriesPage();

  // Initialize Animated Advertisement Slider with Continuous Auto-Scroll
  renderSlideContent();
  resetSliderTimer();
  setupSliderTouch();

  // Hide page loader with smooth fade-out
  const loader = document.getElementById("pageLoader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("fade-out");
    }, 400);
  }

  // Search input listener
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => handleSearch(e.target.value));
  }

  // Sort select listener
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => handleSort(e.target.value));
  }

  // Esc key closes modals & drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductModal();
      closeAddProductModal();
      const drawer = document.getElementById("quoteDrawer");
      if (drawer && !drawer.classList.contains("translate-x-full")) {
        toggleQuoteDrawer();
      }
    }
  });
});


// ==============================================================
// WISHLIST MANAGEMENT (LOCAL STORAGE)
// ==============================================================
let wishlist = [];

function loadWishlist() {
  try {
    const saved = localStorage.getItem("moldify_wishlist");
    wishlist = saved ? JSON.parse(saved) : [];
  } catch (e) {
    wishlist = [];
  }
  updateWishlistBadge();
}

function saveWishlist() {
  localStorage.setItem("moldify_wishlist", JSON.stringify(wishlist));
  updateWishlistBadge();
}

function isWishlisted(productId) {
  return wishlist.some(id => Number(id) === Number(productId));
}

function toggleWishlist(productId, e) {
  if (e) {
    e.stopPropagation();
    e.preventDefault();
  }
  const id = Number(productId);
  const idx = wishlist.indexOf(id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast("Removed from Wishlist");
  } else {
    wishlist.push(id);
    showToast("Added to Wishlist");
  }
  saveWishlist();

  // Re-render any visible wishlist buttons
  document.querySelectorAll(`[data-wishlist-id="${id}"]`).forEach(btn => {
    if (isWishlisted(id)) {
      btn.innerHTML = '<i class="fa-solid fa-heart text-rose-500"></i>';
    } else {
      btn.innerHTML = '<i class="fa-regular fa-heart text-slate-400"></i>';
    }
  });

  // If on wishlist page, re-render
  if (document.getElementById("wishlistGrid")) {
    renderWishlistPage();
  }
}

function updateWishlistBadge() {
  const badge = document.getElementById("wishlistCountBadge");
  if (badge) {
    badge.innerText = wishlist.length;
    if (wishlist.length > 0) {
      badge.classList.remove("hidden");
    }
  }
}

function renderWishlistPage() {
  const container = document.getElementById("wishlistGrid");
  const countEl = document.getElementById("wishlistCountTitle");
  if (!container) return;

  const all = getAllProducts();
  const wishlistedItems = all.filter(p => wishlist.includes(p.id));

  if (countEl) {
    countEl.innerText = `Showing ${wishlistedItems.length} Saved Item${wishlistedItems.length === 1 ? '' : 's'}`;
  }

  if (wishlistedItems.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-20 text-center bg-white rounded-3xl border border-slate-200">
        <i class="fa-regular fa-heart text-5xl text-slate-300 mb-4 block"></i>
        <h3 class="text-xl font-bold font-heading text-brandNavy mb-2">Your Wishlist is Empty</h3>
        <p class="text-xs text-slate-500 max-w-sm mx-auto mb-6">Explore our curated collections of airtight storage, lunchboxes, and kitchen essentials to save your favourites.</p>
        <a href="products.html" class="px-6 py-3 rounded-full bg-brandNavy hover:bg-brandOrange text-white font-bold text-xs uppercase tracking-wider transition shadow-sm inline-flex items-center gap-2">
          <span>Explore Products</span>
          <i class="fa-solid fa-arrow-right text-xs"></i>
        </a>
      </div>
    `;
    return;
  }

  container.className = "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6";
  container.innerHTML = wishlistedItems.map(p => renderSingleProductCard(p)).join("");
}

// ==============================================================
// REUSABLE PRODUCT CARD RENDERER
// ==============================================================
function renderSingleProductCard(p) {
  const isWished = isWishlisted(p.id);
  const isCustom = p.isCustom;
  const isNew = p.isNewLaunch || (p.badge && p.badge.includes("NEW"));

  return `
    <div class="product-card-luxury relative group flex flex-col justify-between">
      ${isCustom ? `
        <button onclick="deleteCustomProduct(${p.id})" class="absolute top-2.5 right-10 text-slate-300 hover:text-red-500 transition p-1 text-xs z-20" title="Delete">
          <i class="fa-solid fa-trash"></i>
        </button>
      ` : ''}

      <!-- Wishlist Heart Button -->
      <button onclick="toggleWishlist(${p.id}, event)" data-wishlist-id="${p.id}" class="absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-500 shadow-xs flex items-center justify-center transition border border-slate-200/60" title="Add to Wishlist">
        ${isWished ? '<i class="fa-solid fa-heart text-rose-500"></i>' : '<i class="fa-regular fa-heart text-slate-400"></i>'}
      </button>

      <!-- Image Container -->
      <a href="product-detail.html?id=${p.id}" class="product-image-container block">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        
        <!-- Top Left Code Badge -->
        <div class="absolute top-2.5 left-2.5 z-10">
          <span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-white/95 text-brandNavy border border-slate-200/50 shadow-xs">
            ${p.code}
          </span>
        </div>

        <!-- New Launch Tag -->
        ${isNew ? `
          <div class="absolute bottom-2.5 left-2.5 z-10">
            <span class="px-2 py-0.5 text-[9px] font-black rounded-full bg-brandOrange text-white shadow-xs uppercase tracking-wider">
              NEW LAUNCH
            </span>
          </div>
        ` : ''}
      </a>

      <!-- Product Details -->
      <div class="mb-3">
        <div class="text-[10px] font-bold uppercase tracking-wider text-brandOrange mb-1">${p.category}</div>
        <h3 class="font-bold text-slate-900 text-sm leading-snug hover:text-brandOrange transition-colors cursor-pointer truncate">
          <a href="product-detail.html?id=${p.id}" title="${p.name}">${p.name}</a>
        </h3>
        ${showWholesalePrices ? `
          <div class="mt-1 text-xs font-bold text-brandNavy font-heading">₹${p.price} <span class="text-[10px] text-slate-400 font-normal">/ MOQ: ${p.moq}</span></div>
        ` : ''}
      </div>

      <!-- Action Buttons -->
      <div class="flex items-center gap-1.5 pt-2 border-t border-slate-100">
        <a href="product-detail.html?id=${p.id}" class="flex-1 py-2 px-2.5 rounded-xl bg-brandNavy hover:bg-brandOrange text-white font-semibold text-[11px] transition duration-200 flex items-center justify-center gap-1 shadow-xs">
          <i class="fa-regular fa-eye text-[10px]"></i> View Details
        </a>
        
        <a href="https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('Hello Moldify! I would like to enquire about ' + p.name + ' (' + p.code + ')')}" target="_blank" class="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white border border-emerald-200 flex items-center justify-center text-xs transition" title="WhatsApp Enquiry">
          <i class="fa-brands fa-whatsapp"></i>
        </a>

        <button onclick="addToQuoteCart(${p.id}, ${p.moq})" class="w-8 h-8 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center text-[10px] transition" title="Add to Quote">
          <i class="fa-solid fa-cart-plus"></i>
        </button>
      </div>
    </div>
  `;
}

// ==============================================================
// PRODUCT DETAIL PAGE LOADER (product-detail.html?id=X)
// ==============================================================
function switchDetailPageImage(src, btn) {
  const mainImg = document.getElementById("detailMainImage");
  if (mainImg) {
    mainImg.src = src;
  }
  document.querySelectorAll(".detail-thumb-btn").forEach(b => {
    b.classList.remove("ring-2", "ring-brandOrange");
    b.classList.add("border-slate-200");
  });
  if (btn) {
    btn.classList.add("ring-2", "ring-brandOrange");
    btn.classList.remove("border-slate-200");
  }
}

function loadProductDetailPage() {
  const container = document.getElementById("productDetailContainer");
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const idParam = Number(urlParams.get("id")) || 15; // default to new launch if none specified

  const all = getAllProducts();
  const product = all.find(p => p.id === idParam) || all[0];
  activeModalProduct = product;
  activeModalQty = product.moq;

  // Set Page Title
  document.title = `${product.name} | MOLDIFY Kitchenware`;

  // Breadcrumb
  const breadcrumbName = document.getElementById("breadcrumbProductName");
  if (breadcrumbName) breadcrumbName.innerText = product.name;

  // Main Image
  const mainImg = document.getElementById("detailMainImage");
  if (mainImg) {
    mainImg.src = product.image;
    mainImg.alt = product.name;
  }

  // Thumbnails Gallery
  const thumbContainer = document.getElementById("detailGalleryThumbnails");
  if (thumbContainer) {
    const images = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
    thumbContainer.innerHTML = images.map((imgSrc, i) => `
      <button onclick="switchDetailPageImage('${imgSrc}', this)" class="detail-thumb-btn w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-slate-200 p-1.5 flex items-center justify-center overflow-hidden transition hover:border-brandOrange shadow-xs ${i === 0 ? 'ring-2 ring-brandOrange' : ''}">
        <img src="${imgSrc}" alt="Thumbnail ${i + 1}" class="w-full h-full object-contain mix-blend-multiply" />
      </button>
    `).join("");
  }

  // Text fields
  const titleEl = document.getElementById("detailTitle");
  if (titleEl) titleEl.innerText = product.name;

  const codeEl = document.getElementById("detailCode");
  if (codeEl) codeEl.innerText = product.code;

  const badgeEl = document.getElementById("detailBadge");
  if (badgeEl) badgeEl.innerText = product.badge || "PREMIUM QUALITY";

  const catEl = document.getElementById("detailCategory");
  if (catEl) {
    catEl.innerText = product.category;
    catEl.href = `products.html?category=${encodeURIComponent(product.category)}`;
  }

  const descEl = document.getElementById("detailDescription");
  if (descEl) descEl.innerText = product.description;

  const highlightEl = document.getElementById("detailHighlight");
  if (highlightEl) highlightEl.innerText = product.highlight || '';

  // Specs
  const specsEl = document.getElementById("detailSpecsList");
  if (specsEl) {
    if (product.specs) {
      specsEl.innerHTML = Object.entries(product.specs).map(([k, v]) => `
        <div class="flex py-2.5 border-b border-slate-100 text-xs">
          <span class="w-1/3 text-slate-500 font-semibold">${k}</span>
          <span class="w-2/3 text-slate-800 font-bold">${v}</span>
        </div>
      `).join("");
    }
  }

  // WhatsApp Button
  const waBtn = document.getElementById("detailWhatsAppBtn");
  if (waBtn) {
    const msg = `Hello Moldify! I am interested in placing an inquiry for ${product.name} (${product.code}). Please share latest wholesale carton rates and delivery timeline.`;
    waBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
  }

  // Wishlist Button state
  const wishBtn = document.getElementById("detailWishlistBtn");
  if (wishBtn) {
    wishBtn.onclick = (e) => toggleWishlist(product.id, e);
    wishBtn.setAttribute("data-wishlist-id", product.id);
    if (isWishlisted(product.id)) {
      wishBtn.innerHTML = '<i class="fa-solid fa-heart text-rose-500 text-lg"></i>';
    } else {
      wishBtn.innerHTML = '<i class="fa-regular fa-heart text-slate-400 text-lg"></i>';
    }
  }

  // Related Products
  const relatedEl = document.getElementById("detailRelatedProducts");
  if (relatedEl) {
    const related = all.filter(item => item.id !== product.id).slice(0, 4);
    relatedEl.innerHTML = related.map(rel => renderSingleProductCard(rel)).join("");
  }
}

// ==============================================================
// BEST SELLERS & NEW ARRIVALS PAGE RENDERERS
// ==============================================================
function renderBestSellersPage() {
  const container = document.getElementById("bestSellersGrid");
  if (!container) return;
  const all = getAllProducts();
  const bestSellers = all.filter(p => p.isBestSeller || [1, 4, 7, 14, 15].includes(p.id));
  container.innerHTML = bestSellers.map(p => renderSingleProductCard(p)).join("");
}

function renderNewArrivalsPage() {
  const container = document.getElementById("newArrivalsGrid");
  if (!container) return;
  const all = getAllProducts();
  const newArrivals = all.filter(p => p.isNewLaunch || [15, 9, 3, 11].includes(p.id));
  container.innerHTML = newArrivals.map(p => renderSingleProductCard(p)).join("");
}

// ==============================================================
// CART PAGE RENDERER (cart.html)
// ==============================================================
function renderCartPage() {
  const container = document.getElementById("cartPageItems");
  const subtotalEl = document.getElementById("cartPageSubtotal");
  const totalItemsEl = document.getElementById("cartPageTotalItems");
  if (!container) return;

  if (quoteCart.length === 0) {
    container.innerHTML = `
      <div class="p-12 text-center bg-white rounded-3xl border border-slate-200">
        <i class="fa-solid fa-cart-shopping text-5xl text-slate-300 mb-4 block"></i>
        <h3 class="text-xl font-bold font-heading text-brandNavy mb-2">Your Cart is Empty</h3>
        <p class="text-xs text-slate-500 max-w-sm mx-auto mb-6">Explore our 15 authentic kitchenware and lifestyle essentials to request factory direct pricing.</p>
        <a href="products.html" class="px-6 py-3 rounded-full bg-brandNavy hover:bg-brandOrange text-white font-bold text-xs uppercase tracking-wider transition shadow-sm inline-flex items-center gap-2">
          <span>Explore Products</span>
          <i class="fa-solid fa-arrow-right text-xs"></i>
        </a>
      </div>
    `;
    if (subtotalEl) subtotalEl.innerText = "₹0";
    if (totalItemsEl) totalItemsEl.innerText = "0 items";
    return;
  }

  let subtotal = 0;
  let totalCount = 0;

  container.innerHTML = quoteCart.map(item => {
    const p = item.product;
    const qty = item.quantity;
    const unitPrice = calculateTierPrice(p.price, qty);
    const itemTotal = unitPrice * qty;
    subtotal += itemTotal;
    totalCount += qty;

    return `
      <div class="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-4 w-full sm:w-auto">
          <div class="w-20 h-20 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-2 shrink-0">
            <img src="${p.image}" alt="${p.name}" class="max-w-full max-h-full object-contain mix-blend-multiply" />
          </div>
          <div>
            <div class="text-[10px] font-bold text-brandOrange uppercase tracking-wider">${p.code} · ${p.category}</div>
            <h4 class="text-sm font-bold text-brandNavy">${p.name}</h4>
            <div class="text-xs font-semibold text-slate-500 mt-1">Rate: ₹${unitPrice} / unit</div>
          </div>
        </div>

        <div class="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0">
          <!-- Stepper -->
          <div class="flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden shadow-xs">
            <button onclick="stepCartPageQty(${p.id}, -1)" class="px-3 py-1.5 hover:bg-slate-200 text-slate-600 font-bold text-xs">-</button>
            <input type="number" value="${qty}" onchange="updateCartPageQty(${p.id}, this.value)" class="w-16 text-center text-xs font-bold border-0 bg-transparent focus:outline-none" />
            <button onclick="stepCartPageQty(${p.id}, 1)" class="px-3 py-1.5 hover:bg-slate-200 text-slate-600 font-bold text-xs">+</button>
          </div>

          <div class="text-right min-w-[90px]">
            <div class="text-xs text-slate-400 font-semibold">Total</div>
            <div class="text-base font-black text-brandNavy">₹${itemTotal.toLocaleString()}</div>
          </div>

          <button onclick="removeCartPageItem(${p.id})" class="text-slate-400 hover:text-rose-600 p-2 transition" title="Remove Item">
            <i class="fa-solid fa-trash-can text-sm"></i>
          </button>
        </div>
      </div>
    `;
  }).join("");

  if (subtotalEl) subtotalEl.innerText = `₹${subtotal.toLocaleString()}`;
  if (totalItemsEl) totalItemsEl.innerText = `${totalCount} Units (${quoteCart.length} Products)`;
}

function updateCartPageQty(productId, val) {
  let qty = parseInt(val, 10);
  if (isNaN(qty) || qty < 1) qty = 1;
  const item = quoteCart.find(i => Number(i.product.id) === Number(productId));
  if (item) {
    item.quantity = qty;
    saveCart();
  }
}

function stepCartPageQty(productId, delta) {
  const item = quoteCart.find(i => Number(i.product.id) === Number(productId));
  if (item) {
    const step = (item.product.moq || 1) >= 50 ? 50 : 10;
    let newQty = item.quantity + (delta * step);
    if (newQty < 1) newQty = 1;
    item.quantity = newQty;
    saveCart();
  }
}

function removeCartPageItem(productId) {
  removeFromQuoteCart(productId);
}


// ================================================================
// DEALERSHIP / PARTNERSHIP FORM SUBMISSION HANDLER
// ================================================================
function handleDealerSubmit(event) {
  if (event) event.preventDefault();
  const form = event.target || document.getElementById('dealerForm');
  if (!form) return false;

  const name = document.getElementById('applicantName')?.value.trim();
  const business = document.getElementById('businessName')?.value.trim();
  const phone = document.getElementById('mobileNumber')?.value.trim();
  const partnerType = document.getElementById('partnerType')?.value;
  const state = document.getElementById('state')?.value;
  const city = document.getElementById('city')?.value.trim();
  const category = document.getElementById('category')?.value;
  const notes = document.getElementById('notes')?.value.trim();

  if (!name || !business || !phone || !partnerType || !state || !city) {
    if (typeof showToast === 'function') {
      showToast('Please fill in all required fields marked with *');
    } else {
      alert('Please fill in all required fields marked with *');
    }
    return false;
  }

  // Show inline success message
  const successBox = document.getElementById('dealerSuccessMessage');
  if (successBox) {
    successBox.classList.remove('hidden');
  }

  if (typeof showToast === 'function') {
    showToast('Application Submitted! Connecting to WhatsApp trade team...');
  }

  // Build formatted WhatsApp message
  const text = 
    '*NEW DEALERSHIP APPLICATION — MOLDIFY*\n' +
    '----------------------------------------\n' +
    '*Applicant Name:* ' + name + '\n' +
    '*Business / Firm:* ' + business + '\n' +
    '*Phone / WhatsApp:* ' + phone + '\n' +
    '*Partner Type:* ' + partnerType + '\n' +
    '*Location:* ' + city + ', ' + state + '\n' +
    '*Interested Category:* ' + (category || 'All Categories') + '\n' +
    (notes ? ('*Notes / Background:* ' + notes + '\n') : '') +
    '----------------------------------------\n' +
    'Please share your dealer catalog, price list, and distributorship terms.';

  const waUrl = 'https://wa.me/' + (typeof WHATSAPP_PHONE !== 'undefined' ? WHATSAPP_PHONE : '918758198212') + '?text=' + encodeURIComponent(text);

  const btn = document.getElementById('dealerSubmitBtn');
  if (btn) {
    btn.disabled = true;
    btn.classList.add('opacity-75');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-sm"></i> <span>Redirecting to WhatsApp...</span>';
  }

  setTimeout(() => {
    window.open(waUrl, '_blank');
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('opacity-75');
      btn.innerHTML = '<span>Submit Partnership Application</span> <i class="fa-solid fa-arrow-right text-xs"></i>';
    }
    form.reset();
  }, 1400);

  return false;
}
