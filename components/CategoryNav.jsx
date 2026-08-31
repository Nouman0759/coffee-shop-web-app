/**
 * Presentational tab bar — takes its state from a parent instead of owning
 * any itself. It's rendered inside Shop.jsx (a client component), so it
 * doesn't need its own "use client" directive: any component imported
 * into a client component's tree is bundled for the client automatically.
 */
export default function CategoryNav({ categories, selected, onSelect }) {
  return (
    <nav className="border-b border-gray-200">
      <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-5 px-5 py-4 font-body text-sm text-brand-gray sm:gap-10 sm:py-6">
        {categories.map((c) => (
          <li key={c}>
            <button
              type="button"
              onClick={() => onSelect(c)}
              className={`cursor-pointer pb-1 transition hover:text-brand-brown ${
                c === selected
                  ? "border-b-2 border-brand-brown text-brand-brown"
                  : ""
              }`}
            >
              {c}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
