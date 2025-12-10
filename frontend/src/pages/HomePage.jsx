/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CVForm from "../components/CVForm";

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async (formData) => {
    setLoading(true);
    try {
      // Extract template, photo, and customSettings before sending to AI
      const { template, photo, customSettings, ...aiInput } = formData;

      const res = await fetch("http://localhost:3001/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aiInput),
      });

      const data = await res.json();
      const cvData = { ...formData, ...data }; // Include template, photo, and customSettings back

      // Save to localStorage
      const cvId = Date.now().toString();
      localStorage.setItem(`cv_${cvId}`, JSON.stringify(cvData));

      // Navigate to CV preview page
      navigate(`/cv/${cvId}`);
    } catch (err) {
      console.error(err);
      alert("Lỗi khi gọi API. Kiểm tra console/server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-sky-50 py-12">
      <div className="container mx-auto px-4">
        <CVForm onSubmit={handleGenerate} />
        {loading && (
          <p className="text-center mt-4 text-slate-600">Generating CV... ⏳</p>
        )}
      </div>
    </div>
  );
}
