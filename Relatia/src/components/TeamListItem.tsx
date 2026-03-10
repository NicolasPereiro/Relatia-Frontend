import React from "react";
import type { Team } from "../models/team.ts";

interface TeamListProps {
    team: Team;
    expanded: boolean;
    onExpand: () => void;
    onTeamsChanged: () => void;
}

const TeamListItem: React.FC<TeamListProps & {
    onEdit: (team: Team) => void;
    onDelete: (team: Team) => void;
    deleteDisabled: boolean;
}> = ({ team, expanded, onExpand, onEdit, onDelete, deleteDisabled }) => {
    return (
        <div
            className={`bg-gray-800 border border-gray-700 rounded px-3 py-2 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-lg hover:border-blue-500
        ${expanded ? "scale-105 border-blue-500" : ""}`}
            onClick={onExpand}
            style={{ minHeight: "44px", width: "100%", position: 'relative' }}
        >
            <div className="flex justify-between items-center">
                <div>
                    <div className="font-semibold text-gray-100 text-base">{team.name}</div>
                </div>
                <span
                    className={`text-blue-400 text-lg ${expanded ? "rotate-90" : ""}`}
                >
                    ▶
                </span>
            </div>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out`}
                style={{
                    maxHeight: expanded ? "200px" : "0",
                    opacity: expanded ? 1 : 0,
                    marginTop: expanded ? "12px" : "0",
                }}
            >
                {expanded && (
                    <>
                        <div className="border-t border-gray-700 pt-2 text-gray-300 text-sm">
                            <div>
                                <span className="font-semibold">Description:</span> {team.description}
                            </div>
                        </div>
                        <div className="flex gap-2 mt-2">
                            <button
                                type="button"
                                className="px-2 py-1 rounded bg-blue-800 text-blue-100 text-xs font-medium shadow-sm border border-blue-700 hover:bg-blue-700 hover:text-white transition-all duration-150 focus:outline-none focus:ring-1 focus:ring-blue-400"
                                title="Edit Team"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onEdit(team);
                                }}
                            >
                                <span className="flex items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.536-6.536a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-2.828 0L9 13zm0 0V17h4" />
                                    </svg>
                                    Edit
                                </span>
                            </button>
                            <button
                                type="button"
                                className={`px-2 py-1 rounded bg-gray-800 text-gray-300 text-xs font-medium shadow-sm border border-gray-700 hover:bg-gray-700 hover:text-red-400 transition-all duration-150 focus:outline-none focus:ring-1 focus:ring-red-400 ${deleteDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                                title="Delete Team"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDelete(team);
                                }}
                                disabled={deleteDisabled}
                            >
                                <span className="flex items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    Delete
                                </span>
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default TeamListItem;
