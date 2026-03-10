import type { DealEvent } from "../models/dealEvent.ts";
import { useState } from "react";

interface DealEventCardProps {
    dealEvent: DealEvent;
}

function DealEventCard({ dealEvent }: DealEventCardProps) {
    const [open, setOpen] = useState(false);

    return (
        <div className="bg-gray-900 rounded-xl shadow-lg p-0 flex flex-col items-stretch min-w-[300px] max-w-[500px] mx-auto border border-gray-700 transition-all duration-300">
            <button
                type="button"
                className={`flex justify-between items-center w-full px-5 py-4 focus:outline-none bg-gray-900 rounded-t-xl transition-colors duration-300 ${open ? "border-b border-gray-700" : ""}`}
                onClick={() => setOpen(!open)}
                aria-expanded={open}
            >
                <div className="flex flex-col text-left">
                <span className="text-xs text-gray-400 mb-1">
                    {new Date(dealEvent.timestamp).toLocaleString()}
                </span>
                    <span className="text-lg font-bold text-blue-300 flex items-center gap-2">
                    <span className="truncate max-w-[100px]" title={dealEvent.fromStage}>
                        {dealEvent.fromStage}
                    </span>
                    <svg
                        className="w-5 h-5 text-blue-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <span className="truncate max-w-[100px]" title={dealEvent.toStage}>
                        {dealEvent.toStage}
                    </span>
                </span>
                </div>
                <svg
                    className={`w-6 h-6 text-blue-400 transform transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div
                className={`overflow-hidden transition-all duration-500 ${open ? "max-h-[400px] py-4 px-5" : "max-h-0 py-0 px-5"}`}
                style={{ background: open ? "#18181b" : "#111827" }}
            >
                <div
                    className={`text-gray-300 text-base mb-2 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
                    title={dealEvent.userName?.length > 16 ? dealEvent.userName : undefined}
                >
                    User: {dealEvent.userName?.length > 16 ? dealEvent.userName.slice(0, 16) + "..." : dealEvent.userName}
                </div>
                <div
                    className={`text-gray-300 text-base mb-2 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
                    title={dealEvent.changeDescription?.length > 16 ? dealEvent.changeDescription : undefined}
                >
                    Description: {dealEvent.changeDescription?.length > 16 ? dealEvent.changeDescription.slice(0, 16) + "..." : dealEvent.changeDescription}
                </div>
            </div>
        </div>
    );
}

export default DealEventCard;
