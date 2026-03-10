import type { Client } from "../models/client";
import { FaUsers } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { deleteClient, updateClient } from "../services/clientService.ts";
import React, { useState } from "react";
import ClientUpdateModal from "./ClientUpdateModal.tsx";
import ConfirmationMessage from "./ConfirmationMessage.tsx";
import { MdBusinessCenter } from "react-icons/md";

interface ClientListItemProps {
    client: Client;
    expanded: boolean;
    onExpand: () => void;
    onClientsChanged: () => void;
    setAlert?: (alert: { description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null) => void;
}

function ClientListItem({ client, expanded, onExpand, onClientsChanged, setAlert }: ClientListItemProps) {
    const [editConfirmOpen, setEditConfirmOpen] = useState(false);
    const [clientToEdit, setClientToEdit] = useState<Client | null>(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [clientToDelete, setClientToDelete] = useState<Client | null>(null);
    const navigate = useNavigate();

    const handleViewDeals = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigate(`/clients/${client.id}/deals`);
    };

    const handleViewContacts = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigate(`/clients/${client.id}/contacts`);
    };

    const handleEditClient = (client: Client) => {
        setClientToEdit(client);
        setEditConfirmOpen(true);
    };

    const handleConfirmEdit = async (response: boolean, updatedClient: Client) => {
        setEditConfirmOpen(false);
        if (response && clientToEdit) {
            await updateClient(clientToEdit.id, updatedClient)
                .then(() => {
                    setAlert && setAlert({
                        description: "Client updated successfully!",
                        severity: "success",
                    });
                })
                .catch(() => {
                    setAlert && setAlert({
                        description: "Error updating client.",
                        severity: "error",
                    });
                });
            onClientsChanged();
            setEditConfirmOpen(false);
            setClientToEdit(null);
        }
        setClientToEdit(null);
    };

    const handleDeleteClient = (client: Client) => {
        setClientToDelete(client);
        setConfirmOpen(true);
    };

    const handleConfirmDelete = async (response: boolean) => {
        setConfirmOpen(false);
        if (response && clientToDelete) {
            await deleteClient(clientToDelete.id)
                .then(() => {
                    setAlert && setAlert({
                        description: "Client deleted successfully!",
                        severity: "success",
                    });
                })
                .catch(() => {
                    setAlert && setAlert({
                        description: "Error deleting client.",
                        severity: "error",
                    });
                });
            onClientsChanged();
            setConfirmOpen(false);
            setClientToDelete(null);
        }
        setClientToDelete(null);
    };

    return (
        <>
            {editConfirmOpen && clientToEdit && (
                <ClientUpdateModal
                    client={clientToEdit}
                    isOpen={editConfirmOpen}
                    onClose={() => {
                        setEditConfirmOpen(false);
                        setClientToEdit(null);
                    }}
                    onUpdate={(updatedClient: Client) => {
                        handleConfirmEdit(true, updatedClient);
                    }}
                />
            )}
            {confirmOpen && clientToDelete && (
                <ConfirmationMessage
                    message={`Are you sure you want to delete ${clientToDelete.name}?`}
                    isOpen={confirmOpen}
                    onRespond={(response: boolean) => {
                        handleConfirmDelete(response);
                    }}
                />
            )}
            <div
                className={`bg-gray-800 border border-gray-700 rounded px-3 py-2 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-lg hover:border-blue-500
        ${expanded ? "scale-105 border-blue-500" : ""}`}
                onClick={() => {
                    if (!(editConfirmOpen || confirmOpen)) {
                        onExpand();
                    }
                }}
                style={{ minHeight: "44px", width: "100%" }}
            >
                <div className="flex justify-between items-center">
                    <div>
                        <div className="font-semibold text-gray-100 text-base">{client.name}</div>
                        <div className="text-gray-400 text-xs">{client.address}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            className="flex items-center text-gray-300 text-sm cursor-pointer hover:text-blue-400 bg-transparent border-none p-0"
                            onClick={handleViewDeals}
                            tabIndex={0}
                        >
                            <MdBusinessCenter className="mr-1" />
                            View Deals
                        </button>
                        <button
                            type="button"
                            className="flex items-center text-gray-300 text-sm cursor-pointer hover:text-blue-400 bg-transparent border-none p-0"
                            onClick={handleViewContacts}
                            tabIndex={0}
                        >
                            <FaUsers className="mr-1" />
                            View Contacts
                        </button>
                        <span
                            className={`text-blue-400 text-lg ${expanded ? "rotate-90" : ""}`}
                        >
                            ▶
                        </span>
                    </div>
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
                        <div className="border-t border-gray-700 pt-2 text-gray-300 text-sm">
                            <div className="flex justify-between items-center">
                                <div>
                                    <div>
                                        <span className="font-semibold">Industry:</span> {client.industry}
                                    </div>
                                    <div>
                                        <span className="font-semibold">Employee Count:</span> {client.employeeCount}
                                    </div>
                                    <div>
                                        <span className="font-semibold">Website:</span>{" "}
                                        <a
                                            href={client.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-400 underline"
                                        >
                                            {client.website}
                                        </a>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        className="p-2 rounded hover:bg-blue-700 transition-colors"
                                        title="Edit Client"
                                        onClick={() => {
                                            handleEditClient(client);
                                        }}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.536-6.536a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-2.828 0L9 13zm0 0V17h4" />
                                        </svg>
                                    </button>
                                    <button
                                        type="button"
                                        className="p-2 rounded hover:bg-red-700 transition-colors"
                                        title="Delete Client"
                                        onClick={() => {
                                            handleDeleteClient(client);
                                        }}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                    {/* El mensaje de alerta ahora se muestra en ClientList */}
                </div>
            </div>
        </>
    );
}

export default ClientListItem;
