import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaCopy, FaCheck, FaArrowUpRightFromSquare } from "react-icons/fa6";
import PageTransition from "../components/PageTransition";

const EMAIL = "akumari252003@gmail.com";

const socials = [
  {
    name: "GitHub",
    handle: "@Ad2iti2003",
    href: "https://github.com/Ad2iti2003",
    icon: FaGithub,
    accent: "hover:border-white/40 hover:shadow-white/10",
    iconColor: "text-white",
  },
  {
    name: "LinkedIn",
    handle: "aditi-kumari",
    href: "https://linkedin.com/in/aditi-kumari-b906a3225",
    icon: FaLinkedin,
    accent: "hover:border-blue-500/50 hover:shadow-blue-500/15",
    iconColor: "text-blue-400",
  },
];

function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <PageTransition>
      <section className="relative min-h-[100dvh] bg-black text-white pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 overflow-x-clip flex items-center">
        {/* Ambient glows */}
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-1/4 left-1/4 w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-pink-500/15 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-1/4 right-1/4 w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-blue-500/15 blur-3xl"
        />

        <div className="relative z-10 max-w-2xl mx-auto w-full text-center">
          <motion.h2
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-pink-500 via-orange-400 to-blue-400 bg-clip-text text-transparent"
          >
            Let&apos;s Connect
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-400 text-sm sm:text-base mb-8 sm:mb-10 max-w-lg mx-auto leading-relaxed px-1"
          >
            Full-stack developer experienced in building modern web solutions, AI-powered apps, and scalable systems. Reach out for collaborations or opportunities.
          </motion.p>

          {/* Email card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 sm:p-5 mb-6 sm:mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-sm"
          >
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-3 text-gray-200 hover:text-pink-400 transition max-w-full"
            >
              <span className="p-2.5 shrink-0 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20">
                <FaEnvelope size={16} />
              </span>
              <span className="text-sm md:text-base font-medium break-all text-left">
                {EMAIL}
              </span>
            </a>

            <motion.button
              type="button"
              onClick={handleCopy}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className={`w-full sm:w-auto min-h-[42px] inline-flex justify-center items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition ${
                copied
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                  : "bg-white/5 border-white/15 text-gray-200 hover:bg-white/10"
              }`}
            >
              {copied ? (
                <>
                  <FaCheck size={12} /> Copied!
                </>
              ) : (
                <>
                  <FaCopy size={12} /> Copy Email
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Social cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {socials.map((social, idx) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.3 + idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.97 }}
                  className={`group flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-neutral-900/80 border border-neutral-800 shadow-lg transition-all min-h-[68px] ${social.accent}`}
                >
                  <div className="flex items-center gap-4 text-left">
                    <Icon size={26} className={social.iconColor} />
                    <div>
                      <p className="font-semibold text-white">{social.name}</p>
                      <p className="text-xs text-gray-400">{social.handle}</p>
                    </div>
                  </div>
                  <FaArrowUpRightFromSquare
                    size={13}
                    className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default Contact;
