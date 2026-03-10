import React, { useEffect, useState } from "react";
import MessageAlert from "../components/MessageAlert";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

function SignUp() {
	const token = new URLSearchParams(window.location.search).get('token') || '';
    const [password, setPassword] = useState("");
	const [cnonfirmPassword, setConfirmPassword] = useState("");
    const navigate = useNavigate();

	const decode = (token: string) => {
		try {
			return JSON.parse(atob(token.split('.')[1]));
		}
		catch(Exception) {
			return {};
		}
	}

    const tokenPayload = decode(token);
	const email = tokenPayload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"];

	useEffect(() => {
	    if (!tokenPayload || !email || !tokenPayload.companyId || tokenPayload.exp * 1000 < Date.now()) {
	    	navigate('/login');
	    }
	}, []);

    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);

	const [passwordError, setPasswordError] = useState<string | null>(null);
	const [confirmPasswordError, setConfirmPasswordError] = useState<string | null>(null);

	const validatePassword = (password: string) => {
		if (!(password.length >= 8 && (/[a-z]/.test(password) || /[A-Z]/.test(password)) && /\d/.test(password)))
			setPasswordError("Password must be at least 8 characters long and include letters and numbers.");
		else
			setPasswordError(null);
		return password;
	}

	const validateConfirmPassword = (confirmPassword: string) => {
		if (confirmPassword !== password)
			setConfirmPasswordError("Passwords do not match.");
		else
			setConfirmPasswordError(null);
		return confirmPassword;
	}
    
    const handleSubmit = async (e: React.FormEvent) => {
        setAlert(null);
        e.preventDefault();
		if (passwordError || confirmPasswordError || !password || !cnonfirmPassword) {
			setAlert({
				description: passwordError || confirmPasswordError || "Please fix the errors before submitting.",
				severity: "error",
			});
			return;
		}
        try {
            await registerUser(token, password);
            e.stopPropagation();
            navigate(`/login`);
        } catch (err: any) {
            setAlert({
                description: err?.message || "Sign Up failed. Please try again.",
                severity: "error",
            });
        }
    };

    return (
        <section className="bg-gray-50 dark:bg-gray-900 min-h-screen relative">
            <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0 relative">
                <h1 className="mb-6 text-4xl font-extrabold text-white drop-shadow-lg text-center">
                    Relatia
                </h1>
                <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                            Create a new account
                        </h1>
                        <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    placeholder={email}
									disabled
                                />
                            </div>
                            <div>
                                <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    id="password"
                                    placeholder="••••••••"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    required
                                    value={password}
                                    onChange={e => setPassword(validatePassword(e.target.value))}
                                />
                            </div>
							{passwordError && <p className="text-red-600 text-sm mt-1">{passwordError}</p>}
							<div>
								<label htmlFor="confirmPassword" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirm Password</label>
								<input
									type="password"
									name="confirmPassword"
									id="confirmPassword"
									placeholder="••••••••"
									className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
									required
									value={cnonfirmPassword}
									onChange={e => setConfirmPassword(validateConfirmPassword(e.target.value))}
								/>
							</div>
							{confirmPasswordError && <p className="text-red-600 text-sm mt-1">{confirmPasswordError}</p>}
                            <button
                                type="submit"
                                className="w-full text-white bg-gradient-to-l from-blue-600 via-blue-900 to-gray-800 hover:bg-[length:200%_100%] hover:bg-gradient-to-r hover:from-blue-900 hover:via-blue-600 hover:to-gray-800 transition-all duration-500 ease-in-out font-bold rounded-xl text-base px-5 py-3 text-center shadow-lg border-2 border-gray-800 dark:border-gray-700 hover:border-gray-900 dark:hover:border-gray-900"
                                style={{
                                    backgroundSize: '200% 100%',
                                    backgroundPosition: 'right center',
                                }}
                                onMouseEnter={e => (e.currentTarget.style.backgroundPosition = 'left center')}
                                onMouseLeave={e => (e.currentTarget.style.backgroundPosition = 'right center')}
                            >
                                Sign Up
                            </button>
                        </form>
                    </div>
                </div>
                {alert && (
                    <div
                        className="fixed left-1/2 transform -translate-x-1/2 flex justify-center z-50"
                        style={{ top: "calc(50% + 225px)" }} 
                    >
                        <MessageAlert description={alert.description} severity={alert.severity} />
                    </div>
                )}
            </div>
        </section>
    );
}

export default SignUp;
