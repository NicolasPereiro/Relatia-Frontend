import React from "react";

interface ConfirmationMessageProps {
    message: string;
    isOpen: boolean;
    onRespond: (response: boolean) => void;
}

const ConfirmationMessage: React.FC<ConfirmationMessageProps> = ({
    message,
    isOpen,
    onRespond
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <div className="bg-gray-900 rounded-lg p-6 shadow-lg max-w-sm w-full text-center border border-gray-800">
                <p className="text-gray-100 mb-4">{message}</p>
                <div className="flex justify-center gap-2">
                    <button
                        onClick={() => onRespond(true)}
                        className="px-5 py-2 font-semibold bg-blue-700 text-white rounded-lg shadow transition-all duration-200 ease-in-out hover:bg-blue-800 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        OK
                    </button>
                    <button
                        onClick={() => onRespond(false)}
                        className="px-5 py-2 font-semibold bg-gray-800 text-gray-200 rounded-lg shadow transition-all duration-200 ease-in-out hover:bg-gray-700 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-500"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationMessage;
