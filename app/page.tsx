"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, FileDown, FileText, Sparkles, Users } from "lucide-react";
import { ThemeLogo } from "@/components/shared/ThemeLogo";

const highlights = [
  {
    icon: Users,
    title: "FitRank",
    description: "Multi-PDF upload and cosine-similarity candidate ranking.",
  },
  {
    icon: FileText,
    title: "TalentLens",
    description: "Resume fit scoring with strengths, gaps, and improvement tips.",
  },
  {
    icon: BarChart3,
    title: "Visual dashboard",
    description: "Score bars and distribution views for fast review.",
  },
  {
    icon: FileDown,
    title: "Export ready",
    description: "Generate ranked candidate CSV outputs for HR workflows.",
  },
];

export default function IntroPage() {
  const router = useRouter();

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      router.push("/features");
    }, 4200);

    return () => window.clearTimeout(timeout);
  }, [router]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-8 md:px-10 lg:px-12">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_15%_20%,rgba(99,102,241,0.24),transparent_34%),radial-gradient(circle_at_85%_20%,rgba(16,185,129,0.17),transparent_33%),linear-gradient(160deg,#0A0F1E_0%,#101A32_52%,#0D1425_100%)]" />
      <motion.div
        className="absolute -top-28 left-[-8rem] -z-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"
        animate={{ x: [0, 24, 0], y: [0, -14, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-24 right-[-7rem] -z-10 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, 16, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />

      <motion.section
        className="glass mx-auto w-full max-w-4xl rounded-[2rem] p-7 md:p-10"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <motion.div
            className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.45 }}
          >
            <ThemeLogo size={36} className="h-9 w-9 rounded-lg border border-white/15" priority />
            <span className="text-sm font-medium text-slate-100">CareerVista</span>
          </motion.div>

          <motion.p
            className="text-sm text-slate-300"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.45 }}
          >
            Loading workspace...
          </motion.p>
        </div>

        <motion.div
          className="mb-8 flex justify-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.45 }}
        >
          <ThemeLogo size={112} className="h-24 w-24 rounded-2xl border border-white/20 md:h-28 md:w-28" priority />
        </motion.div>

        <motion.h1
          className="mx-auto max-w-3xl text-center text-3xl font-semibold tracking-tight text-white md:text-5xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          Resume intelligence for both sides of hiring.
        </motion.h1>

        <motion.p
          className="mx-auto mt-4 max-w-3xl text-center text-sm leading-7 text-slate-300 md:text-base"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
        >
          CareerVista combines FitRank and TalentLens into one product: recruiters get ranked shortlists, and candidates
          get clear resume coaching against role requirements.
        </motion.p>

        <motion.div
          className="mt-8 grid gap-4 sm:grid-cols-2"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                delayChildren: 0.55,
                staggerChildren: 0.12,
              },
            },
          }}
        >
          {highlights.map((item) => (
            <motion.article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            >
              <item.icon className="h-5 w-5 text-indigo-300" />
              <h2 className="mt-3 text-base font-semibold text-white">{item.title}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-300">{item.description}</p>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
            <Link
              href="/features"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-indigo-400"
            >
              Enter Home <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }}>
            <Link
              href="/fitrank"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/10"
            >
              Skip to FitRank
            </Link>
          </motion.div>
        </div>

        <div className="mt-7 overflow-hidden rounded-full border border-white/10 bg-white/5">
          <motion.div
            className="h-1.5 origin-left bg-gradient-to-r from-indigo-500 via-indigo-400 to-emerald-400"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 4.2, ease: "linear" }}
          />
        </div>
      </motion.section>
    </main>
  );
}
