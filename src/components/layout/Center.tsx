import React from 'react';

type Props = React.PropsWithChildren<{
  style?: React.CSSProperties;
}>;

export const Center: React.FC<Props> = ({children, style}) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

