import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const educationData = [
  {
    degree: "B.Tech (Computer Science Engineering)",
    institution: "Shri Balaji College Of Engineering & Technology",
    location: "Jaipur, Rajasthan",
    duration: "2022 - 2026",
    grade: "7.3 CGPA",
    status: "Ongoing",
    description: "Pursuing comprehensive education in computer science with focus on software development, algorithms, and emerging technologies.",
    subjects: ["Data Structures", "Algorithms", "Database Management", "Software Engineering", "Web Technologies", "Machine Learning"]
  },
  {
    degree: "Senior Secondary School (XII)",
    institution: "SBN Sr. Sec. School",
    location: "Jaipur, Rajasthan", 
    duration: "2021 - 2022",
    grade: "72%",
    status: "Completed",
    description: "Completed higher secondary education with science stream, building strong foundation in mathematics and physics.",
    subjects: ["Mathematics", "Physics", "Chemistry", "Computer Science", "English"]
  },
  {
    degree: "Secondary School (X)",
    institution: "SBN Sr. Sec. School",
    location: "Jaipur, Rajasthan",
    duration: "2019 - 2020", 
    grade: "85%",
    status: "Completed",
    description: "Achieved excellent academic performance in secondary education with strong fundamentals across all subjects.",
    subjects: ["Mathematics", "Science", "Social Science", "English", "Hindi"]
  }
];

const certifications = [
  {
    title: "Web Design Video Training",
    institute: "Caddesk Jaipur",
    duration: "45 Days",
    date: "June 2025",
    certificateNo: "2586016336",
    type: "Summer Internship"
  },
  {
    title: "Full Stack Development Training Program",
    institute: "Professional Training Institute",
    date: "July 2024",
    type: "Professional Course"
  }
];

export const Education = () => {
  return (
    <Section id="education" className="relative">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">
          My <span className="neon-text">Education</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          A journey of continuous learning and academic excellence, building the foundation 
          for my career in technology.
        </p>
      </div>

      {/* Education Timeline */}
      <div className="space-y-8 mb-16">
        {educationData.map((education, index) => (
          <Card key={index} className="glass-card border-none group hover:glow-border transition-all duration-500">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-2/3 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {education.degree}
                      </h3>
                      <p className="text-lg text-muted-foreground">{education.institution}</p>
                      
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {education.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {education.location}
                        </div>
                        <Badge 
                          variant={education.status === "Completed" ? "default" : "secondary"}
                          className={education.status === "Completed" ? "bg-green-500/20 text-green-400 border-green-500/30" : ""}
                        >
                          {education.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed ml-16">
                    {education.description}
                  </p>

                  <div className="ml-16">
                    <h4 className="text-sm font-semibold mb-2">Key Subjects</h4>
                    <div className="flex flex-wrap gap-2">
                      {education.subjects.map((subject, subjectIndex) => (
                        <Badge key={subjectIndex} variant="outline" className="text-xs">
                          {subject}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/3 flex flex-col items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center mb-4">
                    <Award className="h-12 w-12 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{education.grade}</div>
                    <div className="text-sm text-muted-foreground">Academic Performance</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Certifications */}
      <div>
        <h3 className="text-3xl font-bold text-center mb-8">
          <span className="neon-text">Certifications</span>
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <Card key={index} className="glass-card border-none group hover:glow-border transition-all duration-500">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple flex items-center justify-center flex-shrink-0">
                    <Award className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold group-hover:text-primary transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-1">{cert.institute}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>{cert.date}</span>
                      {cert.duration && <span>Duration: {cert.duration}</span>}
                      {cert.certificateNo && <span>Cert. No: {cert.certificateNo}</span>}
                    </div>
                    <Badge variant="outline" className="mt-3 text-xs">
                      {cert.type}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
};