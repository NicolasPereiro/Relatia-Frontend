import { useEffect, useState } from "react";
import type { Team } from "../models/team";
import TeamUpdateModal from "../components/TeamUpdateModal";
import ConfirmationMessage from "../components/ConfirmationMessage";
import MessageAlert from "../components/MessageAlert";
import { updateTeam, deleteTeam } from "../services/teamService";
import { useParams } from "react-router";
import TeamAddForm from "../components/TeamAddForm";
import TeamList from "../components/TeamList";
import { getTeams } from "../services/teamService";

function Teams() {
  const { companyId } = useParams<{ companyId: string }>();
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(false);

  // Modal and alert state
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [teamToEdit, setTeamToEdit] = useState<Team | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [teamToDelete, setTeamToDelete] = useState<Team | null>(null);
  const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);
  const [deleteDisabledMap, setDeleteDisabledMap] = useState<{ [teamId: string]: boolean }>({});

  const fetchTeams = async () => {
    setLoading(true);
    const data: Team[] = await getTeams(companyId || "");
    setTeams(data);
    setLoading(false);
    // Check deleteDisabled for each team
    const map: { [teamId: string]: boolean } = {};
    for (const team of data) {
      try {
        const hasUsers = await import("../services/userService").then(m => m.teamHasUsers(team.id));
        const hasDeals = await import("../services/dealService").then(m => m.teamHasDeals(team.id));
        map[team.id] = hasUsers || hasDeals;
      } catch {
        map[team.id] = false;
      }
    }
    setDeleteDisabledMap(map);
  };

  useEffect(() => {
    fetchTeams();
  }, [companyId]);

  // Handlers for edit/delete
  const handleEdit = (team: Team) => {
    setTeamToEdit(team);
    setEditModalOpen(true);
  };
  const handleDelete = (team: Team) => {
    setTeamToDelete(team);
    setConfirmOpen(true);
  };

  const handleUpdateTeam = async (updatedTeam: Partial<Team>) => {
    setEditModalOpen(false);
    if (teamToEdit) {
      try {
        await updateTeam(teamToEdit.companyId, teamToEdit.id, updatedTeam as Team);
        setAlert({ description: "Team updated successfully!", severity: "success" });
        fetchTeams();
      } catch (error: any) {
        setAlert({ description: error?.message || "Error updating team.", severity: "error" });
      }
      setTeamToEdit(null);
    }
  };

  const handleConfirmDelete = async (response: boolean) => {
    setConfirmOpen(false);
    if (response && teamToDelete) {
      try {
        await deleteTeam(teamToDelete.companyId, teamToDelete.id);
        setAlert({ description: "Team deleted successfully!", severity: "success" });
        fetchTeams();
      } catch (error: any) {
        setAlert({ description: error?.message || "Error deleting team.", severity: "error" });
      }
      setTeamToDelete(null);
    } else {
      setTeamToDelete(null);
    }
  };

  return (
    <div className="p-4 flex flex-row items-start gap-12 overflow-hidden" style={{ height: "100vh" }}>
      <div className="flex-1 max-w-xl">
        <TeamAddForm setTeams={setTeams} />
      </div>
      <div className="flex-1 ml-8 self-center">
        <TeamList 
          teams={teams}
          loading={loading}
          onTeamsChanged={fetchTeams}
          onEdit={handleEdit}
          onDelete={handleDelete}
          deleteDisabledMap={deleteDisabledMap}
        />
      </div>
      {editModalOpen && teamToEdit && (
        <TeamUpdateModal
          team={teamToEdit}
          isOpen={editModalOpen}
          onClose={() => { setEditModalOpen(false); setTeamToEdit(null); }}
          onUpdate={handleUpdateTeam}
        />
      )}
      {confirmOpen && teamToDelete && (
        <ConfirmationMessage
          message={`Are you sure you want to delete ${teamToDelete.name}?`}
          isOpen={confirmOpen}
          onRespond={handleConfirmDelete}
        />
      )}
      {alert && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md z-50">
          <MessageAlert description={alert.description} severity={alert.severity} />
        </div>
      )}
    </div>
  );
}

export default Teams;