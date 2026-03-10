import React, { useState, useRef, useEffect } from "react";
import type { Stage } from "../services/dealService";

interface StageDropdownProps {
  stages: Stage[];
  selected: Stage[];
  onChange: (selected: Stage[]) => void;
}

const StageDropdown: React.FC<StageDropdownProps> = ({ stages, selected, onChange }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleCheckboxChange = (stage: Stage) => {
    if (selected.includes(stage)) {
      onChange(selected.filter((s) => s !== stage));
    } else {
      onChange([...selected, stage]);
    }
  };

  return (
    <div ref={ref} className="relative" style={{ minWidth: 120, maxWidth: 180 }}>
      <button
        type="button"
        className="bg-slate-800 border border-slate-600 text-white text-xs rounded px-2 py-1 flex justify-between items-center w-full"
        style={{ minWidth: 120, maxWidth: 180 }}
        onClick={() => setOpen(!open)}
      >
        <span className="truncate">{selected.length === 0 ? "Stages" : selected.map(s => s).join(", ")}</span>
        <svg className="ml-2 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
      </button>
      {open && (
        <div className="absolute left-0 mt-1 bg-slate-800 border border-slate-700 rounded shadow z-10 p-2 text-xs text-white" style={{ minWidth: 120, maxWidth: 180 }}>
          {stages.map((stage) => (
            <label key={stage} className="flex items-center py-1 cursor-pointer text-white">
              <input
                type="checkbox"
                checked={selected.includes(stage)}
                onChange={() => handleCheckboxChange(stage)}
                className="mr-2 accent-blue-600"
              />
              {stage}
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default StageDropdown;
