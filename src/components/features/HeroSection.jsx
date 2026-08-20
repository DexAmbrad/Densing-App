import { Link } from "react-router-dom";
import Badge from "@/components/ui/Badge";

function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Badge>● AVAILABLE TO LEARN</Badge>

        <div className="mt-8 max-w-4xl">
          <p className="font-mono text-sm text-zinc-500">
            ~/developer/profile
          </p>

          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">
            Building my
            <span className="text-lime-400"> future</span>
            <br />
            one project at a time.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            I'm Dens, an Information Technology student exploring web
            development, programming, and software development.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="rounded-lg bg-lime-400 px-5 py-3 font-semibold text-zinc-950 transition hover:bg-lime-300"
            >
              View Projects →
            </Link>

            <Link
              to="/about"
              className="rounded-lg border border-zinc-700 px-5 py-3 font-semibold text-white transition hover:border-zinc-500"
            >
              About Me
            </Link>
          </div>
        </div>

        <div className="mt-20 border-t border-zinc-800 pt-6">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-600">
            Current focus
          </p>

          <p className="mt-2 text-zinc-300">
            React · JavaScript · UI Design · Backend Fundamentals
          </p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;