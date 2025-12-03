import { Terminal, Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Terminal className="w-5 h-5 text-primary" />
            </div>
            <span className="font-semibold text-lg">PromptEngineer</span>
          </div>
          
          <p className="text-muted-foreground text-sm text-center">
            Built for frontend interns learning to work with AI tools.
          </p>

          <div className="flex items-center gap-4">
           <a
  href="https://github.com/dhanush-55"
  target="_blank"
  rel="noopener noreferrer"
  className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
  aria-label="GitHub"
>
  <Github className="w-5 h-5" />
</a>

<a
  href="https://www.linkedin.com/in/dhanush-904581284/"
  target="_blank"
  rel="noopener noreferrer"
  className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
  aria-label="LinkedIn"
>
  <Linkedin className="w-5 h-5" />
</a>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
