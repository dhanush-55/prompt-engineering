import { Target, Layers, MessageSquare, Zap, Code, FileText } from "lucide-react";

const tips = [
  {
    icon: Target,
    title: "Be Specific",
    description: "Instead of 'make a form', say 'create a login form with email validation, password strength indicator, and remember me checkbox'.",
    color: "text-primary",
  },
  {
    icon: Layers,
    title: "Provide Context",
    description: "Mention your tech stack, existing code patterns, and any constraints. 'Using React with TypeScript and Tailwind CSS...'",
    color: "text-accent",
  },
  {
    icon: MessageSquare,
    title: "Define Output Format",
    description: "Specify how you want the response: 'Return only the code with inline comments' or 'Explain step by step then show the code'.",
    color: "text-green-400",
  },
  {
    icon: Zap,
    title: "One Task at a Time",
    description: "Break complex requests into smaller prompts. Build incrementally rather than asking for everything at once.",
    color: "text-yellow-400",
  },
  {
    icon: Code,
    title: "Include Examples",
    description: "Show input/output examples when needed: 'Given [1,2,3], return [2,4,6]'. This clarifies expectations.",
    color: "text-pink-400",
  },
  {
    icon: FileText,
    title: "Iterate & Refine",
    description: "If the first response isn't perfect, refine your prompt. 'Make it more concise' or 'Add error handling for edge cases'.",
    color: "text-cyan-400",
  },
];

const TipsSection = () => {
  return (
    <section id="tips" className="py-24 relative">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Prompt Engineering Fundamentals
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Master these core principles to write prompts that get results every time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="group bg-gradient-card rounded-xl border border-border p-6 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`inline-flex p-3 rounded-lg bg-secondary mb-4 ${tip.color}`}>
                <tip.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{tip.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TipsSection;
