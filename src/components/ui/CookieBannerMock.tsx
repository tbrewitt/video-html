import React from 'react';
import {colors, radius, spacing} from '../../styles/tokens';
import {UIButton} from './UIButton';
import {UIToggle} from './UIToggle';

type Props = {
  mode: 'banner' | 'preferences' | 'overload';
  bannerProgress?: number;
  panelProgress?: number;
};

export const CookieBannerMock: React.FC<Props> = ({mode, bannerProgress = 1, panelProgress = 1}) => {
  return (
    <div style={{width: '100%', height: 1060, position: 'relative'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: spacing(3),
          background: `linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.26))`,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <div style={{fontSize: 26, letterSpacing: -0.6}}>Atlas Travel</div>
          <div className="mono" style={{fontSize: 13, color: colors.textFaint}}>
            Deals • Hotels • Flights
          </div>
        </div>

        <div style={{marginTop: spacing(3), display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: spacing(2)}}>
          <Card title="Weekend in Lisbon" meta="From $219 • free cancel" />
          <Card title="Trending" meta="12k people looking" tone="blue" />
          <Card title="City passes" meta="Skip the lines" tone="green" />
          <Card title="Member price" meta="Sign in for -12%" tone="amber" />
        </div>

        <div style={{marginTop: spacing(3), display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: spacing(2)}}>
          <SmallCard label="Explore" />
          <SmallCard label="Compare" />
          <SmallCard label="Book" />
        </div>
      </div>

      {mode === 'banner' ? <CookieBanner progress={bannerProgress} /> : null}
      {mode === 'preferences' ? <PreferencesPanel overload={false} progress={panelProgress} /> : null}
      {mode === 'overload' ? <PreferencesPanel overload progress={panelProgress} /> : null}
    </div>
  );
};

const Card: React.FC<{title: string; meta: string; tone?: 'green' | 'blue' | 'amber'}> = ({title, meta, tone}) => {
  const stripe =
    tone === 'green'
      ? 'rgba(134,239,172,0.55)'
      : tone === 'blue'
        ? 'rgba(96,165,250,0.55)'
        : tone === 'amber'
          ? 'rgba(251,191,36,0.55)'
          : 'rgba(255,255,255,0.16)';

  return (
    <div
      style={{
        borderRadius: radius.lg,
        border: '1px solid rgba(255,255,255,0.10)',
        background: 'rgba(0,0,0,0.22)',
        padding: spacing(2.25),
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${stripe}, transparent 48%)`, opacity: 0.18}} />
      <div style={{position: 'relative'}}>
        <div style={{fontSize: 18, letterSpacing: -0.35}}>{title}</div>
        <div style={{marginTop: 10, fontSize: 14, color: colors.textDim}}>{meta}</div>
      </div>
    </div>
  );
};

const SmallCard: React.FC<{label: string}> = ({label}) => {
  return (
    <div
      style={{
        borderRadius: radius.lg,
        border: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(255,255,255,0.03)',
        padding: spacing(2),
        fontSize: 15,
        color: colors.textDim,
      }}
    >
      {label}
    </div>
  );
};

const CookieBanner: React.FC<{progress: number}> = ({progress}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: spacing(2.5),
        right: spacing(2.5),
        bottom: spacing(2.5),
        transform: `translateY(${(1 - progress) * 26}px)`,
        opacity: progress,
        borderRadius: radius.xl,
        background: 'rgba(10,12,16,0.90)',
        border: '1px solid rgba(255,255,255,0.14)',
        backdropFilter: 'blur(18px)',
        padding: spacing(2.5),
        boxShadow: '0 26px 70px rgba(0,0,0,0.62)',
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', gap: spacing(2)}}>
        <div style={{flex: 1}}>
          <div style={{fontSize: 18, letterSpacing: -0.35}}>We value your privacy</div>
          <div style={{marginTop: 8, fontSize: 14, lineHeight: 1.2, color: colors.textDim}}>
            We use cookies to improve your experience and measure performance. You can manage your choices.
          </div>
        </div>
        <div style={{width: 320, display: 'flex', flexDirection: 'column', gap: spacing(1.5)}}>
          <UIButton label="Accept all" variant="primary" size="lg" rightSlot={<span className="mono">1</span>} />
          <div style={{display: 'flex', gap: spacing(1.25)}}>
            <div style={{flex: 1}}>
              <UIButton label="Manage" variant="ghost" size="md" />
            </div>
            <div style={{flex: 1}}>
              <UIButton label="Reject" variant="ghost" size="md" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PreferencesPanel: React.FC<{overload: boolean; progress: number}> = ({overload, progress}) => {
  const toggles = overload
    ? [
        'Strictly necessary',
        'Performance',
        'Personalization',
        'Analytics',
        'Marketing',
        'Social media',
        'A/B testing',
        'Heatmaps',
        'Third-party vendors',
        'Ad networks',
        'Measurement partners',
        'Content recommendations',
      ]
    : ['Performance', 'Analytics', 'Marketing', 'Third-party partners'];

  return (
    <div
      style={{
        position: 'absolute',
        inset: spacing(2.5),
        transform: `translateY(${(1 - progress) * 20}px) scale(${0.99 + progress * 0.01})`,
        opacity: progress,
        borderRadius: radius.xl,
        background: 'rgba(10,12,16,0.92)',
        border: '1px solid rgba(255,255,255,0.14)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 26px 70px rgba(0,0,0,0.64)',
        overflow: 'hidden',
      }}
    >
      <div style={{padding: spacing(3), borderBottom: '1px solid rgba(255,255,255,0.10)'}}>
        <div style={{fontSize: 22, letterSpacing: -0.5}}>Cookie preferences</div>
        <div style={{marginTop: 10, fontSize: 14, lineHeight: 1.2, color: colors.textDim}}>
          {overload ? 'Vendors, categories, exceptions — everything at once.' : 'You can opt out, but it takes steps.'}
        </div>
      </div>

      <div style={{padding: spacing(3), display: 'grid', gridTemplateColumns: '1fr', gap: spacing(1.5)}}>
        {toggles.map((t, i) => (
          <UIToggle key={t} label={t} checked={i < (overload ? 8 : 2)} emphasis={i > 7 ? 'dim' : 'normal'} />
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          padding: spacing(3),
          borderTop: '1px solid rgba(255,255,255,0.10)',
          background: 'linear-gradient(180deg, rgba(10,12,16,0.62), rgba(10,12,16,0.92))',
          display: 'flex',
          gap: spacing(1.5),
        }}
      >
        <div style={{flex: 1}}>
          <UIButton label="Save preferences" variant="secondary" size="lg" />
        </div>
        <div style={{width: 250}}>
          <UIButton label="Accept all" variant="primary" size="lg" />
        </div>
      </div>
    </div>
  );
};
