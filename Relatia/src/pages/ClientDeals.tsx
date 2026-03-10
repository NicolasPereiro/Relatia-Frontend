import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ClientDealCard from "../components/ClientDealCard";
import { getDeals, createDeal } from "../services/dealService";
import type { Deal } from "../models/deal";
import ClientDealAddModal from "../components/ClientDealAddModal.tsx";
import { FiPlus } from "react-icons/fi";
import MessageAlert from "../components/MessageAlert.tsx";

function ClientDeals() {
    const { clientId = "" } = useParams<{ clientId: string }>();
    const [deals, setDeals] = useState<Deal[]>([]);
    const [loading, setLoading] = useState(true);
    const [addConfirmOpen, setAddConfirmOpen] = useState(false);

    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);

    const fetchDeals = async () => {
        setLoading(true);
        try {
            const data = await getDeals(clientId);
            setDeals(data);
        } catch (error) {
            setAlert({
                description: "Failed to fetch deals",
                severity: "error"
            });
            setDeals([]);
        } finally {
            setLoading(false);
        }
    }
    
    useEffect(() => {
        fetchDeals();
    }, [clientId]);
    
    const handleCreateDeal = async (newDeal: Omit<Deal, "id" | "clientName" | "teamName" | "files" | "previousStages">) => {
        await createDeal(clientId, newDeal)
            .then(() => {
                setAlert({ 
                    description: "Deal created successfully", 
                    severity: "success" 
                });
            })
            .catch(() => {
                setAlert({ 
                    description: "Failed to create deal", 
                    severity: "error" 
                });
            });
        
        await fetchDeals();
    }

    return (
        <div className="p-6">
            <h2 className="text-3xl font-extrabold mb-8 text-center text-white bg-gradient-to-r from-blue-500 to-purple-600 py-4 rounded-lg shadow-lg">
                Deals
            </h2>
            <div className="flex flex-wrap gap-8 justify-center items-start">
                <div
                    className="flex items-center justify-center bg-gray-900 border border-gray-700 rounded-xl shadow-lg min-w-[300px] max-w-[500px] h-[90px] mx-auto cursor-pointer transition-all duration-300 hover:scale-105 hover:border-blue-600"
                    onClick={() => setAddConfirmOpen(true)}
                >
                    <button
                        className="flex items-center justify-center text-4xl text-blue-400 bg-gray-800 border-2 border-blue-600 rounded-full w-14 h-14 shadow-md transition-all duration-300 hover:bg-blue-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        aria-label="Add Deal"
                    >
                        <FiPlus />
                    </button>
                </div>
                {deals.length === 0 ? (
                    <div className="text-gray-400 text-center py-6 bg-gray-800 rounded-lg shadow-md min-w-[300px] max-w-[500px] h-[180px] flex items-center justify-center">
                        No deals found for this client.
                    </div>
                ) : (
                    deals.map((deal) => (
                        <ClientDealCard
                            key={deal.id}
                            deal={deal}
                            onDealsChanged={fetchDeals}
                        />
                    ))
                )}
            </div>
            {addConfirmOpen && !loading && (
                <ClientDealAddModal
                    isOpen={addConfirmOpen}
                    onClose={(action) => {
                        setAddConfirmOpen(false);
                        if (action === "add") {
                            fetchDeals();
                        }
                    }}
                    onAdd={handleCreateDeal}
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

export default ClientDeals;
