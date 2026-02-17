// src/App.tsx

import {
  motion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";

import { useState, useEffect, useRef } from "react";

import Navbar from "./components/navbar";
import CurveSection from "./components/CurveSection";
import Footer from "./components/footer";

const H2 = motion.h2 as any;

// Portfolio images
const portfolioImages = [
  {
    img: "https://images.unsplash.com/photo-1581091870620-7dba8ee65f84",
    title: "Business Website",
    tech: "React, Tailwind"
  },
  {
    img: "https://images.unsplash.com/photo-1612831660753-ef9202b23a6c",
    title: "Portfolio Website",
    tech: "React, Framer Motion"
  },
  {
    img: "https://images.unsplash.com/photo-1605902711622-cfb43c443f0d",
    title: "Landing Page",
    tech: "HTML, CSS, JS"
  },
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // Animated background
  const background = useTransform(
    scrollYProgress,
    [0, 0.3, 0.6, 1],
    ["#020617", "#020617", "#030712", "#000000"]
  );

  // Contact form refs and state
  const form = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  // Loader
  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black z-[9999]">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div
            className="w-20 h-20 border-4 border-white border-t-transparent rounded-full animate-spin"
          ></div>
          <h1 className="text-white text-2xl mt-6">Faizi Portfolio</h1>
        </motion.div>
      </div>
    );
  }

  // Contact form submit handler using backend
  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setSending(true);
    setMessage("");

    const formData = {
      name: (form.current as any).user_name.value,
      email: (form.current as any).user_email.value,
      message: (form.current as any).message.value
    };

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (data.status === "success") {
        setMessage("Message sent successfully!");
        form.current.reset();
      } else {
        setMessage(data.message || "Failed to send message, try again.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to send message, try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <motion.div
      style={{ background }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden"
    >
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-indigo-500 origin-left z-[9999]"
      />

      <Navbar />

      {/* HERO */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#E8E3FF] to-[#F0EEFF] px-4 sm:px-6 md:px-10 pt-24"
      >
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-10"
        >
          <div className="flex flex-col space-y-6 max-w-lg text-center md:text-left">
            <span className="inline-block px-4 py-1 border rounded-full text-sm">
              👋 Hello, I'm
            </span>
            <h1 className="text-4xl md:text-5xl font-bold">Frontend Developer</h1>
            <p className="text-gray-600 text-lg">
              I build modern, responsive web applications.
            </p>
            <button className="px-6 py-3 border border-black rounded-lg w-max mx-auto md:mx-0 hover:bg-black hover:text-white transition">
              Hire Me
            </button>
          </div>

          <div className="relative w-full sm:w-80 md:w-[420px] h-64 sm:h-80 md:h-[500px]">
            <div className="w-full h-full rounded-t-[200px] overflow-hidden bg-purple-400 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1527980965255-d3b416303d12"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute top-4 left-0 sm:-left-8 w-28 h-28 bg-white rounded-full border flex items-center justify-center text-xs shadow-lg">
              AVAILABLE FOR FREELANCE
            </div>
          </div>
        </motion.div>
      </section>

      {/* PORTFOLIO */}
      <CurveSection bg="bg-white">
        <section id="portfolio" className="py-20">
          <H2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-center mb-12"
          >
            Portfolio
          </H2>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
            {portfolioImages.map((project, i) => (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                key={i}
                className="shadow rounded-lg overflow-hidden"
              >
                <img src={project.img} className="w-full h-60 object-cover" />
                <div className="p-4">
                  <h3 className="font-bold text-lg">{project.title}</h3>
                  <p className="text-sm text-gray-600">{project.tech}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </CurveSection>

      {/* PROCESS */}
      <CurveSection bg="bg-gray-50">
        <section className="py-20 text-center">
          <H2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-12"
          >
            Process
          </H2>

          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto px-6">
            {["Requirement", "Design", "Development", "Launch"].map((step, i) => (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                key={i}
                className="p-6 border rounded-lg shadow bg-white"
              >
                <h3 className="font-bold mb-2">Step {i + 1}</h3>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </CurveSection>

      {/* PRICING */}
      <CurveSection bg="bg-white">
        <section className="py-20 text-center">
          <H2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-12"
          >
            Pricing
          </H2>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
            {["₹5,000 Basic Website", "₹10,000 Business Website", "₹20,000 Premium Website"].map(
              (price, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  key={i}
                  className="p-6 border rounded-lg shadow"
                >
                  {price}
                </motion.div>
              )
            )}
          </div>
        </section>
      </CurveSection>

      {/* CONTACT */}
      <CurveSection bg="bg-gray-50">
        <section id="contact" className="py-20">
          <H2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-center mb-12"
          >
            Contact Me
          </H2>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 px-6">
            <div>
              <h3 className="text-2xl font-bold mb-4">Let's work together</h3>
              <p className="text-gray-600 mb-6">
                Have a project in mind? Feel free to contact me.
              </p>
              <p>Email: faizi@email.com</p>
              <p>Phone: +91 9876543210</p>
              <p>Location: India</p>
            </div>

            {/* Contact Form */}
            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              <input
                type="text"
                name="user_name"
                placeholder="Your Name"
                className="w-full border p-3 rounded"
                required
              />
              <input
                type="email"
                name="user_email"
                placeholder="Your Email"
                className="w-full border p-3 rounded"
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows={4}
                className="w-full border p-3 rounded"
                required
              />
              <button
                type="submit"
                className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800"
              >
                {sending ? "Sending..." : "Send Message"}
              </button>
              {message && <p className="text-sm mt-2">{message}</p>}
            </form>
          </div>
        </section>
      </CurveSection>

      <Footer />
    </motion.div>
  );
}
