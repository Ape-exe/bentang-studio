import Reveal from "./Reveal";

export default function Team() {
  const team = [
    { name: "Deafitri Febrianti", role: "Creative Director / Project Manager" },
    { name: "Muh Bilal Raviadi Putra", role: "Interior Designer / Spatial Artist" },
    { name: "George Fernandet", role: "3D Visualizer / Illustrator" },
  ];

  return (
    <section id="team" className="py-32 bg-gray-50 px-6">
      <Reveal>
        <h2 className="text-center text-5xl font-semibold mb-14">Our Team</h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {team.map((t, i) => (
            <div
              key={i}
              className="p-6 border border-gray-200 rounded-xl bg-white text-center hover:border-gray-400 transition"
            >
              <div className="w-32 h-32 bg-gray-100 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-medium">{t.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{t.role}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
