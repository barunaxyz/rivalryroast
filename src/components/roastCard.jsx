import { useState, useEffect, useRef, useCallback } from "react";

const stripMarkdown = (text) => {
  return text
    .replace(/\*\*\*(.*?)\*\*\*/g, "$1")  // ***bold italic***
    .replace(/\*\*(.*?)\*\*/g, "$1")       // **bold**
    .replace(/\*(.*?)\*/g, "$1")           // *italic*
    .replace(/__(.*?)__/g, "$1")           // __bold__
    .replace(/_(.*?)_/g, "$1")             // _italic_
    .replace(/^#{1,6}\s+/gm, "")           // # headings
    .replace(/^[-*]\s+/gm, "• ");          // - bullet points
};

const RoastCard = ({ teamA, teamB, roastText }) => {
  const [isCopied, setIsCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const cleanRoastText = stripMarkdown(roastText);

  const stopSpeech = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  const startSpeech = useCallback(() => {
    stopSpeech();

    const utterance = new SpeechSynthesisUtterance(cleanRoastText);
    utterance.lang = "en-US";
    utterance.rate = 0.95;
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(
      (v) => v.lang.startsWith("en") && v.name.includes("Google")
    ) || voices.find(
      (v) => v.lang.startsWith("en") && v.name.includes("David")
    ) || voices.find(
      (v) => v.lang.startsWith("en")
    );

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  }, [cleanRoastText, stopSpeech]);

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeech();
    } else {
      startSpeech();
    }
  };

  // Auto-play speech when roast appears
  useEffect(() => {
    if (cleanRoastText) {
      const timer = setTimeout(() => startSpeech(), 600);
      return () => clearTimeout(timer);
    }
  }, [cleanRoastText, startSpeech]);

  // Cleanup on unmount
  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  const handleCopyText = async () => {
    const shareText = `🔥 Rivalry Roast 🔥\n${teamA.name} vs ${teamB.name}\n\n${cleanRoastText}\n\n— Generated at rivalryroast.app`;
    try {
      await navigator.clipboard.writeText(shareText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: "Rivalry Roast 🔥",
      text: `${teamA.name} vs ${teamB.name}\n\n${cleanRoastText}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Share failed:", err);
        }
      }
    } else {
      handleCopyText();
    }
  };

  return (
    <div className="w-full animate-cardReveal">
      {/* Card */}
      <div
        id="roast-card"
        className="relative overflow-hidden rounded-2xl
                   bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-white/[0.02]
                   backdrop-blur-xl border border-white/[0.1]
                   shadow-2xl shadow-black/30"
      >
        {/* Top gradient accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-red-500 to-amber-500" />

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Teams header */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 mb-6">
            <div className="flex flex-col items-center gap-1">
              <img
                src={teamA.flagUrl}
                alt={`${teamA.name} flag`}
                className="w-14 h-9 sm:w-16 sm:h-11 object-cover rounded shadow-md"
              />
              <span className="text-xs sm:text-sm font-semibold text-white/70 tracking-wide">
                {teamA.name}
              </span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-orange-400 to-red-500">
                VS
              </span>
              <span className="text-lg">⚔️</span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <img
                src={teamB.flagUrl}
                alt={`${teamB.name} flag`}
                className="w-14 h-9 sm:w-16 sm:h-11 object-cover rounded shadow-md"
              />
              <span className="text-xs sm:text-sm font-semibold text-white/70 tracking-wide">
                {teamB.name}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-16 h-px mx-auto bg-gradient-to-r from-transparent via-orange-400/50 to-transparent mb-6" />

          {/* Roast text */}
          <div className="space-y-3">
            {cleanRoastText.split("\n").filter(Boolean).map((paragraph, index) => (
              <p
                key={index}
                className="text-white/85 text-sm sm:text-base leading-relaxed font-body"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Branding */}
            <span className="text-xs text-white/20 flex items-center gap-1.5">
              <span>🔥</span>
              <span>Powered by Google Gemini AI</span>
            </span>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              {/* Speech toggle */}
              <button
                id="speech-roast-button"
                onClick={handleToggleSpeech}
                className={`flex items-center gap-1.5 px-4 py-2
                           border rounded-lg text-xs font-medium
                           transition-all duration-200 cursor-pointer
                           ${
                             isSpeaking
                               ? "bg-orange-500/20 border-orange-400/30 text-orange-300"
                               : "bg-white/[0.06] hover:bg-white/[0.12] border-white/[0.08] hover:border-white/[0.15] text-white/60 hover:text-white/90"
                           }`}
                aria-label={isSpeaking ? "Stop reading" : "Read aloud"}
              >
                {isSpeaking ? (
                  <>
                    <svg className="w-3.5 h-3.5 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                      <rect x="6" y="4" width="4" height="16" rx="1" />
                      <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                    <span>Stop</span>
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707A1 1 0 0112 5v14a1 1 0 01-1.707.707L5.586 15z" />
                    </svg>
                    <span>Listen</span>
                  </>
                )}
              </button>

              {/* Copy */}
              <button
                id="copy-roast-button"
                onClick={handleCopyText}
                className="flex items-center gap-1.5 px-4 py-2
                           bg-white/[0.06] hover:bg-white/[0.12]
                           border border-white/[0.08] hover:border-white/[0.15]
                           rounded-lg text-white/60 hover:text-white/90
                           text-xs font-medium
                           transition-all duration-200 cursor-pointer"
                aria-label="Copy roast text"
              >
                {isCopied ? (
                  <>
                    <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-green-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span>Copy</span>
                  </>
                )}
              </button>

              {/* Share */}
              <button
                id="share-roast-button"
                onClick={handleShare}
                className="flex items-center gap-1.5 px-4 py-2
                           bg-gradient-to-r from-orange-500/20 to-red-500/20
                           hover:from-orange-500/30 hover:to-red-500/30
                           border border-orange-400/20 hover:border-orange-400/30
                           rounded-lg text-orange-300/80 hover:text-orange-200
                           text-xs font-medium
                           transition-all duration-200 cursor-pointer"
                aria-label="Share roast"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoastCard;
