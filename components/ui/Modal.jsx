"use client";

/**
 * <Modal open={open} onClose={() => setOpen(false)} title="Sign in">
 *   ...content...
 * </Modal>
 */
export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          {title && (
            <h3 className="font-display text-xl text-brand-dark">{title}</h3>
          )}
          <button
            aria-label="Close"
            onClick={onClose}
            className="text-brand-gray hover:text-brand-dark"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
