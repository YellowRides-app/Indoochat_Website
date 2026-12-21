import React from 'react';
import clsx from 'clsx';

/**
 * A realistic modern phone: metal rim, black bezel, rounded screen, Dynamic Island,
 * side buttons, status bar and home indicator. Every phone mockup on the site uses it
 * so they all look like the same device.
 *
 * Every phone is the same size with real phone proportions (body about 1 : 2.06, i.e. a
 * 19.5:9 screen), so none look stretched or squat. Use `className` only for placement or
 * transforms; style the screen (background, padding, flex layout) with `screenClassName`.
 */
interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
  /** Screen background (it also shows behind the status bar). */
  screenClassName?: string;
  /** Layout of the area below the status bar: padding, flex alignment, etc. */
  contentClassName?: string;
  style?: React.CSSProperties;
  /** Status bar text colour: 'light' on dark screens, 'dark' on light ones; false if the screen draws its own. */
  statusBar?: 'light' | 'dark' | false;
  /** Background behind the status bar, e.g. the app header colour. Transparent by default. */
  statusBarClassName?: string;
  time?: string;
  homeIndicator?: 'light' | 'dark' | false;
}

const StatusIcons = () => (
  <span className="flex items-center gap-[5px]" aria-hidden>
    {/* cellular */}
    <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
      <rect x="0" y="7" width="3" height="4" rx="0.8" />
      <rect x="4.5" y="5" width="3" height="6" rx="0.8" />
      <rect x="9" y="2.5" width="3" height="8.5" rx="0.8" />
      <rect x="13.5" y="0" width="3" height="11" rx="0.8" />
    </svg>
    {/* wi-fi */}
    <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
      <path d="M7.5 2.2c2.1 0 4 .8 5.5 2.1l1.1-1.2A9.6 9.6 0 0 0 7.5.5 9.6 9.6 0 0 0 .9 3.1L2 4.3a8 8 0 0 1 5.5-2.1Z" />
      <path d="M7.5 5.4c1.2 0 2.3.4 3.2 1.2l1.1-1.2a6.4 6.4 0 0 0-8.6 0l1.1 1.2a4.8 4.8 0 0 1 3.2-1.2Z" />
      <path d="M7.5 8.4 9.4 6.9a2.9 2.9 0 0 0-3.8 0l1.9 1.5Z" transform="translate(0 1.4)" />
    </svg>
    {/* battery */}
    <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
      <rect x="0.5" y="0.5" width="21" height="11" rx="3.2" stroke="currentColor" opacity="0.4" />
      <rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" />
      <path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" fill="currentColor" opacity="0.45" />
    </svg>
  </span>
);

const sideButton = 'absolute w-[3px] bg-gradient-to-b from-[#4a505e] via-[#2c3039] to-[#4a505e]';

// The screen is laid out at a real phone's width (360 dp, the common Android width)
// and scaled into the frame, so text, bubbles and bars keep true phone proportions
// instead of web-page sizes squeezed into a small box. 270px of glass / 360dp = 0.75.
const SCREEN_DP = 360;
const SCALE = 0.75;

const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  className,
  screenClassName,
  contentClassName,
  style,
  statusBar = 'dark',
  statusBarClassName,
  time = '9:41',
  homeIndicator,
}) => {
  const indicator = homeIndicator ?? (statusBar === 'light' ? 'light' : 'dark');
  return (
    <div
      className={clsx(
        // fixed size: 290px wide, body ratio 1 : 2.06 (19.5:9 screen) — same on every page
        'relative flex flex-col shrink-0 w-[290px] aspect-[100/206] rounded-[3.1rem] bg-[#07080b] p-[10px]',
        // metal rim + soft drop shadow
        'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_0_0_2px_#30343e,0_0_0_3.5px_#15171c,0_40px_70px_-25px_rgba(15,23,42,0.55)]',
        className,
      )}
      style={style}
    >
      {/* Hardware buttons */}
      <span aria-hidden className={clsx(sideButton, '-left-[5.5px] top-[16%] h-[4.5%] rounded-l-[2px]')} />
      <span aria-hidden className={clsx(sideButton, '-left-[5.5px] top-[24%] h-[8.5%] rounded-l-[2px]')} />
      <span aria-hidden className={clsx(sideButton, '-left-[5.5px] top-[35%] h-[8.5%] rounded-l-[2px]')} />
      <span aria-hidden className={clsx(sideButton, '-right-[5.5px] top-[26%] h-[13%] rounded-r-[2px]')} />

      {/* Glass */}
      <div className="relative isolate min-h-0 flex-1 overflow-hidden rounded-[2.4rem] bg-black">
        {/* Screen, in phone dp */}
        <div
          className={clsx('absolute left-0 top-0 flex origin-top-left flex-col overflow-hidden', screenClassName)}
          style={{ width: SCREEN_DP, height: `${100 / SCALE}%`, transform: `scale(${SCALE})` }}
        >
          {statusBar && (
            <div
              className={clsx(
                'relative z-40 flex h-[46px] shrink-0 items-center justify-between pl-8 pr-6 pt-[4px] text-[15px] font-semibold tracking-tight',
                statusBar === 'light' ? 'text-white' : 'text-slate-900',
                statusBarClassName,
              )}
            >
              <span>{time}</span>
              <StatusIcons />
            </div>
          )}

          {contentClassName ? (
            <div className={clsx('relative flex min-h-0 flex-1 flex-col', contentClassName)}>{children}</div>
          ) : (
            children
          )}

          {/* Dynamic Island */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[11px] z-50 flex h-[30px] w-[104px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[11px]"
          >
            <span className="h-[9px] w-[9px] rounded-full bg-[#141a2a] ring-1 ring-[#1f2638]" />
          </div>

          {indicator && (
            <div
              aria-hidden
              className={clsx(
                'pointer-events-none absolute bottom-[8px] left-1/2 z-50 h-[5px] w-[124px] -translate-x-1/2 rounded-full',
                indicator === 'light' ? 'bg-white/85' : 'bg-slate-900/80',
              )}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PhoneFrame;
