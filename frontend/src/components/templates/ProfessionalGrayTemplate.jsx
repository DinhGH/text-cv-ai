import { PDFDownloadLink } from "@react-pdf/renderer";
import ResumePDF from "../ResumePDF";
import { useState, useEffect } from "react";

export default function ProfessionalGrayTemplate({ data, onEdit, onSave }) {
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
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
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
              document={
                <ResumePDF data={editData} template="professional-gray" />
              }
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
        <div className="grid grid-cols-3 gap-6">
          {/* Left Sidebar */}
          <div className="bg-gray-800 text-white p-6 rounded-lg">
            {/* Profile Photo */}
            {editData.photo && (
              <div className="mb-6 flex justify-center">
                <img
                  src={editData.photo}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-gray-600"
                />
              </div>
            )}

            {/* Name */}
            <h2
              className="text-2xl font-bold mb-4 text-center cursor-pointer hover:bg-gray-700 p-2 rounded"
              onClick={() => toggleEdit("name")}
            >
              {editingFields.name ? (
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  onBlur={() => toggleEdit("name")}
                  autoFocus
                  className="bg-gray-700 border border-white p-2 rounded w-full text-white"
                />
              ) : (
                editData.name
              )}
            </h2>

            {/* Job Title */}
            {editData.jobTitle && (
              <div
                className="text-center font-semibold mb-6 text-gray-300 cursor-pointer hover:bg-gray-700 p-2 rounded"
                onClick={() => toggleEdit("jobTitle")}
              >
                {editingFields.jobTitle ? (
                  <input
                    type="text"
                    value={editData.jobTitle}
                    onChange={(e) => updateField("jobTitle", e.target.value)}
                    onBlur={() => toggleEdit("jobTitle")}
                    autoFocus
                    className="bg-gray-700 border border-white p-2 rounded w-full text-white"
                  />
                ) : (
                  editData.jobTitle
                )}
              </div>
            )}

            <div className="border-t border-gray-600 my-6"></div>

            {/* Contact */}
            <div className="mb-6">
              <h3 className="font-bold text-lg mb-3 bg-gray-700 p-2 rounded">
                CONTACT
              </h3>
              <div
                className="mb-3 cursor-pointer hover:bg-gray-700 p-2 rounded text-sm"
                onClick={() => toggleEdit("phone")}
              >
                {editingFields.phone ? (
                  <input
                    type="text"
                    value={editData.phone || ""}
                    onChange={(e) => updateField("phone", e.target.value)}
                    onBlur={() => toggleEdit("phone")}
                    autoFocus
                    className="bg-gray-700 border border-white p-1 rounded w-full text-white"
                  />
                ) : (
                  <div>📞 {editData.phone || "N/A"}</div>
                )}
              </div>
              <div
                className="mb-3 cursor-pointer hover:bg-gray-700 p-2 rounded text-sm"
                onClick={() => toggleEdit("email")}
              >
                {editingFields.email ? (
                  <input
                    type="text"
                    value={editData.email || ""}
                    onChange={(e) => updateField("email", e.target.value)}
                    onBlur={() => toggleEdit("email")}
                    autoFocus
                    className="bg-gray-700 border border-white p-1 rounded w-full text-white"
                  />
                ) : (
                  <div>📧 {editData.email || "N/A"}</div>
                )}
              </div>
              <div
                className="cursor-pointer hover:bg-gray-700 p-2 rounded text-sm"
                onClick={() => toggleEdit("address")}
              >
                {editingFields.address ? (
                  <input
                    type="text"
                    value={editData.address || ""}
                    onChange={(e) => updateField("address", e.target.value)}
                    onBlur={() => toggleEdit("address")}
                    autoFocus
                    className="bg-gray-700 border border-white p-1 rounded w-full text-white"
                  />
                ) : (
                  <div>📍 {editData.address || "N/A"}</div>
                )}
              </div>
            </div>

            {/* Skills */}
            {Array.isArray(editData.skills) && editData.skills.length > 0 && (
              <div>
                <h3 className="font-bold text-lg mb-3 bg-gray-700 p-2 rounded">
                  SKILLS
                </h3>
                <div className="space-y-2">
                  {editData.skills.map((skill, i) => (
                    <div
                      key={i}
                      className="cursor-pointer hover:bg-gray-700 p-2 rounded text-sm"
                      onClick={() => toggleEdit(`skill-${i}`)}
                    >
                      {editingFields[`skill-${i}`] ? (
                        <input
                          type="text"
                          value={skill}
                          onChange={(e) => updateSkill(i, e.target.value)}
                          onBlur={() => toggleEdit(`skill-${i}`)}
                          autoFocus
                          className="bg-gray-700 border border-white p-1 rounded w-full text-white"
                        />
                      ) : (
                        <div>✓ {skill}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Content */}
          <div className="col-span-2">
            {/* About */}
            {editData.summary && (
              <div className="bg-white p-6 rounded-lg mb-6 shadow">
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                  ABOUT ME
                </h3>
                <p
                  className="text-slate-700 leading-relaxed cursor-pointer hover:bg-gray-100 p-2 rounded"
                  onClick={() => toggleEdit("summary")}
                >
                  {editingFields.summary ? (
                    <textarea
                      value={editData.summary}
                      onChange={(e) => updateField("summary", e.target.value)}
                      onBlur={() => toggleEdit("summary")}
                      autoFocus
                      className="border border-gray-500 p-2 rounded w-full"
                      rows={3}
                    />
                  ) : (
                    editData.summary
                  )}
                </p>
              </div>
            )}

            {/* Experience */}
            {Array.isArray(editData.experience) &&
              editData.experience.length > 0 && (
                <div className="bg-white p-6 rounded-lg mb-6 shadow">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">
                    EXPERIENCE
                  </h3>
                  <div className="space-y-4">
                    {editData.experience.map((exp, i) => (
                      <div key={i} className="border-l-4 border-gray-600 pl-4">
                        <div className="flex justify-between mb-1">
                          <div
                            className="font-bold text-slate-900 cursor-pointer hover:bg-gray-100 p-1"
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
                                className="border border-gray-500 p-1 rounded"
                              />
                            ) : (
                              exp.title
                            )}
                          </div>
                          <span className="text-gray-600 text-sm">
                            {exp.dates}
                          </span>
                        </div>
                        <div
                          className="text-gray-700 font-medium text-sm mb-2 cursor-pointer hover:bg-gray-100 p-1"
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
                              className="border border-gray-500 p-1 rounded w-full"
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
                                className="cursor-pointer hover:bg-gray-100 p-1"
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
                                    className="border border-gray-500 p-1 rounded w-full"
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
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">
                    EDUCATION
                  </h3>
                  <div className="space-y-4">
                    {editData.education.map((edu, i) => (
                      <div key={i} className="border-l-4 border-gray-600 pl-4">
                        <div className="flex justify-between mb-1">
                          <div
                            className="font-bold text-slate-900 cursor-pointer hover:bg-gray-100 p-1"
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
                                className="border border-gray-500 p-1 rounded"
                              />
                            ) : (
                              edu.degree
                            )}
                          </div>
                          <span className="text-gray-600 text-sm">
                            {edu.dates}
                          </span>
                        </div>
                        <div
                          className="text-gray-700 font-medium text-sm mb-2 cursor-pointer hover:bg-gray-100 p-1"
                          onClick={() => toggleEdit(`edu-inst-${i}`)}
                        >
                          {editingFields[`edu-inst-${i}`] ? (
                            <input
                              type="text"
                              value={edu.institution}
                              onChange={(e) =>
                                updateEducation(
                                  i,
                                  "institution",
                                  e.target.value
                                )
                              }
                              onBlur={() => toggleEdit(`edu-inst-${i}`)}
                              autoFocus
                              className="border border-gray-500 p-1 rounded w-full"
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
                                className="cursor-pointer hover:bg-gray-100 p-1"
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
                                    className="border border-gray-500 p-1 rounded w-full"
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
          </div>
        </div>
      </div>
    </div>
  );
}
