import { MenuItem } from "@/context/CartContext";

export const menuItems: MenuItem[] = [
  // Mains
  { id: "m1", name: "Smash Burger", description: "Double patty, cheddar, caramelized onions, house sauce", price: 12.99, category: "mains" },
  { id: "m2", name: "Crispy Chicken Sandwich", description: "Buttermilk fried chicken, slaw, pickles, brioche bun", price: 11.99, category: "mains" },
  { id: "m3", name: "Grilled Chicken Bowl", description: "Herb chicken, quinoa, roasted veggies, tahini drizzle", price: 13.49, category: "mains" },
  { id: "m4", name: "Spicy Ramen", description: "Rich tonkotsu broth, chashu pork, soft egg, noodles", price: 14.99, category: "mains" },
  { id: "m5", name: "Margherita Flatbread", description: "San Marzano tomato, fresh mozzarella, basil", price: 10.99, category: "mains" },
  { id: "m6", name: "Teriyaki Salmon Bowl", description: "Glazed salmon, sticky rice, edamame, pickled ginger", price: 15.99, category: "mains" },
  // Sides
  { id: "s1", name: "Truffle Fries", description: "Crispy fries, truffle oil, parmesan, herbs", price: 5.99, category: "sides" },
  { id: "s2", name: "Mac & Cheese Bites", description: "Crispy fried mac and cheese balls with ranch", price: 6.49, category: "sides" },
  { id: "s3", name: "Garden Salad", description: "Mixed greens, cherry tomatoes, cucumber, vinaigrette", price: 4.99, category: "sides" },
  { id: "s4", name: "Onion Rings", description: "Beer-battered onion rings with chipotle mayo", price: 5.49, category: "sides" },
  // Drinks
  { id: "d1", name: "Fresh Lemonade", description: "House-squeezed lemonade with mint", price: 3.99, category: "drinks" },
  { id: "d2", name: "Iced Matcha Latte", description: "Premium matcha, oat milk, lightly sweetened", price: 4.99, category: "drinks" },
  { id: "d3", name: "Mango Smoothie", description: "Fresh mango, banana, coconut milk blend", price: 5.49, category: "drinks" },
  { id: "d4", name: "Sparkling Water", description: "San Pellegrino 500ml", price: 2.99, category: "drinks" },
];
