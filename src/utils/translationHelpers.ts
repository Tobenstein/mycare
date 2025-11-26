// Helper functions for translating dynamic content

export function translateVitalLabel(label: string, t: (key: string) => string): string {
  const labelMap: Record<string, string> = {
    "Heart Rate": t("dashboard.heartRate"),
    "Blood Pressure": t("dashboard.bloodPressure"),
    "Blood Sugar": t("dashboard.bloodSugar"),
    "Blood Oxygen": t("dashboard.bloodOxygen"),
    "Temperature": t("dashboard.temperature"),
  };
  return labelMap[label] || label;
}
