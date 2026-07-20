import React from 'react'

const PlayerList = ({ players, onSelectPlayer }) => {
  if (players.length === 0) {
    return <p className="text-ink/40 text-sm">No players added yet.</p>;
  }

  return (
    <div className="space-y-3">
      {players.map((player) => (
        <div
          className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-pitch-700 cursor-pointer hover:shadow-md transition-shadow duration-300"
          key={player._id}
          onClick={() => onSelectPlayer(player._id)}
        >
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-display font-semibold text-lg text-ink">
                {player.firstName} {player.lastName}
              </h3>
            </div>

            <span
              className={`text-xs px-2 py-1 rounded-full font-medium ${
                player.isCoach
                  ? "bg-gold-100 text-gold-700"
                  : "bg-pitch-50 text-pitch-700"
              }`}
            >
              {player.isCoach ? "Coach" : "Player"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PlayerList;