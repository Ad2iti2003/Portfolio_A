import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaRobot,
  FaFileAlt,
  FaComments,
  FaChartLine,
  FaHeartbeat,
  FaNewspaper,
  FaShieldAlt,
  FaBook,
  FaUtensils,
  FaTruck,
  FaPlayCircle,
  FaCloudSun,
  FaGithub,
  FaExternalLinkAlt,
  FaPenNib,
  FaGraduationCap,
  FaUniversity,
  FaCode,
  FaBrain,
  FaVideo,
} from "react-icons/fa";
import PageTransition from "../components/PageTransition";

const projects = [
  {
    title: "NITJ Hub — Student Marketplace",
    category: "Full-Stack",
    description:
      "Peer-to-peer campus marketplace and companion for verified @nitj.ac.in students featuring a Student Store (books, cycles, electronics, hostel essentials), Rides, Wanted, Lost & Found, and in-app chat.",
    tags: ["Web App", "Campus Marketplace", "Chat"],
    github: "https://github.com/Ad2iti2003/NITJ_webapp",
    live: "https://nitj-webapp.vercel.app",
    img: "/projects/nitj-hub.png",
    gradient: "from-teal-500/40 via-emerald-900/60 to-neutral-950",
    iconColor: "text-teal-300",
    icon: FaUniversity,
  },
  {
    title: "DSA Daily",
    category: "Full-Stack",
    description:
      "Daily DSA practice and tracking web app featuring daily goals, streak tracking, Easy/Medium/Hard problem lists, personal notes, a Python 3 test runner, and an integrated AI tutor.",
    tags: ["Python", "AI Tutor", "DSA Tracker"],
    github: "https://github.com/Ad2iti2003/DSA_app",
    live: "https://akumari252003.pythonanywhere.com/",
    img: "/projects/dsa-daily.png",
    gradient: "from-amber-500/40 via-orange-900/60 to-neutral-950",
    iconColor: "text-amber-300",
    icon: FaCode,
  },
  {
    title: "AditiOS — Personal AI Assistant",
    category: "AI & ML",
    description:
      "Personal AI assistant web application (AditiOS) deployed live on Vercel.",
    tags: ["AI Assistant", "Web App"],
    github: "https://github.com/Ad2iti2003/AditiOS",
    live: "https://aditi-os.vercel.app/",
    img: "/projects/aditi-os.png",
    gradient: "from-sky-500/40 via-indigo-900/60 to-neutral-950",
    iconColor: "text-sky-300",
    icon: FaBrain,
  },
  {
    title: "Blogging Website (InkWell)",
    category: "Full-Stack",
    description:
      "InkWell is a full-stack community platform combining Medium, Reddit, and Quora—enabling users to publish Markdown articles, join topic communities with nested discussions and voting, and ask/answer Q&A with accepted best answers.",
    tags: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
    github: "https://github.com/Ad2iti2003/Blogging_Website",
    live: "https://inkwell-aditi.netlify.app/",
    img: "/projects/inkwell.png",
    gradient: "from-fuchsia-500/35 via-purple-900/60 to-neutral-950",
    iconColor: "text-fuchsia-300",
    icon: FaPenNib,
  },
  {
    title: "GATEPulse (GATE Test Web)",
    category: "Full-Stack",
    description:
      "Full-stack GATE CS & DA exam preparation platform featuring a SymPy-verified AI question generator, PDF/DOCX auto-solver, 70:30 mock test engine, and an authentic TCS iON-style CBT exam interface.",
    tags: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "KaTeX",
      "Node.js",
      "Express",
      "JWT",
      "Redis",
      "MongoDB",
    ],
    github: "https://github.com/Ad2iti2003/Gate_test",
    live: "https://gatepulse-2027.netlify.app/",
    img: "/projects/gatepulse.png",
    gradient: "from-blue-500/40 via-indigo-900/60 to-neutral-950",
    iconColor: "text-blue-300",
    icon: FaGraduationCap,
  },
  {
    title: "AnimVox Studio — Video Generator",
    category: "AI & ML",
    description:
      "Dark-mode web studio that turns a character image and script (or multi-image storyboard) into animated, talking videos for Reels, Shorts, and widescreen—with HTML5 Canvas, Web Audio, Web Speech, MediaRecorder, built-in FFmpeg MP4 export, and optional ElevenLabs, fal.ai, Replicate, and D-ID APIs.",
    tags: [
      "React 19",
      "TypeScript",
      "Vite 6",
      "Tailwind CSS",
      "Canvas 2D",
      "Web Audio",
      "Node.js",
      "FFmpeg",
    ],
    github: "https://github.com/Ad2iti2003/Ai-Video-generation-web",
    live: "https://animvox-studio.vercel.app/",
    img: "/projects/animvox-studio.png",
    gradient: "from-purple-600/40 via-fuchsia-900/60 to-neutral-950",
    iconColor: "text-purple-300",
    icon: FaVideo,
  },
  {
    title: "JobPilot AI — Job Assistant",
    category: "AI & ML",
    description:
      "An AI-powered job search co-pilot that matches your resume to roles with verified evidence, discovers openings across 100+ companies and government portals, and tracks every application locally.",
    tags: [
      "React",
      "Node.js",
      "FastAPI",
      "LLM",
      "Semantic Embeddings",
    ],
    github: "https://github.com/Ad2iti2003/job-assistent",
    live: "https://jobpilot-ai-95us.netlify.app/",
    img: "/projects/jobpilot.png",
    gradient: "from-pink-600/40 via-purple-900/60 to-neutral-950",
    iconColor: "text-pink-300",
    icon: FaRobot,
  },
  {
    title: "AI Resume Analyzer & Study Assistant",
    category: "AI & ML",
    description:
      "AI-powered ATS Resume Analyzer, RAG Study Assistant & Dynamic LaTeX Resume Builder.",
    tags: [
      "React",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "LangChain",
      "Gemini AI",
      "Pinecone",
      "Docker",
    ],
    github: "https://github.com/Ad2iti2003/Resume_ai",
    live: "https://resume-ai-aditi.netlify.app/",
    img: "/projects/resume-ai.png",
    gradient: "from-orange-500/40 via-amber-900/50 to-neutral-950",
    iconColor: "text-orange-300",
    icon: FaFileAlt,
  },
  {
    title: "Echo Mind — AI Chatbot",
    category: "Full-Stack",
    description:
      "Chat, speak, upload docs or images, and generate visuals — a multimodal AI assistant for real-time streaming chat, voice transcription, document Q&A, vision, and image generation powered by streaming LLMs and serverless functions.",
    tags: [
      "React 19",
      "Vite 8",
      "Node.js",
      "Express 5",
      "Vercel Serverless",
      "Groq API",
      "Whisper",
      "Pollinations.ai",
    ],
    github: "https://github.com/Ad2iti2003/AI_Chatbot",
    live: "https://echo-mind-chatbot-kappa.vercel.app/",
    img: "/projects/echo-mind.png",
    gradient: "from-cyan-500/35 via-blue-900/60 to-neutral-950",
    iconColor: "text-cyan-300",
    icon: FaComments,
  },
  {
    title: "E-Commerce Data Analysis",
    category: "AI & ML",
    description:
      "Python data cleaning and exploratory analysis workflow designed to process and extract insights from e-commerce datasets.",
    tags: ["Python", "Data Cleaning", "Analytics"],
    github: "https://github.com/Ad2iti2003/E-Commerce_analysis",
    img: "https://user-images.githubusercontent.com/73987736/233604932-505eecb3-018d-453b-aa34-91e3435f0ea3.png",
    gradient: "from-emerald-500/35 via-teal-900/55 to-neutral-950",
    iconColor: "text-emerald-300",
    icon: FaChartLine,
  },
  {
    title: "RAG Rural Health Advisory",
    category: "AI & ML",
    description:
      "A safety-first bilingual (English/Hindi) healthcare web app combining hybrid RAG on verified MoHFW documents, voice interaction, and real-time nearby hospital discovery.",
    tags: [
      "React.js",
      "FastAPI",
      "Python",
      "Gemini API",
      "Sentence-Transformers",
      "Overpass API",
      "pytest",
    ],
    github: "https://github.com/Ad2iti2003/RAG-Based-Rural-Health-Advisory-System",
    live: "https://rural-health-advisory.vercel.app/",
    img: "/projects/rural-health.png",
    gradient: "from-rose-500/35 via-red-950/60 to-neutral-950",
    iconColor: "text-rose-300",
    icon: FaHeartbeat,
  },
  {
    title: "Influential News Classification & Ranking",
    category: "AI & ML",
    description:
      "An AI-powered news intelligence platform that classifies articles across 14 categories, predicts their influence level, and ranks high-impact stories in real time. Full-stack React + Node.js NLP web app serving fine-tuned BERT and XGBoost models via a persistent Python inference bridge.",
    tags: [
      "React",
      "Node.js",
      "Express",
      "BERT",
      "XGBoost",
      "Python",
      "NLP",
    ],
    github:
      "https://github.com/Ad2iti2003/Influential-news-article-classification-using-NLP",
    live: "https://newsiq-aditi.vercel.app/",
    img: "/projects/influential-news.png",
    gradient: "from-indigo-500/40 via-slate-900/70 to-neutral-950",
    iconColor: "text-indigo-300",
    icon: FaNewspaper,
  },
  {
    title: "Scam Email Detection",
    category: "AI & ML",
    description:
      "Machine learning classifier built in Jupyter Notebook to detect spam and scam emails from a labeled message dataset.",
    tags: ["Python", "ML", "Jupyter"],
    github: "https://github.com/Ad2iti2003/Scam-Email-detection",
    img: "https://intersys.co.uk/wp-content/uploads/Phishing-email-graphic-1280x1163.jpg",
    gradient: "from-violet-500/35 via-fuchsia-950/60 to-neutral-950",
    iconColor: "text-violet-300",
    icon: FaShieldAlt,
  },
  {
    title: "Book Recommendation System",
    category: "Full-Stack",
    description:
      "Smart hybrid book discovery platform combining Collaborative Filtering, NLP intent search, typo-tolerant matching, and live Web RAG reranking.",
    tags: [
      "Python",
      "Flask",
      "Collaborative Filtering",
      "NLP",
      "RAG",
      "Open Library API",
    ],
    img: "/projects/book-recommender.png",
    github: "https://github.com/Ad2iti2003/book-recommendation-system",
    live: "https://book-recommender-akumari.netlify.app/",
    gradient: "from-amber-500/30 via-neutral-900 to-neutral-950",
    iconColor: "text-amber-300",
    icon: FaBook,
  },
  {
    title: "Savory & Sweet — Recipe App",
    category: "Mobile",
    description:
      "Full-stack multi-language mobile recipe discovery & management app featuring global & Indian cuisines, Veg/Non-Veg filtering, custom recipe creation, and live ingredient/instruction translation.",
    tags: [
      "React Native",
      "Expo",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "TheMealDB",
      "Translation API",
    ],
    img: "/projects/recipe-app.png",
    github: "https://github.com/Ad2iti2003/Recipe-App",
    gradient: "from-lime-500/25 via-neutral-900 to-neutral-950",
    iconColor: "text-lime-300",
    icon: FaUtensils,
  },
  {
    title: "Food Delivery Website (Foodwagon)",
    category: "Full-Stack",
    description:
      "A full-stack multi-vendor food delivery platform with geolocation-based restaurant discovery, isolated restaurant dashboards, dynamic UPI QR payments, and role-based order management.",
    tags: [
      "MERN Stack",
      "React 19",
      "Material UI",
      "Node.js",
      "Express 5",
      "MongoDB",
      "JWT",
      "Multer",
      "UPI QR",
      "OpenStreetMap",
    ],
    img: "/projects/foodwagon.png",
    github: "https://github.com/Ad2iti2003/food_delivery_web",
    live: "https://foodwagon-app.vercel.app",
    gradient: "from-orange-500/30 via-neutral-900 to-neutral-950",
    iconColor: "text-orange-300",
    icon: FaTruck,
  },
  {
    title: "Video Player Web",
    category: "Web",
    description:
      "Custom web-based video player interface with smooth playback controls.",
    tags: ["React", "JavaScript"],
    img: "/projects/video-player.png",
    github: "https://github.com/Ad2iti2003/vedio-player",
    live: "https://sunny-biscuit-f7fff4.netlify.app",
    gradient: "from-sky-500/30 via-neutral-900 to-neutral-950",
    iconColor: "text-sky-300",
    icon: FaPlayCircle,
  },
  {
    title: "Weather Prediction",
    category: "Web",
    description:
      "Lightweight web app for viewing real-time temperature, humidity, and wind speed by city.",
    tags: ["HTML", "CSS", "JavaScript"],
    img: "/projects/weather-prediction.png",
    github: "https://github.com/Ad2iti2003/weather-prediction",
    live: "https://ad2iti2003.github.io/weather-prediction/",
    gradient: "from-blue-500/30 via-neutral-900 to-neutral-950",
    iconColor: "text-blue-300",
    icon: FaCloudSun,
  },
];

const categories = ["All", "AI & ML", "Full-Stack", "Mobile", "Web"];

function ProjectCard({ project, index }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = project.icon;
  const showImage = project.img && !imgFailed;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.35),
        ease: [0.22, 1, 0.36, 1],
        layout: { type: "spring", stiffness: 260, damping: 28 },
      }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col bg-neutral-900/90 border border-neutral-800 hover:border-orange-500/40 rounded-2xl overflow-hidden shadow-lg hover:shadow-orange-500/10 transition-colors"
    >
      {/* Card Header / Image */}
      <div className="relative h-40 sm:h-48 overflow-hidden">
        {showImage ? (
          <img
            src={project.img}
            alt={project.title}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${project.gradient} flex items-center justify-center relative`}
          >
            {/* Subtle grid overlay */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <motion.div
              whileHover={{ scale: 1.15, rotate: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className={`relative z-10 p-5 rounded-2xl bg-black/35 border border-white/10 backdrop-blur-sm ${project.iconColor}`}
            >
              <Icon size={40} />
            </motion.div>
          </div>
        )}

        {/* Category badge */}
        <div className="absolute top-3 left-3 pointer-events-none">
          <span className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider rounded-full bg-black/65 text-gray-200 border border-white/10 backdrop-blur-sm">
            {project.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-6 flex flex-col flex-1">
        <h3 className="font-semibold text-base sm:text-lg text-white group-hover:text-orange-400 transition-colors">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm mt-2 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-white/5 text-gray-300 border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action links */}
        <div className="flex flex-wrap items-center gap-3 mt-5 pt-4 border-t border-white/10">
          {project.github && (
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full text-xs font-medium hover:bg-orange-500 hover:text-white transition"
            >
              <FaGithub size={14} /> GitHub
            </motion.a>
          )}

          {project.live && (
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-gradient-to-r from-orange-500 to-pink-500 text-white hover:shadow-lg hover:shadow-orange-500/25 transition"
            >
              <FaExternalLinkAlt size={10} /> Live Demo
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <PageTransition>
      <section className="relative min-h-[100dvh] bg-black text-white pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 md:px-10 overflow-x-clip">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-72 sm:w-[36rem] h-56 sm:h-72 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-8 sm:mb-10"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-500 tracking-wide">
              PROJECTS
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm mt-3 max-w-xl mx-auto px-1">
              A selection of my latest AI/LLM systems, full-stack web apps, and machine learning projects synced from GitHub.
            </p>
          </motion.div>

          {/* Animated filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-12">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative min-h-[38px] px-3.5 sm:px-5 py-2 rounded-full text-xs md:text-sm font-medium transition-colors cursor-pointer ${
                    isActive ? "text-black" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-400 to-pink-500"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Projects grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <ProjectCard key={project.title} project={project} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Projects;
