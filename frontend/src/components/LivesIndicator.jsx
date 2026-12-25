import { Heart } from 'lucide-react';

/**
 * Displays the daily remaining lives out of 5 with playful bouncing hearts.
 * Pure UI component — actual deduction/reset rules will live on the backend.
 */
export default function LivesIndicator({ current = 5, max = 5, compact = false }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '0.26rem' : '0.32rem',
      }}
      title={`${current} of ${max} daily lives remaining (preview state)`}
      aria-label={`${current} of ${max} daily lives remaining`}
    >
      {compact ? (
        <>
          <Heart
            size={16}
            fill="#fb7185"
            color="#1e1b18"
            strokeWidth={2.2}
            style={{ animation: 'heartBeat 2.4s ease-in-out infinite' }}
          />
          <span
            className="tabular-nums"
            style={{ fontSize: '0.84rem', fontWeight: 800, color: '#1e1b18' }}
          >
            {current}/{max}
          </span>
        </>
      ) : (
        <>
          {Array.from({ length: max }, (_, idx) => {
            const filled = idx < current;
            return (
              <Heart
                key={idx}
                size={21}
                fill={filled ? '#fb7185' : '#ece5da'}
                color="#1e1b18"
                strokeWidth={2.2}
                style={
                  filled
                    ? {
                        animation: `heartBeat 2.8s ease-in-out ${idx * 0.16}s infinite`,
                      }
                    : undefined
                }
              />
            );
          })}
          <span
            className="tabular-nums"
            style={{
              marginLeft: '0.28rem',
              fontSize: '0.92rem',
              fontWeight: 800,
              color: '#1e1b18',
            }}
          >
            {current}/{max}
          </span>
        </>
      )}
    </div>
  );
}
