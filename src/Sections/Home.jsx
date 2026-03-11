import React, { useMemo, useEffect, useState } from "react";
import ParticlesBackground from "../Components/ParticlesBackground";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import Avatar from "../assets/Avatar.png";

const socials = [
  { icon: FaXTwitter, label: "X", href: "https://twitter.com/yourprofile" },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/yourprofile",
  },
  { icon: FaGithub, label: "GitHub", href: "https://github.com/yourprofile" },
];


const glowVariants = {  
  initial: { scale: 1, y: 0, color: "#9ca3af" }, // gray-400
  hover: {
    scale: 1.25,
    y: -6, 
    color: "#1cd8d2",   
    filter: "drop-shadow(0 0 10px rgba(28,216,210,0.8))",
    transition: { type: "spring", stiffness: 300 },
  },
  tap: { scale: 0.95 },
};

export default function Home() {
  const roles = useMemo(
    () => ["Web Developer", "MERN Developer", "Software Developer"],
    [],
  );

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    const timeout = setTimeout(
      () => {
        if (!deleting && subIndex < current.length) {
          setSubIndex((v) => v + 1);
        } else if (!deleting && subIndex === current.length) {
          setTimeout(() => setDeleting(true), 1200);
        } else if (deleting && subIndex > 0) {
          setSubIndex((v) => v - 1);
        } else if (deleting && subIndex === 0) {
          setDeleting(false);
          setIndex((p) => (p + 1) % roles.length);
        }
      },
      deleting ? 40 : 70,
    );

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, roles]);

  return (
    <section
      id="home"
      className="relative w-full h-screen bg-black overflow-hidden"
    >
      <ParticlesBackground />

      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-[400px] h-[400px] bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[140px]" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 h-full flex items-center px-6">
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          {/* LEFT TEXT */}
          <div className="flex flex-col items-center text-center">
            <motion.div
              className="mb-3 text-xl sm:text-2xl md:text-3xl font-semibold text-white"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {roles[index].substring(0, subIndex)}
              <span className="inline-block w-0.5 h-[1em] ml-1 bg-white animate-pulse" />
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl font-bold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f]">
                Hello I'm
              </span>
              <br />
              <span className="text-white">Shashi Raj</span>
            </motion.h1>

            <motion.p
              className="mt-6 text-gray-300 max-w-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              I turn complex ideas into seamless, high-impact web experiences,
              building modern, scalable and lightning-fast applications.
            </motion.p>

            <div className="mt-6 flex gap-4">
              <a
                href="#project"
                className="px-6 py-3 rounded-full text-white bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] hover:scale-105 transition"
              >
                View My Work
              </a>
              <a
                href="/resume_compressed.pdf"
                download
                className="px-6 py-3 rounded-full bg-white text-black hover:scale-105 transition"
              >
                My Resume
              </a>
            </div>

            <div className="mt-8 flex gap-6 text-2xl text-gray-400">
              {socials.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-pointer"
                  variants={glowVariants}
                  initial="initial"
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>

          {/* RIGHT AVATAR (FIXED & RESPONSIVE) */}
          <div className=" relative hidden lg:block">
            <motion.img
              src={Avatar}
              alt="Shashi Raj"
              className="absolute top-1/2 -translate-y-1/2 object-contain select-none pointer-events-none"
              style={{
                left:"-60px", width:"min(45vw,780px)", maxHeight:"90vh"
              }}
              initial={{ opacity: 0, scale: 0.98, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{  delay:0.2,duration: 0.8 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
