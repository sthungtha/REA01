import React from "react";

const PasswordStrength = ({ strength }) => {
  if (!strength) return null;

  const bars = Array.from({ length: 4 }).map((_, i) => (
    <div
      key={i}
      style={{
        width: 24,
        height: 8,
        marginRight: 6,
        background: i < strength.score ? (strength.score >= 3 ? "#34D399" : "#F59E0B") : "#374151",
        borderRadius: 4,
      }}
    />
  ));

  return (
    <div className="flex items-center gap-3 mt-3">
      <div className="flex">{bars}</div>
      <div className="text-sm text-gray-300">
        <strong>{strength.label}</strong> — {strength.entropy} bits
      </div>
    </div>
  );
};

export default PasswordStrength;
