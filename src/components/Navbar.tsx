import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {ThemeToggle} from "@/components/ThemeToggle";
import { Link, useLocation } from "react-router-dom";

import logo from "@/assets/images/logo.png";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Software", href: "/software" },
  { name: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);

  /* Close menu on route change */
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  /* Close menu on outside click / ESC */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isOpen && navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen]);

  return (
    <motion.nav
      ref={navRef}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div whileHover={{ rotate: [0, -6, 6, 0] }}>
              <img src={logo} alt="Logo" className="h-10 w-auto" />
            </motion.div>
            <div>
              <p className="font-bold group-hover:text-primary transition-colors">
                S. S. Solution
              </p>
              <p className="text-[11px] text-muted-foreground uppercase tracking-wider">
                Software & Digital Services
              </p>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = location.pathname === link.href;
              return (
                <Link key={link.name} to={link.href} className="relative py-2">
                  <span
                    className={`text-sm font-medium ${
                      active
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.name}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden md:flex items-center gap-4">
            {/* 🔥 SAME ThemeToggle UI as Navigation */}
            <ThemeToggle />

            <Link to="/contact">
              <Button variant="hero" size="lg">
                Get Started
              </Button>
            </Link>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="md:hidden flex items-center gap-3">
            {/* 🔥 SAME ThemeToggle UI as Navigation */}
            <ThemeToggle />

            <button
              aria-label="Toggle Menu"
              onClick={() => setIsOpen((p) => !p)}
              className="h-10 w-10 flex items-center justify-center rounded-full
                         bg-primary/10 text-primary
                         hover:bg-primary hover:text-white transition-colors"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden absolute top-20 left-0 right-0 bg-background/95 backdrop-blur-lg border-t border-border/50 shadow-xl"
            >
              <div className="p-4 space-y-2">
                {navLinks.map((link) => {
                  const active = location.pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      to={link.href}
                      className={`block px-4 py-3 rounded-xl font-medium ${
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

                <Link to="/contact" className="block pt-4">
                  <Button variant="hero" size="lg" className="w-full py-6">
                    Get Started
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
