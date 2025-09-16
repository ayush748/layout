import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Dashboard from "./pages/Dashboard";
import Dashboard from "./pages/Dashboard"
import Students from "./pages/Students";
// import Alumni from "./pages/Alumni";
import Alumni from "./pages/Alumni"
import Events from "./pages/Events";
import Jobs from "./pages/Jobs";
import PageLayout from "./Components/Layout/PageLayout"

export default function AppRouter() {
  return (
      <BrowserRouter>
    <PageLayout>

            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/students" element={<Students />} /> 
                <Route path="/alumni" element={<Alumni />} />
                <Route path="/events" element={<Events />} />
                <Route path="/jobs" element={<Jobs />} /> 
            </Routes>
    </PageLayout>
        </BrowserRouter>
    
  );
}
