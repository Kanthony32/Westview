interface BadgeRowProps {
  badges: string[];
}

export default function BadgeRow({ badges }: BadgeRowProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {badges.map((badge) => (
        <span
          key={badge}
          className="inline-flex items-center px-3.5 py-1.5 text-xs font-semibold text-navy bg-cream border border-cream-dark rounded-full"
        >
          {badge}
        </span>
      ))}
    </div>
  );
}
