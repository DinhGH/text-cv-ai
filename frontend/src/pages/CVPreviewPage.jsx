/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CVRenderer from "../components/CVRenderer";

export default function CVPreviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cvData, setCvData] = useState(null);

  useEffect(() => {
    // Load CV from localStorage
    const savedCV = localStorage.getItem(`cv_${id}`);
    if (savedCV) {
      setCvData(JSON.parse(savedCV));
    } else {
      // If no CV found, redirect to home
      navigate("/");
    }
  }, [id, navigate]);

  const handleEdit = () => {
    navigate("/");
  };

  const handleSaveChanges = (updatedData) => {
    // Save updated data to localStorage
    localStorage.setItem(`cv_${id}`, JSON.stringify(updatedData));
    setCvData(updatedData);
  };

  if (!cvData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-600">Loading CV...</p>
      </div>
    );
  }

  return (
    <CVRenderer data={cvData} onEdit={handleEdit} onSave={handleSaveChanges} />
  );
}
