import { useState } from "react";
import type { User } from "../models/user";
import MemberListItem from "./MemberListItem";

interface Props {
  users: User[];
  loading: boolean;
}

const PAGE_SIZE = 7;

function MemberList({ users, loading }: Props) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(users.length / PAGE_SIZE);
  const startIdx = (page - 1) * PAGE_SIZE;
  const currentUsers = users.slice(startIdx, startIdx + PAGE_SIZE);

  return (
    <div className="w-full max-w-xl flex flex-col bg-gray-900 rounded shadow-lg border border-gray-700 p-8 min-h-[500px]">
      <h2 className="text-2xl font-bold text-gray-100 mb-6 text-center">Members</h2>
      {loading && <div className="text-gray-400 text-center">Loading...</div>}
      <div className="flex flex-col gap-4">
        {currentUsers.map((user) => (
		  <MemberListItem user={user} key={user.email} />
        ))}
        {!loading && users.length === 0 && (
          <div className="text-gray-400 text-center">No members found.</div>
        )}
      </div>
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-6 gap-2">
          <button
            className="px-3 py-1 rounded bg-gray-800 text-gray-200 border border-gray-700 hover:bg-blue-700 hover:text-white transition"
            disabled={page === 1}
            onClick={() => {
              setPage(page - 1);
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
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default MemberList;
