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
            className={`pill has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-500 ${
              checked ? "pill-on" : "pill-off"
            }`}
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
            {o.label}
          </label>
        );
      })}
    </div>
  );
}
