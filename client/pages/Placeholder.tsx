import { useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { MessageSquare, ArrowRight } from "lucide-react";

const Placeholder = () => {
  const location = useLocation();

  // Get a friendly name from the path
  const pathName = location.pathname
    .split("/")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navigation />

      <div className="flex-1 flex items-center justify-center py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8 inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-100">
            <MessageSquare className="text-primary" size={40} />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {pathName}
          </h1>

          <p className="text-xl text-foreground/60 mb-8">
            This page is coming soon! Tell us what you'd like to see here.
          </p>

          <div className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 p-8 mb-8">
            <p className="text-sm text-foreground/70 mb-4">
              This is a placeholder page. As you build out your application, you
              can replace this content with your actual page design.
            </p>
            <p className="text-xs text-foreground/50">
              Location: {location.pathname}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-1"
            >
              Back to Home
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <button className="px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Placeholder;
