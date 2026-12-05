import { motion } from 'motion/react';
import { Award, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';

export default function About() {
  return (
    <section id="about" className="py-28 px-6 bg-transparent relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="grid lg:grid-cols-12 gap-12 xl:gap-16 items-center"
        >
          {/* Text Content */}
          <div className="lg:col-span-8 order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold mb-8 text-white tracking-tight">
              About <span className="font-serif italic text-gray-400 font-normal">Me</span>
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-gray-300 leading-[1.75] font-light max-w-3xl">
              <p>
                I work across both sides of modern software delivery — engineering full-stack web applications and automating the cloud infrastructure that runs them.
              </p>
              <p>
                Day-to-day, I build production software with React.js, Django, FastAPI, PostgreSQL, Redis, and Celery while operating Dockerized Amazon EKS deployments, Jenkins CI/CD pipelines, SonarQube quality gates, and Linux servers.
              </p>
              <p>
                Across cloud and platform engineering, I work with modular Terraform, Ansible automation, Helm and ArgoCD GitOps workflows, GitHub Actions, GitLab CI/CD, Prometheus/Grafana and ELK observability, and DevSecOps supply-chain scanning.
              </p>
              <p>
                I also integrate practical AI workflows into operations and backends, including read-only MCP alert triage and async RAG pipelines.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-5 max-w-3xl">
              <motion.div
                whileHover={{ y: -4 }}
                className="p-6 glass-card rounded-2xl relative group overflow-hidden"
              >
                <h3 className="font-semibold text-white mb-2.5 tracking-wider uppercase text-xs flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-indigo-400" />
                  Education
                </h3>
                <p className="text-base text-gray-200 font-medium leading-snug">
                  {PORTFOLIO_DATA.education[0].degree}
                </p>
                <p className="text-sm text-gray-400 mt-1.5">
                  {PORTFOLIO_DATA.education[0].institution}
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                className="p-6 glass-card rounded-2xl relative group overflow-hidden"
              >
                <h3 className="font-semibold text-white mb-2.5 tracking-wider uppercase text-xs flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-400" />
                  Certifications
                </h3>
                <ul className="space-y-2">
                  {PORTFOLIO_DATA.certificates.map((cert) => (
                    <li key={cert} className="text-sm text-gray-300 leading-snug flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>

          {/* Portrait */}
          <div className="lg:col-span-4 order-1 lg:order-2 relative flex justify-center items-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.45 }}
              className="w-full max-w-[290px] aspect-[3/4] rounded-[2rem] overflow-hidden glass-card flex items-center justify-center relative group"
            >
              <img
                src="/devis.jpeg"
                alt="Devashish Kumar"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/80 via-transparent to-transparent opacity-70" />
            </motion.div>

            <div className="absolute -bottom-8 right-6 w-32 h-32 bg-indigo-500/15 rounded-full blur-[75px] -z-10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
