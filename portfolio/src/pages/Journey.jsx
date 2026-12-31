import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaAward,
  FaSchool,
  FaTrophy,
  FaCode,
  FaUsers,
} from "react-icons/fa";
import PageTransition from "../components/PageTransition";

const education = [
  {
    institution: "Dr. B. R. Ambedkar National Institute of Technology (NIT)",
    degree: "Master of Technology (M.Tech) — Data Analytics",
    location: "Jalandhar, Punjab",
    date: "Aug 2025 – Present",
    status: "Present",
    icon: FaGraduationCap,
    accent: "from-pink-500 to-purple-500",
    dotColor: "bg-pink-500",
    borderHover: "rgba(236, 72, 153, 0.45)",
    badgeBg: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    highlights: ["Class Representative, M.Tech", "Teaching Assistant"],
  },
  {
    institution: "Gandhi Institute for Technological Advancement (GITA)",
    subtitle: "GITA Autonomous College",
    degree: "Bachelor of Technology (B.Tech) — Computer Science",
    location: "Bhubaneswar, Odisha",
    date: "Oct 2021 – 2025",
    grade: "8.95 / 10",
    icon: FaGraduationCap,
    accent: "from-purple-500 to-blue-500",
    dotColor: "bg-purple-500",
    borderHover: "rgba(168, 85, 247, 0.45)",
    badgeBg: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  },
  {
    institution: "Kendriya Vidyalaya Hinoo",
    degree: "Class XII — CBSE",
    location: "Ranchi, Jharkhand",
    date: "2020 – Jul 2021",
    grade: "89.80%",
    icon: FaSchool,
    accent: "from-blue-500 to-cyan-500",
    dotColor: "bg-blue-500",
    borderHover: "rgba(59, 130, 246, 0.45)",
    badgeBg: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  },
  {
    institution: "Kendriya Vidyalaya Santragachi",
    degree: "Class X — CBSE",
    location: "Santragachi, West Bengal",
    date: "2018 – 2019",
    grade: "84.40%",
    icon: FaSchool,
    accent: "from-orange-500 to-amber-500",
    dotColor: "bg-orange-500",
    borderHover: "rgba(249, 115, 22, 0.45)",
    badgeBg: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  },
];

const milestones = [
  {
    label: "GATE CS 2025",
    detail: "Qualified",
    icon: FaTrophy,
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/25",
  },
  {
    label: "380+ DSA Problems",
    detail: "Solved on LeetCode",
    icon: FaCode,
    color: "text-pink-400",
    bg: "bg-pink-500/10 border-pink-500/25",
  },
  {
    label: "ACM Member",
    detail: "Association for Computing Machinery",
    icon: FaUsers,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/25",
  },
];

function Journey() {
  return (
    <PageTransition>
      <section className="relative min-h-[100dvh] bg-black text-white pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 overflow-x-clip">
        {/* Ambient glows */}
        <div className="pointer-events-none absolute top-24 left-0 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-purple-500/12 blur-3xl" />
        <div className="pointer-events-none absolute bottom-20 right-0 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-pink-500/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-400 to-blue-400 bg-clip-text text-transparent tracking-wide">
              MY JOURNEY
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm mt-3">
              Academic milestones and achievements shaping my path in software &amp; data analytics
            </p>
          </motion.div>

          {/* Education Timeline */}
          <div className="relative pl-6 sm:pl-8">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-pink-500 via-purple-500/60 to-transparent origin-top"
            />

            {education.map((edu, i) => {
              const Icon = edu.icon;
              return (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative mb-10 last:mb-0"
                >
                  {/* Animated timeline dot */}
                  <span className="absolute -left-[32px] sm:-left-[40px] top-6 flex h-4 w-4 items-center justify-center">
                    <motion.span
                      animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        delay: i * 0.5,
                      }}
                      className={`absolute inline-flex h-full w-full rounded-full ${edu.dotColor}`}
                    />
                    <span
                      className={`relative inline-flex rounded-full h-3 w-3 ${edu.dotColor} ring-4 ring-black`}
                    />
                  </span>

                  <motion.div
                    whileHover={{ y: -4, borderColor: edu.borderHover }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 sm:p-6 md:p-7 backdrop-blur-sm transition-colors"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <span
                          className={`shrink-0 p-2.5 rounded-xl bg-gradient-to-br ${edu.accent} text-white shadow-lg`}
                        >
                          <Icon size={18} />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                            {edu.institution}
                          </h3>
                          {edu.subtitle && (
                            <p className="text-xs text-gray-400 mt-0.5">
                              {edu.subtitle}
                            </p>
                          )}
                          <p className="text-sm text-purple-300 font-medium mt-1">
                            {edu.degree}
                          </p>
                        </div>
                      </div>

                      {edu.status && (
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full border ${edu.badgeBg}`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          {edu.status}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-4 text-xs text-gray-400">
                      <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                        <FaCalendarAlt size={10} />
                        {edu.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                        <FaMapMarkerAlt size={10} />
                        {edu.location}
                      </span>
                      {edu.grade && (
                        <span
                          className={`inline-flex items-center gap-1.5 border px-3 py-1 rounded-full font-semibold ${edu.badgeBg}`}
                        >
                          <FaAward size={11} />
                          Grade: {edu.grade}
                        </span>
                      )}
                    </div>

                    {edu.highlights?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {edu.highlights.map((item) => (
                          <span
                            key={item}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-pink-500/10 text-pink-300 border border-pink-500/20"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Achievements Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-14"
          >
            <h3 className="text-center text-sm font-semibold uppercase tracking-widest text-gray-400 mb-6">
              Achievements &amp; Leadership
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {milestones.map((m) => {
                const Icon = m.icon;
                return (
                  <motion.div
                    key={m.label}
                    whileHover={{ y: -4 }}
                    className={`rounded-2xl border p-4 sm:p-5 text-center backdrop-blur-sm ${m.bg}`}
                  >
                    <Icon size={22} className={`mx-auto mb-2.5 ${m.color}`} />
                    <p className="font-semibold text-sm text-white">{m.label}</p>
                    <p className="text-xs text-gray-400 mt-1">{m.detail}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}

export default Journey;
