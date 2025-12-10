import { PDFDownloadLink } from "@react-pdf/renderer";
import ResumePDF from "./ResumePDF";
import { useState, useEffect } from "react";

export default function GeneratedCV({ data, onEdit, onSave }) {
  const [editData, setEditData] = useState(data);
  const [editingFields, setEditingFields] = useState({});

  // Auto-save changes to localStorage via parent component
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
    setEditData((prev) => ({
      ...prev,
      experience: updated,
    }));
  };

  const updateExperienceDescription = (index, descIndex, value) => {
    const updated = [...editData.experience];
    updated[index].description[descIndex] = value;
    setEditData((prev) => ({
      ...prev,
      experience: updated,
    }));
  };

  const updateEducation = (index, field, value) => {
    const updated = [...editData.education];
    updated[index] = { ...updated[index], [field]: value };
    setEditData((prev) => ({
      ...prev,
      education: updated,
    }));
  };

  const updateEducationDescription = (index, descIndex, value) => {
    const updated = [...editData.education];
    updated[index].description[descIndex] = value;
    setEditData((prev) => ({
      ...prev,
      education: updated,
    }));
  };

  const updateSkill = (index, value) => {
    const updated = [...editData.skills];
    updated[index] = value;
    setEditData((prev) => ({
      ...prev,
      skills: updated,
    }));
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">CV Preview</h1>
            <p className="text-slate-600 text-sm">Click any field to edit</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onEdit}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded hover:bg-slate-50 text-sm"
            >
              Back to Form
            </button>
            <PDFDownloadLink
              document={<ResumePDF data={editData} />}
              fileName={`${(editData.name || "cv").replace(
                /\s+/g,
                "_"
              )}_cv.pdf`}
            >
              {({ loading }) => (
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm">
                  {loading ? "Preparing..." : "Download PDF"}
                </button>
              )}
            </PDFDownloadLink>
          </div>
        </div>

        {/* CV Content */}
        <div className="bg-white border border-slate-200">
          {/* Header Section */}
          <div className="border-b border-slate-200 p-8">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h2
                  className="text-4xl font-bold text-slate-900 cursor-pointer hover:bg-slate-100 p-1"
                  onClick={() => toggleEdit("name")}
                >
                  {editingFields.name ? (
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      onBlur={() => toggleEdit("name")}
                      autoFocus
                      className="border border-blue-500 p-2 rounded w-full"
                    />
                  ) : (
                    editData.name
                  )}
                </h2>
                {editData.jobTitle && (
                  <div
                    className="mt-2 cursor-pointer hover:bg-slate-100 p-1 inline-block"
                    onClick={() => toggleEdit("jobTitle")}
                  >
                    {editingFields.jobTitle ? (
                      <input
                        type="text"
                        value={editData.jobTitle}
                        onChange={(e) =>
                          updateField("jobTitle", e.target.value)
                        }
                        onBlur={() => toggleEdit("jobTitle")}
                        autoFocus
                        className="border border-blue-500 p-2 rounded"
                      />
                    ) : (
                      <div className="font-semibold text-slate-700">
                        {editData.jobTitle}
                      </div>
                    )}
                  </div>
                )}
              </div>
              {/* Profile Photo */}
              {editData.photo && (
                <div className="ml-6">
                  <img
                    src={editData.photo}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border-4 border-slate-200"
                  />
                </div>
              )}
            </div>

            {/* Contact & Links */}
            <div className="grid grid-cols-3 gap-8 text-sm">
              <div>
                <div className="font-bold text-slate-900 mb-2">CONTACT</div>
                <div
                  className="text-slate-700 cursor-pointer hover:bg-slate-100 p-1"
                  onClick={() => toggleEdit("phone")}
                >
                  {editingFields.phone ? (
                    <input
                      type="text"
                      value={editData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      onBlur={() => toggleEdit("phone")}
                      autoFocus
                      className="border border-blue-500 p-1 rounded w-full"
                    />
                  ) : (
                    <div>Phone: {editData.phone || "N/A"}</div>
                  )}
                </div>
                <div
                  className="text-slate-700 cursor-pointer hover:bg-slate-100 p-1"
                  onClick={() => toggleEdit("email")}
                >
                  {editingFields.email ? (
                    <input
                      type="text"
                      value={editData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      onBlur={() => toggleEdit("email")}
                      autoFocus
                      className="border border-blue-500 p-1 rounded w-full"
                    />
                  ) : (
                    <div>Email: {editData.email || "N/A"}</div>
                  )}
                </div>
              </div>
              <div>
                <div className="font-bold text-slate-900 mb-2">ADDRESS</div>
                <div
                  className="text-slate-700 cursor-pointer hover:bg-slate-100 p-1"
                  onClick={() => toggleEdit("address")}
                >
                  {editingFields.address ? (
                    <input
                      type="text"
                      value={editData.address || ""}
                      onChange={(e) => updateField("address", e.target.value)}
                      onBlur={() => toggleEdit("address")}
                      autoFocus
                      className="border border-blue-500 p-1 rounded w-full"
                    />
                  ) : (
                    <div>{editData.address || "N/A"}</div>
                  )}
                </div>
              </div>
              <div>
                <div className="font-bold text-slate-900 mb-2">PORTFOLIO</div>
                <div
                  className="text-slate-700 cursor-pointer hover:bg-slate-100 p-1"
                  onClick={() => toggleEdit("portfolio")}
                >
                  {editingFields.portfolio ? (
                    <input
                      type="text"
                      value={editData.portfolio || ""}
                      onChange={(e) => updateField("portfolio", e.target.value)}
                      onBlur={() => toggleEdit("portfolio")}
                      autoFocus
                      className="border border-blue-500 p-1 rounded w-full text-xs"
                    />
                  ) : (
                    <div className="text-xs">{editData.portfolio || "N/A"}</div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          {Array.isArray(editData.experience) &&
            editData.experience.length > 0 && (
              <div className="border-b border-slate-200 p-8">
                <div className="font-bold text-slate-900 mb-4 text-sm uppercase">
                  Professional Experience
                </div>
                <div className="space-y-6">
                  {editData.experience.map((exp, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-1">
                        <div
                          className="font-bold text-slate-900 cursor-pointer hover:bg-slate-100 p-1"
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
                              className="border border-blue-500 p-1 rounded"
                            />
                          ) : (
                            exp.title
                          )}
                        </div>
                        <div
                          className="text-slate-600 text-sm cursor-pointer hover:bg-slate-100 p-1"
                          onClick={() => toggleEdit(`exp-dates-${i}`)}
                        >
                          {editingFields[`exp-dates-${i}`] ? (
                            <input
                              type="text"
                              value={exp.dates}
                              onChange={(e) =>
                                updateExperience(i, "dates", e.target.value)
                              }
                              onBlur={() => toggleEdit(`exp-dates-${i}`)}
                              autoFocus
                              className="border border-blue-500 p-1 rounded"
                            />
                          ) : (
                            exp.dates
                          )}
                        </div>
                      </div>
                      <div
                        className="text-slate-600 text-sm mb-2 cursor-pointer hover:bg-slate-100 p-1"
                        onClick={() => toggleEdit(`exp-company-${i}`)}
                      >
                        {editingFields[`exp-company-${i}`] ? (
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) =>
                              updateExperience(i, "company", e.target.value)
                            }
                            onBlur={() => toggleEdit(`exp-company-${i}`)}
                            autoFocus
                            className="border border-blue-500 p-1 rounded w-full"
                          />
                        ) : (
                          exp.company
                        )}
                      </div>
                      {Array.isArray(exp.description) && (
                        <ul className="list-disc list-inside space-y-1 text-slate-700 text-sm">
                          {exp.description.map((desc, j) => (
                            <li
                              key={j}
                              className="cursor-pointer hover:bg-slate-100 p-1"
                              onClick={() => toggleEdit(`exp-desc-${i}-${j}`)}
                            >
                              {editingFields[`exp-desc-${i}-${j}`] ? (
                                <input
                                  type="text"
                                  value={desc}
                                  onChange={(e) =>
                                    updateExperienceDescription(
                                      i,
                                      j,
                                      e.target.value
                                    )
                                  }
                                  onBlur={() =>
                                    toggleEdit(`exp-desc-${i}-${j}`)
                                  }
                                  autoFocus
                                  className="border border-blue-500 p-1 rounded w-full"
                                />
                              ) : (
                                desc
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Education */}
          {Array.isArray(editData.education) &&
            editData.education.length > 0 && (
              <div className="border-b border-slate-200 p-8">
                <div className="font-bold text-slate-900 mb-4 text-sm uppercase">
                  Education
                </div>
                <div className="space-y-4">
                  {editData.education.map((edu, i) => (
                    <div key={i} className="mb-4">
                      <div className="flex justify-between mb-1">
                        <div
                          className="font-bold text-slate-900 cursor-pointer hover:bg-slate-100 p-1"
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
                              className="border border-blue-500 p-1 rounded"
                            />
                          ) : (
                            edu.degree
                          )}
                        </div>
                        <div
                          className="text-slate-600 text-sm cursor-pointer hover:bg-slate-100 p-1"
                          onClick={() => toggleEdit(`edu-dates-${i}`)}
                        >
                          {editingFields[`edu-dates-${i}`] ? (
                            <input
                              type="text"
                              value={edu.dates}
                              onChange={(e) =>
                                updateEducation(i, "dates", e.target.value)
                              }
                              onBlur={() => toggleEdit(`edu-dates-${i}`)}
                              autoFocus
                              className="border border-blue-500 p-1 rounded"
                            />
                          ) : (
                            edu.dates
                          )}
                        </div>
                      </div>
                      <div
                        className="text-slate-600 text-sm mb-2 cursor-pointer hover:bg-slate-100 p-1"
                        onClick={() => toggleEdit(`edu-inst-${i}`)}
                      >
                        {editingFields[`edu-inst-${i}`] ? (
                          <input
                            type="text"
                            value={edu.institution}
                            onChange={(e) =>
                              updateEducation(i, "institution", e.target.value)
                            }
                            onBlur={() => toggleEdit(`edu-inst-${i}`)}
                            autoFocus
                            className="border border-blue-500 p-1 rounded w-full"
                          />
                        ) : (
                          edu.institution
                        )}
                      </div>
                      {Array.isArray(edu.description) && (
                        <ul className="list-disc list-inside space-y-1 text-slate-700 text-sm">
                          {edu.description.map((desc, j) => (
                            <li
                              key={j}
                              className="cursor-pointer hover:bg-slate-100 p-1"
                              onClick={() => toggleEdit(`edu-desc-${i}-${j}`)}
                            >
                              {editingFields[`edu-desc-${i}-${j}`] ? (
                                <input
                                  type="text"
                                  value={desc}
                                  onChange={(e) =>
                                    updateEducationDescription(
                                      i,
                                      j,
                                      e.target.value
                                    )
                                  }
                                  onBlur={() =>
                                    toggleEdit(`edu-desc-${i}-${j}`)
                                  }
                                  autoFocus
                                  className="border border-blue-500 p-1 rounded w-full"
                                />
                              ) : (
                                desc
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Certificates/Skills */}
          {Array.isArray(editData.skills) && editData.skills.length > 0 && (
            <div className="p-8">
              <div className="font-bold text-slate-900 mb-4 text-sm uppercase">
                Certificates & Skills
              </div>
              <div className="grid grid-cols-2 gap-6">
                {editData.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="cursor-pointer hover:bg-slate-100 p-1"
                    onClick={() => toggleEdit(`skill-${i}`)}
                  >
                    {editingFields[`skill-${i}`] ? (
                      <input
                        type="text"
                        value={skill}
                        onChange={(e) => updateSkill(i, e.target.value)}
                        onBlur={() => toggleEdit(`skill-${i}`)}
                        autoFocus
                        className="border border-blue-500 p-1 rounded w-full"
                      />
                    ) : (
                      <div className="text-slate-700 text-sm">{skill}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
