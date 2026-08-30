import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "ghost";
    size?: "default" | "compact" | "icon";
};

const variantClasses = {
    primary:
        "bg-[var(--foreground)] text-[var(--background)] shadow-[0_1px_0_rgba(255,255,255,0.12)_inset] hover:opacity-88 active:scale-[0.985]",
    ghost:
        "text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--foreground)] active:scale-[0.985]",
};

const sizeClasses = {
    default: "h-11 px-5 text-sm",
    compact: "h-9 px-3.5 text-[13px]",
    icon: "size-9",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className = "",
            variant = "primary",
            size = "default",
            type = "button",
            ...props
        },
        ref,
    ) => (
        <button
            ref={ref}
            type={type}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,opacity,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-45 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
            {...props}
        />
    ),
);
Button.displayName = "Button";

export { Button };
export type { ButtonProps };
