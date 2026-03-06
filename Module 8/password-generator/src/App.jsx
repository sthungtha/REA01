import React from "react";
import PasswordGeneratorActivity1 from "./PasswordGenerator";
import PasswordGeneratorActivity2 from "./activity2/PasswordGenerator";
import PasswordGeneratorActivity3 from "./activity3/PasswordGenerator";
import PasswordGenerator from "./activity4/PasswordGenerator";

function App() {
  return (
    <div className="p-6 space-y-12">

      <section>
        <h2 className="text-2xl font-bold mb-4">Activity 1 – Basic Password Generator</h2>
        <PasswordGeneratorActivity1 />
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Activity 2 – Advanced Password Generator</h2>
        <PasswordGeneratorActivity2 />
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Activity 3 – Enhanced Password Generator</h2>
        <PasswordGeneratorActivity3 />
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Activity 4 – Advanced Password Generator (Full Version)</h2>
        <PasswordGenerator />
      </section>

    </div>
  );
}

export default App;
