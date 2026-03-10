import { updateUsersByTeam, teamHasUsers } from "../services/userService.ts";
import { updateDealsByTeam, teamHasDeals } from "../services/dealService.ts";

const API_URL = import.meta.env.VITE_API_URL as string;

export const createTeam = async (teamData: { name: string; description: string; companyId: string }) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/companies/${teamData.companyId}/teams`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
            name: teamData.name,
            description: teamData.description,
        }),
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error creating team");
    }

    return response;
}

export const getTeams = async (companyId: string) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/companies/${companyId}/teams`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching teams");
    }

    const data = await response.json();
    return data;
};

export const updateTeam = async (companyId: string, teamId: string, teamData: {
    name: string; 
    description: string;
}): Promise<void> => {
    const payload: any = {
        name: teamData.name,
        description: teamData.description,
    };
    
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/companies/${companyId}/teams/${teamId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error updating team");
    }
    
    await updateUsersByTeam(teamId, teamData.name);
    await updateDealsByTeam(teamId, teamData.name);
};

export const deleteTeam = async (companyId: string, teamId: string) => {
    var hasUsers = await teamHasUsers(teamId);
    var hasDeals = await teamHasDeals(teamId);

    if (hasUsers || hasDeals) {
        throw new Error("Cannot delete team with assigned users or deals.");
    }
    
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/companies/${companyId}/teams/${teamId}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error deleting team");
    }

    return response;
};
