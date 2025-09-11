import { createContext, forwardRef, InputHTMLAttributes, PropsWithChildren, useContext } from "react";
import { cn } from "@/lib/cn";

type RadioGroupContextType = {
  name?: string;
  value?: string;
  onChange?: (val: string) => void;
};

const RadioGroupContext = createContext<RadioGroupContextType | null>(null);

export function RadioGroup({ name, value, onChange, className, children }: PropsWithChildren<{ name?: string; value?: string; onChange?: (val: string) => void; className?: string }>) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <RadioGroupContext.Provider value={{ name, value, onChange }}>
        {children}
      </RadioGroupContext.Provider>
    </div>
  );
}

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  value: string;
  onChange?: (val: string) => void;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(({ className, value, onChange, ...props }, ref) => {
  const ctx = useContext(RadioGroupContext);
  const checked = ctx?.value !== undefined ? ctx.value === value : props.checked;
  const name = ctx?.name ?? props.name;
  const handleChange = () => {
    ctx?.onChange?.(value);
    onChange?.(value);
  };
  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <input
        ref={ref}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={handleChange}
        className={cn("h-4 w-4 rounded-full border border-black/20 text-[var(--accent)] focus:ring-[var(--accent)] bg-white/80 dark:bg-white/10", className)}
        {...props}
      />
      <span>{props.children}</span>
    </label>
  );
});

Radio.displayName = "Radio";

export default Radio;


