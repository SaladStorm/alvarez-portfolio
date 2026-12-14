import { useMemo, useState } from "react";
import { projects } from "../data";

function ProjectCard({ title, description, tags, link }) {
  return (
    <article className="rounded-lg border p-4">
      <h3 className="font-bold">{title}</h3>
      <p>{description}</p>
      <p className="text-sm text-indigo-500">{tags.join(", ")}</p>
      <a href={link} className="underline">View project</a>
    </article>
  );
}

export default function Projects() {
  const [category, setCategory] = useState("All");
  const shown = useMemo(
    () => projects.filter((p) => category === "All" || p.category === category),
    [category]
  );

  return (
    <section id="projects" className="scroll-mt-20 py-12">
      <h2 className="text-2xl font-bold">Projects</h2>
      <div className="my-4 flex gap-2">
        {["All", "Java", "Design"].map((c) => (
          <button key={c} onClick={() => setCategory(c)}
            className={`rounded border px-3 py-1 ${category === c ? "bg-indigo-600 text-white" : ""}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {shown.map(({ id, ...project }) => <ProjectCard key={id} {...project} />)}
      </div>
    </section>
  );
}