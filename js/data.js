const CATEGORIES = ["Electronics", "Home & Kitchen", "Books", "Sports"];

function placeholderImage(bgColor, label) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="240">
      <rect width="100%" height="100%" fill="${bgColor}" />
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="20"
            fill="#ffffff" text-anchor="middle" dominant-baseline="middle">
        ${label}
      </text>
    </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    description: "Over-ear headphones with noise cancellation and 20-hour battery life.",
    price: 59.99,
    category: "Electronics",
    image: "Headphones.jpg"
  },
  {
    id: 2,
    title: "Smart Watch",
    description: "Tracks your steps, heart rate, and sleep. Syncs with your phone.",
    price: 89.5,
    category: "Electronics",
    image: "Smart_Watch.jpg"
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    description: "Compact speaker with rich bass, water resistant, perfect for travel.",
    price: 34.99,
    category: "Electronics",
    image: "Speaker.jpg"
  },
  {
    id: 4,
    title: "Ceramic Mug Set",
    description: "Set of two 350ml mugs, dishwasher and microwave safe.",
    price: 15.0,
    category: "Home & Kitchen",
    image: "Mug_Set.jpg"
  },
  {
    id: 5,
    title: "Non-Stick Frying Pan",
    description: "28cm frying pan with a durable non-stick coating and heat-safe handle.",
    price: 27.75,
    category: "Home & Kitchen",
    image: "Frying_Pan.jpg"
  },
  {
    id: 6,
    title: "Scented Candle",
    description: "Soy wax candle with a warm vanilla scent, burns for up to 40 hours.",
    price: 12.25,
    category: "Home & Kitchen",
    image: "Candle.jpg"
  },
  {
    id: 7,
    title: "Mystery Novel",
    description: "A gripping page-turner about a detective solving a decade-old case.",
    price: 9.99,
    category: "Books",
    image: "Novel.jpg"
  },
  {
    id: 8,
    title: "Cookbook: Easy Dinners",
    description: "50 simple recipes that take 30 minutes or less to prepare.",
    price: 18.4,
    category: "Books",
    image: "Cook_Book.jpg"
  },
  {
    id: 9,
    title: "Yoga Mat",
    description: "Non-slip 6mm yoga mat, lightweight and easy to carry.",
    price: 21.99,
    category: "Sports",
    image: "Yoga_Mat.jpg"
  }
];
