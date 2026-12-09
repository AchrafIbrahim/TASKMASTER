const base =
  "max-w-90 md:max-w-120 w-full min-h-12 md:min-h-11  h-full text-left px-4 py-3 rounded-[10px] " +
  "border-neutral-black border-[0.5px] text-neutral-black disabled:border-neutral-black-light-active disabled:opacity-60 " +
  "focus:border-neutral-black transition-colors";

export function InputField({ className = "", error = false, ...props }) {
  return <input className={`${base} ${error ? "border-semantic-error focus:border-semantic-error" : ""} ${className}`} aria-invalid={error || undefined} {...props} />;
}
