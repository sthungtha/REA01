import React from "react";
import Activity6 from "./activities/activity6/Activity6";
import Activity7 from "./activities/activity7/Activity7";

function App() {
  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-10">
        React Practical Activities
      </h1>

      <section className="p-6 bg-white rounded-lg shadow mb-10">
        <Activity6 />
      </section>

      <section className="p-6 bg-white rounded-lg shadow">
        <Activity7 />
      </section>
    </div>
  );
}

export default App;


