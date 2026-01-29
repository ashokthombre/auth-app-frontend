import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-black/80 backdrop-blur from-black via-neutral-900 to-black p-8 text-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 max-w-4xl"
      >
        <h1 className="text-4xl font-semibold tracking-tight">About Us</h1>
        <p className="mt-3 text-neutral-400">
          Building secure, scalable and futuristic digital experiences.
        </p>
      </motion.div>

      {/* Hero Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="rounded-3xl bg-neutral-900/70 backdrop-blur border border-white/5 shadow-xl p-8 mb-12"
      >
        <h2 className="text-2xl font-semibold mb-4">Who We Are</h2>
        <p className="text-neutral-300 leading-relaxed">
          We are a modern software platform focused on performance, security and
          delightful user experience. Our systems are designed with clean
          architecture, strong authentication and scalable cloud-ready
          infrastructure.
        </p>
      </motion.div>

      {/* Values Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {values.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.04 }}
            className="rounded-2xl bg-neutral-900/70 backdrop-blur border border-white/5 p-6 shadow-lg"
          >
            <div className="text-3xl mb-3">{item.icon}</div>
            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-neutral-400">{item.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Tech Stack */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-neutral-900/70 backdrop-blur border border-white/5 shadow-xl p-8"
      >
        <h2 className="text-2xl font-semibold mb-6">Our Technology</h2>
        <div className="flex flex-wrap gap-3">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-full text-sm bg-white/5 border border-white/10 hover:bg-white/10 transition"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

const values = [
  {
    title: "Security First",
    description: "Robust authentication, authorization and data protection.",
    icon: "🔐",
  },
  {
    title: "Scalable Design",
    description: "Built to grow with cloud-native and microservice patterns.",
    icon: "⚡",
  },
  {
    title: "User Experience",
    description: "Clean UI, smooth motion and intuitive workflows.",
    icon: "🎨",
  },
];

const techStack = [
  "React",
  "TypeScript",
  "Vite",
  "Zustand",
  "Spring Boot",
  "JWT",
  "Tailwind CSS",
  "PostgreSQL",
  "Docker",
];
