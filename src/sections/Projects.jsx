import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCheckCircle, FiChevronLeft, FiChevronRight, FiEye, FiImage } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      id: 1,
      category: "Web Application",
      title: "AI SaaS Platform",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      features: [
        "AI-powered content generation",
        "Real-time analytics dashboard",
        "Intelligent workflow automation",
        "WebGL 3D visualizations",
        "Seamless API integrations",
      ],
      techStack: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS", "OpenAI"],
      liveUrl: "#",
      githubUrl: "#",
      image: "", // Leave empty for empty placeholder
    },
    {
      id: 2,
      category: "Full Stack App",
      title: "E-Commerce Experience",
      description:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      features: [
        "Dynamic cart & checkout system",
        "Stripe payment gateway integration",
        "Real-time inventory management",
        "Custom administrative dashboard",
        "High-performance SSR & caching",
      ],
      techStack: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      image: "",
    },
    {
      id: 3,
      category: "Mobile & Web",
      title: "Task Management Suite",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      features: [
        "Kanban board & sprint planning",
        "Team collaboration & chat",
        "Automated deadline notifications",
        "Role-based permission controls",
        "Detailed performance analytics",
      ],
      techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      image: "",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevProject = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const nextProject = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const currentProject = projects[currentIndex];

  return (
    <section
      id="projects"
      className="min-h-screen w-full py-20 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden"
    >
      {/* Background Glow Effects matching project theme */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse delay-500" />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-10 lg:px-12 flex flex-col gap-12">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center">
          <motion.h2
            className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Featured Projects
          </motion.h2>
          <motion.p
            className="mt-2 text-white/90 text-base sm:text-lg"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Real-World Applications | Modern Solutions
          </motion.p>
        </div>

        {/* Main Project Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left Column: Image Preview / Empty Image Placeholder */}
            <div className="lg:col-span-7 relative group">
              <div className="relative w-full aspect-16/10 rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 shadow-2xl backdrop-blur-md flex flex-col">
                {/* Mockup Top Header */}
                <div className="w-full px-4 py-3 bg-white/5 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <span className="text-xs text-gray-400 font-mono px-2.5 py-0.5 rounded bg-black/40 border border-white/5">
                    {currentProject.title.toLowerCase().replace(/\s+/g, "-")}.dev
                  </span>
                  <span className="text-xs text-gray-400 font-medium px-2 py-0.5 rounded bg-white/10">
                    Home
                  </span>
                </div>

                {/* Content Area (Image or Placeholder) */}
                <div className="relative flex-1 w-full flex items-center justify-center p-6 bg-gradient-to-br from-black via-slate-950 to-[#302b63]/30 overflow-hidden">
                  {currentProject.image ? (
                    <img
                      src={currentProject.image}
                      alt={currentProject.title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    /* Sleek Empty Image Placeholder */
                    <div className="flex flex-col items-center justify-center text-center p-8 border border-dashed border-white/20 rounded-xl bg-white/5 w-full h-full relative overflow-hidden group-hover:border-[#1cd8d2]/40 transition-colors">
                      {/* Decorative ambient background mesh */}
                      <div className="absolute inset-0 bg-radial from-[#1cd8d2]/10 via-transparent to-transparent opacity-60" />

                      <div className="relative z-10 w-16 h-16 rounded-2xl bg-linear-to-tr from-[#302b63] to-[#1cd8d2] p-0.5 shadow-lg mb-4 flex items-center justify-center">
                        <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center">
                          <FiImage className="text-2xl text-[#1cd8d2]" />
                        </div>
                      </div>

                      <span className="relative z-10 text-lg font-semibold text-white tracking-wide">
                        Project Preview Placeholder
                      </span>
                      <p className="relative z-10 text-xs text-gray-400 mt-1 max-w-xs">
                        Add project image URL in <code className="text-[#1cd8d2]">Projects.jsx</code> to render actual screenshot.
                      </p>
                    </div>
                  )}

                  {/* Left Carousel Arrow Overlay */}
                  <button
                    onClick={prevProject}
                    aria-label="Previous project"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg cursor-pointer z-20 backdrop-blur-md"
                  >
                    <FiChevronLeft className="text-2xl" />
                  </button>

                  {/* Right Carousel Arrow Overlay */}
                  <button
                    onClick={nextProject}
                    aria-label="Next project"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg cursor-pointer z-20 backdrop-blur-md"
                  >
                    <FiChevronRight className="text-2xl" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Project Details */}
            <div className="lg:col-span-5 flex flex-col justify-center gap-6 text-left">
              {/* Category Pill Tag */}
              <div>
                <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#1cd8d2]/40 bg-[#1cd8d2]/10 text-[#1cd8d2] text-xs font-semibold uppercase tracking-wider">
                  {currentProject.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                {currentProject.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                {currentProject.description}
              </p>

              {/* Key Features List */}
              <div className="flex flex-col gap-3">
                <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {currentProject.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 text-gray-200 text-sm sm:text-base"
                    >
                      <FiCheckCircle className="text-[#1cd8d2] shrink-0 text-lg sm:text-xl" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-col gap-3">
                <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentProject.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-xs sm:text-sm font-medium hover:border-[#1cd8d2]/50 hover:text-white transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={currentProject.liveUrl}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1cd8d2] hover:bg-[#00bf8f] text-black font-bold text-sm transition-all duration-300 shadow-lg shadow-[#1cd8d2]/20 hover:scale-105"
                >
                  <FiEye className="text-lg" />
                  <span>Live Preview</span>
                </a>
                <a
                  href={currentProject.githubUrl}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all duration-300 hover:scale-105"
                >
                  <FaGithub className="text-lg" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-3 mt-4">
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to project ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex
                  ? "w-8 bg-[#1cd8d2]"
                  : "w-2.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}