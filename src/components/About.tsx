"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="px-6 lg:px-8 py-24 md:py-32 border-t border-white/6"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-12 gap-8 lg:gap-12"
        >
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">
              About
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.02em] leading-[1.05] mb-6">
              How I got
              <br />
              here.
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Open to remote software engineering roles, especially LLM
              applications, data-heavy products, and developer tooling.
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-6 space-y-6 text-base md:text-lg leading-relaxed text-foreground/90">
            <p>
              I build tools around cities, transit, and public data. Most of
              what I know about real systems came from working with messy
              government feeds: inconsistent APIs, undocumented edge cases, and
              data that has to be right because someone is going to act on it.
            </p>
            <p>
              Lately that means putting language models on top of that data,
              and measuring whether they actually work.{" "}
              <span className="text-accent">transit-agent</span> is a SEPTA
              rider assistant that decides for itself when to search a cited
              knowledge base and when to call live train APIs, with a
              25-question eval that runs in CI.{" "}
              <span className="text-accent">civic-rag</span> answers questions
              about city council legislation with cited sources, and{" "}
              <span className="text-accent">agent-eval</span> is where I study
              how tool-using agents fail.
            </p>
            <p>
              <span className="text-accent">civic-philly</span> joins 5,000+
              Philadelphia housing and zoning records against census tracts
              and council districts.{" "}
              <span className="text-accent">septa-live</span> maps every
              SEPTA line that publishes realtime data. Underneath sit{" "}
              <span className="text-accent">convene</span> and{" "}
              <span className="text-accent">soda</span>, the libraries that pull
              the municipal meeting and open-data feeds the rest of it runs on.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
