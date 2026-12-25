import { CheckCircle2, Unlock, Lock } from 'lucide-react';

export default function StatusBadge({ status }) {
  if (status === 'completed') {
    return (
      <span className="badge badge-success">
        <CheckCircle2 size={13} />
        Completed
      </span>
    );
  }
  if (status === 'unlocked') {
    return (
      <span className="badge badge-primary">
        <Unlock size={13} />
        Unlocked
      </span>
    );
  }
  return (
    <span className="badge badge-locked">
      <Lock size={13} />
      Locked
    </span>
  );
}
