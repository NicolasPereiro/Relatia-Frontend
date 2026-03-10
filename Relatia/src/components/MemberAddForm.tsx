import React, { useState, useEffect } from "react";
import MessageAlert from "./MessageAlert";
import type { User } from "../models/user";
import { getMembers, createUser } from "../services/userService";
import { getTeams } from "../services/teamService";
import Select from "react-select";

interface Props {
  setMembers: React.Dispatch<React.SetStateAction<User[]>>;
  companyId: string;
}

function MemberAddForm({ setMembers, companyId }: Props) {
  const [form, setForm] = useState({
    email: "",
    teamId: "",
    teamName: "",
  });

  const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);
  const [teams, setTeams] = useState<{ id: string; name: string }[]>([]);
  const [loadingTeams, setLoadingTeams] = useState(true);

  useEffect(() => {
    const fetchTeams = async () => {
      setLoadingTeams(true);
      const data = await getTeams(companyId);
      setTeams(data);
      setLoadingTeams(false);
    };
    fetchTeams();
  }, [companyId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTeamSelect = (option: { value: string; label: string } | null) => {
    setForm((prev) => ({
      ...prev,
      teamId: option ? option.value : "",
      teamName: option ? option.label : "",
    }));
  };

  const teamOptions = teams.map(team => ({
    value: team.id,
    label: team.name,
  }));

  const noTeams = !loadingTeams && teamOptions.length === 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (noTeams) return;

    setAlert(null);
    await createUser(form.email, companyId, form.teamId, form.teamName)
      .then(async () => {
        setAlert({
          description: "User invited successfully!",
          severity: "success",
        });
        const updatedMembers = await getMembers(companyId);
        setMembers(updatedMembers);
      })
      .catch((error) => {
        setAlert({
          description: error.message || "Error inviting user.",
          severity: "error",
        });
      });
  };

  return (
    <div className="flex items-center min-h-screen">
      <div className="w-full max-w-3xl ml-8 flex flex-col relative">
        <h2 className="text-3xl font-bold text-gray-100 mb-8">Invite a member</h2>
        {noTeams && (
          <div className="mb-6 p-4 bg-red-900 border border-red-700 rounded text-red-200 font-semibold text-center">
            You must create at least one team for this company before inviting members.
          </div>
        )}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-6 p-6 bg-gray-900 rounded shadow-lg border border-gray-700"
          encType="multipart/form-data"
          id="user-form"
        >
          <div className="flex flex-col">
            <label htmlFor="email" className="mb-2 font-semibold text-gray-200">Email</label>
            <input
              type="text"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="border border-gray-700 bg-gray-800 text-gray-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200 ease-in-out focus:scale-105"
              placeholder="Member email"
              required
              disabled={noTeams}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="teamId" className="mb-2 font-semibold text-gray-200">Team</label>
            <Select
              options={teamOptions}
              onChange={handleTeamSelect}
              value={teamOptions.find(option => option.value === form.teamId) || null}
              placeholder={loadingTeams ? "Loading teams..." : "Select or search a team..."}
              isClearable
              isDisabled={noTeams || loadingTeams}
              className="react-select-container mb-2"
              classNamePrefix="react-select"
              required
              styles={{
                control: (base) => ({
                  ...base,
                  backgroundColor: "#1a202c",
                  borderColor: "#374151",
                  color: "#f3f4f6",
                }),
                singleValue: (base) => ({
                  ...base,
                  color: "#f3f4f6",
                }),
                menu: (base) => ({
                  ...base,
                  backgroundColor: "#1a202c",
                  color: "#f3f4f6",
                }),
                option: (base, state) => ({
                  ...base,
                  backgroundColor: state.isFocused ? "#2563eb" : "#1a202c",
                  color: "#f3f4f6",
                }),
                input: (base) => ({
                  ...base,
                  color: "#f3f4f6", 
                }),
              }}
            />
          </div>
          <div className="col-span-2 flex justify-end mt-4">
            <button
              type="submit"
              className={`bg-blue-700 text-white px-6 py-2 rounded font-semibold shadow ${noTeams ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-800"}`}
              disabled={noTeams}
            >
              Invite Member
            </button>
          </div>
        </form>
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
    </div>
  );
}

export default MemberAddForm;
