import React, { useState, useCallback } from "react";

const PasswordGeneratorActivity2 = () => {
  const [length, setLength] = useState(12);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [symbolAllowed, setSymbolAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generatePassword = useCallback(() => {
    let lower = "abcdefghijklmnopqrstuvwxyz";
    let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let numbers = "0123456789";
    let symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let pool = lower + upper;
    let mandatory = [];

    if (numberAllowed) {
      pool += numbers;
      mandatory.push(numbers[Math.floor(Math.random() * numbers.length)]);
    }

    if (symbolAllowed) {
      pool += symbols;
      mandatory.push(symbols[Math.floor(Math.random() * symbols.length)]);
    }

    mandatory.push(lower[Math.floor(Math.random() * lower.length)]);
    mandatory.push(upper[Math.floor(Math.random() * upper.length)]);

    let remaining = Math.max(0, length - mandatory.length);
    let result = [...mandatory];

    for (let i = 0; i < remaining; i++) {
      result.push(pool[Math.floor(Math.random() * pool.length)]);
    }

    result = result.sort(() => Math.random() - 0.5);

    setPassword(result.join(""));
    setCopied(false);
  }, [length, numberAllowed, symbolAllowed]);

  const copyToClipboard = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const strength = (() => {
    let score = 0;
    if (length >= 12) score++;
    if (numberAllowed) score++;
    if (symbolAllowed) score++;
    if (length >= 16) score++;
    return ["Weak", "Medium", "Strong", "Very Strong"][score] || "Weak";
  })();

  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-900 text-orange-400">
      <h3 className="text-white text-center my-3 text-xl font-bold">
      </h3>

      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-1 px-3 bg-gray-800 text-white"
          placeholder="Generated password"
          readOnly
        />
        <button
          onClick={copyToClipboard}
          className={"px-3 py-1 text-white " + (copied ? "bg-green-600" : "bg-blue-700")}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <button
        onClick={generatePassword}
        className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 rounded mb-4"
      >
        Generate Password
      </button>

      <div className="flex flex-col gap-3 text-sm">
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={6}
            max={30}
            value={length}
            className="cursor-pointer"
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <label>Length: {length}</label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label>Include Numbers</label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={symbolAllowed}
            onChange={() => setSymbolAllowed((prev) => !prev)}
          />
          <label>Include Symbols</label>
        </div>
      </div>

      <p className="text-xs text-gray-300 mt-3">
        Password Strength: <span className="font-bold">{strength}</span>
      </p>
    </div>
  );
};

export default PasswordGeneratorActivity2;