import { PDFDownloadLink } from "@react-pdf/renderer";
import ResumePDF from "../ResumePDF";
import { useState, useEffect } from "react";

export default function ModernDarkTemplate({ data, onEdit, onSave }) {
  const [editData, setEditData] = useState(data);
  const [editingFields, setEditingFields] = useState({});

  useEffect(() => {
    if (onSave && editData !== data) {
      onSave(editData);
    }
  }, [data, editData, onSave]);

  const toggleEdit = (field) => {
    setEditingFields((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const updateField = (field, value) => {
    setEditData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const updateExperience = (index, field, value) => {
    const updated = [...editData.experience];
    updated[index] = { ...updated[index], [field]: value };
    setEditData((prev) => ({ ...prev, experience: updated }));
  };

  const updateEducation = (index, field, value) => {
    const updated = [...editData.education];
    updated[index] = { ...updated[index], [field]: value };
    setEditData((prev) => ({ ...prev, education: updated }));
  };

  const updateSkill = (index, value) => {
    const updated = [...editData.skills];
    updated[index] = value;
    setEditData((prev) => ({ ...prev, skills: updated }));
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 mb-6">
          <button
            onClick={onEdit}
            className="px-4 py-2 border border-slate-300 text-slate-700 rounded hover:bg-slate-50 text-sm"
          >
            Back to Form
          </button>
          <PDFDownloadLink
            document={<ResumePDF data={editData} template="modern-dark" />}
            fileName={`${(editData.name || "cv").replace(/\s+/g, "_")}_cv.pdf`}
          >
            {({ loading }) => (
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm">
                {loading ? "Preparing..." : "Download PDF"}
              </button>
            )}
          </PDFDownloadLink>
        </div>

        {/* CV Content - Modern Dark Theme */}
        <div
          className="bg-black text-white shadow-2xl"
          style={{ aspectRatio: "210/297" }}
        >
          {/* Header with geometric design */}
          <div className="relative p-8 pb-6">
            <div className="absolute top-0 left-0 w-64 h-64 opacity-10">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <polygon points="0,0 200,0 200,200" fill="white" />
                <line
                  x1="0"
                  y1="0"
                  x2="200"
                  y2="200"
                  stroke="white"
                  strokeWidth="1"
                />
                <line
                  x1="50"
                  y1="0"
                  x2="200"
                  y2="150"
                  stroke="white"
                  strokeWidth="1"
                />
                <line
                  x1="100"
                  y1="0"
                  x2="200"
                  y2="100"
                  stroke="white"
                  strokeWidth="1"
                />
              </svg>
            </div>

            <div className="relative flex justify-between items-start">
              <div className="flex-1">
                <h1
                  className="text-5xl font-bold mb-2 cursor-pointer hover:bg-slate-800 p-1"
                  onClick={() => toggleEdit("name")}
                >
                  {editingFields.name ? (
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      onBlur={() => toggleEdit("name")}
                      autoFocus
                      className="bg-slate-700 border border-blue-500 p-2 rounded w-full text-white"
                    />
                  ) : (
                    editData.name?.toUpperCase() || "YOUR NAME"
                  )}
                </h1>
                <div
                  className="inline-block border border-white px-4 py-1 text-sm cursor-pointer hover:bg-slate-800"
                  onClick={() => toggleEdit("jobTitle")}
                >
                  {editingFields.jobTitle ? (
                    <input
                      type="text"
                      value={editData.jobTitle || ""}
                      onChange={(e) => updateField("jobTitle", e.target.value)}
                      onBlur={() => toggleEdit("jobTitle")}
                      autoFocus
                      className="bg-slate-700 border border-blue-500 p-1 rounded text-white"
                    />
                  ) : (
                    editData.jobTitle || "JOB TITLE"
                  )}
                </div>
              </div>

              {/* Profile Photo */}
              <div className="ml-8">
                {editData.photo ? (
                  <img
                    src={editData.photo}
                    alt="Profile"
                    className="w-32 h-32 object-cover"
                  />
                ) : (
                  <div className="w-32 h-32 bg-slate-700 flex items-center justify-center text-xs">
                    No Photo
                  </div>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="mt-6 flex gap-8 text-sm">
              <div className="flex items-center gap-2">
                <span>📞</span>
                <span
                  className="cursor-pointer hover:bg-slate-800 p-1"
                  onClick={() => toggleEdit("phone")}
                >
                  {editingFields.phone ? (
                    <input
                      type="text"
                      value={editData.phone || ""}
                      onChange={(e) => updateField("phone", e.target.value)}
                      onBlur={() => toggleEdit("phone")}
                      autoFocus
                      className="bg-slate-700 border border-blue-500 p-1 rounded text-white w-full"
                    />
                  ) : (
                    editData.phone || "Phone"
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span>📧</span>
                <span
                  className="cursor-pointer hover:bg-slate-800 p-1"
                  onClick={() => toggleEdit("email")}
                >
                  {editingFields.email ? (
                    <input
                      type="text"
                      value={editData.email || ""}
                      onChange={(e) => updateField("email", e.target.value)}
                      onBlur={() => toggleEdit("email")}
                      autoFocus
                      className="bg-slate-700 border border-blue-500 p-1 rounded text-white w-full"
                    />
                  ) : (
                    editData.email || "Email"
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span>🌐</span>
                <span
                  className="cursor-pointer hover:bg-slate-800 p-1 text-xs"
                  onClick={() => toggleEdit("portfolio")}
                >
                  {editingFields.portfolio ? (
                    <input
                      type="text"
                      value={editData.portfolio || ""}
                      onChange={(e) => updateField("portfolio", e.target.value)}
                      onBlur={() => toggleEdit("portfolio")}
                      autoFocus
                      className="bg-slate-700 border border-blue-500 p-1 rounded text-white w-full"
                    />
                  ) : (
                    editData.portfolio || "Portfolio"
                  )}
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700"></div>

          {/* Main Content */}
          <div className="grid grid-cols-5 gap-0">
            {/* Left Column */}
            <div className="col-span-2 bg-slate-900 p-6 space-y-6 text-sm">
              {/* About Me */}
              <div>
                <h3 className="font-bold text-lg mb-3">ABOUT ME</h3>
                <p
                  className="text-slate-300 leading-relaxed text-xs cursor-pointer hover:bg-slate-800 p-1"
                  onClick={() => toggleEdit("summary")}
                >
                  {editingFields.summary ? (
                    <textarea
                      value={editData.summary || ""}
                      onChange={(e) => updateField("summary", e.target.value)}
                      onBlur={() => toggleEdit("summary")}
                      autoFocus
                      className="bg-slate-700 border border-blue-500 p-2 rounded text-white w-full"
                      rows={4}
                    />
                  ) : (
                    editData.summary || "Summary here..."
                  )}
                </p>
              </div>

              {/* Skills */}
              {Array.isArray(editData.skills) && editData.skills.length > 0 && (
                <div>
                  <h3 className="font-bold text-lg mb-3">SKILLS</h3>
                  <div className="space-y-3">
                    {editData.skills.slice(0, 5).map((skill, i) => (
                      <div key={i}>
                        <div
                          className="mb-1 text-xs cursor-pointer hover:bg-slate-800 p-1"
                          onClick={() => toggleEdit(`skill-${i}`)}
                        >
                          {editingFields[`skill-${i}`] ? (
                            <input
                              type="text"
                              value={skill}
                              onChange={(e) => updateSkill(i, e.target.value)}
                              onBlur={() => toggleEdit(`skill-${i}`)}
                              autoFocus
                              className="bg-slate-700 border border-blue-500 p-1 rounded text-white w-full"
                            />
                          ) : (
                            skill
                          )}
                        </div>
                        <div className="bg-slate-700 h-1 rounded-full overflow-hidden">
                          <div
                            className="bg-white h-full"
                            style={{ width: "80%" }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Language */}
              <div>
                <h3 className="font-bold text-lg mb-3">LANGUAGE</h3>
                <div className="space-y-2 text-xs">
                  {["English", "Spanish", "French"].map((lang, i) => (
                    <div key={i}>
                      <div className="mb-1">{lang}</div>
                      <div className="bg-slate-700 h-1 rounded-full overflow-hidden">
                        <div
                          className="bg-white h-full"
                          style={{ width: `${90 - i * 10}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-span-3 p-6 space-y-6">
              {/* Education */}
              {Array.isArray(editData.education) &&
                editData.education.length > 0 && (
                  <div>
                    <h3 className="font-bold text-lg mb-4 border-b border-slate-700 pb-2">
                      EDUCATION
                    </h3>
                    {editData.education.map((edu, i) => (
                      <div key={i} className="mb-4">
                        <div
                          className="font-bold text-sm cursor-pointer hover:bg-slate-800 p-1 inline-block"
                          onClick={() => toggleEdit(`edu-degree-${i}`)}
                        >
                          {editingFields[`edu-degree-${i}`] ? (
                            <input
                              type="text"
                              value={edu.degree}
                              onChange={(e) =>
                                updateEducation(i, "degree", e.target.value)
                              }
                              onBlur={() => toggleEdit(`edu-degree-${i}`)}
                              autoFocus
                              className="bg-slate-700 border border-blue-500 p-1 rounded text-white"
                            />
                          ) : (
                            edu.degree
                          )}
                        </div>
                        <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
                          <span>{edu.institution}</span>
                          <span className="border border-slate-600 px-2 py-0.5 rounded-full">
                            {edu.dates}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400">
                          {edu.location || editData.address}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              {/* Experience */}
              {Array.isArray(editData.experience) &&
                editData.experience.length > 0 && (
                  <div>
                    <h3 className="font-bold text-lg mb-4 border-b border-slate-700 pb-2">
                      EXPERIENCE
                    </h3>
                    {editData.experience.map((exp, i) => (
                      <div key={i} className="mb-5">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div
                              className="font-bold text-sm cursor-pointer hover:bg-slate-800 p-1"
                              onClick={() => toggleEdit(`exp-title-${i}`)}
                            >
                              {editingFields[`exp-title-${i}`] ? (
                                <input
                                  type="text"
                                  value={exp.title}
                                  onChange={(e) =>
                                    updateExperience(i, "title", e.target.value)
                                  }
                                  onBlur={() => toggleEdit(`exp-title-${i}`)}
                                  autoFocus
                                  className="bg-slate-700 border border-blue-500 p-1 rounded text-white"
                                />
                              ) : (
                                exp.title
                              )}
                            </div>
                            <div className="text-xs text-slate-400">
                              {exp.company}
                            </div>
                          </div>
                          <span className="text-xs text-slate-400">
                            {exp.dates}
                          </span>
                        </div>
                        {Array.isArray(exp.description) && (
                          <ul className="text-xs text-slate-300 space-y-1 ml-4">
                            {exp.description.map((desc, j) => (
                              <li key={j} className="list-disc">
                                {desc}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
