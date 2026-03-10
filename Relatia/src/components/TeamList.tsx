import type { Team } from "../models/team.ts";
import { useState } from "react";
import MessageAlert from "./MessageAlert";
import TeamListItem from "./TeamListItem";

interface Props {
    teams: Team[];
    loading: boolean;
    onTeamsChanged: () => void;
    onEdit: (team: Team) => void;
    onDelete: (team: Team) => void;
    deleteDisabledMap: { [teamId: string]: boolean };
}

const PAGE_SIZE = 7;

function TeamList({ teams, loading, onTeamsChanged, onEdit, onDelete, deleteDisabledMap }: Props) {
    const [page, setPage] = useState(1);
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
    const [alert, ] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);

    const totalPages = Math.ceil(teams.length / PAGE_SIZE);
    const startIdx = (page - 1) * PAGE_SIZE;
    const currentTeams = teams.slice(startIdx, startIdx + PAGE_SIZE);

    const handleExpand = (idx: number) => {
        setExpandedIndex(expandedIndex === idx ? null : idx);
    };

    return (
        <div className="w-full max-w-3xl flex flex-col bg-gray-900 rounded shadow-lg border border-gray-700 p-8 min-h-[500px] relative">
            <h2 className="text-2xl font-bold text-gray-100 mb-6 text-center">Teams</h2>
            {loading && <div className="text-gray-400 text-center">Loading...</div>}
            <div className="flex flex-col gap-4">
                {currentTeams.map((team, idx) => (
                    <TeamListItem
                        key={team.id}
                        team={team}
                        expanded={expandedIndex === idx}
                        onExpand={() => handleExpand(idx)}
                        onTeamsChanged={onTeamsChanged}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        deleteDisabled={!!deleteDisabledMap[team.id]}
                    />
                ))}
                {!loading && teams.length === 0 && (
                    <div className="text-gray-400 text-center">No teams found.</div>
                )}
            </div>
            {totalPages > 1 && (
                <div className="flex justify-center items-center mt-6 gap-2">
                    <button
                        className="px-3 py-1 rounded bg-gray-800 text-gray-200 border border-gray-700 hover:bg-blue-700 hover:text-white transition"
                        disabled={page === 1}
                        onClick={() => {
                            setPage(page - 1);
                            setExpandedIndex(null);
                        }}
                    >
                        Prev
                    </button>
                    <span className="text-gray-300 mx-2">
                        {page} / {totalPages}
                    </span>
                    <button
                        className="px-3 py-1 rounded bg-gray-800 text-gray-200 border border-gray-700 hover:bg-blue-700 hover:text-white transition"
                        disabled={page === totalPages}
                        onClick={() => {
                            setPage(page + 1);
                            setExpandedIndex(null);
                        }}
                    >
                        Next
                    </button>
                </div>
            )}
            {alert && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md z-50">
                    <MessageAlert description={alert.description} severity={alert.severity} />
                </div>
            )}
        </div>
    );
}

export default TeamList;