import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import PageTransition from "../components/PageTransition";
import { projects, categories } from "../data/projects";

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
        delay: Math.min(index * 0.04, 0.3),
        ease: [0.22, 1, 0.36, 1],
        layout: { type: "spring", stiffness: 260, damping: 28 },
      }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col bg-neutral-900/90 border border-neutral-800 hover:border-orange-500/40 rounded-2xl overflow-hidden shadow-lg hover:shadow-orange-500/10 transition-colors"
    >
      {/* Clickable Card Header / Image */}
      <Link
        to={`/projects/${project.slug}`}
        className="relative h-40 sm:h-48 overflow-hidden block"
      >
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
      </Link>

      {/* Card Body */}
      <div className="p-4 sm:p-6 flex flex-col flex-1">
        <Link to={`/projects/${project.slug}`}>
          <h3 className="font-semibold text-base sm:text-lg text-white group-hover:text-orange-400 transition-colors">
            {project.title}
          </h3>
        </Link>

        <p className="text-gray-400 text-sm mt-2 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech tags (show top 5 + count on card, full list on detail page) */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-white/5 text-gray-300 border border-white/10"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 5 && (
            <span className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-white/5 text-gray-400 border border-white/10">
              +{project.tags.length - 5}
            </span>
          )}
        </div>

        {/* Action links */}
        <div className="flex flex-wrap items-center gap-2.5 mt-5 pt-4 border-t border-white/10">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Link
              to={`/projects/${project.slug}`}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border border-white/20 text-gray-100 hover:border-orange-400/60 hover:text-orange-300 transition"
            >
              Know More <FaArrowRight size={9} />
            </Link>
          </motion.div>

          {project.github && (
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[38px] inline-flex items-center gap-1.5 bg-white text-black px-3.5 py-2 rounded-full text-xs font-medium hover:bg-orange-500 hover:text-white transition"
            >
              <FaGithub size={13} /> GitHub
            </motion.a>
          )}

          {project.live && (
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-gradient-to-r from-orange-500 to-pink-500 text-white hover:shadow-lg hover:shadow-orange-500/25 transition"
            >
              <FaExternalLinkAlt size={9} /> Live Demo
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
              Click any project card or &ldquo;Know More&rdquo; to explore full features, architecture, screenshots, and tech stack.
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
                <ProjectCard key={project.slug} project={project} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Projects;
