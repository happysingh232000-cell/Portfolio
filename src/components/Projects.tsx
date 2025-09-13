import { ExternalLink, Github, Calendar } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Role-Based Admin Dashboard",
    description: "A comprehensive admin dashboard with role-based access control, featuring user management, analytics, and real-time data visualization. Built with modern web technologies and responsive design principles.",
    duration: "Sep 2024 - Dec 2024",
    status: "Completed",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Chart.js"],
    features: [
      "User authentication & authorization",
      "Dynamic role-based permissions",
      "Real-time data analytics",
      "Responsive design",
      "RESTful API integration"
    ],
    links: {
      github: "#",
      live: "#"
    }
  }
];

const upcomingProjects = [
  "E-commerce Platform with AI Recommendations",
  "Real-time Chat Application",
  "Machine Learning Image Classifier",
  "Mobile App with React Native"
];

export const Projects = () => {
  return (
    <Section id="projects" className="relative">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">
          My <span className="neon-text">Projects</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          A showcase of my development journey, featuring projects that demonstrate 
          my technical skills and problem-solving abilities.
        </p>
      </div>

      <div className="space-y-8">
        {projects.map((project, index) => (
          <Card key={index} className="glass-card border-none group hover:glow-border transition-all duration-500">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {project.duration}
                    </div>
                    <Badge 
                      variant={project.status === "Completed" ? "default" : "secondary"}
                      className={project.status === "Completed" ? "bg-green-500/20 text-green-400 border-green-500/30" : ""}
                    >
                      {project.status}
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="glow-border">
                    <Github className="h-4 w-4 mr-2" />
                    Code
                  </Button>
                  <Button variant="outline" size="sm" className="glow-border">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Live Demo
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>

              <div>
                <h4 className="text-lg font-semibold mb-3">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="glow-border">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-3">Key Features</h4>
                <div className="grid md:grid-cols-2 gap-2">
                  {project.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upcoming Projects */}
      <div className="mt-16">
        <div className="glass-card p-8 rounded-2xl">
          <h3 className="text-2xl font-semibold mb-6 text-center">
            <span className="neon-text">Upcoming Projects</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {upcomingProjects.map((project, index) => (
              <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
                <span className="text-muted-foreground">{project}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};