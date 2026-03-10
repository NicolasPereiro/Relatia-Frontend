import type { Deal } from "../models/deal";
import type { DealsQuantity } from "../models/dealsQuantity";
import { deleteDealEvents } from "./dealEventService.ts";

const API_URL = import.meta.env.VITE_API_URL;
export type Stage = "Preparation" | "Presentation" | "Negotiation" | "Sale" | "NoSale";

export const createDeal = async (clientId: string, dealData: { 
    stage: Deal["stage"]; 
    description: string; 
    estimatedValue: number; 
    estimatedDueDate: Date; 
    attachments: File[];
}) => {
    const payload: any = {
        stage: dealData.stage,
        description: dealData.description,
        estimatedValue: dealData.estimatedValue, 
        estimatedDueDate: dealData.estimatedDueDate.toISOString().split("T")[0],
    };
    
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/clients/${clientId}/deals`, {
        method: "POST", 
        headers: {
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`,
        }, 
        body: JSON.stringify(payload),
    });
    
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error creating deal");
    }

    const createdDeal = await response.json();

    if (dealData.attachments && dealData.attachments.length > 0) {
        const formData = new FormData();
        dealData.attachments.forEach((file) => {
            formData.append("files", file);
        });
        
        const uploadResponse = await fetch(`${API_URL}/deals/${createdDeal.id}/files`, {
            method: "POST", 
            headers: {
                "Authorization": `Bearer ${token}`,
            }, 
            body: formData,
        });
        
        if (!uploadResponse.ok) {
            const text = await uploadResponse.text();
            throw new Error(JSON.parse(text).title || "Error uploading files" );
        }
    }

    return response;
}

export const getDeals = async (clientId: string): Promise<Deal[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/clients/${clientId}/deals`, {
        method: "GET", 
        headers: {
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`,
        },
    });
    
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching deals");
    }
    
    const deals = await response.json();
    return deals as Deal[];
}

export const deleteDeals = async (clientId: string) => {
    const deals = getDeals(clientId);
    const dealIds = (await deals).map(deal => deal.id);
    await deleteDealEvents(dealIds);
    
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/clients/${clientId}/deals`, {
        method: "DELETE", 
        headers: {
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`,
        },
    });
    
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error deleting deals");
    } 
    
    return response;
}

export const updateDeal = async (dealId: string, dealData: { 
    changeDescription: string; 
    toStage: Deal["stage"];
}) => {
    const payload: any = {
        changeDescription: dealData.changeDescription, 
        toStage: dealData.toStage
    };
    
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/deals/${dealId}`, {
        method: "PUT", 
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }, 
        body: JSON.stringify(payload),
    });
    
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error updating deal");
    }
    
    return response;
}

interface GetDealsParams {
    pageNumber: number;
    pageSize: number;
    clientName: string;
    teamName: string;
    stages: Stage[];
}

export const getDealsFiltered = async ({
    pageNumber, 
    pageSize, 
    clientName,
    teamName,
    stages
}: GetDealsParams): Promise<Deal[]> => {
    const url = new URL(`${API_URL}/deals`);
    if (pageNumber != null) url.searchParams.append("pageNumber", pageNumber.toString());
    if (pageSize != null) url.searchParams.append("pageSize", pageSize.toString());
    if (clientName !== "") url.searchParams.append("clientName", clientName);
    if (teamName !== "") url.searchParams.append("teamName", teamName);
    if (stages.length > 0) {
        stages.forEach(stage => {
            url.searchParams.append("stages", stage.toString());
        });
    }
    
    const token = localStorage.getItem("token");
    const response = await fetch(url.toString(), {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching filtered deals");
    }
    
    return await response.json();
};

export const getDealsCount = async (): Promise<DealsQuantity> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/deals/graph`, {
        headers: {
            "Authorization": `Bearer ${token}`, 
            "Content-Type": "application/json"
        }
    });
    
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching deals quantity");
    }
    
    return response.json();
};

export const getNotifications = async (dealId: string) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/deals/${dealId}/subscriptions`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching notifications");
    }

    return response.json();
}

export const updateNotifications = async (dealId: string) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/deals/${dealId}/subscriptions`, {
        method: "PUT",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error updating notifications");
    }

    return response;
};

export const updateDealsByTeam = async (teamId: string, newTeamName: string): Promise<void> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/teams/${teamId}/deals`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(newTeamName), 
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error updating deals by team");
    }
}

export const teamHasDeals = async (teamId: string): Promise<boolean> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/teams/${teamId}/deals`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error checking team deals");
    }

    const data = await response.json();
    return data.hasDeals as boolean;
}
