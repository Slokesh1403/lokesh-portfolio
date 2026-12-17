
import AIOrb from "./AIOrb";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Linkedin,
  Mail,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Download,
  Code2,
  BrainCircuit,
  Cpu,
  Database,
  Sparkles,
  BriefcaseBusiness,
  GraduationCap,
  Bot,
} from "lucide-react";

const navigation = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Contact",
];

const projects = [
  {
    title: "Aura AI",
    category: "Generative AI / RAG",
    description:
      "A multi-industry AI assistant that uses document intelligence, Retrieval-Augmented Generation and data analytics to help users interact with their knowledge base.",
    tech: ["Python", "Streamlit", "Gemini", "LangChain", "Qdrant", "PostgreSQL"],
    icon: Bot,
    color: "from-purple-500/20 to-blue-500/10",
  },
  {
    title: "Machine Learning Prediction",
    category: "Machine Learning",
    description:
      "A machine learning project involving data preprocessing, model training and prediction using structured datasets.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    icon: Cpu,
    color: "from-blue-500/20 to-cyan-500/10",
  },
  {
    title: "Plant Disease Detection",
    category: "Deep Learning",
    description:
      "A computer vision project exploring image-based plant disease classification using deep learning techniques.",
    tech: ["Python", "TensorFlow", "PyTorch", "Computer Vision"],
    icon: Sparkles,
    color: "from-green-500/20 to-emerald-500/10",
  },
  {
    title: "Low-Power BLDC Drive System",
    category: "Electrical Engineering",
    description:
      "An academic project focused on an efficient Brushless DC motor drive system for electric drive applications.",
    tech: ["BLDC", "Electrical Drives", "Power Electronics"],
    icon: Cpu,
    color: "from-orange-500/20 to-yellow-500/10",
  },
];

const skillGroups = [
  {
    title: "Programming",
    icon: Code2,
    skills: ["Python", "SQL", "JavaScript"],
  },
  {
    title: "Generative AI",
    icon: BrainCircuit,
    skills: ["LLMs", "RAG", "LangChain", "Gemini API"],
  },
  {
    title: "Machine Learning",
    icon: Cpu,
    skills: ["Scikit-learn", "Pandas", "NumPy", "Random Forest"],
  },
  {
    title: "Tools & Database",
    icon: Database,
    skills: ["Qdrant", "PostgreSQL", "Streamlit", "Git", "GitHub"],
  },
];

function SectionTitle({ label, title, description }) {
  return (
    <div className="mb-12">
      <p className="mb-3 text-sm font-bold uppercase tracking-[.2em] text-violet-400">
        {label}
      </p>

      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const email = "slokesh4677@gmail.com";

  return (
    <div className="relative overflow-hidden">
      <div className="site-grid pointer-events-none absolute inset-x-0 top-0 h-[750px] opacity-70" />

      {/* BACKGROUND LIGHT EFFECTS */}
      <div className="pointer-events-none fixed left-[-150px] top-40 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="pointer-events-none fixed right-[-150px] top-[500px] h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* NAVIGATION */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#090b12]/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="#home" className="text-2xl font-bold tracking-tight">
            Lokesh<span className="text-violet-400">.</span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-slate-400 transition hover:text-white"
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-violet-400/40 px-5 py-2.5 text-sm text-violet-200 transition hover:bg-violet-500/10 lg:flex"
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="grid gap-4 border-t border-white/10 bg-[#090b12] px-6 py-6 lg:hidden">
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-slate-300"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-16 px-6 pb-20 pt-36 lg:grid-cols-2"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/5 px-4 py-2 text-xs text-green-300">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Open to full-time opportunities
          </div>

          <p className="mb-4 text-lg text-slate-400">Hello, I'm</p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
            Lokesh S<span className="gradient-text">.</span>
          </h1>

          <h2 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
            Python & <span className="gradient-text">Generative AI</span>
            <br />
            Developer
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400">
            I build intelligent applications using Python, Generative AI,
            Large Language Models and Machine Learning. Passionate about
            turning innovative ideas into practical software solutions.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-full bg-violet-600 px-7 py-3.5 font-semibold transition hover:bg-violet-500"
            >
              Explore Projects <ArrowRight size={17} />
            </a>

            <a
              href="/assets/Lokesh_S_Resume.pdf"
              download
              className="flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold transition hover:bg-white/5"
            >
              <Download size={17} /> Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 text-slate-400">
            <a
              href="https://github.com/Slokesh1403"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="font-bold transition hover:text-white"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/slokesh4677/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-white"
            >
              <Linkedin />
            </a>

            <a href={`mailto:${email}`} aria-label="Email">
              <Mail />
            </a>

            <span className="text-sm">Chennai, India</span>
          </div>
        </motion.div>

        {/* INTERACTIVE 3D AI ORB */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mx-auto w-full max-w-md"
        >
          <AIOrb />
        </motion.div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
      >
        <SectionTitle
          label="About Me"
          title="A little about myself"
          description="An engineering graduate exploring the world of software development and artificial intelligence."
        />

        <div className="glass rounded-3xl p-8 sm:p-10">
          <p className="max-w-4xl text-lg leading-9 text-slate-300">
            I'm a 2026 B.E. Electrical and Electronics Engineering graduate
            from S.A. Engineering College, Chennai. I am focused on
            transitioning into software and AI development, with interests
            in Python, Generative AI, LLM applications, RAG systems and
            Machine Learning.
          </p>

          <p className="mt-5 max-w-4xl leading-8 text-slate-400">
            I enjoy learning new technologies, building practical projects
            and solving problems through technology.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
      >
        <SectionTitle
          label="My Skills"
          title="Technologies I work with"
          description="My technical toolkit across programming, AI and software development."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map(({ title, icon: Icon, skills }) => (
            <motion.div
              key={title}
              whileHover={{ y: -8, rotateX: 3 }}
              transition={{ duration: 0.3 }}
              className="glass rounded-3xl p-7"
            >
              <Icon className="mb-5 text-violet-300" size={27} />

              <h3 className="mb-5 text-xl font-bold">{title}</h3>

              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
      >
        <SectionTitle
          label="Portfolio"
          title="Featured Projects"
          description="A selection of my work across Generative AI, Machine Learning and engineering."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map(
            ({ title, category, description, tech, icon: Icon, color }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`project-3d relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${color} p-7`}
              >
                <div className="mb-8 flex items-center justify-between">
                  <Icon size={30} className="text-violet-200" />
                  <span className="text-sm text-slate-500">
                    0{index + 1}
                  </span>
                </div>

                <p className="text-xs font-bold uppercase tracking-widest text-violet-300">
                  {category}
                </p>

                <h3 className="mt-3 text-2xl font-bold">{title}</h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href="https://github.com/Slokesh1403"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-violet-200 hover:text-white"
                >
                  GitHub Profile <ArrowUpRight size={16} />
                </a>
              </motion.article>
            )
          )}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
      >
        <SectionTitle
          label="Experience"
          title="Industry experience"
        />

        <div className="glass rounded-3xl p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <div>
              <p className="text-sm text-violet-300">5 Months Internship</p>

              <h3 className="mt-2 text-2xl font-bold">
                Hwashin Automotive India Pvt. Ltd.
              </h3>

              <p className="mt-2 text-slate-400">Maintenance Department</p>
            </div>

            <BriefcaseBusiness className="text-violet-300" size={30} />
          </div>

          <ul className="mt-8 grid gap-4 text-sm leading-7 text-slate-300 sm:grid-cols-2">
            <li>• Gained exposure to industrial maintenance activities.</li>
            <li>• Observed equipment maintenance and troubleshooting workflows.</li>
            <li>• Developed awareness of manufacturing operations and safety.</li>
            <li>• Strengthened teamwork and analytical problem-solving skills.</li>
          </ul>
        </div>
      </section>

      {/* EDUCATION */}
      <section
        id="education"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
      >
        <SectionTitle
          label="Education"
          title="Academic background"
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="glass rounded-3xl p-8">
            <GraduationCap className="mb-6 text-violet-300" size={30} />

            <p className="text-sm text-slate-500">2022 – 2026</p>

            <h3 className="mt-3 text-xl font-bold">
              B.E. Electrical & Electronics Engineering
            </h3>

            <p className="mt-3 text-slate-400">
              S.A. Engineering College, Chennai
            </p>

            <p className="mt-4 text-sm text-violet-300">CGPA: 7.6</p>
          </div>

          <div className="glass rounded-3xl p-8">
            <Code2 className="mb-6 text-cyan-300" size={30} />

            <p className="text-sm text-slate-500">Additional Coursework</p>

            <h3 className="mt-3 text-xl font-bold">
              Generative AI Course
            </h3>

            <p className="mt-3 text-slate-400">TechPanda</p>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Learning Python, Machine Learning and Generative AI concepts.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
      >
        <div className="glass rounded-3xl p-10 text-center sm:p-16">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-violet-300">
            Contact Me
          </p>

          <h2 className="text-3xl font-bold sm:text-5xl">
            Let's build something{" "}
            <span className="gradient-text">great.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-400">
            Looking for full-time opportunities in Python Development,
            Generative AI and Machine Learning. Let's connect.
          </p>

          <a
            href={`mailto:${email}`}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-violet-600 px-7 py-4 font-semibold transition hover:bg-violet-500"
          >
            <Mail size={18} />
            {email}
          </a>

          <div className="mt-8 flex justify-center gap-6 text-slate-400">
            <a
              href="https://github.com/Slokesh1403"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="font-bold hover:text-white"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/slokesh4677/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Lokesh S. Built with React.
      </footer>
    </div>
  );
}

export default App;
