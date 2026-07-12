const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center gap-4 py-8 animate-fadeIn">
      {/* Animated fire/football spinner */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-orange-500 border-r-amber-400 animate-spin" />
        <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-red-500 border-l-orange-400 animate-spin-reverse" />
        <div className="absolute inset-0 flex items-center justify-center text-2xl animate-pulse">
          ⚽
        </div>
      </div>

      {/* Loading text */}
      <div className="flex items-center gap-1">
        <span className="text-white/60 text-sm font-medium tracking-wide">
          Cooking up some heat
        </span>
        <span className="flex gap-0.5">
          <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce-dot-1" />
          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce-dot-2" />
          <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce-dot-3" />
        </span>
      </div>

      {/* Fun loading messages */}
      <p className="text-white/30 text-xs italic animate-pulse">
        🔥 Warming up the commentary booth...
      </p>
    </div>
  );
};

export default LoadingSpinner;
