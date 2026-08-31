/**
 * <Input label="Email" type="email" name="email" value={v} onChange={fn} />
 */
export default function Input({ label, id, className = "", ...props }) {
  const inputId = id || props.name;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="font-body text-sm text-brand-dark">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`rounded-lg border border-gray-300 px-4 py-2.5 font-body text-sm text-brand-dark outline-none focus:border-brand-brown ${className}`}
        {...props}
      />
    </div>
  );
}
