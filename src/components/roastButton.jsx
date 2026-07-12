const RoastButton = ({ onClick, isDisabled, isLoading }) => {
  return (
    <button
      id="roast-button"
      onClick={onClick}
      disabled={isDisabled || isLoading}
      className={`group relative w-full max-w-xs mx-auto px-8 py-4
                  font-bold text-lg tracking-wide rounded-2xl
                  transition-all duration-300 ease-out cursor-pointer
                  ${
                    isDisabled || isLoading
                      ? "bg-white/[0.06] text-white/20 border border-white/[0.05] cursor-not-allowed"
                      : `bg-gradient-to-r from-orange-500 via-red-500 to-orange-600
                         text-white border border-orange-400/30
                         hover:from-orange-400 hover:via-red-400 hover:to-orange-500
                         hover:shadow-[0_0_40px_rgba(249,115,22,0.4)]
                         hover:scale-[1.03]
                         active:scale-[0.98]
                         shadow-lg shadow-orange-500/20`
                  }`}
      aria-label="Generate roast for selected teams"
    >
      {/* Glow effect behind button */}
      {!isDisabled && !isLoading && (
        <div
          className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-red-500 to-orange-600
                      rounded-2xl opacity-0 group-hover:opacity-30 blur-xl
                      transition-opacity duration-500 -z-10"
        />
      )}

      <span className="flex items-center justify-center gap-2">
        {isLoading ? (
          <>
            <svg
              className="animate-spin w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            <span>Roasting...</span>
          </>
        ) : (
          <>
            <span className="text-xl">🔥</span>
            <span>Roast Them!</span>
            <span className="text-xl">🔥</span>
          </>
        )}
      </span>
    </button>
  );
};

export default RoastButton;
