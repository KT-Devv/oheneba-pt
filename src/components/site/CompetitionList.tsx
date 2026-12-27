import { competitions } from '@/data/portfolio';

export function CompetitionList() {
  return (
    <ul className="border-t-2 border-ink">
      {competitions.map((c) => (
        <li key={c.year + c.name} className="grid grid-cols-[4.5rem_1fr] gap-x-4 border-b border-rule py-5 md:grid-cols-[7rem_1fr_1fr]">
          <span className="font-semibold tabular-nums text-accent">{c.year}</span>
          <span className="font-semibold">{c.name}</span>
          <span className="col-start-2 text-muted md:col-start-3">{c.detail}</span>
        </li>
      ))}
    </ul>
  );
}
