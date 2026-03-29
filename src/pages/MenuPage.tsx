import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { menuItems } from "@/data/menu";
import { useCart, MenuItem } from "@/context/CartContext";
import { toast } from "sonner";

const categories = [
  { key: "mains" as const, label: "Mains" },
  { key: "sides" as const, label: "Sides" },
  { key: "drinks" as const, label: "Drinks" },
];

const MenuItemCard = ({ item }: { item: MenuItem }) => {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(item);
    setAdded(true);
    toast.success(`${item.name} added to cart`);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-start justify-between gap-4 p-4 rounded-xl border border-border bg-card hover:shadow-sm transition-shadow"
    >
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-sm">{item.name}</h3>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
        <p className="font-display font-bold text-primary mt-2">${item.price.toFixed(2)}</p>
      </div>
      <button
        onClick={handleAdd}
        className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
          added ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-primary hover:text-primary-foreground"
        }`}
        aria-label={`Add ${item.name} to cart`}
      >
        {added ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
      </button>
    </motion.div>
  );
};

const MenuPage = () => {
  const [active, setActive] = useState<"mains" | "sides" | "drinks">("mains");

  return (
    <div className="pt-24 pb-20">
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-center mb-2"
        >
          Our <span className="text-primary">Menu</span>
        </motion.h1>
        <p className="text-center text-muted-foreground mb-10">Fresh ingredients, bold flavors</p>

        {/* Category tabs */}
        <div className="flex justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                active === cat.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {menuItems
            .filter((item) => item.category === active)
            .map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
