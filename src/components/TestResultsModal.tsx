import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
import { usePatient } from "../utils/patientContext";

interface TestResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TestResultsModal({ isOpen, onClose }: TestResultsModalProps) {
  const { currentPatient } = usePatient();

  const patientInfo = {
    fullName: currentPatient.fullName,
    birthdate: currentPatient.birthdate,
    sex: currentPatient.sex,
    gender: currentPatient.gender,
    address: currentPatient.address,
    conditions: currentPatient.conditions,
  };

  const testResults = currentPatient.testResults;
  const clinicalNotes = currentPatient.clinicalNotes;

  const getStatusColor = (status: string) => {
    if (status === "normal") return "text-green-600";
    if (status === "slightly elevated") return "text-yellow-600";
    return "text-red-600";
  };

  const getStatusBadge = (status: string) => {
    if (status === "normal") return "bg-green-50 text-green-700";
    if (status === "slightly elevated") return "bg-yellow-50 text-yellow-700";
    return "bg-red-50 text-red-700";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-3xl h-[85vh] overflow-y-auto p-0 bg-white [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" 
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">Laboratory Test Results</DialogTitle>
        
        {/* Test Results Document */}
        <div className="p-8 space-y-6">
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4">
            <h1 className="text-slate-900 text-center mb-1">LABORATORY TEST RESULTS</h1>
            <p className="text-center text-slate-600 text-sm">MyCare Health Services - Laboratory Division</p>
            <p className="text-center text-slate-600 text-xs">Results Review Period: November 18-22, 2025</p>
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
            </div>

            <div className="text-sm">
              <p className="text-slate-600">Address:</p>
              <p className="text-slate-900">{patientInfo.address}</p>
            </div>

            <div className="text-sm">
              <p className="text-slate-600">Medical Conditions:</p>
              <p className="text-slate-900">{patientInfo.conditions.join(", ")}</p>
            </div>
          </div>

          {/* Test Results by Category */}
          <div className="space-y-6">
            {testResults.map((category, categoryIndex) => (
              <div key={categoryIndex} className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-300 pb-2">
                  <h2 className="text-slate-900">{category.category}</h2>
                  <span className="text-slate-500 text-sm">Date: {category.date}</span>
                </div>
                
                <div className="space-y-2">
                  {category.tests.map((test, testIndex) => (
                    <div 
                      key={testIndex} 
                      className="border border-slate-200 rounded-lg p-4 bg-white"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-slate-900">{test.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusBadge(test.status)}`}>
                          {test.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-slate-600">Result:</p>
                          <p className={`${getStatusColor(test.status)}`}>{test.result}</p>
                        </div>
                        
                        <div>
                          <p className="text-slate-600">Reference Range:</p>
                          <p className="text-slate-900">{test.range}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Clinical Notes */}
          <div className="border-t-2 border-slate-900 pt-4 space-y-3">
            <h2 className="text-slate-900">Physician's Notes</h2>
            
            {clinicalNotes && (
              <div className="bg-blue-50 p-4 rounded-lg space-y-2 text-sm">
                <p className="text-slate-900">
                  <strong>Overall Assessment:</strong> {clinicalNotes.assessment}
                </p>
                
                <p className="text-slate-900">
                  <strong>Key Findings:</strong>
                </p>
                <ul className="list-disc list-inside text-slate-700 space-y-1 ml-2">
                  {clinicalNotes.findings.map((finding, index) => (
                    <li key={index}>{finding}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="text-sm text-slate-600 space-y-1">
              <p>Reviewed by: Dr. Sarah Johnson, MD</p>
              <p>License Number: UK-MD-789456</p>
              <p>Contact: +44 28 9012 3456</p>
              <p>Report Date: November 25, 2025</p>
            </div>
            
            <div className="mt-4 p-3 bg-slate-50 rounded text-xs text-slate-600">
              <p className="mb-1"><strong>Important:</strong></p>
              <p>These results should be discussed with your healthcare provider. Continue all prescribed medications and follow dietary and lifestyle recommendations. Schedule follow-up testing as recommended.</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}