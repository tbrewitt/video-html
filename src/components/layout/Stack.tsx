import React from 'react';
import {spacing} from '../../styles/tokens';

type Props = React.PropsWithChildren<{
  gap?: number;
  align?: React.CSSProperties['alignItems'];
  justify?: React.CSSProperties['justifyContent'];
  direction?: React.CSSProperties['flexDirection'];
  style?: React.CSSProperties;
}>;

export const Stack: React.FC<Props> = ({
  children,
  gap = 2,
  align = 'stretch',
  justify = 'flex-start',
  direction = 'column',
  style,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: direction,
        gap: spacing(gap),
        alignItems: align,
        justifyContent: justify,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

