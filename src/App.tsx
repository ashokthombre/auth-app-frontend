import { motion } from "framer-motion"
import {
  Clock,
  Fingerprint,
  Globe,
  Key,
  Lock,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

import { Button } from "./components/ui/button"
import { Card, CardContent } from "./components/ui/card"

type FeatureProps = {
  Icon: LucideIcon
  label: string
}

type InfoCardProps = {
  Icon: LucideIcon
  title: string
  desc: string
}

export default function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-black text-white min-h-screen"
    >
      {/* ================= HERO ================= */}
      <section className="relative flex flex-col items-center text-center px-6 pt-32 pb-24 overflow-hidden">

        {/* Glow blobs */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-32 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />
          <div className="absolute top-48 left-1/3 h-60 w-60 rounded-full bg-indigo-500/20 blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 rounded-full border border-zinc-800 bg-zinc-900/70 px-4 py-1 text-sm text-zinc-300 flex items-center gap-2"
        >
          ✨ Secure auth made simple
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-4xl md:text-6xl font-semibold max-w-4xl leading-tight"
        >
          Classic authentication for modern apps
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="mt-6 max-w-2xl text-zinc-400 text-lg"
        >
          Password, OTP, and social sign-in with token refresh baked in.
          Drop-in UI, clean APIs, and production-grade security.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex gap-4"
        >
          <Button className="bg-white text-black hover:bg-zinc-200 px-6">
            Get started free →
          </Button>
          <Button
            variant="outline"
            className="border-zinc-700 text-white hover:bg-zinc-800"
          >
            Login
          </Button>
        </motion.div>

        <p className="mt-4 text-sm text-zinc-500">
          No credit card required · 14-day trial
        </p>
      </section>

      {/* ================= FEATURE STRIP ================= */}
      <section className="px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="mx-auto max-w-6xl rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 flex flex-wrap justify-between gap-6 text-zinc-300"
        >
          <Feature Icon={ShieldCheck} label="ISO-ready" />
          <Feature Icon={Globe} label="OAuth & OIDC" />
          <Feature Icon={Clock} label="99.99% Uptime" />
          <Feature Icon={Lock} label="SSO & MFA" />
        </motion.div>
      </section>

      {/* ================= WHY SECTION ================= */}
      <section className="px-6 pt-28 pb-32 text-center">
        <h2 className="text-3xl font-semibold">
          Why choose Auth App?
        </h2>
        <p className="mt-3 text-zinc-400">
          Everything you need to plug authentication into your product.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
          <InfoCard
            Icon={Lock}
            title="Secure by default"
            desc="httpOnly cookies, short-lived JWTs, and sane defaults."
          />
          <InfoCard
            Icon={Fingerprint}
            title="MFA & OTP"
            desc="Email/SMS OTP, TOTP, and backup codes to keep accounts safe."
          />
          <InfoCard
            Icon={Key}
            title="Social sign-in"
            desc="Google, GitHub, Apple, and more with one config and many mores..."
          />
        </div>
      </section>
    </motion.div>
  )
}

/* ================= COMPONENTS ================= */

function Feature({ Icon, label }: FeatureProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 },
      }}
      className="flex items-center gap-2"
    >
      <Icon className="h-5 w-5 text-cyan-400" />
      <span>{label}</span>
    </motion.div>
  )
}

function InfoCard({ Icon, title, desc }: InfoCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card className="bg-zinc-900/80 border-zinc-800 rounded-xl text-left hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition">
        <CardContent className="p-6 space-y-4">
          <Icon className="h-6 w-6 text-cyan-400" />
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-zinc-400 text-sm">{desc}</p>
          <div className="text-sm text-zinc-500">✔ Easy to integrate</div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
