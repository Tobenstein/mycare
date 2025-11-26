import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Calendar as CalendarIcon, Clock, MapPin, Plus } from "lucide-react";
import { usePatient } from "../utils/patientContext";

export function Appointments() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { currentPatient } = usePatient();

  const patientAppointments: Record<string, any[]> = {
    georgie: [
      {
        id: 1,
        doctor: "Dr. Sarah Johnson",
        specialty: "Cardiologist",
        date: "Nov 25, 2025",
        time: "10:00 AM",
        location: "Heart Center, 3rd Floor",
        status: "confirmed",
      },
      {
        id: 2,
        doctor: "Dr. Robert Gray",
        specialty: "General Practitioner",
        date: "Dec 2, 2025",
        time: "2:30 PM",
        location: "Main Clinic, Room 205",
        status: "confirmed",
      },
      {
        id: 3,
        doctor: "Dr. Beverly Rogan",
        specialty: "Endocrinologist",
        date: "Dec 10, 2025",
        time: "9:00 AM",
        location: "Diabetes Care Unit",
        status: "pending",
      },
    ],
    roland: [
      {
        id: 1,
        doctor: "Dr. James Wilson",
        specialty: "Neurologist",
        date: "Nov 28, 2025",
        time: "11:00 AM",
        location: "Neurology Department, 5th Floor",
        status: "confirmed",
      },
      {
        id: 2,
        doctor: "Dr. Patricia Chen",
        specialty: "Geriatric Psychiatrist",
        date: "Dec 5, 2025",
        time: "2:00 PM",
        location: "Mental Health Clinic, Building B",
        status: "confirmed",
      },
      {
        id: 3,
        doctor: "Dr. Robert Gray",
        specialty: "General Practitioner",
        date: "Dec 12, 2025",
        time: "10:30 AM",
        location: "Main Clinic, Room 205",
        status: "pending",
      },
    ],
    holly: [
      {
        id: 1,
        doctor: "Dr. Elizabeth Martinez",
        specialty: "Hematologist-Oncologist",
        date: "Nov 27, 2025",
        time: "9:30 AM",
        location: "Cancer Center, 4th Floor",
        status: "confirmed",
      },
      {
        id: 2,
        doctor: "Dr. Michael Chang",
        specialty: "Oncology Nurse Practitioner",
        date: "Dec 4, 2025",
        time: "1:00 PM",
        location: "Infusion Center, Building C",
        status: "confirmed",
      },
      {
        id: 3,
        doctor: "Dr. Robert Gray",
        specialty: "General Practitioner",
        date: "Dec 11, 2025",
        time: "3:30 PM",
        location: "Main Clinic, Room 205",
        status: "pending",
      },
    ],
  };

  const patientDoctors: Record<string, any[]> = {
    georgie: [
      { name: "Dr. Sarah Johnson", specialty: "Cardiologist" },
      { name: "Dr. Robert Gray", specialty: "General Practitioner" },
      { name: "Dr. Beverly Rogan", specialty: "Endocrinologist" },
    ],
    roland: [
      { name: "Dr. James Wilson", specialty: "Neurologist" },
      { name: "Dr. Patricia Chen", specialty: "Geriatric Psychiatrist" },
      { name: "Dr. Robert Gray", specialty: "General Practitioner" },
      { name: "Dr. Margaret Foster", specialty: "Sleep Medicine Specialist" },
    ],
    holly: [
      { name: "Dr. Elizabeth Martinez", specialty: "Hematologist-Oncologist" },
      { name: "Dr. Michael Chang", specialty: "Oncology Nurse Practitioner" },
      { name: "Dr. Robert Gray", specialty: "General Practitioner" },
      { name: "Dr. Susan Park", specialty: "Palliative Care Specialist" },
    ],
  };

  const appointments = patientAppointments[currentPatient.id] || [];
  const availableDoctors = patientDoctors[currentPatient.id] || [];

  const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM"
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-slate-900 mb-2">Appointments</h2>
          <p className="text-slate-600">Manage your medical appointments</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="size-4 mr-2" />
              Book Appointment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Book New Appointment</DialogTitle>
              <DialogDescription>Schedule an appointment with your healthcare provider</DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="space-y-2">
                <Label htmlFor="doctor">Select Doctor</Label>
                <Select>
                  <SelectTrigger id="doctor">
                    <SelectValue placeholder="Choose a doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableDoctors.map((doctor) => (
                      <SelectItem key={doctor.name} value={doctor.name}>
                        {doctor.name} - {doctor.specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Select Date</Label>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border"
                  disabled={(date) => date < new Date()}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">Select Time</Label>
                <Select>
                  <SelectTrigger id="time">
                    <SelectValue placeholder="Choose a time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Visit</Label>
                <Textarea
                  id="reason"
                  placeholder="Describe the reason for your appointment..."
                  className="min-h-24"
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsDialogOpen(false)}>
                  Confirm Appointment
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {appointments.map((appointment) => (
          <Card key={appointment.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-3 flex-1">
                  <div>
                    <h3 className="text-slate-900 mb-1">{appointment.doctor}</h3>
                    <p className="text-slate-600">{appointment.specialty}</p>
                  </div>

                  <div className="flex flex-wrap gap-4 text-slate-600">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="size-4" />
                      <span>{appointment.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="size-4" />
                      <span>{appointment.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="size-4" />
                      <span>{appointment.location}</span>
                    </div>
                  </div>

                  <div>
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full ${
                        appointment.status === "confirmed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {appointment.status === "confirmed" ? "Confirmed" : "Pending"}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline">Reschedule</Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {appointments.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <CalendarIcon className="size-12 mx-auto text-slate-400 mb-4" />
            <h3 className="text-slate-900 mb-2">No appointments scheduled</h3>
            <p className="text-slate-600 mb-4">Book your first appointment to get started</p>
            <Button>Book Appointment</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}