
import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function AuthInput({
  label,
  icon: Icon,
  type = "text",
  ...props
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  const isPassword = type === "password";

  let inputType = type;

  if (isPassword && visible) {
    inputType = "text";
  }

  return (
    <div className="space-y-2">

      <label
        htmlFor={id}
        className="block text-sm font-medium text-foreground"
      >
        {label}
      </label>

      <div className="group relative">

        {Icon && (
          <Icon
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted transition group-focus-within:text-primary"
          />
        )}

        <input
          {...props}
          id={id}
          type={inputType}
          className={`
            h-13 w-full rounded-xl
            border border-border bg-surface
            text-sm text-foreground
            placeholder:text-zinc-600
            outline-none transition
            focus:border-primary/60
            focus:ring-2 focus:ring-primary/10
            ${Icon ? "pl-12" : "pl-4"}
            ${isPassword ? "pr-12" : "pr-4"}
          `}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={
              visible ? "Hide password" : "Show password"
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
          >
            {visible ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        )}

      </div>

    </div>
  );
}
