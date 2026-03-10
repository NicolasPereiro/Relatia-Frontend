import type { Contact } from "../models/contact";
import { useState } from "react";

interface ClientContactUpdateModalProps {
    contact: Contact;
    isOpen: boolean;
    onClose: (action: "cancel" | "update") => void;
    onUpdate: (updatedContact: Partial<Contact>) => void;
}

const ClientContactUpdateModal: React.FC<ClientContactUpdateModalProps> = ({
                                                                               contact,
                                                                               isOpen,
                                                                               onClose,
                                                                               onUpdate
                                                                           }) => {
    const [name, setName] = useState(contact.name);
    const [position, setPosition] = useState(contact.position);
    const [email, setEmail] = useState(contact.email);
    const [phone, setPhone] = useState(contact.phone);
    const [address, setAddress] = useState(contact.address);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdate({
            id: contact.id,
            clientId: contact.clientId,
            name,
            position,
            email,
            phone,
            address
        });
        onClose("update");
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
            <div className="bg-gray-900 rounded-2xl p-7 w-full max-w-md border border-gray-700 shadow-2xl animate-fade-in">
                <h2 className="text-2xl font-bold mb-6 text-blue-300 text-center">Update Contact</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Name
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                            required
                        />
                    </label>
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Position
                        <input
                            type="text"
                            value={position}
                            onChange={e => setPosition(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                            required
                        />
                    </label>
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Email
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                            required
                        />
                    </label>
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Phone
                        <input
                            type="text"
                            value={phone}
                            onChange={e => setPhone(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 mt-1 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                            required
                        />
                    </label>
                    <label className="block text-gray-200 text-sm font-semibold mb-1">Address
                        <input
                            type="text"
                            value={address}
                            onChange={e => setAddress(e.target.value)}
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

export default ClientContactUpdateModal;
