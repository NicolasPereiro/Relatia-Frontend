import React, { useState } from "react";
import { createClient, getClients } from "../services/clientService";
import MessageAlert from "./MessageAlert";
import type { Client } from "../models/client";

interface Props {
    setClients: React.Dispatch<React.SetStateAction<Client[]>>;
}

function ClientAddForm({ setClients }: Props) {
    const [form, setForm] = useState({
        name: "",
        industry: "",
        address: "",
        employeeCount: 0,
        website: ""
    });

    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, files } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "file" ? files?.[0] : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setAlert(null);
        await createClient(form) 
            .then(async () => {
                setAlert({
                    description: "Client created successfully!",
                    severity: "success",
                });
                setForm({
                    name: "",
                    industry: "",
                    address: "",
                    employeeCount: 0,
                    website: ""
                }); 
                const updatedClients = await getClients();
                setClients(updatedClients);
            })
            .catch(() => {
                setAlert({
                    description: "Error creating client.",
                    severity: "error",
                });
            });
    };

    return (
        <div className="flex items-center min-h-screen">
            <div className="w-full max-w-3xl ml-8 flex flex-col relative">
                <h2 className="text-3xl font-bold text-gray-100 mb-8">Create new client</h2>
                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-2 gap-6 p-6 bg-gray-900 rounded shadow-lg border border-gray-700"
                    encType="multipart/form-data"
                    id="client-form"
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
                            placeholder="Client name"
                            required
                        />
                    </div>
                    <div className="flex flex-col">
                        <label htmlFor="industry" className="mb-2 font-semibold text-gray-200">Industry</label>
                        <input
                            type="text"
                            id="industry"
                            name="industry"
                            value={form.industry}
                            onChange={handleChange}
                            className="border border-gray-700 bg-gray-800 text-gray-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200 ease-in-out focus:scale-105"
                            placeholder="Industry sector"
                            required
                        />
                    </div>
                    <div className="flex flex-col">
                        <label htmlFor="address" className="mb-2 font-semibold text-gray-200">Address</label>
                        <input
                            type="text"
                            id="address"
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            className="border border-gray-700 bg-gray-800 text-gray-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200 ease-in-out focus:scale-105"
                            placeholder="Client address"
                            required
                        />
                    </div>
                    <div className="flex flex-col">
                        <label htmlFor="website" className="mb-2 font-semibold text-gray-200">Employee Count</label>
                        <input
                            type="number"
                            id="employeeCount"
                            name="employeeCount"
                            value={form.employeeCount}
                            onChange={handleChange}
                            className="border border-gray-700 bg-gray-800 text-gray-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200 ease-in-out focus:scale-105"
                            placeholder="Number of employees"
                            min={0}
                            required
                        />
                    </div>
                    <div className="flex flex-col">
                        <label htmlFor="website" className="mb-2 font-semibold text-gray-200">Website</label>
                        <input
                            type="url"
                            id="website"
                            name="website"
                            value={form.website}
                            onChange={handleChange}
                            className="border border-gray-700 bg-gray-800 text-gray-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200 ease-in-out focus:scale-105"
                            placeholder="https://example.com"
                            required
                        />
                    </div>
                    <div className="col-span-2 flex justify-end mt-4">
                        <button
                            type="submit"
                            className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800 font-semibold shadow"
                        >
                            Add Client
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

export default ClientAddForm;
