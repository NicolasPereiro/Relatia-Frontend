import React, { useState } from "react";
import type { Client } from "../models/client";

interface ClientUpdateModalProps {
    client: Client;
    isOpen: boolean;
    onClose: (action: "cancel" | "update") => void;
    onUpdate: (updatedClient: Client) => void;
}

const ClientUpdateModal: React.FC<ClientUpdateModalProps> = ({
                                                                 client,
                                                                 isOpen,
                                                                 onClose,
                                                                 onUpdate
                                                             }) => {
    const [name, setName] = useState(client.name);
    const [industry, setIndustry] = useState(client.industry);
    const [address, setAddress] = useState(client.address);
    const [employeeCount, setEmployeeCount] = useState(client.employeeCount);
    const [website, setWebsite] = useState(client.website);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdate({
            ...client,
            name,
            industry,
            address,
            employeeCount,
            website
        });
        onClose("update");
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-gray-900 rounded-lg p-6 w-full max-w-md shadow-lg">
            <h2 className="text-lg font-semibold mb-4 text-white">Update Client</h2>
            <form onSubmit={handleSubmit}>
            <label className="block mb-2 text-blue-400 font-medium">
            Name
            <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full border border-gray-700 rounded px-2 py-1 mt-1 bg-gray-800 text-white transition-all duration-200 focus:border-blue-500 focus:bg-gray-700 focus:scale-105"
                required
            />
            </label>
            <label className="block mb-2 text-blue-400 font-medium">
            Industry
            <input
                type="text"
                value={industry}
                onChange={e => setIndustry(e.target.value)}
                className="w-full border border-gray-700 rounded px-2 py-1 mt-1 bg-gray-800 text-white transition-all duration-200 focus:border-blue-500 focus:bg-gray-700 focus:scale-105"
                required
            />
            </label>
            <label className="block mb-2 text-blue-400 font-medium">
            Address
            <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full border border-gray-700 rounded px-2 py-1 mt-1 bg-gray-800 text-white transition-all duration-200 focus:border-blue-500 focus:bg-gray-700 focus:scale-105"
                required
            />
            </label>
            <label className="block mb-2 text-blue-400 font-medium">
            Employee Count
            <input
                type="number"
                value={employeeCount}
                onChange={e => setEmployeeCount(Number(e.target.value))}
                className="w-full border border-gray-700 rounded px-2 py-1 mt-1 bg-gray-800 text-white transition-all duration-200 focus:border-blue-500 focus:bg-gray-700 focus:scale-105"
                required
            />
            </label>
            <label className="block mb-2 text-blue-400 font-medium">
            Website
            <input
                type="text"
                value={website}
                onChange={e => setWebsite(e.target.value)}
                className="w-full border border-gray-700 rounded px-2 py-1 mt-1 bg-gray-800 text-white transition-all duration-200 focus:border-blue-500 focus:bg-gray-700 focus:scale-105"
                required
            />
            </label>
            <div className="flex justify-end gap-2 mt-4">
            <button
                type="button"
                onClick={() => onClose("cancel")}
                className="px-4 py-2 rounded-lg bg-gray-700 text-gray-200 font-bold shadow-md hover:bg-red-600 hover:scale-105 transition-all duration-200"
            >
                Cancel
            </button>
            <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-700 text-white font-bold shadow-md hover:bg-green-500 hover:scale-105 transition-all duration-200"
            >
                Update
            </button>
            </div>
            </form>
            </div>
        </div>
    );
};

export default ClientUpdateModal;
