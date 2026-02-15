import Layout from "@/components/Layout";
import { ArrowRight, Calendar } from "lucide-react";

const posts = [
  {
    title: "Why South African SDRs Are the Secret Weapon for Global Startups",
    excerpt: "The talent arbitrage no one's talking about. From timezone alignment to cultural fluency, here's why SA sales talent is a founder's best-kept secret.",
    date: "Feb 10, 2026",
    category: "Hiring Strategy",
    readTime: "5 min read",
  },
  {
    title: "Building a Remote Sales Team: The Playbook",
    excerpt: "Hiring remote salespeople isn't the same as hiring in-office. Here's the framework we use to match talent to stage, motion, and culture — remotely.",
    date: "Jan 28, 2026",
    category: "Sales Operations",
    readTime: "7 min read",
  },
  {
    title: "From SDR to AE: Career Pathing in International Startups",
    excerpt: "The best sales talent wants growth. Here's how founders can design career paths that retain top performers and keep pipelines healthy.",
    date: "Jan 15, 2026",
    category: "Career Growth",
    readTime: "4 min read",
  },
  {
    title: "The Stage-Fit Framework: Matching Talent to Your Growth Phase",
    excerpt: "A Series A startup needs different sales DNA than a Series C. Our stage-fit framework ensures you're hiring the right profile at the right time.",
    date: "Jan 5, 2026",
    category: "Frameworks",
    readTime: "6 min read",
  },
];

const Insights = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 gradient-pool overflow-hidden">
        <div className="absolute inset-0 gradient-pool-radial" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-coral text-sm font-medium mb-6">
              The Founders' Pool Insights
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Thought Leadership & Strategy
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Deep dives on hiring, scaling sales teams, and breaking into new
              markets. Built for founders and talent who think strategically.
            </p>
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-6">
            {posts.map((post, i) => (
              <article
                key={i}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground text-xs">
                    <Calendar size={12} />
                    {post.date}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {post.readTime}
                  </span>
                </div>

                <h2 className="font-heading text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {post.title}
                </h2>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <span className="inline-flex items-center gap-1 text-accent text-sm font-medium group-hover:gap-2 transition-all">
                  Read more <ArrowRight size={14} />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-3">
            Stay in the Loop
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Get insights on hiring, scaling, and the SA sales talent market
            delivered to your inbox.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // placeholder
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              required
              className="flex-1 h-12 px-4 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              className="h-12 px-8 rounded-lg bg-accent text-accent-foreground font-heading font-medium hover:bg-accent/90 transition-colors shadow-md"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Insights;
