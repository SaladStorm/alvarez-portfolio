import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", message: "" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || form.message.trim().length < 10) {
      setError("Enter your name and a message of at least 10 characters.");
      return;
    }
    setError("");
    window.location.href = `mailto:you@example.com?subject=${encodeURIComponent("From " + form.name)}&body=${encodeURIComponent(form.message)}`;
  }

  return (
    <section id="contact" className="scroll-mt-20 py-12">
      <h2 className="text-2xl font-bold">Contact</h2>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
        <input name="name" value={form.name} onChange={change} placeholder="Your name" className="rounded border p-2" />
        <textarea name="message" value={form.message} onChange={change} placeholder="Message" className="rounded border p-2" />
        {error && <p className="text-red-500">{error}</p>}
        <button className="rounded bg-indigo-600 p-2 text-white">Open in email app</button>
      </form>
    </section>
  );
}