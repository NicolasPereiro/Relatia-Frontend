import { useState } from "react";
import CompanyListItem from "./CompanyListItem";
import type { Company } from "../models/company";

interface Props {
  companies: Company[];
  loading: boolean;
}

const PAGE_SIZE = 7;

function CompanyList({ companies, loading }: Props) {
  const [page, setPage] = useState(1);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const totalPages = Math.ceil(companies.length / PAGE_SIZE);
  const startIdx = (page - 1) * PAGE_SIZE;
  const currentCompanies = companies.slice(startIdx, startIdx + PAGE_SIZE);

  const handleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div className="w-full max-w-xl flex flex-col bg-gray-900 rounded shadow-lg border border-gray-700 p-8 min-h-[500px]">
      <h2 className="text-2xl font-bold text-gray-100 mb-6 text-center">Companies</h2>
      {loading && <div className="text-gray-400 text-center">Loading...</div>}
      <div className="flex flex-col gap-4">
        {currentCompanies.map((company, idx) => (
          <CompanyListItem
            key={company.id}
            company={company}
            expanded={expandedIndex === idx}
            onExpand={() => handleExpand(idx)}
          />
        ))}
        {!loading && companies.length === 0 && (
          <div className="text-gray-400 text-center">No companies found.</div>
        )}
      </div>
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-6 gap-2">
          <button
            className="px-3 py-1 rounded bg-gray-800 text-gray-200 border border-gray-700 hover:bg-blue-700 hover:text-white transition"
            disabled={page === 1}
            onClick={() => {
              setPage(page - 1);
              setExpandedIndex(null);
            }}
          >
            Prev
          </button>
          <span className="text-gray-300 mx-2">
            {page} / {totalPages}
          </span>
          <button
            className="px-3 py-1 rounded bg-gray-800 text-gray-200 border border-gray-700 hover:bg-blue-700 hover:text-white transition"
            disabled={page === totalPages}
            onClick={() => {
              setPage(page + 1);
              setExpandedIndex(null);
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default CompanyList;