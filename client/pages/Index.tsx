import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Play,
  CheckCircle,
  BarChart3,
  Shield,
  Zap,
  TrendingUp,
  Award,
  Globe,
  Users,
  FileText,
  Leaf,
} from "lucide-react";

const Index = () => {
  const featureCards = [
    {
      icon: FileText,
      title: "Enterprises",
      subtitle: "Seeking Compliance & ROI",
      description:
        "Streamline ESG compliance, improve reporting accuracy, and unlock financial incentives with verified data.",
      cta: "Learn More",
      href: "/solutions/enterprise",
      bgColor: "from-blue-50 to-blue-100/50",
    },
    {
      icon: Leaf,
      title: "NGOs & Citizens",
      subtitle: "Seeking Impact & Transparency",
      description:
        "Track sustainability impact, earn rewards for environmental action, and participate in a transparent ecosystem.",
      cta: "Learn More",
      href: "/solutions/ngo",
      bgColor: "from-green-50 to-green-100/50",
    },
    {
      icon: Zap,
      title: "Partners & Investors",
      subtitle: "Seeking Technology & Tokenomics",
      description:
        "Access robust APIs, explore tokenized assets, and invest in verified ESG projects with blockchain transparency.",
      cta: "Learn More",
      href: "/solutions/partners",
      bgColor: "from-teal-50 to-teal-100/50",
    },
  ];

  const pillars = [
    {
      icon: BarChart3,
      title: "ESG Assessment",
      description:
        "Comprehensive, AI-powered ESG scoring tailored to your industry and risk profile.",
    },
    {
      icon: Shield,
      title: "Blockchain Security",
      description:
        "Immutable verification of sustainability claims with transparent, tamper-proof records.",
    },
    {
      icon: TrendingUp,
      title: "Data Intelligence",
      description:
        "Advanced analytics and actionable insights to drive continuous ESG improvement.",
    },
    {
      icon: Award,
      title: "Tokenized Incentives",
      description:
        "Monetize sustainability performance through verified ESG credits and tokens.",
    },
  ];

  const industries = [
    {
      name: "Ports & Logistics",
      metrics:
        "Carbon tracking, supply chain transparency, compliance reporting",
    },
    {
      name: "Energy & Infrastructure",
      metrics: "Renewable tracking, emissions reduction, grid sustainability",
    },
    {
      name: "Corporations",
      metrics: "Scope 1-3 emissions, social impact, governance transparency",
    },
    {
      name: "Governments",
      metrics: "Climate goals, SDG alignment, public accountability",
    },
  ];

  const benefits = [
    {
      metric: "90%",
      label: "Faster Compliance",
      description: "Automated reporting and real-time dashboards",
    },
    {
      metric: "2x",
      label: "Data Accuracy",
      description: "Blockchain-verified sustainability metrics",
    },
    {
      metric: "40%",
      label: "Cost Reduction",
      description: "Streamlined ESG operations and monitoring",
    },
    {
      metric: "100%",
      label: "Transparency",
      description: "Immutable audit trails for stakeholders",
    },
  ];

  const trustLogos = [
    "Global ESG Standard",
    "ISO Certified",
    "SDG Aligned",
    "Blockchain Verified",
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-50">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 right-20 w-72 h-72 bg-secondary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8 animate-slide-up">
              <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                  Sustainability{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                    Verified
                  </span>{" "}
                  by Blockchain
                </h1>
                <p className="text-xl text-foreground/70 max-w-lg">
                  Measure, improve, and monetize ESG performance with
                  blockchain-secured data intelligence.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-1 flex items-center justify-center gap-2">
                  Start ESG Assessment
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
                <button className="px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-colors flex items-center justify-center gap-2">
                  <Play size={20} />
                  Watch Demo
                </button>
              </div>

              {/* Trust Text */}
              <p className="text-sm text-foreground/60">
                Trusted by global enterprises and sustainability-focused
                organizations
              </p>
            </div>

            {/* Visual Element */}
            <div className="relative h-96 md:h-full hidden md:block">
              <div className="absolute inset-0 glass rounded-2xl p-8 flex items-center justify-center">
                <div className="space-y-4 w-full">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="h-12 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg animate-pulse"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 md:py-16 border-y border-slate-200/50 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-foreground/60 uppercase tracking-wide mb-8">
            Standards & Certifications
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {trustLogos.map((logo, i) => (
              <div
                key={i}
                className="flex items-center justify-center p-6 rounded-lg bg-white border border-slate-200/50 hover:border-primary/20 transition-colors group cursor-pointer"
              >
                <span className="text-sm font-semibold text-foreground/60 group-hover:text-primary transition-colors text-center">
                  {logo}
                </span>
              </div>
            ))}
          </div>

          {/* Live Metrics */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                2.5M+
              </div>
              <p className="text-sm text-foreground/60">
                Transactions Verified
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">
                50K+
              </div>
              <p className="text-sm text-foreground/60">MTons Carbon Offset</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
                180+
              </div>
              <p className="text-sm text-foreground/60">Countries Covered</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                $2B+
              </div>
              <p className="text-sm text-foreground/60">ESG Assets Tracked</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards - The Trifecta */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Solutions for Everyone
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Whether you're an enterprise, NGO, or partner, ESGPorts has
              tailored solutions for your sustainability goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featureCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={i}
                  className={`group rounded-2xl p-8 bg-gradient-to-br ${card.bgColor} border border-slate-200/50 hover:border-primary/30 transition-all hover:shadow-lg hover:-translate-y-2`}
                >
                  <div className="mb-6 p-3 bg-white rounded-lg w-fit group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon size={28} />
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm font-semibold text-primary mb-4 uppercase tracking-wide">
                    {card.subtitle}
                  </p>
                  <p className="text-foreground/70 mb-6 leading-relaxed">
                    {card.description}
                  </p>

                  <Link
                    to={card.href}
                    className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-4 transition-all"
                  >
                    {card.cta}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Pillars - 2x2 Grid */}
      <section className="py-16 md:py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Core Pillars
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              The foundation of ESGPorts: comprehensive assessment, secure
              verification, intelligent insights, and sustainable incentives.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={i}
                  className="glass rounded-2xl p-8 hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="p-3 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg w-fit mb-6">
                    <Icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              A simple four-step process to transform your sustainability
              reporting.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Collect", desc: "Gather ESG data" },
              { step: "2", title: "Analyze", desc: "Score performance" },
              { step: "3", title: "Improve", desc: "Action insights" },
              { step: "4", title: "Monetize", desc: "Earn incentives" },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="rounded-2xl border-2 border-primary/20 p-8 text-center hover:border-primary transition-colors">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary text-white font-bold text-xl mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-foreground/60">{item.desc}</p>
                </div>

                {/* Arrow */}
                {i < 3 && (
                  <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2">
                    <ArrowRight className="text-primary" size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Use Cases */}
      <section className="py-16 md:py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Industry Solutions
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Tailored ESG solutions for your specific industry needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {industries.map((industry, i) => (
              <div
                key={i}
                className="group glass rounded-2xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg group-hover:from-primary group-hover:to-secondary transition-colors">
                    <Globe
                      className="text-primary group-hover:text-white transition-colors"
                      size={24}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {industry.name}
                    </h3>
                    <p className="text-sm text-foreground/60">
                      {industry.metrics}
                    </p>
                  </div>
                  <ArrowRight
                    className="text-primary group-hover:translate-x-2 transition-transform"
                    size={20}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Value Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Measurable Business Impact
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Real results from enterprises using ESGPorts.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/50 p-8 text-center hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-center gap-2 mb-4">
                  <TrendingUp className="text-secondary" size={20} />
                  <div className="text-4xl font-bold text-primary">
                    {benefit.metric}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {benefit.label}
                </h3>
                <p className="text-sm text-foreground/60">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary/10 to-secondary/10 border-y border-primary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Turn ESG Compliance Into{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Competitive Advantage
            </span>
          </h2>
          <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Start your ESG transformation today. Our experts will guide you
            through every step.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-1 flex items-center justify-center gap-2">
              Request a Demo
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <button className="px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-colors">
              Talk to an Expert
            </button>
          </div>

          <p className="mt-8 text-sm text-foreground/60">
            No credit card required. Free initial assessment.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
