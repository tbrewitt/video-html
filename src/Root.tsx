import {Composition} from 'remotion';
import {VIDEO_DURATION_IN_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH} from './config/videoConfig';
import {Video} from './Video';
import {ComponentLab} from './ComponentLab';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="UiForensics"
        component={Video}
        durationInFrames={VIDEO_DURATION_IN_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition id="UiForensics_Lab" component={ComponentLab} durationInFrames={240} fps={VIDEO_FPS} width={VIDEO_WIDTH} height={VIDEO_HEIGHT} />
    </>
  );
};
