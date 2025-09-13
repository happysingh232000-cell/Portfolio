import { Code, Database, Monitor, Users } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    icon: Code,
    title: "Programming Languages",
    skills: ["C", "C++", "Python"],
    color: "from-neon-purple to-neon-pink"
  },
  {
    icon: Database,
    title: "Database Management",
    skills: ["MySQL", "SQLite", "MongoDB"],
    color: "from-neon-cyan to-neon-purple"
  },
  {
    icon: Monitor,
    title: "Development Environment",
    skills: ["VS Code", "Web Development", "Full Stack"],
    color: "from-neon-pink to-neon-cyan"
  },
  {
    icon: Users,
    title: "Interpersonal Skills",
    skills: ["Team Collaboration", "Communication", "Leadership"],
    color: "from-neon-cyan to-neon-pink"
  }
];

export const Skills = () => {
  return (
    <Section id="skills" className="relative">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">
          My <span className="neon-text">Skills</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          A comprehensive toolkit of technical and interpersonal skills that I've developed 
          through academic pursuits and hands-on experience.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <Card 
              key={index} 
              className="glass-card border-none group hover:glow-border transition-all duration-500 hover:-translate-y-2"
            >
              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-lg">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2 justify-center">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex} 
                      variant="outline" 
                      className="text-xs glow-border hover:bg-primary/10 transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Additional Skills Section */}
      <div className="mt-16 text-center">
        <div className="glass-card p-8 rounded-2xl">
          <h3 className="text-2xl font-semibold mb-6 text-primary">Currently Learning</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {["React", "Node.js", "TypeScript", "Docker", "AWS", "Machine Learning"].map((skill, index) => (
              <Badge 
                key={index} 
                className="px-4 py-2 text-sm bg-gradient-to-r from-neon-purple/20 to-neon-cyan/20 border border-primary/30 hover:border-primary/60 transition-colors"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};