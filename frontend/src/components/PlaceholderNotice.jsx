import { Info, AlertTriangle, ShieldAlert } from 'lucide-react';

export default function PlaceholderNotice({ variant = 'info', title, children }) {
  const Icon =
    variant === 'warning' ? AlertTriangle : variant === 'teal' ? ShieldAlert : Info;

  return (
    <div className={`notice-banner notice-${variant}`} role="note">
      <Icon size={18} />
      <div>
        {title && (
          <strong style={{ display: 'block', marginBottom: '0.15rem' }}>{title}</strong>
        )}
        <span>{children}</span>
      </div>
    </div>
  );
}
