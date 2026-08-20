import Card from "@/components/ui/Card";

const stats = [
  {
    number: "02",
    label: "Year",
    description: "College student",
  },
  {
    number: "06",
    label: "Skills",
    description: "Currently learning",
  },
  {
    number: "03",
    label: "Projects",
    description: "Built so far",
  },
];

function StatsSection() {
  return (
    <section className="py-10">
      <div className="mx-auto grid max-w-6xl gap-4 px-6 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <p className="font-mono text-4xl font-bold text-lime-400">
              {stat.number}
            </p>

            <h3 className="mt-3 font-semibold">{stat.label}</h3>

            <p className="mt-1 text-sm text-zinc-500">
              {stat.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default StatsSection;