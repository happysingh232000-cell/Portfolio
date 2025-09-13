import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-neon-purple/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-cyan/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-neon-pink/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-8 animate-slide-up">
          <div className="space-y-4">
            <Badge variant="outline" className="px-4 py-2 text-sm glow-border">
              👋 Welcome to my portfolio
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold">
              Hi, I'm{" "}
              <span className="hero-gradient">Happy Singh</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl text-muted-foreground font-light">
              Computer Science Student & 
              <span className="text-secondary font-medium"> Developer</span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Passionate about creating innovative solutions and exploring the endless possibilities of technology. 
              Currently pursuing B.Tech in Computer Science Engineering with a focus on full-stack development.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="group glow-border">
              <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
              Download Resume
            </Button>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" className="glow-border" asChild>
                <a href="https://github.com/happysingh232000" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="outline" size="icon" className="glow-border" asChild>
                <a href="https://linkedin.com/in/happysingh232000" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="outline" size="icon" className="glow-border" asChild>
                <a href="mailto:happysingh232000@gmail.com" aria-label="Send Email">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          <div className="pt-8">
            <div className="flex flex-col items-center space-y-2 text-muted-foreground">
              <span className="text-sm">Scroll to explore</span>
              <ArrowDown className="h-5 w-5 animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};