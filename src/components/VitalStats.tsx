import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { useState } from "react";

type TimePeriod = "today" | "last 24 hours" | "last 30 days" | "this week" | "this month";

export function VitalStats() {
  const [heartRateTimePeriod, setHeartRateTimePeriod] = useState<TimePeriod>("this week");
  const [bloodPressureTimePeriod, setBloodPressureTimePeriod] = useState<TimePeriod>("this week");
  const [bloodSugarTimePeriod, setBloodSugarTimePeriod] = useState<TimePeriod>("this week");
  const [oxygenTimePeriod, setOxygenTimePeriod] = useState<TimePeriod>("this week");
  const [temperatureTimePeriod, setTemperatureTimePeriod] = useState<TimePeriod>("this week");
  const [selectedVital, setSelectedVital] = useState<string>("heart-rate");

  // Generate data based on time period
  const generateHeartRateData = (period: TimePeriod) => {
    const dataPoints = getDataPoints(period);
    return Array.from({ length: dataPoints }, (_, i) => ({
      time: getTimeLabel(i, dataPoints, period),
      value: 70 + Math.floor(Math.random() * 10)
    }));
  };

  const generateBloodPressureData = (period: TimePeriod) => {
    const dataPoints = getDataPoints(period);
    return Array.from({ length: dataPoints }, (_, i) => ({
      time: getTimeLabel(i, dataPoints, period),
      systolic: 118 + Math.floor(Math.random() * 6),
      diastolic: 79 + Math.floor(Math.random() * 4)
    }));
  };

  const generateBloodSugarData = (period: TimePeriod) => {
    const dataPoints = getDataPoints(period);
    return Array.from({ length: dataPoints }, (_, i) => ({
      time: getTimeLabel(i, dataPoints, period),
      value: 93 + Math.floor(Math.random() * 6)
    }));
  };

  const generateOxygenData = (period: TimePeriod) => {
    const dataPoints = getDataPoints(period);
    return Array.from({ length: dataPoints }, (_, i) => ({
      time: getTimeLabel(i, dataPoints, period),
      value: 97 + Math.floor(Math.random() * 3)
    }));
  };

  const generateTemperatureData = (period: TimePeriod) => {
    const dataPoints = getDataPoints(period);
    return Array.from({ length: dataPoints }, (_, i) => ({
      time: getTimeLabel(i, dataPoints, period),
      value: Math.round((36.8 + Math.random() * 0.4) * 10) / 10
    }));
  };

  const getDataPoints = (period: TimePeriod): number => {
    const dataPoints: { [key in TimePeriod]: number } = {
      "today": 24,
      "last 24 hours": 24,
      "last 30 days": 30,
      "this week": 7,
      "this month": 30,
    };
    return dataPoints[period];
  };

  const getTimeLabel = (index: number, total: number, period: TimePeriod): string => {
    if (period === "today" || period === "last 24 hours") {
      const hour = Math.floor((index / total) * 24);
      return `${hour}:00`;
    } else if (period === "this week") {
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      return days[index] || `Day ${index + 1}`;
    } else if (period === "last 30 days" || period === "this month") {
      return `Day ${index + 1}`;
    }
    return `${index}`;
  };

  const timePeriods: TimePeriod[] = ["today", "last 24 hours", "last 30 days", "this week", "this month"];

  const heartRateData = generateHeartRateData(heartRateTimePeriod);
  const bloodPressureData = generateBloodPressureData(bloodPressureTimePeriod);
  const bloodSugarData = generateBloodSugarData(bloodSugarTimePeriod);
  const oxygenData = generateOxygenData(oxygenTimePeriod);
  const temperatureData = generateTemperatureData(temperatureTimePeriod);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-slate-900 mb-2">Vital Statistics</h2>
        <p className="text-slate-600">Track your health metrics over time</p>
      </div>

      {/* Mobile Dropdown */}
      <div className="md:hidden">
        <Select value={selectedVital} onValueChange={setSelectedVital}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="heart-rate">Heart Rate</SelectItem>
            <SelectItem value="blood-pressure">Blood Pressure</SelectItem>
            <SelectItem value="blood-sugar">Blood Sugar</SelectItem>
            <SelectItem value="oxygen">Blood Oxygen</SelectItem>
            <SelectItem value="temperature">Temperature</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Desktop Tabs */}
      <Tabs value={selectedVital} onValueChange={setSelectedVital} className="space-y-6">
        <TabsList className="hidden md:grid w-full grid-cols-5">
          <TabsTrigger value="heart-rate">Heart Rate</TabsTrigger>
          <TabsTrigger value="blood-pressure">Blood Pressure</TabsTrigger>
          <TabsTrigger value="blood-sugar">Blood Sugar</TabsTrigger>
          <TabsTrigger value="oxygen">Blood Oxygen</TabsTrigger>
          <TabsTrigger value="temperature">Temperature</TabsTrigger>
        </TabsList>

        <TabsContent value="heart-rate">
          <Card>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
              <div>
                <CardTitle>Heart Rate</CardTitle>
                <CardDescription>Heart rate trend (bpm)</CardDescription>
              </div>
              <Select
                value={heartRateTimePeriod}
                onValueChange={(value) => setHeartRateTimePeriod(value as TimePeriod)}
              >
                <SelectTrigger className="text-xs px-2.5 py-1 h-7 w-40">
                  <SelectValue className="capitalize">{heartRateTimePeriod}</SelectValue>
                </SelectTrigger>
                <SelectContent className="w-40">
                  {timePeriods.map((period) => (
                    <SelectItem key={period} value={period} className="capitalize text-xs px-2.5 py-1 h-7">
                      {period}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <div className="h-[340px]" style={{ height: '340px' }}>
                <ResponsiveContainer width="100%" height={340}>
                  <AreaChart data={heartRateData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="time" stroke="#64748b" />
                    <YAxis stroke="#64748b" domain={[60, 80]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#ef4444" fill="#fee2e2" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Average</p>
                  <p className="text-slate-900">72 bpm</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Min</p>
                  <p className="text-slate-900">70 bpm</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Max</p>
                  <p className="text-slate-900">75 bpm</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blood-pressure">
          <Card>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
              <div>
                <CardTitle>Blood Pressure</CardTitle>
                <CardDescription>Blood pressure trend (mmHg)</CardDescription>
              </div>
              <Select
                value={bloodPressureTimePeriod}
                onValueChange={(value) => setBloodPressureTimePeriod(value as TimePeriod)}
              >
                <SelectTrigger className="text-xs px-2.5 py-1 h-7 w-40">
                  <SelectValue className="capitalize">{bloodPressureTimePeriod}</SelectValue>
                </SelectTrigger>
                <SelectContent className="w-40">
                  {timePeriods.map((period) => (
                    <SelectItem key={period} value={period} className="capitalize text-xs px-2.5 py-1 h-7">
                      {period}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <div className="h-[340px]" style={{ height: '340px' }}>
                <ResponsiveContainer width="100%" height={340}>
                  <LineChart data={bloodPressureData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="time" stroke="#64748b" />
                    <YAxis stroke="#64748b" domain={[70, 130]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0' }}
                    />
                    <Line type="monotone" dataKey="systolic" stroke="#3b82f6" strokeWidth={2} name="Systolic" />
                    <Line type="monotone" dataKey="diastolic" stroke="#06b6d4" strokeWidth={2} name="Diastolic" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Average Systolic</p>
                  <p className="text-slate-900">120 mmHg</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Average Diastolic</p>
                  <p className="text-slate-900">80 mmHg</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blood-sugar">
          <Card>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
              <div>
                <CardTitle>Blood Sugar</CardTitle>
                <CardDescription>Blood glucose trend (mg/dL)</CardDescription>
              </div>
              <Select
                value={bloodSugarTimePeriod}
                onValueChange={(value) => setBloodSugarTimePeriod(value as TimePeriod)}
              >
                <SelectTrigger className="text-xs px-2.5 py-1 h-7 w-40">
                  <SelectValue className="capitalize">{bloodSugarTimePeriod}</SelectValue>
                </SelectTrigger>
                <SelectContent className="w-40">
                  {timePeriods.map((period) => (
                    <SelectItem key={period} value={period} className="capitalize text-xs px-2.5 py-1 h-7">
                      {period}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <div className="h-[340px]" style={{ height: '340px' }}>
                <ResponsiveContainer width="100%" height={340}>
                  <AreaChart data={bloodSugarData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="time" stroke="#64748b" />
                    <YAxis stroke="#64748b" domain={[80, 110]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#a855f7" fill="#f3e8ff" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Average</p>
                  <p className="text-slate-900">95 mg/dL</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Min</p>
                  <p className="text-slate-900">93 mg/dL</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Max</p>
                  <p className="text-slate-900">98 mg/dL</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="oxygen">
          <Card>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
              <div>
                <CardTitle>Blood Oxygen</CardTitle>
                <CardDescription>Oxygen saturation trend (%)</CardDescription>
              </div>
              <Select
                value={oxygenTimePeriod}
                onValueChange={(value) => setOxygenTimePeriod(value as TimePeriod)}
              >
                <SelectTrigger className="text-xs px-2.5 py-1 h-7 w-40">
                  <SelectValue className="capitalize">{oxygenTimePeriod}</SelectValue>
                </SelectTrigger>
                <SelectContent className="w-40">
                  {timePeriods.map((period) => (
                    <SelectItem key={period} value={period} className="capitalize text-xs px-2.5 py-1 h-7">
                      {period}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <div className="h-[340px]" style={{ height: '340px' }}>
                <ResponsiveContainer width="100%" height={340}>
                  <AreaChart data={oxygenData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="time" stroke="#64748b" />
                    <YAxis stroke="#64748b" domain={[95, 100]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#06b6d4" fill="#cffafe" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Average</p>
                  <p className="text-slate-900">98%</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Min</p>
                  <p className="text-slate-900">97%</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Max</p>
                  <p className="text-slate-900">99%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="temperature">
          <Card>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
              <div>
                <CardTitle>Body Temperature</CardTitle>
                <CardDescription>Temperature trend (°C)</CardDescription>
              </div>
              <Select
                value={temperatureTimePeriod}
                onValueChange={(value) => setTemperatureTimePeriod(value as TimePeriod)}
              >
                <SelectTrigger className="text-xs px-2.5 py-1 h-7 w-40">
                  <SelectValue className="capitalize">{temperatureTimePeriod}</SelectValue>
                </SelectTrigger>
                <SelectContent className="w-40">
                  {timePeriods.map((period) => (
                    <SelectItem key={period} value={period} className="capitalize text-xs px-2.5 py-1 h-7">
                      {period}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <div className="h-[340px]" style={{ height: '340px' }}>
                <ResponsiveContainer width="100%" height={340}>
                  <AreaChart data={temperatureData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="time" stroke="#64748b" />
                    <YAxis stroke="#64748b" domain={[36.5, 37.5]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#f97316" fill="#fed7aa" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Average</p>
                  <p className="text-slate-900">37.0°C</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Min</p>
                  <p className="text-slate-900">36.8°C</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 mb-1">Max</p>
                  <p className="text-slate-900">37.1°C</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}