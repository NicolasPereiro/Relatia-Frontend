import React, { useState, useEffect } from "react";
import type { Deal } from "../models/deal";
import { getDealsFiltered } from "../services/dealService";
import type { Stage } from "../services/dealService";
import OpportunityItem from "./OpportunityItem";
import StageDropdown from "./StageDropdown";

const STAGES: Stage[] = [
    "Preparation",
    "Presentation",
    "Negotiation",
    "Sale",
    "NoSale",
];

const PAGE_SIZE = 8;

const OpportunityTable: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [selectedStages, setSelectedStages] = useState<Stage[]>(["Preparation", "Presentation", "Negotiation"]);
    const [search, setSearch] = useState("");
    const [teamName, setTeamName] = useState("");
    const [deals, setDeals] = useState<Deal[]>([]);
    const [page, setPage] = useState(0);

    useEffect(() => {
        const fetchInitialDeals = async () => {
            setLoading(true);
            try {
                const dealsResult = await getDealsFiltered({
                    pageNumber: 1,
                    pageSize: PAGE_SIZE,
                    clientName: "",
                    teamName: "",
                    stages: selectedStages,
                });
                setDeals(dealsResult);
            } finally {
                setLoading(false);
            }
        };
        fetchInitialDeals();
    }, []);

    const updateDeals = async (stages: Stage[], searchText?: string, team?: string, pageIndex?: number) => {
        setSelectedStages(stages);
        const searchValue = searchText !== undefined ? searchText : search;
        const teamValue = team !== undefined ? team : teamName;
        const pageToFetch = pageIndex ?? 0;
        setPage(pageToFetch);
        setLoading(true);
        try {
            const dealsResult = await getDealsFiltered({
                pageNumber: pageToFetch + 1,
                pageSize: PAGE_SIZE,
                clientName: searchValue,
                teamName: teamValue,
                stages,
            });
            setDeals(dealsResult);
        } finally {
            setLoading(false);
        }
    };

    const handleSearchChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearch(value);
        await updateDeals(selectedStages, value, teamName, 0);
    };

    const handleTeamNameChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setTeamName(value);
        await updateDeals(selectedStages, search, value, 0);
    };

    const handlePageChange = async (newPage: number) => {
        await updateDeals(selectedStages, search, teamName, newPage);
    };

    const hasNextPage = deals.length === PAGE_SIZE;
    const totalPages = page + 1 + (hasNextPage ? 1 : 0);
    const paginatedDeals = deals;

    return (
        <div className="bg-gray-900 min-h-screen">
            <div className="max-w-screen-xl mx-auto px-4 pt-11">
                <h3 className="flex items-start justify-between text-xl font-bold bg-gray-800 text-white px-6 pt-3 pb-2 rounded-t-xl shadow-md">
                    <span className="mt-5 mr-50">Deals</span>
                    <div className="flex items-start gap-2">
                        <div className="flex flex-col items-start">
                            <label htmlFor="searchClient" className="text-[10px] text-gray-400 mb-1">Client</label>
                            <input
                                id="searchClient"
                                type="text"
                                value={search}
                                onChange={handleSearchChange}
                                className="bg-gray-900 border border-gray-700 text-gray-100 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
                                placeholder="Client"
                                style={{ minWidth: 120 }}
                            />
                        </div>
                        <div className="flex flex-col items-start">
                            <label htmlFor="teamName" className="text-[10px] text-gray-400 mb-1">Team Name</label>
                            <input
                                id="teamName"
                                type="text"
                                value={teamName}
                                onChange={handleTeamNameChange}
                                className="bg-gray-900 border border-gray-700 text-gray-100 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
                                placeholder="Team Name"
                                style={{ minWidth: 120 }}
                            />
                        </div>
                        <div className="flex flex-col items-start min-w-[180px]">
                            <label htmlFor="stages" className="text-[10px] text-gray-400 mb-1">Stages</label>
                            <StageDropdown
                                stages={STAGES}
                                selected={selectedStages}
                                onChange={stages => updateDeals(stages, undefined, undefined, 0)}
                            />
                        </div>
                    </div>
                </h3>
                {loading ? (
                    <div className="flex justify-center items-center py-10">
                        <span className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-800"></span>
                        <span className="ml-3 text-blue-800 text-sm font-semibold">Loading...</span>
                    </div>
                ) : paginatedDeals.length === 0 ? (
                    <div className="flex justify-center items-center py-10">
                        <span className="text-gray-500 text-base font-semibold">No deals found.</span>
                    </div>
                ) : (
                    <>
                        <table className="w-full table-fixed bg-gray-900 rounded-b-xl shadow-lg overflow-hidden border-separate border-spacing-0">
                            <thead>
                            <tr className="bg-gray-800 text-white">
                                <th className="w-[10%] px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider border-b-2 border-gray-700">Stage</th>
                                <th className="w-[12%] px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider border-b-2 border-gray-700">Client</th>
                                <th className="w-[25%] px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider border-b-2 border-gray-700">Description</th>
                                <th className="w-[12%] px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider border-b-2 border-gray-700">Estimated Value</th>
                                <th className="w-[11%] px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider border-b-2 border-gray-700">Due Date</th>
                                <th className="w-[12%] px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider border-b-2 border-gray-700">Team Name</th>
                                <th className="w-[8%] px-2 py-3 text-center text-[10px] font-bold uppercase tracking-wider border-b-2 border-gray-700">Files</th>
                            </tr>
                            </thead>
                            <tbody className="bg-gray-950 divide-y divide-gray-800">
                            {paginatedDeals.map((deal) => (
                                <OpportunityItem key={deal.id} deal={deal} />
                            ))}
                            </tbody>
                        </table>
                        <div className="flex justify-center items-center mt-4 gap-2">
                            <button
                                className={`px-3 py-1 rounded text-xs ${page === 0 ? 'bg-gray-800 text-gray-600' : 'bg-gray-800 text-gray-200'} border border-gray-700 hover:bg-blue-700 hover:text-white transition font-semibold`}
                                disabled={page === 0}
                                onClick={() => handlePageChange(page - 1)}
                            >
                                Prev
                            </button>
                            <span className="text-gray-300 text-xs mx-2">
                                {page + 1} / {totalPages}
                            </span>
                            <button
                                className={`px-3 py-1 rounded text-xs ${!hasNextPage ? 'bg-gray-800 text-gray-600' : 'bg-gray-800 text-gray-200'} border border-gray-700 hover:bg-blue-700 hover:text-white transition font-semibold`}
                                disabled={!hasNextPage}
                                onClick={() => handlePageChange(page + 1)}
                            >
                                Next
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default OpportunityTable;
