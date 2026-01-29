import { motion } from "framer-motion";
import { ShieldCheck, Zap, Lock } from "lucide-react";

import useAuth from "@/auth/store";
import { Navigate } from "react-router";

export default function UserHome() {
  const isLogin = useAuth((state) => state.authStatus);

  const features = [
    {
      icon: ShieldCheck,
      title: "Enterprise Security",
      desc: "JWT, OAuth2, refresh tokens & RBAC",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      desc: "Optimized APIs with low latency",
    },
    {
      icon: Lock,
      title: "Privacy First",
      desc: "Encrypted credentials & best practices",
    },
  ];

  if (isLogin) 
    return (


   <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-32">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold"
        >
          Secure. Fast.{" "}
          <span className="text-indigo-400">Modern Auth</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 max-w-2xl text-slate-400 text-lg"
        >
          Next-gen authentication using JWT, OAuth2 and role-based access control.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex gap-6"
        >
          <button className="bg-indigo-600 hover:bg-indigo-500 px-8 py-4 text-lg rounded-2xl transition">
            Dashboard
          </button>
          <button className="border border-indigo-500 text-indigo-400 px-8 py-4 text-lg rounded-2xl hover:bg-indigo-500/10 transition">
            Docs
          </button>
        </motion.div>
      </section>

      {/* Features */}
      <section className="mt-32 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {features.map((f, i) => {
          const Icon = f.icon;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-zinc-900/70 backdrop-blur-xl border border-zinc-800 rounded-2xl p-8 text-center shadow-xl"
            >
              <Icon className="mx-auto h-12 w-12 text-indigo-400" />
              <h3 className="mt-6 text-xl font-semibold">{f.title}</h3>
              <p className="mt-3 text-slate-400">{f.desc}</p>
            </motion.div>
          );
        })}
      </section>

      <footer className="mt-32 py-10 text-center text-slate-600 text-sm">
        © {new Date().getFullYear()} Auth App · React + Spring Boot
      </footer>
    </div>
    )

 
  
  else  
  return (
             <>
                <Navigate to="/login" />
            </>
  )
}
