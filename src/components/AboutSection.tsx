import { motion } from "framer-motion";
import nigarishImg from "@/assets/nigarish.png";

const AboutSection = () => {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[3/4] rounded-2xl bg-card border border-border overflow-hidden relative">
              <img src={nigarishImg} alt="Nigarish Naseem" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4">
              About Me
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-medium mb-6 leading-tight">
              Driven by
              <br />
              <span className="italic text-gold-gradient">Curiosity & Code</span>
            </h2>
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
              <p>
                I'm Nigarish Naseem — a <strong className="text-foreground">Data Science</strong> student at{" "}
                <strong className="text-foreground">FAST NUCES</strong> who thrives at the crossroads of
                analytical thinking, creative problem-solving, and curiosity.
              </p>
              <p>
                I'm a firm believer in <strong className="text-foreground">learning by building</strong>. Rather than
                studying only for grades, I turn what I learn into hands-on projects and real-world
                applications — the best way to understand something is to create with it.
              </p>
              <p>
                I'm also drawn to <strong className="text-foreground">marketing and digital marketing</strong>, and I'm
                actively learning and gaining experience in the field. I believe we're always selling
                something — even our skills — and I enjoy combining data-driven thinking with creative
                storytelling to communicate value.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { label: "Focus", value: "Data · Marketing" },
                { label: "Projects", value: "8+" },
                { label: "Platforms", value: "LC · CF" },
              ].map((stat) => (

                <div key={stat.label} className="text-center">
                  <p className="font-display text-2xl md:text-3xl text-primary font-medium">
                    {stat.value}
                  </p>
                  <p className="font-body text-xs tracking-wider uppercase text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
