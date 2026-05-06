import {VIDEO_FPS} from '../config/videoConfig';

export const secondsToFrames = (seconds: number) => Math.round(seconds * VIDEO_FPS);

