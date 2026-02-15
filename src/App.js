import React from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import LostFound from "./components/LostFound";
import Complaints from "./components/Complaints";
import Volunteers from "./components/volunteers";
import SummaryCard from "./components/SummaryCard";
import Auth from "./components/Auth";

function App() {
  return (
    <div>

      <Navbar />
      <Auth />
      <Dashboard />
      <LostFound />
      <Complaints />
      <Volunteers />
      <SummaryCard />
    </div>
  );
}

export default App;
