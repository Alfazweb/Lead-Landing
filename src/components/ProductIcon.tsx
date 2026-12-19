import {
  ClipboardCheck,
  Headphones,
  Network,
  Target,
  TrendingUp,
} from 'lucide-react';

export type ProductIconKey =
  | 'target'
  | 'headphones'
  | 'clipboard'
  | 'trending'
  | 'network';

interface ProductIconProps {
  name: ProductIconKey;
  variant?: 'light' | 'glass' | 'solid';
  size?: 'sm' | 'md' | 'lg';
}

const ICON_MAP = {
  target: Target,
  headphones: Headphones,
  clipboard: ClipboardCheck,
  trending: TrendingUp,
  network: Network,
};

const ICON_SIZE = {
  sm: 15,
  md: 18,
  lg: 22,
};

const BOX_SIZE = {
  sm: 26,
  md: 36,
  lg: 44,
};

const VARIANT_STYLE: Record<NonNullable<ProductIconProps['variant']>, React.CSSProperties> = {
  light: {
    background: 'linear-gradient(135deg, #eaf5fe 0%, #dbeafe 100%)',
    border: '1px solid rgba(1, 118, 211, 0.22)',
    color: '#022ac0',
  },
  solid: {
    background: 'linear-gradient(135deg, #022ac0 0%, #0176d3 100%)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    color: '#ffffff',
  },
  glass: {
    background: 'rgba(255, 255, 255, 0.14)',
    border: '1px solid rgba(255, 255, 255, 0.28)',
    color: '#08e3cc',
    backdropFilter: 'blur(8px)',
  },
};

export function ProductIcon({ name, variant = 'light', size = 'md' }: ProductIconProps) {
  const Icon = ICON_MAP[name] || Target;
  const box = BOX_SIZE[size];
  const stroke = size === 'sm' ? 2.1 : 1.9;

  return (
    <span
      aria-hidden="true"
      style={{
        width: box,
        height: box,
        borderRadius: size === 'sm' ? 8 : size === 'md' ? 10 : 12,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        ...VARIANT_STYLE[variant],
      }}
    >
      <Icon size={ICON_SIZE[size]} strokeWidth={stroke} />
    </span>
  );
}
