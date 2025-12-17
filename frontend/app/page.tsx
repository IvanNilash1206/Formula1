"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-extrabold tracking-tight"
      >
        Formula 1 Telemetry Platform
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-6 max-w-2xl text-zinc-400 text-lg"
      >
        Explore live race data, interactive car models, and qualifying analytics
        through an immersive Formula 1 visualization experience.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-10 flex gap-6"
      >
        <Link href="/race">
          <Button size="lg">View Live Race</Button>
        </Link>
        <Link href="/car">
          <Button
            variant="secondary"
            size="lg"
            className="bg-transparent border border-white text-white hover:bg-white hover:text-black"
          >
            Explore Car
          </Button>
        </Link>
      </motion.div>
    </main>
  );
}
