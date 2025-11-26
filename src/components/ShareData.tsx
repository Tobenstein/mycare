import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Calendar } from "./ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Share2, Send, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import type { DateRange } from "react-day-picker@8.10.1";

export function ShareData() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: new Date(),
  });
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [isShared, setIsShared] = useState(false);

  const dataTypes = [
    { id: "heart-rate", label: "Heart Rate", description: "Daily heart rate measurements" },
    { id: "blood-pressure", label: "Blood Pressure", description: "Systolic and diastolic readings" },
    { id: "blood-oxygen", label: "Blood Oxygen", description: "Oxygen saturation levels" },
    { id: "temperature", label: "Body Temperature", description: "Temperature readings" },
    { id: "activity", label: "Activity Data", description: "Steps, exercise, and activity logs" },
    { id: "sleep", label: "Sleep Patterns", description: "Sleep duration and quality" },
  ];

  const handleShare = () => {
    setIsShared(true);
    setTimeout(() => setIsShared(false), 3000);
  };

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - 5 + i);

  const handleMonthChange = (monthIndex: string) => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(parseInt(monthIndex));
    setCurrentMonth(newDate);
  };

  const handleYearChange = (year: string) => {
    const newDate = new Date(currentMonth);
    newDate.setFullYear(parseInt(year));
    setCurrentMonth(newDate);
  };

  const goToPreviousMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() - 1);
    setCurrentMonth(newDate);
  };

  const goToNextMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() + 1);
    setCurrentMonth(newDate);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-slate-900 mb-2">Share Health Data</h2>
        <p className="text-slate-600">Send your vital statistics to your healthcare provider</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Select Data to Share</CardTitle>
              <CardDescription>Choose which health metrics to include in your report</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {dataTypes.map((dataType) => (
                <div key={dataType.id} className="flex items-start space-x-3 p-4 rounded-lg hover:bg-slate-50 transition-colors">
                  <Checkbox id={dataType.id} defaultChecked />
                  <div className="flex-1">
                    <label
                      htmlFor={dataType.id}
                      className="cursor-pointer"
                    >
                      <p className="text-slate-900 mb-1">{dataType.label}</p>
                      <p className="text-slate-600">{dataType.description}</p>
                    </label>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Date Range</CardTitle>
              <CardDescription>Select the time period for your health data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Quick Select</Label>
                  <Select defaultValue="7days">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7days">Last 7 days</SelectItem>
                      <SelectItem value="30days">Last 30 days</SelectItem>
                      <SelectItem value="90days">Last 90 days</SelectItem>
                      <SelectItem value="custom">Custom range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Custom Calendar Navigation */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Select 
                      value={currentMonth.getMonth().toString()} 
                      onValueChange={handleMonthChange}
                    >
                      <SelectTrigger className="flex-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {months.map((month, index) => (
                          <SelectItem key={month} value={index.toString()}>
                            {month}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select 
                      value={currentMonth.getFullYear().toString()} 
                      onValueChange={handleYearChange}
                    >
                      <SelectTrigger className="w-28">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {years.map((year) => (
                          <SelectItem key={year} value={year.toString()}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Calendar */}
                  <Calendar
                    mode="range"
                    selected={dateRange}
                    onSelect={setDateRange}
                    month={currentMonth}
                    onMonthChange={setCurrentMonth}
                    numberOfMonths={1}
                    className="rounded-md border w-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recipient Information</CardTitle>
              <CardDescription>Doctor's office details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="doctor">Select Doctor</Label>
                <Select>
                  <SelectTrigger id="doctor">
                    <SelectValue placeholder="Choose recipient" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="johnson">Dr. Sarah Johnson - Cardiologist</SelectItem>
                    <SelectItem value="gray">Dr. Robert Gray - General Practitioner</SelectItem>
                    <SelectItem value="rogan">Dr. Beverly Rogan - Endocrinologist</SelectItem>
                    <SelectItem value="wilson">Dr. James Wilson - Neurologist</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Doctor's Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="doctor@hospital.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Additional Message (Optional)</Label>
                <Input
                  id="message"
                  placeholder="Add a note for your doctor..."
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Data points</span>
                  <span>7 types</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Date range</span>
                  <span>7 days</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Format</span>
                  <span>PDF Report</span>
                </div>
              </div>

              {isShared ? (
                <Button className="w-full" disabled>
                  <CheckCircle2 className="size-4 mr-2" />
                  Data Shared Successfully
                </Button>
              ) : (
                <Button className="w-full" onClick={handleShare}>
                  <Send className="size-4 mr-2" />
                  Share Data
                </Button>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Shares</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { doctor: "Dr. Sarah Johnson", date: "Nov 18, 2025" },
                  { doctor: "Dr. Robert Gray", date: "Nov 10, 2025" },
                  { doctor: "Dr. Beverly Rogan", date: "Nov 3, 2025" },
                ].map((share, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-slate-900">{share.doctor}</p>
                      <p className="text-slate-600">{share.date}</p>
                    </div>
                    <Share2 className="size-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}