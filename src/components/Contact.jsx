import { contactLinks } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-12 text-center">
      <h2 className="text-2xl font-bold">Get in touch</h2>
      <p className="mt-2">Find me on these platforms, or send me an email.</p>

      <ul className="mt-6 flex flex-wrap justify-center gap-6">
        {contactLinks.map(({ id, label, href, icon: Icon, hover, external }) => (
          <li key={id}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className={`flex flex-col items-center gap-1 text-slate-700 transition-colors dark:text-slate-300 ${hover}`}
            >
              <Icon className="h-10 w-10" />
              <span className="text-sm">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}