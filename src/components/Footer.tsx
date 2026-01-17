import { motion } from "framer-motion";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowUpRight,
} from "lucide-react";

const footerLinks = {
  software: [
    "Accounting & Billing",
    "Manufacturing ERP",
    "Construction Management",
    "School ERP",
    "Retail & Distribution",
  ],
  services: [
    "Website Development",
    "Digital Marketing",
    "SEO Services",
    "Training Programs",
    "Placement Assistance",
  ],
  company: ["About Us", "Careers", "Blog", "Contact", "Support"],
};

const socialLinks = [
  { icon: Facebook, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Linkedin, href: "#" },
  { icon: Instagram, href: "https://www.instagram.com/sssolution__indore/" },
];

export const Footer = () => {
  return (
    <footer className="relative bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary via-blue-500 to-violet-500 flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">
                  SS
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg">
                  S. S. Solution
                </span>
                <span className="text-[10px] text-muted-foreground -mt-1">
                  Software & Digital Services
                </span>
              </div>
            </motion.div>

            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-sm">
              Leading IT & Software Solutions company providing 80+ business-specific
              software categories, website development, digital marketing, and
              training programs.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Software */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-4">
              Software
            </h4>
            <ul className="space-y-3">
              {footerLinks.software.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    {link}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    {link}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    {link}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 S. S. Solution. All rights reserved.
          </p>

          {/* 🔥 Highlighted Collaboration */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm text-muted-foreground"
          >
            Collaborated with{" "}
            <motion.a
              href="https://digitalflyhigh.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative font-semibold bg-gradient-to-r from-primary via-blue-500 to-violet-500 bg-clip-text text-transparent"
              whileHover={{ y: -2 }}
            >
              DFHS
              <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-gradient-to-r from-primary to-violet-500 rounded-full opacity-60" />
            </motion.a>
          </motion.p>
        </div>
      </div>
    </footer>
  );
};
