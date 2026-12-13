// PsButton.tsx
import type { CSSProperties } from 'react';
import { Button, type ButtonProps } from 'react-bootstrap';

type PsButtonProps = Omit<ButtonProps, 'color' | 'variant'> & {
  color?: string;
  bgColor?: string;
  fontSize?: string;
};

export const PsButton = ({
  color = 'var(--ps-primary-contrast)',
  bgColor = 'var(--primary)',
  fontSize = 'inherit',
  style,
  ...props
}: PsButtonProps) => {
  // opacità 0.8 applicata solo al colore di sfondo, non al testo
  const hoverBg = `color-mix(in srgb, ${bgColor} 80%, transparent)`;

  const buttonStyle = {
    '--bs-btn-color': color,
    '--bs-btn-bg': bgColor,
    '--bs-btn-border-color': 'transparent',
    '--bs-btn-hover-color': color,
    '--bs-btn-hover-bg': hoverBg,
    '--bs-btn-hover-border-color': 'transparent',
    '--bs-btn-active-color': color,
    '--bs-btn-active-bg': hoverBg,
    '--bs-btn-active-border-color': 'transparent',
    '--bs-btn-disabled-color': color,
    '--bs-btn-disabled-bg': bgColor,
    '--bs-btn-disabled-border-color': 'transparent',
    fontSize: fontSize,
    ...style,
  } as CSSProperties;

  return <Button {...props} style={buttonStyle} />;
};