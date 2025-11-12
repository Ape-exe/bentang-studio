import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-white">
      <Reveal>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl font-semibold mb-6">About Us</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Bentang Creative Studio is a spatial design studio crafting minimal,
            serene, and emotional spaces with clarity, precision, and purpose.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
