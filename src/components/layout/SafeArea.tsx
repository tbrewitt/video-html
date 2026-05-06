import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SAFE_AREA} from '../../config/videoConfig';

export const SafeArea: React.FC<React.PropsWithChildren> = ({children}) => {
  return (
    <AbsoluteFill
      style={{
        paddingLeft: SAFE_AREA.x,
        paddingRight: SAFE_AREA.x,
        paddingTop: SAFE_AREA.top,
        paddingBottom: SAFE_AREA.bottom,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

