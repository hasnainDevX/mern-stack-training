import React from "react";
import { useState, useEffect } from "react";
import { getPlayerWithId, updatePlayer, deletePlayer } from "../../api/playerApi";

const PlayerSingle = ({ playerId, onClose, onPlayerUpdated }) => {
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchPlayer = async () => {
      setLoading(true);
      try {
        const response = await getPlayerWithId(playerId);
        setPlayer(response.data);
      } catch (error) {
        console.error("Error fetching player:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlayer();
  }, [playerId]);

  const handleEditClick = () => {
    setEditForm({ ...player });
    setIsEditing(true);
  };

  const handleCancelClick = () => {
    setEditForm(null);
    setIsEditing(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await updatePlayer(playerId, editForm);
      setPlayer(response.data);
      setIsEditing(false);
      if (onPlayerUpdated) onPlayerUpdated();
    } catch (error) {
      console.error("Error updating player:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(`Delete ${player.firstName} ${player.lastName}? This cannot be undone.`);
    if (!confirmed) return;

    setDeleting(true);
    try {
      await deletePlayer(playerId);
      if (onPlayerUpdated) onPlayerUpdated();
      onClose();
    } catch (error) {
      console.error("Error deleting player:", error);
    } finally {
      setDeleting(false);
    }
  };

  const statFields = [
    { key: "speed", label: "Speed" },
    { key: "endurance", label: "Endurance" },
    { key: "ability", label: "Ability" },
    { key: "tactical", label: "Tactical" },
    { key: "techniques", label: "Techniques" },
  ];

  return (
    <div
      className="fixed inset-0 bg-ink/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-lg max-w-md w-full p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-ink/40 hover:text-ink text-sm"
        >
          ✕
        </button>

        {loading && <p className="text-ink/40 text-sm">Loading player details...</p>}
        {!loading && !player && <p className="text-ink/40 text-sm">Player not found.</p>}

        {!loading && player && (
          <>
            {/* Name + badge */}
            <div className="flex items-start justify-between mb-3 pr-6">
              {isEditing ? (
                <div className="flex gap-2">
                  <input
                    type="text" value={editForm.firstName}
                    onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                    className="border rounded px-2 py-1 text-sm w-24 focus:outline-none focus:ring-2 focus:ring-pitch-700"
                  />
                  <input
                    type="text" value={editForm.lastName}
                    onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                    className="border rounded px-2 py-1 text-sm w-24 focus:outline-none focus:ring-2 focus:ring-pitch-700"
                  />
                </div>
              ) : (
                <h3 className="font-display font-semibold text-lg text-ink">
                  {player.firstName} {player.lastName}
                </h3>
              )}

              {!isEditing && (
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    player.isCoach ? "bg-gold-100 text-gold-700" : "bg-pitch-50 text-pitch-700"
                  }`}
                >
                  {player.isCoach ? "Coach" : "Player"}
                </span>
              )}
            </div>

            {/* Team */}
            {isEditing ? (
              <input
                type="text" value={editForm.team}
                onChange={(e) => setEditForm({ ...editForm, team: e.target.value })}
                className="border rounded px-2 py-1 text-sm w-full mb-2 focus:outline-none focus:ring-2 focus:ring-pitch-700"
                placeholder="Team"
              />
            ) : (
              <p className="text-sm text-ink/60">{player.team}</p>
            )}

            {/* Email + Phone */}
            {isEditing ? (
              <div className="flex flex-col gap-2 mt-2">
                <input
                  type="email" value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="border rounded px-2 py-1 text-sm w-full focus:outline-none focus:ring-2 focus:ring-pitch-700"
                  placeholder="Email"
                />
                <input
                  type="text" value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  className="border rounded px-2 py-1 text-sm w-full focus:outline-none focus:ring-2 focus:ring-pitch-700"
                  placeholder="Phone"
                />
              </div>
            ) : (
              <p className="text-xs text-ink/40">{player.email} · {player.phone}</p>
            )}

            {/* isCoach toggle (edit mode only) */}
            {isEditing && (
              <label className="flex items-center justify-between bg-pitch-50 rounded-lg px-3 py-2 mt-3 cursor-pointer">
                <span className="text-sm text-ink/70">Is this a coach?</span>
                <input
                  type="checkbox" checked={editForm.isCoach}
                  onChange={(e) => setEditForm({ ...editForm, isCoach: e.target.checked })}
                  className="w-4 h-4 accent-gold-500"
                />
              </label>
            )}

            {/* Stats */}
            {isEditing ? (
              <div className="space-y-3 mt-4">
                {statFields.map(({ key, label }) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-ink/60">{label}</span>
                      <span className="font-mono text-pitch-700">{editForm[key]}/5</span>
                    </div>
                    <input
                      type="range" min="1" max="5" value={editForm[key]}
                      onChange={(e) => setEditForm({ ...editForm, [key]: e.target.value })}
                      className="w-full accent-pitch-700"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-1 mt-3 font-mono text-xs text-pitch-700">
                {player.speed && <div>Speed {player.speed}/5</div>}
                {player.endurance && <div>Endurance {player.endurance}/5</div>}
                {player.ability && <div>Ability {player.ability}/5</div>}
                {player.tactical && <div>Tactical {player.tactical}/5</div>}
                {player.techniques && <div>Techniques {player.techniques}/5</div>}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-2 mt-5 pt-4 border-t border-gray-100">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex-1 bg-pitch-900 hover:bg-pitch-700 text-chalk text-sm font-medium py-2 rounded-lg disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                  <button
                    onClick={handleCancelClick}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-ink/70 text-sm font-medium py-2 rounded-lg"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleEditClick}
                    className="flex-1 cursor-pointer bg-pitch-50 hover:bg-pitch-100 text-pitch-700 text-sm font-medium py-2 rounded-lg"
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className="flex-1 cursor-pointer bg-card-100 hover:bg-card-100/70 text-card-600 text-sm font-medium py-2 rounded-lg disabled:opacity-50"
                  >
                    {deleting ? "Deleting..." : "Delete"}
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PlayerSingle;