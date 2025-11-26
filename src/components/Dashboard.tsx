import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Heart, Activity, Droplet, Thermometer, TrendingUp, TrendingDown, FileText, Moon } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router";
import { useState } from "react";
import { VitalStatsModal } from "./VitalStatsModal";
import { PrescriptionModal } from "./PrescriptionModal";
import { TestResultsModal } from "./TestResultsModal";
import { usePatient } from "../utils/patientContext";
import { useLanguage } from "../utils/languageContext";

export function Dashboard() {
  const { currentPatient } = usePatient();
  const { t } = useLanguage();

  const iconMap: Record<string, any> = {
    Heart,
    Activity,
    Droplet,
    Thermometer,
    Moon,
  };

  // Helper function to translate vital stat labels
  const translateVitalLabel = (label: string) => {
    const labelMap: Record<string, string> = {
      "Heart Rate": t("dashboard.heartRate"),
      "Blood Pressure": t("dashboard.bloodPressure"),
      "Blood Sugar": t("dashboard.bloodSugar"),
      "Blood Oxygen": t("dashboard.bloodOxygen"),
      "Temperature": t("dashboard.temperature"),
    };
    return labelMap[label] || label;
  };

  const vitalStats = currentPatient.vitalStats.map(stat => ({
    ...stat,
    label: translateVitalLabel(stat.label),
    icon: iconMap[stat.icon] || Activity,
  }));

  const patientAppointments: Record<string, any[]> = {
    georgie: [
      {
        doctor: "Dr. Sarah Johnson",
        specialty: "Cardiologist",
        date: "Nov 25, 2025",
        time: "10:00 AM",
      },
      {
        doctor: "Dr. Robert Gray",
        specialty: "General Practitioner",
        date: "Dec 2, 2025",
        time: "2:30 PM",
      },
    ],
    roland: [
      {
        doctor: "Dr. James Wilson",
        specialty: "Neurologist",
        date: "Nov 28, 2025",
        time: "11:00 AM",
      },
      {
        doctor: "Dr. Patricia Chen",
        specialty: "Geriatric Psychiatrist",
        date: "Dec 5, 2025",
        time: "2:00 PM",
      },
    ],
    holly: [
      {
        doctor: "Dr. Elizabeth Martinez",
        specialty: "Hematologist-Oncologist",
        date: "Nov 27, 2025",
        time: "9:30 AM",
      },
      {
        doctor: "Dr. Michael Chang",
        specialty: "Oncology Nurse Practitioner",
        date: "Dec 4, 2025",
        time: "1:00 PM",
      },
    ],
  };

  const upcomingAppointments = patientAppointments[currentPatient.id] || [];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStat, setSelectedStat] = useState<typeof vitalStats[0] | null>(null);
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);
  const [isTestResultsModalOpen, setIsTestResultsModalOpen] = useState(false);

  const handleStatClick = (stat: typeof vitalStats[0]) => {
    setSelectedStat(stat);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h2 className="text-slate-900 mb-2">{t("dashboard.welcome")}, {currentPatient.displayName}</h2>
        <p className="text-slate-600">{t("dashboard.healthOverview")}</p>
      </div>

      {/* Vital Stats Grid - Desktop */}
      <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {vitalStats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === "up" ? TrendingUp : stat.trend === "down" ? TrendingDown : null;
          
          return (
            <Card key={stat.label} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleStatClick(stat)}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-slate-600">{stat.label}</CardTitle>
                <div className={`size-10 rounded-full ${stat.bgColor} flex items-center justify-center`}>
                  <Icon className={`size-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-slate-900">{stat.value}</span>
                  <span className="text-slate-500">{stat.unit}</span>
                </div>
                <div className="flex items-center gap-1 text-slate-600 text-xs">
                  {TrendIcon && <TrendIcon className="size-4" />}
                  <span>{stat.change}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Vital Stats Card - Mobile */}
      <Card className="lg:hidden">
        <CardHeader>
          <CardTitle>{t("dashboard.vitalStatistics")}</CardTitle>
          <CardDescription>{t("dashboard.yourHealthMetrics")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {vitalStats.map((stat) => {
              const Icon = stat.icon;
              const TrendIcon = stat.trend === "up" ? TrendingUp : stat.trend === "down" ? TrendingDown : null;
              
              return (
                <div 
                  key={stat.label} 
                  className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-0 cursor-pointer hover:bg-slate-50 rounded-lg px-2 -mx-2 transition-colors"
                  onClick={() => handleStatClick(stat)}
                >
                  <div className="flex-1">
                    <p className="text-slate-600 mb-1">{stat.label}</p>
                  </div>
                  <div className={`size-10 rounded-full ${stat.bgColor} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`size-5 ${stat.color}`} />
                  </div>
                  <div className="flex-1 text-right">
                    <div className="flex items-baseline gap-2 justify-end mb-1">
                      <span className="text-slate-900">{stat.value}</span>
                      <span className="text-slate-500">{stat.unit}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-600 justify-end text-xs">
                      {TrendIcon && <TrendIcon className="size-3" />}
                      <span>{stat.change}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle>{t("dashboard.upcomingAppointments")}</CardTitle>
            <CardDescription>{t("dashboard.scheduledVisits")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAppointments.map((appointment, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div>
                  <p className="text-slate-900">{appointment.doctor}</p>
                  <p className="text-slate-600">{appointment.specialty}</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-900">{appointment.date}</p>
                  <p className="text-slate-600">{appointment.time}</p>
                </div>
              </div>
            ))}
            <Link to="/appointments">
              <Button className="w-full" variant="outline">{t("dashboard.viewAllAppointments")}</Button>
            </Link>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>{t("dashboard.quickActions")}</CardTitle>
            <CardDescription>{t("dashboard.commonTasks")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link to="/vitals">
              <Button className="w-full" variant="outline">
                <Activity className="size-4 mr-2" />
                {t("dashboard.viewDetailedVitals")}
              </Button>
            </Link>
            <Button className="w-full" variant="outline" onClick={() => setIsPrescriptionModalOpen(true)}>
              <Activity className="size-4 mr-2" />
              {t("dashboard.checkPrescriptions")}
            </Button>
            <Button className="w-full" variant="outline" onClick={() => setIsTestResultsModalOpen(true)}>
              <FileText className="size-4 mr-2" />
              {t("dashboard.viewTestResults")}
            </Button>
            <Link to="/appointments">
              <Button className="w-full" variant="outline">
                <Activity className="size-4 mr-2" />
                {t("dashboard.bookAppointment")}
              </Button>
            </Link>
            <Link to="/share">
              <Button className="w-full" variant="outline">
                <Activity className="size-4 mr-2" />
                {t("dashboard.shareWithDoctor")}
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>{t("dashboard.recentActivity")}</CardTitle>
          <CardDescription>{t("dashboard.latestHealthUpdates")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { text: "Blood pressure reading recorded", time: "2 hours ago" },
              { text: "Heart rate data synced", time: "5 hours ago" },
              { text: "Appointment confirmed with Dr. Johnson", time: "Yesterday" },
              { text: "Weekly health report generated", time: "2 days ago" },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                <p className="text-slate-900">{activity.text}</p>
                <p className="text-slate-500">{activity.time}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Vital Stats Modal */}
      <VitalStatsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} vitalStats={vitalStats} selectedStat={selectedStat} />
      {/* Prescription Modal */}
      <PrescriptionModal isOpen={isPrescriptionModalOpen} onClose={() => setIsPrescriptionModalOpen(false)} />
      {/* Test Results Modal */}
      <TestResultsModal isOpen={isTestResultsModalOpen} onClose={() => setIsTestResultsModalOpen(false)} />
    </div>
  );
}