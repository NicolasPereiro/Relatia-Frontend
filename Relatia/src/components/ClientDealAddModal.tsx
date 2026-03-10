import type { Deal } from "../models/deal";
import { useState } from "react";

interface ClientDealAddModalProps {
    isOpen: boolean;
    onClose: (action: "cancel" | "add") => void;
    onAdd: (newDeal: Omit<Deal, "id" | "clientName" | "teamName" | "files" | "previousStages">) => void;
}

const stageOptions: Deal["stage"][] = [
    "Preparation",
    "Presentation",
    "Negotiation",
    "Sale",
    "NoSale"
];

const ClientDealAddModal: React.FC<ClientDealAddModalProps> = ({
                                                                   isOpen,
                                                                   onClose,
                                                                   onAdd
                                                               }) => {
    const [description, setDescription] = useState("");
    const [stage, setStage] = useState<Deal["stage"]>("Preparation");
    const [estimatedValue, setEstimatedValue] = useState<number>(0);
    const [estimatedDueDate, setEstimatedDueDate] = useState<string>("");
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setSelectedFiles(Array.from(e.target.files));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAdd({
            description,
            stage,
            estimatedValue,
            estimatedDueDate: new Date(estimatedDueDate),
            attachments: selectedFiles
        });
        onClose("add");
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
            <div className="bg-gray-900 rounded-2xl p-7 w-full max-w-md border border-gray-700 shadow-2xl animate-fade-in">
                <h2 className="text-2xl font-bold mb-6 text-blue-300 text-center">Add Deal</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Description
                        <textarea
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                            required
                        />
                    </label>
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Stage
                        <select
                            value={stage}
                            onChange={e => setStage(e.target.value as Deal["stage"])}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                        >
                            {stageOptions.map((option, idx) => (
                                <option key={idx} value={option} className="bg-gray-900 text-gray-100">
                                    {option}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Estimated Value
                        <input
                            type="number"
                            value={estimatedValue}
                            onChange={e => setEstimatedValue(Number(e.target.value))}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                            required
                        />
                    </label>
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Estimated Due Date
                        <input
                            type="date"
                            value={estimatedDueDate}
                            onChange={e => setEstimatedDueDate(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                            required
                        />
                    </label>
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Attachments
                        <input
                            type="file"
                            multiple
                            onChange={handleFileChange}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                        />
                        {selectedFiles.length > 0 && (
                            <div className="mt-2 text-xs text-gray-400">
                                {selectedFiles.length} file{selectedFiles.length > 1 ? "s" : ""} selected
                            </div>
                        )}
                    </label>
                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={() => onClose("cancel")}
                            className="px-4 py-2 rounded-lg bg-gray-700 text-gray-200 font-semibold hover:bg-gray-600 transition focus:outline-none focus:ring-2 focus:ring-gray-500"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-md"
                        >
                            Add
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ClientDealAddModal;
