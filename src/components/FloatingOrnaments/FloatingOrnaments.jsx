import './FloatingOrnaments.scss';

const ornaments = [
  { symbol: '₸', top: '12%', left: '8%', delay: 0, size: 'lg' },
  { symbol: '%', top: '25%', right: '12%', delay: 1.5, size: 'md' },
  { symbol: '∑', top: '55%', left: '5%', delay: 3, size: 'sm' },
  { symbol: '₸', top: '70%', right: '8%', delay: 2, size: 'md' },
  { symbol: '◈', top: '40%', right: '5%', delay: 4, size: 'sm' },
  { symbol: '▲', top: '85%', left: '15%', delay: 0.5, size: 'sm' },
];

const chartBars = [
  { height: 40, left: '18%', top: '30%', delay: 0 },
  { height: 65, left: '20%', top: '28%', delay: 0.3 },
  { height: 50, left: '22%', top: '29%', delay: 0.6 },
  { height: 80, right: '20%', top: '60%', delay: 1 },
  { height: 55, right: '22%', top: '62%', delay: 1.3 },
  { height: 70, right: '18%', top: '61%', delay: 1.6 },
];

export function FloatingOrnaments({ variant = 'light' }) {
  return (
    <div className={`floating-ornaments floating-ornaments--${variant}`} aria-hidden="true">
      {ornaments.map((item, i) => (
        <span
          key={i}
          className={`floating-ornaments__symbol floating-ornaments__symbol--${item.size}`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.symbol}
        </span>
      ))}

      {chartBars.map((bar, i) => (
        <span
          key={`bar-${i}`}
          className="floating-ornaments__bar"
          style={{
            height: bar.height,
            top: bar.top,
            left: bar.left,
            right: bar.right,
            animationDelay: `${bar.delay}s`,
          }}
        />
      ))}

      <svg className="floating-ornaments__ring" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 6" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
      </svg>
    </div>
  );
}
