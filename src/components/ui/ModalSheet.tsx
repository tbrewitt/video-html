import React from 'react';
import {colors, radius, shadow, spacing} from '../../styles/tokens';

type Props = React.PropsWithChildren<{
  title?: string;
  subtitle?: string;
  style?: React.CSSProperties;
}>;

export const ModalSheet: React.FC<Props> = ({children, title, subtitle, style}) => {
  return (
    <div
      style={{
        width: '100%',
        borderRadius: radius.xl,
        background: colors.panelStrong,
        border: `1px solid ${colors.strokeStrong}`,
        boxShadow: shadow.soft,
        backdropFilter: 'blur(20px)',
        overflow: 'hidden',
        ...style,
      }}
    >
      {(title || subtitle) && (
        <div style={{padding: spacing(3), borderBottom: '1px solid rgba(255,255,255,0.10)'}}>
          {title ? (
            <div style={{fontSize: 24, letterSpacing: -0.5, lineHeight: 1.06}}>{title}</div>
          ) : null}
          {subtitle ? (
            <div style={{marginTop: 8, fontSize: 16, color: colors.textDim, lineHeight: 1.2}}>
              {subtitle}
            </div>
          ) : null}
        </div>
      )}
      <div style={{padding: spacing(3)}}>{children}</div>
    </div>
  );
};

