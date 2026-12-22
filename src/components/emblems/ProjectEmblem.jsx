import PortfolioSlabEmblem from './PortfolioSlabEmblem';
import VelloxLoopEmblem from './VelloxLoopEmblem';

export default function ProjectEmblem({
  emblem,
  variant = 'compact',
  screenshotSrc = null,
  screenshotAlt = '',
}) {
  if (screenshotSrc) {
    return (
      <img
        src={screenshotSrc}
        alt={screenshotAlt}
        loading="lazy"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'top center',
          display: 'block',
        }}
      />
    );
  }

  if (emblem === 'vellox-loop') {
    return <VelloxLoopEmblem variant={variant} />;
  }

  return <PortfolioSlabEmblem variant={variant} />;
}
