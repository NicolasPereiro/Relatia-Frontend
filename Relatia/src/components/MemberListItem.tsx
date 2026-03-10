import type { User } from "../models/user";

interface MemberListItemProps {
  user: User;
}

function MemberListItem({ user }: MemberListItemProps) {

  return (
    <div
      className={`bg-gray-800 border border-gray-700 rounded px-3 py-2 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-lg hover:border-blue-500`}
      style={{ minHeight: "44px" }}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div>
        <div className="font-semibold text-gray-100 text-base">{user.email}</div>
        <div className="text-gray-400 text-sm">Team: {user.teamName}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MemberListItem;
