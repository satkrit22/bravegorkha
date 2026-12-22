import Image from "next/image";
import { team } from "@/lib/team";
import { Reveal } from "./Reveal";

export function Team() {
  if (team.length === 0) return null;
  return (
    <div className="mt-24">
      <Reveal>
        <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">The people behind Brave Gorkha</h3>
        <p className="mt-3 max-w-xl text-ink/70">
          You deal with our team directly, from your first enquiry through to departure preparation.
        </p>
      </Reveal>
      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((m, i) => (
          <li key={m.name}>
            <Reveal delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-bark/10 bg-white shadow-lift">
                <div className="relative aspect-[4/5] bg-sand">
                  <Image
                    src={m.photo}
                    alt={`${m.name}, ${m.role}`}
                    fill
                    sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex-1 border-t-4 border-leaf p-6">
                  <h4 className="text-lg font-extrabold">{m.name}</h4>
                  <p className="mt-0.5 text-sm font-semibold text-leaf-700">{m.role}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{m.bio}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
