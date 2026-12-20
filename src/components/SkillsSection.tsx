import { motion } from "framer-motion";
import { Megaphone, Palette, BookOpen, Trophy, Cloud, Gamepad2, BarChart3 } from "lucide-react";

const skills = [
  {
    icon: Megaphone,
    title: "Sales & Marketing",
    description: "Learning marketing and digital marketing and gaining hands-on experience — because we're always selling something, even our skills.",
  },
  {
    icon: Trophy,
    title: "Competitive Programming",
    description: "Active on LeetCode & Codeforces, consistently honing algorithmic thinking and data structure mastery.",
  },
  {
    icon: Gamepad2,
    title: "Game Development",
    description: "Created a Candy Crush clone in my first semester, blending logic, animation, and creativity in code.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Self-taught designer with a keen eye for aesthetics — crafting visuals that communicate and captivate.",
  },
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description: "Google Cloud Certified — equipped with knowledge of scalable cloud infrastructure and modern deployment.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description: "From MOS certification to hackathon participation — always expanding horizons and embracing new challenges.",
  },
  {
    icon: BarChart3,
    title: "Data Science & Machine Learning",
    description: "Studied Python for Data Science and built foundational OLS, K-means, KNN, and DBSCAN models in my Introduction to Data Science course.",
  },
];

const SkillsSection = () => {
  return (
    <section className="py-32 px-6 bg-card">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4">
            What I Bring
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium">
            Skills & <span className="italic text-gold-gradient">Strengths</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              className="group p-8 rounded-2xl bg-background border border-border hover:border-primary/30 transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <skill.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-xl font-medium mb-2">{skill.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
