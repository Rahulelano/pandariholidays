import React from 'react';

interface SectionIntroProps {
  eyebrow: string;
  title: string | React.ReactNode;
  copy?: string;
  light?: boolean;
}

export function SectionIntro({ eyebrow, title, copy, light = false }: SectionIntroProps) {
  return (
    <div className={`section-intro ${light ? 'light' : ''}`}>
      <span className="eyebrow">
        <span className="eyebrow-line" /> {eyebrow}
      </span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

