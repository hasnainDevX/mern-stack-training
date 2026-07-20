import React from "react";
import { useState } from "react";
import { addPlayer } from "../../api/playerApi";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  team: "",
  isCoach: false,
  speed: 3,
  endurance: 3,
  ability: 3,
  tactical: 3,
  techniques: 3,
};

const PlayerForm = ({ onPlayerAdded }) => {
  const [form, setform] = useState(initialForm);
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      await addPlayer(form);
      setform(initialForm);
      if (onPlayerAdded) onPlayerAdded();
      setStatus("success");
    } catch (err) {
      console.error("Error adding player:", err);
      setStatus("error");
    }
  };

  const isFormValid =
    form.firstName && form.lastName && form.email && form.phone && form.team;

  const statFields = [
    { key: "speed", label: "Speed" },
    { key: "endurance", label: "Endurance" },
    { key: "ability", label: "Ability" },
    { key: "tactical", label: "Tactical" },
    { key: "techniques", label: "Techniques" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-pitch-50">
      {/* Header band */}
      <div className="bg-pitch-900 px-6 py-5">
        <h1 className="text-xl font-display font-semibold text-chalk uppercase tracking-wide">Add New Player</h1>
        <p className="text-pitch-50/80 text-sm mt-0.5">Fill in the details below</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Status banner */}
        {status === "success" && (
          <div className="flex items-center gap-2 bg-pitch-50 border border-pitch-700/20 text-pitch-700 text-sm px-4 py-3 rounded-lg">
            <span className="text-lg">✅</span>
            Player added successfully!
          </div>
        )}
        {status === "error" && (
          <div className="flex items-center gap-2 bg-card-100 border border-card-600/30 text-card-600 text-sm px-4 py-3 rounded-lg">
            <span className="text-lg">⚠️</span>
            Something went wrong. Please try again.
          </div>
        )}

        {/* Personal info section */}
        <div>
          <h2 className="text-xs font-display font-semibold text-ink/40 uppercase tracking-wide mb-3">
            Personal Info
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="firstName" className="block text-sm text-ink/60 mb-1">
                First Name
              </label>
              <input
                type="text" name="firstName" id="firstName" value={form.firstName}
                onChange={(e) => setform({ ...form, firstName: e.target.value })}
                placeholder="Hasnain"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pitch-700 focus:border-transparent transition"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm text-ink/60 mb-1">
                Last Name
              </label>
              <input
                type="text" name="lastName" id="lastName" value={form.lastName}
                onChange={(e) => setform({ ...form, lastName: e.target.value })}
                placeholder="Mughal"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pitch-700 focus:border-transparent transition"
              />
            </div>
          </div>
        </div>

        {/* Contact section */}
        <div>
          <h2 className="text-xs font-display font-semibold text-ink/40 uppercase tracking-wide mb-3">
            Contact
          </h2>
          <div className="space-y-3">
            <input
              type="email" name="email" value={form.email}
              onChange={(e) => setform({ ...form, email: e.target.value })}
              placeholder="Email address"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pitch-700 focus:border-transparent transition"
            />
            <input
              type="text" name="phone" value={form.phone}
              onChange={(e) => setform({ ...form, phone: e.target.value })}
              placeholder="Phone number"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pitch-700 focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Team section */}
        <div>
          <h2 className="text-xs font-display font-semibold text-ink/40 uppercase tracking-wide mb-3">
            Team
          </h2>
          <input
            type="text" name="team" value={form.team}
            onChange={(e) => setform({ ...form, team: e.target.value })}
            placeholder="Team name"
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pitch-700 focus:border-transparent transition mb-3"
          />

          <label
            htmlFor="isCoach"
            className="flex items-center justify-between bg-pitch-50 rounded-lg px-4 py-3 cursor-pointer"
          >
            <span className="text-sm text-ink/70">Is this a coach?</span>
            <input
              type="checkbox" id="isCoach" checked={form.isCoach}
              onChange={(e) => setform({ ...form, isCoach: e.target.checked })}
              className="w-4 h-4 accent-gold-500"
            />
          </label>
        </div>

        {/* Stats section */}
        <div>
          <h2 className="text-xs font-display font-semibold text-ink/40 uppercase tracking-wide mb-3">
            Skill Ratings
          </h2>
          <div className="space-y-4">
            {statFields.map(({ key, label }) => (
              <div key={key}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-ink/60">{label}</span>
                  <span className="font-mono font-semibold text-pitch-700">{form[key]}/5</span>
                </div>
                <input
                  type="range" min="1" max="5" name={key} value={form[key]}
                  onChange={(e) => setform({ ...form, [key]: e.target.value })}
                  className="w-full accent-pitch-700"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={!isFormValid || status === "submitting"}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-display font-semibold uppercase tracking-wide transition ${
            !isFormValid || status === "submitting"
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-pitch-900 text-chalk hover:bg-pitch-700 cursor-pointer"
          }`}
        >
          {status === "submitting" && (
            <span className="w-4 h-4 border-2 border-chalk border-t-transparent rounded-full animate-spin" />
          )}
          {status === "submitting" ? "Adding Player..." : "Add Player"}
        </button>
      </form>
    </div>
  );
};

export default PlayerForm;