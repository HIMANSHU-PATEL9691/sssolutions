import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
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

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          
          {/* LOGO SECTION */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div 
              whileHover={{ rotate: [0, -10, 10, 0] }} 
              transition={{ duration: 0.5 }}
            >
              <img
                src={logo}
                alt="S. S. Solution Logo"
                className="h-10 w-auto object-contain"
              />
            </motion.div>

            <div className="leading-tight">
              <p className="font-bold text-foreground group-hover:text-primary transition-colors">
                S. S. Solution
              </p>
              <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">
                Software & Digital Services
              </p>
            </div>
          </Link>

          {/* DESKTOP NAV LINKS */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;

              return (
                <Link key={link.name} to={link.href} className="relative py-2">
                  <span
                    className={`text-sm font-medium transition-colors ${
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.name}
                  </span>
                  {isActive && (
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
            
            {/* IMPROVED THEME TOGGLE WRAPPER */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="h-10 w-10 flex items-center justify-center rounded-full border border-border/50 bg-secondary/30 backdrop-blur-sm shadow-sm overflow-hidden group/toggle"
            >
              <ThemeToggle />
            </motion.div>

            <Link to="/contact">
              <Button variant="hero" size="lg" className="shadow-lg shadow-primary/20">
                Get Started
              </Button>
            </Link>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="md:hidden flex items-center gap-3">
            {/* MATCHED MOBILE TOGGLE STYLE */}
            <div className="h-10 w-10 flex items-center justify-center rounded-full border border-border/50 bg-secondary/30">
              <ThemeToggle />
            </div>

            <button
              aria-label="Toggle Menu"
              onClick={() => setIsOpen((prev) => !prev)}
              className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"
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
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-border/50 bg-background/95 backdrop-blur-lg absolute left-0 right-0 top-20 shadow-xl"
            >
              <div className="p-4 space-y-2">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.href;

                  return (
                    <Link
                      key={link.name}
                      to={link.href}
                      className={`block px-4 py-3 rounded-xl font-medium transition-all ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

                <div className="pt-4">
                  <Link to="/contact">
                    <Button variant="hero" size="lg" className="w-full py-6 text-lg">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};