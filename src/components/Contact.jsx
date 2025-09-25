import { useState } from "react";

export default function Contact({ setToast }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e) {
    e.preventDefault();
    setToast({ type: "success", message: "Message sent successfully ✅" });
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="py-16">
      <h2 className="text-2xl font-bold mb-6">Contact</h2>
      <form
        onSubmit={handleSubmit}
        className="max-w-xl space-y-4 bg-white/5 p-6 rounded-xl border border-white/10"
      >
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none"
          required
        />
        <textarea
          placeholder="Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none"
          rows="4"
          required
        />
        <button
          type="submit"
          className="px-4 py-2 bg-teal-500 hover:bg-teal-600 rounded-lg font-medium transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
