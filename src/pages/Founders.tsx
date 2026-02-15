import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, DollarSign, Clock, Award, Globe } from "lucide-react";
import { toast } from "sonner";

const benefits = [
  {
    icon: DollarSign,
    title: "Cost-Effective Scaling",
    description: "World-class talent at a fraction of US/UK hiring costs, without compromising quality.",
  },
  {
    icon: Clock,
    title: "Timezone Aligned",
    description: "South African professionals overlap with European and partial US time zones for seamless collaboration.",
  },
  {
    icon: Award,
    title: "Pre-Vetted Excellence",
    description: "Every candidate is screened for communication, sales acumen, and cultural fit before they ever reach you.",
  },
  {
    icon: Globe,
    title: "Culturally Fluent",
    description: "South Africa's multicultural environment produces sales talent that adapts and connects globally.",
  },
];

const Founders = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Inquiry submitted! We'll reach out shortly.");
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 gradient-pool overflow-hidden">
        <div className="absolute inset-0 gradient-pool-radial" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-coral text-sm font-medium mb-6">
              For Founders & Startups
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Hire Sales Talent That Moves the Needle
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Stop searching through noise. Access a curated pool of
              high-performing South African SDRs and BDRs who are ready to
              plug into your sales motion and drive pipeline from day one.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-4">
            Why Hire From South Africa?
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            South Africa has become one of the world's top emerging markets for
            remote sales talent. Here's why founders keep coming back.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="group flex gap-5 p-6 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <b.icon className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">{b.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-3">
              Let's Talk Talent
            </h2>
            <p className="text-muted-foreground text-center mb-10">
              Tell us about your hiring needs and we'll match you with the right
              candidates from the pool.
            </p>

            {submitted ? (
              <div className="text-center py-16 bg-card rounded-2xl border border-border">
                <CheckCircle className="text-accent mx-auto mb-4" size={48} />
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                  We're On It
                </h3>
                <p className="text-muted-foreground">
                  Expect to hear from us within 24 hours with curated options.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="f-name">Your Name *</Label>
                    <Input id="f-name" placeholder="Jane Founder" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="f-email">Email *</Label>
                    <Input id="f-email" type="email" placeholder="jane@startup.com" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="f-company">Company Name *</Label>
                    <Input id="f-company" placeholder="YourStartup Inc." required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="f-stage">Company Stage *</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select stage" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pre-seed">Pre-Seed</SelectItem>
                        <SelectItem value="seed">Seed</SelectItem>
                        <SelectItem value="series-a">Series A</SelectItem>
                        <SelectItem value="series-b+">Series B+</SelectItem>
                        <SelectItem value="growth">Growth / Scale-up</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="f-roles">Roles You're Hiring For *</Label>
                  <Input id="f-roles" placeholder="e.g., 2x SDRs, 1x BDR Lead" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="f-details">Tell Us More</Label>
                  <Textarea
                    id="f-details"
                    placeholder="Your ICP, sales motion, tech stack, timeline..."
                    rows={4}
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  Request Talent
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Founders;
