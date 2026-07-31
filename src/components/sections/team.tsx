import { asc, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { teamMembers } from "@/db/schema";
import { Card, CardContent } from "@/components/ui/card";
import { GithubIcon, LinkedinIcon } from "@/components/layout/social-icons";

export async function Team() {
  const list = await db()
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.isActive, true))
    .orderBy(asc(teamMembers.displayOrder));

  return (
    <section id="team" className="scroll-mt-20 bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Tim Kami
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Orang-orang di balik setiap produk yang kami kirimkan.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((m) => (
            <Card key={m.id} className="p-6 text-center">
              <CardContent className="p-0">
                {m.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.photoUrl}
                    alt={m.name}
                    className="mx-auto h-24 w-24 rounded-full object-cover"
                  />
                ) : (
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-slate-900 text-2xl font-bold text-white">
                    {m.name.charAt(0)}
                  </div>
                )}
                <h3 className="mt-4 font-semibold text-slate-900">{m.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{m.role}</p>
                {(m.linkedin || m.github) && (
                  <div className="mt-4 flex justify-center gap-2">
                    {m.linkedin && (
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`LinkedIn ${m.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-md text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-sky-700"
                      >
                        <LinkedinIcon className="h-4 w-4" />
                      </a>
                    )}
                    {m.github && (
                      <a
                        href={m.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub ${m.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-md text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-sky-700"
                      >
                        <GithubIcon className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
