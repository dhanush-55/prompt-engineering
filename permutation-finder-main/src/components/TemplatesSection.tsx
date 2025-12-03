import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const templates = [
  {
    category: "Component",
    template: `Create a [COMPONENT_TYPE] component in React with TypeScript that:
- [FEATURE_1]
- [FEATURE_2]
- [FEATURE_3]

Props needed:
- [PROP_1]: [TYPE] - [DESCRIPTION]
- [PROP_2]: [TYPE] - [DESCRIPTION]

Style with Tailwind CSS. Include proper TypeScript types.`,
  },
  {
    category: "Debug",
    template: `I'm getting this error: [ERROR_MESSAGE]

Here's my code:
\`\`\`
[YOUR_CODE]
\`\`\`

Expected behavior: [WHAT_SHOULD_HAPPEN]
Actual behavior: [WHAT_IS_HAPPENING]

Tech stack: React, TypeScript, [OTHER_TOOLS]`,
  },
  {
    category: "Refactor",
    template: `Refactor this code to:
- [IMPROVEMENT_1]
- [IMPROVEMENT_2]
- [IMPROVEMENT_3]

Current code:
\`\`\`
[YOUR_CODE]
\`\`\`

Keep the same functionality but improve [READABILITY/PERFORMANCE/MAINTAINABILITY].`,
  },
  {
    category: "API Integration",
    template: `Create a custom hook to fetch data from [API_ENDPOINT].

Requirements:
- Handle loading, error, and success states
- Include TypeScript types for the response
- Implement [CACHING/PAGINATION/RETRY_LOGIC]
- Return [SPECIFIC_DATA_STRUCTURE]

Use React Query / fetch / axios (specify preference).`,
  },
];

const TemplatesSection = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (template: string, index: number) => {
    await navigator.clipboard.writeText(template);
    setCopiedIndex(index);
    toast({ title: "Template copied!", description: "Customize the placeholders in brackets." });
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      
      <div className="container px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Ready-to-Use Templates
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Copy these templates and fill in the brackets with your specific details.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {templates.map((item, index) => (
            <div
              key={index}
              className="bg-card rounded-xl border border-border overflow-hidden group hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30">
                <span className="font-mono text-sm font-medium text-primary">{item.category}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(item.template, index)}
                >
                  {copiedIndex === index ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <pre className="p-4 text-sm font-mono text-muted-foreground whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {item.template}
              </pre>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TemplatesSection;
