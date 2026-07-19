import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Planner from "./pages/Planner";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SavedTrips from "./pages/SavedTrips";
import Result from "./pages/Result";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/saved" element={<SavedTrips />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;