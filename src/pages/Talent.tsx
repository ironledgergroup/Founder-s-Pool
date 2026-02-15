import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Upload, Sparkles, TrendingUp, Users } from "lucide-react";
import { toast } from "sonner";

const benefits = [
  {
    icon: Sparkles,
    title: "Exclusive Opportunities",
    description: "Access roles with international startups you won't find on job boards.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Work with high-growth companies and sharpen your skills on a global stage.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Join a curated network of top-performing sales professionals in South Africa.",
  },
];

const Talent = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Application submitted! We'll be in touch soon.");
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 gradient-pool overflow-hidden">
        <div className="absolute inset-0 gradient-pool-radial" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-coral text-sm font-medium mb-6">
              For Sales Professionals
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Join The Founders' Pool
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              We're building a curated community of South Africa's best SDRs,
              BDRs, and sales professionals. No guarantees — but real
              opportunities with international startups that value what you
              bring.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">
            What Being in the Pool Means
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-20">
            {benefits.map((b) => (
              <div key={b.title} className="text-center p-6">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <b.icon className="text-accent" size={24} />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{b.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-3">
              Apply to Join
            </h2>
            <p className="text-muted-foreground text-center mb-10">
              Share your details and we'll review your profile for upcoming opportunities.
            </p>

            {submitted ? (
              <div className="text-center py-16 bg-card rounded-2xl border border-border">
                <CheckCircle className="text-accent mx-auto mb-4" size={48} />
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                  You're In the Queue
                </h3>
                <p className="text-muted-foreground">
                  We'll review your application and reach out if there's a fit. Stay sharp.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="john@example.com" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="role">Current Role *</Label>
                    <Input id="role" placeholder="SDR at Company X" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="experience">Years of Sales Experience *</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select experience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-1">0–1 years</SelectItem>
                        <SelectItem value="1-3">1–3 years</SelectItem>
                        <SelectItem value="3-5">3–5 years</SelectItem>
                        <SelectItem value="5+">5+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="linkedin">LinkedIn Profile *</Label>
                  <Input id="linkedin" placeholder="https://linkedin.com/in/yourname" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="skills">Key Skills & Certifications</Label>
                  <Textarea
                    id="skills"
                    placeholder="e.g., HubSpot certified, outbound prospecting, SaaS experience..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="why">Why do you want to join the pool?</Label>
                  <Textarea
                    id="why"
                    placeholder="Tell us what drives you and what you're looking for..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Upload CV (optional)</Label>
                  <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-accent/50 transition-colors cursor-pointer">
                    <Upload className="mx-auto text-muted-foreground mb-2" size={24} />
                    <p className="text-sm text-muted-foreground">
                      Drag & drop your CV here, or click to browse
                    </p>
                    <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
                  </div>
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  Submit Application
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Talent;
