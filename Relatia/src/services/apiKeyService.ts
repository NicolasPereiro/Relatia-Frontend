import type { APIKey } from "../models/APIKey";

const API_URL = import.meta.env.VITE_API_URL as string ?? "http://localhost:5140";

export const createKey = async (name: string): Promise<{ key: string }> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/api-keys`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ name }),
    });
  
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Failed to create API key");
    }
  
    const key = await response.text();
    return { key };
};

export const deleteKey = async (id: string): Promise<void> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/api-keys/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });
  
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Failed to delete API key");
    }
};

export const getKeys = async (): Promise<APIKey[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/api-keys`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`
        },
    });
  
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching API keys");
    }
    
    const keys = await response.json();
    return keys as APIKey[];
};
