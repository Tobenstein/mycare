import { Outlet, Link, useLocation } from "react-router";
import { Activity, Calendar, Share2, LayoutDashboard, ChevronDown, UserCircle } from "lucide-react";
import { usePatient, PATIENTS } from "../utils/patientContext";
import { useLanguage } from "../utils/languageContext";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { LanguageSelector } from "./LanguageSelector";

export function Layout() {
  const location = useLocation();
  const { currentPatient, switchPatient } = usePatient();
  const { t } = useLanguage();
  
  const navItems = [
    { path: "/", label: t("nav.dashboard"), icon: LayoutDashboard },
    { path: "/vitals", label: t("nav.vitalStats"), icon: Activity },
    { path: "/appointments", label: t("nav.appointments"), icon: Calendar },
    { path: "/share", label: t("nav.shareData"), icon: Share2 },
    { path: "/my-info", label: t("nav.myInformation"), icon: UserCircle },
  ];

  const allPatients = Object.values(PATIENTS);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-2">
              <Activity className="size-8 text-blue-600" />
              <h1 className="text-slate-900">MyCare</h1>
            </div>
            <div className="flex items-center gap-2">
              <LanguageSelector />
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 size-10 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <span className="mx-auto">{currentPatient.initials}</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>{t("patient.switchProfile")}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {allPatients.map((patient) => (
                    <DropdownMenuItem
                      key={patient.id}
                      onClick={() => switchPatient(patient.id)}
                      className={`cursor-pointer ${currentPatient.id === patient.id ? 'bg-blue-50' : ''}`}
                    >
                      <div className="flex items-center gap-3 w-full">
                        <div className="size-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-sm flex-shrink-0">
                          {patient.initials}
                        </div>
                        <div>
                          <p className="text-slate-900">{patient.displayName}</p>
                          <p className="text-xs text-slate-500">{patient.fullName}</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8 overflow-x-auto scrollbar-hide">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 py-4 border-b-2 transition-colors whitespace-nowrap flex-shrink-0 ${
                    isActive
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon className="size-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}