import { useState } from "react";

const links = ["about", "projects", "contact"];

export default function Navbar({ dark, onToggle }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 flex flex-wrap items-center justify-between gap-2 bg-white p-4 shadow dark:bg-slate-800">
      <a href="#home" className="font-bold">Akeem Alvarez</a>
      <div className="flex gap-3">
        <button onClick={onToggle}>{dark ? "Light" : "Dark"} mode</button>
        <button className="md:hidden" onClick={() => setOpen(!open)}>Menu</button>
      </div>
      <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 md:flex md:w-auto md:flex-row`}>
        {links.map((l) => (
          <li key={l}>
            <a href={`#${l}`} onClick={() => setOpen(false)} className="capitalize">{l}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}