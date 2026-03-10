import React from "react";
import { MdInfoOutline } from "react-icons/md";

interface PopUpMessageProps {
  message: string;
  onClose?: () => void;
}

const PopUpMessage: React.FC<PopUpMessageProps> = ({ message, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-60">
      <div className="bg-gradient-to-br from-blue-700 to-black border border-blue-700 rounded-xl shadow-2xl px-10 py-8 text-center text-gray-100 max-w-2xl w-full animate-fade-in">
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center justify-center mb-4">
        <MdInfoOutline className="w-10 h-10 text-blue-400 mr-2" />
        </div>
        <div className="mb-2 text-xl font-bold tracking-wide text-blue-200 drop-shadow font-mono bg-gray-900 bg-opacity-80 rounded px-4 py-2">
        {message}
        </div>
        {onClose && (
        <button
          className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow transition focus:outline-none focus:ring-2 focus:ring-blue-400"
          onClick={onClose}
        >
          Close
        </button>
        )}
      </div>
      </div>
      <style>{`
      .animate-fade-in {
        animation: fadeIn 0.3s ease;
      }
      @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
      }
      `}</style>
    </div>
  );
};

export default PopUpMessage;
