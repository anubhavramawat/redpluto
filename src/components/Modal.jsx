import React from "react";

export default function Modal({ message, onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-white/30 backdrop-blur-sm bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-lg w-96 text-center">
        <p className="text-lg mb-4">{message}</p>
        <div className="flex justify-center gap-4">
          {onConfirm ? (
            <>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded"
                onClick={onConfirm}
              >
                Yes
              </button>
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded"
                onClick={onClose}
              >
                No
              </button>
            </>
          ) : (
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded"
              onClick={onClose}
            >
              OK
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
