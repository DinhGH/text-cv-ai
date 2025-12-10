export default function TemplateSelector({
  selectedTemplate,
  onSelectTemplate,
}) {
  const templates = [
    {
      id: "modern-dark",
      name: "Modern Dark",
      url: "https://res.cloudinary.com/micrservice0/image/upload/v1765284946/Screenshot_2025-12-09_193625_gk8cxj.png",
      description: "Professional dark theme with photo",
    },
    {
      id: "classic-purple",
      name: "Classic Purple",
      url: "https://res.cloudinary.com/micrservice0/image/upload/v1765284945/Screenshot_2025-12-09_193551_smuqwo.png",
      description: "Clean purple border layout with sidebar",
    },
    {
      id: "professional-gray",
      name: "Professional Gray",
      url: "https://res.cloudinary.com/micrservice0/image/upload/v1765284945/Screenshot_2025-12-09_193604_tti8mx.png",
      description: "Modern gray theme with rounded photo",
    },
    {
      id: "simple-white",
      name: "Simple White",
      url: "https://res.cloudinary.com/micrservice0/image/upload/v1765284945/Screenshot_2025-12-09_184541_k3d7eb.png",
      description: "Clean and minimal white layout",
    },
    {
      id: "custom",
      name: "Custom Design",
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23f3f4f6' width='100' height='100'/%3E%3Ctext x='50' y='50' font-size='12' text-anchor='middle' dominant-baseline='middle' fill='%23667eea'%3ECustomize%3C/text%3E%3C/svg%3E",
      description: "Create your own template design",
    },
  ];

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Choose CV Template
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {templates.map((template) => (
          <div
            key={template.id}
            onClick={() => onSelectTemplate(template.id)}
            className={`cursor-pointer rounded-lg border-2 overflow-hidden transition-all ${
              selectedTemplate === template.id
                ? "border-blue-600 shadow-lg"
                : "border-slate-200 hover:border-slate-400"
            }`}
          >
            <img
              src={template.url}
              alt={template.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-3 bg-white">
              <h3 className="font-semibold text-sm text-slate-900 mb-1">
                {template.name}
              </h3>
              <p className="text-xs text-slate-600">{template.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
