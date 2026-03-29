import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, Clock, Truck } from "lucide-react";
import heroImg from "@/assets/hero-delivery.jpg";

const features = [
  { icon: Zap, title: "Lightning Fast", desc: "Average delivery in 25 minutes" },
  { icon: ShieldCheck, title: "Hygiene First", desc: "Sealed packaging, safety certified" },
  { icon: Clock, title: "Always Fresh", desc: "Made to order, never sitting around" },
  { icon: Truck, title: "Free Delivery", desc: "On all orders over $15" },
];

const promos = [
  { title: "Lunch Combo", desc: "Any main + side + drink", price: "$14.99", tag: "Save $5" },
  { title: "Family Bundle", desc: "4 mains + 2 sides + 4 drinks", price: "$49.99", tag: "Best Value" },
  { title: "First Order", desc: "20% off your first order", price: "20% OFF", tag: "New Customer" },
];

const partners = [
  { name: "Uber Eats", url: "#" },
  { name: "DoorDash", url: "#" },
  { name: "Grubhub", url: "#" },
  { name: "Grab", url: "#" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Index = () => (
  <div>
    {/* Hero */}
    <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
      <img src={heroImg} alt="Premium delivery food packaging" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-[hsl(var(--hero-overlay)/0.65)]" />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-xl"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground leading-tight tracking-tight">
            Restaurant quality,<br />
            <span className="text-primary">delivered fast.</span>
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-md">
            Fresh meals crafted in our kitchen, packed with care, and delivered to your door in minutes.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/menu" className="px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg text-sm hover:opacity-90 transition-opacity">
              Order Online
            </Link>
            <Link to="/menu" className="px-8 py-3.5 border border-primary-foreground/30 text-primary-foreground font-semibold rounded-lg text-sm hover:bg-primary-foreground/10 transition-colors">
              View Menu
            </Link>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Features */}
    <section className="py-20 bg-surface">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center p-6">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-sm">{f.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Promotions */}
    <section className="py-20">
      <div className="container">
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl font-bold text-center mb-12">
          Today's <span className="text-primary">Deals</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {promos.map((p, i) => (
            <motion.div key={p.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="relative p-6 rounded-2xl border border-border bg-card hover:shadow-lg transition-shadow group"
            >
              <span className="absolute top-4 right-4 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">{p.tag}</span>
              <h3 className="font-display text-lg font-bold mt-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
              <p className="font-display text-2xl font-bold text-primary mt-4">{p.price}</p>
              <Link to="/menu" className="mt-4 inline-block px-5 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity">
                Order Now
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Delivery Partners */}
    <section className="py-20 bg-surface">
      <div className="container text-center">
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl font-bold mb-4">
          Also available on
        </motion.h2>
        <p className="text-muted-foreground mb-10">Order through your favorite delivery platform</p>
        <div className="flex flex-wrap justify-center gap-4">
          {partners.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl border border-border bg-card hover:shadow-md transition-shadow font-display font-bold text-sm"
            >
              {p.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Index;
