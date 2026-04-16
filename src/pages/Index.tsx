import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Zap, FileText, Palette, Download, ArrowRight } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl">SwiftBill</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild><Link to="/login">Sign In</Link></Button>
            <Button asChild><Link to="/signup">Get Started</Link></Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-24 md:py-32 text-center max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
          <Zap className="w-3.5 h-3.5" /> Professional invoices in under 60 seconds
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">
          Beautiful invoices,
          <br />
          <span className="text-primary">sent instantly.</span>
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
          SwiftBill helps freelancers and small businesses create stunning, professional invoices and get paid faster.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-lg px-8 py-6 gap-2">
            <Link to="/signup">Start Free <ArrowRight className="w-5 h-5" /></Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
            <Link to="/login">Sign In</Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 pb-24 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: FileText, title: 'Smart Invoice Builder', desc: 'Dynamic item management with auto-calculated totals. Just fill and send.' },
            { icon: Palette, title: '3 Premium Templates', desc: 'Minimal, Corporate, or Modern — each with light and dark mode support.' },
            { icon: Download, title: 'Export Anywhere', desc: 'Download as PDF, PNG, print directly, or share via public link.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-8 rounded-2xl border border-border/50 bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-5">
                <Icon className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} SwiftBill. Built for speed.
        </div>
      </footer>
    </div>
  );
};

export default Index;
