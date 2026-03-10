import './Router.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { NavBar } from './components/NavBar';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MemberDashboard from './pages/MemberDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Companies from './pages/Companies';
import Login from './pages/Login';
import Clients from './pages/Clients';
import CompanyMembers from './pages/CompanyMembers';
import ApiKey from './pages/ApiKey';
import ClientDeals from "./pages/ClientDeals.tsx";
import ClientContacts from "./pages/ClientContacts.tsx";
import DealEvents from "./pages/DealEvents.tsx";
import NotFound from './pages/NotFound.tsx';
import Forbidden from './pages/Forbidden';
import SignUp from './pages/SignUp.tsx';
import Teams from './pages/Teams.tsx';
import AuditLog from './pages/AuditLog.tsx';

function MainLayout() {
    const email = localStorage.getItem('email');
    const role = localStorage.getItem('role')?.toLocaleLowerCase();
    const token = localStorage.getItem('token');
    const navigate = useNavigate();

    useEffect(() => {
        if (!email || !role || !token) {
            navigate('/login');
        }
    }, [navigate]);

    return (
        <div className="flex min-h-screen">
            <NavBar />
            <main className="flex-1 ml-64 flex flex-col">
                <Routes>
                    {role === 'admin' && (
                        <>
                            <Route path="/" element={<AdminDashboard />} />
                            <Route path="/dashboard" element={<AdminDashboard />} />
                            <Route path="/companies" element={<Companies />} />
                            <Route path="/companies/:companyId/members" element={<CompanyMembers />} />
                            <Route path="/companies/:companyId/teams" element={<Teams />} />
                            <Route path="/audit-log" element={<AuditLog />} />
                            <Route path="/clients" element={<Forbidden />} />
                            <Route path="/clients/:clientId/deals" element={<Forbidden />} />
                            <Route path="/clients/:clientId/contacts" element={<Forbidden />} />
                            <Route path="/deals/:dealId/dealEvents" element={<Forbidden />} />
                            <Route path="/deals" element={<Forbidden />} />
                            <Route path="/api-keys" element={<Forbidden />} />
                        </>
                    )}
                    {role === 'member' && (
                        <>
                            <Route path="/" element={<MemberDashboard />} />
                            <Route path="/dashboard" element={<MemberDashboard />} />
                            <Route path="/clients" element={<Clients />} />
                            <Route path="/clients/:clientId/deals" element={<ClientDeals />} />
                            <Route path="/clients/:clientId/contacts" element={<ClientContacts />} />
                            <Route path="/deals/:dealId/dealEvents" element={<DealEvents />} />
                            <Route path="/api-keys" element={<ApiKey />} />
                            <Route path="/audit-log" element={<Forbidden />} />
                            <Route path="/companies" element={<Forbidden />} />
                            <Route path="/companies/:companyId/members" element={<Forbidden />} />
                            <Route path="/companies/:companyId/teams" element={<Forbidden />} />
                            <Route path="/teams/:teamId/members" element={<Forbidden />} />
                        </>
                    )}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
        </div>
    );
}

function RouterApp() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
		<Route path="/register" element={<SignUp />} />
        <Route path="*" element={<MainLayout />} />
      </Routes>
    </Router>
  );
}

export default RouterApp;
