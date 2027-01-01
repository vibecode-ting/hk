import { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { team, type TeamMember } from "../data/team";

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
    <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-[6px] border border-rule-2 bg-paper-2 font-display text-lg font-semibold text-ink">
      {showPhoto ? (
        <img
          src={photoUrl(member.photo!)}
          alt={alt}
          width={56}
          height={56}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-hidden="true">{initials(member.name)}</span>
      )}
    </div>
  );
}

export function Team() {
  const { t, locale } = useTranslation();

  return (
    <section id="team" className="section-band">
      <div className="container">
        <h2>{t("team.title")}</h2>
        <p className="lead mt-4">{t("team.subtitle")}</p>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {team.map((m) => {
            const o = locale === "mm" ? m.mm : undefined;
            const title = o?.title ?? m.title;
            const bio = o?.bio ?? m.bio;
            const accountable = o?.accountableFor ?? m.accountableFor;
            return (
              <li key={m.id} className="cut flex min-w-0 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-4">
                    <Avatar member={m} alt={t("team.photoAlt", { name: m.name })} />
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold text-ink">{m.name}</h3>
                      <p className="mt-0.5 text-sm font-medium text-accent">{title}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-ink-2">{bio}</p>

                  <h4 className="mt-5 flex items-center gap-1.5 text-sm font-medium text-ink">
                    <BadgeCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{t("team.accountableFor")}</span>
                  </h4>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {accountable.map((a) => (
                      <li
                        key={a}
                        className="rounded-[4px] border border-rule bg-accent-wash px-2.5 py-1 text-xs font-medium text-ink"
                      >
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-rule pt-4">
                  <h4 className="text-sm font-medium text-ink-muted">{t("team.coreSkills")}</h4>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {m.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-[4px] border border-rule bg-paper-2 px-2 py-0.5 font-mono text-xs text-ink-2"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
