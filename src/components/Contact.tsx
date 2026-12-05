import { motion } from 'motion/react';
import { Mail, Phone, Send, CheckCircle2, AlertCircle, Loader2, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import { useState, type FormEvent } from 'react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', '2d020ffb-f21e-4fad-9baa-d96b31c2bce2');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-28 px-6 bg-transparent relative border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-5xl md:text-7xl font-sans font-bold mb-6 text-white tracking-tight leading-[1.08]">
              Let&apos;s Build <br /> <span className="font-serif italic text-gray-400 font-normal">Something Great</span>
            </h2>
            <p className="text-gray-300 mb-10 text-base sm:text-lg font-light leading-relaxed max-w-md">
              Open to Cloud, DevOps &amp; Full-Stack Engineering roles. Reach out if you&apos;re looking for an engineer to build and operate reliable production systems.
            </p>

            <div className="space-y-6">
              <motion.a
                href={`mailto:${PORTFOLIO_DATA.email}`}
                whileHover={{ x: 6 }}
                className="flex items-center gap-5 text-gray-300 hover:text-white transition-all group"
              >
                <div className="w-13 h-13 bg-white/[0.05] rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-white/30 group-hover:bg-white/10 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium tracking-widest uppercase mb-0.5">Email</p>
                  <p className="text-base sm:text-lg font-medium">{PORTFOLIO_DATA.email}</p>
                </div>
              </motion.a>

              <motion.a
                href={`tel:${PORTFOLIO_DATA.phone}`}
                whileHover={{ x: 6 }}
                className="flex items-center gap-5 text-gray-300 hover:text-white transition-all group"
              >
                <div className="w-13 h-13 bg-white/[0.05] rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-white/30 group-hover:bg-white/10 transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium tracking-widest uppercase mb-0.5">Phone</p>
                  <p className="text-base sm:text-lg font-medium">{PORTFOLIO_DATA.phone}</p>
                </div>
              </motion.a>

              <div className="flex gap-3 pt-2">
                <a
                  href={PORTFOLIO_DATA.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-gray-300 hover:text-white hover:border-white/25 transition-all inline-flex items-center gap-2"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={PORTFOLIO_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-gray-300 hover:text-white hover:border-white/25 transition-all inline-flex items-center gap-2"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass-card p-8 sm:p-10 md:p-12 rounded-[2rem] relative overflow-hidden"
          >
            <form className="space-y-6 relative" onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div className="relative pt-5">
                  <input
                    required
                    type="text"
                    id="name"
                    name="name"
                    placeholder=" "
                    className="peer w-full px-0 py-2 bg-transparent border-b border-white/20 text-white placeholder-transparent focus:outline-none focus:border-white transition-colors"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-0 top-0 text-xs text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-6 peer-placeholder-shown:text-gray-500 peer-focus:top-0 peer-focus:text-xs peer-focus:text-white cursor-text"
                  >
                    Name
                  </label>
                </div>

                <div className="relative pt-5">
                  <input
                    required
                    type="email"
                    id="email"
                    name="email"
                    placeholder=" "
                    className="peer w-full px-0 py-2 bg-transparent border-b border-white/20 text-white placeholder-transparent focus:outline-none focus:border-white transition-colors"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-0 top-0 text-xs text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-6 peer-placeholder-shown:text-gray-500 peer-focus:top-0 peer-focus:text-xs peer-focus:text-white cursor-text"
                  >
                    Email
                  </label>
                </div>

                <div className="relative pt-5">
                  <textarea
                    required
                    id="message"
                    name="message"
                    rows={4}
                    placeholder=" "
                    className="peer w-full px-0 py-2 bg-transparent border-b border-white/20 text-white placeholder-transparent focus:outline-none focus:border-white transition-colors resize-none"
                  />
                  <label
                    htmlFor="message"
                    className="absolute left-0 top-0 text-xs text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-6 peer-placeholder-shown:text-gray-500 peer-focus:top-0 peer-focus:text-xs peer-focus:text-white cursor-text"
                  >
                    Message
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="pill-button pill-button-primary w-full mt-8 h-13 group disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                <span className="flex items-center justify-center gap-2 w-full">
                  {status === 'idle' && (
                    <>
                      Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                  {status === 'loading' && (
                    <>
                      Sending... <Loader2 className="w-4 h-4 animate-spin" />
                    </>
                  )}
                  {status === 'success' && (
                    <span className="text-emerald-700 flex items-center gap-2">
                      Message Sent! <CheckCircle2 className="w-4 h-4" />
                    </span>
                  )}
                  {status === 'error' && (
                    <span className="text-rose-700 flex items-center gap-2">
                      Something went wrong <AlertCircle className="w-4 h-4" />
                    </span>
                  )}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
