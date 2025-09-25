export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Get In Touch</h2>
        <p className="mb-6 text-lg text-gray-700">
          I’d love to collaborate on exciting projects. Feel free to reach out!
        </p>
        <a
          href="mailto:youremail@example.com"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition"
        >
          Say Hello
        </a>
      </div>
    </section>
  );
}
