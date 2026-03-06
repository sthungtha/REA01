import React, { useState, useCallback, useEffect, useRef } from "react";
import usePasswordGenerator from "./usePasswordGenerator";
import PasswordStrength from "./PasswordStrength";

const PasswordGenerator = () => {
  const [length, setLength] = useState(12);
  const [allowNumbers, setAllowNumbers] = useState(true);
  const [allowSymbols, setAllowSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(false);
  const [count, setCount] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [error, setError] = useState("");

  const { passwords, generatePasswords, strength } = usePasswordGenerator({
    length,
    allowNumbers,
    allowSymbols,
    excludeSimilar,
    count,
  });

  const inputRefs = useRef([]);

  useEffect(() => {
    if (!allowNumbers && !allowSymbols) {
      setError("Select at least one character type.");
      return;
    }
    setError("");
    generatePasswords();
  }, [length, allowNumbers, allowSymbols, excludeSimilar, count, generatePasswords]);

  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === "g") {
        e.preventDefault();
        generatePasswords();
      }
      if (e.ctrlKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        copyToClipboard(0);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [generatePasswords]);

  const copyToClipboard = useCallback(async (index) => {
    const ref = inputRefs.current[index];
    if (!ref) return;

    ref.select();
    ref.setSelectionRange(0, 99999);
    await navigator.clipboard.writeText(ref.value);

    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-5 my-8 bg-gray-900 text-gray-100">
      <h2 className="text-2xl font-semibold text-center mb-4">Practical Activity 4 — Advanced Password Generator</h2>

      <div className="mb-4">
        <div className="flex gap-3 items-center mb-2">
          <label className="flex items-center gap-2">
            <input type="range" min={6} max={128} value={length} onChange={(e) => setLength(Number(e.target.value))} />
            <span>Length: <strong>{length}</strong></span>
          </label>
          <label className="flex items-center gap-2">
            <input type="number" min={1} max={10} value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-16" />
            <span>Passwords</span>
          </label>
        </div>

        <div className="flex gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={allowNumbers} onChange={() => setAllowNumbers((s) => !s)} />
            Numbers
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={allowSymbols} onChange={() => setAllowSymbols((s) => !s)} />
            Symbols
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={excludeSimilar} onChange={() => setExcludeSimilar((s) => !s)} />
            Exclude similar characters (i, l, 1, o, 0)
          </label>
        </div>

        {error && <div className="text-red-400 mt-2">{error}</div>}
      </div>

      <div className="mb-4">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={() => generatePasswords()} className="bg-green-600 px-3 py-1 rounded">Generate (Ctrl+G)</button>
          <div className="text-sm text-gray-400">Shortcuts: <strong>Ctrl+G</strong> generate, <strong>Ctrl+C</strong> copy first</div>
        </div>

        <div className="space-y-2">
          {passwords.map((p, idx) => (
            <div key={idx} className="flex gap-2 items-center">
              <input
                ref={(el) => (inputRefs.current[idx] = el)}
                value={p}
                readOnly
                className="flex-1 bg-gray-800 px-3 py-2 rounded outline-none"
              />
              <button
                onClick={() => copyToClipboard(idx)}
                className={`px-3 py-1 rounded ${copiedIndex === idx ? "bg-blue-500" : "bg-blue-700"}`}
              >
                {copiedIndex === idx ? "Copied" : "Copy"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <PasswordStrength strength={strength} />
    </div>
  );
};

export default PasswordGenerator;

