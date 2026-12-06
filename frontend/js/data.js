// Local Offline Dataset for Food2Go
const CURRENCY = '\u20B9';

const RESTAURANTS = [
  {
    id: 1,
    name: "The Biryani House",
    city: "Delhi",
    area: "Connaught Place",
    address: "Block M, Outer Circle, Connaught Place, New Delhi",
    cuisine: ["Biryani", "Mughlai", "Kebabs"],
    rating: 4.8,
    ratingCount: 2450,
    deliveryTime: "25-30 mins",
    distanceKm: 2.8,
    costForTwo: 450,
    image: "images/restaurants/biryani-house.jpg",
    isPureVeg: false,
    offers: ["50% OFF up to " + CURRENCY + "100", "Free delivery above " + CURRENCY + "399"],
    menu: [
      {
        id: 101,
        name: "Hyderabadi Dum Chicken Biryani",
        category: "Biryani",
        price: 349,
        rating: 4.9,
        ratingCount: 1120,
        isVeg: false,
        description: "Layered saffron basmati rice with slow-cooked bone-in chicken and 21 aromatic Mughlai spices. Served with fresh mint raita & mirchi ka salan.",
        image: "images/foods/dum-biryani.jpg"
      },
      {
        id: 102,
        name: "Royal Lucknowi Paneer Biryani",
        category: "Biryani",
        price: 299,
        rating: 4.7,
        ratingCount: 680,
        isVeg: true,
        description: "Marinated malai paneer cubes cooked in dum style with long-grain basmati and golden fried onions.",
        image: "images/foods/paneer-biryani.jpg"
      },
      {
        id: 103,
        name: "Awadhi Galouti Kebab",
        category: "Starters",
        price: 279,
        rating: 4.8,
        ratingCount: 430,
        isVeg: false,
        description: "Signature melt-in-mouth spiced kebabs infused with smoked cloves and served with butter sheermal.",
        image: "images/foods/galouti-kebab.jpg"
      }
    ]
  },
  {
    id: 2,
    name: "Crust & Craft Woodfired Pizza",
    city: "Greater Noida",
    area: "Knowledge Park III",
    address: "Campus Commercial Plaza, Knowledge Park III, Greater Noida",
    cuisine: ["Italian", "Pizza", "Pasta"],
    rating: 4.7,
    ratingCount: 1890,
    deliveryTime: "30-35 mins",
    distanceKm: 2.1,
    costForTwo: 600,
    image: "images/restaurants/crust-craft.jpg",
    isPureVeg: false,
    offers: ["FLAT 20% OFF with code CRUST20"],
    menu: [
      {
        id: 201,
        name: "Classic Margherita Supreme",
        category: "Pizza",
        price: 389,
        rating: 4.8,
        ratingCount: 940,
        isVeg: true,
        description: "Crushed Italian San Marzano tomatoes, fresh hand-torn bocconcini mozzarella, sweet basil and extra virgin cold-pressed olive oil.",
        image: "images/foods/margherita.jpg"
      },
      {
        id: 202,
        name: "Smoked Pepperoni & Hot Honey",
        category: "Pizza",
        price: 549,
        rating: 4.9,
        ratingCount: 780,
        isVeg: false,
        description: "Crispy cup-char smoked pepperoni over herb-infused tomato sauce and aged mozzarella, finished with chili hot honey.",
        image: "images/foods/pepperoni.jpg"
      },
      {
        id: 203,
        name: "Stuffed Garlic Doughsticks",
        category: "Sides",
        price: 189,
        rating: 4.6,
        ratingCount: 520,
        isVeg: true,
        description: "Oven-baked crust glazed with roasted garlic herb butter, oozing melted cheddar, sweet corn, and jalape\u00F1os.",
        image: "images/foods/garlic-bread.jpg"
      }
    ]
  },
  {
    id: 3,
    name: "Punjab Grill & Tandoor",
    city: "Greater Noida",
    area: "Pari Chowk",
    address: "Ansal Plaza Complex, Near Pari Chowk, Greater Noida",
    cuisine: ["North Indian", "Tandoor", "Curries"],
    rating: 4.9,
    ratingCount: 3100,
    deliveryTime: "35-40 mins",
    distanceKm: 3.4,
    costForTwo: 550,
    image: "images/restaurants/punjab-grill.jpg",
    isPureVeg: true,
    offers: [CURRENCY + "125 OFF on orders above " + CURRENCY + "499"],
    menu: [
      {
        id: 301,
        name: "Signature Dal Makhani (18-hr slow cook)",
        category: "Curries",
        price: 299,
        rating: 4.9,
        ratingCount: 1850,
        isVeg: true,
        description: "Black urad lentils slow-simmered for 18 hours over clay charcoal tandoor, finished with artisanal white butter and cream.",
        image: "images/foods/dal-makhani.jpg"
      },
      {
        id: 302,
        name: "Paneer Butter Masala",
        category: "Curries",
        price: 339,
        rating: 4.8,
        ratingCount: 1210,
        isVeg: true,
        description: "Fresh cottage cheese cooked in a silky, rich cashew-nut and vine-ripened tomato butter gravy.",
        image: "images/foods/paneer-butter.jpg"
      },
      {
        id: 303,
        name: "Clay Tandoori Garlic Butter Naan",
        category: "Breads",
        price: 65,
        rating: 4.9,
        ratingCount: 2200,
        isVeg: true,
        description: "Crispy yet fluffy leavened bread brushed generously with crushed garlic and salted table butter.",
        image: "images/foods/garlic-naan.jpg"
      }
    ]
  },
  {
    id: 4,
    name: "Burger Forge Gourmet",
    city: "Delhi",
    area: "Hauz Khas",
    address: "Hauz Khas Village Main Gate, South Delhi",
    cuisine: ["Burgers", "American", "Sides"],
    rating: 4.6,
    ratingCount: 1420,
    deliveryTime: "20-25 mins",
    distanceKm: 3.2,
    costForTwo: 380,
    image: "images/restaurants/burger-forge.jpg",
    isPureVeg: false,
    offers: ["BOGO: Buy 1 Get 1 on Burgers"],
    menu: [
      {
        id: 401,
        name: "The Forge Double Smash",
        category: "Burgers",
        price: 299,
        rating: 4.7,
        ratingCount: 890,
        isVeg: false,
        description: "Double crispy smashed patties, sharp American melted cheddar, house pickle relish, sweet caramelized onions, on butter brioche.",
        image: "images/foods/smash-burger.jpg"
      },
      {
        id: 402,
        name: "Crispy Peri-Peri Paneer Crunch",
        category: "Burgers",
        price: 249,
        rating: 4.5,
        ratingCount: 640,
        isVeg: true,
        description: "Golden panko-crusted cottage cheese block tossed in fiery peri-peri dust, topped with crunchy jalape\u00F1o slaw.",
        image: "images/foods/paneer-burger.jpg"
      },
      {
        id: 403,
        name: "Parmesan Truffle Sea-Salt Fries",
        category: "Sides",
        price: 169,
        rating: 4.6,
        ratingCount: 490,
        isVeg: true,
        description: "Double-cooked skin-on potatoes seasoned with white truffle oil, freshly grated parmesan, and dried parsley.",
        image: "images/foods/truffle-fries.jpg"
      }
    ]
  },
  {
    id: 5,
    name: "Golden Dragon Asian Kitchen",
    city: "Greater Noida",
    area: "Alpha 1",
    address: "Alpha 1 Commercial Belt, Near Metro Station, Greater Noida",
    cuisine: ["Chinese", "Asian", "Dim Sum"],
    rating: 4.5,
    ratingCount: 980,
    deliveryTime: "25-30 mins",
    distanceKm: 2.7,
    costForTwo: 420,
    image: "images/restaurants/dragon-wok.jpg",
    isPureVeg: false,
    offers: ["Free Steamed Dim Sum on orders above " + CURRENCY + "450"],
    menu: [
      {
        id: 501,
        name: "Burnt Garlic Hakka Chili Noodles",
        category: "Noodles",
        price: 229,
        rating: 4.6,
        ratingCount: 620,
        isVeg: true,
        description: "High-flame wok tossed thin eggless noodles loaded with shredded bell peppers, spring greens, and crunchy fried garlic.",
        image: "images/foods/hakka-noodles.jpg"
      },
      {
        id: 502,
        name: "Crystal Veg Dim Sum (6 pcs)",
        category: "Dim Sum",
        price: 219,
        rating: 4.7,
        ratingCount: 380,
        isVeg: true,
        description: "Steamed translucent dumplings stuffed with minced shiitake mushrooms, water chestnuts, and sesame soy dip.",
        image: "images/foods/dim-sum.jpg"
      }
    ]
  },
  {
    id: 6,
    name: "Sweet Nirvana Patisserie",
    city: "Delhi",
    area: "Karol Bagh",
    address: "Pusa Road, Karol Bagh, Central Delhi",
    cuisine: ["Desserts", "Bakery", "Waffles"],
    rating: 4.9,
    ratingCount: 3800,
    deliveryTime: "18-22 mins",
    distanceKm: 1.9,
    costForTwo: 300,
    image: "images/restaurants/nirvana-bakery.jpg",
    isPureVeg: true,
    offers: ["Flat 15% OFF on Desserts"],
    menu: [
      {
        id: 601,
        name: "Molten Nutella Belgian Waffle",
        category: "Waffles",
        price: 199,
        rating: 4.9,
        ratingCount: 1540,
        isVeg: true,
        description: "Freshly pressed crispy golden waffle filled with overflowing warm hazelnut Nutella and toasted almonds.",
        image: "images/foods/waffle.jpg"
      },
      {
        id: 602,
        name: "New York Blueberry Cheesecake",
        category: "Cakes",
        price: 249,
        rating: 4.8,
        ratingCount: 1180,
        isVeg: true,
        description: "Velvety dense Philadelphia cream cheese on a buttery graham cracker crust, crowned with wild blueberry compote.",
        image: "images/foods/cheesecake.jpg"
      }
    ]
  }
];

const CATEGORIES = [
  { id: 1, name: "Biryani", image: "images/foods/dum-biryani.jpg" },
  { id: 2, name: "Pizza", image: "images/foods/margherita.jpg" },
  { id: 3, name: "Burgers", image: "images/foods/smash-burger.jpg" },
  { id: 4, name: "North Indian", image: "images/foods/dal-makhani.jpg" },
  { id: 5, name: "Chinese", image: "images/foods/hakka-noodles.jpg" },
  { id: 6, name: "Desserts", image: "images/foods/waffle.jpg" }
];

const OFFERS = [
  { id: 1, code: "WELCOME50", discount: "50% OFF", desc: "Enjoy 50% discount up to " + CURRENCY + "100 on your first order", minOrder: 199 },
  { id: 2, code: "FOOD2GO", discount: CURRENCY + "120 OFF", desc: "Flat " + CURRENCY + "120 instant discount on orders above " + CURRENCY + "499", minOrder: 499 },
  { id: 3, code: "FREEDEL", discount: "FREE DELIVERY", desc: "Free delivery from top rated kitchens in Delhi NCR", minOrder: 299 }
];

// Universal global exports
window.RESTAURANTS = RESTAURANTS;
window.CATEGORIES = CATEGORIES;
window.OFFERS = OFFERS;
window.COUPONS = OFFERS;
