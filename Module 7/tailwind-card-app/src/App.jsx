import React from "react";
import PasswordGenerator from "./activity2/PasswordGenerator";
import PasswordGeneratorActivity1 from "./PasswordGenerator"; // Activity 1

function App() {
  return (
    <div className="p-6 space-y-12">

      <section>
        <h1 className="text-2xl font-bold mb-4">Activity 1 – Basic Password Generator</h1>
        <PasswordGeneratorActivity1 />
      </section>

      <section>
        <h1 className="text-2xl font-bold mb-4">Activity 2 – Advanced Password Generator</h1>
        <PasswordGenerator />
      </section>

    </div>
  );
}

export default App;