"use client";

interface FilterChipsProps {
  filters: string[];
  active: string;
  onSelect: (filter: string) => void;
}

export default function FilterChips({
  filters,
  active,
  onSelect,
}: FilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-10">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onSelect(filter)}
          className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
            active === filter
              ? "bg-navy text-cream shadow-sm"
              : "bg-gray-100 text-smoke hover:bg-navy/5 hover:text-navy"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
