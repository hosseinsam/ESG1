import { Link } from "react-router-dom";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerColumns = [
    {
      title: "Brand",
      items: [
        { label: "About ESGPorts", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Contact Us", href: "/contact" },
        { label: "Blog", href: "/blog" },
      ],
    },
    {
      title: "Solutions",
      items: [
        { label: "Enterprise Solutions", href: "/solutions/enterprise" },
        { label: "NGO Solutions", href: "/solutions/ngo" },
        { label: "Partner Programs", href: "/solutions/partners" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      title: "Platform",
      items: [
        { label: "How It Works", href: "/how-it-works" },
        { label: "Dashboard", href: "/platform" },
        { label: "API Docs", href: "/api-docs" },
        { label: "Security", href: "/security" },
      ],
    },
    {
      title: "Resources",
      items: [
        { label: "Whitepaper", href: "/whitepaper" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "Documentation", href: "/docs" },
        { label: "Status Page", href: "/status" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Token Disclaimer", href: "/disclaimer" },
        { label: "Compliance", href: "/compliance" },
      ],
    },
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Mail, href: "#", label: "Email" },
  ];

  return (
    <footer className="bg-white border-t border-slate-200/50">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Header Section */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link to="/" className="inline-flex">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">E</span>
                </div>
                <span className="font-bold text-lg text-primary">ESGPorts</span>
              </div>
            </Link>
            <p className="mt-4 text-sm text-foreground/60 leading-relaxed">
              Measuring, improving, and monetizing sustainability through
              blockchain-verified ESG performance.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2 rounded-lg bg-slate-100 text-primary hover:bg-primary hover:text-white transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Columns */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wide">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="text-sm text-foreground/60 hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200/50" />

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-sm text-foreground/60">
            © {currentYear} ESGPorts. All rights reserved.
          </p>

          {/* Status Indicator */}
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-foreground/60">System Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
