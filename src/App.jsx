import { useState, useEffect, useRef } from "react";
import './index.css'




export default function LimboGame() {
  const [bet, setBet] = useState(10);
  const [target, setTarget] = useState(2);
  const [currentMultiplier, setCurrentMultiplier] = useState(1.0);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState(null);
  const [crashMultiplier, setCrashMultiplier] = useState(null);
  const [history, setHistory] = useState([]);

  const intervalRef = useRef(null);

  // Handle Game Logic
  const startGame = () => {
    if (isRunning) return;

    setIsRunning(true);
    setResult(null);
    setCurrentMultiplier(1.0);

    // Random crash multiplier between 1.01x and 10x
    const randomCrash = (Math.random() * 9 + 1.01).toFixed(2);
    setCrashMultiplier(parseFloat(randomCrash));

    let multiplier = 1.0;

    intervalRef.current = setInterval(() => {
      multiplier += 0.05;
      setCurrentMultiplier(multiplier.toFixed(2));

      // Crash condition
      if (multiplier >= randomCrash) {
        clearInterval(intervalRef.current);
        setIsRunning(false);
        setResult("LOSS ❌");
        setHistory((prev) => [randomCrash, ...prev.slice(0, 4)]);
      }

      // Win condition
      if (multiplier >= target) {
        clearInterval(intervalRef.current);
        setIsRunning(false);
        setResult(`WIN ✅ Payout: ${(bet * target).toFixed(2)}`);
        setHistory((prev) => [randomCrash, ...prev.slice(0, 4)]);
      }
    }, 100);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-6">
      <div className="w-full max-w-md bg-gray-800 p-6 rounded-2xl shadow-lg space-y-6">
        <h1 className="text-2xl font-bold text-center">🎲 Limbo Casino</h1>

        {/* Input Section */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400">Bet Amount</label>
            <input
              type="number"
              min="1"
              value={bet}
              onChange={(e) => setBet(Number(e.target.value))}
              className="w-full px-3 py-2 rounded bg-gray-700 text-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400">Target Multiplier</label>
            <input
              type="number"
              step="0.1"
              min="1.01"
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="w-full px-3 py-2 rounded bg-gray-700 text-white focus:outline-none"
            />
          </div>
          <button
            onClick={startGame}
            disabled={isRunning}
            className={`w-full py-2 rounded-lg font-bold transition ${
              isRunning
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {isRunning ? "Game Running..." : "Place Bet"}
          </button>
        </div>

        {/* Counter Display */}
        <div className="text-center">
          <p className="text-lg text-gray-400">Current Multiplier</p>
          <p
            className={`text-4xl font-bold ${
              isRunning ? "text-yellow-400 animate-pulse" : "text-blue-400"
            }`}
          >
            {currentMultiplier}×
          </p>
        </div>

        {/* Result */}
        {result && (
          <div className="text-center text-xl font-semibold">
            {result}
          </div>
        )}

        {/* History */}
        <div>
          <h2 className="text-lg font-bold mb-2">📜 Last 5 Crashes</h2>
          <div className="flex gap-2 flex-wrap">
            {history.length === 0 && <p className="text-gray-500">No history yet</p>}
            {history.map((val, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full bg-gray-700 text-sm font-bold"
              >
                {val}×
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
