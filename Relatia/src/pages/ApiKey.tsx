import React, { useState, useEffect } from "react";
import { createKey, deleteKey, getKeys } from "../services/apiKeyService";
import PopUpMessage from "../components/PopUpMessage.tsx";
import MessageAlert from "../components/MessageAlert.tsx";

interface ApiKeyItem {
    id: string;
    name: string;
}

function ApiKey() {
    const [name, setName] = useState("");
    const [keys, setKeys] = useState<ApiKeyItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [popUp, setPopUp] = useState<string | null>(null);
    const PAGE_SIZE = 7;
    const [page, setPage] = useState(1);

    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);

    const fetchKeys = async () => {
        setLoading(true);
        try {
            const fetchedKeys = await getKeys();
            setKeys(fetchedKeys);
        } catch (err) {
            setAlert({
                description: "Error fetching API Keys.",
                severity: "error",
            });
            setKeys([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchKeys();
    }, []);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        setLoading(true);
        try {
            const newKey = await createKey(name);
            setAlert({
                description: "API Key created successfully!",
                severity: "success",
            });
            const updatedKeys = await getKeys();
            setKeys(updatedKeys);

            setPopUp(`New API Key: ${newKey.key}`);
        } catch (error: any) {
            setAlert({
                description: error?.message || "Error creating API Key.",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        setLoading(true);
        try {
            await deleteKey(id)
                .then(() => {
                    setAlert({
                        description: "API Key deleted successfully!",
                        severity: "success",
                    });
                })
                .catch((error) => {
                    setAlert({
                        description: error.message || "Error deleting API Key.",
                        severity: "error",
                    });
                });
            
            await fetchKeys();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const totalPages = Math.ceil(keys.length / PAGE_SIZE);
    const startIdx = (page - 1) * PAGE_SIZE;
    const currentKeys = keys.slice(startIdx, startIdx + PAGE_SIZE);

    return (
        <div className="w-full max-w-xl flex flex-col bg-gray-900 rounded shadow-lg border border-gray-700 p-8 min-h-[500px] mx-auto mt-10">
            {popUp && (
                <PopUpMessage message={popUp} onClose={() => setPopUp(null)} />
            )}
            <h1 className="text-2xl font-bold text-gray-100 mb-6 text-center">API Key Management</h1>
            <form className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-center" onSubmit={handleCreate}>
                <input
                    type="text"
                    className="bg-gray-800 border border-gray-700 text-gray-100 rounded px-4 py-2 w-full md:w-2/3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="Key name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    disabled={loading}
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded transition disabled:opacity-50"
                    disabled={loading}
                >
                    {loading ? "Creating..." : "Create Key"}
                </button>
            </form>
            <h2 className="text-xl font-bold text-gray-100 mb-4 text-center">API Keys created</h2>
            <div className="flex flex-col gap-4">
                {keys.length === 0 && (
                    <div className="text-gray-400 text-center">No API keys found.</div>
                )}
                <div className="flex flex-col gap-4">
                    {currentKeys.map((keyItem) => (
                        <div key={keyItem.id} className="flex flex-col md:flex-row items-center justify-between bg-gray-800 border border-gray-700 rounded px-4 py-3">
                            <div
                                className="flex flex-col md:flex-row md:items-center gap-2 w-full"
                                title={keyItem.name}
                            >
                                <span className="font-semibold text-gray-100">
                                    {keyItem.name.length > 40
                                        ? keyItem.name.slice(0, 40) + "..."
                                        : keyItem.name}
                                </span>
                            </div>
                            <button
                                className="mt-2 md:mt-0 flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded transition-all duration-200 shadow-sm hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-red-400"
                                onClick={() => handleDelete(keyItem.id)}
                                disabled={loading}
                            >
                                <span className="sr-only">Delete</span>
                                <span className="transition-transform duration-200 group-hover:rotate-12">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </span>
                                Delete
                            </button>
                        </div>
                    ))}
                </div>
                {totalPages > 1 && (
                    <div className="flex justify-center items-center mt-6 gap-2">
                        <button
                            className="px-3 py-1 rounded bg-gray-800 text-gray-200 border border-gray-700 hover:bg-blue-700 hover:text-white transition"
                            disabled={page === 1}
                            onClick={() => setPage(page - 1)}
                        >
                            Prev
                        </button>
                        <span className="text-gray-300 mx-2">
                            {page} / {totalPages}
                        </span>
                        <button
                            className="px-3 py-1 rounded bg-gray-800 text-gray-200 border border-gray-700 hover:bg-blue-700 hover:text-white transition"
                            disabled={page === totalPages}
                            onClick={() => setPage(page + 1)}
                        >
                            Next
                        </button>
                    </div>
                )}
                {alert && (
                    <div
                        className="absolute left-0 w-full z-20 flex justify-center"
                        style={{
                            top: '100%',
                            marginTop: '24px',
                        }}
                    >
                        <MessageAlert description={alert.description} severity={alert.severity} />
                    </div>
                )}
            </div>
        </div>
    );
}

export default ApiKey;