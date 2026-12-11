"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "@/components/ui/NavLink";
import { site } from "@/lib/site";

/**
 * Full-screen sheet on mobile. Native <dialog> gives focus trapping, ESC and
 * an inert background for free (A13).
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border-[length:var(--stroke)] border-ink bg-wall px-4 font-display text-[1rem] font-semibold text-ink"
      >
        <Menu aria-hidden className="h-5 w-5" strokeWidth={2.5} />
        Menu
      </button>

      <dialog
        ref={ref}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-sunshine p-0 text-ink backdrop:bg-transparent"
      >
        <div className="flex h-full flex-col">
          <div className="page-shell flex h-16 items-center justify-between">
            <span className="font-display text-[1.5rem] font-semibold">{site.artistName}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border-[length:var(--stroke)] border-ink bg-cream"
            >
              <X aria-hidden className="h-5 w-5" strokeWidth={2.5} />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="page-shell flex flex-1 flex-col justify-center gap-8">
            {site.nav.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                onNavigate={() => setOpen(false)}
                className="text-[2.5rem] leading-tight"
              />
            ))}
            <a
              href={`mailto:${site.email}`}
              className="mt-6 font-display text-[1.25rem] font-semibold underline decoration-[3px] underline-offset-4"
            >
              {site.email}
            </a>
          </nav>
        </div>
      </dialog>
    </div>
  );
}
