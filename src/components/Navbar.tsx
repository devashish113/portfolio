import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Github, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed w-full z-50 transition-all duration-500 ease-in-out px-6 ${
        scrolled ? 'py-3.5 glass-nav' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="text-2xl font-serif font-semibold tracking-tight text-white flex items-center gap-2 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Devashish
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 opacity-75 group-hover:opacity-100 transition-opacity" />
        </motion.button>

        <div className="hidden md:flex items-center gap-9 text-sm font-medium text-gray-400">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative overflow-hidden group py-1"
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                {link.name}
              </span>
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white transform origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={PORTFOLIO_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="p-2.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="text-sm text-gray-300 hover:text-white transition-colors flex items-center gap-1 group px-2"
          >
            Contact Me
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
          <a
            href={PORTFOLIO_DATA.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            download="Devashish_Kumar_Resume.pdf"
            className="pill-button pill-button-primary text-sm py-2 px-5 ml-1"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </a>
        </div>

        <button
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden text-white p-2 rounded-full hover:bg-white/10 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          <motion.div animate={{ rotate: isOpen ? 90 : 0 }}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-[#0a0a0e]/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-5">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  href={link.href}
                  className="text-2xl font-serif text-gray-300 hover:text-white hover:translate-x-2 transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col gap-3 mt-2 pt-4 border-t border-white/10"
              >
                <a
                  href="#contact"
                  className="text-base text-gray-300 py-1"
                  onClick={() => setIsOpen(false)}
                >
                  Contact Me
                </a>
                <a
                  href={PORTFOLIO_DATA.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Devashish_Kumar_Resume.pdf"
                  className="pill-button pill-button-primary justify-center"
                  onClick={() => setIsOpen(false)}
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
