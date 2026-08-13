import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import ParticlesBackground from "../component/ParticlesBackground";

// ============================================================================
// EMAILJS CONFIGURATION
// Replace these strings with your actual EmailJS credentials:
// 1. Sign up at https://www.emailjs.com/
// 2. Create an Email Service (e.g., Gmail) -> copy Service ID
// 3. Create an Email Template -> copy Template ID
// 4. Go to Account Settings -> copy Public Key
// ============================================================================
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "";

export default function Contact() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    // Validate inputs
    if (!formData.user_name || !formData.user_email || !formData.message) {
      setStatus({
        type: "error",
        message: "Please fill in all required fields.",
      });
      setLoading(false);
      return;
    }

    try {
      // Send message using EmailJS send with all common template parameter keys
      const templateParams = {
        from_name: formData.user_name,
        from_email: formData.user_email,
        user_name: formData.user_name,
        user_email: formData.user_email,
        name: formData.user_name,
        email: formData.user_email,
        message: formData.message,
        reply_to: formData.user_email,
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });
      setFormData({ user_name: "", user_email: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      const detailedError =
        error?.text ||
        error?.message ||
        (typeof error === "string" ? error : "Failed to send message. Please check your EmailJS dashboard settings.");

      setStatus({
        type: "error",
        message: detailedError,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full min-h-screen relative bg-black overflow-hidden text-white py-20 px-6 md:px-12 flex flex-col items-center justify-center"
    >
      <ParticlesBackground />

      {/* Ambient Theme Background Glow Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-15 blur-[140px] animate-pulse" />
      </div>

      <div className="relative z-10 max-w-4xl w-full mx-auto flex flex-col items-center text-center gap-8">
        {/* Header Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-white max-w-3xl">
            Let's Build Something Epic Together
          </h2>

          <div className="mt-6 flex flex-col items-center gap-2">
            <span className="text-gray-400 text-sm sm:text-base font-medium">
              Get in touch directly:
            </span>
            <a
              href="mailto:dangadpriyanshu30@gmail.com"
              className="text-[#1cd8d2] hover:text-[#00bf8f] text-base sm:text-lg font-semibold tracking-wide transition-colors duration-300"
            >
              dangadpriyandshu30@gmail.com
            </a>
          </div>

          {/* Social Icons Row */}
          <div className="mt-4 flex items-center justify-center gap-5 text-gray-300 text-xl">
            <a
              href="https://github.com/priyanshudangad30"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#1cd8d2]/50 hover:text-[#1cd8d2] hover:scale-110 transition-all duration-300"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/priyanshu-dangad-2015b52b1/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#1cd8d2]/50 hover:text-[#1cd8d2] hover:scale-110 transition-all duration-300"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#1cd8d2]/50 hover:text-[#1cd8d2] hover:scale-110 transition-all duration-300"
            >
              <FaTwitter />
            </a>
            <a
              href="mailto:dangadpriyanshu30@gmail.com"
              aria-label="Email"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#1cd8d2]/50 hover:text-[#1cd8d2] hover:scale-110 transition-all duration-300"
            >
              <FaEnvelope />
            </a>
          </div>
        </motion.div>

        {/* Contact Form Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full max-w-2xl mt-4 rounded-2xl border border-white/10 bg-slate-950/70 p-6 sm:p-10 shadow-2xl backdrop-blur-xl"
        >
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Top Row: Name and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="flex flex-col text-left">
                <input
                  type="text"
                  name="user_name"
                  value={formData.user_name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#1cd8d2] focus:ring-1 focus:ring-[#1cd8d2] transition-colors"
                />
              </div>

              <div className="flex flex-col text-left">
                <input
                  type="email"
                  name="user_email"
                  value={formData.user_email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#1cd8d2] focus:ring-1 focus:ring-[#1cd8d2] transition-colors"
                />
              </div>
            </div>

            {/* Message Row */}
            <div className="flex flex-col text-left">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                placeholder="Message"
                required
                className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#1cd8d2] focus:ring-1 focus:ring-[#1cd8d2] transition-colors resize-none"
              />
            </div>

            {/* Status Alert Banner */}
            {status.message && (
              <div
                className={`p-4 rounded-xl text-sm flex items-start gap-3 text-left ${status.type === "success"
                  ? "bg-emerald-950/80 border border-emerald-500/40 text-emerald-300"
                  : "bg-red-950/80 border border-red-500/40 text-red-300"
                  }`}
              >
                {status.type === "success" ? (
                  <FiCheckCircle className="text-lg shrink-0 mt-0.5" />
                ) : (
                  <FiAlertCircle className="text-lg shrink-0 mt-0.5" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-linear-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] text-white font-bold text-base tracking-wide hover:opacity-95 transition-all duration-300 shadow-lg shadow-[#1cd8d2]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <FiSend className="text-lg" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}