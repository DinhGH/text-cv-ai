import ModernDarkTemplate from "./templates/ModernDarkTemplate";
import ClassicPurpleTemplate from "./templates/ClassicPurpleTemplate";
import ProfessionalGrayTemplate from "./templates/ProfessionalGrayTemplate";
import CustomTemplate from "./templates/CustomTemplate";
import GeneratedCV from "./GeneratedCV";

export default function CVRenderer({ data, onEdit, onSave }) {
  const template = data.template || "simple-white";

  switch (template) {
    case "modern-dark":
      return <ModernDarkTemplate data={data} onEdit={onEdit} onSave={onSave} />;
    case "classic-purple":
      return (
        <ClassicPurpleTemplate data={data} onEdit={onEdit} onSave={onSave} />
      );
    case "professional-gray":
      return (
        <ProfessionalGrayTemplate data={data} onEdit={onEdit} onSave={onSave} />
      );
    case "custom":
      return (
        <CustomTemplate
          data={data}
          customSettings={data.customSettings}
          onEdit={onEdit}
          onSave={onSave}
        />
      );
    case "simple-white":
    default:
      return <GeneratedCV data={data} onEdit={onEdit} onSave={onSave} />;
  }
}
