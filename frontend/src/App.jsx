import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CVPreviewPage from "./pages/CVPreviewPage";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cv/:id" element={<CVPreviewPage />} />
      </Routes>
    </Router>
  );
}

export default App;
