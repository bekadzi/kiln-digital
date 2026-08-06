"use client";

import Image from "next/image";
import { team } from "@/lib/mockData/team";

export default function TeamGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
      {team.map((m) => (
        <div key={m.name} className="text-center">
          <div className="relative mx-auto h-20 w-20 rounded-sharp overflow-hidden bg-ink/5 dark:bg-white/5">
            <Image
              src={`https://i.pravatar.cc/160?u=${m.avatarSeed}`}
              alt={m.name}
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
          <p className="mt-3 text-sm font-medium text-ink dark:text-ink-light">{m.name}</p>
          <p className="text-xs text-ink-dim dark:text-ink-lightDim">{m.role}</p>
        </div>
      ))}
    </div>
  );
}
