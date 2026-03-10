import type { Deal } from "../models/deal";
import React, { useState } from "react";
import { updateDeal, getNotifications, updateNotifications } from "../services/dealService.ts";
import type { UpdateDeal } from "../models/updateDeal.ts";
import ClientDealUpdateModal from "./ClientDealUpdateModal.tsx";
import { useNavigate } from "react-router-dom";
import { FaUsers } from "react-icons/fa";
import { FaDownload } from "react-icons/fa";
import MessageAlert from "./MessageAlert.tsx";

interface ClientDealCardProps {
    deal: Deal;
    onDealsChanged: () => void;
}

function ClientDealCard({ deal, onDealsChanged }: ClientDealCardProps) {
    const [editConfirmOpen, setEditConfirmOpen] = useState(false);
    const [dealToEdit, setDealToEdit] = useState<Deal | null>(null);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const [isSubscribed, setIsSubscribed] = useState(false);

    React.useEffect(() => {
        getNotifications(deal.id).then(result => setIsSubscribed(result));
    }, [deal.id]);
    
    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);

    const downloadFile = (fileName: string, fileContent: string) => {
        const byteCharacters = atob(fileContent);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray]);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 100);
    };

    const handleDownloadAttachments = () => {
        if (deal.files && deal.files.length > 0) {
            deal.files.forEach(file => {
                downloadFile(file.fileName, Array.isArray(file.fileContent) ? String.fromCharCode(...file.fileContent) : file.fileContent);
            });
        }
    };

    const handleViewDealEvents = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigate(`/deals/${deal.id}/dealEvents`);
    };
    
    const handleEditDeal = (deal: Deal) => {
        setDealToEdit(deal);
        setEditConfirmOpen(true);
    };

    const handleConfirmEdit = async (response: boolean, updatedDeal: UpdateDeal) => {
        setEditConfirmOpen(false);
        if (response && dealToEdit) {
            await updateDeal(dealToEdit.id, updatedDeal)
                .then(() => {
                    setAlert({
                        description: "Deal updated successfully!",
                        severity: "success",
                    });
                })
                .catch((error) => {
                    setAlert({
                        description: error.message || "Error updating deal.",
                        severity: "error",
                    });
                });
            
            onDealsChanged();
            setEditConfirmOpen(false);
            setDealToEdit(null);
        }
        setDealToEdit(null);
    };

    const handleNotifications = async () => {
        const newSubscriptionState = !isSubscribed;
        setIsSubscribed(newSubscriptionState);

        await updateNotifications(deal.id)
            .then(() => {
                setAlert({
                    description: "Notification settings updated successfully!",
                    severity: "success",
                });
            })
            .catch((error) => {
                setIsSubscribed(!newSubscriptionState); // Revert on error
                setAlert({
                    description: error.message || "Error updating notification settings.",
                    severity: "error",
                });
            });
    }

    return (
        <div className="bg-gray-900 rounded-xl shadow-lg p-0 flex flex-col items-stretch min-w-[300px] max-w-[500px] mx-auto border border-gray-700 transition-all duration-300">
            <div className={`flex justify-between items-center w-full px-5 py-4 bg-gray-900 rounded-t-xl transition-colors duration-300 ${open ? "border-b border-gray-700" : ""}`}>
                <div className="flex flex-col text-left">
                    <span className="text-lg font-bold text-blue-300">
                        {deal.stage}
                    </span>
                    <span className="text-base text-gray-200 mt-1">
                        $
                        <span
                            className="relative group"
                            title={deal.estimatedValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        >
                            <span>
                                {deal.estimatedValue.toLocaleString(undefined, { maximumFractionDigits: 0 }).length > 10
                                    ? deal.estimatedValue.toLocaleString(undefined, { maximumFractionDigits: 0 }).slice(0, 10) + "…"
                                    : deal.estimatedValue.toLocaleString(undefined, { maximumFractionDigits: 0 })
                                }
                            </span>
                            {deal.estimatedValue.toLocaleString(undefined, { maximumFractionDigits: 0 }).length > 10 && (
                                <span className="absolute left-0 top-full mt-1 z-10 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-lg">
                                    {deal.estimatedValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </span>
                            )}
                        </span>
                        • {new Date(deal.estimatedDueDate).toLocaleDateString()}
                    </span>
                    <span className="text-sm text-cyan-300 mt-1">
                        Team: {deal.teamName}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        className="flex items-center text-gray-300 text-sm cursor-pointer hover:text-blue-400 bg-transparent border-none p-0"
                        onClick={handleViewDealEvents}
                        tabIndex={0}
                    >
                        <FaUsers className="mr-1" />
                        View Events
                    </button>
                    <button
                        type="button"
                        className="w-6 h-6 flex items-center justify-center focus:outline-none bg-transparent border-none p-0"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        title={open ? "Cerrar" : "Abrir"}
                    >
                        <svg
                            className={`w-6 h-6 text-blue-400 transform transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>
            </div>
            <div
                className={`overflow-hidden transition-all duration-500 ${open ? "max-h-[400px] py-4 px-5" : "max-h-0 py-0 px-5"}`}
                style={{ background: open ? "#18181b" : "#111827" }}
            >
                <div
                    className={`text-gray-300 text-base mb-4 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
                    title={deal.description}
                    style={{ cursor: deal.description.length > 30 ? "pointer" : "default" }}
                >
                    {deal.description.length > 30
                        ? deal.description.slice(0, 30) + "..."
                        : deal.description}
                </div>
                <div className={`flex items-center gap-2 mb-4 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}>
                    <input
                        type="checkbox"
                        id={`notifications-${deal.id}`}
                        className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
                        checked={isSubscribed}
                        onChange={handleNotifications}
                    />
                    <label htmlFor={`notifications-${deal.id}`} className="text-gray-300 text-sm cursor-pointer">
                        Notifications
                    </label>
                </div>
                <div className={`flex flex-col gap-3 ${open ? "opacity-100" : "opacity-0"}`}>
                    <button
                        type="button"
                        className="bg-green-700 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded shadow-md transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-green-500 flex items-center gap-2"
                        title="Download attachment files"
                        onClick={handleDownloadAttachments}
                        disabled={!deal.files || deal.files.length === 0}
                    >
                        <FaDownload className="h-5 w-5" />
                        Download Attachments
                    </button>
                    <button
                        type="button"
                        className="bg-blue-700 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded shadow-md transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center gap-2"
                        title="Edit Deal"
                        onClick={() => handleEditDeal(deal)}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.536-6.536a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-2.828 0L9 13zm0 0V17h4" />
                        </svg>
                        Edit Deal
                    </button>
                </div>
            </div>
            {editConfirmOpen && dealToEdit && (
                <ClientDealUpdateModal
                    deal={dealToEdit}
                    isOpen={editConfirmOpen}
                    onClose={() => {
                        setEditConfirmOpen(false);
                        setDealToEdit(null);
                    }}
                    onUpdate={(updatedDeal: UpdateDeal) => {
                        handleConfirmEdit(true, updatedDeal);
                    }}
                />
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
    );
}

export default ClientDealCard;
