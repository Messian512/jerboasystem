import './styles.css';
import { ReactComponent as LogoSvg } from '../../assets/image/logo.svg';

type IconName = 'logo' | 'logo2';

const ICONS: Record<IconName, { Component: React.FunctionComponent<React.SVGProps<SVGSVGElement>>; aspect: number }> = {
  logo: { Component: LogoSvg, aspect: 851 / 1000 },
  logo2: { Component: LogoSvg, aspect: 851 / 1000 },
};

type IconProps = {
  /** Icon name */
  name: IconName;
  /** Explicit width in pixels */
  width?: number;
  /** Explicit height in pixels */
  height?: number;
  /** Optional className to override styles */
  className?: string;
  /** Accessible label */
  ariaLabel?: string;
  /** CSS color (sets currentColor) */
  color?: string;
};

function Icon({ name, width, height, className, ariaLabel, color }: IconProps) {
  const { Component, aspect } = ICONS[name];
  const DEFAULT_COLOR: Record<IconName, string> = {
    logo: '#000000', // black
    logo2: '#ffffff', // red
  };

  let computedWidth = width;
  let computedHeight = height;
  if (computedWidth != null && computedHeight == null) computedHeight = computedWidth / aspect;
  else if (computedHeight != null && computedWidth == null) computedWidth = computedHeight * aspect;

  const style: React.CSSProperties = {};
  style.color = color ?? DEFAULT_COLOR[name];
  if (computedWidth != null) style.width = computedWidth;
  if (computedHeight != null) style.height = computedHeight;

  const cls = className ? `Icon ${className}` : 'Icon';
  return <Component className={cls} aria-label={ariaLabel} style={style} />;
}

export default Icon;


