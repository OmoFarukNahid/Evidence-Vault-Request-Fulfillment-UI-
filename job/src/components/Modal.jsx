export default function Modal({ title, isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg w-full max-w-md p-4">
        <div class="flex justify-between items-center mb-3">
          <h2 class="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} class="text-gray-500">✕</button>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}
