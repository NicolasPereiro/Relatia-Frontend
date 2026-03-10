import ClientAddForm from "../components/ClientAddForm";
import ClientList from "../components/ClientList";
import { getClients } from "../services/clientService";
import type { Client } from "../models/client";
import { useEffect, useState } from "react";
import MessageAlert from "../components/MessageAlert.tsx";

function Clients() {
    const [clients, setClients] = useState<Client[]>([]);
    const [loading, setLoading] = useState(true);

    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);
    
    const fetchClients = async () => {
        setLoading(true);
        try {
            const data = await getClients();
            setClients(data);
        } catch (error) {
            setAlert({
                description: "Error fetching clients.",
                severity: "error",
            });
            setClients([]);
        } finally {
            setLoading(false);
        }
    }
    
    useEffect(() => {
        fetchClients();
    }, []);
    
    return (
        <div className="flex min-h-screen">
            <div className="flex-1 flex items-center justify-center">
                <ClientAddForm setClients={setClients} />
            </div>
            <div className="flex-1 flex items-center justify-center">
                <ClientList
                    clients={clients}
                    loading={loading}
                    onClientsChanged={fetchClients}
                />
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

export default Clients;
