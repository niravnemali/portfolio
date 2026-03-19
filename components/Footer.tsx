export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-600 text-sm">
        <p className="font-mono">
          &lt;NN /&gt;
        </p>
        <p>
          Built with{" "}
          <span className="text-slate-500">Next.js · Tailwind · Framer Motion</span>
        </p>
        <p className="font-mono text-xs">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
