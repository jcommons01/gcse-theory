import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useRef, useState } from "react";
import { signOut } from "firebase/auth";
import { useAuth } from "@/context/AuthContext";
import { auth } from "@/lib/firebase";

type Item = {
  label: string;
  href: string;
};

export default function TopBar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const { user } = useAuth();

  const items: Item[] = useMemo(() => {
    const base: Item[] = [
      { label: "Maths", href: "/?subject=maths" },
      { label: "English", href: "/?subject=english" },
      { label: "Science", href: "/?subject=science" },
      { label: "Account", href: "/account" },
      { label: "How it works", href: "/about" },
    ];

    if (user) {
      // When logged in, show Logout instead of Login/Sign up
      return [...base, { label: "Log out", href: "__logout__" }];
    }

    return [
      ...base,
      { label: "Login", href: "/login" },
      { label: "Sign up", href: "/signup" },
    ];
  }, [user]);

  // Close on route change
  useEffect(() => {
    const handleRoute = () => setOpen(false);
    router.events.on("routeChangeStart", handleRoute);
    return () => router.events.off("routeChangeStart", handleRoute);
  }, [router.events]);

  // Close on outside click + ESC
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    function onMouseDown(e: MouseEvent) {
      if (!open) return;
      const t = e.target as Node;
      if (panelRef.current?.contains(t)) return;
      if (buttonRef.current?.contains(t)) return;
      setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [open]);

  async function handleLogout() {
    try {
      await signOut(auth);
      setOpen(false);
      await router.push("/login");
    } catch {
      // Optional: surface an error UI here
    }
  }

  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-black/10 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 lg:max-w-[1200px] xl:max-w-[1400px]">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          GCSE Theory
        </Link>

        <div className="relative flex items-center gap-3">
          <Link
            href="/progress"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
          >
            Progress
          </Link>

          <button
            ref={buttonRef}
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
            aria-label="Menu"
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>

          {open && (
            <div
              ref={panelRef}
              role="menu"
              className="absolute right-0 top-[calc(100%+10px)] w-56 overflow-hidden rounded-2xl border border-white/10 bg-[#070C1C]/90 shadow-2xl backdrop-blur"
            >
              <div className="p-2">
                {items.map((item) => {
                  if (item.href === "__logout__") {
                    return (
                      <button
                        key={item.label}
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className="block w-full rounded-xl px-3 py-2 text-left text-sm text-white/80 transition hover:bg-white/10"
                      >
                        {item.label}
                      </button>
                    );
                  }

                  const active =
                    router.asPath === item.href ||
                    (item.href.startsWith("/?subject=") &&
                      router.asPath.startsWith(item.href));

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      role="menuitem"
                      className={[
                        "block rounded-xl px-3 py-2 text-sm transition",
                        active ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/10",
                      ].join(" ")}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
