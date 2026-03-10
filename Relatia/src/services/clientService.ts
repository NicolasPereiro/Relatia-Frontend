import type { Client } from "../models/client";
import { deleteContacts } from "./contactService.ts";
import { deleteDeals } from "./dealService.ts";

const API_URL = import.meta.env.VITE_API_URL as string ?? "http://localhost:5140";

export const createClient = async (clientData: {
    name: string;
    industry: string;
    address: string;
    employeeCount: number;
    website: string;
}) => {
    const payload: any = {
        name: clientData.name,
        industry: clientData.industry,
        address: clientData.address,
        employeeCount: clientData.employeeCount,
        website: clientData.website
    };

    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/clients`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error creating client");
    }

    return response;
};

export const getClients = async (): Promise<Client[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/clients`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
    });
    
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching clients");
    }
    
    const clients = await response.json();
    return clients as Client[];
};

export const updateClient = async (clientId: string, clientData: {
    name: string;
    industry: string;
    address: string;
    employeeCount: number;
    website: string;
}): Promise<void> => {
    const payload: any = {
        name: clientData.name,
        industry: clientData.industry,
        address: clientData.address,
        employeeCount: clientData.employeeCount,
        website: clientData.website
    };

    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/clients/${clientId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        throw new Error("Error updating client");
    }
}

export const deleteClient = async (clientId: string) => {
    await deleteContacts(clientId);
    await deleteDeals(clientId);
    
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/clients/${clientId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error deleting client");
    }  
    
    return response;
}
