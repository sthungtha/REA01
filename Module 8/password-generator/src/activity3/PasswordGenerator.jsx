import React, { useState, useCallback, useEffect } from "react";

const PasswordGeneratorActivity3 = () => {
  const [length, setLength] = useState(10);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [excludeSimilar, setExcludeSimilar] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const passwordGenerator = useCallback(() => {
    if (!numberAllowed && !characterAllowed) {
      setError("Select at least one character type.");
      setPassword("");
      return;
    }

    setError("");

    let base = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let numbers = "0123456789";
    let symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";
    let similar = "il1Lo0O";

    let str = base;

    if (numberAllowed) str += numbers;
    if (characterAllowed) str += symbols;
    if (excludeSimilar) {
      str = str
        .split("")
        .filter((c) => !similar.includes(c))
        .join("");
    }

    let pass = "";
    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, characterAllowed, excludeSimilar]);

  const copyPasswordToClipboard = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const strength = (() => {
    let score = 0;
    if (length >= 12) score++;
    if (numberAllowed) score++;
    if (characterAllowed) score++;
    if (length >= 16) score++;
    return ["Weak", "Medium", "Strong", "Very Strong"][score] || "Weak";
  })();

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, characterAllowed, excludeSimilar, passwordGenerator]);

  useEffect(() => {
    const handleKeys = (e) => {
      if (e.ctrlKey && e.key === "g") {
        e.preventDefault();
        passwordGenerator();
      }
      if (e.ctrlKey && e.key === "c") {
        e.preventDefault();
        copyPasswordToClipboard();
      }
    };
    window.addEventListener("keydown", handleKeys);
    return () => window.removeEventListener("keydown", handleKeys);
  }, [passwordGenerator, password]);

  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-4 my-8 bg-gray-900 text-orange-400">
      <h1 className="text-white text-center my-3 text-xl font-bold">
        Activity 3 – Password Generator
      </h1>

      {error && (
        <p className="text-red-400 text-sm text-center mb-2">{error}</p>
      )}

      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-1 px-3 bg-gray-800 text-white"
          placeholder="Generated password"
          readOnly
        />
        <button
          onClick={copyPasswordToClipboard}
          className={
            "px-3 py-1 text-white " +
            (copied ? "bg-green-600" : "bg-blue-700")
          }
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <button
        onClick={passwordGenerator}
        className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 rounded mb-4"
      >
        Generate Password
      </button>

      <div className="flex flex-col gap-3 text-sm">

        <div className="flex items-center gap-2">
          <input
            type="range"
            min={6}
            max={100}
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
            checked={characterAllowed}
            onChange={() => setCharacterAllowed((prev) => !prev)}
          />
          <label>Include Symbols</label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={excludeSimilar}
            onChange={() => setExcludeSimilar((prev) => !prev)}
          />
          <label>Exclude Similar Characters (i, l, 1, o, 0)</label>
        </div>
      </div>

      <p className="text-xs text-gray-300 mt-3">
        Password Strength: <span className="font-bold">{strength}</span>
      </p>

      <p className="text-xs text-gray-500 mt-2">
        Shortcuts: <strong>Ctrl + G</strong> (Generate),{" "}
        <strong>Ctrl + C</strong> (Copy)
      </p>
    </div>
  );
};

export default PasswordGeneratorActivity3;