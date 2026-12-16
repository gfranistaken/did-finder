interface Props {
  label: string;
  value: string | undefined;
}

export default function MetaPair({ label, value }: Props) {
  const display = !value || value === 'N/A' || value === '' ? '—' : value;
  const isEmpty = display === '—';
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {label}
      </span>
      <span
        className={`text-[13.5px] font-medium ${
          isEmpty ? 'text-slate-300 dark:text-slate-600' : 'text-slate-800 dark:text-slate-200'
        }`}
      >
        {display}
      </span>
    </div>
  );
}
