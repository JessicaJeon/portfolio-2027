export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-ink px-6 py-8">
      <p className="text-center text-xs leading-relaxed text-zinc-500">
        © 2026 Jeon Ji-sook. All rights reserved.
        <span aria-hidden className="mx-2 hidden text-zinc-700 sm:inline">
          |
        </span>
        <br className="sm:hidden" />
        Built with Next.js &amp; Tailwind
      </p>
    </footer>
  );
}
