"use client";

type Props = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

export default function SelectField({ label, value, options, onChange }: Props) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-muted sm:text-xs sm:tracking-[0.16em]">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full min-w-0 truncate rounded-2xl border border-line bg-black/45 px-3 text-sm font-semibold text-white outline-none transition focus:border-zetech focus:shadow-[0_0_0_4px_rgba(0,200,83,0.08)]"
      >
        <option value="All" className="bg-ink text-white">
          All
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="bg-ink text-white">
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
