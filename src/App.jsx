import { useState } from "react";
import TeamSelector from "./components/teamSelector";
import RoastButton from "./components/roastButton";
import RoastCard from "./components/roastCard";
import LoadingSpinner from "./components/loadingSpinner";
import { generateRoast } from "./services/geminiService";
import worldCupTeams from "./data/teamsData";

const App = () => {
  const [selectedTeamA, setSelectedTeamA] = useState(null);
  const [selectedTeamB, setSelectedTeamB] = useState(null);
  const [roastText, setRoastText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isButtonDisabled = !selectedTeamA || !selectedTeamB;

  const handleSelectTeamA = (team) => {
    setSelectedTeamA(team);
    setErrorMessage("");
  };

  const handleSelectTeamB = (team) => {
    setSelectedTeamB(team);
    setErrorMessage("");
  };

  const handleRoast = async () => {
    if (!selectedTeamA || !selectedTeamB) return;

    if (selectedTeamA.code === selectedTeamB.code) {
      setErrorMessage("Pick two different teams! A team can't roast itself... or can it? 🤔");
      return;
    }

    setIsLoading(true);
    setRoastText("");
    setErrorMessage("");

    try {
      const result = await generateRoast(selectedTeamA, selectedTeamB);
      setRoastText(result);
    } catch (error) {
      console.error("Roast generation failed:", error);
      if (error.message.includes("API key")) {
        setErrorMessage(
          "🔑 Gemini API key is missing or invalid. Add your key to the .env file as VITE_GEMINI_API_KEY."
        );
      } else {
        setErrorMessage(
          "😅 Oops! The roast machine broke down. Please try again in a moment."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const availableTeamsForA = worldCupTeams.filter(
    (team) => team.code !== selectedTeamB?.code
  );

  const availableTeamsForB = worldCupTeams.filter(
    (team) => team.code !== selectedTeamA?.code
  );

  return (
    <div className="relative min-h-screen bg-grid-pattern overflow-x-hidden">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-orange-500/[0.07] rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-20 w-80 h-80 bg-red-500/[0.05] rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-amber-500/[0.05] rounded-full blur-3xl" />
      </div>

      {/* Main content */}
      <main className="relative max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        {/* Header */}
        <header className="text-center mb-10 sm:mb-14 animate-fadeIn">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-3xl sm:text-4xl animate-float">🔥</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-amber-400">
                RIVALRY
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-red-400">
                ROAST
              </span>
            </h1>
            <span className="text-3xl sm:text-4xl animate-float" style={{ animationDelay: "0.5s" }}>🔥</span>
          </div>

          <p className="text-white/40 text-sm sm:text-base font-medium tracking-wide">
            Where World Cup Banter Lives ⚽
          </p>

          <p className="text-white/25 text-xs mt-2 max-w-sm mx-auto">
            Pick two teams and let AI serve up the spiciest football commentary
          </p>
        </header>

        {/* Team selection */}
        <section className="mb-8 animate-fadeIn" style={{ animationDelay: "0.15s" }}>
          <div className="flex flex-col sm:flex-row items-stretch gap-4 sm:gap-6">
            <div className="flex-1">
              <TeamSelector
                teams={availableTeamsForA}
                selectedTeam={selectedTeamA}
                onSelectTeam={handleSelectTeamA}
                label="Team A"
                partnerId="a"
              />
            </div>

            {/* VS divider */}
            <div className="flex items-end justify-center pb-1 sm:pb-3">
              <span className="text-2xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-b from-orange-400/60 to-red-500/60">
                ⚔️
              </span>
            </div>

            <div className="flex-1">
              <TeamSelector
                teams={availableTeamsForB}
                selectedTeam={selectedTeamB}
                onSelectTeam={handleSelectTeamB}
                label="Team B"
                partnerId="b"
              />
            </div>
          </div>
        </section>

        {/* Roast button */}
        <section className="flex justify-center mb-10 animate-fadeIn" style={{ animationDelay: "0.3s" }}>
          <RoastButton
            onClick={handleRoast}
            isDisabled={isButtonDisabled}
            isLoading={isLoading}
          />
        </section>

        {/* Error message */}
        {errorMessage && (
          <div className="mb-8 error-shake">
            <div className="px-5 py-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300/90 text-sm text-center">
              {errorMessage}
            </div>
          </div>
        )}

        {/* Loading */}
        {isLoading && <LoadingSpinner />}

        {/* Roast result */}
        {roastText && !isLoading && (
          <section>
            <RoastCard
              teamA={selectedTeamA}
              teamB={selectedTeamB}
              roastText={roastText}
            />
          </section>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center animate-fadeIn" style={{ animationDelay: "0.4s" }}>
          <div className="w-12 h-px mx-auto bg-gradient-to-r from-transparent via-white/10 to-transparent mb-4" />
          <p className="text-white/15 text-xs">
            Built with ❤️ for the{" "}
            <a
              href="https://dev.to/challenges/weekend-2026-07-09"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400/40 hover:text-orange-400/60 transition-colors underline underline-offset-2"
            >
              DEV Weekend Challenge
            </a>
            {" "}• Powered by Google Gemini AI
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
