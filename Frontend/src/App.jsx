import React from 'react'
import PlayerForm from './components/player/PlayerForm'
import PlayerList from './components/player/PlayerList'
import PlayerSingle from './components/player/PlayerSingle'
import { useEffect, useState } from "react";
import { getPlayers } from './api/playerApi'

const App = () => {
  const [players, setPlayers] = useState([]);
  const [selectedPlayers, setSelectedPlayers] = useState(null);

  const fetchPlayers = async () => {
    try {
      const response = await getPlayers();
      setPlayers(response.data);
    } catch (error) {
      console.error("Error fetching players:", error);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  return (
    <div className="min-h-screen bg-chalk">
      <header className="bg-pitch-900 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚽</span>
            <h1 className="text-lg font-display font-semibold tracking-wide text-chalk uppercase">
              Soccer Player Manager
            </h1>
          </div>
          <span className="font-mono text-xs bg-pitch-700 text-gold-100 px-3 py-1.5 rounded-md tracking-wider">
            {players.length} {players.length === 1 ? "PLAYER" : "PLAYERS"}
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <PlayerForm onPlayerAdded={fetchPlayers} />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-sm font-display font-semibold text-pitch-700 uppercase tracking-wide mb-4">
              Roster
            </h2>
            <PlayerList
              players={players}
              onSelectPlayer={setSelectedPlayers}
            />
          </div>
        </div>
      </main>

      {selectedPlayers && (
        <PlayerSingle
          playerId={selectedPlayers}
          onClose={() => setSelectedPlayers(null)}
          onPlayerUpdated={fetchPlayers}
        />
      )}
    </div>
  )
}

export default App