"use client";

import { profile } from "@/data/profile";
import SplitHead from "./SplitHead";

export default function Hero() {
  return (
    <section
      id="top"
      className="notebook-hero relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-[1fr_1.3fr]"
    >
      {/* Text column */}
      <div className="order-2 flex flex-col gap-6 md:order-2">
        <p className="notebook-welcome-kicker">Welcome to my space</p>
        <p className="text-ink/70">Hi, I’m</p>
        <h1 className="font-display text-6xl leading-none md:text-8xl">
          <span className="paint-reveal">{profile.name}</span>
        </h1>
        <p className="mt-6 max-w-xl text-2xl leading-snug">{profile.pitch}</p>
        <p className="mt-3 max-w-xl text-ink/75">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#demo" className="btn btn-primary">Try Clip &amp; Share</a>
          <a href="#pocs" className="btn">See my POCs</a>
          <a href={profile.resume} className="btn" download>Resume</a>
        </div>
      </div>

      {/* Visual column */}
      <div className="relative order-1 h-[52svh] min-h-[360px] max-h-[620px] md:order-1">
        {/* Split head and floating objects */}
        <SplitHead />
      </div>
    </section>
  );
}
