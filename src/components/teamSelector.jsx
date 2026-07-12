import { useState, useRef, useEffect } from "react";

const TeamSelector = ({ teams, selectedTeam, onSelectTeam, label, partnerId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  const filteredTeams = teams.filter((team) =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchQuery("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      setSearchQuery("");
    }
  };

  const handleSelect = (team) => {
    onSelectTeam(team);
    setIsOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label
        className="block text-sm font-medium text-orange-300/80 mb-2 tracking-wider uppercase"
        htmlFor={`team-selector-${partnerId}`}
      >
        {label}
      </label>

      <button
        id={`team-selector-${partnerId}`}
        onClick={handleToggle}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5
                   bg-white/[0.06] backdrop-blur-md border border-white/[0.1]
                   rounded-xl text-left cursor-pointer
                   transition-all duration-300 ease-out
                   hover:bg-white/[0.1] hover:border-orange-400/30
                   focus:outline-none focus:ring-2 focus:ring-orange-400/40 focus:border-orange-400/30"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        {selectedTeam ? (
          <span className="flex items-center gap-3 text-white text-lg">
            <img
              src={selectedTeam.flagUrl}
              alt={`${selectedTeam.name} flag`}
              className="w-8 h-5 object-cover rounded-sm shadow-sm"
            />
            <span className="font-medium">{selectedTeam.name}</span>
          </span>
        ) : (
          <span className="text-white/40 text-lg">Pick a team...</span>
        )}

        <svg
          className={`w-5 h-5 text-white/50 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="absolute z-50 w-full mt-2 py-2
                     bg-[#1a1a2e]/95 backdrop-blur-xl border border-white/[0.1]
                     rounded-xl shadow-2xl shadow-black/50
                     animate-dropdownOpen overflow-hidden"
          role="listbox"
        >
          <div className="px-3 pb-2">
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search team..."
              className="w-full px-3 py-2.5 bg-white/[0.06] border border-white/[0.08]
                         rounded-lg text-white text-sm placeholder-white/30
                         focus:outline-none focus:border-orange-400/30 focus:bg-white/[0.08]
                         transition-all duration-200"
            />
          </div>

          <div className="max-h-56 overflow-y-auto scrollbar-thin">
            {filteredTeams.length === 0 ? (
              <div className="px-4 py-3 text-white/30 text-sm text-center">
                No teams found
              </div>
            ) : (
              filteredTeams.map((team) => (
                <button
                  key={team.code}
                  onClick={() => handleSelect(team)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left
                             transition-all duration-150 cursor-pointer
                             ${
                               selectedTeam?.code === team.code
                                 ? "bg-orange-500/20 text-orange-300"
                                 : "text-white/80 hover:bg-white/[0.08] hover:text-white"
                             }`}
                  role="option"
                  aria-selected={selectedTeam?.code === team.code}
                >
                  <img
                    src={team.flagUrl}
                    alt={`${team.name} flag`}
                    className="w-7 h-4.5 object-cover rounded-sm shadow-sm"
                  />
                  <span className="text-sm font-medium">{team.name}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamSelector;
