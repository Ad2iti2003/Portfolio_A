import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import PageTransition from "../components/PageTransition";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const skills = [
  "React",
  "Node.js",
  "Python",
  "FastAPI",
  "MongoDB",
  "LLM / RAG",
  "Tailwind CSS",
];

const Home = () => {
  return (
    <PageTransition>
      <section className="relative min-h-[100dvh] flex flex-col justify-center items-center text-center bg-black text-white pt-24 pb-12 sm:pb-16 px-4 sm:px-6 overflow-x-clip">
        {/* Ambient animated background orbs */}
        <motion.div
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -25, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-pink-500/15 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -35, 25, 0],
            y: [0, 30, -20, 0],
            scale: [1, 0.92, 1.08, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-28 -right-24 w-72 h-72 sm:w-[28rem] sm:h-[28rem] rounded-full bg-orange-500/12 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.08, 0.14, 0.08],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-[36rem] sm:h-[36rem] rounded-full bg-blue-500/10 blur-3xl"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-col items-center w-full min-w-0 max-w-3xl"
        >
          {/* Floating Avatar with glowing ring */}
          <motion.div
            variants={itemVariants}
            className="relative mb-6 sm:mb-7"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-pink-500 via-orange-500 to-blue-500 opacity-75 blur-sm"
            />
            <motion.img
              src="https://tse3.mm.bing.net/th/id/OIP.lYIKLOnLoQUA5TaBglRuvwHaHt?w=942&h=980&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Aditi Kumari"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full object-cover border-2 border-black"
            />
          </motion.div>

          {/* Availability pill */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 mb-5 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs text-gray-300 max-w-full"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="leading-snug">Open to software engineering opportunities</span>
          </motion.div>

          {/* Heading (fixed semantic HTML: single h1) */}
          <motion.h1
            variants={itemVariants}
            className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight px-1"
          >
            Hi! I am Aditi Kumari
            <span className="block mt-1.5 sm:mt-2 text-3xl sm:text-5xl md:text-6xl bg-gradient-to-r from-pink-500 via-orange-400 to-pink-500 bg-clip-text text-transparent animate-gradient">
              Software Developer
            </span>
          </motion.h1>

          {/* Bio */}
          <motion.p
            variants={itemVariants}
            className="mt-5 sm:mt-6 text-gray-400 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed px-1"
          >
            Full-stack developer passionate about building scalable web applications, AI-powered tools, and clean user experiences. I enjoy turning ideas into real products with efficient, maintainable code.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row sm:flex-wrap justify-center items-stretch sm:items-center gap-3 sm:gap-4 mt-7 sm:mt-8 w-full max-w-xs sm:max-w-none"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
              <Link
                to="/projects"
                className="w-full sm:w-auto min-h-[44px] inline-flex justify-center items-center gap-2 bg-gradient-to-r from-pink-500 to-orange-500 text-white font-medium text-sm sm:text-base px-6 py-2.5 rounded-full shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 transition-shadow"
              >
                View Projects <FaArrowRight size={12} />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="w-full sm:w-auto min-h-[44px] inline-flex justify-center items-center bg-white text-black font-medium text-sm sm:text-base px-6 py-2.5 rounded-full hover:bg-gray-200 transition"
              >
                Get In Touch
              </Link>
            </motion.div>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href="https://drive.google.com/file/d/1HDYrviEFzzj-u6LTJ6QnP563ZW1fBkDP/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[44px] inline-flex justify-center items-center gap-2 border border-white/30 text-sm sm:text-base px-6 py-2.5 rounded-full hover:bg-white hover:text-black transition"
            >
              <FaDownload size={12} /> Download CV
            </motion.a>
          </motion.div>

          {/* Tech Stack Strip - Horizontal Marquee */}
          <motion.div
            variants={itemVariants}
            className="marquee-wrap relative mt-10 sm:mt-12 w-full max-w-[calc(100vw-2rem)] sm:max-w-2xl overflow-hidden py-2"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
              maskImage:
                "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            }}
          >
            <div className="animate-marquee gap-3 pr-3">
              {[...skills, ...skills].map((skill, idx) => (
                <span
                  key={`${skill}-${idx}`}
                  className="shrink-0 px-4 py-1.5 text-xs font-medium text-white bg-gradient-to-r from-pink-500/10 via-orange-500/10 to-blue-500/10 border border-pink-500/60 shadow-[0_0_12px_rgba(236,72,153,0.22)] hover:border-orange-400 hover:shadow-[0_0_16px_rgba(251,146,60,0.4)] hover:scale-105 rounded-full cursor-default transition-all duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>
    </PageTransition>
  );
};

export default Home;
