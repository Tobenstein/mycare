import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { usePatient } from "../utils/patientContext";

interface PrescriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrescriptionModal({ isOpen, onClose }: PrescriptionModalProps) {
  const { currentPatient } = usePatient();

  const patientInfo = {
    fullName: currentPatient.fullName,
    birthdate: currentPatient.birthdate,
    sex: currentPatient.sex,
    gender: currentPatient.gender,
    bloodType: currentPatient.bloodType,
    address: currentPatient.address,
    conditions: currentPatient.conditions,
  };

  const prescriptions = currentPatient.prescriptions;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-2xl h-[85vh] overflow-y-auto p-0 bg-white [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" 
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">Prescription Information</DialogTitle>
        
        {/* Prescription Slip */}
        <div className="p-8 space-y-6">
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4">
            <h1 className="text-slate-900 text-center mb-1">PRESCRIPTION</h1>
            <p className="text-center text-slate-600 text-sm">MyCare Health Services</p>
            <p className="text-center text-slate-600 text-xs">Date Issued: November 25, 2025</p>
          </div>

          {/* Patient Information */}
          <div className="space-y-3 bg-slate-50 p-4 rounded-lg">
            <h2 className="text-slate-900 border-b border-slate-300 pb-2">Patient Information</h2>
            
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-slate-600">Full Name:</p>
                <p className="text-slate-900">{patientInfo.fullName}</p>
              </div>
              
              <div>
                <p className="text-slate-600">Date of Birth:</p>
                <p className="text-slate-900">{patientInfo.birthdate}</p>
              </div>
              
              <div>
                <p className="text-slate-600">Sex:</p>
                <p className="text-slate-900">{patientInfo.sex}</p>
              </div>
              
              <div>
                <p className="text-slate-600">Gender:</p>
                <p className="text-slate-900">{patientInfo.gender}</p>
              </div>

              <div>
                <p className="text-slate-600">Blood Type:</p>
                <p className="text-slate-900">{patientInfo.bloodType}</p>
              </div>
            </div>

            <div className="text-sm">
              <p className="text-slate-600">Address:</p>
              <p className="text-slate-900">{patientInfo.address}</p>
            </div>

            <div className="text-sm">
              <p className="text-slate-600">Pre-existing Conditions:</p>
              <p className="text-slate-900">{patientInfo.conditions.join(", ")}</p>
            </div>
          </div>

          {/* Prescriptions */}
          <div className="space-y-4">
            <h2 className="text-slate-900 border-b border-slate-300 pb-2">Prescribed Medications</h2>
            
            {prescriptions.map((rx, index) => (
              <div 
                key={index} 
                className="border border-slate-200 rounded-lg p-4 bg-white space-y-2"
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-slate-900">{rx.medication}</h3>
                  <span className="text-slate-500 text-xs">Rx #{index + 1}</span>
                </div>
                
                <div className="space-y-1 text-sm">
                  <div>
                    <p className="text-slate-600">Purpose:</p>
                    <p className="text-slate-900">{rx.purpose}</p>
                  </div>
                  
                  <div>
                    <p className="text-slate-600">Dosage & Instructions:</p>
                    <p className="text-slate-900">{rx.dosage}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t-2 border-slate-900 pt-4 space-y-2">
            <div className="text-sm text-slate-600">
              <p>Prescribing Physician: Dr. Sarah Johnson, MD</p>
              <p>License Number: UK-MD-789456</p>
              <p>Contact: +44 28 9012 3456</p>
            </div>
            
            <div className="mt-4 p-3 bg-slate-50 rounded text-xs text-slate-600">
              <p className="mb-1"><strong>Important:</strong></p>
              <p>Take all medications as prescribed. Do not stop or change dosage without consulting your healthcare provider. Report any side effects immediately. Keep all medications out of reach of children.</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}