import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";

const palette = (template, customSettings) => {
  if (template === "modern-dark") {
    return {
      primary: "#0ea5e9",
      accent: "#38bdf8",
      text: "#e5e7eb",
      bg: "#0f172a",
      border: "#1f2937",
      photoRadius: 6,
    };
  }
  if (template === "classic-purple") {
    return {
      primary: "#6b21a8",
      accent: "#a855f7",
      text: "#111827",
      bg: "#ffffff",
      border: "#c4b5fd",
      photoRadius: 10,
    };
  }
  if (template === "professional-gray") {
    return {
      primary: "#1f2937",
      accent: "#9ca3af",
      text: "#111827",
      bg: "#ffffff",
      border: "#d1d5db",
      photoRadius: 8,
    };
  }
  if (template === "custom") {
    return {
      primary: customSettings?.primaryColor || "#0ea5e9",
      accent: customSettings?.accentColor || "#0369a1",
      text: "#0f172a",
      bg: "#ffffff",
      border: customSettings?.accentColor || "#e2e8f0",
      photoRadius:
        customSettings?.photoShape === "circle"
          ? 999
          : customSettings?.photoShape === "rounded"
          ? 12
          : customSettings?.photoShape === "square"
          ? 0
          : 999,
    };
  }
  // simple-white default
  return {
    primary: "#0f172a",
    accent: "#e2e8f0",
    text: "#0f172a",
    bg: "#ffffff",
    border: "#e2e8f0",
    photoRadius: 40,
  };
};

export default function ResumePDF({
  data,
  template = "simple-white",
  customSettings,
}) {
  const theme = palette(template, customSettings);

  const styles = StyleSheet.create({
    page: {
      padding: 40,
      fontSize: 10,
      fontFamily: "Helvetica",
      lineHeight: 1.4,
      backgroundColor: theme.bg,
      color: theme.text,
    },
    header: {
      marginBottom: 20,
      borderBottomWidth: 2,
      borderBottomColor: theme.accent,
      paddingBottom: 10,
    },
    headerTop: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: 8,
    },
    name: {
      fontSize: 28,
      fontWeight: "bold",
      color: template === "modern-dark" ? "#ffffff" : theme.text,
    },
    jobTitle: {
      fontSize: 12,
      fontWeight: "bold",
      color: template === "modern-dark" ? "#e5e7eb" : theme.text,
    },
    photo: {
      width: 80,
      height: 80,
      borderRadius: theme.photoRadius,
      objectFit: "cover",
      borderWidth: 2,
      borderColor: theme.accent,
    },
    contactGrid: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 10,
      gap: 10,
    },
    contactColumn: {
      flex: 1,
    },
    contactLabel: {
      fontWeight: "bold",
      fontSize: 9,
      marginBottom: 2,
      color: theme.primary,
      textTransform: "uppercase",
    },
    contactValue: {
      fontSize: 10,
      color: theme.text,
    },
    section: {
      marginBottom: 14,
      marginTop: 8,
    },
    sectionTitle: {
      fontWeight: "bold",
      fontSize: 11,
      marginBottom: 6,
      borderBottomWidth: 1.5,
      borderBottomColor: theme.accent,
      paddingBottom: 3,
      textTransform: "uppercase",
      color: theme.primary,
    },
    jobEntry: {
      marginBottom: 10,
    },
    jobTitle2: {
      fontWeight: "bold",
      fontSize: 11,
      color: theme.text,
    },
    jobMeta: {
      fontSize: 9,
      color: template === "modern-dark" ? "#cbd5e1" : "#4b5563",
      marginTop: 1,
    },
    description: {
      marginTop: 2,
      marginLeft: 10,
    },
    bulletPoint: {
      flexDirection: "row",
      marginBottom: 2,
    },
    bullet: {
      width: 10,
      marginRight: 5,
      color: theme.primary,
    },
    bulletText: {
      flex: 1,
      fontSize: 9,
      color: theme.text,
    },
    skillsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
    },
    skillItem: {
      width: "50%",
      marginBottom: 4,
      fontSize: 9,
      color: theme.text,
    },
  });

  return (
    <Document>
      <Page style={styles.page}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{data.name || "N/A"}</Text>
              {data.jobTitle && (
                <Text style={styles.jobTitle}>{data.jobTitle}</Text>
              )}
            </View>
            {data.photo && <Image src={data.photo} style={styles.photo} />}
          </View>

          <View style={styles.contactGrid}>
            <View style={styles.contactColumn}>
              <Text style={styles.contactLabel}>Contact</Text>
              {data.phone && (
                <Text style={styles.contactValue}>Phone: {data.phone}</Text>
              )}
              {data.email && (
                <Text style={styles.contactValue}>Email: {data.email}</Text>
              )}
            </View>
            <View style={styles.contactColumn}>
              <Text style={styles.contactLabel}>Address</Text>
              <Text style={styles.contactValue}>{data.address || "N/A"}</Text>
            </View>
            <View style={styles.contactColumn}>
              <Text style={styles.contactLabel}>Portfolio</Text>
              <Text style={styles.contactValue}>{data.portfolio || "N/A"}</Text>
            </View>
          </View>
        </View>

        {Array.isArray(data.experience) && data.experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Experience</Text>
            {data.experience.map((exp, i) => (
              <View key={i} style={styles.jobEntry}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={styles.jobTitle2}>{exp.title || "N/A"}</Text>
                  <Text style={styles.jobMeta}>{exp.dates || "N/A"}</Text>
                </View>
                <Text style={styles.jobMeta}>{exp.company || "N/A"}</Text>
                {Array.isArray(exp.description) &&
                  exp.description.length > 0 && (
                    <View style={styles.description}>
                      {exp.description.map((desc, j) => (
                        <View key={j} style={styles.bulletPoint}>
                          <Text style={styles.bullet}>•</Text>
                          <Text style={styles.bulletText}>{desc}</Text>
                        </View>
                      ))}
                    </View>
                  )}
              </View>
            ))}
          </View>
        )}

        {Array.isArray(data.education) && data.education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {data.education.map((edu, i) => (
              <View key={i} style={styles.jobEntry}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={styles.jobTitle2}>{edu.degree || "N/A"}</Text>
                  <Text style={styles.jobMeta}>{edu.dates || "N/A"}</Text>
                </View>
                <Text style={styles.jobMeta}>{edu.institution || "N/A"}</Text>
                {Array.isArray(edu.description) &&
                  edu.description.length > 0 && (
                    <View style={styles.description}>
                      {edu.description.map((desc, j) => (
                        <View key={j} style={styles.bulletPoint}>
                          <Text style={styles.bullet}>•</Text>
                          <Text style={styles.bulletText}>{desc}</Text>
                        </View>
                      ))}
                    </View>
                  )}
              </View>
            ))}
          </View>
        )}

        {Array.isArray(data.skills) && data.skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Certificates & Skills</Text>
            <View style={styles.skillsGrid}>
              {data.skills.map((skill, i) => (
                <View key={i} style={styles.skillItem}>
                  <Text>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </Page>
    </Document>
  );
}
