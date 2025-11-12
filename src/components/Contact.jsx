import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-white border-t border-gray-200">
      <Reveal>
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-5xl font-semibold mb-6">Contact</h2>
          <p className="text-gray-600 mb-6 text-lg">
            bentang.creativestudio@gmail.com <br />
            Instagram: @bentang.creativestudio
          </p>

          <a
            href="mailto:bentang.creativestudio@gmail.com"
            className="px-8 py-3 bg-black text-white font-medium rounded-full hover:bg-gray-800 transition"
          >
            Send Email
          </a>
        </div>
      </Reveal>
    </section>
  );
}
