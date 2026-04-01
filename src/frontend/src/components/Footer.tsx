export function Footer() {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(window.location.hostname);
  return (
    <footer
      className="w-full py-8 mt-10 flex flex-col items-center gap-2 text-sm"
      style={{
        background: "oklch(0.11 0.06 295)",
        borderTop: "1px solid oklch(0.24 0.07 295)",
        color: "oklch(0.73 0.04 295)",
      }}
    >
      <p className="font-semibold tracking-wide">
        🇿🇲 Built for Zambian Students • ECZ Exam Success
      </p>
      <p>
        © {year}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:opacity-80 transition-opacity"
        >
          Built with ❤️ using caffeine.ai
        </a>
      </p>
    </footer>
  );
}
