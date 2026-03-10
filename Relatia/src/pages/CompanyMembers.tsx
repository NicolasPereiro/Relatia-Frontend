import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMembers } from "../services/userService";
import type { User } from "../models/user";
import MessageAlert from "../components/MessageAlert.tsx";
import MemberList from "../components/MemberList";
import MemberAddForm from "../components/MemberAddForm";

function CompanyMembers() {
    const { companyId = "" } = useParams<{ companyId: string }>();
    const [members, setMembers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);

    const fetchMembers = async () => {
        setLoading(true);
        try {
            const data = await getMembers(companyId);
            setMembers(data);
        } catch (error) {
            setAlert({
                description: "Error fetching members.",
                severity: "error",
            });
            setMembers([]);
        }
        setLoading(false);
    };
    
    useEffect(() => {
        fetchMembers();
    }, [companyId]);

    return (
        <div className="flex min-h-screen">
            <div className="flex-1 flex items-center justify-start">
				<MemberAddForm companyId={companyId} setMembers={setMembers} />
            </div>
            <div className="flex-1 flex items-center justify-center">
			    <MemberList users={members} loading={loading} />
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

export default CompanyMembers;
