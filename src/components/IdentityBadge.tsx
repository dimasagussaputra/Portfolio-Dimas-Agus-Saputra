import { useEffect, useState, type CSSProperties } from 'react';
import type { IdentityCardContent, Profile } from '../types';
import MorphPortrait from './MorphPortrait';

export function StaggeredChars({
  text,
  visible,
  charDelay = 20,
}: {
  text: string;
  visible: boolean;
  charDelay?: number;
}) {
  return (
    <>
      {Array.from(text).map((char, index) => (
        <span
          key={`${index}-${char}`}
          style={{
            display: 'inline-block',
            transition: 'opacity 0.28s ease, transform 0.28s ease',
            transitionDelay: `${index * charDelay}ms`,
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(-14px)',
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </>
  );
}

export default function IdentityBadge({
  profile,
  card,
  priority = false,
}: {
  profile: Profile;
  card: IdentityCardContent;
  priority?: boolean;
}) {
  const name = card.displayName || profile.name;
  const brand = card.brandText || profile.brand;
  const badgeRoles = [
    ['IT', 'DEVELOPMENT'],
    ['IT OPERATIONS', '& INFRASTRUCTURE'],
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleVisible, setRoleVisible] = useState(true);
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleVisible(false);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % badgeRoles.length);
        setRoleVisible(true);
      }, 550);
    }, 3600);
    return () => clearInterval(interval);
  }, []);
  const [lineOne, lineTwo] = badgeRoles[roleIndex];
  return (
    <div
      className="identity-badge"
      style={
        { '--card-accent': card.accentColor, '--card-paper': card.paperColor } as CSSProperties
      }
    >
      <div className="badge-punch" />
      <div className="badge-topline">
        <span className="badge-symbol">
          {card.logoImage ? (
            <img src={card.logoImage} alt={`Logo ${brand}`} />
          ) : (
            <>
              {brand.charAt(0)}
              <span>.</span>
            </>
          )}
        </span>
        <span>
          {card.heading}
          <br />
          {(card.roleText || profile.role).toUpperCase()}
        </span>
        <span className="badge-edition">
          {card.editionLabel}
          <br />
          {card.editionYear}
        </span>
      </div>
      <div className="badge-title" style={{ fontSize: '34px' }}>
        <StaggeredChars text={lineOne} visible={roleVisible} />
        <br />
        <span className="badge-role-line" style={{ fontSize: '28px' }}>
          <StaggeredChars text={lineTwo} visible={roleVisible} />
        </span>
        <span className="badge-star">{card.mark}</span>
      </div>
      <div className="badge-photo">
        <MorphPortrait
          src={card.portrait || profile.portrait}
          alternate={card.portraitHover || profile.portraitHover}
          alt={`Portrait ${name}`}
          signature={card.signatureText}
          signatureImage={card.signatureImage}
          priority={priority}
        />
        <span className="badge-photo-caption">{card.photoCaption}</span>
      </div>
      <div className="badge-name">
        <span style={{ fontSize: `${Math.min(20, 390 / Math.max(1, name.length))}px` }}>
          {name.toUpperCase()}
        </span>
        <span>{card.identifier}</span>
      </div>
      <div className="badge-bottom">
        <span>
          {card.footerLineOne}
          <br />
          {card.footerLineTwo}
        </span>
        <div className="barcode" />
        <span className="badge-small-logo">{brand}.</span>
      </div>
    </div>
  );
}
