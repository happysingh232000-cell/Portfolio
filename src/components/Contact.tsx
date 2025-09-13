import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "happysingh232000@gmail.com",
    href: "mailto:happysingh232000@gmail.com"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8952891472",
    href: "tel:+918952891472"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Jaipur, Rajasthan",
    href: "#"
  }
];

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/happysingh232000",
    color: "hover:text-white"
  },
  {
    icon: Linkedin,
    label: "LinkedIn", 
    href: "https://linkedin.com/in/happysingh232000",
    color: "hover:text-blue-400"
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:happysingh232000@gmail.com",
    color: "hover:text-primary"
  }
];

export const Contact = () => {
  return (
    <Section id="contact" className="relative">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">
          Get In <span className="neon-text">Touch</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Ready to collaborate or discuss opportunities? I'd love to hear from you. 
          Let's create something amazing together!
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div className="space-y-8">
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-2xl font-semibold mb-6 text-primary">Let's Connect</h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              I'm always excited to connect with fellow developers, potential collaborators, 
              or anyone interested in technology. Whether you have a project idea, job opportunity, 
              or just want to chat about code, feel free to reach out!
            </p>

            <div className="space-y-6">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={index}
                    href={contact.href}
                    className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">{contact.label}</div>
                      <div className="font-medium group-hover:text-primary transition-colors">
                        {contact.value}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Social Links */}
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-xl font-semibold mb-6">Follow Me</h3>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-primary/50 transition-all duration-300 group ${social.color}`}
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-card p-8 rounded-2xl">
          <h3 className="text-2xl font-semibold mb-6 text-primary">Send a Message</h3>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  className="bg-white/5 border-white/10 focus:border-primary/50"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  className="bg-white/5 border-white/10 focus:border-primary/50"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium mb-2">
                Subject
              </label>
              <Input
                id="subject"
                placeholder="Let's work together!"
                className="bg-white/5 border-white/10 focus:border-primary/50"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message
              </label>
              <Textarea
                id="message"
                placeholder="Tell me about your project or just say hello..."
                rows={6}
                className="bg-white/5 border-white/10 focus:border-primary/50 resize-none"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full glow-border group"
              size="lg"
            >
              <Send className="mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              Send Message
            </Button>
          </form>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-16 text-center">
        <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto">
          <h3 className="text-2xl font-semibold mb-4">
            Ready to start a project?
          </h3>
          <p className="text-muted-foreground mb-6">
            I'm currently available for internship opportunities and freelance projects. 
            Let's discuss how we can bring your ideas to life!
          </p>
          <Button size="lg" className="glow-border">
            <Mail className="mr-2 h-4 w-4" />
            Start a Conversation
          </Button>
        </div>
      </div>
    </Section>
  );
};