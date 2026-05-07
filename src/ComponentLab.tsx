import React from 'react';
import {AbsoluteFill} from 'remotion';
import './styles/global.css';
import {SafeArea} from './components/layout/SafeArea';
import {Grid} from './components/layout/Grid';
import {Stack} from './components/layout/Stack';
import {Panel} from './components/ui/Panel';
import {BrowserWindow} from './components/ui/BrowserWindow';
import {CookieBannerMock} from './components/ui/CookieBannerMock';
import {MetricBadge} from './components/ui/MetricBadge';
import {UIButton} from './components/ui/UIButton';
import {UIToggle} from './components/ui/UIToggle';
import {CaptionLine} from './components/motion/CaptionLine';
import {spacing} from './styles/tokens';

export const ComponentLab: React.FC = () => {
  return (
    <AbsoluteFill className="v-root">
      <div className="v-grain" />
      <SafeArea>
        <Stack gap={3}>
          <div>
            <div className="kicker mono">Dev composition</div>
            <div className="h2" style={{marginTop: spacing(1)}}>
              UI primitives
            </div>
          </div>

          <Grid columns={2} gap={2}>
            <Panel kicker="ui" title="Buttons / badges" tone="neutral">
              <Stack gap={1.5}>
                <UIButton label="Accept all" variant="primary" size="lg" />
                <UIButton label="Manage" variant="secondary" size="md" />
                <UIButton label="Reject" variant="ghost" size="md" />
                <div style={{display: 'flex', gap: spacing(1.25), flexWrap: 'wrap'}}>
                  <MetricBadge label="taps" value="1" tone="green" />
                  <MetricBadge label="vendors" value="300+" tone="amber" />
                  <MetricBadge label="risk" value="high" tone="red" />
                </div>
              </Stack>
            </Panel>
            <Panel kicker="ui" title="Toggles" tone="neutral">
              <Stack gap={1.25}>
                <UIToggle label="Analytics" checked />
                <UIToggle label="Marketing" checked={false} />
                <UIToggle label="Third-party vendors" checked emphasis="dim" />
              </Stack>
            </Panel>
          </Grid>

          <Panel kicker="ui" title="Browser mock" tone="blue">
            <BrowserWindow url="atlas.travel" title="Checkout" compact>
              <CookieBannerMock mode="banner" bannerProgress={1} />
            </BrowserWindow>
          </Panel>

          <CaptionLine start={0} text="This composition is only for development sanity-checks." />
        </Stack>
      </SafeArea>
    </AbsoluteFill>
  );
};

