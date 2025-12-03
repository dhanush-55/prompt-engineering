import { useState } from "react";
import { Send, Copy, Check, Lightbulb, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const examplePrompts = [
  {
    title: "Component Creation",
    bad: "Make a button",
    good: "Create a React button component with primary and secondary variants, loading state with a spinner, and disabled styling. Use TypeScript and accept onClick, children, variant, isLoading, and disabled props.",
  },
  {
    title: "Bug Fixing",
    bad: "My code doesn't work",
    good: "I have a useEffect that runs on every render causing an infinite loop. Here's my code: [paste code]. The goal is to fetch user data only when userId changes. What's wrong and how do I fix it?",
  },
  {
    title: "Styling",
    bad: "Make it look better",
    good: "Style this card component with a dark theme: rounded corners (12px), subtle border, hover effect that lifts the card 4px with a shadow, and a gradient overlay on the image. Use Tailwind CSS.",
  },
];

const PromptPlayground = () => {
  const [prompt, setPrompt] = useState("");
  const [copied, setCopied] = useState(false);
  const [selectedExample, setSelectedExample] = useState(0);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    toast({ title: "Copied to clipboard!", description: "Your prompt is ready to use." });
    setTimeout(() => setCopied(false), 2000);
  };

  const loadExample = () => {
    setPrompt(examplePrompts[selectedExample].good);
  };

  return (
    <section id="playground" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />
      
      <div className="container px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Prompt Playground
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Practice writing effective prompts. Compare good vs bad examples and refine your skills.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Example comparison */}
          <div className="space-y-4">
            <div className="flex gap-2 mb-6">
              {examplePrompts.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedExample(i)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedExample === i
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {ex.title}
                </button>
              ))}
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-destructive" />
                <span className="text-sm font-medium text-destructive">Bad Prompt</span>
              </div>
              <p className="font-mono text-sm text-muted-foreground bg-secondary/50 p-4 rounded-lg">
                {examplePrompts[selectedExample].bad}
              </p>
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm font-medium text-green-500">Good Prompt</span>
              </div>
              <p className="font-mono text-sm text-foreground bg-secondary/50 p-4 rounded-lg leading-relaxed">
                {examplePrompts[selectedExample].good}
              </p>
            </div>

            <Button variant="secondary" className="w-full" onClick={loadExample}>
              <Lightbulb className="w-4 h-4" />
              Load This Example
            </Button>
          </div>

          {/* Prompt editor */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30">
              <span className="text-sm font-medium">Your Prompt</span>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => setPrompt("")}>
                  <RefreshCw className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!prompt}>
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Write your prompt here..."
              className="w-full h-80 p-4 bg-transparent text-foreground font-mono text-sm resize-none focus:outline-none placeholder:text-muted-foreground/50"
            />

            <div className="px-4 py-3 border-t border-border bg-secondary/30 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {prompt.length} characters
              </span>
              <Button variant="hero" size="sm" disabled={!prompt}>
                <Send className="w-4 h-4" />
                Test Prompt
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromptPlayground;
