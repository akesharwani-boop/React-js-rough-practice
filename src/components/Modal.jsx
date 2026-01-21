function Modal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      
      {/* Background overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      ></div>

      {/* Modal box */}
      <div className="relative bg-white p-6 w-96 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">
          Modal Title
        </h2>

        <p className="text-gray-600 mb-4">
          This is modal component example
        </p>

        <button
          onClick={onClose}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;
