import { motion } from "framer-motion";
import { ArrowUpRight, Award, FileText } from "lucide-react";
import healthLensCertificate from "@/assets/certificates/healthlens-alibaba-cloud-national-final.pdf.asset.json";
import nasaCertificate from "@/assets/certificates/nasa-space-apps-2026-galactic-problem-solver.png.asset.json";
import supervisedLearningCertificate from "@/assets/certificates/datacamp-supervised-learning.pdf.asset.json";
import promptEngineeringCertificate from "@/assets/certificates/datacamp-prompt-engineering-openai-api.pdf.asset.json";
import clusterAnalysisCertificate from "@/assets/certificates/datacamp-cluster-analysis-python.pdf.asset.json";

const certificates = [
  {
    title: "Microsoft Office Specialist (MOS)",
    issuer: "Microsoft · Certiport",
    detail: "Verification code: wLbax-H9mx",
    url: "https://verify.certiport.com/",
    image: false,
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google Cloud Skills Boost",
    detail: "Google Cloud badge",
    url: "https://www.skills.google/public_profiles/da161af4-5648-449c-bd19-c64d9042384b/badges/9968424",
    image: false,
  },
  {
    title: "Google Docs",
    issuer: "Google Cloud Skills Boost",
    detail: "Google Cloud badge",
    url: "https://www.skills.google/public_profiles/da161af4-5648-449c-bd19-c64d9042384b/badges/9837767",
    image: false,
  },
  {
    title: "Google Sheets",
    issuer: "Google Cloud Skills Boost",
    detail: "Google Cloud badge",
    url: "https://www.skills.google/public_profiles/da161af4-5648-449c-bd19-c64d9042384b/badges/9815779",
    image: false,
  },
  {
    title: "HealthLens AI — National Final",
    issuer: "Alibaba Cloud AI Hackathon Pakistan 2026",
    detail: "Qualified for and presented in the National Final · October 2026",
    url: healthLensCertificate.url,
    image: false,
  },
  {
    title: "Galactic Problem Solver",
    issuer: "NASA Space Apps Challenge 2026",
    detail: "Certificate of participation · November 14–15, 2026",
    url: nasaCertificate.url,
    image: true,
  },
  {
    title: "Supervised Learning with scikit-learn",
    issuer: "DataCamp",
    detail: "Statement of Accomplishment · November 2026",
    url: supervisedLearningCertificate.url,
    image: false,
  },
  {
    title: "Prompt Engineering with the OpenAI API",
    issuer: "DataCamp",
    detail: "Statement of Accomplishment · November 2026",
    url: promptEngineeringCertificate.url,
    image: false,
  },
  {
    title: "Cluster Analysis in Python",
    issuer: "DataCamp",
    detail: "Statement of Accomplishment · November 2026",
    url: clusterAnalysisCertificate.url,
    image: false,
  },
];

const CertificatesSection = () => (
  <section id="certificates" className="py-32 px-6 bg-card">
    <div className="max-w-5xl mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4">
          Learning & Recognition
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-medium">
          Certificates & <span className="italic text-gold-gradient">Recognition</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((certificate, i) => (
          <motion.article
            key={certificate.title}
            className="p-6 rounded-2xl bg-background border border-border flex flex-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div className="h-36 rounded-xl bg-primary/5 border border-border/70 overflow-hidden flex items-center justify-center mb-5">
              {certificate.image ? (
                <img
                  src={certificate.url}
                  alt="NASA Space Apps Challenge Galactic Problem Solver certificate"
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileText className="w-7 h-7 text-primary" />
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 text-primary mb-3">
              <Award className="w-4 h-4" />
              <span className="font-body text-xs tracking-[0.15em] uppercase">Certificate</span>
            </div>
            <h3 className="font-display text-xl font-medium mb-2">{certificate.title}</h3>
            <p className="font-body text-sm text-foreground mb-1">{certificate.issuer}</p>
            <p className="font-body text-xs text-muted-foreground leading-relaxed mb-5">{certificate.detail}</p>
            <a
              href={certificate.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-2 font-body text-sm text-primary hover:underline"
            >
              View Credential <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default CertificatesSection;