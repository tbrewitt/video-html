import {secondsToFrames} from '../lib/time';
import type {CookieBannerCase} from './types';

export const cookieBannerCase: CookieBannerCase = {
  title: 'This cookie banner is designed to make you click “Accept”',
  hook: 'This is not annoying by accident.',
  endThesis: "If rejecting is harder than buying, that's probably the point.",
  sections: [
    {
      id: 'visual-hierarchy',
      title: 'Visual hierarchy',
      label: 'Mechanic 1',
      headline: 'Make one option feel obvious.',
      captionA: 'The big, high-contrast button wins your attention.',
      captionB: 'The alternative is engineered to disappear.',
    },
    {
      id: 'friction-asymmetry',
      title: 'Friction asymmetry',
      label: 'Mechanic 2',
      headline: 'Accept takes one tap.',
      captionA: 'Reject takes work.',
      captionB: 'Extra screens, extra decisions, extra fatigue.',
    },
    {
      id: 'choice-overload',
      title: 'Choice overload',
      label: 'Mechanic 3',
      headline: 'When clarity disappears, fatigue takes over.',
      captionA: 'Endless toggles and vendors create “just accept” pressure.',
    },
  ],
  timing: {
    hook: {start: secondsToFrames(0), duration: secondsToFrames(4)},
    premise: {start: secondsToFrames(4), duration: secondsToFrames(6)},
    mechanicOne: {start: secondsToFrames(10), duration: secondsToFrames(14)},
    mechanicTwo: {start: secondsToFrames(24), duration: secondsToFrames(16)},
    mechanicThree: {start: secondsToFrames(40), duration: secondsToFrames(16)},
    summary: {start: secondsToFrames(56), duration: secondsToFrames(10)},
    endCard: {start: secondsToFrames(66), duration: secondsToFrames(6)},
  },
};

