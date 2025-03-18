import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion"; // 🔹 Enables animation on route changes
import EventDetail from "./pages/Eventdetails";
import Landing from "./pages/Landing";
import Navabar from "./pages/Navabar";

const AnimatedRoutes = () => {
  const location = useLocation(); // Get current route location

  return (
    <AnimatePresence mode="wait"> 
      <Routes location={location} key={location.pathname}>  
        <Route path="/" element={<Landing />} />
        <Route path="/event/:id" element={<EventDetail />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  return (
    <Router>
      <Navabar />
      <AnimatedRoutes />
    </Router>
  );
};

export default App;
