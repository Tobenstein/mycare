import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { usePatient } from "../utils/patientContext";
import { User, Activity, Phone, UserCircle, Heart } from "lucide-react";

export function MyInformation() {
  const { currentPatient } = usePatient();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">My Information</h2>
        <p className="text-slate-600">Your personal and medical information</p>
      </div>

      {/* Personal Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="size-5 text-blue-600" />
            <CardTitle>Personal Information</CardTitle>
          </div>
          <CardDescription>Basic demographic and contact details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-slate-600 mb-1">Full Name</p>
              <p className="text-slate-900">{currentPatient.fullName}</p>
            </div>
            <div>
              <p className="text-slate-600 mb-1">Date of Birth</p>
              <p className="text-slate-900">{currentPatient.birthdate}</p>
            </div>
            <div>
              <p className="text-slate-600 mb-1">Age</p>
              <p className="text-slate-900">{currentPatient.age} years</p>
            </div>
            <div>
              <p className="text-slate-600 mb-1">Sex</p>
              <p className="text-slate-900">{currentPatient.sex}</p>
            </div>
            {currentPatient.gender && currentPatient.gender !== currentPatient.sex && (
              <div>
                <p className="text-slate-600 mb-1">Gender</p>
                <p className="text-slate-900">{currentPatient.gender}</p>
              </div>
            )}
            <div>
              <p className="text-slate-600 mb-1">Blood Type</p>
              <p className="text-slate-900">{currentPatient.bloodType}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Physical Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Activity className="size-5 text-green-600" />
            <CardTitle>Physical Information</CardTitle>
          </div>
          <CardDescription>Height, weight, and other measurements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-slate-600 mb-1">Height</p>
              <p className="text-slate-900">
                {currentPatient.id === "georgie" && "5'8\" (173 cm)"}
                {currentPatient.id === "roland" && "6'3\" (191 cm)"}
                {currentPatient.id === "holly" && "5'10\" (178 cm)"}
              </p>
            </div>
            <div>
              <p className="text-slate-600 mb-1">Weight</p>
              <p className="text-slate-900">
                {currentPatient.id === "georgie" && "275 lbs (125 kg)"}
                {currentPatient.id === "roland" && "180 lbs (82 kg)"}
                {currentPatient.id === "holly" && "137 lbs (62 kg)"}
              </p>
            </div>
            <div>
              <p className="text-slate-600 mb-1">Race/Ethnicity</p>
              <p className="text-slate-900">
                {currentPatient.id === "georgie" && "European (Irish)"}
                {currentPatient.id === "roland" && "Arab (Jordanian)"}
                {currentPatient.id === "holly" && "First Nations (Mi'kmaw)"}
              </p>
            </div>
            <div>
              <p className="text-slate-600 mb-1">Place of Birth</p>
              <p className="text-slate-900">{currentPatient.birthplace}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Phone className="size-5 text-purple-600" />
            <CardTitle>Contact Information</CardTitle>
          </div>
          <CardDescription>How to reach you</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-slate-600 mb-1">Phone Number</p>
              <p className="text-slate-900">
                {currentPatient.id === "georgie" && "(207) 555-0142"}
                {currentPatient.id === "roland" && "+49 721 555-0777"}
                {currentPatient.id === "holly" && "(614) 555-0923"}
              </p>
            </div>
            <div>
              <p className="text-slate-600 mb-1">Email</p>
              <p className="text-slate-900">
                {currentPatient.id === "georgie" && "g.denbrough@email.com"}
                {currentPatient.id === "roland" && "r.deschain@email.com"}
                {currentPatient.id === "holly" && "h.gibney@finderskeepers.com"}
              </p>
            </div>
            <div className="md:col-span-2">
              <p className="text-slate-600 mb-1">Address</p>
              <p className="text-slate-900">{currentPatient.address}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <UserCircle className="size-5 text-red-600" />
            <CardTitle>Emergency Contact</CardTitle>
          </div>
          <CardDescription>Person to contact in case of emergency</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-slate-600 mb-1">Name</p>
              <p className="text-slate-900">
                {currentPatient.id === "georgie" && "William Denbrough"}
                {currentPatient.id === "roland" && "Eddie Dean"}
                {currentPatient.id === "holly" && "Ralph Anderson"}
              </p>
            </div>
            <div>
              <p className="text-slate-600 mb-1">Relationship</p>
              <p className="text-slate-900">
                {currentPatient.id === "georgie" && "Brother"}
                {currentPatient.id === "roland" && "Close Friend"}
                {currentPatient.id === "holly" && "Close Friend"}
              </p>
            </div>
            <div>
              <p className="text-slate-600 mb-1">Phone Number</p>
              <p className="text-slate-900">
                {currentPatient.id === "georgie" && "(207) 555-0158"}
                {currentPatient.id === "roland" && "+49 721 555-0719"}
                {currentPatient.id === "holly" && "(614) 555-0847"}
              </p>
            </div>
            <div>
              <p className="text-slate-600 mb-1">Email</p>
              <p className="text-slate-900">
                {currentPatient.id === "georgie" && "w.denbrough@email.com"}
                {currentPatient.id === "roland" && "e.dean@email.com"}
                {currentPatient.id === "holly" && "r.anderson@email.com"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Medical Conditions */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Heart className="size-5 text-rose-600" />
            <CardTitle>Medical Conditions</CardTitle>
          </div>
          <CardDescription>Diagnosed conditions and chronic illnesses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {currentPatient.conditions.map((condition, index) => (
              <div key={index} className="p-3 bg-rose-50 border border-rose-200 rounded-lg">
                <p className="text-slate-900">{condition}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}