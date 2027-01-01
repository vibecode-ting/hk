interface Option {
  value: string;
  label: string;
}

interface Props {
  type: "checkbox" | "radio";
  name: string;
  options: Option[];
  /** Selected values (checkbox) or a single value (radio). */
  value: string[] | string;
  onChange: (next: string[] | string) => void;
}

/** Accessible pill-styled checkbox / radio group (native inputs, visually hidden). */
export function PillGroup({ type, name, options, value, onChange }: Props) {
  const selected = Array.isArray(value) ? value : value ? [value] : [];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const checked = selected.includes(o.value);
        return (
          <label
            key={o.value}
            className={`choice-pill ${checked ? "choice-pill--on" : ""}`}
          >
            <input
              type={type}
              name={name}
              value={o.value}
              checked={checked}
              className="sr-only"
              onChange={() => {
                if (type === "radio") onChange(o.value);
                else onChange(checked ? selected.filter((v) => v !== o.value) : [...selected, o.value]);
              }}
            />
            <span>{o.label}</span>
          </label>
        );
      })}
    </div>
  );
}
