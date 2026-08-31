import Link from "next/link";

const base =
  "font-ui transition hover:opacity-90 inline-flex items-center justify-center disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  solid: "rounded-full bg-brand-brown text-white",
  link: "text-white underline underline-offset-4 hover:opacity-80",
};

const sizes = {
  md: "px-6 py-2.5 text-sm sm:px-8 sm:py-3",
  sm: "px-5 py-2 text-xs",
};

/**
 * <Button>Shop Now</Button>
 * <Button variant="link" href="#products">Learn More →</Button>
 * <Button size="sm" onClick={...}>Add</Button>
 */
export default function Button({
  children,
  variant = "solid",
  size = "md",
  href,
  className = "",
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${
    variant === "link" ? "" : sizes[size]
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
