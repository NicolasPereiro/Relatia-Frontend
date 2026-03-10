import { useEffect, useState } from "react";
import CompanyAddForm from "../components/CompanyAddForm";
import CompanyList from "../components/CompanyList";
import { getCompanies } from "../services/companyService";
import type { Company } from "../models/company";
import MessageAlert from "../components/MessageAlert.tsx";

function Companies() {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loading, setLoading] = useState(true);
  
    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);
  
    const fetchCompanies = async () => {
        setLoading(true);
        try {
            const data = await getCompanies();
            setCompanies(data);
        } catch (error) {
            setAlert({
                description: "Error fetching companies.",
                severity: "error",
            });
            setCompanies([]);
        } finally {
            setLoading(false);
        }
    }
    
    useEffect(() => {
        fetchCompanies();
    }, []);

    return (
        <div className="flex min-h-screen">
            <div className="flex-1 flex items-center justify-start">
                <CompanyAddForm setCompanies={setCompanies} />
            </div>
            <div className="flex-1 flex items-center justify-center">
                <CompanyList companies={companies} loading={loading} />
            </div>
            {alert && (
                <div
                    className="absolute left-0 w-full z-20 flex justify-center"
                    style={{
                        top: '100%',
                        marginTop: '24px',
                    }}
                >
                    <MessageAlert description={alert.description} severity={alert.severity} />
                </div>
            )}
        </div>
    );
}

export default Companies;
