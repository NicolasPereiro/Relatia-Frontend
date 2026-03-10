import React, { useState } from "react";
import { createTeam, getTeams } from "../services/teamService";
import MessageAlert from "./MessageAlert";
import { useParams } from "react-router";

interface Props {
    setTeams: React.Dispatch<React.SetStateAction<any[]>>;
}

function TeamAddForm({ setTeams } : Props) {
    const { companyId } = useParams<{ companyId: string }>();
    const [form, setForm] = useState({
        name: "",
        description: "",
        companyId: companyId || "",
    });

    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setAlert(null);
        await createTeam(form)
            .then(async () => {
                setAlert({
                    description: "Team created successfully!",
                    severity: "success",
                });
                setForm({ name: "", description: "", companyId: companyId || ""});
                const updatedTeams = await getTeams(companyId || "");
                setTeams(updatedTeams);
            })
            .catch(() => {
                setAlert({
                    description: "Error creating team.",
                    severity: "error",
                });
            });
        setForm({ name: "", description: "", companyId: companyId || ""});
    };

    

    return (
        <div className="flex items-center min-h-screen">
            <div className="w-full max-w-xl ml-8 flex flex-col relative">
                <h2 className="text-3xl font-bold text-gray-100 mb-8">Create new team</h2>
                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 gap-6 p-6 bg-gray-900 rounded shadow-lg border border-gray-700"
                    id="team-form"
                >
                    <div className="flex flex-col">
                        <label htmlFor="name" className="mb-2 font-semibold text-gray-200">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className="border border-gray-700 bg-gray-800 text-gray-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200 ease-in-out focus:scale-105"
                            placeholder="Team name"
                            required
                        />
                    </div>
                    <div className="flex flex-col">
                        <label htmlFor="description" className="mb-2 font-semibold text-gray-200">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            className="border border-gray-700 bg-gray-800 text-gray-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200 ease-in-out focus:scale-105"
                            placeholder="Team description"
                            required
                            rows={3}
                        />
                    </div>
                    <div className="flex justify-end mt-4">
                        <button
                            type="submit"
                            className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800 font-semibold shadow"
                        >
                            Add Team
                        </button>
                    </div>
                </form>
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

export default TeamAddForm;