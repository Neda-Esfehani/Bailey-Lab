import { Placeholder } from './Placeholder';
import { ButtonLink } from './ui';
import { withBasePath } from '@/lib/paths';

type HeroAction = { label: string; href: string; variant?: 'primary' | 'secondary' };

/**
 * Homepage hero — large type on the left, scientific visual on the right.
 * Collapses to a single stacked column below `lg`.
 */
export function Hero({
  eyebrow,
  title,
  tagline,
  description,
  actions = [],
  image,
  imageAlt,
  imageRatio = 'photo',
  backgroundImage,
}: {
  eyebrow?: string;
  title: string;
  tagline: string;
  description: string;
  actions?: HeroAction[];
  image?: string;
  imageAlt?: string;
  imageRatio?: 'square' | 'photo' | 'wide' | 'panorama';
  /** Decorative full-bleed artwork behind the hero (kept dark on the text side). */
  backgroundImage?: string;
}) {
  return (
    <section className="hero-shell relative overflow-hidden border-b border-line bg-paper">
      {backgroundImage ? (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-cover bg-[position:70%_center] lg:bg-right"
            style={{ backgroundImage: `url(${withBasePath(backgroundImage)})` }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-abyss/90 via-abyss/75 to-abyss/45 lg:from-abyss/70 lg:via-transparent lg:to-transparent"
          />
        </>
      ) : null}
      {/* Very subtle grid wash — keeps the hero from feeling empty without decoration. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(238,243,248,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(238,243,248,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(70% 60% at 30% 0%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(70% 60% at 30% 0%, black, transparent)',
        }}
      />

      {/* Without a photo, an animated network of nodes fills the right-hand side. */}
      {!image && !backgroundImage ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
          <div className="hero-constellation" />
          <span className="hero-node hero-node-a" />
          <span className="hero-node hero-node-b" />
          <span className="hero-node hero-node-c" />
          <span className="hero-node hero-node-d" />
          <span className="hero-node hero-node-e" />
        </div>
      ) : null}

      <div className="container-page relative py-20 sm:py-24 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className={`animate-fade-up ${image ? 'lg:col-span-6' : 'lg:col-span-7'}`}>
            {eyebrow ? (
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-accent-600">
                {eyebrow}
              </p>
            ) : null}

            <h1 className="text-5xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              {title}
            </h1>

            <p className="mt-6 max-w-xl font-display text-xl font-medium leading-snug text-ink-soft sm:text-2xl">
              {tagline}
            </p>

            <p className="mt-5 max-w-prose text-base leading-relaxed text-ink-muted sm:text-lg">
              {description}
            </p>

            {actions.length > 0 ? (
              <div className="mt-10 flex flex-wrap gap-3">
                {actions.map((action) => (
                  <ButtonLink
                    key={action.href}
                    href={action.href}
                    variant={action.variant ?? 'primary'}
                  >
                    {action.label}
                  </ButtonLink>
                ))}
              </div>
            ) : null}
          </div>

          {image ? (
            <div className="animate-fade-in lg:col-span-6">
              <Placeholder
                src={image}
                alt={imageAlt}
                label="[Scientific image]"
                ratio={imageRatio}
                priority
                className="shadow-card"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Compact hero used at the top of every interior page. */
export function PageHero({
  eyebrow,
  title,
  description,
  backgroundImage,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  backgroundImage?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-canvas">
      {backgroundImage ? (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${withBasePath(backgroundImage)})` }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-abyss/75" />
        </>
      ) : null}
      <div className="container-page relative py-16 sm:py-20 lg:py-24">
        <div className={`max-w-3xl animate-fade-up ${backgroundImage ? 'text-white' : ''}`}>
          {eyebrow ? (
            <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.18em] ${backgroundImage ? 'text-accent-700' : 'text-accent-600'}`}>
              {eyebrow}
            </p>
          ) : null}
          <h1 className={`text-4xl font-bold leading-[1.05] tracking-[-0.025em] sm:text-5xl lg:text-6xl ${backgroundImage ? 'text-white' : ''}`}>
            {title}
          </h1>
          {description ? (
            <p className={`mt-6 max-w-prose text-lg leading-relaxed ${backgroundImage ? 'text-white/85' : 'text-ink-soft'}`}>
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
