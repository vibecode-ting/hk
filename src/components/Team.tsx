import { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { team, type TeamAccent, type TeamMember } from "../data/team";

const accents: Record<TeamAccent, { avatar: string; bar: string }> = {
  blue: { avatar: "bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100", bar: "bg-brand-500" },
  emerald: { avatar: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100", bar: "bg-emerald-500" },
  violet: { avatar: "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-100", bar: "bg-violet-500" },
  amber: { avatar: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100", bar: "bg-amber-500" },
};

/** Photos are given as "/team/x.jpg" (public folder); prefix the deploy base path if there is one. */
const photoUrl = (p: string) => (p.startsWith("/") ? import.meta.env.BASE_URL + p.slice(1) : p);

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

function Avatar({ member, alt }: { member: TeamMember; alt: string }) {
  const [failed, setFailed] = useState(false);
  const showPhoto = member.photo && !failed;
  return (
    <div
      className={`grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl text-xl font-bold ${accents[member.accent].avatar}`}
    >
      {showPhoto ? (
        <img
          src={photoUrl(member.photo!)}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-hidden>{initials(member.name)}</span>
      )}
    </div>
  );
}

export function Team() {
  const { t, locale } = useTranslation();

  return (
    <section id="team" className="section-y">
      <div className="container-x">
        <p className="eyebrow">{t("team.eyebrow")}</p>
        <h2 className="h2">{t("team.title")}</h2>
        <p className="lead">{t("team.subtitle")}</p>

        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {team.map((m) => {
            const o = locale === "mm" ? m.mm : undefined;
            const title = o?.title ?? m.title;
            const bio = o?.bio ?? m.bio;
            const accountable = o?.accountableFor ?? m.accountableFor;
            return (
              <li key={m.id} className="card relative overflow-hidden p-5 sm:p-6">
                <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${accents[m.accent].bar}`} />
                <div className="flex items-center gap-4">
                  <Avatar member={m} alt={t("team.photoAlt", { name: m.name })} />
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-ink-900 dark:text-white">{m.name}</h3>
                    <p className="text-sm font-medium text-brand-700 dark:text-brand-300">{title}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{bio}</p>

                <h4 className="mt-5 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
                  <BadgeCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
                  {t("team.accountableFor")}
                </h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {accountable.map((a) => (
                    <li
                      key={a}
                      className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200"
                    >
                      {a}
                    </li>
                  ))}
                </ul>

                <h4 className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
                  {t("team.coreSkills")}
                </h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {m.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-md bg-ink-100 px-2 py-1 font-mono text-[11px] font-medium text-ink-700 dark:bg-ink-800 dark:text-ink-200"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
