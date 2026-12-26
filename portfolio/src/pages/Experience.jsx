import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt } from "react-icons/fa";
import PageTransition from "../components/PageTransition";

const experiences = [
  {
    role: "Teaching Assistant",
    company: "Dr. B. R. Ambedkar National Institute of Technology, Jalandhar",
    date: "Aug 2025 – Present",
    tags: ["Lab Assistance"],
    points: [],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Greyspire Innovation India Pvt. Ltd.",
    date: "May 2024 – Aug 2024",
    tags: ["React.js", "Node.js", "REST APIs"],
    points: [
      "Built scalable and responsive landing pages and admin dashboards using React.js and Next.js",
      "Developed and integrated RESTful APIs for email/contact workflows and optimized frontend performance",
      "Collaborated with cross-functional teams to implement features, debug issues, and meet sprint deadlines",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "Bharat Chase",
    date: "Jan 2024 – Feb 2024",
    tags: ["UI/UX", "Cross-Browser Testing", "Responsive Design"],
    points: [
      "Performed UI/UX and responsiveness testing across 10+ browsers and devices, identifying usability issues",
      "Identified, documented, and reported 30+ UI/UX issues and proposed design improvements",
    ],
  },
];

function Experience() {
  return (
    <PageTransition>
      <section className="relative min-h-[100dvh] bg-black text-white pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 overflow-x-clip">
        {/* Subtle ambient glow */}
        <div className="pointer-events-none absolute top-24 right-0 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-500 tracking-wide">
              EXPERIENCE
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm mt-3">
              Roles and internships where I built and shipped real products
            </p>
          </motion.div>

          <div className="relative pl-6 sm:pl-8">
            {/* Animated vertical timeline line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500 via-blue-500/50 to-transparent origin-top"
            />

            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative mb-12 last:mb-0"
              >
                {/* Animated timeline dot */}
                <span className="absolute -left-[32px] sm:-left-[40px] top-6 flex h-4 w-4 items-center justify-center">
                  <motion.span
                    animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      delay: i * 0.6,
                    }}
                    className="absolute inline-flex h-full w-full rounded-full bg-blue-500"
                  />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500 ring-4 ring-black" />
                </span>

                <motion.div
                  whileHover={{ y: -4, borderColor: "rgba(59, 130, 246, 0.45)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 sm:p-6 md:p-7 backdrop-blur-sm transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-blue-400 font-medium inline-flex items-center gap-2 mt-1 text-sm">
                        <FaBriefcase size={12} />
                        {exp.company}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs text-gray-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                      <FaCalendarAlt size={10} />
                      {exp.date}
                    </span>
                  </div>

                  <div className={`flex flex-wrap gap-2 ${exp.points?.length > 0 ? "mb-4" : ""}`}>
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {exp.points?.length > 0 && (
                    <ul className="space-y-2.5 text-gray-400 text-sm leading-relaxed">
                      {exp.points.map((point, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, y: 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.35,
                            delay: 0.2 + i * 0.1 + index * 0.08,
                          }}
                          className="flex gap-2.5"
                        >
                          <span className="text-blue-500 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default Experience;
