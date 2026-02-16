import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Target, TrendingUp, Globe, AlertCircle, CheckCircle, Lightbulb, Award } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const problems = [
  {
    icon: AlertCircle,
    title: "Roles Are Unclear",
    description: "Founders often hire without defining the actual job to be done.",
  },
  {
    icon: AlertCircle,
    title: "Expectations Are Overloaded",
    description: "Early sales hires are expected to wear too many hats, leading to burnout.",
  },
  {
    icon: AlertCircle,
    title: "Juniors Lack Structure",
    description: "Without clear direction and playbooks, talent can't succeed.",
  },
];

const founderBenefits = [
  {
    icon: Target,
    title: "Hire With Intention",
    description: "We work to understand your company stage, sales motion, and what success looks like in the first 30, 60, and 90 days.",
  },
  {
    icon: Users,
    title: "Fast Learners & Adaptors",
    description: "Talent that learns quickly, works independently without micromanagement, and communicates clearly.",
  },
  {
    icon: TrendingUp,
    title: "Growth-Oriented",
    description: "Sales professionals motivated by growth and impact, not just a paycheck.",
  },
];

const talentBenefits = [
  {
    icon: Globe,
    title: "International Exposure",
    description: "Work with global companies and expand your professional network across borders.",
  },
  {
    icon: Award,
    title: "Clear Growth Paths",
    description: "Roles where performance matters and there are real opportunities to advance your career.",
  },
  {
    icon: TrendingUp,
    title: "Flexible Opportunities",
    description: "Options to work as independent contractors or full-time hires, based on what suits you.",
  },
];

const saAdvantages = [
  {
    title: "Strong Communication Skills",
    description: "Clear, professional communication with a neutral accent that resonates globally.",
  },
  {
    title: "Accountability & Ownership",
    description: "A natural sense of responsibility and ownership over results and client relationships.",
  },
  {
    title: "Client-First Mentality",
    description: "A deep understanding of putting the client at the center of everything.",
  },
  {
    title: "High Performance With Clarity",
    description: "When expectations are clear and structure is in place, SA talent consistently exceeds them.",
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

        {/* Decorative animated circles */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full border border-pool-glow/20 pool-ripple" />
        <div className="absolute bottom-1/3 left-1/6 w-40 h-40 rounded-full border border-pool-glow/10 pool-ripple-delayed" />
        <div className="absolute top-1/3 left-1/3 w-32 h-32 rounded-full border border-pool-glow/10 pool-ripple" style={{ animationDelay: '0.5s' }} />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="animate-fade-in-up">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/25 backdrop-blur-sm text-coral text-sm font-medium mb-6 border border-coral/20 hover:bg-accent/35 transition-all duration-300">
                Curated Sales Talent for Global Founders
              </span>
            </div>

            <h1 className="animate-fade-in-up font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6">
              The Founders'{" "}
              <span className="text-gradient-pool animate-gradient-shift">Pool</span>
            </h1>

            <p className="animate-fade-in-up-delayed text-lg md:text-xl text-primary-foreground/90 max-w-2xl mb-4 leading-relaxed font-medium">
              Hiring early sales talent shouldn't feel like guesswork.
            </p>

            <p className="animate-fade-in-up-delayed text-base md:text-lg text-primary-foreground/80 max-w-2xl mb-10 leading-relaxed">
              The Founders' Pool connects international founders with high-quality South African SDRs, BDRs, and junior AEs who are <span className="font-semibold text-primary-foreground">accountable, growth-oriented, and ready to hit the ground running</span>.
            </p>

            <div className="animate-fade-in-up-delayed-2 flex flex-wrap gap-4">
              <Link to="/talent">
                <Button variant="hero" size="xl" className="btn-hover shadow-lg hover:shadow-2xl hover:shadow-coral/50">
                  Join the Talent Pool
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/founders">
                <Button variant="hero-outline" size="xl" className="btn-hover border-primary-foreground/40 hover:border-primary-foreground/60 hover:bg-primary-foreground/10 shadow-lg hover:shadow-xl hover:shadow-primary-foreground/20">
                  Connect as a Founder
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Exists */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -ml-48 -mb-48" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 animate-slide-up">
              Why The Founders' Pool Exists
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Most companies don't struggle to find talent. They struggle to define what they actually need.
            </p>
          </div>

          <div className="max-w-3xl mx-auto mb-12">
            <p className="text-foreground text-lg mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: '0.15s' }}>
              Early-stage sales hires often fail because:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {problems.map((problem, idx) => (
                <div
                  key={problem.title}
                  className="card-hover p-6 rounded-xl bg-card border border-border backdrop-blur-sm hover:border-coral/50 group animate-slide-up"
                  style={{ animationDelay: `${0.2 + idx * 0.1}s` }}
                >
                  <div className="relative mb-3">
                    <div className="absolute inset-0 bg-coral/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
                    <problem.icon className="text-coral mb-3 relative z-10 group-hover:scale-110 transition-transform duration-300" size={28} />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2 group-hover:text-coral transition-colors">{problem.title}</h3>
                  <p className="text-muted-foreground text-sm">{problem.description}</p>
                </div>
              ))}
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-r from-accent/10 via-accent/5 to-transparent border border-accent/30 backdrop-blur-sm animate-slide-up" style={{ animationDelay: '0.5s' }}>
              <p className="text-foreground leading-relaxed">
                <span className="font-heading font-semibold text-accent">The Founders' Pool was built to change that.</span> We focus on clarity first — understanding the problem the hire needs to solve — and then matching founders with talent that fits now, not just on paper.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Founders */}
      <section className="py-24 bg-muted/50 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute -top-96 -right-96 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute -bottom-32 left-1/2 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-50" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 animate-slide-up">
              For Founders
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Hire with intention, not urgency. Whether you're building your first sales team or expanding into new markets, we help you access vetted South African sales talent that moves the needle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
            {founderBenefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className="card-hover group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${0.2 + idx * 0.1}s` }}
              >
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-5 group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-300">
                  <div className="absolute inset-0 rounded-xl bg-primary/20 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300" />
                  <benefit.icon className="text-primary relative z-10 group-hover:scale-125 transition-transform duration-300" size={24} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/30 backdrop-blur-sm animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <p className="text-foreground text-center leading-relaxed">
              We work with you to understand your company stage, your sales motion, and what success looks like in the first <span className="font-semibold text-primary">30, 60, and 90 days</span>. Then we connect you with talent aligned to that — not a generic job description.
            </p>
          </div>
        </div>
      </section>

      {/* For Sales Talent */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -ml-48 -mt-48" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -mr-48 -mb-48" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 animate-slide-up">
              For Sales Talent
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              This isn't mass recruitment. It's positioning. For ambitious SDRs, BDRs, and junior AEs who want exposure, clarity, and real opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
            {talentBenefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className="card-hover group p-8 rounded-2xl bg-card border border-border hover:border-accent/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${0.2 + idx * 0.1}s` }}
              >
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center mb-5 group-hover:from-accent/30 group-hover:to-accent/10 transition-all duration-300">
                  <div className="absolute inset-0 rounded-xl bg-accent/20 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300" />
                  <benefit.icon className="text-accent relative z-10 group-hover:scale-125 transition-transform duration-300" size={24} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-accent/10 via-accent/5 to-transparent border border-accent/30 backdrop-blur-sm mb-12 animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <p className="text-foreground text-center leading-relaxed mb-6">
              There are no guarantees — but there is <span className="font-semibold text-accent">intention</span>. We focus on skills, mindset, certifications, coachability, and long-term potential.
            </p>
            <div className="text-center">
              <Link to="/talent">
                <Button variant="hero" size="lg" className="btn-hover">
                  Apply to Join
                  <ArrowRight size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why South African Talent */}
      <section className="py-24 bg-muted/50 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-1/2 -right-48 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-40" />
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-accent/5 rounded-full blur-3xl opacity-30" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 animate-slide-up">
              Why South African Talent?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              From experience working with international founders and companies, one thing is consistent: They're often pleasantly surprised.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {saAdvantages.map((advantage, idx) => (
              <div
                key={idx}
                className="card-hover flex gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${0.2 + (idx % 2) * 0.1}s` }}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center shrink-0 mt-1 group-hover:from-primary/50 group-hover:to-primary/20 transition-all duration-300">
                  <CheckCircle className="text-primary group-hover:scale-110 transition-transform duration-300" size={16} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{advantage.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{advantage.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/30 backdrop-blur-sm text-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <p className="text-foreground leading-relaxed">
              When given the right structure, SA talent doesn't just meet expectations — they <span className="font-semibold text-primary">often exceed them</span>.
            </p>
          </div>
        </div>
      </section>

      {/* About the Founder */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="card-hover p-8 md:p-12 rounded-2xl bg-gradient-to-br from-card to-card/50 border border-border backdrop-blur-sm hover:border-accent/30 hover:shadow-2xl transition-all duration-300 group animate-scale-in">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center shrink-0 group-hover:from-accent/40 group-hover:to-accent/20 transition-all duration-300 relative">
                  <div className="absolute inset-0 rounded-full bg-accent/20 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300" />
                  <Users className="text-accent relative z-10 group-hover:scale-110 transition-transform duration-300" size={32} />
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    About the Founder
                  </h2>
                  <p className="text-coral font-medium text-sm bg-gradient-to-r from-coral to-coral/70 bg-clip-text text-transparent">Mbali Mahlangu</p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-4">
                The Founders' Pool was founded by Mbali Mahlangu, a sales and recruitment professional with experience working across South African and international markets.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Having seen firsthand how unclear roles, rushed hiring, and misaligned expectations derail early sales teams, Mbali built The Founders' Pool to bridge the gap between ambitious founders and capable talent.
              </p>

              <p className="text-foreground font-heading font-semibold mt-6 pt-6 border-t border-border/50 group-hover:text-accent transition-colors">
                This isn't about filling roles. It's about building teams that work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-32 gradient-pool overflow-hidden">
        <div className="absolute inset-0 gradient-pool-radial" />

        {/* Animated decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-pool-glow/10 pool-ripple" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full border border-pool-glow/5 pool-ripple-delayed" />
        <div className="absolute bottom-1/4 left-1/3 w-48 h-48 rounded-full border border-pool-glow/5 pool-ripple" style={{ animationDelay: '0.5s' }} />

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up leading-tight">
            Ready to Dive In?
          </h2>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-12 animate-fade-in-up-delayed leading-relaxed">
            Whether you're building a sales team or looking for your next opportunity with intention, the pool is open.
          </p>
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up-delayed-2">
            <Link to="/talent">
              <Button variant="hero" size="xl" className="btn-hover shadow-lg hover:shadow-xl hover:shadow-coral/50">
                I'm Sales Talent
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/founders">
              <Button variant="hero-outline" size="xl" className="btn-hover border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground shadow-lg hover:shadow-xl hover:shadow-primary-foreground/30">
                I'm a Founder
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
