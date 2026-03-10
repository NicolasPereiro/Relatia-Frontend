import { useState, useEffect } from "react";
import { getLogEntries } from "../services/auditService";

const ACTION_TYPES = [
    { value: "", label: "All Actions" },
    { value: "CompanyCreated", label: "CompanyCreated" },
    { value: "UserRegistered", label: "UserRegistered" },
];

interface AuditLogEntry {
    id: string;
    timestamp: string;
    userName: string;
    event: string;
    details: string;
}

const PAGE_SIZE = 10;

function AuditLog() {
    const [loading, setLoading] = useState(false);
    const [entries, setEntries] = useState<AuditLogEntry[]>([]);
    const [searchUser, setSearchUser] = useState("");
    const [actionType, setActionType] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [page, setPage] = useState(0);

    useEffect(() => {
        fetchEntries();
    }, []);

    useEffect(() => {
        setPage(0);
        handleFilter();
    }, [searchUser, actionType, startDate, endDate]);

    const fetchEntries = async () => {
        setLoading(true);
        const data = await getLogEntries({});
        setEntries(data as AuditLogEntry[]);
        setLoading(false);
    };

    const handleFilter = async () => {
        setLoading(true);
        const data = await getLogEntries({
            user: searchUser,
            actionType,
            startDate,
            endDate,
        });
        setEntries(data as AuditLogEntry[]);
        setLoading(false);
    };

    const totalPages = Math.ceil(entries.length / PAGE_SIZE);
    const paginatedEntries = entries.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
    };

    return (
        <div className="flex justify-center items-start min-h-screen bg-gray-900">
            <div className="w-[80vw] px-4 pt-11">
                <div>
                    <h3 className="flex items-center justify-between text-2xl font-bold bg-gray-800 text-white px-6 pt-3 rounded-t-xl shadow-md">
                        <span>Audit Log</span>
                        <div className="flex items-center gap-2">
                            <div className="flex flex-col">
                                <label htmlFor="startDate" className="text-xs text-gray-400 mb-1">Initial Date</label>
                                <input
                                    id="startDate"
                                    type="date"
                                    value={startDate}
                                    onChange={e => setStartDate(e.target.value)}
                                    className="bg-gray-900 border border-gray-700 text-gray-100 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
                                    placeholder="Initial Date"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="endDate" className="text-xs text-gray-400 mb-1">End Date</label>
                                <input
                                    id="endDate"
                                    type="date"
                                    value={endDate}
                                    onChange={e => setEndDate(e.target.value)}
                                    className="bg-gray-900 border border-gray-700 text-gray-100 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
                                    placeholder="End Date"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="searchUser" className="text-xs text-gray-400 mb-1">User</label>
                                <input
                                    id="searchUser"
                                    type="text"
                                    value={searchUser}
                                    onChange={e => setSearchUser(e.target.value)}
                                    className="bg-gray-900 border border-gray-700 text-gray-100 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
                                    placeholder="User"
                                    style={{ minWidth: 120 }}
                                />
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="actionType" className="text-xs text-gray-400 mb-1">Action Type</label>
                                <select
                                    id="actionType"
                                    value={actionType}
                                    onChange={e => setActionType(e.target.value)}
                                    className="bg-gray-900 border border-gray-700 text-gray-100 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
                                >
                                    {ACTION_TYPES.map(type => (
                                        <option key={type.value} value={type.value}>{type.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </h3>
                </div>
                {loading ? (
                    <div className="flex justify-center items-center py-10">
                        <span className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-800"></span>
                        <span className="ml-3 text-blue-800 font-semibold">Loading...</span>
                    </div>
                ) : paginatedEntries.length === 0 ? (
                    <div className="flex justify-center items-center py-10">
                        <span className="text-gray-500 text-lg font-semibold">No audit logs found.</span>
                    </div>
                ) : (
                    <>
                        <table className="min-w-full bg-gray-900 rounded-b-xl shadow-lg overflow-hidden border-separate border-spacing-0 mt-0 pt-0">
                            <thead>
                                <tr className="bg-gray-800 text-white">
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider border-b-2 border-gray-700">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider border-b-2 border-gray-700">User</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider border-b-2 border-gray-700">Action Type</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider border-b-2 border-gray-700">Description</th>
                                </tr>
                            </thead>
                            <tbody className="bg-gray-950 divide-y divide-gray-800">
                                {paginatedEntries.map(entry => (
                                    <tr
                                        key={entry.id}
                                        className="transition-colors duration-150 hover:bg-gray-800 cursor-pointer"
                                    >
                                        <td className="px-6 py-4 text-gray-200">
                                            {new Date(entry.timestamp).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-gray-200">{entry.userName}</td>
                                        <td className="px-6 py-4 text-gray-200">{ACTION_TYPES.find(t => t.value === entry.event)?.label || entry.event}</td>
                                        <td className="px-6 py-4 text-gray-300">{entry.details}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="flex justify-center items-center mt-6 gap-2">
                            <button
                                className="px-3 py-1 rounded bg-gray-800 text-gray-200 border border-gray-700 hover:bg-blue-700 hover:text-white transition"
                                disabled={page === 0}
                                onClick={() => handlePageChange(page - 1)}
                            >
                                Prev
                            </button>
                            <span className="text-gray-300 mx-2">
                                {page + 1} / {totalPages}
                            </span>
                            <button
                                className="px-3 py-1 rounded bg-gray-800 text-gray-200 border border-gray-700 hover:bg-blue-700 hover:text-white transition"
                                disabled={page + 1 >= totalPages}
                                onClick={() => handlePageChange(page + 1)}
                            >
                                Next
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default AuditLog;