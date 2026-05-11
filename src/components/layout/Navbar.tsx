import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import EventZoneLogo from "@/components/common/EventZoneLogo";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/PortfolioPage" },
  { name: "Expertise", path: "/ExpertisePage" },
  { name: "Contact", path: "/ContactPage" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-4 left-0 w-full z-50 px-6 transition-all duration-500",
        scrolled ? "top-2" : "top-4"
      )}
    >
      <div className={cn(
        "max-w-7xl mx-auto flex justify-between items-center px-8 py-2 transition-all duration-500",
        scrolled 
          ? "bg-background/70 backdrop-blur-xl border border-border shadow-2xl rounded-full" 
          : "bg-transparent"
      )}>
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <EventZoneLogo variant="small" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold tracking-wide transition-all",
                location.pathname === link.path 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="w-px h-6 bg-border mx-4" />
          <Link
            to="/ContactPage"
            className="bg-foreground text-background px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 bg-background/95 backdrop-blur-2xl z-40 flex flex-col items-center justify-center space-y-8 transition-all duration-500 md:hidden",
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full pointer-events-none"
        )}
      >
        <button
          className="absolute top-10 right-10 text-foreground"
          onClick={() => setIsOpen(false)}
        >
          Close
        </button>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className="text-4xl font-bold tracking-tighter"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
