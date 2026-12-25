import { Quote } from "lucide-react";
import { leaders, members, office } from "@/lib/team";
import { Reveal } from "./Reveal";
import { ZoomImage } from "./ZoomImage";

export function Team() {
  return (
    <div id="team" className="mt-28">
      {leaders.length > 0 && (
        <>
          <Reveal>
            <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">A word from our leadership</h3>
            <p className="mt-3 max-w-xl text-ink/70">The people who lead Brave Gorkha, in their own words.</p>
          </Reveal>

          <ul className="mt-12 space-y-10">
            {leaders.map((l, i) => (
              <li key={l.role}>
                <Reveal>
                  <article
                    className={`flex flex-col overflow-hidden rounded-3xl border border-bark/10 bg-sand ${
                      i % 2 ? "lg:flex-row-reverse" : "lg:flex-row"
                    }`}
                  >
                    <figure className="relative aspect-[3/4] w-full shrink-0 bg-bark/10 lg:aspect-auto lg:min-h-[30rem] lg:w-[22rem]">
                      <ZoomImage
                        src={l.photo}
                        alt={`${l.name ? `${l.name}, ` : ""}${l.role} of Brave Gorkha Manpower Services`}
                        caption={`${l.name ? `${l.name}, ` : ""}${l.role}`}
                        sizes="(min-width:1024px) 22rem, 100vw"
                        priority={i === 0}
                        className="object-cover object-center"
                      />
                    </figure>
                    <div className="flex min-w-0 flex-1 flex-col justify-center p-7 sm:p-12">
                      <Quote className="h-10 w-10 text-leaf" strokeWidth={1.4} aria-hidden />
                      <div className="mt-5 space-y-4 text-[1.05rem] leading-[1.75] text-ink/85 sm:text-lg">
                        {l.message.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                      <div className="mt-8 border-t-2 border-leaf pt-4">
                        {l.name && <p className="text-lg font-extrabold text-bark">{l.name}</p>}
                        <p className={l.name ? "text-sm font-semibold text-leaf-700" : "text-lg font-extrabold text-bark"}>
                          {l.role}
                        </p>
                        <p className="text-sm text-ink/60">Brave Gorkha Manpower Services Pvt. Ltd.</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </>
      )}

      {(members.length > 0 || office) && (
        <>
          <Reveal className="mt-24">
            <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Our team</h3>
            <p className="mt-3 max-w-xl text-ink/70">
              You deal with our team directly, from your first enquiry through to departure preparation.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {members.map((m, i) => (
              <li key={m.role}>
                <Reveal delay={(i % 4) * 0.07} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-bark/10 bg-white shadow-lift">
                    <div className="relative aspect-[3/4] bg-sand">
                      <ZoomImage
                        src={m.photo}
                        alt={`${m.name ? `${m.name}, ` : ""}${m.role} at Brave Gorkha`}
                        caption={m.name ? `${m.name}, ${m.role}` : m.role}
                        sizes="(min-width:1280px) 22vw, (min-width:640px) 45vw, 92vw"
                      />
                    </div>
                    <div className="flex-1 border-t-4 border-leaf p-5">
                      <h4 className="text-lg font-extrabold">{m.name ?? m.role}</h4>
                      {m.name && <p className="text-sm font-semibold text-leaf-700">{m.role}</p>}
                      {m.bio && <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{m.bio}</p>}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
            <li>
              <Reveal delay={0.21} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-bark/10 bg-white shadow-lift">
                  <div className="relative aspect-[3/4] bg-sand">
                    <ZoomImage
                      src={office.photo}
                      alt={office.alt}
                      caption={office.title}
                      sizes="(min-width:1280px) 22vw, (min-width:640px) 45vw, 92vw"
                    />
                  </div>
                  <div className="flex-1 border-t-4 border-leaf p-5">
                    <h4 className="text-lg font-extrabold">{office.title}</h4>
                  </div>
                </article>
              </Reveal>
            </li>
          </ul>
        </>
      )}
    </div>
  );
}
