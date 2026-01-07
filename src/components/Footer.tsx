import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 bg-black/40 text-xs text-white/55 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 lg:max-w-[1200px] lg:flex-row lg:items-center lg:justify-between xl:max-w-[1400px]">
        <p className="text-center lg:text-left">
          &copy; {year} GCSE Theory. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-[0.7rem] lg:justify-end">
          <Link
            href="/about"
            className="text-white/60 hover:text-white/90 hover:underline"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-white/60 hover:text-white/90 hover:underline"
          >
            Contact
          </Link>
          <Link
            href="/privacy"
            className="text-white/60 hover:text-white/90 hover:underline"
          >
            Privacy
          </Link>
          <Link
            href="/cookies"
            className="text-white/60 hover:text-white/90 hover:underline"
          >
            Cookies
          </Link>
          <Link
            href="/terms"
            className="text-white/60 hover:text-white/90 hover:underline"
          >
            Terms
          </Link>
          <Link
            href="/data-deletion"
            className="text-white/60 hover:text-white/90 hover:underline"
          >
            Data deletion
          </Link>
        </div>
      </div>
    </footer>
  );
}
