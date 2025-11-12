import Reveal from "./Reveal";

export default function Projects() {
  const data = [1, 2, 3, 4, 5, 6];

  return (
    <section id="projects" className="py-32 px-6 bg-white">
      <Reveal>
        <h2 className="text-center text-5xl font-semibold mb-14">Projects</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {data.map((i) => (
            <div
              key={i}
              className="h-72 bg-gray-100 rounded-xl border border-gray-200 hover:border-gray-400 hover:scale-[1.02] transition cursor-pointer"
            ></div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
