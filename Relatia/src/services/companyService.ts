import type { Company } from "../models/company";

const API_URL = import.meta.env.VITE_API_URL as string;

export const createCompany = async (companyData: { 
    name: string; 
    address: string; 
    website: string; 
    logo: File | null;
}) => {
    const formData = new FormData();
    formData.append("name", companyData.name);
    formData.append("address", companyData.address);
    formData.append("website", companyData.website);
  
    if (companyData.logo) {
        formData.append("logo", companyData.logo);
    }

    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/companies`, {
        method: "POST",
        body: formData,
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error creating company");
    }

    return response;
};

export const getCompanies = async (): Promise<Company[]> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/companies`, {
        method: "GET", 
        headers: {
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`
        },
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching companies");
    }
    
    const companies = await response.json();
    return companies as Company[];
};
