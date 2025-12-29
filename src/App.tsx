import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import StepOne from "./pages/StepOne";
import StepTwo from "./pages/StepTwo";
import Summary from "./pages/Summary";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/step-1" element={<StepOne />} />
      <Route path="/step-2" element={<StepTwo />} />
      <Route path="/summary" element={<Summary />} />
    </Routes>
  );
}
