export const APP_NAME = 'Food2Go';
export const CURRENCY = '₹';

export const CATEGORIES = [
  {
    id: 1,
    name: 'Biryani',
    slug: 'biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300',
    description: 'Fragrant aromatic basmati rice cooked with royal spices'
  },
  {
    id: 2,
    name: 'Pizza',
    slug: 'pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300',
    description: 'Crispy sourdough bases, bubbling mozzarella & fresh toppings'
  },
  {
    id: 3,
    name: 'Burgers',
    slug: 'burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300',
    description: 'Double smashed patties, brioche buns & cheese oozing flavor'
  },
  {
    id: 4,
    name: 'North Indian',
    slug: 'north-indian',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300',
    description: 'Creamy gravies, charcoal-smoked tandoor & butter breads'
  },
  {
    id: 5,
    name: 'Chinese',
    slug: 'chinese',
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=300',
    description: 'Spicy wok tossed noodles, crispy starters & saucy bowls'
  },
  {
    id: 6,
    name: 'Desserts',
    slug: 'desserts',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300',
    description: 'Decadent cakes, molten brownies & chilled artisanal treats'
  }
];

export const RESTAURANTS = [
  {
    id: 1,
    name: 'The Biryani House',
    slug: 'the-biryani-house',
    cuisine: ['Biryani', 'Mughlai', 'North Indian'],
    rating: 4.7,
    ratingCount: 1240,
    deliveryTime: '25-30 mins',
    distance: 2.8,
    costForTwo: 450,
    address: 'Sector 18, Central Square Market',
    location: { lat: 28.5700, lng: 77.3200 },
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700',
    banner: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1200',
    isPureVeg: false,
    offers: ['50% OFF up to ₹100', 'Free delivery on orders above ₹300'],
    menu: [
      {
        id: 101,
        restaurantId: 1,
        name: 'Hyderabadi Dum Chicken Biryani',
        category: 'Biryani',
        price: 349,
        rating: 4.8,
        ratingCount: 520,
        isVeg: false,
        description: 'Slow-cooked spiced chicken layered with saffron-infused long grain basmati rice, served with mirchi ka salan and raita.',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500'
      },
      {
        id: 102,
        restaurantId: 1,
        name: 'Royal Paneer Dum Biryani',
        category: 'Biryani',
        price: 299,
        rating: 4.6,
        ratingCount: 310,
        isVeg: true,
        description: 'Tender cottage cheese cubes marinated in mint and whole ground spices, layered in traditional clay handi.',
        image: 'https://images.unsplash.com/photo-1642821373181-696a54913e93?w=500'
      },
      {
        id: 103,
        restaurantId: 1,
        name: 'Galouti Kebab Melt',
        category: 'Starters',
        price: 279,
        rating: 4.7,
        ratingCount: 180,
        isVeg: false,
        description: 'Mouth-melting minced lamb patties seasoned with 32 secret spices, served with soft mini sheermals.',
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500'
      },
      {
        id: 104,
        restaurantId: 1,
        name: 'Zaffrani Phirni',
        category: 'Desserts',
        price: 129,
        rating: 4.9,
        ratingCount: 140,
        isVeg: true,
        description: 'Traditional slow-cooked ground rice pudding flavored with green cardamom, saffron threads, and slivered pistachios.',
        image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500'
      }
    ]
  },
  {
    id: 2,
    name: 'Crust & Craft Pizza',
    slug: 'crust-and-craft-pizza',
    cuisine: ['Italian', 'Pizza', 'Pasta'],
    rating: 4.6,
    ratingCount: 980,
    deliveryTime: '30-35 mins',
    distance: 3.5,
    costForTwo: 600,
    address: 'Block B, Inner Circle, CP',
    location: { lat: 28.6315, lng: 77.2167 },
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700',
    banner: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1200',
    isPureVeg: false,
    offers: ['FLAT 20% OFF with code CRUST20'],
    menu: [
      {
        id: 201,
        restaurantId: 2,
        name: 'Margherita Supreme',
        category: 'Pizza',
        price: 399,
        rating: 4.7,
        ratingCount: 420,
        isVeg: true,
        description: 'San Marzano tomato sauce, fresh buffalo mozzarella, hand-picked basil leaves & extra virgin olive oil drizzle.',
        image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500'
      },
      {
        id: 202,
        restaurantId: 2,
        name: 'Pepperoni & Hot Honey Feast',
        category: 'Pizza',
        price: 549,
        rating: 4.9,
        ratingCount: 380,
        isVeg: false,
        description: 'Crispy cup-and-char smoked pepperoni slices over melted mozzarella, finished with chili-infused hot honey.',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500'
      },
      {
        id: 203,
        restaurantId: 2,
        name: 'Stuffed Garlic Breadsticks',
        category: 'Sides',
        price: 189,
        rating: 4.5,
        ratingCount: 290,
        isVeg: true,
        description: 'Golden oven-baked bread glazed with garlic butter, stuffed with melted cheddar, jalapeños, and sweet corn.',
        image: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?w=500'
      }
    ]
  },
  {
    id: 3,
    name: 'Punjab Grill & Curries',
    slug: 'punjab-grill-curries',
    cuisine: ['North Indian', 'Tandoor', 'Thali'],
    rating: 4.8,
    ratingCount: 2100,
    deliveryTime: '35-40 mins',
    distance: 4.1,
    costForTwo: 550,
    address: 'DLF Cyber Hub, Level 2',
    location: { lat: 28.4986, lng: 77.0898 },
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700',
    banner: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=1200',
    isPureVeg: true,
    offers: ['₹125 OFF on orders above ₹499'],
    menu: [
      {
        id: 301,
        restaurantId: 3,
        name: 'Signature Dal Makhani',
        category: 'Curries',
        price: 289,
        rating: 4.9,
        ratingCount: 880,
        isVeg: true,
        description: 'Black lentils slow cooked for 18 hours over charcoal embers, finished with white butter and fresh cream.',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500'
      },
      {
        id: 302,
        restaurantId: 3,
        name: 'Paneer Butter Masala',
        category: 'Curries',
        price: 329,
        rating: 4.8,
        ratingCount: 710,
        isVeg: true,
        description: 'Soft cottage cheese cubes simmered in a luscious, mildly spiced tomato, cashew nut and butter gravy.',
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500'
      },
      {
        id: 303,
        restaurantId: 3,
        name: 'Garlic Butter Naan',
        category: 'Breads',
        price: 65,
        rating: 4.8,
        ratingCount: 950,
        isVeg: true,
        description: 'Clay tandoor fired leavened refined flour flatbread brushed with crushed garlic and melted butter.',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500'
      }
    ]
  },
  {
    id: 4,
    name: 'Burger Forge',
    slug: 'burger-forge',
    cuisine: ['Burgers', 'American', 'Fast Food'],
    rating: 4.5,
    ratingCount: 1420,
    deliveryTime: '20-25 mins',
    distance: 1.9,
    costForTwo: 350,
    address: 'Koramangala 5th Block, 80 Feet Road',
    location: { lat: 12.9352, lng: 77.6245 },
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700',
    banner: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200',
    isPureVeg: false,
    offers: ['Buy 1 Get 1 Free on all burgers'],
    menu: [
      {
        id: 401,
        restaurantId: 4,
        name: 'The Boss Smash Burger',
        category: 'Burgers',
        price: 299,
        rating: 4.6,
        ratingCount: 450,
        isVeg: false,
        description: 'Double smashed crispy beef/chicken patty, double American cheddar, sweet caramelized onions and secret forge sauce.',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500'
      },
      {
        id: 402,
        restaurantId: 4,
        name: 'Crispy Peri-Peri Paneer Burger',
        category: 'Burgers',
        price: 249,
        rating: 4.5,
        ratingCount: 380,
        isVeg: true,
        description: 'Crispy herb-crusted paneer block tossed in tangy peri-peri seasoning, topped with jalapeño slaw and cheese sauce.',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500'
      },
      {
        id: 403,
        restaurantId: 4,
        name: 'Truffle Parmesan Fries',
        category: 'Sides',
        price: 169,
        rating: 4.7,
        ratingCount: 270,
        isVeg: true,
        description: 'Hand-cut golden skin-on fries tossed in white truffle oil, grated parmesan cheese, and fresh rosemary.',
        image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=500'
      }
    ]
  },
  {
    id: 5,
    name: 'Golden Dragon Wok',
    slug: 'golden-dragon-wok',
    cuisine: ['Chinese', 'Asian', 'Thai'],
    rating: 4.4,
    ratingCount: 750,
    deliveryTime: '28-32 mins',
    distance: 3.1,
    costForTwo: 400,
    address: 'Indiranagar 100ft Road',
    location: { lat: 12.9784, lng: 77.6408 },
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=700',
    banner: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=1200',
    isPureVeg: false,
    offers: ['Free Spring Rolls on orders above ₹399'],
    menu: [
      {
        id: 501,
        restaurantId: 5,
        name: 'Hakka Chili Garlic Noodles',
        category: 'Noodles',
        price: 229,
        rating: 4.5,
        ratingCount: 310,
        isVeg: true,
        description: 'Wok-tossed thin noodles infused with burnt garlic, sliced scallions, colorful bell peppers, and crushed chili flakes.',
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500'
      },
      {
        id: 502,
        restaurantId: 5,
        name: 'Crispy Veg Dim Sum (6 pcs)',
        category: 'Dim Sum',
        price: 219,
        rating: 4.6,
        ratingCount: 190,
        isVeg: true,
        description: 'Steamed translucent parcels stuffed with minced water chestnut, shiitake mushrooms, and oriental greens.',
        image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500'
      }
    ]
  },
  {
    id: 6,
    name: 'Sweet Nirvana Bakery',
    slug: 'sweet-nirvana-bakery',
    cuisine: ['Desserts', 'Bakery', 'Ice Cream'],
    rating: 4.9,
    ratingCount: 3100,
    deliveryTime: '20-25 mins',
    distance: 1.5,
    costForTwo: 300,
    address: 'Hill Road, Bandra West',
    location: { lat: 19.0596, lng: 72.8295 },
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=700',
    banner: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200',
    isPureVeg: true,
    offers: ['Flat 15% OFF with code SWEET15'],
    menu: [
      {
        id: 601,
        restaurantId: 6,
        name: 'Nutella Molten Lava Waffle',
        category: 'Waffles',
        price: 199,
        rating: 4.9,
        ratingCount: 1100,
        isVeg: true,
        description: 'Crisp golden Belgian waffle oozing warm chocolate hazelnut Nutella, dusted with powdered sugar.',
        image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500'
      },
      {
        id: 602,
        restaurantId: 6,
        name: 'New York Baked Cheesecake',
        category: 'Cakes',
        price: 249,
        rating: 4.8,
        ratingCount: 890,
        isVeg: true,
        description: 'Classic velvety cream cheese slice on a buttery graham cracker crust, paired with blueberry compote.',
        image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500'
      }
    ]
  }
];

export const OFFERS = [
  {
    id: 1,
    code: 'WELCOME50',
    discount: '50% OFF',
    description: 'Use code WELCOME50 on your first order. Max discount ₹100.',
    minOrder: 199,
    validTill: '31 Oct 2026'
  },
  {
    id: 2,
    code: 'FOOD2GO',
    discount: '₹120 OFF',
    description: 'Flat ₹120 off on premium restaurants above ₹499.',
    minOrder: 499,
    validTill: '15 Nov 2026'
  },
  {
    id: 3,
    code: 'FREEDEL',
    discount: 'FREE DELIVERY',
    description: 'Enjoy zero delivery fees on orders above ₹299.',
    minOrder: 299,
    validTill: 'Ongoing'
  }
];