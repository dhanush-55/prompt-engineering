import { Sparkles, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-background">
      <div className="container px-4 py-20 text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-mono text-muted-foreground">AI-Powered Development</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
          Prompt Engineering
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Learn to communicate effectively with AI. Write better prompts, get better results.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={() => scrollTo("playground")}>
            <Terminal className="w-5 h-5" />
            Start Practicing
          </Button>
          <Button variant="outline" size="lg" onClick={() => scrollTo("tips")}>
            Learn the Basics
          </Button>
        </div>

        <div className="mt-16 max-w-2xl mx-auto">
          <div className="bg-card rounded-xl border border-border p-4 text-left font-mono text-sm">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <code className="text-muted-foreground">
              <span className="text-primary">const</span> prompt = <span className="text-accent">"Create a React navbar"</span>;
            </code>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
