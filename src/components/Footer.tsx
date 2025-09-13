import { Code, Heart } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-card/50 backdrop-blur-lg">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Code className="h-5 w-5 text-primary" />
            <span className="font-semibold">Happy Singh</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>© {currentYear} Built with</span>
            <Heart className="h-4 w-4 text-red-500 animate-pulse" />
            <span>using React & TypeScript</span>
          </div>
          
          <div className="text-sm text-muted-foreground">
            <span>Computer Science Student</span>
          </div>
        </div>
      </div>
    </footer>
  );
};