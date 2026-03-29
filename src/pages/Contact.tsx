import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    toast.success("Message sent! We'll get back to you soon.");
    setName("");
    setMessage("");
  };

  return (
    <div className="pt-24 pb-20">
      <div className="container max-w-2xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-center mb-2"
        >
          Get in <span className="text-primary">Touch</span>
        </motion.h1>
        <p className="text-center text-muted-foreground mb-12">We'd love to hear from you</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {[
            { icon: Mail, label: "Email", value: "hello@ghosteats.com" },
            { icon: MapPin, label: "Location", value: "Cloud Kitchen District" },
            { icon: MessageCircle, label: "WhatsApp", value: "+1 234 567 8900" },
          ].map((info) => (
            <div key={info.label} className="text-center p-5 rounded-xl bg-card border border-border">
              <info.icon className="w-5 h-5 mx-auto mb-2 text-primary" />
              <p className="text-xs text-muted-foreground">{info.label}</p>
              <p className="text-sm font-semibold mt-1">{info.value}</p>
            </div>
          ))}
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div>
            <label htmlFor="name" className="text-sm font-medium mb-1.5 block">Name</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="text-sm font-medium mb-1.5 block">Message</label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help?"
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              required
            />
          </div>
          <button type="submit" className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            <Send className="w-4 h-4" /> Send Message
          </button>
        </motion.form>

        <div className="mt-8 text-center">
          <a
            href="https://wa.me/12345678900"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[hsl(142_70%_45%)] text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
