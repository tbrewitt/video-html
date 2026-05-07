import React from 'react';
import {Audio, staticFile} from 'remotion';

type Props = {
  voiceoverFile: string | null;
  sfx: Array<{src: string; frame: number; volume?: number}>;
};

export const AudioTracks: React.FC<Props> = ({voiceoverFile, sfx}) => {
  return (
    <>
      {voiceoverFile ? <Audio src={staticFile(voiceoverFile)} /> : null}
      {sfx.map((c) => (
        <Audio key={`${c.src}-${c.frame}`} src={staticFile(c.src)} startFrom={c.frame} volume={c.volume ?? 1} />
      ))}
    </>
  );
};

