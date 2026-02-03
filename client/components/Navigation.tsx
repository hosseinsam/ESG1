import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavDropdown {
  label: string;
  items: Array<{ label: string; href: string }>;
}

const navDropdowns: NavDropdown[] = [
  {
    label: "Solutions",
    items: [
      { label: "ESG Assessment", href: "/solutions/assessment" },
      { label: "Data Intelligence", href: "/solutions/data" },
      { label: "Tokenized Assets", href: "/solutions/tokenized" },
      { label: "DAO Governance", href: "/solutions/dao" },
    ],
  },
  {
    label: "Industries",
    items: [
      { label: "Ports & Logistics", href: "/industries/ports" },
      { label: "Energy & Infrastructure", href: "/industries/energy" },
      { label: "Corporations", href: "/industries/corporate" },
      { label: "Governments", href: "/industries/governments" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Documentation", href: "/resources/docs" },
      { label: "API Reference", href: "/resources/api" },
      { label: "Blog", href: "/resources/blog" },
      { label: "Whitepaper", href: "/resources/whitepaper" },
    ],
  },
];

const navLinks = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Platform", href: "/platform" },
  { label: "Community", href: "/community" },
  { label: "About", href: "/about" },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Handle scroll for shadow effect
  const handleScroll = () => {
    setScrolled(window.scrollY > 0);
  };

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", handleScroll);
  }

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    setOpenDropdown(null);
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          "bg-white/95 backdrop-blur-md border-b border-slate-200/50",
          scrolled && "shadow-lg",
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">E</span>
                </div>
                <span className="font-bold text-lg text-primary hidden sm:inline">
                  ESGPorts
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {/* Dropdowns */}
              {navDropdowns.map((dropdown) => (
                <div key={dropdown.label} className="relative group">
                  <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                    {dropdown.label}
                    <ChevronDown
                      size={16}
                      className="group-hover:rotate-180 transition-transform"
                    />
                  </button>
                  <div className="absolute left-0 mt-0 w-48 bg-white border border-slate-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pt-2">
                    {dropdown.items.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-slate-50 hover:text-primary transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              {/* Regular Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Buttons - Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              <button className="px-6 py-2 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg transition-colors">
                Login
              </button>
              <button className="px-6 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors">
                Request Assessment
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden border-t border-slate-200 animate-slide-up">
              <div className="px-4 py-4 space-y-4">
                {/* Mobile Dropdowns */}
                {navDropdowns.map((dropdown) => (
                  <div key={dropdown.label}>
                    <button
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === dropdown.label
                            ? null
                            : dropdown.label,
                        )
                      }
                      className="flex items-center justify-between w-full py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {dropdown.label}
                      <ChevronDown
                        size={16}
                        className={cn(
                          "transition-transform",
                          openDropdown === dropdown.label && "rotate-180",
                        )}
                      />
                    </button>
                    {openDropdown === dropdown.label && (
                      <div className="pl-4 py-2 space-y-2">
                        {dropdown.items.map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            className="block text-sm text-foreground/70 hover:text-primary transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Mobile Links */}
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="block py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Mobile CTA Buttons */}
                <div className="pt-4 border-t border-slate-200 space-y-2">
                  <button className="w-full px-4 py-2 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg transition-colors border border-primary">
                    Login
                  </button>
                  <button className="w-full px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors">
                    Request Assessment
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
      {/* Spacer for fixed nav */}
      <div className="h-16 md:h-20" />
    </>
  );
};

export default Navigation;
