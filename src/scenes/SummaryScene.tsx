import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {CookieBannerCase} from '../data/types';
import {SafeArea} from '../components/layout/SafeArea';
import {Grid} from '../components/layout/Grid';
import {Panel} from '../components/ui/Panel';
import {SectionTitle} from '../components/motion/SectionTitle';
import {TimelineBar} from '../components/ui/TimelineBar';
import {spacing} from '../styles/tokens';

type Props = {
  data: CookieBannerCase;
};

export const SummaryScene: React.FC<Props> = ({data}) => {
  return (
    <AbsoluteFill>
      <SafeArea>
        <div style={{display: 'flex', flexDirection: 'column', gap: spacing(3)}}>
          <SectionTitle kicker="Summary" title="What the banner is really doing" start={0} />
          <Grid columns={3} gap={2}>
            <Panel kicker="1" title={data.sections[0].title} tone="blue">
              <div style={{fontSize: 18, lineHeight: 1.18, color: 'rgba(255,255,255,0.78)'}}>
                Highlight the yes.
              </div>
              <div style={{marginTop: spacing(1.25), fontSize: 14, color: 'rgba(255,255,255,0.56)'}}>
                Make “Accept” visually dominant.
              </div>
            </Panel>
            <Panel kicker="2" title={data.sections[1].title} tone="red">
              <div style={{fontSize: 18, lineHeight: 1.18, color: 'rgba(255,255,255,0.78)'}}>
                Hide the no.
              </div>
              <div style={{marginTop: spacing(1.25), fontSize: 14, color: 'rgba(255,255,255,0.56)'}}>
                Make rejecting tedious.
              </div>
            </Panel>
            <Panel kicker="3" title={data.sections[2].title} tone="amber">
              <div style={{fontSize: 18, lineHeight: 1.18, color: 'rgba(255,255,255,0.78)'}}>
                Exhaust the user.
              </div>
              <div style={{marginTop: spacing(1.25), fontSize: 14, color: 'rgba(255,255,255,0.56)'}}>
                Too many options = “just accept”.
              </div>
            </Panel>
          </Grid>

          <TimelineBar startFrame={0} endFrame={300} tone="neutral" style={{maxWidth: 920}} />
        </div>
      </SafeArea>
    </AbsoluteFill>
  );
};
