export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
      <h2 className="text-5xl font-extrabold mb-4">Hi, I'm Enock 👋</h2>
      <p className="text-xl mb-6">Frontend Developer | React Enthusiast | Problem Solver</p>
      <a
        href="#projects"
        className="bg-white text-indigo-600 px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition"
      >
        View My Work
      </a>
    </section>
  );
}
