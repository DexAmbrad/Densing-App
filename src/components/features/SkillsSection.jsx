import Card from "@/components/ui/Card";

const skills = [
  {
    name: "HTML",
    level: "Learning",
  },
  {
    name: "CSS",
    level: "Learning",
  },
  {
    name: "JavaScript",
    level: "Learning",
  },
  {
    name: "React",
    level: "Learning",
  },
  {
    name: "PHP",
    level: "Learning",
  },
  {
    name: "MySQL",
    level: "Learning",
  },
];

function SkillsSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="font-mono text-sm text-lime-400">
            01 / SKILLS
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            Things I'm learning
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <Card
              key={skill.name}
              className="flex items-center justify-between"
            >
              <span className="font-semibold">{skill.name}</span>

              <span className="text-xs text-zinc-500">
                {skill.level}
              </span>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;