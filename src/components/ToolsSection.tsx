import { motion } from "framer-motion";
import { MonitorDot, Monitor, GitBranch, Github, Image, SunMedium, Pencil, FileText, Table, Presentation, Braces, Globe, Paintbrush, Database, Terminal, AppWindow, Gamepad2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const languages: { name: string; icon: LucideIcon }[] = [
  { name: "C++", icon: Braces },
  { name: "HTML", icon: Globe },
  { name: "CSS", icon: Paintbrush },
  { name: "MySQL", icon: Database },
  { name: "Shell", icon: Terminal },
  { name: "Python", icon: Braces },
];

const tools: { name: string; icon: LucideIcon }[] = [
  { name: "VS Code", icon: MonitorDot },
  { name: "Visual Studio", icon: Monitor },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: Github },
  { name: "Adobe Photoshop", icon: Image },
  { name: "Adobe Lightroom", icon: SunMedium },
  { name: "Canva", icon: Pencil },
  { name: "Microsoft Word", icon: FileText },
  { name: "Microsoft Excel", icon: Table },
  { name: "Microsoft PowerPoint", icon: Presentation },
  { name: "Windows Graphics", icon: AppWindow },
  { name: "SFML", icon: Gamepad2 },
];

const ToolsSection = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4">
            My Toolkit
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium">
            Languages & <span className="italic text-gold-gradient">Tools</span>
          </h2>
        </motion.div>

        <h3 className="font-display text-lg text-center text-muted-foreground mb-4">Languages</h3>
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {languages.map((lang, i) => (
            <motion.span
              key={lang.name}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-card font-body text-sm text-foreground hover:border-primary/40 hover:bg-primary/5 transition-colors cursor-default"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <lang.icon className="w-4 h-4 text-primary" />
              {lang.name}
            </motion.span>
          ))}
        </div>

        <h3 className="font-display text-lg text-center text-muted-foreground mb-4">Tools</h3>

        <div className="flex flex-wrap justify-center gap-3">
          {tools.map((tool, i) => (
            <motion.span
              key={tool.name}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-card font-body text-sm text-foreground hover:border-primary/40 hover:bg-primary/5 transition-colors cursor-default"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <tool.icon className="w-4 h-4 text-primary" />
              {tool.name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
