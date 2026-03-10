import type { Deal } from "../models/deal";
import { useState } from "react";
import type { UpdateDeal } from "../models/updateDeal.ts";

interface ClientDealUpdateModalProps {
    deal: Deal;
    isOpen: boolean;
    onClose: (action: "cancel" | "update") => void;
    onUpdate: (updatedDeal: UpdateDeal) => void;
}

const ClientDealUpdateModal: React.FC<ClientDealUpdateModalProps> = ({
                                                                         deal,
                                                                         isOpen,
                                                                         onClose,
                                                                         onUpdate
                                                                     }) => {
    const [stage] = useState(deal.stage);
    const [toStage, setToStage] = useState<Deal["stage"]>(deal.stage);
    const [changeDescription, setDescription] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdate({
            changeDescription,
            toStage
        });
        onClose("update");
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
            <div className="bg-gray-900 rounded-2xl p-7 w-full max-w-md border border-gray-700 shadow-2xl animate-fade-in">
                <h2 className="text-2xl font-bold mb-6 text-blue-300 text-center">Update Deal</h2>
                <div className="text-xs text-gray-400 text-center mb-4">
                    {new Date().toLocaleString(undefined, {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                        hour12: false,
                        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
                    })}
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Current Stage
                        <input
                            type="text"
                            value={stage}
                            readOnly
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                        />
                    </label>
                    <label className="block text-gray-200 text-sm font-semibold mb-1">To Stage
                        <select
                            value={toStage}
                            onChange={e => setToStage(e.target.value as Deal["stage"])}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                        >
                            {["Preparation", "Presentation", "Negotiation", "Sale", "NoSale"].map((stageOption, idx) => (
                                <option key={idx} value={stageOption} className="bg-gray-900 text-gray-100">
                                    {stageOption}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Description
                        <textarea
                            value={changeDescription}
                            onChange={e => setDescription(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                            required
                        />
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
                            Update
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ClientDealUpdateModal;
