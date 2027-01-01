import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaArrowRight,
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaTools,
  FaLayerGroup,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
  FaExpand,
} from "react-icons/fa";
import PageTransition from "../components/PageTransition";
import { projects } from "../data/projects";

const ProjectDetail = () => {
  const { slug } = useParams();
  return <ProjectDetailContent key={slug} slug={slug} />;
};

const ProjectDetailContent = ({ slug }) => {
  const navigate = useNavigate();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[currentIndex];
  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : null;

  const images =
    project?.gallery?.length > 0
      ? project.gallery
      : project?.img
      ? [{ src: project.img, caption: project.title }]
      : [];

  const [activeShot, setActiveShot] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImgs, setFailedImgs] = useState({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight" && images.length > 1) {
        setActiveShot((i) => (i + 1) % images.length);
      }
      if (e.key === "ArrowLeft" && images.length > 1) {
        setActiveShot((i) => (i - 1 + images.length) % images.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, images.length]);

  if (!project) {
    return (
      <PageTransition>
        <section className="min-h-[100dvh] bg-black text-white pt-32 pb-20 px-6 flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-bold mb-3">Project not found</h2>
          <p className="text-gray-400 text-sm mb-6">
            The project you&apos;re looking for doesn&apos;t exist.
          </p>
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-5 py-2.5 rounded-full text-sm font-medium cursor-pointer"
          >
            <FaArrowLeft size={12} /> Back to Projects
          </button>
        </section>
      </PageTransition>
    );
  }

  const Icon = project.icon;
  const currentShot = images[activeShot];
  const showMainImg = currentShot && !failedImgs[currentShot.src];

  return (
    <PageTransition>
      <section className="relative min-h-[100dvh] bg-black text-white pt-24 sm:pt-28 pb-20 px-4 sm:px-6 md:px-10 overflow-x-clip">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-80 sm:w-[42rem] h-64 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-6"
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-400 hover:text-white transition"
            >
              <FaArrowLeft size={11} /> Back to Projects
            </Link>
          </motion.div>

          {/* Hero Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-8"
          >
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 text-[11px] font-medium uppercase tracking-wider rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/30">
                <Icon size={12} /> {project.category}
              </span>
              {images.length > 1 && (
                <span className="px-3 py-1 text-[11px] rounded-full bg-white/5 text-gray-400 border border-white/10">
                  {images.length} screenshots
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              {project.title}
            </h1>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg mt-4 leading-relaxed max-w-3xl">
              {project.overview || project.description}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 mt-6">
              {project.live && (
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition"
                >
                  <FaExternalLinkAlt size={12} /> Live Demo
                </motion.a>
              )}

              {project.github && (
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium bg-white text-black hover:bg-gray-200 transition"
                >
                  <FaGithub size={16} /> View Source
                </motion.a>
              )}
            </div>
          </motion.div>

          {/* Screenshot Gallery */}
          {images.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-10"
            >
              <div className="relative rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 shadow-2xl">
                <div className="relative aspect-[16/9] w-full flex items-center justify-center bg-neutral-950 overflow-hidden">
                  <AnimatePresence mode="wait">
                    {showMainImg ? (
                      <motion.img
                        key={currentShot.src}
                        src={currentShot.src}
                        alt={currentShot.caption || project.title}
                        onError={() =>
                          setFailedImgs((prev) => ({
                            ...prev,
                            [currentShot.src]: true,
                          }))
                        }
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={() => setLightboxOpen(true)}
                        className="w-full h-full object-contain cursor-zoom-in"
                      />
                    ) : (
                      <div
                        className={`w-full h-full bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
                      >
                        <Icon size={56} className={project.iconColor} />
                      </div>
                    )}
                  </AnimatePresence>

                  {/* Carousel arrows */}
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous screenshot"
                        onClick={() =>
                          setActiveShot(
                            (i) => (i - 1 + images.length) % images.length
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/70 border border-white/15 text-white flex items-center justify-center hover:bg-black/90 transition cursor-pointer"
                      >
                        <FaChevronLeft size={14} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next screenshot"
                        onClick={() =>
                          setActiveShot((i) => (i + 1) % images.length)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/70 border border-white/15 text-white flex items-center justify-center hover:bg-black/90 transition cursor-pointer"
                      >
                        <FaChevronRight size={14} />
                      </button>
                    </>
                  )}

                  {/* Expand button */}
                  {showMainImg && (
                    <button
                      type="button"
                      aria-label="Zoom screenshot"
                      onClick={() => setLightboxOpen(true)}
                      className="absolute top-3 right-3 h-9 w-9 rounded-full bg-black/70 border border-white/15 text-white flex items-center justify-center hover:bg-black/90 transition cursor-pointer"
                    >
                      <FaExpand size={12} />
                    </button>
                  )}
                </div>

                {/* Caption bar */}
                {currentShot?.caption && (
                  <div className="px-4 sm:px-5 py-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                    <span>{currentShot.caption}</span>
                    {images.length > 1 && (
                      <span>
                        {activeShot + 1} / {images.length}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-2.5 mt-3 overflow-x-auto pb-2">
                  {images.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setActiveShot(idx)}
                      className={`shrink-0 w-24 sm:w-28 h-14 sm:h-16 rounded-lg overflow-hidden border-2 transition cursor-pointer ${
                        idx === activeShot
                          ? "border-orange-500 scale-[1.03]"
                          : "border-neutral-800 opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={shot.src}
                        alt={shot.caption || `Screenshot ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Features & My Work Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {project.features?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-5 sm:p-6"
              >
                <h2 className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-white mb-4">
                  <span className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                    <FaCheckCircle size={14} />
                  </span>
                  Key Features
                </h2>
                <ul className="space-y-2.5 text-sm text-gray-300 leading-relaxed">
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {project.built?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-5 sm:p-6"
              >
                <h2 className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-white mb-4">
                  <span className="p-2 rounded-lg bg-orange-500/15 text-orange-400 border border-orange-500/25">
                    <FaTools size={14} />
                  </span>
                  What I Built
                </h2>
                <ul className="space-y-2.5 text-sm text-gray-300 leading-relaxed">
                  {project.built.map((item, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-5 sm:p-6 mb-12"
          >
            <h2 className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-white mb-4">
              <span className="p-2 rounded-lg bg-pink-500/15 text-pink-400 border border-pink-500/25">
                <FaLayerGroup size={14} />
              </span>
              Tech Stack
            </h2>

            {project.techStack ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {Object.entries(project.techStack).map(([group, list]) => (
                  <div
                    key={group}
                    className="rounded-xl bg-black/40 border border-white/10 p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-pink-300 mb-2.5">
                      {group}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {list.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-xs rounded-full bg-white/5 text-gray-200 border border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 text-xs font-medium rounded-full bg-white/5 text-gray-200 border border-pink-500/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          {/* Prev / Next Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.slug}`}
                className="group p-4 rounded-2xl bg-neutral-900/70 border border-neutral-800 hover:border-orange-500/40 transition flex items-center gap-3"
              >
                <FaArrowLeft
                  size={13}
                  className="text-gray-500 group-hover:text-orange-400 group-hover:-translate-x-1 transition"
                />
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-gray-500">
                    Previous
                  </p>
                  <p className="text-sm font-medium text-white truncate">
                    {prevProject.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group p-4 rounded-2xl bg-neutral-900/70 border border-neutral-800 hover:border-orange-500/40 transition flex items-center justify-end gap-3 text-right"
              >
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-gray-500">
                    Next
                  </p>
                  <p className="text-sm font-medium text-white truncate">
                    {nextProject.title}
                  </p>
                </div>
                <FaArrowRight
                  size={13}
                  className="text-gray-500 group-hover:text-orange-400 group-hover:translate-x-1 transition"
                />
              </Link>
            )}
          </div>
        </div>

        {/* Fullscreen Lightbox */}
        <AnimatePresence>
          {lightboxOpen && showMainImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            >
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightboxOpen(false)}
                className="absolute top-5 right-5 h-11 w-11 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-white/20 cursor-pointer"
              >
                <FaTimes size={16} />
              </button>
              <motion.img
                initial={{ scale: 0.94 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.94 }}
                src={currentShot.src}
                alt={currentShot.caption || project.title}
                onClick={(e) => e.stopPropagation()}
                className="max-w-full max-h-[88vh] object-contain rounded-xl"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </PageTransition>
  );
};

export default ProjectDetail;
