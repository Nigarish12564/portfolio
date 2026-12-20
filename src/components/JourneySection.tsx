import { motion } from "framer-motion";
import { GraduationCap, Award, Code, Palette, Megaphone, BarChart3, Cpu, ArrowUpRight } from "lucide-react";

const milestones = [
  {
    icon: Palette,
    period: "Pre-University",
    title: "Graphic Design",
    description: "Explored the world of visual communication and design tools, building a strong foundation in aesthetics and branding.",
  },
  {
    icon: Award,
    period: "Pre-University",
    title: "MOS & Google Cloud Certifications",
    description: "Earned the Microsoft Office Specialist certification along with Google Cloud certification badges — gaining industry-recognized credentials before stepping into university.",
    links: [
      { href: "https://verify.certiport.com/", label: "Verify MOS (code: wLbax-H9mx)" },
      { href: "https://www.skills.google/public_profiles/da161af4-5648-449c-bd19-c64d9042384b/badges/9968424", label: "Google: Intro to Generative AI" },
      { href: "https://www.skills.google/public_profiles/da161af4-5648-449c-bd19-c64d9042384b/badges/9837767", label: "Google: Google Docs" },
      { href: "https://www.skills.google/public_profiles/da161af4-5648-449c-bd19-c64d9042384b/badges/9815779", label: "Google: Google Sheets" },
    ],
  },
  {
    icon: GraduationCap,
    period: "Semester 1 — FAST NUCES",
    title: "Programming Fundamentals",
    description: "Laid a solid foundation in programming logic and built a fully functional Candy Crush game as my semester project.",
  },
  {
    icon: Code,
    period: "Semester 2 — FAST NUCES",
    title: "Object-Oriented Programming",
    description: "Mastered OOP principles while developing a Chess engine — combining strategic thinking with software engineering.",
  },
  {
    icon: Cpu,
    period: "FAST NUCES",
    title: "Data Structures & Algorithms and COAL",
    description: "Went deeper into data structures, algorithmic problem-solving, and how computers work at the assembly level through Computer Organization & Assembly Language.",
  },
  {
    icon: Megaphone,
    period: "Ongoing",
    title: "Marketing",
    description: "Learning marketing and digital marketing and gaining hands-on experience — building skills in sales, branding, and communicating value.",
  },
  {
    icon: BarChart3,
    period: "FAST NUCES",
    title: "Introduction to Data Science",
    description: "Studied Python for data science and built foundational OLS, K-means, KNN, and DBSCAN models.",
  },

];

const JourneySection = () => {
  return (
    <section id="journey" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4">
            My Path
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium">
            The <span className="italic text-gold-gradient">Journey</span> So Far
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-12">
            {milestones.map((item, i) => (
              <div
                key={item.title}
                className={`relative flex items-start gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Icon dot */}
                <motion.div
                  className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: "easeOut", delay: i * 0.08 }}
                >
                  <item.icon className="w-5 h-5 text-primary" />
                </motion.div>

                {/* Content card */}
                <motion.div
                  className={`ml-20 md:ml-0 md:w-[calc(50%-3rem)] p-6 rounded-2xl bg-card border border-border ${
                    i % 2 === 0 ? "md:mr-auto md:text-right" : "md:ml-auto md:text-left"
                  }`}
                  initial={{ opacity: 0, x: i % 2 === 0 ? 120 : -120, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.08 + 0.1 }}
                >
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-primary mb-2">
                    {item.period}
                  </p>
                  <h3 className="font-display text-lg font-medium mb-2">{item.title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                  {"links" in item && item.links && (
                    <div className={`mt-3 flex flex-wrap gap-x-4 gap-y-1.5 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                      {item.links.map((l: { href: string; label: string }) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-body text-xs tracking-wide text-primary hover:underline"
                        >
                          {l.label}
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
