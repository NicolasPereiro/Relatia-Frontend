import type { Contact } from "../models/contact";
import { useState } from "react";
import { deleteContact, updateContact } from "../services/contactService.ts";
import ClientContactUpdateModal from "./ClientContactUpdateModal.tsx";
import ConfirmationMessage from "./ConfirmationMessage.tsx";
import MessageAlert from "./MessageAlert.tsx";

interface ClientContactCardProps {
    contact: Contact;
    onContactsChanged: () => void;
}

function ClientContactCard({ contact, onContactsChanged }: ClientContactCardProps) {
    const [editConfirmOpen, setEditConfirmOpen] = useState(false);
    const [contactToEdit, setContactToEdit] = useState<Contact | null>(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [contactToDelete, setContactToDelete] = useState<Contact | null>(null);
    const [open, setOpen] = useState(false);

    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);
    
    const handleEditContact = (contact: Contact) => {
        setContactToEdit(contact);
        setEditConfirmOpen(true);
    };

    const handleConfirmEdit = async (response: boolean, updatedContact: Contact) => {
        setEditConfirmOpen(false);
        if (response && contactToEdit) {
            await updateContact(contactToEdit.id, updatedContact)
                .then(() => {
                setAlert({
                    description: "Contact updated successfully!",
                    severity: "success",
                });
            }).catch((error) => {
                setAlert({
                    description: error.message || "Error updating contact.",
                    severity: "error",
                });
            });
            
            onContactsChanged();
            setEditConfirmOpen(false);
            setContactToEdit(null);
        }
        setContactToEdit(null);
    };

    const handleDeleteContact = (contact: Contact) => {
        setContactToDelete(contact);
        setConfirmOpen(true);
    };

    const handleConfirmDelete = async (response: boolean) => {
        setConfirmOpen(false);
        if (response && contactToDelete) {
            await deleteContact(contactToDelete.id)
                .then(() => {
                setAlert({
                    description: "Contact deleted successfully!",
                    severity: "success",
                });
            }).catch((error) => {
                setAlert({
                    description: error.message || "Error deleting contact.",
                    severity: "error",
                });
            });
            
            onContactsChanged();
            setConfirmOpen(false);
            setContactToDelete(null);
        }
        setContactToDelete(null);
    };

    return (
        <div className="bg-gray-900 rounded-xl shadow-lg p-0 flex flex-col items-stretch min-w-[300px] max-w-[500px] mx-auto border border-gray-700 transition-all duration-300">
            <button
                type="button"
                className={`flex justify-between items-center w-full px-5 py-4 focus:outline-none bg-gray-900 rounded-t-xl transition-colors duration-300 ${open ? "border-b border-gray-700" : ""}`}
                onClick={() => setOpen(!open)}
                aria-expanded={open}
            >
                <div className="flex flex-col text-left">
                    <span
                        className="text-lg font-bold text-blue-300 max-w-[220px] truncate cursor-pointer"
                        title={contact.name.length > 10 ? contact.name : undefined}
                    >
                        {contact.name.length > 10 ? contact.name.slice(0, 10) + "..." : contact.name}
                    </span>
                    <span
                        className="text-base text-gray-200 mt-1 max-w-[220px] truncate cursor-pointer"
                        title={contact.position.length > 10 ? contact.position : undefined}
                    >
                        Position: {contact.position.length > 10 ? contact.position.slice(0, 10) + "..." : contact.position}
                    </span>
                </div>
                <svg
                    className={`w-6 h-6 text-blue-400 transform transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div
                className={`overflow-hidden transition-all duration-500 ${open ? "max-h-[400px] py-4 px-5" : "max-h-0 py-0 px-5"}`}
                style={{ background: open ? "#18181b" : "#111827" }}
            >
                <div
                    className={`text-gray-300 text-base mb-2 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
                    title={contact.email.length > 16 ? contact.email : undefined}
                >
                    Email: {contact.email.length > 16 ? contact.email.slice(0, 16) + "..." : contact.email}
                </div>
                <div
                    className={`text-gray-300 text-base mb-2 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
                    title={contact.phone.length > 16 ? contact.phone : undefined}
                >
                    Phone: {contact.phone.length > 16 ? contact.phone.slice(0, 16) + "..." : contact.phone}
                </div>
                <div
                    className={`text-gray-300 text-base mb-4 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
                    title={contact.address.length > 16 ? contact.address : undefined}
                >
                    Address: {contact.address.length > 16 ? contact.address.slice(0, 16) + "..." : contact.address}
                </div>
                <div className="flex gap-2">
                    <button
                        type="button"
                        className="bg-blue-700 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded shadow-md transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        title="Edit Contact"
                        onClick={() => handleEditContact(contact)}
                    >
                        <span className="flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.536-6.536a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-2.828 0L9 13zm0 0V17h4" />
                            </svg>
                            Edit
                        </span>
                    </button>
                    <button
                        type="button"
                        className="bg-red-700 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded shadow-md transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-red-500"
                        title="Delete Contact"
                        onClick={() => handleDeleteContact(contact)}
                    >
                        <span className="flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            Delete
                        </span>
                    </button>
                </div>
            </div>
            {editConfirmOpen && contactToEdit && (
                <ClientContactUpdateModal
                    contact={contactToEdit}
                    isOpen={editConfirmOpen}
                    onClose={() => {
                        setEditConfirmOpen(false);
                        setContactToEdit(null);
                    }}
                    onUpdate={(updatedContact: Partial<Contact>) => {
                        handleConfirmEdit(true, updatedContact as Contact);
                    }}
                />
            )}
            {confirmOpen && contactToDelete && (
                <ConfirmationMessage
                    message={`Are you sure you want to delete ${contactToDelete.name}?`}
                    isOpen={confirmOpen}
                    onRespond={(response: boolean) => {
                        handleConfirmDelete(response);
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

export default ClientContactCard;
