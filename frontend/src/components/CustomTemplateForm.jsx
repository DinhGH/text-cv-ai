import { useState } from "react";

export default function CustomTemplateForm({ onApplyCustom }) {
  const [customSettings, setCustomSettings] = useState({
    primaryColor: "#3b82f6",
    accentColor: "#1e40af",
    layout: "two-column",
    photoShape: "circle",
    fontStyle: "modern",
    headerStyle: "gradient",
    description: "",
  });

  const handleChange = (field, value) => {
    setCustomSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleApply = () => {
    onApplyCustom(customSettings);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-linear-to-r from-blue-600 to-blue-700 text-white p-6 sticky top-0">
          <h2 className="text-2xl font-bold">Create Custom Template</h2>
          <p className="text-blue-100 text-sm">
            Design your CV exactly how you want
          </p>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Primary Color */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Primary Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={customSettings.primaryColor}
                onChange={(e) => handleChange("primaryColor", e.target.value)}
                className="w-16 h-16 rounded cursor-pointer border-2 border-slate-200"
              />
              <div className="flex-1">
                <p className="text-xs text-slate-600 mb-1">
                  Main color for headers and accents
                </p>
                <input
                  type="text"
                  value={customSettings.primaryColor}
                  onChange={(e) => handleChange("primaryColor", e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm font-mono"
                />
              </div>
            </div>
          </div>

          {/* Accent Color */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Accent Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={customSettings.accentColor}
                onChange={(e) => handleChange("accentColor", e.target.value)}
                className="w-16 h-16 rounded cursor-pointer border-2 border-slate-200"
              />
              <div className="flex-1">
                <p className="text-xs text-slate-600 mb-1">
                  Secondary color for borders and details
                </p>
                <input
                  type="text"
                  value={customSettings.accentColor}
                  onChange={(e) => handleChange("accentColor", e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm font-mono"
                />
              </div>
            </div>
          </div>

          {/* Layout */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Layout Style
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  id: "one-column",
                  label: "One Column",
                  desc: "Full width, single column",
                },
                {
                  id: "two-column",
                  label: "Two Column",
                  desc: "Sidebar + main content",
                },
                {
                  id: "three-column",
                  label: "Three Column",
                  desc: "Left | Center | Right",
                },
                {
                  id: "creative",
                  label: "Creative",
                  desc: "Asymmetric layout",
                },
              ].map((layout) => (
                <button
                  key={layout.id}
                  onClick={() => handleChange("layout", layout.id)}
                  className={`p-3 rounded-lg border-2 transition-all text-left ${
                    customSettings.layout === layout.id
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 hover:border-slate-400 bg-white"
                  }`}
                >
                  <div className="font-medium text-sm text-slate-900">
                    {layout.label}
                  </div>
                  <div className="text-xs text-slate-600">{layout.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Photo Shape */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Photo Shape
            </label>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                { id: "circle", label: "Circle", icon: "◯" },
                { id: "square", label: "Square", icon: "▢" },
                { id: "rounded", label: "Rounded", icon: "▭" },
                { id: "none", label: "No Photo", icon: "—" },
              ].map((shape) => (
                <button
                  key={shape.id}
                  onClick={() => handleChange("photoShape", shape.id)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    customSettings.photoShape === shape.id
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 hover:border-slate-400 bg-white"
                  }`}
                >
                  <div className="text-2xl mb-1">{shape.icon}</div>
                  <div className="text-xs font-medium text-slate-900">
                    {shape.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Font Style */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Font Style
            </label>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {[
                { id: "modern", label: "Modern", sample: "Aa" },
                { id: "classic", label: "Classic", sample: "Aa" },
                { id: "minimal", label: "Minimal", sample: "Aa" },
              ].map((font) => (
                <button
                  key={font.id}
                  onClick={() => handleChange("fontStyle", font.id)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    customSettings.fontStyle === font.id
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 hover:border-slate-400 bg-white"
                  }`}
                >
                  <div className="text-lg font-bold text-slate-900 mb-1">
                    {font.sample}
                  </div>
                  <div className="text-xs font-medium text-slate-900">
                    {font.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Header Style */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Header Style
            </label>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                { id: "gradient", label: "Gradient", desc: "Color gradient" },
                { id: "solid", label: "Solid", desc: "Single color" },
                { id: "minimal", label: "Minimal", desc: "No background" },
                { id: "border", label: "Border", desc: "Bottom border" },
              ].map((header) => (
                <button
                  key={header.id}
                  onClick={() => handleChange("headerStyle", header.id)}
                  className={`p-3 rounded-lg border-2 transition-all text-left ${
                    customSettings.headerStyle === header.id
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 hover:border-slate-400 bg-white"
                  }`}
                >
                  <div className="text-sm font-medium text-slate-900">
                    {header.label}
                  </div>
                  <div className="text-xs text-slate-600">{header.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Additional Details (Optional)
            </label>
            <textarea
              value={customSettings.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="e.g., Make it look corporate, add more spacing, use serif fonts, include company logo, etc."
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              rows={4}
            />
          </div>

          {/* Preview */}
          <div className="bg-linear-to-r from-slate-50 to-slate-100 p-6 rounded-lg border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-4">
              Preview Colors
            </h3>
            <div className="flex gap-4">
              <div className="flex-1">
                <div
                  className="h-20 rounded-lg mb-2 border-2 border-slate-300"
                  style={{ backgroundColor: customSettings.primaryColor }}
                ></div>
                <p className="text-xs text-slate-600 text-center font-mono">
                  Primary
                </p>
              </div>
              <div className="flex-1">
                <div
                  className="h-20 rounded-lg mb-2 border-2 border-slate-300"
                  style={{ backgroundColor: customSettings.accentColor }}
                ></div>
                <p className="text-xs text-slate-600 text-center font-mono">
                  Accent
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-6 border-t border-slate-200 flex gap-3 justify-end sticky bottom-0">
          <button
            onClick={() => onApplyCustom(null)}
            className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-100 font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Apply Custom Template
          </button>
        </div>
      </div>
    </div>
  );
}
