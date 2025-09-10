import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import NotFound from "./pages/NotFound";
import ReRegistration from "./pages/ReRegistration";

/*
  If you later add more pages, add routes here:
    <Route path="/about" element={<About />} />
*/

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/re-registration" element={<ReRegistration />} />
      </Routes>
    </BrowserRouter>
  );
}
