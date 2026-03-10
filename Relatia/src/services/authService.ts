const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5140";

export async function loginUser(email: string, password: string): Promise<string> {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json" 
        },
        body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(JSON.parse(text).title || "Login failed");
    }

    const responseText = await response.text();
    const tokenPayload = JSON.parse(atob(responseText.split('.')[1]));

    localStorage.setItem("email", tokenPayload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"]);
    localStorage.setItem("role", tokenPayload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]);
    localStorage.setItem("companyId", tokenPayload.companyId);
    localStorage.setItem("token", responseText);
    
    return responseText;
}

export async function registerUser(token: string, password: string): Promise<void> {
	const response = await fetch(`${API_URL}/register`, {
		method: "POST",
		headers: { 
			"Content-Type": "application/json",
			"token": token
		},
		body: JSON.stringify(password)
	});

	if (!response.ok) {
		const text = await response.text();
		throw new Error(JSON.parse(text).title || "Registration failed");
	}

	return;
}
