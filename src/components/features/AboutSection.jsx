import Card from "@/components/ui/Card";

function AboutSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-sm text-lime-400">
          ABOUT / DENS
        </p>

        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
          Learning by building.
        </h1>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="text-xl font-bold">Who I am</h2>

            <p className="mt-4 leading-8 text-zinc-400">
              I'm an Information Technology student interested in web
              development and software development. I enjoy learning new
              technologies and turning ideas into working projects.
            </p>
          </Card>

          <Card>
            <h2 className="text-xl font-bold">My goal</h2>

            <p className="mt-4 leading-8 text-zinc-400">
              My goal is to become a skilled software developer while
              continuously improving my problem-solving and programming
              abilities.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;