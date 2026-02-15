import { Link } from "react-router-dom";
import { Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <h3 className="font-heading text-2xl font-bold mb-3">
              The Founders' <span className="text-coral">Pool</span>
            </h3>
            <p className="text-primary-foreground/70 max-w-md leading-relaxed">
              Curated sales talent from South Africa, matched with international
              startups ready to scale. Strategic, selective, results-driven.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-coral">Navigate</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">Home</Link>
              <Link to="/talent" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">For Talent</Link>
              <Link to="/founders" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">For Founders</Link>
              <Link to="/insights" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">Insights</Link>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-coral">Connect</h4>
            <div className="flex flex-col gap-2">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                <Linkedin size={16} /> LinkedIn
              </a>
              <a href="mailto:hello@thefounderspool.com" className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                <Mail size={16} /> hello@thefounderspool.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-primary-foreground/50 text-sm">
          © {new Date().getFullYear()} The Founders' Pool. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
