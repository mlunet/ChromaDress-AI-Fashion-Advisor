import { useId } from "react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function NameField({ value, onChange }: Props) {
  const inputId = useId();
  const hintId = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-[1.1875rem] font-extrabold">
        Name
      </label>
      <p id={hintId} className="text-[0.8125rem] text-muted">
        Optional. Shown as the title.
      </p>
      <input
        id={inputId}
        name="name"
        type="text"
        maxLength={40}
        autoComplete="off"
        enterKeyHint="done"
        placeholder="e.g. Work trousers"
        aria-describedby={hintId}
        // defaultValue keeps the text when React resets the form.
        defaultValue={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          // "Done" on the phone keyboard closes it instead of saving.
          if (event.key === "Enter") {
            event.preventDefault();
            event.currentTarget.blur();
          }
        }}
        className="field"
      />
    </div>
  );
}
