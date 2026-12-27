interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <a
      href="#home"
      aria-label="Arya Sanjay Nigavekar — Home"
      className={`group inline-flex items-center gap-2 focus-visible:outline-none ${className}`}
    >
      <span className="font-display text-[1.75rem] font-extrabold leading-none tracking-[-0.06em] text-[#1A1A1A] transition-opacity duration-200 group-hover:opacity-75">
        AN<span className="text-[#1A1A1A]/45">.</span>
      </span>
    </a>
  );
}
