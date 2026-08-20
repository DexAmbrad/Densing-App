import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const projects = [
  {
    title: "Student Portfolio",
    description:
      "A personal website created to showcase my skills, projects, and progress as an IT student.",
    technologies: "React · Vite · Tailwind",
    status: "Active",
  },
  {
    title: "Grade Calculator",
    description:
      "A simple application designed to calculate and organize student grades.",
    technologies: "HTML · CSS · JavaScript",
    status: "Completed",
  },
  {
    title: "Login System",
    description:
      "A basic authentication system created while learning PHP and MySQL.",
    technologies: "PHP · MySQL",
    status: "Completed",
  },
];

function ProjectsSection() {
  return (
    <section className="bg-zinc-900/40 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="font-mono text-sm text-lime-400">
            02 / PROJECTS
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            Things I've built
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="transition hover:-translate-y-1 hover:border-zinc-600"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-zinc-600">
                  PROJECT
                </span>

                <Badge>{project.status}</Badge>
              </div>

              <h3 className="mt-6 text-xl font-bold">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                {project.description}
              </p>

              <p className="mt-6 border-t border-zinc-800 pt-4 font-mono text-xs text-lime-400">
                {project.technologies}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;