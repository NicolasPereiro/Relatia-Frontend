import type {DealEvent} from "../models/dealEvent.ts";

const API_URL = import.meta.env.VITE_API_URL as string;

export const getDealEvents = async (dealId: string): Promise<DealEvent[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/deals/${dealId}/events`, {
        method: "GET", 
        headers: {
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`,
        },
    });
    
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching deal events");
    }
  
    const dealEvents = await response.json();
  
    return dealEvents as DealEvent[];
}

export const deleteDealEvents = async (dealIds: string[]) => {
    const token = localStorage.getItem("token");
    for (const dealId of dealIds) {
        const response = await fetch(`${API_URL}/deals/${dealId}/events`, {
            method: "DELETE", 
            headers: {
                "Content-Type": "application/json", 
                "Authorization": `Bearer ${token}`,
            },
        });
        
        if (!response.ok) {
            const text = await response.text();
            throw new Error(JSON.parse(text).title || `Error deleting events for deal ${dealId}`);
        }
    }

    return;
}
