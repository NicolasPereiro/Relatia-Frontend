import '../Router.css'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { FaHome, FaBuilding, FaUser, FaMoneyCheck, FaSignOutAlt, FaKey, FaUsers, FaClipboardList } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";

export function NavBar() {
    const navigate = useNavigate();
    const role = localStorage.getItem('role')?.toLocaleLowerCase();

    if (role !== 'admin' && role !== 'member') {
        return null; 
    }
    
    const handleLogOut = (e: React.MouseEvent) => {
        localStorage.clear();
        e.stopPropagation();
        navigate(`/login`);
    }

    return (
        <nav className="bg-gradient-to-b from-blue-600 via-blue-900 to-gray-800 shadow h-screen w-64 fixed top-0 left-0 flex flex-col">
            <div className="flex flex-col items-center pt-8 pb-4">
                <a href="/" className="mb-8 block">
                    <img src="/relatiaNombre.svg" alt="Relatia Logo" className="w-32 h-auto transition-all duration-200 hover:scale-110 hover:opacity-80" />
                </a>
            </div>
            <ul className="flex flex-col items-center flex-1 py-8 gap-4 w-full">
                <li className="w-11/12">
                    <a href="/" className="group flex justify-center items-center gap-2 w-full text-white border border-blue-300 rounded py-3 font-semibold transition-all duration-200 hover:bg-blue-500 hover:border-white hover:text-blue-100">
                        <FaHome className="text-xl transition-transform duration-200 group-hover:scale-125" />
                        <span>Home</span>
                    </a>
                </li>
                {role === 'admin' && (
                    <>
                        <li className="w-11/12">
                            <a href="/companies" className="group flex justify-center items-center gap-2 w-full text-white border border-blue-300 rounded py-3 font-semibold transition-all duration-200 hover:bg-blue-500 hover:border-white hover:text-blue-100">
                                <FaBuilding className="text-xl transition-transform duration-200 group-hover:scale-125" />
                                <span>Companies</span>
                            </a>
                        </li>
                        <li className="w-11/12">
                            <a href="/audit-log" className="group flex justify-center items-center gap-2 w-full text-white border border-blue-300 rounded py-3 font-semibold transition-all duration-200 hover:bg-blue-500 hover:border-white hover:text-blue-100">
                                <FaClipboardList className="text-xl transition-transform duration-200 group-hover:scale-125" />
                                <span>Audit Log</span>
                            </a>
                        </li>
                    </>
                )}
                {role === 'member' && (
                    <>
                        <li className="w-11/12">
                            <a href="/clients" className="group flex justify-center items-center gap-2 w-full text-white border border-blue-300 rounded py-3 font-semibold transition-all duration-200 hover:bg-blue-500 hover:border-white hover:text-blue-100">
                                <FaUser className="text-xl transition-transform duration-200 group-hover:scale-125" />
                                <span>Clients</span>
                            </a>
                        </li>
                        <li className="w-11/12">
                            <a href="/api-keys" className="group flex justify-center items-center gap-2 w-full text-white border border-blue-300 rounded py-3 font-semibold transition-all duration-200 hover:bg-blue-500 hover:border-white hover:text-blue-100">
                                <FaKey className="text-xl transition-transform duration-200 group-hover:scale-125" />
                                <span>API Keys</span>
                            </a>
                        </li>
                    </>
                )}
            </ul>
            <div className="mb-8 flex flex-col items-center">
                <button
                    type="button"
                    className="group flex justify-center items-center gap-2 w-11/12 text-white border border-red-400 rounded py-3 font-semibold transition-all duration-200 hover:bg-red-500 hover:border-white hover:text-red-100 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                    onClick={handleLogOut}
                    tabIndex={0}
                >
                    <FaSignOutAlt className="text-xl transition-transform duration-200 group-hover:scale-125" />
                    <span>Log Out</span>
                </button>
            </div>
        </nav>
    );
}