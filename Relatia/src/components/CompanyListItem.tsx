import type { Company } from "../models/company";
import { FaUsers } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

interface CompanyListItemProps {
  company: Company;
  expanded: boolean;
  onExpand: () => void;
}

function CompanyListItem({ company, expanded, onExpand }: CompanyListItemProps) {
  const navigate = useNavigate();

  const handleViewMembers = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/companies/${company.id}/members`);
  };

  return (
    <div
      className={`bg-gray-800 border border-gray-700 rounded px-3 py-2 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-lg hover:border-blue-500
        ${expanded ? "scale-105 border-blue-500" : ""}`}
      onClick={onExpand}
      style={{ minHeight: "44px" }}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          {company.logo && company.logo.length > 0 ? (
            (() => {
              let mime = "image/png";
              if (company.logoFileName) {
                const ext = company.logoFileName.split('.').pop()?.toLowerCase();
                switch (ext) {
                  case "jpg":
                  case "jpeg": mime = "image/jpeg"; break;
                  case "gif": mime = "image/gif"; break;
                  case "bmp": mime = "image/bmp"; break;
                  case "webp": mime = "image/webp"; break;
                  case "tiff": mime = "image/tiff"; break;
                  case "svg": mime = "image/svg+xml"; break;
                  default: mime = "image/png";
                }
              }
              return (
                <img
                  src={`data:${mime};base64,${company.logo}`}
                  alt="logo"
                  className="h-10 w-10 object-contain rounded bg-gray-700 border border-gray-600 transition-transform duration-500 hover:scale-110"
                  style={{ minWidth: 40, minHeight: 40 }}
                />
              );
            })()
          ) : (
            <span className="text-gray-500">No logo</span>
          )}
          <div>
            <div className="font-semibold text-gray-100 text-base">{company.name}</div>
            <div className="text-gray-400 text-xs">{company.address}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex items-center text-gray-300 text-sm cursor-pointer hover:text-blue-400 bg-transparent border-none p-0"
            onClick={handleViewMembers}
            tabIndex={0}
            aria-label="View Members"
          >
            <FaUsers className="mr-1" />
            View Members
          </button>

          <button
            type="button"
            className="flex items-center text-gray-300 text-sm cursor-pointer hover:text-blue-400 bg-transparent border-none p-0"
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              navigate(`/companies/${company.id}/teams`);
            }}
            tabIndex={0}
            aria-label="View Teams"
          >
            <FaUsers className="mr-1" />
            View Teams
          </button>

          <span
            className={`transition-transform duration-300 text-blue-400 text-lg ${expanded ? "rotate-90" : ""}`}
          >
            ▶
          </span>
        </div>
      </div>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out`}
        style={{
          maxHeight: expanded ? "200px" : "0",
          opacity: expanded ? 1 : 0,
          marginTop: expanded ? "12px" : "0",
        }}
      >
        {expanded && (
          <div className="border-t border-gray-700 pt-2 text-gray-300 text-sm">
            <div>
              <span className="font-semibold">Website:</span>{" "}
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 underline"
              >
                {company.website}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CompanyListItem;