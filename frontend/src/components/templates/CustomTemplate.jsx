import { PDFDownloadLink } from "@react-pdf/renderer";
import ResumePDF from "../ResumePDF";
import { useState, useEffect } from "react";

export default function CustomTemplate({
  data,
  customSettings,
  onEdit,
  onSave,
}) {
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

  const updateExperienceDescription = (index, descIndex, value) => {
    const updated = [...editData.experience];
    updated[index].description[descIndex] = value;
    setEditData((prev) => ({ ...prev, experience: updated }));
  };

  const updateEducation = (index, field, value) => {
    const updated = [...editData.education];
    updated[index] = { ...updated[index], [field]: value };
    setEditData((prev) => ({ ...prev, education: updated }));
  };

  const updateEducationDescription = (index, descIndex, value) => {
    const updated = [...editData.education];
    updated[index].description[descIndex] = value;
    setEditData((prev) => ({ ...prev, education: updated }));
  };

  const updateSkill = (index, value) => {
    const updated = [...editData.skills];
    updated[index] = value;
    setEditData((prev) => ({ ...prev, skills: updated }));
  };

  const styles = {
    primary: customSettings?.primaryColor || "#0ea5e9",
    accent: customSettings?.accentColor || "#0369a1",
    layout: customSettings?.layout || "one-column",
    photoShape: customSettings?.photoShape || "circle",
  };

  const getPhotoClass = () => {
    switch (styles.photoShape) {
      case "circle":
        return "rounded-full";
      case "square":
        return "rounded-none";
      case "rounded":
        return "rounded-lg";
      default:
        return "hidden";
    }
  };

  // --------------------------- SHELL WRAPPER ---------------------------
  const renderShell = (inner) => (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-5xl mx-auto">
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
              Back
            </button>

            <PDFDownloadLink
              document={
                <ResumePDF
                  data={editData}
                  template="custom"
                  customSettings={customSettings}
                />
              }
              fileName={`${(editData.name || "cv").replace(
                /\s+/g,
                "_"
              )}_cv.pdf`}
            >
              {({ loading }) => (
                <button
                  className="px-4 py-2 text-white rounded text-sm"
                  style={{ backgroundColor: styles.primary }}
                >
                  {loading ? "Preparing..." : "Download PDF"}
                </button>
              )}
            </PDFDownloadLink>
          </div>
        </div>

        {inner}
      </div>
    </div>
  );

  // --------------------------- BLOCK COMPONENTS ---------------------------

  const HeaderBlock = ({ compact }) => (
    <div
      className={`${compact ? "p-6" : "p-8"} text-white`}
      style={{
        background:
          customSettings?.headerStyle === "solid"
            ? styles.primary
            : customSettings?.headerStyle === "minimal"
            ? "transparent"
            : customSettings?.headerStyle === "border"
            ? "transparent"
            : `linear-gradient(135deg, ${styles.primary} 0%, ${styles.accent} 100%)`,
        borderBottom:
          customSettings?.headerStyle === "border"
            ? `4px solid ${styles.accent}`
            : "none",
      }}
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h2
            className="text-4xl font-bold cursor-pointer hover:opacity-80 p-1"
            onClick={() => toggleEdit("name")}
          >
            {editingFields.name ? (
              <input
                type="text"
                value={editData.name}
                onChange={(e) => updateField("name", e.target.value)}
                onBlur={() => toggleEdit("name")}
                autoFocus
                className="border border-white p-2 rounded w-full bg-opacity-30 bg-black text-white"
              />
            ) : (
              editData.name
            )}
          </h2>

          {editData.jobTitle && (
            <div
              className="mt-2 cursor-pointer hover:opacity-80 p-1 inline-block text-lg"
              onClick={() => toggleEdit("jobTitle")}
            >
              {editingFields.jobTitle ? (
                <input
                  type="text"
                  value={editData.jobTitle}
                  onChange={(e) => updateField("jobTitle", e.target.value)}
                  onBlur={() => toggleEdit("jobTitle")}
                  autoFocus
                  className="border border-white p-2 rounded bg-opacity-30 bg-black text-white"
                />
              ) : (
                editData.jobTitle
              )}
            </div>
          )}
        </div>

        {editData.photo && (
          <img
            src={editData.photo}
            alt="Profile"
            className={`w-28 h-28 object-cover border-4 border-white ${getPhotoClass()}`}
          />
        )}
      </div>
    </div>
  );

  const ContactBlock = ({ columns = 3 }) => (
    <div
      className="grid gap-6 p-6 border-t-2"
      style={{
        borderColor: styles.accent,
        gridTemplateColumns: `repeat(${columns}, minmax(0,1fr))`,
      }}
    >
      {/* Phone */}
      <div>
        <div className="font-bold mb-2" style={{ color: styles.primary }}>
          CONTACT
        </div>

        <div
          className="text-slate-700 text-sm cursor-pointer hover:bg-slate-100 p-1"
          onClick={() => toggleEdit("phone")}
        >
          {editingFields.phone ? (
            <input
              type="text"
              value={editData.phone || ""}
              onChange={(e) => updateField("phone", e.target.value)}
              onBlur={() => toggleEdit("phone")}
              autoFocus
              className="border border-slate-300 p-1 rounded w-full"
            />
          ) : (
            <div>📞 {editData.phone || "N/A"}</div>
          )}
        </div>

        <div
          className="text-slate-700 text-sm cursor-pointer hover:bg-slate-100 p-1"
          onClick={() => toggleEdit("email")}
        >
          {editingFields.email ? (
            <input
              type="text"
              value={editData.email || ""}
              onChange={(e) => updateField("email", e.target.value)}
              onBlur={() => toggleEdit("email")}
              autoFocus
              className="border border-slate-300 p-1 rounded w-full"
            />
          ) : (
            <div>📧 {editData.email || "N/A"}</div>
          )}
        </div>
      </div>

      {/* Address */}
      <div>
        <div className="font-bold mb-2" style={{ color: styles.primary }}>
          ADDRESS
        </div>

        <div
          className="text-slate-700 text-sm cursor-pointer hover:bg-slate-100 p-1"
          onClick={() => toggleEdit("address")}
        >
          {editingFields.address ? (
            <input
              type="text"
              value={editData.address || ""}
              onChange={(e) => updateField("address", e.target.value)}
              onBlur={() => toggleEdit("address")}
              autoFocus
              className="border border-slate-300 p-1 rounded w-full"
            />
          ) : (
            <div>📍 {editData.address || "N/A"}</div>
          )}
        </div>
      </div>

      {/* Portfolio */}
      <div>
        <div className="font-bold mb-2" style={{ color: styles.primary }}>
          PORTFOLIO
        </div>

        <div
          className="text-slate-700 text-sm cursor-pointer hover:bg-slate-100 p-1"
          onClick={() => toggleEdit("portfolio")}
        >
          {editingFields.portfolio ? (
            <input
              type="text"
              value={editData.portfolio || ""}
              onChange={(e) => updateField("portfolio", e.target.value)}
              onBlur={() => toggleEdit("portfolio")}
              autoFocus
              className="border border-slate-300 p-1 rounded w-full"
            />
          ) : (
            <div>🌐 {editData.portfolio || "N/A"}</div>
          )}
        </div>
      </div>
    </div>
  );

  const SectionTitle = ({ label }) => (
    <h3
      className="text-lg font-bold mb-3 pb-2 border-b-2"
      style={{ color: styles.primary, borderColor: styles.accent }}
    >
      {label}
    </h3>
  );

  const SummaryBlock = () =>
    editData.summary && (
      <div>
        <SectionTitle label="ABOUT" />
        <p
          className="text-slate-700 cursor-pointer hover:bg-slate-100 p-2 rounded"
          onClick={() => toggleEdit("summary")}
        >
          {editingFields.summary ? (
            <textarea
              value={editData.summary}
              onChange={(e) => updateField("summary", e.target.value)}
              onBlur={() => toggleEdit("summary")}
              autoFocus
              className="border border-slate-300 p-2 rounded w-full"
              rows={3}
            />
          ) : (
            editData.summary
          )}
        </p>
      </div>
    );

  const ExperienceBlock = () =>
    Array.isArray(editData.experience) &&
    editData.experience.length > 0 && (
      <div>
        <SectionTitle label="EXPERIENCE" />
        <div className="space-y-4">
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
                      className="border border-slate-300 p-1 rounded"
                    />
                  ) : (
                    exp.title
                  )}
                </div>
                <span className="text-slate-600 text-sm">{exp.dates}</span>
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
                    className="border border-slate-300 p-1 rounded w-full"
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
                            updateExperienceDescription(i, j, e.target.value)
                          }
                          onBlur={() => toggleEdit(`exp-desc-${i}-${j}`)}
                          autoFocus
                          className="border border-slate-300 p-1 rounded w-full"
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
    );

  const EducationBlock = () =>
    Array.isArray(editData.education) &&
    editData.education.length > 0 && (
      <div>
        <SectionTitle label="EDUCATION" />
        <div className="space-y-4">
          {editData.education.map((edu, i) => (
            <div key={i}>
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
                      className="border border-slate-300 p-1 rounded"
                    />
                  ) : (
                    edu.degree
                  )}
                </div>

                <span className="text-slate-600 text-sm">{edu.dates}</span>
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
                    className="border border-slate-300 p-1 rounded w-full"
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
                            updateEducationDescription(i, j, e.target.value)
                          }
                          onBlur={() => toggleEdit(`edu-desc-${i}-${j}`)}
                          autoFocus
                          className="border border-slate-300 p-1 rounded w-full"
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
    );

  const SkillsBlock = () =>
    Array.isArray(editData.skills) &&
    editData.skills.length > 0 && (
      <div>
        <SectionTitle label="SKILLS" />
        <div className="grid grid-cols-2 gap-2">
          {editData.skills.map((skill, i) => (
            <div
              key={i}
              className="cursor-pointer hover:bg-slate-100 p-2 rounded text-sm"
              onClick={() => toggleEdit(`skill-${i}`)}
            >
              {editingFields[`skill-${i}`] ? (
                <input
                  type="text"
                  value={skill}
                  onChange={(e) => updateSkill(i, e.target.value)}
                  onBlur={() => toggleEdit(`skill-${i}`)}
                  autoFocus
                  className="border border-slate-300 p-1 rounded w-full"
                />
              ) : (
                <div>✓ {skill}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    );

  // --------------------------- PAGE LAYOUTS ---------------------------

  const renderOneColumn = () =>
    renderShell(
      <div className="bg-white border-2" style={{ borderColor: styles.accent }}>
        <HeaderBlock />
        <ContactBlock />
        <div className="p-8 space-y-6">
          <SummaryBlock />
          <ExperienceBlock />
          <EducationBlock />
          <SkillsBlock />
        </div>
      </div>
    );

  const renderTwoColumn = () =>
    renderShell(
      <div className="bg-white border-2" style={{ borderColor: styles.accent }}>
        <HeaderBlock compact />
        <div className="grid grid-cols-3 gap-0 min-h-[600px]">
          <div
            className="col-span-1 bg-slate-50 border-r"
            style={{ borderColor: styles.accent }}
          >
            <ContactBlock columns={1} />
            <div className="p-6 space-y-4">
              <SkillsBlock />
              <EducationBlock />
            </div>
          </div>

          <div className="col-span-2 p-8 space-y-6">
            <SummaryBlock />
            <ExperienceBlock />
          </div>
        </div>
      </div>
    );

  const renderThreeColumn = () =>
    renderShell(
      <div className="bg-white border-2" style={{ borderColor: styles.accent }}>
        <HeaderBlock compact />
        <div className="grid grid-cols-5 gap-0 min-h-[620px]">
          <div
            className="col-span-1 bg-slate-50 border-r"
            style={{ borderColor: styles.accent }}
          >
            <ContactBlock columns={1} />
            <div className="p-6">
              <SkillsBlock />
            </div>
          </div>

          <div
            className="col-span-3 p-8 space-y-6 border-r"
            style={{ borderColor: styles.accent }}
          >
            <SummaryBlock />
            <ExperienceBlock />
          </div>

          <div className="col-span-1 p-6 space-y-6">
            <EducationBlock />
          </div>
        </div>
      </div>
    );

  const renderCreative = () =>
    renderShell(
      <div
        className="bg-white border-2 overflow-hidden"
        style={{ borderColor: styles.accent }}
      >
        <div className="relative">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              background: `radial-gradient(circle at 20% 20%, ${styles.accent}, transparent 40%)`,
            }}
          />
          <HeaderBlock />
        </div>

        <div className="grid md:grid-cols-3 gap-0">
          <div className="md:col-span-2 p-8 space-y-6">
            <SummaryBlock />
            <ExperienceBlock />
          </div>

          <div
            className="bg-slate-50 border-l p-6 space-y-6"
            style={{ borderColor: styles.accent }}
          >
            <ContactBlock columns={1} />
            <SkillsBlock />
            <EducationBlock />
          </div>
        </div>
      </div>
    );

  const renderLayout = () => {
    switch (styles.layout) {
      case "two-column":
        return renderTwoColumn();
      case "three-column":
        return renderThreeColumn();
      case "creative":
        return renderCreative();
      default:
        return renderOneColumn();
    }
  };

  return renderLayout();
}
