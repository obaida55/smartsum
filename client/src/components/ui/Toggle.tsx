interface ToggleProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}

export function Toggle({
  id,
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: ToggleProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <label
        htmlFor={id}
        className="flex flex-col gap-0.5 cursor-pointer select-none"
      >
        <span className="text-sm font-medium text-text-primary">{label}</span>
        {description && (
          <span className="text-xs text-text-secondary leading-relaxed">
            {description}
          </span>
        )}
      </label>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-1 focus-visible:ring-offset-surface mt-0.5 ${
          checked
            ? 'bg-accent border-accent'
            : 'bg-surface-muted border-border'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full bg-surface transition-transform duration-150 ${
            checked
              ? 'ltr:translate-x-4 rtl:-translate-x-4'
              : 'ltr:translate-x-0.5 rtl:-translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );
}
