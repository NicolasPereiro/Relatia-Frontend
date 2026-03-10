const API_URL = import.meta.env.VITE_API_URL;

export async function getLogEntries(formData: {
    user?: string;
    actionType?: string;
    startDate?: string;
    endDate?: string;
}) {
    const token = localStorage.getItem("token");
    
    const params = new URLSearchParams();
    if (formData.startDate) params.append("from", formData.startDate);
    if (formData.endDate) params.append("to", formData.endDate);
    if (formData.user) params.append("userName", formData.user);
    if (formData.actionType) params.append("eventName", formData.actionType);

    const response = await fetch(`${API_URL}/actions?${params.toString()}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch audit log entries");
    }

    const data = await response.json();
    return data;
}
