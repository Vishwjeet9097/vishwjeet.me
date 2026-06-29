export function Footer() {
  return (
    <footer className="relative z-10 mt-32 border-t border-white/5 px-6 py-12 md:px-10 lg:px-20">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#ff6a00] to-[#ff9f45] text-xs font-black text-black">
            VK
          </span>
          <div className="leading-tight">
            <div className="font-display text-sm font-bold tracking-tight">VISHWJEET KUMAR</div>
            <div className="text-xs text-white/50">Software Engineer · Full Stack</div>
          </div>
        </div>
        <div className="text-xs text-white/40">
          © {new Date().getFullYear()} Vishwjeet Kumar. Crafted with care.
        </div>
      </div>
    </footer>
  );
}