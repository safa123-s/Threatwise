import { AGE_GROUPS } from '../services/mockData';

export default function AgeGroupBadge({ ageGroupId }) {
  const group = AGE_GROUPS.find((g) => g.id === ageGroupId) || AGE_GROUPS[2];

  return (
    <span
      className="badge"
      style={{
        color: group.colorVar,
        background: group.bgVar,
        borderColor: '#1e1b18',
      }}
    >
      Age {group.label} · {group.style}
    </span>
  );
}
