const API_URL = import.meta.env.VITE_API_URL as string;

export const getMembers = async (companyId: string) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/companies/${companyId}/users`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching members");
    }

    return await response.json();
};

export const createUser = async (email: string, companyId: string, teamId: string, teamName: string) => {
	const token = localStorage.getItem("token");
	const response = await fetch(`${API_URL}/companies/${companyId}/users`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"Authorization": `Bearer ${token}`,
		},
		body: JSON.stringify({ email, teamId, teamName }),
	});

	if (!response.ok) {
		const text = await response.text();
		throw new Error(JSON.parse(text).title || "Error creating user");
	}

	return response;
}

export const updateUsersByTeam = async (teamId: string, newTeamName: string): Promise<void> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/teams/${teamId}/users`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(newTeamName),
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error updating users by team");
    }
}

export const teamHasUsers = async (teamId: string): Promise<boolean> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/teams/${teamId}/users`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });
    
    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Error fetching users quantity");
    }
    
    return response.json();
};
