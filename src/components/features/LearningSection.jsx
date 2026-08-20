import Card from "@/components/ui/Card";

function LearningSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Card className="overflow-hidden">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="font-mono text-sm text-lime-400">
                CURRENT STATUS
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                Still learning. Still building.
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
                My goal is to keep improving my programming skills by
                creating more projects and exploring different areas of
                software development.
              </p>
            </div>

            <div className="rounded-xl border border-lime-400/30 bg-lime-400/10 px-6 py-5 text-center">
              <p className="text-3xl font-bold text-lime-400">∞</p>
              <p className="mt-1 text-xs text-zinc-400">
                MORE TO LEARN
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

export default LearningSection;