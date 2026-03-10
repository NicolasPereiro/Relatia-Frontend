import type { Team } from "../models/team";
import { useState } from "react";

interface TeamUpdateModalProps {
    team: Team;
    isOpen: boolean;
    onClose: (action: "cancel" | "update") => void;
    onUpdate: (updatedTeam: Partial<Team>) => void;
}

const TeamUpdateModal: React.FC<TeamUpdateModalProps> = ({
                                                                               team,
                                                                               isOpen,
                                                                               onClose,
                                                                               onUpdate
                                                                           }) => {
    const [name, setName] = useState(team.name);
    const [description, setDescription] = useState(team.description);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdate({
            id: team.id,
            name,
            description
        });
        onClose("update");
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-gray-900 rounded-lg p-6 w-full max-w-md shadow-lg relative">
                <button
                    className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition text-xl font-bold focus:outline-none"
                    onClick={() => onClose("cancel")}
                    title="Close"
                    type="button"
                    aria-label="Close"
                >
                    ×
                </button>
                <h2 className="text-lg font-semibold mb-4 text-white text-center">Update Team</h2>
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
                        Description
                        <textarea
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            className="w-full border border-gray-700 rounded px-2 py-1 mt-1 bg-gray-800 text-white transition-all duration-200 focus:border-blue-500 focus:bg-gray-700 focus:scale-105 resize-none"
                            required
                            rows={3}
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

export default TeamUpdateModal;
