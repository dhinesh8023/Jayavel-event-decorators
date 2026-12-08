export function BrandLogo({
  variant = 'wedding',
  size = 48,
  alt,
  style = {}
}) {
  const isWedding = variant === 'wedding';
  const src = isWedding ? '/images/logos/wedding-logo.jpg' : '/images/logos/catering-logo.jpg';
  const label =
    alt ||
    (isWedding
      ? 'Jayavel Wedding Decorators Logo'
      : 'Jayavel Catering Services Logo');

  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '2px solid var(--accent-gold)',
        background: '#121210',
        boxShadow: '0 6px 16px rgba(41, 35, 31, 0.22)',
        flexShrink: 0,
        ...style
      }}
    >
      <img
        src={src}
        alt={label}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: isWedding ? 'center 48.5%' : 'center center',
          transform: isWedding ? 'scale(1.06)' : 'scale(1.02)',
          display: 'block'
        }}
      />
    </span>
  );
}

export function DualBrandLogos({ size = 40, gap = -8 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
      <BrandLogo variant="wedding" size={size} style={{ zIndex: 2 }} />
      <BrandLogo variant="catering" size={size} style={{ marginLeft: gap, zIndex: 1 }} />
    </span>
  );
}
