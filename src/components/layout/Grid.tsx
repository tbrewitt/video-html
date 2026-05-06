import React from 'react';
import {spacing} from '../../styles/tokens';

type Props = React.PropsWithChildren<{
  columns: number;
  gap?: number;
  style?: React.CSSProperties;
}>;

export const Grid: React.FC<Props> = ({children, columns, gap = 2, style}) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap: spacing(gap),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

