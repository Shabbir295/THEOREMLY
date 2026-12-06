import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  BookMarked,
  Layers3,
  X,
  Share2,
  Copy,
  Check,
  MessageCircle,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  Menu,
} from "lucide-react";
import { createPortal } from "react-dom";

const chapters = [
  { number: "23", title: "Pythagoras Theorem", count: 2, symbol: "a² + b²" },
  { number: "24", title: "Ratio and Proportion", count: 4, symbol: "a : b" },
  { number: "25", title: "Chords of a Circle", count: 9, symbol: "○" },
  { number: "26", title: "Tangents of a Circle", count: 9, symbol: "⊥" },
  { number: "27", title: "Chords and Arcs", count: 8, symbol: "⌒" },
  { number: "28", title: "Angles in a Segment", count: 7, symbol: "∠" },
];

const examples = [
  "Pythagoras theorem",
  "Equal chords of a circle",
  "Angles in the same segment",
];

const features = [
  {
    number: "01",
    icon: Search,
    title: "Intelligent discovery",
    description:
      "Search using a theorem statement. Even if your wording is slightly different, relevant matches can help you find the right reference.",
  },
  {
    number: "02",
    icon: BookMarked,
    title: "Reliable references",
    description:
      "Find the original theorem statement alongside its chapter and printed textbook page number.",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Organized knowledge",
    description:
      "Explore theorem references through a structured collection of mathematics chapters.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};





function LogoMark({ small = false, large = false, animated = false }) {
  const size = small ? 46 : 70;

  return (
    <motion.div
      className={`relative shrink-0 overflow-hidden ${
        large ? "h-full w-full" : ""
      }`}
      style={
        large
          ? undefined
          : { width: size, height: size }
      }
    >
      <motion.img
        src="/theoremly.jpg"
        alt="THEOREMLY"
        className="block h-full w-full object-contain"
        initial={
          animated
            ? {
                clipPath: "circle(0% at 50% 50%)",
                opacity: 0,
              }
            : false
        }
        animate={
          animated
            ? {
                clipPath: "circle(75% at 50% 50%)",
                opacity: 1,
              }
            : {
                opacity: 1,
              }
        }
        transition={
  animated
    ? {
        clipPath: {
          duration: 6,
          ease: [0.45, 0, 0.25, 1],
        },
        opacity: {
          duration: 1.2,
          ease: "easeInOut",
        },
      }
    : {
        duration: 0.4,
      }
}
      />

      {animated && (
        <motion.div
          className="pointer-events-none absolute inset-y-0 left-0 w-[35%]"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(218,190,137,0.28), rgba(255,244,218,0.65), transparent)",
            filter: "blur(8px)",
            mixBlendMode: "screen",
          }}
          initial={{ x: "-150%", opacity: 0 }}
          animate={{
            x: ["-150%", "350%"],
            opacity: [0, 1, 0],
          }}
          transition={{
  delay: 5.8,
  duration: 0.35,
  ease: "easeOut",
}}
        />
      )}
    </motion.div>
  );
}


function MathArtwork() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[510px]">
      <div className="absolute inset-[8%] rounded-full border border-[#44453B]" />
      <div className="absolute inset-[17%] rounded-full border border-[#3A3D34]" />
      <div className="absolute inset-[26%] rounded-full border border-[#34372F]" />

      <motion.div
        className="absolute inset-[11%] rounded-full border border-[#B18B55]/50"
        animate={{ rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-[7%] top-[22%] h-2.5 w-2.5 rounded-full bg-[#B18B55]" />
      </motion.div>

      <motion.div
        className="absolute inset-[20%] rounded-full border border-dashed border-[#777466]/60"
        animate={{ rotate: -360 }}
        transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute right-[8%] top-[18%] h-2 w-2 rounded-full bg-[#D9D0BE]" />
      </motion.div>

      <div className="absolute left-1/2 top-1/2 h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: [0, 3, 0, -3, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 260 260" className="h-full w-full" fill="none">
            <defs>
              <linearGradient id="goldLine" x1="20" y1="20" x2="230" y2="230">
                <stop stopColor="#B18B55" />
                <stop offset="1" stopColor="#D5C09A" />
              </linearGradient>
              <linearGradient id="darkShape" x1="30" y1="25" x2="220" y2="230">
                <stop stopColor="#34372F" />
                <stop offset="1" stopColor="#20221D" />
              </linearGradient>
              <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="9" />
              </filter>
            </defs>

            <ellipse
              cx="130"
              cy="222"
              rx="77"
              ry="12"
              fill="#000000"
              opacity=".45"
              filter="url(#softShadow)"
            />

            <path
              d="M130 20L224 190H36L130 20Z"
              fill="url(#darkShape)"
              stroke="#B18B55"
              strokeWidth="1.5"
            />
            <path
              d="M130 190V20M36 190L130 20L224 190"
              stroke="#D8D0BE"
              strokeWidth="1.4"
              opacity=".8"
            />
            <path
              d="M130 190V20"
              stroke="url(#goldLine)"
              strokeWidth="2.2"
            />
            <path
              d="M115 164H145V190"
              stroke="#B18B55"
              strokeWidth="1.5"
            />
            <circle cx="130" cy="20" r="4" fill="#B18B55" />
            <circle cx="36" cy="190" r="4" fill="#D8D0BE" />
            <circle cx="224" cy="190" r="4" fill="#D8D0BE" />
            <text x="139" y="104" fill="#EAE5D9" fontSize="14" fontFamily="serif">
              c
            </text>
            <text x="76" y="181" fill="#EAE5D9" fontSize="14" fontFamily="serif">
              a
            </text>
            <text x="178" y="181" fill="#EAE5D9" fontSize="14" fontFamily="serif">
              b
            </text>
          </svg>
        </motion.div>
      </div>

      <motion.div
        className="absolute right-[4%] top-[13%] flex h-[74px] w-[74px] items-center justify-center rounded-full border border-[#514631] bg-[#252720] shadow-[0_12px_35px_rgba(0,0,0,0.25)]"
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-serif text-[25px] italic text-[#C6A878]">π</span>
      </motion.div>

      <motion.div
        className="absolute bottom-[13%] left-[4%] flex h-[66px] w-[66px] items-center justify-center rounded-full border border-[#44453B] bg-[#252720] shadow-[0_12px_35px_rgba(0,0,0,0.25)]"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-serif text-[25px] italic text-[#EAE5D9]">∑</span>
      </motion.div>

      <div className="absolute bottom-[4%] right-[13%] font-serif text-[15px] italic tracking-wide text-[#817B6B]">
        Geometry / 01
      </div>
    </div>
  );
}




function StartupIntro() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#171916]"
    >
      {/* Logo reveal */}
      <motion.div
        className="flex h-[250px] w-[250px] items-center justify-center sm:h-[310px] sm:w-[310px] lg:h-[350px] lg:w-[350px]"
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: 1.1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <LogoMark large animated />
      </motion.div>

      {/* THEOREMLY wordmark */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
  delay: 6.1,
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1],
}}
        className="relative z-10 -mt-2 flex w-full flex-col items-center justify-center text-center"
      >
        <h1 className="font-serif text-[32px] font-semibold tracking-[-0.04em] text-[#EAE5D9] sm:text-[38px]">
          THEOREMLY<span className="text-[#B18B55]">.</span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 7.5,
            duration: 0.8,
          }}
          className="mt-2 text-[9px] font-medium uppercase tracking-[0.3em] text-[#A49A87]"
        >
          Discover. Understand. Connect.
        </motion.p>

        {/* Golden finishing line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{
            delay: 8.1,
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mt-6 h-px w-24 origin-center bg-[#B18B55]"
        />
      </motion.div>
    </motion.div>
  );
}





function DeveloperSection() {
  const skills = [
    "Web & Application Development",
    "Machine Learning",
    "Data Analytics",
    "React.js",
    "Node.js",
    "Python",
  ];

  return (
    <section
      id="developer"
      className="scroll-mt-20 border-y border-[#34372F] bg-[#1C1F1A] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20"
        >

          {/* PROFILE CARD */}
          <motion.div
            variants={fadeUp}
            className="relative mx-auto w-full max-w-[390px]"
          >
            <div className="absolute -left-3 -top-3 h-full w-full border border-[#806A47]" />

            <div className="relative overflow-hidden border border-[#49483D] bg-[#252720] p-7 sm:p-9">

              {/* Profile image */}
              <div className="relative mx-auto mb-8 h-[210px] w-[210px] sm:h-[235px] sm:w-[235px]">

                <div className="absolute -inset-2 rounded-full border border-[#B18B55]/50" />

                <div className="h-full w-full overflow-hidden rounded-full border-[3px] border-[#B18B55] bg-[#1C1F1A] shadow-[0_0_35px_rgba(177,139,85,0.12)]">
                  <img
  src="/developer-profile.jpg"
  alt="Developer Profile"
  className="h-full w-full rounded-full object-cover object-center"
/>
                </div>

              </div>

              <div className="text-center">
                <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#B18B55]">
                  The mind behind Theoremly
                </p>

                <h3 className="mt-3 font-serif text-[32px] tracking-[-0.03em] text-[#EAE5D9]">
                  Shabbir<span className="text-[#B18B55]">.</span>
                </h3>

                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#A99A7D]">
                  Developer & Technology Enthusiast
                </p>

                <div className="mx-auto mt-6 h-px w-16 bg-[#B18B55]/70" />

                <p className="mt-5 font-serif text-[15px] italic text-[#C6A878]">
                  Building with purpose.
                </p>
              </div>

            </div>
          </motion.div>

          {/* DEVELOPER INFORMATION */}
          <div>

            <motion.div variants={fadeUp}>
              <SectionEyebrow>Meet the developer</SectionEyebrow>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="max-w-[650px] font-serif text-[43px] leading-[1.12] tracking-[-0.045em] text-[#EAE5D9] sm:text-[58px]"
            >
              Turning ideas into
              <br />
              <span className="italic text-[#C6A878]">
                meaningful technology.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-[570px] text-[14px] leading-[2] text-[#AAA597]"
            >
              I'm a developer passionate about building digital experiences,
              exploring Artificial Intelligence, and transforming ideas into
              useful applications. I enjoy learning new technologies and
              creating solutions that make a difference.
            </motion.p>

            {/* SKILLS */}
            <motion.div variants={fadeUp} className="mt-10">

              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6A878]">
                Expertise & Technologies
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    whileHover={{ x: 5, borderColor: "#B18B55" }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-3 border border-[#414238] bg-[#252720] px-4 py-4 transition-colors"
                  >
                    <span className="font-serif text-[12px] text-[#B18B55]">
                      0{index + 1}
                    </span>

                    <span className="text-[11px] font-medium tracking-wide text-[#D1CABB]">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>

            </motion.div>

            {/* FOOTER */}
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#414238] pt-7"
            >
              <a
                href="#about"
                className="group inline-flex items-center gap-4 bg-[#B18B55] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#171916] transition-colors hover:bg-[#D0B17D]"
              >
                Explore Theoremly
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <span className="text-[10px] uppercase tracking-[0.14em] text-[#918B7D]">
                Development · AI · Data
              </span>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}



function SectionEyebrow({ children, light = false }) {
  return (
    <div
      className={`mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] ${
        light ? "text-[#C9AD7D]" : "text-[#B18B55]"
      }`}
    >
      <span className="h-px w-7 bg-current" />
      {children}
    </div>
  );
}

function ResultPage({ item }) {
  const page = item.pageNumber ?? "N/A";
  const chapter = item.chapterNumber ?? "—";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="overflow-hidden border border-[#414238] bg-[#20221D]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#414238] px-5 py-4 sm:px-7">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C6BDAA]">
          <CheckCircle2 size={15} className="text-[#B18B55]" />
          Exact theorem match
        </div>
        <span className="border border-[#806A47] px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[#C6A878]">
          Original reference
        </span>
      </div>

      <div className="p-6 sm:p-9">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-sans text-[15px] font-extrabold not-italic tracking-normal text-[#C6A878]">
  {item.theoremLabel || `Theorem ${chapter}`}
</span>
          {item.entryType && (
            <>
              <span className="h-1 w-1 rounded-full bg-[#777466]" />
              <span className="text-[10px] uppercase tracking-[0.15em] text-[#969080]">
                {item.entryType}
              </span>
            </>
          )}
        </div>

        <h3 className="max-w-3xl font-serif text-[27px] font-normal leading-[1.5] tracking-normal text-[#F0ECE2] sm:text-[34px]">
  {item.statement}
</h3>

        {Array.isArray(item.alternativeStatements) &&
          item.alternativeStatements.length > 0 && (
            <div className="mt-7 border-t border-[#414238] pt-5">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A79C87]">
                Also written as
              </p>
              <div className="space-y-2">
                {item.alternativeStatements.map((statement, index) => (
                  <p
                    key={`${statement}-${index}`}
                    className="text-[13px] leading-6 text-[#B8B2A5]"
                  >
                    {statement}
                  </p>
                ))}
              </div>
            </div>
          )}
      </div>

      <div className="grid grid-cols-2 border-t border-[#414238] sm:grid-cols-3">
        <div className="border-r border-[#414238] px-5 py-4 sm:px-7">
          <p className="mb-1 text-[9px] uppercase tracking-[0.16em] text-[#938D7F]">
            Chapter
          </p>
          <p className="font-sans text-[17px] font-extrabold not-italic tracking-normal text-[#EAE5D9]">{chapter}</p>
          <p className="mt-1 text-[11px] text-[#A49E91]">
            {item.chapterName || "Mathematics"}
          </p>
        </div>
        <div className="px-5 py-4 sm:px-7">
          <p className="mb-1 text-[9px] uppercase tracking-[0.16em] text-[#938D7F]">
            Printed page
          </p>
          <p className="font-sans text-[22px] font-extrabold not-italic tracking-normal text-[#F0ECE2]">{page}</p>
          <p className="mt-1 text-[11px] text-[#A49E91]">Textbook reference</p>
        </div>
        <div className="hidden border-l border-[#414238] px-7 py-4 sm:block">
          <p className="mb-1 text-[9px] uppercase tracking-[0.16em] text-[#938D7F]">
            Match type
          </p>
          <p className="font-serif text-[17px] text-[#EAE5D9]">Exact</p>
          <p className="mt-1 text-[11px] text-[#A49E91]">Statement found</p>
        </div>
      </div>
    </motion.article>
  );
}

function SuggestionCard({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
      className="group border-b border-[#414238] py-5 first:border-t"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-[10px] uppercase tracking-[0.14em] text-[#C6A878]">
            {item.theoremLabel || `Chapter ${item.chapterNumber ?? "—"}`}
          </p>
          <h4 className="font-serif text-[21px] font-normal leading-relaxed text-[#EEE9DE] transition-colors group-hover:text-[#C6A878]">
            {item.statement}
          </h4>
          <p className="mt-2 text-[12px] leading-6 text-[#B8B2A5]">
            {item.chapterName || "Mathematics"} · Printed page{" "}
            {item.pageNumber ?? "N/A"}
          </p>
        </div>
        {item.matchPercentage !== undefined && (
          <div className="shrink-0 text-left sm:text-right">
            <p className="font-serif text-[20px] text-[#C6A878]">
              {item.matchPercentage}%
            </p>
            <p className="text-[9px] uppercase tracking-[0.14em] text-[#938D7F]">
              Similarity
            </p>
          </div>
        )}
      </div>
    </motion.article>
  );
}



function ShareButton({ footer = false }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const websiteUrl = "https://theoremly-ai.vercel.app";
  const shareText =
    "Discover THEOREMLY — Find mathematics theorems and their textbook references.";

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(websiteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement("textarea");
      input.value = websiteUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const platforms = [
    {
      name: "WhatsApp",
      color: "#25D366",
      url: `https://wa.me/?text=${encodeURIComponent(
        shareText + " " + websiteUrl
      )}`,
    },
    {
      name: "Instagram",
      color: "#E4405F",
      instagram: true,
    },
    {
      name: "Facebook",
      color: "#1877F2",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        websiteUrl
      )}`,
    },
    {
      name: "Threads",
      color: "#FFFFFF",
      url: `https://www.threads.net/intent/post?text=${encodeURIComponent(
        shareText + " " + websiteUrl
      )}`,
    },
    {
      name: "X",
      color: "#FFFFFF",
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        shareText
      )}&url=${encodeURIComponent(websiteUrl)}`,
    },
  ];

  const PlatformIcon = ({ name }) => {
    const common = {
      width: 23,
      height: 23,
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
    };

    if (name === "WhatsApp") {
      return (
        <svg {...common} fill="currentColor">
          <path d="M12.04 2C6.55 2 2.08 6.47 2.08 11.96c0 1.75.46 3.46 1.34 4.97L2 22l5.2-1.36a9.94 9.94 0 0 0 4.84 1.26h.01c5.49 0 9.96-4.47 9.96-9.96A9.9 9.9 0 0 0 19.1 4.9 9.9 9.9 0 0 0 12.04 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.09.81.82-3.01-.2-.31a8.2 8.2 0 1 1 6.95 3.83Zm4.5-6.14c-.25-.12-1.48-.73-1.71-.81-.23-.08-.4-.12-.57.12-.17.25-.65.81-.8.98-.15.17-.3.19-.56.06-.25-.12-1.07-.39-2.04-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.38.1-.5.11-.11.25-.29.38-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.23.9 2.42 1.02 2.59.13.17 1.77 2.7 4.28 3.79.6.26 1.07.42 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.1-.23-.16-.48-.28Z" />
        </svg>
      );
    }

    if (name === "Instagram") {
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    }

    if (name === "Facebook") {
      return (
        <svg {...common} fill="currentColor">
          <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.6-1.56h1.7V3.14A22.8 22.8 0 0 0 14.32 3c-2.46 0-4.14 1.5-4.14 4.26V9.6H7.4v3.2h2.78V21h3.32Z" />
        </svg>
      );
    }

    if (name === "Threads") {
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M17.8 8.2c-.9-2.5-2.8-3.9-5.6-3.9-4.1 0-6.7 3-6.7 7.7 0 4.5 2.5 7.7 6.6 7.7 3.1 0 5.3-1.8 5.3-4.5 0-2.3-1.5-3.7-4-3.7-2.1 0-3.5 1-3.5 2.6 0 1.3 1 2.2 2.4 2.2 2.5 0 4.1-2.2 4.1-5.1 0-3.5-2-5.9-5.3-5.9" />
          <path d="M13.4 11.6c3.1.1 5.5 1.1 6.3 3" />
        </svg>
      );
    }

    return (
      <svg {...common} fill="currentColor">
        <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.36L5.6 22H2.46l7.25-8.3L1.8 2h6.4l4.43 6.73L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.42L17.8 20Z" />
      </svg>
    );
  };

  const handlePlatform = async (platform) => {
    if (platform.instagram) {
      await copyLink();
      window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
      return;
    }

    window.open(platform.url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Share THEOREMLY"
        className="inline-flex items-center gap-2 border border-[#62543D] px-3 py-2 text-[9px] font-medium uppercase tracking-[0.12em] text-[#D8C6A7] transition-all hover:border-[#B18B55] hover:text-[#EAE5D9]"
      >
        <Share2 size={14} />
        Share
      </button>

      {open &&
        createPortal(
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                onClick={(event) => event.stopPropagation()}
                className="w-full max-w-[370px] border border-[#514936] bg-[#20221D] p-5 shadow-[0_25px_90px_rgba(0,0,0,0.65)] sm:p-6"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#B18B55]">
                      Spread the knowledge
                    </p>
                    <h3 className="mt-2 font-serif text-[25px] text-[#EAE5D9]">
                      Share THEOREMLY
                    </h3>
                    <p className="mt-1 text-[11px] text-[#918B7D]">
                      Share this mathematics reference with others.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close share popup"
                    className="flex h-8 w-8 items-center justify-center border border-[#49483D] text-[#BDB6A8] transition-colors hover:border-[#B18B55] hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="space-y-1">
                  {platforms.map((platform) => (
                    <button
                      key={platform.name}
                      type="button"
                      onClick={() => handlePlatform(platform)}
                      className="flex w-full items-center gap-4 border border-transparent px-3 py-3.5 text-left transition-all hover:border-[#49483D] hover:bg-[#292C25]"
                    >
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-full"
                        style={{
                          color: platform.color,
                          backgroundColor: "#30332B",
                        }}
                      >
                        <PlatformIcon name={platform.name} />
                      </span>
                      <span className="text-[13px] font-medium text-[#EAE5D9]">
                        {platform.name === "X" ? "X (Twitter)" : platform.name}
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="ml-auto text-[#77776B]"
                      />
                    </button>
                  ))}
                </div>

                <div className="mt-5 border-t border-[#3A3D34] pt-4">
                  <button
                    type="button"
                    onClick={copyLink}
                    className="flex w-full items-center justify-center gap-2 border border-[#62543D] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#D8C6A7] transition-all hover:border-[#B18B55] hover:bg-[#B18B55] hover:text-[#171916]"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? "Link copied!" : "Copy website link"}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}



export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [matchType, setMatchType] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

useEffect(() => {
  const timer = window.setTimeout(() => {
    setShowIntro(false);
  }, 8500);

  return () => window.clearTimeout(timer);
}, []);

  const handleSearch = async (event) => {
    event.preventDefault();

    const cleanQuery = query.trim();
    if (!cleanQuery || loading) return;

    setLoading(true);
    setError("");
    setResults([]);
    setMatchType(null);
    setSearched(true);

    try {
      const response = await fetch(
        `https://theoremly-backend.vercel.app/api/theorems/search?q=${encodeURIComponent(cleanQuery)}`
      );

      const responseText = await response.text();

      if (!responseText.trim()) {
        throw new Error("The server returned an empty response. Please try again.");
      }

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error("The server response was invalid. Please try again.");
      }

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Something went wrong. Please try again."
        );
      }

      if (!data || !Array.isArray(data.results)) {
        throw new Error("Unexpected search response. Please try again.");
      }

      setResults(data.results);
      setMatchType(
        data.matchType || (data.results.length ? "suggestions" : null)
      );
      // Automatically scroll to results when found
if (data.results.length > 0) {
  window.setTimeout(() => {
    document.getElementById("search-results")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 250);
}
    } catch (err) {
      setError(err.message || "Unable to search right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleExample = (example) => {
    setQuery(example);
    setError("");
    setResults([]);
    setMatchType(null);
    setSearched(false);
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setMatchType(null);
    setError("");
    setSearched(false);
  };

  // Close the mobile menu, then scroll after its exit animation starts.
  const navigateToSection = (event, sectionId) => {
    event.preventDefault();
    setMobileMenuOpen(false);

    window.setTimeout(() => {
      const section = document.getElementById(sectionId);
      if (!section) return;

      const top = section.getBoundingClientRect().top + window.scrollY - 12;
      window.scrollTo({ top, behavior: "smooth" });
      window.history.replaceState(null, "", `#${sectionId}`);
    }, 180);
  };

  const hasExactMatch = matchType === "exact" && results.length > 0;
  const exactResult = hasExactMatch ? results[0] : null;
  const suggestions = hasExactMatch ? results.slice(1) : results;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#171916] font-sans text-[#EAE5D9] selection:bg-[#B18B55] selection:text-[#171916]">
      <AnimatePresence>
  {showIntro && <StartupIntro />}
</AnimatePresence>  
      {/* NAVIGATION */}
      <header className="relative z-30 border-b border-[#34372F] bg-[#171916]">
        <div className="mx-auto flex h-[82px] w-full max-w-[1380px] items-center justify-between gap-3 px-4 sm:h-[90px] sm:px-8 lg:px-12">
          <a href="#home" className="flex min-w-0 shrink-0 items-center gap-3">
            <LogoMark />
            <div>
              <p className="font-serif text-[19px] font-semibold leading-none tracking-[-0.04em] text-[#EAE5D9]">
                THEOREMLY<span className="text-[#B18B55]">.</span>
              </p>
              <p className="mt-1.5 text-[7px] font-medium uppercase tracking-[0.2em] text-[#918B7D] sm:text-[8px] sm:tracking-[0.23em]">
                Theorem discovery
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {[
              ["Search", "#search"],
              ["Chapters", "#chapters"],
              ["Developer", "#developer"],
              ["About", "#about"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={(event) => navigateToSection(event, href.slice(1))}
                className="text-[11px] font-medium tracking-wide text-[#B1AC9F] transition-colors hover:text-[#C6A878]"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#search"
            className="hidden items-center gap-2 border border-[#62543D] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#D8C6A7] transition-all hover:border-[#B18B55] hover:bg-[#B18B55] hover:text-[#171916] md:flex"
          >
            Find a theorem <ArrowUpRight size={13} />
          </a>

          <div className="hidden md:block">
            <ShareButton />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((value) => !value)}
            className="flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center border border-[#62543D] text-[#EAE5D9] transition-colors hover:border-[#B18B55] hover:text-[#C6A878] md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              id="mobile-navigation"
              className="overflow-hidden border-t border-[#34372F] bg-[#1D201B] shadow-[0_18px_35px_rgba(0,0,0,0.28)] md:hidden"
            >
              <div className="mx-auto flex w-full max-w-[1380px] flex-col px-5 py-3 sm:px-8">
                {[
  ["Search", "#search"],
  ["Chapters", "#chapters"],
  ["Developer", "#developer"],
  ["About", "#about"],
].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    onClick={(event) => navigateToSection(event, href.slice(1))}
                    className="flex min-h-[52px] touch-manipulation items-center justify-between border-b border-[#34372F] py-3 text-[13px] text-[#D0CABB] transition-colors last:border-b-0 hover:text-[#C6A878]"
                  >
                    {label}
                  </a>
                ))}

                <div className="border-t border-[#34372F] py-4">
                    <ShareButton />
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* HERO */}
        <section
  id="home"
  className="relative overflow-hidden"
  style={{
    backgroundImage:
      "linear-gradient(rgba(23,25,22,0.68), rgba(23,25,22,0.82)), url('/theoremly-hero-bg.jpeg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
          <div className="mx-auto grid max-w-[1380px] items-center gap-5 px-5 pb-16 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-[1.03fr_0.97fr] lg:px-12 lg:pb-24 lg:pt-24">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="relative z-10"
            >
              <motion.div variants={fadeUp}>
                <SectionEyebrow>Mathematics, made discoverable</SectionEyebrow>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="max-w-[700px] font-serif text-[54px] font-medium leading-[1.02] tracking-[-0.055em] text-[#EAE5D9] sm:text-[68px] lg:text-[82px]"
              >
                Find the
                <br />
                <span className="font-normal italic text-[#C6A878]">
                  theorem.
                </span>
                <br />
                Find your way.
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-7 max-w-[460px] text-[14px] leading-[1.9] text-[#AAA597] sm:text-[15px]"
              >
                A thoughtful way to discover mathematics theorems from your
                textbook. Search a statement and find its original reference,
                chapter, and printed page.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#search"
                  className="group inline-flex items-center gap-7 bg-[#B18B55] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#171916] transition-colors hover:bg-[#D0B17D]"
                >
                  Explore theorems
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href="#chapters"
                  className="inline-flex items-center gap-2 border border-[#4A4A3E] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#D1CABB] transition-colors hover:border-[#B18B55] hover:text-[#C6A878]"
                >
                  Browse chapters
                </a>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#393B32] pt-6"
              >
                <div>
                  <p className="font-serif text-[27px] leading-none text-[#EAE5D9]">
                    38
                  </p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.16em] text-[#918B7D]">
                    Indexed entries
                  </p>
                </div>
                <div className="h-9 w-px bg-[#414238]" />
                <div>
                  <p className="font-serif text-[27px] leading-none text-[#EAE5D9]">
                    06
                  </p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.16em] text-[#918B7D]">
                    Chapters
                  </p>
                </div>
                <div className="h-9 w-px bg-[#414238]" />
                <div>
                  <p className="font-serif text-[27px] leading-none text-[#EAE5D9]">
                    01
                  </p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.16em] text-[#918B7D]">
                    Place to begin
                  </p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative mt-5 lg:mt-0"
            >
              <MathArtwork />
            </motion.div>
          </div>

          <div className="border-y border-[#34372F] bg-[#1C1F1A]">
            <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#A99A7D]">
                A focused mathematics reference
              </p>
              <p className="font-serif text-[13px] italic text-[#B8B09F]">
                Class X · Mathematics
              </p>
            </div>
          </div>
        </section>

        {/* SEARCH */}
        <section id="search" className="scroll-mt-20 bg-[#1D201B] py-16 sm:scroll-mt-8 sm:py-24">
          <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="mx-auto max-w-[680px] text-center"
            >
              <SectionEyebrow>Start with a statement</SectionEyebrow>
              <h2 className="font-serif text-[39px] leading-[1.12] tracking-[-0.04em] text-[#EAE5D9] sm:text-[52px]">
                What theorem are
                <br />
                <span className="italic text-[#C6A878]">you looking for?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-[490px] text-[13px] leading-7 text-[#AAA597]">
                Type or paste a theorem statement below. Search using the
                original wording or a similar sentence.
              </p>
            </motion.div>

            <motion.form
              onSubmit={handleSearch}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mx-auto mt-8 w-full max-w-[790px] sm:mt-11"
            >
              <div className="flex flex-col gap-2 rounded-[3px] border border-[#49483D] bg-[#252720] p-2.5 shadow-[0_16px_50px_rgba(0,0,0,0.2)] transition-colors focus-within:border-[#B18B55] sm:flex-row sm:items-center sm:gap-2 sm:p-2">
                <div className="flex min-h-[58px] min-w-0 flex-1 items-center gap-3 rounded-[2px] border border-[#414238] bg-[#1D201B] px-3 sm:min-h-[54px] sm:border-0 sm:bg-transparent sm:px-4">
                  <Search size={19} className="shrink-0 text-[#B18B55]" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Enter a theorem statement..."
                    className="h-12 min-w-0 flex-1 bg-transparent text-[14px] text-[#EAE5D9] outline-none placeholder:text-[12px] placeholder:text-[#77776B] sm:text-[14px] sm:placeholder:text-[13px]"
                    aria-label="Theorem statement"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="flex h-8 w-8 shrink-0 items-center justify-center text-[#A49E91] transition-colors hover:text-[#EAE5D9]"
                      aria-label="Clear search"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="flex h-[52px] w-full shrink-0 touch-manipulation items-center justify-center gap-3 rounded-[2px] bg-[#B18B55] px-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171916] transition-all hover:bg-[#D0B17D] active:bg-[#D0B17D] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-[190px] sm:px-6"
                >
                  {loading ? (
                    <>
                      <LoaderCircle size={15} className="animate-spin" />
                      Searching
                    </>
                  ) : (
                    <>
                      Search theorem <ArrowUpRight size={15} />
                    </>
                  )}
                </button>
              </div>
            </motion.form>

            <div className="mx-auto mt-5 flex max-w-[790px] flex-wrap items-center gap-2 sm:gap-2.5">
              <span className="mr-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#A49A87]">
                Try:
              </span>
              {examples.map((example) => (
                <button
                  type="button"
                  key={example}
                  onClick={() => handleExample(example)}
                  className="border border-[#49483D] px-3 py-2 text-[10px] text-[#B7B0A1] transition-all hover:border-[#B18B55] hover:text-[#C6A878]"
                >
                  {example}
                </button>
              ))}
            </div>

            {/* SEARCH RESULTS */}
            <div
  id="search-results"
  className="mx-auto mt-12 max-w-[790px] scroll-mt-8"
>
              <AnimatePresence mode="wait">
                {loading && (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="border-y border-[#414238] py-10 text-center"
                  >
                    <LoaderCircle
                      size={24}
                      className="mx-auto animate-spin text-[#C6A878]"
                    />
                    <p className="mt-4 font-serif text-[18px] text-[#EAE5D9]">
                      Looking through the collection...
                    </p>
                    <p className="mt-2 text-[11px] text-[#A49E91]">
                      Finding the closest theorem reference
                    </p>
                  </motion.div>
                )}

                {!loading && error && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start gap-3 border border-[#744B40] bg-[#30211D] p-5"
                  >
                    <AlertCircle
                      size={19}
                      className="mt-0.5 shrink-0 text-[#D18B73]"
                    />
                    <div>
                      <p className="font-serif text-[17px] text-[#E7C6B8]">
                        Search could not be completed
                      </p>
                      <p className="mt-1 text-[12px] leading-6 text-[#C19C8D]">
                        {error}
                      </p>
                    </div>
                  </motion.div>
                )}

                {!loading && !error && searched && results.length === 0 && (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="border-y border-[#414238] py-12 text-center"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#49483D] text-[#C6A878]">
                      <Search size={19} />
                    </div>
                    <h3 className="mt-5 font-serif text-[24px] text-[#EAE5D9]">
                      No matching theorem found
                    </h3>
                    <p className="mx-auto mt-2 max-w-[390px] text-[12px] leading-6 text-[#A49E91]">
                      Try changing the wording or using a shorter part of the
                      theorem statement.
                    </p>
                  </motion.div>
                )}

                {!loading && !error && hasExactMatch && exactResult && (
                  <motion.div
                    key="exact"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <SectionEyebrow>Reference located</SectionEyebrow>
                        <h3 className="font-serif text-[25px] tracking-[-0.025em] text-[#EAE5D9]">
                          Your exact match
                        </h3>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.12em] text-[#A49A87]">
                        1 confirmed result
                      </span>
                    </div>

                    <ResultPage item={exactResult} />

                    {suggestions.length > 0 && (
                      <div className="mt-12">
                        <div className="mb-2">
                          <SectionEyebrow>Additional references</SectionEyebrow>
                          <h3 className="font-serif text-[25px] tracking-[-0.025em] text-[#EAE5D9]">
                            Other possible matches
                          </h3>
                          <p className="mt-2 text-[12px] leading-6 text-[#A49E91]">
                            These are suggestions, separate from your exact
                            match.
                          </p>
                        </div>
                        {suggestions.map((item, index) => (
                          <SuggestionCard
                            key={`${item.theoremLabel || item.statement}-${index}`}
                            item={item}
                            index={index}
                          />
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {!loading &&
                  !error &&
                  searched &&
                  results.length > 0 &&
                  !hasExactMatch && (
                    <motion.div
                      key="suggestions"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="mb-5">
                        <SectionEyebrow>Search results</SectionEyebrow>
                        <h3 className="font-serif text-[25px] tracking-[-0.025em] text-[#EAE5D9]">
                          Possible matches
                        </h3>
                        <p className="mt-2 text-[12px] leading-6 text-[#A49E91]">
                          We couldn't confirm an exact wording match. Review
                          these suggestions.
                        </p>
                      </div>

                      {suggestions.map((item, index) => (
                        <SuggestionCard
                          key={`${item.theoremLabel || item.statement}-${index}`}
                          item={item}
                          index={index}
                        />
                      ))}
                    </motion.div>
                  )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* CHAPTERS */}
        <section id="chapters" className="scroll-mt-20 bg-[#171916] py-16 sm:scroll-mt-8 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <SectionEyebrow>Explore the collection</SectionEyebrow>
                <h2 className="max-w-[430px] font-serif text-[43px] leading-[1.1] tracking-[-0.045em] text-[#EAE5D9] sm:text-[55px]">
                  Knowledge,
                  <br />
                  <span className="italic text-[#C6A878]">chapter by</span>
                  <br />
                  chapter.
                </h2>
                <p className="mt-6 max-w-[350px] text-[13px] leading-7 text-[#AAA597]">
                  Browse the mathematics collection through its chapter
                  structure. Each entry connects to its original textbook
                  reference.
                </p>
                <div className="mt-9 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#C6A878]">
                  <BookOpen size={17} />
                  Chapters 23 — 28
                </div>
              </motion.div>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="border-t border-[#414238]"
              >
                {chapters.map((chapter) => (
                  <motion.div
                    variants={fadeUp}
                    key={chapter.number}
                    className="group grid grid-cols-[48px_1fr_auto] items-center gap-4 border-b border-[#414238] py-5 transition-colors hover:bg-[#20221D] sm:grid-cols-[64px_1fr_80px_24px] sm:gap-5 sm:py-6"
                  >
                    <span className="font-serif text-[17px] text-[#C6A878]">
                      {chapter.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-[18px] text-[#E1DCCF] transition-colors group-hover:text-[#C6A878] sm:text-[21px]">
                        {chapter.title}
                      </h3>
                      <p className="mt-1 text-[10px] text-[#999386]">
                        {chapter.count} indexed entries
                      </p>
                    </div>
                    <span className="hidden text-center font-serif text-[18px] italic text-[#A99A7D] sm:block">
                      {chapter.symbol}
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-[#938B79] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#C6A878]"
                    />
                  </motion.div>
                ))}
                <p className="mt-4 text-[10px] leading-5 text-[#898477]">
                  Chapter overview based on the currently indexed collection.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="bg-[#22241E] py-20 text-[#EAE5D9] sm:py-24">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <SectionEyebrow light>Designed around learning</SectionEyebrow>
                <h2 className="max-w-[450px] font-serif text-[42px] leading-[1.12] tracking-[-0.04em] sm:text-[53px]">
                  Less time
                  <br />
                  <span className="italic text-[#C6A878]">searching.</span>
                  <br />
                  More time
                  <br />
                  understanding.
                </h2>
                <p className="mt-6 max-w-[370px] text-[13px] leading-7 text-[#B8B2A5]">
                  A focused reference experience that keeps the important
                  information clear and easy to find.
                </p>
              </motion.div>

              <div className="border-t border-white/15">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={feature.number}
                      initial={{ opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.55, delay: index * 0.1 }}
                      className="grid grid-cols-[42px_1fr] gap-5 border-b border-white/15 py-7 sm:grid-cols-[55px_1fr] sm:gap-7 sm:py-9"
                    >
                      <span className="pt-1 font-serif text-[14px] italic text-[#C6A878]">
                        {feature.number}
                      </span>
                      <div>
                        <div className="mb-4 flex items-center gap-3">
                          <Icon size={18} className="text-[#C6A878]" />
                          <h3 className="font-serif text-[23px] text-[#F0EADB]">
                            {feature.title}
                          </h3>
                        </div>
                        <p className="max-w-[500px] text-[12px] leading-7 text-[#B8B2A5]">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* DEVELOPER */}
    <DeveloperSection />

        {/* ABOUT */}
        <section id="about" className="scroll-mt-20 bg-[#171916] py-16 sm:scroll-mt-8 sm:py-28">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="relative overflow-hidden border border-[#454337] bg-[#22241E] px-7 py-12 sm:px-12 sm:py-16 lg:px-20">
              <div className="pointer-events-none absolute -right-10 -top-24 h-[330px] w-[330px] rounded-full border border-[#514936]" />
              <div className="pointer-events-none absolute -right-2 -top-16 h-[250px] w-[250px] rounded-full border border-[#514936]" />
              <div className="pointer-events-none absolute right-[70px] -top-8 h-[170px] w-[170px] rounded-full border border-[#514936]" />

              <div className="relative z-10 max-w-[660px]">
                <SectionEyebrow>A clearer path to mathematics</SectionEyebrow>
                <h2 className="font-serif text-[39px] leading-[1.12] tracking-[-0.04em] text-[#EAE5D9] sm:text-[54px]">
                  Every theorem has
                  <br />
                  <span className="italic text-[#C6A878]">a place.</span>
                </h2>
                <p className="mt-5 max-w-[460px] text-[13px] leading-7 text-[#AAA597]">
                  Find the statement, identify its chapter, and return to the
                  printed page. Keep your mathematics references organized.
                </p>
                <a
                  href="#search"
                  className="group mt-8 inline-flex items-center gap-5 bg-[#B18B55] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#171916] transition-colors hover:bg-[#D0B17D]"
                >
                  Search a theorem
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#34372F] bg-[#171916]">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-7 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <a href="#home" className="flex items-center gap-3">
            <LogoMark small />
            <div>
              <p className="font-serif text-[17px] font-semibold tracking-[-0.04em] text-[#EAE5D9]">
                THEOREMLY<span className="text-[#B18B55]">.</span>
              </p>
              <p className="text-[8px] uppercase tracking-[0.2em] text-[#918B7D]">
                Theorem discovery
              </p>
            </div>
          </a>

          <p className="text-[10px] leading-6 text-[#918B7D]">
            A focused mathematics reference experience.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#AAA597] transition-colors hover:text-[#C6A878]"
          >
            Back to top <ArrowUpRight size={13} />
          </a>

          <ShareButton footer />
        </div>
        <div className="border-t border-[#2D3029] py-4 text-center text-[9px] tracking-wide text-[#77776B]">
          THEOREMLY · Mathematics reference project
        </div>
      </footer>
    </div>
  );
}