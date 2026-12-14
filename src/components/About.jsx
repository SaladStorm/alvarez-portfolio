import { skills } from "../data";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-12">
      <h2 className="text-2xl font-bold">About me</h2>
      <p className="mt-2">Hi, my name is Akeem Alvarez. I am a 2nd year IT student from Asia Pacific College. I am very interested in various creative fields like gaming, music, and film.</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {skills.map(({ id, name }) => (
          <li key={id} className="rounded-full border px-3 py-1">{name}</li>
        ))}
      </ul>
    </section>
  );
}