import { Code2, Heart, Users, Zap } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  {
    icon: Code2,
    title: "Problem Solver",
    description: "Strong analytical skills with proficiency in multiple programming languages"
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Excellent communication and collaboration within team environments"
  },
  {
    icon: Zap,
    title: "Quick Learner",
    description: "Enthusiastic about new technologies and eager to apply technical expertise"
  },
  {
    icon: Heart,
    title: "Passionate",
    description: "Dedicated to delivering impactful solutions that contribute to success"
  }
];

export const About = () => {
  return (
    <Section id="about" className="relative">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">
          About <span className="neon-text">Me</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          An enthusiastic Computer Science student from Jaipur with a passion for technology 
          and innovation. I believe in the power of code to transform ideas into reality.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-2xl font-semibold mb-4 text-primary">My Journey</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Currently pursuing B.Tech in Computer Science Engineering at Shri Balaji College Of Engineering & Technology 
              with a CGPA of 7.3. My academic journey has been marked by consistent performance and a deep curiosity 
              for technology.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From achieving 85% in secondary school to maintaining strong academic performance in higher education, 
              I've always been driven by the desire to learn and grow. My recent internships in web design and 
              full-stack development have further fueled my passion for creating digital solutions.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h4 className="text-lg font-semibold mb-3 text-secondary">Beyond Academics</h4>
            <p className="text-muted-foreground">
              Active participant in community service, including blood donation drives and sports event organization. 
              I believe in giving back to the community and fostering team spirit.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <Card key={index} className="glass-card border-none group hover:glow-border transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h4 className="font-semibold mb-2">{highlight.title}</h4>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </Section>
  );
};