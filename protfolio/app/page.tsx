"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  ExternalLink,
  Code,
  Database,
  Brain,
  Globe,
  Download,
} from "lucide-react";
import Image from "next/image";

export default function Portfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const skills = [
    { name: "React/Next.js", icon: Code, color: "text-primary" },
    { name: "Node.js", icon: Database, color: "text-secondary" },
    { name: "MongoDB", icon: Database, color: "text-accent" },
    { name: "AI/OpenAI", icon: Brain, color: "text-chart-1" },
    { name: "JavaScript", icon: Code, color: "text-primary" },
    { name: "Web Dev", icon: Globe, color: "text-secondary" },
  ];

  const projects = [
    {
      title: "IsCep - AI Resume & Email Generator Job Application Automation",
      description:
        "An intelligent platform that leverages OpenAI to generate professional resumes and cold emails tailored to specific job requirements. Features include AI-powered content generation, customizable templates, and real-time editing with smart suggestions for optimal results.",
      tech: ["Next.js", "JavaScript", "OpenAI", "Tailwind CSS", "Shadcn UI", "PostgreSQL"],
      image: "/futuristic-ai-resume-builder-interface-with-dark-t.png",
      demo: "https://craftmycareer.io",
      github: "#",
    },
    {
      title: "Film Vault",
      description:
        "Film Vault is a captivating IMDB-inspired project crafted using the MERN (MongoDB, Express.js, React, Node.js) stack. This platform serves as a comprehensive database of movies, TV shows, and celebrities, offering users a user-friendly interface to explore, rate, and review their favorite films. With MERN's capabilities, Film Vault delivers a seamless user experience, enabling enthusiasts to dive into the world of cinema and stay connected with the latest entertainment trends.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "TMDB API"],
      image: "/dark-movie-database-interface-with-film-posters--c.png",
      demo: "https://imbd-cloned.netlify.app/",
      github: "https://github.com/Shall-we-play-a-game/IMDb-clone",
    },
    {
      title: "Resto Landing Page",
      description:
        "Gericht is an enticing restaurant landing page project brought to life with React.js. This visually stunning webpage offers a tantalizing glimpse into the restaurant's ambiance, menu, and reservation options. Through the power of React.js, Gericht delivers an immersive digital experience that captures the essence of fine dining establishment, enticing visitors to savor its offerings and make reservations with ease.",
      tech: ["React.js", "Tailwind CSS", "Responsive Design"],
      image: "/elegant-restaurant-landing-page-with-fine-dining-i.png",
      demo: "https://resto-landing-page.netlify.app/",
      github: "https://github.com/Shall-we-play-a-game/resturant-landing-page",
    },
    {
      title: "Admin Dashboard",
      description:
        "Ecomvision is a powerful admin dashboard project designed to streamline e-commerce management and analytics. Built with modern web technologies, this comprehensive dashboard provides business owners with real-time insights, inventory management, order tracking, and customer analytics to optimize their online store performance.",
      tech: ["React.js", "Chart.js", "Dashboard UI", "Analytics"],
      image: "/modern-admin-dashboard-with-charts--analytics--dar.png",
      demo: "https://admin-dashboard-mnc.netlify.app/",
      github: "https://github.com/Shall-we-play-a-game/fullstack-admin",
    },
    {
      title: "Youtube Clone",
      description:
        "candidMedia is a dynamic YouTube clone project that replicates the core functionality of the popular video platform. Built with modern web technologies, this application features video streaming, user interactions, search functionality, and a responsive design that provides users with an engaging video consumption experience.",
      tech: ["React.js", "Video API", "Responsive Design", "Search"],
      image: "/youtube-clone-interface-with-video-thumbnails--red.png",
      demo: "https://candidmedia.netlify.app/",
      github: "https://github.com/Shall-we-play-a-game/YoutubeClone",
    },
    {
      title: "Online Bazaar",
      description:
        "Online Bazaar is a feature-rich e-commerce platform built using the MERN (MongoDB, Express.js, React, Node.js) stack. This dynamic online marketplace offers users a seamless shopping experience with intuitive navigation, personalized recommendations, secure transactions, and efficient order management. Leveraging the power of MERN, Online Bazaar provides a robust and scalable solution that connects buyers and sellers in a modern digital marketplace.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      image: "/modern-e-commerce-platform-with-product-grid--shop.png",
      demo: "https://onlinee-bazaar.netlify.app/",
      github: "https://github.com/Shall-we-play-a-game/New-ecommerce",
    },
  ];

  const experiences = [
    {
      year: "2025",
      title: "Frontend Developer - DEzen Technology Solutions",
      description:
        "Developed responsive UI components using ReactJS and Tailwind CSS, cutting page load times by 30% and increasing mobile user engagement by 18%. Collaborated with cross-functional teams in an Agile environment to ship 8+ scalable features.",
    },
    {
      year: "2024",
      title: "Master of Computer Application",
      description:
        "Completed MCA from Bharati Vidhyapeeth Deemed To be University Pune with CGPA: 8.50. Focused on advanced web technologies and full-stack development.",
    },
    {
      year: "2021",
      title: "Full Stack Developer Intern - Silver Oak Health",
      description:
        "Contributed to secure internal application development for managing doctor-patient records, improving data access speed by 40% and reducing manual data handling by 60%.",
    },
  ];

  const handleDownloadResume = () => {
    // Create a temporary link to download resume
    const link = document.createElement("a");
    link.href = "/resume.pdf"; // You'll need to add the actual resume file to public folder
    link.download = "Ibrahim_Khan_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleHireMe = () => {
    const subject = encodeURIComponent("Hiring Inquiry - Ibrahim Khan");
    const body = encodeURIComponent(
      "Hi Ibrahim,\n\nI'm interested in discussing a potential opportunity with you.\n\nBest regards,\n[Your Name]"
    );
    window.open(`mailto:ibrahimkhansd28@gmail.com?subject=${subject}&body=${body}`);
  };

  const handleContactForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = encodeURIComponent(`Portfolio Contact - ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.open(`mailto:ibrahimkhansd28@gmail.com?subject=${subject}&body=${body}`);

    // Reset form
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        {/* Cyberpunk Grid Background */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.05}px)`,
          }}
        />

        {/* Floating Orbs with Parallax */}
        <div
          className="absolute w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-float"
          style={{
            left: mousePosition.x * 0.02 + scrollY * 0.1 + "px",
            top: mousePosition.y * 0.02 + scrollY * 0.05 + "px",
          }}
        />
        <div
          className="absolute w-64 h-64 rounded-full bg-secondary/10 blur-3xl animate-float"
          style={{
            right: mousePosition.x * 0.01 + scrollY * 0.08 + "px",
            bottom: mousePosition.y * 0.01 + scrollY * 0.03 + "px",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute w-80 h-80 rounded-full bg-accent/8 blur-3xl animate-float"
          style={{
            left: "20%",
            top: mousePosition.y * 0.015 + scrollY * 0.06 + "px",
            animationDelay: "4s",
          }}
        />

        {/* Cyberpunk Circuit Lines */}
        <div className="absolute inset-0">
          <div
            className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
            style={{ transform: `translateY(${scrollY * 0.2}px)` }}
          />
          <div
            className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent"
            style={{ transform: `translateY(${-scrollY * 0.15}px)` }}
          />
          <div
            className="absolute left-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent"
            style={{ transform: `translateX(${scrollY * 0.1}px)` }}
          />
        </div>

        {/* Glitch Effect Elements */}
        <div
          className="absolute top-20 right-20 w-32 h-32 border border-primary/20 animate-pulse"
          style={{ transform: `rotate(${scrollY * 0.1}deg)` }}
        />
        <div
          className="absolute bottom-40 left-20 w-24 h-24 border border-secondary/20 animate-pulse"
          style={{
            transform: `rotate(${-scrollY * 0.08}deg)`,
            animationDelay: "1s",
          }}
        />
      </div>

      <nav className="fixed top-0 w-full z-50 glass-card border-0 border-b border-glass-border backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-gradient relative">
              IK
              <div className="absolute -inset-1 bg-primary/20 blur-sm rounded-full animate-pulse" />
            </div>
            <div className="hidden md:flex space-x-8">
              <a
                href="#about"
                className="text-foreground hover:text-primary transition-all duration-300 hover:glow-text"
              >
                About
              </a>
              <a
                href="#projects"
                className="text-foreground hover:text-primary transition-all duration-300 hover:glow-text"
              >
                Projects
              </a>
              <a
                href="#skills"
                className="text-foreground hover:text-primary transition-all duration-300 hover:glow-text"
              >
                Skills
              </a>
              <a
                href="#contact"
                className="text-foreground hover:text-primary transition-all duration-300 hover:glow-text"
              >
                Contact
              </a>
              <Button
                onClick={handleDownloadResume}
                variant="outline"
                size="sm"
                className="neon-glow-green bg-transparent hover:bg-primary/10 transition-all duration-300"
              >
                <Download className="mr-2 h-4 w-4" />
                Resume
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative">
        {/* Hero Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-2xl animate-float" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 text-gradient animate-pulse-slow relative">
              IBRAHIM KHAN
              <div
                className="absolute inset-0 text-6xl md:text-8xl font-bold text-primary/20 blur-sm animate-pulse"
                style={{ animationDelay: "0.5s" }}
              >
                IBRAHIM KHAN
              </div>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in-up">
              Full Stack & AI-Powered Developer
            </p>
            <p
              className="text-lg text-foreground/80 mb-12 max-w-2xl mx-auto animate-fade-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              Building high-performance web apps with MERN, Next.js, and
              AI-driven solutions that push the boundaries of what&apos;s possible.
            </p>
          </div>

          <div
            className="flex justify-center animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            <Button
              variant="outline"
              size="lg"
              className="neon-glow-purple hover:neon-glow-purple text-lg px-8 py-6 bg-transparent relative overflow-hidden group"
              onClick={handleHireMe}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-accent/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <Mail className="mr-2 h-5 w-5 relative z-10" />
              <span className="relative z-10">Hire Me</span>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/10 to-transparent" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-gradient relative">
            ABOUT ME
            <div className="absolute -inset-4 bg-primary/5 blur-xl rounded-full animate-pulse" />
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <p className="text-lg text-foreground/80 mb-6">
                I&apos;m Ibrahim Khan, was Frontend Developer at DEzen Technology
                Solutions. I build fast, user-friendly interfaces using ReactJS,
                Next.js, and Tailwind CSS.
              </p>
              <p className="text-lg text-foreground/80 mb-6">
                I hold a Master&apos;s in Computer Application (CGPA: 8.50) from
                Bharati Vidhyapeeth University.
              </p>
              <p className="text-lg text-foreground/80 mb-8">
                I also work across the stack with Node.js, Express.js, MongoDB,
                and PostgreSQL to deliver clean, efficient solutions.
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  "React.js",
                  "Next.js",
                  "Tailwind CSS",
                  "Node.js",
                  "MongoDB",
                  "PostgreSQL",
                  "JavaScript",
                  "Git",
                ].map((skill, index) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="neon-glow-green text-chart-1 border-chart-1 hover:bg-chart-1/10 transition-all duration-300 animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="glass-card p-8 neon-glow-purple relative overflow-hidden animate-fade-in-right">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/10 rounded-full blur-xl" />

              <h3 className="text-2xl font-bold mb-6 text-secondary relative z-10">
                My Journey
              </h3>
              <div className="space-y-6 relative z-10">
                {experiences.map((exp, index) => (
                  <div
                    key={index}
                    className="flex gap-4 animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm relative">
                      {exp.year}
                      <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">
                        {exp.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-6 relative">
        {/* Section Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-float" />
          <div
            className="absolute bottom-1/4 left-0 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-float"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-gradient relative">
            FEATURED PROJECTS
            <div className="absolute -inset-4 bg-secondary/5 blur-xl rounded-full animate-pulse" />
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className={`glass-card neon-glow hover:neon-glow-purple transition-all duration-500 group relative overflow-hidden animate-fade-in-up ${
                  index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <CardContent className="p-0 relative z-10">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      width={400}
                      height={192}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, techIndex) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-xs hover:bg-primary/20 transition-colors duration-300"
                          style={{ animationDelay: `${techIndex * 0.05}s` }}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <Button
                        size="sm"
                        className="neon-glow hover:neon-glow-green transition-all duration-300 relative overflow-hidden group/btn"
                        onClick={() => window.open(project.demo, '_blank')}
                        disabled={project.demo === "#"}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-500" />
                        <ExternalLink className="mr-2 h-4 w-4 relative z-10" />
                        <span className="relative z-10">Demo</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="neon-glow-purple bg-transparent hover:bg-secondary/10 transition-all duration-300"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-chart-1/5 rounded-full blur-3xl animate-float" />
          <div
            className="absolute bottom-1/3 right-1/3 w-56 h-56 bg-accent/5 rounded-full blur-2xl animate-float"
            style={{ animationDelay: "3s" }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-gradient relative">
            SKILLS & SERVICES
            <div className="absolute -inset-4 bg-chart-1/5 blur-xl rounded-full animate-pulse" />
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {skills.map((skill, index) => (
              <Card
                key={index}
                className="glass-card neon-glow hover:neon-glow-green transition-all duration-500 group relative overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-1/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <CardContent className="p-8 text-center relative z-10">
                  <skill.icon
                    className={`h-12 w-12 mx-auto mb-4 ${skill.color} group-hover:scale-125 transition-all duration-500 drop-shadow-lg`}
                  />
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {skill.name}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="glass-card p-8 neon-glow-red relative overflow-hidden">
            <div className="absolute top-0 left-0 w-40 h-40 bg-accent/10 rounded-full blur-2xl" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-xl" />

            <h3 className="text-3xl font-bold text-center mb-8 text-accent relative z-10">
              Services I Offer
            </h3>
            <div className="grid md:grid-cols-2 gap-6 relative z-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3 hover:text-primary transition-colors duration-300 cursor-pointer">
                  <Globe className="h-6 w-6 text-primary" />
                  <span className="text-lg">Full-Stack Web Development</span>
                </div>
                <div className="flex items-center gap-3 hover:text-secondary transition-colors duration-300 cursor-pointer">
                  <Brain className="h-6 w-6 text-secondary" />
                  <span className="text-lg">AI-Powered SaaS Solutions</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 hover:text-accent transition-colors duration-300 cursor-pointer">
                  <Code className="h-6 w-6 text-accent" />
                  <span className="text-lg">Custom Development Tools</span>
                </div>
                <div className="flex items-center gap-3 hover:text-chart-1 transition-colors duration-300 cursor-pointer">
                  <Database className="h-6 w-6 text-chart-1" />
                  <span className="text-lg">
                    Database Design & Optimization
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-8 text-gradient relative">
            LET&apos;S BUILD THE FUTURE
            <div className="absolute -inset-4 bg-accent/5 blur-xl rounded-full animate-pulse" />
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-16 animate-fade-in-up">
            Ready to bring your ideas to life? Let&apos;s create something
            extraordinary together.
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            <Card className="glass-card neon-glow p-8 relative overflow-hidden animate-fade-in-left">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />

              <CardContent className="p-0 relative z-10">
                <h3 className="text-2xl font-bold mb-6 text-foreground">
                  Get In Touch
                </h3>
                <form className="space-y-6" onSubmit={handleContactForm}>
                  <div>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      className="bg-input/50 border-glass-border focus:neon-glow transition-all duration-300 hover:border-primary/50"
                      required
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Your Email"
                      className="bg-input/50 border-glass-border focus:neon-glow transition-all duration-300 hover:border-primary/50"
                      required
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Your Message"
                      rows={4}
                      className="bg-input/50 border-glass-border focus:neon-glow transition-all duration-300 hover:border-primary/50"
                      required
                    />
                  </div>
                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full neon-glow hover:neon-glow text-lg py-6 relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    <span className="relative z-10">
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </span>
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-8 animate-fade-in-right">
              <Card className="glass-card neon-glow-purple p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-24 h-24 bg-secondary/10 rounded-full blur-xl" />

                <CardContent className="p-0 relative z-10">
                  <h3 className="text-xl font-bold mb-4 text-secondary">
                    Connect With Me
                  </h3>
                  <div className="space-y-4">
                    <a
                      href="https://github.com/ibrahimkhan"
                      className="flex items-center gap-3 text-foreground hover:text-primary transition-all duration-300 hover:translate-x-2"
                    >
                      <Github className="h-6 w-6" />
                      <span>github.com/ibrahimkhan</span>
                    </a>
                    <a
                      href="https://linkedin.com/in/ibrahimkhan"
                      className="flex items-center gap-3 text-foreground hover:text-primary transition-all duration-300 hover:translate-x-2"
                    >
                      <Linkedin className="h-6 w-6" />
                      <span>linkedin.com/in/ibrahimkhan</span>
                    </a>
                    <a
                      href="https://twitter.com/ibrahimkhan_dev"
                      className="flex items-center gap-3 text-foreground hover:text-primary transition-all duration-300 hover:translate-x-2"
                    >
                      <Twitter className="h-6 w-6" />
                      <span>@ibrahimkhan_dev</span>
                    </a>
                    <a
                      href="mailto:ibrahimkhansd28@gmail.com"
                      className="flex items-center gap-3 text-foreground hover:text-primary transition-all duration-300 hover:translate-x-2"
                    >
                      <Mail className="h-6 w-6" />
                      <span>ibrahimkhansd28@gmail.com</span>
                    </a>
                    <div className="flex items-center gap-3 text-foreground">
                      <span className="h-6 w-6 text-center">📱</span>
                      <span>+91 8483857981</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card neon-glow-green p-6 relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-chart-1/10 rounded-full blur-lg" />

                <CardContent className="p-0 relative z-10">
                  <h3 className="text-xl font-bold mb-4 text-chart-1">
                    Quick Stats
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="hover:scale-105 transition-transform duration-300">
                      <div className="text-2xl font-bold text-primary">8+</div>
                      <div className="text-sm text-muted-foreground">
                        Features Shipped
                      </div>
                    </div>
                    <div className="hover:scale-105 transition-transform duration-300">
                      <div className="text-2xl font-bold text-secondary">
                        30%
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Load Time Reduction
                      </div>
                    </div>
                    <div className="hover:scale-105 transition-transform duration-300">
                      <div className="text-2xl font-bold text-accent">8.50</div>
                      <div className="text-sm text-muted-foreground">
                        MCA CGPA
                      </div>
                    </div>
                    <div className="hover:scale-105 transition-transform duration-300">
                      <div className="text-2xl font-bold text-chart-1">
                        100%
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Passion
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card neon-glow-red p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-28 h-28 bg-accent/10 rounded-full blur-xl" />

                <CardContent className="p-0 relative z-10">
                  <h3 className="text-xl font-bold mb-4 text-accent">
                    Download Resume
                  </h3>
                  <Button
                    onClick={handleDownloadResume}
                    className="w-full neon-glow-red hover:neon-glow-red relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-primary/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    <Download className="mr-2 h-4 w-4 relative z-10" />
                    <span className="relative z-10">Download PDF Resume</span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-glass-border relative">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <p className="text-muted-foreground">
            © 2024 Ibrahim Khan. Built with Next.js, Tailwind CSS, and lots of
            ☕
          </p>
        </div>
      </footer>
    </div>
  );
}
