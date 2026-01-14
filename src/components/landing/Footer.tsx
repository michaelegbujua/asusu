import { motion } from "framer-motion";
import CowrieIcon from "@/components/ui/CowrieIcon";

const footerLinks = {
  Product: ["Features", "Pricing", "Languages", "Culture Hub"],
  Company: ["About", "Blog", "Careers", "Press"],
  Resources: ["Help Center", "Community", "Educators", "API"],
  Legal: ["Privacy", "Terms", "Cookies"],
};

export const Footer = () => {
  return (
    <footer className="bg-muted py-16">
      <div className="container px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <CowrieIcon size={28} />
              <span className="font-display text-xl font-bold">Diaspora</span>
            </motion.div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Reconnecting the African diaspora with heritage through language and culture.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4 text-sm">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 Diaspora Languages. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              𝕏
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              📸
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              ▶️
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              💼
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
