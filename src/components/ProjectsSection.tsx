import { motion } from "framer-motion";
import { Paintbrush, Smartphone, Candy, Crown, ExternalLink, HeartPulse, Globe, ShieldCheck, Car } from "lucide-react";

const projects = [
  {
    icon: Paintbrush,
    title: "SFML Paint Pro",
    tech: "C++ · SFML",
    description:
      "A digital drawing application built from scratch in SFML that lets you draw freely — just like professional design tools — and exports the artwork as executable output code.",
    github: "https://github.com/Nigarish12564/Paint-but-code",
  },
  {
    icon: Crown,
    title: "Chess Engine",
    tech: "C++ · OOP Semester Project",
    description:
      "A Chess game engineered from the ground up as a second-semester OOP project — implementing piece logic, move validation, and strategic gameplay.",
    github: "https://github.com/charmsaij/Project-OOP",
  },
  {
    icon: Smartphone,
    title: "Android Mirror for Fedora",
    tech: "Shell",
    description:
      "A shell-based utility that mirrors an Android phone screen onto a laptop and enables full remote control — as long as both devices share the same network.",
    github: "https://github.com/Nigarish12564/android-wireless-mirroring-fedora",
  },
  {
    icon: Candy,
    title: "Candy Crush Clone",
    tech: "C++ · PF Semester Project",
    description:
      "A fully functional Candy Crush game built as a first-semester Programming Fundamentals project — featuring match logic, animations, and scoring mechanics.",
    github: "https://github.com/Nigarish12564/Candy-Crush",
  },
  {
    icon: HeartPulse,
    title: "HealthLens AI",
    tech: "Alibaba Cloud AI Hackathon Pakistan 2026 · National Final",
    description:
      "A healthcare-focused AI hackathon project. HealthLens AI qualified for and was presented in the National Final of the Alibaba Cloud AI Hackathon Pakistan 2026.",
    github: "https://github.com/ammaranaveed/HealthLens-AI",
  },
  {
    icon: Globe,
    title: "Earth Analogue Explorer",
    tech: "NASA Space Apps Challenge 2026",
    description:
      "A space-apps challenge project exploring Earth analogues and their relevance to understanding environments beyond our planet.",
    github: "https://github.com/Nigarish12564/NASA-SpaceAppsChallenge2026",
  },
  {
    icon: ShieldCheck,
    title: "Code Audit",
    tech: "Launchpad Hackathon",
    description:
      "A collaborative code-auditing project submitted to the Launchpad Hackathon.",
    github: "https://github.com/aminaahsan925/codeaudit2.0",
  },
  {
    icon: Car,
    title: "Doctor Driving",
    tech: "Assembly Language · University Course Project",
    description:
      "A university course project built in Assembly Language, bringing a doctor-driving game concept to life.",
    github: "https://github.com/Nigarish12564/Doctor-Driving-in-Assembly",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4">
            What I've Built
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium">
            Projects & <span className="italic text-gold-gradient">Hackathons</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors duration-300 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <project.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="inline-block font-body text-xs tracking-[0.2em] uppercase text-primary mb-2">
                {project.tech}
              </span>
              <h3 className="font-display text-2xl font-medium mb-3">
                {project.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                {project.description}
              </p>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 font-body text-sm text-primary hover:underline"
              >
                View on GitHub <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
