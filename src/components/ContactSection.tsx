import { motion } from "framer-motion";
import { Mail, MapPin, ArrowUpRight, Linkedin, Github } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4">
            Let's Connect
          </p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium mb-6 leading-tight">
            Say <span className="italic text-gold-gradient">Hello</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-md mx-auto mb-12">
            I'd love to hear from you. Whether it's a project idea, a collaboration,
            or just a friendly hello — don't hesitate to reach out.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <a
            href="mailto:nigarishnaseem111@gmail.com"
            className="group inline-flex items-center gap-3 px-8 py-4 border border-border text-foreground rounded-full font-body text-sm tracking-wide hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <Mail className="w-4 h-4" />
            Email
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href="https://www.linkedin.com/in/nigarish-naseem/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 border border-border text-foreground rounded-full font-body text-sm tracking-wide hover:bg-accent transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href="https://github.com/Nigarish12564"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 border border-border text-foreground rounded-full font-body text-sm tracking-wide hover:bg-accent transition-colors"
          >
            <Github className="w-4 h-4" />
            GitHub
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        <motion.div
          className="mt-8 flex items-center justify-center gap-2 text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <MapPin className="w-4 h-4" />
          <span className="font-body text-sm">Lahore, Pakistan</span>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
