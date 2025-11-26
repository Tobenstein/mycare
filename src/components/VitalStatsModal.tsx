import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useState, useRef, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea, ReferenceLine } from "recharts";
import { VitalInfoSection } from "./VitalInfoSection";

type VitalStat = {
  label: string;
  value: string;
  unit: string;
  icon: any;
  status: string;
  trend: string;
  change: string;
  color: string;
  bgColor: string;
};

interface VitalStatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  vitalStats: VitalStat[];
  selectedStat: VitalStat | null;
}

type TimePeriod = "today" | "last 24 hours" | "last 30 days" | "this week" | "this month";

// Generate mock data based on vital stat type and time period
const generateData = (label: string, period: TimePeriod) => {
  const dataPoints: { [key in TimePeriod]: number } = {
    "today": 24,
    "last 24 hours": 24,
    "last 30 days": 30,
    "this week": 7,
    "this month": 30,
  };

  const numPoints = dataPoints[period];
  
  if (label === "Sleep Pattern") {
    // Generate sleep phase data for patients with Alzheimer's and Lewy body dementia
    // Sleep phases: 0 = N0 (Awake), 1 = N1 (Light), 2 = N2 (Light), 3 = N3 (Deep), 4 = REM
    return Array.from({ length: numPoints }, (_, i) => {
      const hour = Math.floor((i / numPoints) * 24);
      let phase = 0; // Default to awake
      
      // Typical pattern for dementia patients: fragmented sleep with reduced deep sleep and REM
      // Sleep typically from 22:00 (10 PM) to early morning with frequent awakenings
      if (hour >= 22 || hour < 6) {
        // During typical sleep hours
        const random = Math.random();
        
        // More awakenings and lighter sleep due to dementia
        if (random < 0.25) {
          phase = 0; // Awake (frequent awakenings)
        } else if (random < 0.45) {
          phase = 1; // N1 - Very light sleep
        } else if (random < 0.70) {
          phase = 2; // N2 - Light sleep (most common)
        } else if (random < 0.85) {
          phase = 3; // N3 - Deep sleep (reduced in dementia)
        } else {
          phase = 4; // REM (reduced and fragmented in dementia)
        }
        
        // Even more disruption in early morning hours (sundowning effect)
        if (hour >= 2 && hour < 5 && Math.random() < 0.4) {
          phase = 0; // More awakenings
        }
      } else {
        // Daytime - mostly awake with occasional naps
        if (hour >= 14 && hour <= 16 && Math.random() < 0.6) {
          // Afternoon nap period (common in dementia patients)
          phase = Math.random() < 0.7 ? 1 : 2; // Light sleep only
        } else {
          phase = 0; // Awake
        }
      }
      
      return {
        time: getTimeLabel(i, numPoints, period),
        value: phase,
        phase: phase,
      };
    });
  }
  
  if (label === "Heart Rate") {
    // Generate heart rate data with some variation including high and dangerous zones
    return Array.from({ length: numPoints }, (_, i) => {
      let value: number;
      const time = i;
      
      // Create variation: normal (60-100), high (100-120), dangerous (>120)
      if (i < numPoints * 0.6) {
        value = 65 + Math.random() * 20; // Normal range
      } else if (i < numPoints * 0.8) {
        value = 85 + Math.random() * 25; // Mix of normal and high
      } else if (i < numPoints * 0.9) {
        value = 100 + Math.random() * 15; // High range
      } else {
        value = 115 + Math.random() * 15; // Dangerous range
      }
      
      return {
        time: getTimeLabel(i, numPoints, period),
        value: Math.round(value),
      };
    });
  }
  
  if (label === "Blood Pressure") {
    // Generate blood pressure data (systolic/diastolic)
    return Array.from({ length: numPoints }, (_, i) => {
      let systolic: number;
      let diastolic: number;
      
      // Create variation: normal (<120/80), elevated (120-129/<80), high (130-139/80-89), very high (>140/>90)
      if (i < numPoints * 0.5) {
        systolic = 110 + Math.random() * 10; // Normal
        diastolic = 70 + Math.random() * 10;
      } else if (i < numPoints * 0.7) {
        systolic = 120 + Math.random() * 15; // Elevated to high
        diastolic = 75 + Math.random() * 12;
      } else if (i < numPoints * 0.85) {
        systolic = 130 + Math.random() * 10; // High
        diastolic = 80 + Math.random() * 10;
      } else {
        systolic = 140 + Math.random() * 15; // Very high
        diastolic = 90 + Math.random() * 10;
      }
      
      return {
        time: getTimeLabel(i, numPoints, period),
        value: Math.round(systolic), // For display, we'll show systolic
        systolic: Math.round(systolic),
        diastolic: Math.round(diastolic),
      };
    });
  }
  
  if (label === "Blood Sugar") {
    // Generate blood sugar data with variation
    return Array.from({ length: numPoints }, (_, i) => {
      let value: number;
      
      // Create variation: normal (70-140), elevated (140-180), high (>180)
      if (i < numPoints * 0.6) {
        value = 80 + Math.random() * 40; // Normal range
      } else if (i < numPoints * 0.8) {
        value = 120 + Math.random() * 50; // Mix of normal and elevated
      } else if (i < numPoints * 0.9) {
        value = 150 + Math.random() * 30; // Elevated range
      } else {
        value = 180 + Math.random() * 40; // High range
      }
      
      return {
        time: getTimeLabel(i, numPoints, period),
        value: Math.round(value),
      };
    });
  }
  
  if (label === "Blood Oxygen") {
    // Generate blood oxygen data
    return Array.from({ length: numPoints }, (_, i) => {
      let value: number;
      
      // Create variation: normal (95-100), low (90-95), critical (<90)
      if (i < numPoints * 0.7) {
        value = 96 + Math.random() * 3; // Normal range
      } else if (i < numPoints * 0.85) {
        value = 93 + Math.random() * 4; // Mix of normal and low
      } else if (i < numPoints * 0.95) {
        value = 90 + Math.random() * 3; // Low range
      } else {
        value = 86 + Math.random() * 4; // Critical range
      }
      
      return {
        time: getTimeLabel(i, numPoints, period),
        value: Math.round(value * 10) / 10, // One decimal place
      };
    });
  }
  
  if (label === "Temperature") {
    // Generate temperature data
    return Array.from({ length: numPoints }, (_, i) => {
      let value: number;
      
      // Create variation: normal (36.1-37.2), elevated (37.2-38), fever (>38)
      if (i < numPoints * 0.6) {
        value = 36.1 + Math.random() * 1.1; // Normal range
      } else if (i < numPoints * 0.8) {
        value = 36.8 + Math.random() * 1.2; // Mix of normal and elevated
      } else if (i < numPoints * 0.9) {
        value = 37.2 + Math.random() * 0.8; // Elevated range
      } else {
        value = 38 + Math.random() * 1.5; // Fever range
      }
      
      return {
        time: getTimeLabel(i, numPoints, period),
        value: Math.round(value * 10) / 10, // One decimal place
      };
    });
  }
  
  // Default data for other vitals
  return Array.from({ length: numPoints }, (_, i) => ({
    time: getTimeLabel(i, numPoints, period),
    value: 70 + Math.random() * 20,
  }));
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

// Get the color based on value and zones for heart rate
const getLineColor = (value: number, label: string): string => {
  if (label === "Heart Rate") {
    if (value >= 120) return "#991b1b"; // Maroon/crimson for dangerous
    if (value >= 100) return "#fca5a5"; // Light red for high
    return "#86efac"; // Light green for normal
  }
  if (label === "Blood Pressure") {
    if (value >= 140) return "#991b1b"; // Very high
    if (value >= 130) return "#fca5a5"; // High
    if (value >= 120) return "#fde047"; // Elevated
    return "#86efac"; // Normal
  }
  if (label === "Blood Sugar") {
    if (value >= 180) return "#991b1b"; // High
    if (value >= 140) return "#fca5a5"; // Elevated
    return "#86efac"; // Normal
  }
  if (label === "Blood Oxygen") {
    if (value < 90) return "#991b1b"; // Critical
    if (value < 95) return "#fca5a5"; // Low
    return "#86efac"; // Normal
  }
  if (label === "Temperature") {
    if (value >= 38) return "#991b1b"; // Fever
    if (value >= 37.2) return "#fca5a5"; // Elevated
    return "#86efac"; // Normal
  }
  return "#86efac"; // Default green
};

// Define zones for different vitals
const getZones = (label: string) => {
  if (label === "Heart Rate") {
    return {
      target: { min: 60, max: 100, label: "Target Zone" },
      high: { min: 100, max: 120, label: "High" },
      dangerous: { min: 120, max: 150, label: "Dangerous" },
    };
  }
  if (label === "Blood Pressure") {
    return {
      target: { min: 90, max: 120, label: "Normal" },
      high: { min: 120, max: 140, label: "Elevated/High" },
      dangerous: { min: 140, max: 180, label: "Very High" },
    };
  }
  if (label === "Blood Sugar") {
    return {
      target: { min: 70, max: 140, label: "Normal" },
      high: { min: 140, max: 180, label: "Elevated" },
      dangerous: { min: 180, max: 250, label: "High" },
    };
  }
  if (label === "Blood Oxygen") {
    return {
      target: { min: 95, max: 100, label: "Normal" },
      high: { min: 90, max: 95, label: "Low" },
      dangerous: { min: 80, max: 90, label: "Critical" },
    };
  }
  if (label === "Temperature") {
    return {
      target: { min: 36.1, max: 37.2, label: "Normal" },
      high: { min: 37.2, max: 38, label: "Elevated" },
      dangerous: { min: 38, max: 42, label: "Fever" },
    };
  }
  return null;
};

export function VitalStatsModal({ isOpen, onClose, selectedStat }: VitalStatsModalProps) {
  const [timePeriod, setTimePeriod] = useState<TimePeriod>("last 24 hours");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  
  // Auto-scroll functionality when cursor approaches edges
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;
    
    const EDGE_THRESHOLD = 80; // Distance from edge to trigger auto-scroll
    const SCROLL_SPEED = 5; // Pixels to scroll per frame
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = scrollContainer.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      
      // Cancel any existing animation frame
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      
      // Check if cursor is near left edge
      if (mouseX < EDGE_THRESHOLD && scrollContainer.scrollLeft > 0) {
        const scroll = () => {
          scrollContainer.scrollLeft -= SCROLL_SPEED;
          if (scrollContainer.scrollLeft > 0) {
            animationFrameRef.current = requestAnimationFrame(scroll);
          }
        };
        animationFrameRef.current = requestAnimationFrame(scroll);
      }
      // Check if cursor is near right edge
      else if (mouseX > rect.width - EDGE_THRESHOLD && 
               scrollContainer.scrollLeft < scrollContainer.scrollWidth - scrollContainer.clientWidth) {
        const scroll = () => {
          scrollContainer.scrollLeft += SCROLL_SPEED;
          if (scrollContainer.scrollLeft < scrollContainer.scrollWidth - scrollContainer.clientWidth) {
            animationFrameRef.current = requestAnimationFrame(scroll);
          }
        };
        animationFrameRef.current = requestAnimationFrame(scroll);
      }
    };
    
    const handleMouseLeave = () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
    
    scrollContainer.addEventListener('mousemove', handleMouseMove);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      scrollContainer.removeEventListener('mousemove', handleMouseMove);
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);
  
  if (!selectedStat) return null;
  
  const Icon = selectedStat.icon;
  const data = generateData(selectedStat.label, timePeriod);
  const zones = getZones(selectedStat.label);
  
  const timePeriods: TimePeriod[] = ["today", "last 24 hours", "last 30 days", "this week", "this month"];
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] !max-w-[95vw] max-h-[90vh] overflow-hidden p-3" aria-describedby={undefined}>
        <DialogHeader className="mb-2">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`size-9 rounded-full ${selectedStat.bgColor} flex items-center justify-center`}>
                <Icon className={`size-4 ${selectedStat.color}`} />
              </div>
              <div>
                <DialogTitle className="text-sm">{selectedStat.label} Details</DialogTitle>
                <p className="text-slate-600 text-sm">
                  Current: {selectedStat.value} {selectedStat.unit}
                </p>
              </div>
            </div>
            <div className="flex gap-2 mr-8">
              <Select
                value={timePeriod}
                onValueChange={(value) => setTimePeriod(value as TimePeriod)}
                className="w-40"
              >
                <SelectTrigger className="text-xs px-2.5 py-1 h-7">
                  <SelectValue className="capitalize">{timePeriod}</SelectValue>
                </SelectTrigger>
                <SelectContent className="w-40">
                  {timePeriods.map((period) => (
                    <SelectItem key={period} value={period} className="capitalize text-xs px-2.5 py-1 h-7">
                      {period}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </DialogHeader>
        
        <div className="flex flex-col max-h-[calc(90vh-120px)] overflow-y-auto scrollbar-hide">
          <div className="mb-2">
            <h3 className="text-slate-900 mb-0 text-sm font-medium">Trend Over Time</h3>
            <p className="text-slate-600 text-sm">
              Viewing data for {timePeriod}
            </p>
          </div>
          
          {zones && (
            <div className="mb-2 space-y-1">
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 bg-green-200 rounded"></div>
                <span className="text-slate-700 text-xs">{zones.target.label} ({zones.target.min}-{zones.target.max} {selectedStat.unit})</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 bg-red-200 rounded"></div>
                <span className="text-slate-700 text-xs">{zones.high.label} ({zones.high.min}-{zones.high.max} {selectedStat.unit})</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 bg-red-800 rounded"></div>
                <span className="text-slate-700 text-xs">{zones.dangerous.label} (&gt;{zones.dangerous.min} {selectedStat.unit})</span>
              </div>
            </div>
          )}
          
          {/* Scrollable Chart Container */}
          <div className="overflow-x-auto pb-2 scrollbar-hide" ref={scrollContainerRef}>
            <div style={{ minWidth: '100%', height: '340px' }}>
              <ResponsiveContainer width="100%" height={340}>
                {selectedStat.label === "Sleep Pattern" ? (
                  <LineChart data={data} margin={{ top: 10, right: 15, left: 50, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    
                    {/* Sleep phase background colors */}
                    <ReferenceArea y1={0} y2={1} fill="#fca5a5" fillOpacity={0.2} />
                    <ReferenceArea y1={1} y2={2} fill="#93c5fd" fillOpacity={0.2} />
                    <ReferenceArea y1={2} y2={3} fill="#a78bfa" fillOpacity={0.2} />
                    <ReferenceArea y1={3} y2={4} fill="#86efac" fillOpacity={0.2} />
                    <ReferenceArea y1={4} y2={5} fill="#fde047" fillOpacity={0.2} />
                    
                    {/* Horizontal lines between phases */}
                    <ReferenceLine y={1} stroke="#94a3b8" strokeDasharray="3 3" />
                    <ReferenceLine y={2} stroke="#94a3b8" strokeDasharray="3 3" />
                    <ReferenceLine y={3} stroke="#94a3b8" strokeDasharray="3 3" />
                    <ReferenceLine y={4} stroke="#94a3b8" strokeDasharray="3 3" />
                    
                    <XAxis 
                      dataKey="time" 
                      stroke="#64748b"
                      style={{ fontSize: '11px' }}
                    />
                    <YAxis 
                      stroke="#64748b"
                      style={{ fontSize: '11px' }}
                      domain={[0, 4]}
                      ticks={[0, 1, 2, 3, 4]}
                      tickFormatter={(value) => {
                        const labels: { [key: number]: string } = {
                          0: "N0 (Awake)",
                          1: "N1",
                          2: "N2",
                          3: "N3",
                          4: "REM"
                        };
                        return labels[value] || "";
                      }}
                      width={70}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        padding: '8px 12px'
                      }}
                      labelStyle={{ color: '#475569' }}
                      formatter={(value: any) => {
                        const labels: { [key: number]: string } = {
                          0: "N0 (Awake)",
                          1: "N1 (Light Sleep)",
                          2: "N2 (Light Sleep)",
                          3: "N3 (Deep Sleep)",
                          4: "REM Sleep"
                        };
                        return [labels[value as number] || value, "Sleep Phase"];
                      }}
                    />
                    <Line 
                      type="stepAfter" 
                      dataKey="value" 
                      stroke="#6366f1" 
                      strokeWidth={3}
                      dot={false}
                    />
                  </LineChart>
                ) : (
                <LineChart data={data} margin={{ top: 10, right: 15, left: 3, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  
                  {/* Zone backgrounds for Heart Rate */}
                  {zones && (
                    <>
                      <ReferenceArea y1={zones.target.min} y2={zones.target.max} fill="#86efac" fillOpacity={0.3} />
                      <ReferenceArea y1={zones.high.min} y2={zones.high.max} fill="#fca5a5" fillOpacity={0.3} />
                      <ReferenceArea y1={zones.dangerous.min} y2={150} fill="#991b1b" fillOpacity={0.3} />
                      
                      {/* Zone boundary lines */}
                      <ReferenceLine y={zones.target.max} stroke="#22c55e" strokeDasharray="3 3" />
                      <ReferenceLine y={zones.high.max} stroke="#ef4444" strokeDasharray="3 3" />
                    </>
                  )}
                  
                  <XAxis 
                    dataKey="time" 
                    stroke="#64748b"
                    style={{ fontSize: '11px' }}
                  />
                  <YAxis 
                    stroke="#64748b"
                    style={{ fontSize: '11px' }}
                    label={{ value: selectedStat.unit, angle: -90, position: 'insideLeft', style: { fontSize: '11px' } }}
                    width={35}
                    domain={
                      selectedStat.label === "Temperature" ? [30, 45] : 
                      selectedStat.label === "Blood Oxygen" ? [60, 100] : 
                      undefined
                    }
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      padding: '8px 12px'
                    }}
                    labelStyle={{ color: '#475569' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    dot={(props: any) => {
                      const { cx, cy, payload } = props;
                      const color = getLineColor(payload.value, selectedStat.label);
                      return (
                        <circle 
                          cx={cx} 
                          cy={cy} 
                          r={4} 
                          fill={color} 
                          stroke="white" 
                          strokeWidth={2}
                        />
                      );
                    }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>
          
          <VitalInfoSection label={selectedStat.label} />
        </div>
      </DialogContent>
    </Dialog>
  );
}