import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Target, TrendingUp, Globe, Zap, Shield } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const stats = [
  { value: "50+", label: "Curated Talent" },
  { value: "12+", label: "Countries Served" },
  { value: "95%", label: "Placement Success" },
];

const valueProps = [
  {
    icon: Target,
    title: "Stage-Fit Matching",
    description: "We don't just find salespeople. We match curated SDRs and BDRs to your startup's exact growth stage and ICP.",
  },
  {
    icon: Globe,
    title: "Global Reach, Local Talent",
    description: "South Africa's world-class sales professionals, timezone-aligned and culturally fluent for international markets.",
  },
  {
    icon: Zap,
    title: "Speed to Revenue",
    description: "Skip the 3-month ramp. Our pre-vetted talent hits the ground running with proven playbooks and pipeline discipline.",
  },
  {
    icon: Shield,
    title: "Curated, Not Crowded",
    description: "This isn't a job board. Every candidate is hand-selected, interview-tested, and backed by real performance data.",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 gradient-pool opacity-80" />
        <div className="absolute inset-0 gradient-pool-radial" />

        {/* Decorative circles */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full border border-pool-glow/20 pool-ripple" />
        <div className="absolute bottom-1/3 left-1/6 w-40 h-40 rounded-full border border-pool-glow/10 pool-ripple-delayed" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="animate-fade-in-up">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-coral text-sm font-medium mb-6">
                Curated Sales Talent for Startups
              </span>
            </div>

            <h1 className="animate-fade-in-up font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6">
              The Founders'{" "}
              <span className="text-gradient-pool">Pool</span>
            </h1>

            <p className="animate-fade-in-up-delayed text-lg md:text-xl text-primary-foreground/80 max-w-xl mb-10 leading-relaxed">
              Where high-performing South African sales talent meets
              international founders ready to scale. Strategic. Selective.
              Results-driven.
            </p>

            <div className="animate-fade-in-up-delayed-2 flex flex-wrap gap-4">
              <Link to="/talent">
                <Button variant="hero" size="xl">
                  Join the Talent Pool
                  <ArrowRight size={20} />
                </Button>
              </Link>
              <Link to="/founders">
                <Button variant="hero-outline" size="xl">
                  Connect as a Founder
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 flex gap-10">
              {stats.map((stat) => (
                <div key={stat.label} className="animate-fade-in-up-delayed-2">
                  <div className="font-heading text-3xl md:text-4xl font-bold text-coral">
                    {stat.value}
                  </div>
                  <div className="text-primary-foreground/60 text-sm mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why The Founders' Pool?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We bridge the gap between exceptional South African sales talent
              and international startups hungry for growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {valueProps.map((prop) => (
              <div
                key={prop.title}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                  <prop.icon className="text-accent" size={24} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                  {prop.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "01",
                icon: Users,
                title: "Tell Us What You Need",
                description: "Share your growth stage, ICP, and the type of sales talent that would move the needle.",
              },
              {
                step: "02",
                icon: Target,
                title: "We Curate Your Match",
                description: "Our team hand-selects candidates from the pool based on fit, experience, and drive.",
              },
              {
                step: "03",
                icon: TrendingUp,
                title: "Scale With Confidence",
                description: "Onboard talent that's already aligned with your motion and ready to produce results.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="text-5xl font-heading font-bold text-accent/20 mb-4">
                  {item.step}
                </div>
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-5">
                  <item.icon className="text-primary-foreground" size={24} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 gradient-pool overflow-hidden">
        <div className="absolute inset-0 gradient-pool-radial" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-pool-glow/10 pool-ripple" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Dive In?
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-xl mx-auto mb-10">
            Whether you're building a sales team or looking for your next big
            opportunity, the pool is open.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/talent">
              <Button variant="hero" size="xl">
                I'm Sales Talent
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Link to="/founders">
              <Button variant="hero-outline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                I'm a Founder
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
