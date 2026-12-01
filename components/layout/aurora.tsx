export function Aurora({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <div className="absolute -left-32 -top-40 h-[36rem] w-[36rem] rounded-full bg-brand-violet/30 blur-3xl animate-blob" />
      <div className="absolute -right-20 top-4 h-[30rem] w-[30rem] rounded-full bg-brand-cyan/25 blur-3xl animate-blob [animation-delay:-7s]" />
      <div className="absolute bottom-[-10rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-brand-fuchsia/25 blur-3xl animate-blob [animation-delay:-14s]" />
    </div>
  );
}
