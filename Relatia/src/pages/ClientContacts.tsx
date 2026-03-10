import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Contact } from "../models/contact";
import { getContacts, createContact } from "../services/contactService";
import ClientContactCard from "../components/ClientContactCard";
import ClientContactAddModal from "../components/ClientContactAddModal";
import { FiPlus } from "react-icons/fi";
import MessageAlert from "../components/MessageAlert.tsx";

function ClientContacts() {
    const { clientId = "" } = useParams<{ clientId: string }>();
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [loading, setLoading] = useState(true);
    const [addConfirmOpen, setAddConfirmOpen] = useState(false);

    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);

    const fetchContacts= async () => {
        setLoading(true);
        try {
            const data = await getContacts(clientId);
            setContacts(data);
        } catch (error) {
            setAlert({
                description: 'Error fetching contacts.',
                severity: 'error'
            });
            setContacts([]);
        } finally {
            setLoading(false);
        }
    }
    
    useEffect(() => {
        fetchContacts();
    }, [clientId]);

    const handleCreateContact = async (newContact: Omit<Contact, "id" | "clientId">) => {
        await createContact(clientId, newContact)
            .then(() => {
                setAlert({ 
                    description: "Contact created successfully", 
                    severity: "success" 
                });
            })
            .catch(() => {
                setAlert({ 
                    description: "Failed to create contact", 
                    severity: "error" 
                });
            }); 
        
        await fetchContacts();
    };

    return (
        <div className="p-6">
            <h2 className="text-3xl font-extrabold mb-8 text-center text-white bg-gradient-to-r from-blue-500 to-purple-600 py-4 rounded-lg shadow-lg">
                Contacts
            </h2>
            <div className="flex flex-wrap gap-8 justify-center items-start">
                <div
                    className="flex items-center justify-center bg-gray-900 border border-gray-700 rounded-xl shadow-lg min-w-[300px] max-w-[500px] h-[90px] mx-auto cursor-pointer transition-all duration-300 hover:scale-105 hover:border-blue-600"
                    onClick={() => setAddConfirmOpen(true)}
                >
                    <button
                        className="flex items-center justify-center text-4xl text-blue-400 bg-gray-800 border-2 border-blue-600 rounded-full w-14 h-14 shadow-md transition-all duration-300 hover:bg-blue-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        aria-label="Add Contact"
                    >
                        <FiPlus />
                    </button>
                </div>
                {contacts.length === 0 ? (
                    <div className="text-gray-400 text-center py-6 bg-gray-800 rounded-lg shadow-md min-w-[300px] max-w-[500px] h-[180px] flex items-center justify-center">
                        No contacts found for this client.
                    </div>
                ) : (
                    contacts.map((contact) => (
                        <ClientContactCard
                            key={contact.id}
                            contact={contact}
                            onContactsChanged={fetchContacts}
                        />
                    ))
                )}
            </div>
            {addConfirmOpen && !loading && (
                <ClientContactAddModal
                    isOpen={addConfirmOpen}
                    onClose={(action) => {
                        setAddConfirmOpen(false);
                        if (action === "add") {
                            fetchContacts();
                        }
                    }}
                    onAdd={handleCreateContact}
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

export default ClientContacts;
