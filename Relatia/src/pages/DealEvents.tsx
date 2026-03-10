import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { DealEvent } from "../models/dealEvent";
import { getDealEvents } from "../services/dealEventService.ts";
import DealEventCard from "../components/DealEventCard.tsx";
import MessageAlert from "../components/MessageAlert.tsx";

function DealEvents() {
    const { dealId = "" } = useParams<{ dealId: string }>();
    const [dealEvents, setDealEvents] = useState<DealEvent[]>([]);
    const [loading, setLoading] = useState(true);

    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);

    const fetchDealEvents = async () => {
        setLoading(true);
        try {
            const data = await getDealEvents(dealId);
            setDealEvents(data);
        } catch (error) {
            setAlert({
                description: "Error fetching deal events.",
                severity: "error",
            });
            setDealEvents([]);
        }
        setLoading(false);
    };
    
    useEffect(() => {
        fetchDealEvents();
    }, [dealId]);

    return (
        <div className="p-6">
            <h2 className="text-3xl font-extrabold mb-8 text-center text-white bg-gradient-to-r from-blue-500 to-purple-600 py-4 rounded-lg shadow-lg">
                Deal Events
            </h2>
            <div className="flex flex-wrap gap-8 justify-center items-start">
                {dealEvents.length === 0 && !loading ? (
                    <div className="text-gray-400 text-center py-6 bg-gray-800 rounded-lg shadow-md min-w-[300px] max-w-[500px] h-[180px] flex items-center justify-center">
                        No events found for this deal.
                    </div>
                ) : (
                    dealEvents.map((dealEvent) => (
                        <DealEventCard
                            key={dealEvent.id}
                            dealEvent={dealEvent}
                        />
                    ))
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

export default DealEvents;
