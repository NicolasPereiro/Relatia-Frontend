import type { Contact } from "../models/contact";

const API_URL = import.meta.env.VITE_API_URL as string;

export const createContact = async (clientId: string, contactData: {
    name: string;
    position: string;
    email: string;
    phone: string;
    address: string;
}) => {
    const payload: any = {
        name: contactData.name,
        position: contactData.position,
        email: contactData.email,
        phone: contactData.phone,
        address: contactData.address,
    };

    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/clients/${clientId}/contacts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error creating contact");
    }

    return response;
}

export const getContacts = async (clientId: string): Promise<Contact[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/clients/${clientId}/contacts`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
    });
    
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching contacts");
    }
    
    const contacts = await response.json();
    return contacts as Contact[];
}

export const deleteContacts = async (clientId: string) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/clients/${clientId}/contacts`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error deleting contacts");
    }

    return response;
}

export const updateContact = async (contactId: string, contactData: {
    name: string;
    position: string;
    email: string;
    phone: string;
    address: string;
}) => {
    const payload: any = {
        name: contactData.name,
        position: contactData.position,
        email: contactData.email,
        phone: contactData.phone,
        address: contactData.address,
    };
    
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/contacts/${contactId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error updating contact");
    }

    return response;
}

export const deleteContact = async (contactId: string) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/contacts/${contactId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error deleting contact");
    }

    return response;
}
