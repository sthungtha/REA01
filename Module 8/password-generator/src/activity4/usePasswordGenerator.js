import { useCallback, useMemo } from "react";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";
const SIMILAR = /[il1o0O]/g;

export default function usePasswordGenerator(options) {
  const { length, allowNumbers, allowSymbols, excludeSimilar, count } = options;

  const buildCharset = useCallback(() => {
    let set = LETTERS;
    if (allowNumbers) set += NUMBERS;
    if (allowSymbols) set += SYMBOLS;
    if (excludeSimilar) set = set.replace(SIMILAR, "");
    return set;
  }, [allowNumbers, allowSymbols, excludeSimilar]);

  const generateOne = useCallback(() => {
    const charset = buildCharset();
    if (!charset.length) return "";
    let out = "";
    for (let i = 0; i < length; i++) {
      out += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return out;
  }, [buildCharset, length]);

  const generatePasswords = useCallback(() => {
    const arr = [];
    for (let i = 0; i < count; i++) arr.push(generateOne());
    return arr;
  }, [generateOne, count]);

  const passwords = useMemo(() => generatePasswords(), [generatePasswords]);

  const strength = useMemo(() => {
    const charset = buildCharset();
    const pool = charset.length;
    const entropy = Math.log2(Math.pow(pool || 1, length));
    const score = entropy > 80 ? 4 : entropy > 60 ? 3 : entropy > 40 ? 2 : entropy > 20 ? 1 : 0;
    const labels = ["Very weak", "Weak", "Fair", "Strong", "Very strong"];
    return { score, label: labels[score], entropy: Math.round(entropy) };
  }, [buildCharset, length]);

  return { passwords, generatePasswords, strength };
}
