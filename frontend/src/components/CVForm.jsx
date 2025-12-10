import { useState } from "react";
import TemplateSelector from "./TemplateSelector";
import CustomTemplateForm from "./CustomTemplateForm";

export default function CVForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    jobTitle: "",
    address: "",
    portfolio: "",
    skills: "",
    experience: "",
    education: "",
    summary: "",
    photo: "",
    customSettings: null,
  });
  const [selectedTemplate, setSelectedTemplate] = useState("simple-white");
  const [photoPreview, setPhotoPreview] = useState(null);
  const [showCustomForm, setShowCustomForm] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
        setForm({ ...form, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const submitData = { ...form, template: selectedTemplate };
    if (selectedTemplate === "custom" && form.customSettings) {
      submitData.customSettings = form.customSettings;
    }
    onSubmit(submitData);
  };

  const handleSelectTemplate = (templateId) => {
    setSelectedTemplate(templateId);
    if (templateId === "custom") {
      setShowCustomForm(true);
    }
  };

  const handleApplyCustomSettings = (customSettings) => {
    setForm({ ...form, customSettings });
    setShowCustomForm(false);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {showCustomForm && (
        <CustomTemplateForm
          onApplyCustom={handleApplyCustomSettings}
          onClose={() => setShowCustomForm(false)}
        />
      )}

      <TemplateSelector
        selectedTemplate={selectedTemplate}
        onSelectTemplate={handleSelectTemplate}
      />

      <form
        onSubmit={submit}
        className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg space-y-4"
      >
        <h1 className="text-2xl font-semibold text-slate-800">
          Create your CV
        </h1>

        {/* Photo Upload */}
        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-slate-200 flex items-center justify-center">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-slate-400 text-xs text-center">
                No Photo
              </span>
            )}
          </div>
          <div className="flex-1">
            <label className="block mb-2 text-sm font-medium text-slate-700">
              Upload Profile Photo (Optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="name"
            placeholder="Full name"
            onChange={change}
            required
            className="w-full border border-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
          <input
            name="email"
            placeholder="Email"
            onChange={change}
            required
            className="w-full border border-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
          <input
            name="phone"
            placeholder="Phone (optional)"
            onChange={change}
            className="w-full border border-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
          <input
            name="jobTitle"
            placeholder="Job title (optional)"
            onChange={change}
            className="w-full border border-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
          <input
            name="address"
            placeholder="Address/Location (optional)"
            onChange={change}
            className="w-full border border-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
          <input
            name="portfolio"
            placeholder="Portfolio/Website URL (optional)"
            onChange={change}
            className="w-full border border-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
          <input
            name="education"
            placeholder="Education (school, degree)"
            onChange={change}
            className="w-full border border-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
        </div>

        <textarea
          name="summary"
          placeholder="Short professional summary (1-2 sentences)"
          onChange={change}
          className="w-full border border-slate-200 rounded-lg p-3 min-h-20 resize-none focus:outline-none focus:ring-2 focus:ring-sky-300"
        />

        <textarea
          name="skills"
          placeholder="Skills (comma separated, e.g. JavaScript, React, Node.js)"
          onChange={change}
          className="w-full border border-slate-200 rounded-lg p-3 min-h-[60px] resize-none focus:outline-none focus:ring-2 focus:ring-sky-300"
        />

        <textarea
          name="experience"
          placeholder="Experience (your previous roles, achievements, dates)"
          onChange={change}
          className="w-full border border-slate-200 rounded-lg p-3 min-h-[120px] resize-none focus:outline-none focus:ring-2 focus:ring-sky-300"
        />

        <div className="flex gap-3 justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-5 py-2 rounded-lg shadow"
          >
            Generate CV with AI
          </button>
        </div>
      </form>
    </div>
  );
}
