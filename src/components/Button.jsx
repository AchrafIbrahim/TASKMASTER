const base =
  "inline-flex items-center justify-center " +
  "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "disabled:opacity-50 disabled:pointer-events-none " +
  "min-h-12 w-fit h-full px-4 py-3 rounded-[10px] text-body-medium cursor-pointer " +
  "md:min-h-11";

const variants = {
  primary: "bg-semantic-neutral text-neutral-white hover:bg-semantic-neutral-hover active:bg-semantic-neutral-active focus-visible:outline",
  danger: "bg-semantic-error text-neutral-white hover:bg-semantic-error-hover active:bg-semantic-error-active focus-visible:outline",
};

export function Button({ variant = "primary", className = "", children, ...props }) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
