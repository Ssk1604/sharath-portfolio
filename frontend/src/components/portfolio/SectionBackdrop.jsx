export default function SectionBackdrop({ variant }) {
  if (variant === 'about' || variant === 'experience') {
    return (
      <div
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
        aria-hidden="true"
      >
        <img
          src="/assets/hero-bg.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none z-0 opacity-[0.08] mix-blend-screen"
        />
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-[#080E1C] via-[#080E1C]/85 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-[#080E1C] via-transparent to-[#080E1C]"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (variant === 'achievements' || variant === 'contact') {
    return (
      <div
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
        aria-hidden="true"
      >
        <img
          src="/assets/hero-bg.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none z-0 opacity-[0.06] mix-blend-screen"
        />
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-[#080E1C] via-[#080E1C]/90 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-[#080E1C] via-transparent to-[#080E1C]"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (variant === 'projects') {
    return (
      <div
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
        aria-hidden="true"
      >
        <img
          src="/assets/bg-tech-nodes.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0 opacity-[0.10] mix-blend-screen"
        />
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-[#080E1C] via-[#080E1C]/35 to-[#080E1C]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 85% 70% at 50% 50%, rgba(8,14,28,0.2) 0%, rgba(8,14,28,0.85) 85%, #080E1C 100%)',
          }}
          aria-hidden="true"
        />
      </div>
    );
  }

  return null;
}
