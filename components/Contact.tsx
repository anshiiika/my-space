"use client";
import { useState } from "react";
import { profile } from "@/data/profile";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name || "your portfolio"}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="contact" className="notebook-contact mx-auto max-w-6xl px-5 pb-24 pt-16">
      <SectionTitle title="Say hello" note="Have a question or an idea? Send me a message." />
      <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
        <form onSubmit={send} className="sheet space-y-4 p-6">
          <label className="block">
            <span className="text-sm font-semibold">Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Write your name" required className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Message</span>
            <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Write your note here…" required rows={5} className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2" />
          </label>
          <button type="submit" className="btn btn-primary">Send message</button>
        </form>
        <aside className="notebook-address sheet">
          <span>TO</span>
          <h3>{profile.name}</h3>
          <ul className="space-y-3 text-lg">
            <li><a className="underline decoration-paint decoration-2 underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a className="underline decoration-paint decoration-2 underline-offset-4" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="underline decoration-paint decoration-2 underline-offset-4" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li className="text-ink/70">{profile.location}</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
