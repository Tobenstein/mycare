import { createContext, useContext, useState, ReactNode } from "react";

export interface PatientData {
  id: string;
  displayName: string;
  initials: string;
  fullName: string;
  birthdate: string;
  age: number;
  sex: string;
  gender: string;
  bloodType: string;
  address: string;
  birthplace: string;
  conditions: string[];
  vitalStats: {
    label: string;
    value: string;
    unit: string;
    icon: string;
    status: string;
    trend: string;
    change: string;
    color: string;
    bgColor: string;
  }[];
  prescriptions: {
    medication: string;
    purpose: string;
    dosage: string;
  }[];
  testResults: {
    category: string;
    date: string;
    tests: {
      name: string;
      result: string;
      range: string;
      status: string;
    }[];
  }[];
  clinicalNotes?: {
    assessment: string;
    findings: string[];
  };
}

export const PATIENTS: Record<string, PatientData> = {
  georgie: {
    id: "georgie",
    displayName: "Georgie",
    initials: "GD",
    fullName: "George Elmer Denbrough",
    birthdate: "September 18, 1941",
    age: 84,
    sex: "Male",
    gender: "Male",
    bloodType: "O-",
    address: "29 Neibolt Street, Derry, Northern Ireland, UK",
    birthplace: "Derry, Northern Ireland, UK",
    conditions: ["Hypertension", "Type 1 Diabetes"],
    vitalStats: [
      {
        label: "Heart Rate",
        value: "72",
        unit: "bpm",
        icon: "Heart",
        status: "normal",
        trend: "down",
        change: "-2 from yesterday",
        color: "text-red-600",
        bgColor: "bg-red-50",
      },
      {
        label: "Blood Pressure",
        value: "120/80",
        unit: "mmHg",
        icon: "Activity",
        status: "normal",
        trend: "stable",
        change: "No change",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
      },
      {
        label: "Blood Sugar",
        value: "95",
        unit: "mg/dL",
        icon: "Droplet",
        status: "normal",
        trend: "down",
        change: "-3 from yesterday",
        color: "text-purple-600",
        bgColor: "bg-purple-50",
      },
      {
        label: "Blood Oxygen",
        value: "98",
        unit: "%",
        icon: "Droplet",
        status: "normal",
        trend: "up",
        change: "+1 from yesterday",
        color: "text-cyan-600",
        bgColor: "bg-cyan-50",
      },
      {
        label: "Temperature",
        value: "37.0",
        unit: "°C",
        icon: "Thermometer",
        status: "Normal",
        trend: "stable",
        change: "0.0",
        color: "text-green-600",
        bgColor: "bg-green-50",
      },
    ],
    prescriptions: [
      {
        medication: "Lisinopril",
        purpose: "Treatment of Hypertension",
        dosage: "10 mg tablet, once daily in the morning",
      },
      {
        medication: "Insulin Glargine (Lantus)",
        purpose: "Management of Type 1 Diabetes Mellitus",
        dosage: "20 units subcutaneously, once daily at bedtime",
      },
      {
        medication: "Insulin Lispro (Humalog)",
        purpose: "Mealtime glucose control for Type 1 Diabetes",
        dosage: "Dose as per carbohydrate intake, before each meal (typically 4-8 units)",
      },
      {
        medication: "Methimazole",
        purpose: "Treatment of Hyperthyroidism",
        dosage: "5 mg tablet, twice daily (morning and evening)",
      },
    ],
    testResults: [
      {
        category: "Lipid Panel",
        date: "November 18, 2025",
        tests: [
          { name: "Total Cholesterol", result: "185 mg/dL", range: "<200 mg/dL", status: "normal" },
          { name: "LDL Cholesterol", result: "105 mg/dL", range: "<100 mg/dL", status: "slightly elevated" },
          { name: "HDL Cholesterol", result: "55 mg/dL", range: ">40 mg/dL", status: "normal" },
          { name: "Triglycerides", result: "125 mg/dL", range: "<150 mg/dL", status: "normal" },
        ],
      },
      {
        category: "Diabetes Monitoring",
        date: "November 20, 2025",
        tests: [
          { name: "HbA1c (Glycated Hemoglobin)", result: "7.2%", range: "<7.0%", status: "slightly elevated" },
          { name: "Fasting Blood Glucose", result: "110 mg/dL", range: "80-130 mg/dL", status: "normal" },
          { name: "eGFR (Kidney Function)", result: "88 mL/min/1.73m²", range: ">60 mL/min/1.73m²", status: "normal" },
          { name: "Urine Albumin", result: "18 mg/g", range: "<30 mg/g", status: "normal" },
        ],
      },
      {
        category: "Blood Pressure & Cardiovascular",
        date: "November 22, 2025",
        tests: [
          { name: "Resting Blood Pressure", result: "128/82 mmHg", range: "<120/80 mmHg", status: "slightly elevated" },
          { name: "Heart Rate (Resting)", result: "72 bpm", range: "60-100 bpm", status: "normal" },
          { name: "EKG", result: "Normal sinus rhythm", range: "Normal", status: "normal" },
        ],
      },
      {
        category: "Complete Blood Count (CBC)",
        date: "November 18, 2025",
        tests: [
          { name: "Hemoglobin", result: "14.2 g/dL", range: "13.5-17.5 g/dL", status: "normal" },
          { name: "White Blood Cell Count", result: "6,800/μL", range: "4,500-11,000/μL", status: "normal" },
          { name: "Platelet Count", result: "245,000/μL", range: "150,000-400,000/μL", status: "normal" },
        ],
      },
    ],
    clinicalNotes: {
      assessment: "Patient's test results show generally good control with minor areas requiring attention.",
      findings: [
        "HbA1c slightly elevated at 7.2% - recommend reviewing insulin regimen and dietary habits",
        "LDL cholesterol marginally above target - continue current statin therapy and dietary modifications",
        "Blood pressure shows mild elevation - continue Lisinopril and monitor regularly",
        "Kidney function remains normal - no signs of diabetic nephropathy",
        "Cardiovascular markers are stable",
      ],
    },
  },
  roland: {
    id: "roland",
    displayName: "Roland",
    initials: "RD",
    fullName: "Roland Deschain",
    birthdate: "September 29, 1948",
    age: 77,
    sex: "Male",
    gender: "Male",
    bloodType: "A+",
    address: "Kaiserstraße 76, 76133 Karlsruhe, Germany",
    birthplace: "Gilead, Jordan",
    conditions: ["Advanced Alzheimer's Disease", "Lewy Body Dementia"],
    vitalStats: [
      {
        label: "Heart Rate",
        value: "68",
        unit: "bpm",
        icon: "Heart",
        status: "normal",
        trend: "stable",
        change: "No change",
        color: "text-red-600",
        bgColor: "bg-red-50",
      },
      {
        label: "Blood Pressure",
        value: "135/88",
        unit: "mmHg",
        icon: "Activity",
        status: "elevated",
        trend: "up",
        change: "+3/2 from yesterday",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
      },
      {
        label: "Blood Sugar",
        value: "102",
        unit: "mg/dL",
        icon: "Droplet",
        status: "normal",
        trend: "stable",
        change: "No change",
        color: "text-purple-600",
        bgColor: "bg-purple-50",
      },
      {
        label: "Blood Oxygen",
        value: "96",
        unit: "%",
        icon: "Droplet",
        status: "normal",
        trend: "stable",
        change: "Normal range",
        color: "text-cyan-600",
        bgColor: "bg-cyan-50",
      },
      {
        label: "Temperature",
        value: "37.0",
        unit: "°C",
        icon: "Thermometer",
        status: "Normal",
        trend: "stable",
        change: "0.0",
        color: "text-green-600",
        bgColor: "bg-green-50",
      },
      {
        label: "Sleep Pattern",
        value: "4.2",
        unit: "hrs",
        icon: "Moon",
        status: "poor",
        trend: "down",
        change: "-1.3 hrs from avg",
        color: "text-indigo-600",
        bgColor: "bg-indigo-50",
      },
    ],
    prescriptions: [
      {
        medication: "Donepezil (Aricept)",
        purpose: "Treatment of Alzheimer's Disease - Cognitive Enhancement",
        dosage: "10 mg tablet, once daily at bedtime",
      },
      {
        medication: "Memantine (Namenda)",
        purpose: "Treatment of Moderate to Severe Alzheimer's Disease",
        dosage: "10 mg tablet, twice daily (morning and evening)",
      },
      {
        medication: "Rivastigmine Patch (Exelon)",
        purpose: "Management of Dementia symptoms",
        dosage: "9.5 mg/24 hr transdermal patch, apply once daily",
      },
      {
        medication: "Quetiapine (Seroquel)",
        purpose: "Management of behavioral symptoms and hallucinations in Lewy Body Dementia",
        dosage: "25 mg tablet, once daily at bedtime (low dose for safety)",
      },
      {
        medication: "Melatonin",
        purpose: "Treatment of sleep disturbances",
        dosage: "3 mg tablet, 30 minutes before bedtime",
      },
      {
        medication: "Carbidopa-Levodopa",
        purpose: "Treatment of Parkinsonian symptoms in Lewy Body Dementia",
        dosage: "25-100 mg tablet, three times daily with meals",
      },
    ],
    testResults: [
      {
        category: "Cognitive Assessment",
        date: "November 15, 2025",
        tests: [
          { name: "Mini-Mental State Exam (MMSE)", result: "12/30", range: "24-30 (Normal)", status: "severely impaired" },
          { name: "Montreal Cognitive Assessment (MoCA)", result: "8/30", range: "26-30 (Normal)", status: "severely impaired" },
          { name: "Clock Drawing Test", result: "1/10", range: "7-10 (Normal)", status: "severely impaired" },
        ],
      },
      {
        category: "Neuroimaging Studies",
        date: "October 28, 2025",
        tests: [
          { name: "Brain MRI - Hippocampal Volume", result: "Moderate to severe atrophy", range: "Normal volume", status: "abnormal" },
          { name: "Brain MRI - Temporal Lobe", result: "Significant atrophy", range: "Normal", status: "abnormal" },
          { name: "PET Scan - Amyloid Imaging", result: "Extensive amyloid deposits", range: "Negative", status: "abnormal" },
          { name: "DaTscan (Dopamine Transporter)", result: "Reduced striatal uptake", range: "Normal uptake", status: "abnormal" },
        ],
      },
      {
        category: "Blood Chemistry & Metabolic Panel",
        date: "November 18, 2025",
        tests: [
          { name: "Vitamin B12", result: "285 pg/mL", range: "200-900 pg/mL", status: "normal" },
          { name: "Thyroid Function (TSH)", result: "2.1 mIU/L", range: "0.4-4.0 mIU/L", status: "normal" },
          { name: "Fasting Glucose", result: "98 mg/dL", range: "70-100 mg/dL", status: "normal" },
          { name: "Creatinine (Kidney)", result: "1.0 mg/dL", range: "0.7-1.3 mg/dL", status: "normal" },
        ],
      },
      {
        category: "Sleep Study (Polysomnography)",
        date: "November 10, 2025",
        tests: [
          { name: "Total Sleep Time", result: "4.2 hours", range: "7-9 hours", status: "severely reduced" },
          { name: "Sleep Efficiency", result: "52%", range: "85-95%", status: "poor" },
          { name: "REM Sleep Behavior Disorder", result: "Present", range: "Absent", status: "abnormal" },
          { name: "Sleep Fragmentation Index", result: "28 awakenings/hour", range: "<5 awakenings/hour", status: "severely elevated" },
        ],
      },
      {
        category: "Functional & Behavioral Assessment",
        date: "November 12, 2025",
        tests: [
          { name: "Activities of Daily Living (ADL)", result: "3/6 independent", range: "6/6 independent", status: "impaired" },
          { name: "Neuropsychiatric Inventory (NPI)", result: "42/144", range: "<10 (minimal symptoms)", status: "moderate symptoms" },
          { name: "Cornell Scale for Depression", result: "11/38", range: "<6 (no depression)", status: "mild depression" },
        ],
      },
    ],
    clinicalNotes: {
      assessment: "Patient exhibits advanced neurodegenerative disease with significant cognitive, functional, and behavioral impairments. Care management focuses on symptom control and quality of life.",
      findings: [
        "Severe cognitive impairment with MMSE 12/30 - consistent with advanced Alzheimer's disease",
        "Neuroimaging confirms extensive neurodegeneration with hippocampal and temporal lobe atrophy",
        "Positive amyloid PET scan and reduced dopamine transporter uptake consistent with dual pathology",
        "Severe sleep disturbances with REM sleep behavior disorder - characteristic of Lewy Body Dementia",
        "Patient requires assistance with most ADLs - recommend increased caregiver support",
        "Behavioral symptoms managed with low-dose quetiapine - monitor for adverse effects",
        "Parkinsonian features present - responding to carbidopa-levodopa therapy",
      ],
    },
  },
  holly: {
    id: "holly",
    displayName: "Holly",
    initials: "HG",
    fullName: "Holly Gibney",
    birthdate: "May 16, 1980",
    age: 45,
    sex: "Male",
    gender: "Female",
    bloodType: "B+",
    address: "Finders Keepers Office, Ohio, USA",
    birthplace: "Ohio, USA",
    conditions: ["Stage 3 Chronic Lymphocytic Leukemia (CLL)"],
    vitalStats: [
      {
        label: "Heart Rate",
        value: "78",
        unit: "bpm",
        icon: "Heart",
        status: "normal",
        trend: "stable",
        change: "No change",
        color: "text-red-600",
        bgColor: "bg-red-50",
      },
      {
        label: "Blood Pressure",
        value: "118/76",
        unit: "mmHg",
        icon: "Activity",
        status: "normal",
        trend: "stable",
        change: "No change",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
      },
      {
        label: "Blood Sugar",
        value: "92",
        unit: "mg/dL",
        icon: "Droplet",
        status: "normal",
        trend: "stable",
        change: "No change",
        color: "text-purple-600",
        bgColor: "bg-purple-50",
      },
      {
        label: "Blood Oxygen",
        value: "97",
        unit: "%",
        icon: "Droplet",
        status: "normal",
        trend: "stable",
        change: "No change",
        color: "text-cyan-600",
        bgColor: "bg-cyan-50",
      },
      {
        label: "Temperature",
        value: "37.2",
        unit: "°C",
        icon: "Thermometer",
        status: "Normal",
        trend: "stable",
        change: "+0.2",
        color: "text-green-600",
        bgColor: "bg-green-50",
      },
    ],
    prescriptions: [
      {
        medication: "Ibrutinib (Imbruvica)",
        purpose: "Treatment of Chronic Lymphocytic Leukemia - BTK Inhibitor",
        dosage: "420 mg (three 140mg capsules), once daily with water",
      },
      {
        medication: "Acyclovir",
        purpose: "Prophylaxis against viral infections during CLL treatment",
        dosage: "400 mg tablet, twice daily",
      },
      {
        medication: "Allopurinol",
        purpose: "Prevention of tumor lysis syndrome",
        dosage: "300 mg tablet, once daily",
      },
      {
        medication: "Ondansetron (Zofran)",
        purpose: "Management of nausea from CLL treatment",
        dosage: "8 mg tablet, as needed for nausea (maximum 3 times daily)",
      },
      {
        medication: "Epoetin alfa (Procrit)",
        purpose: "Treatment of anemia secondary to CLL",
        dosage: "10,000 units subcutaneous injection, three times weekly",
      },
      {
        medication: "Fluconazole",
        purpose: "Antifungal prophylaxis during immunosuppression",
        dosage: "200 mg tablet, once daily",
      },
      {
        medication: "Estradiol",
        purpose: "Hormone replacement therapy",
        dosage: "2 mg tablet, once daily",
      },
      {
        medication: "Spironolactone",
        purpose: "Anti-androgen therapy",
        dosage: "100 mg tablet, twice daily",
      },
    ],
    testResults: [
      {
        category: "Complete Blood Count (CBC) - CLL Monitoring",
        date: "November 20, 2025",
        tests: [
          { name: "White Blood Cell Count", result: "42,000/μL", range: "4,500-11,000/μL", status: "critically elevated" },
          { name: "Absolute Lymphocyte Count (ALC)", result: "35,000/μL", range: "1,000-4,800/μL", status: "critically elevated" },
          { name: "Hemoglobin", result: "10.2 g/dL", range: "13.5-17.5 g/dL", status: "low (anemia)" },
          { name: "Platelet Count", result: "95,000/μL", range: "150,000-400,000/μL", status: "low (thrombocytopenia)" },
          { name: "Neutrophils (ANC)", result: "2,800/μL", range: "1,500-8,000/μL", status: "low-normal" },
        ],
      },
      {
        category: "Flow Cytometry - CLL Immunophenotyping",
        date: "November 18, 2025",
        tests: [
          { name: "CD5+ CD19+ B-cells", result: "82% of lymphocytes", range: "Negative", status: "positive - CLL marker" },
          { name: "CD23 Expression", result: "Positive", range: "Negative", status: "positive - CLL marker" },
          { name: "ZAP-70 Expression", result: "28%", range: "<20% (favorable)", status: "elevated - moderate risk" },
          { name: "Kappa/Lambda Ratio", result: "Monoclonal restriction", range: "Normal polyclonal", status: "abnormal" },
        ],
      },
      {
        category: "Genetic & Molecular Studies",
        date: "October 15, 2025",
        tests: [
          { name: "IGHV Mutation Status", result: "Unmutated", range: "Mutated (favorable)", status: "unfavorable prognostic factor" },
          { name: "del(17p) / TP53 Mutation", result: "Negative", range: "Negative", status: "favorable - no deletion" },
          { name: "del(11q)", result: "Negative", range: "Negative", status: "favorable" },
          { name: "Trisomy 12", result: "Positive", range: "Negative", status: "present - intermediate risk" },
        ],
      },
      {
        category: "Chemistry & Organ Function",
        date: "November 22, 2025",
        tests: [
          { name: "Lactate Dehydrogenase (LDH)", result: "285 U/L", range: "140-280 U/L", status: "slightly elevated" },
          { name: "Beta-2 Microglobulin", result: "4.2 mg/L", range: "<3.5 mg/L", status: "elevated - Stage 3 marker" },
          { name: "Creatinine", result: "0.9 mg/dL", range: "0.6-1.2 mg/dL", status: "normal" },
          { name: "Uric Acid", result: "6.8 mg/dL", range: "2.5-7.0 mg/dL", status: "normal" },
        ],
      },
      {
        category: "Lymph Node & Imaging Assessment",
        date: "November 5, 2025",
        tests: [
          { name: "CT Scan - Cervical Lymph Nodes", result: "Multiple enlarged nodes, largest 3.2 cm", range: "<1 cm", status: "enlarged - Stage 3" },
          { name: "CT Scan - Abdominal Lymph Nodes", result: "Bulky disease, largest 4.5 cm", range: "<1 cm", status: "significantly enlarged" },
          { name: "Spleen Size", result: "14.5 cm", range: "<12 cm", status: "enlarged (splenomegaly)" },
          { name: "Liver Assessment", result: "Mildly enlarged, no focal lesions", range: "Normal size", status: "mild hepatomegaly" },
        ],
      },
      {
        category: "Bone Marrow Biopsy",
        date: "September 28, 2025",
        tests: [
          { name: "CLL Infiltration", result: "65% involvement", range: "<5%", status: "extensive involvement" },
          { name: "Cellularity", result: "Hypercellular (80%)", range: "40-60%", status: "increased" },
          { name: "Reticulin Fibrosis", result: "Grade 1", range: "Grade 0", status: "mild fibrosis" },
        ],
      },
    ],
    clinicalNotes: {
      assessment: "Patient with Stage 3 Chronic Lymphocytic Leukemia (Rai Stage III) showing anemia with extensive lymphadenopathy and organomegaly. Currently on targeted therapy with Ibrutinib with good tolerance.",
      findings: [
        "Stage 3 CLL with anemia (Hgb 10.2 g/dL) and thrombocytopenia (95K platelets) - Rai staging criteria met",
        "Elevated lymphocyte count (42K WBC with 35K lymphocytes) - ongoing disease activity",
        "Immunophenotyping confirms CLL: CD5+/CD19+/CD23+ B-cell population",
        "Molecular profile shows Trisomy 12 and unmutated IGHV - intermediate to high risk features",
        "No del(17p) or TP53 mutation - favorable for Ibrutinib response",
        "Beta-2 microglobulin elevated at 4.2 mg/L - consistent with Stage 3 disease burden",
        "Bulky lymphadenopathy on imaging - largest node 4.5 cm in abdomen, requires monitoring",
        "Patient responding to Ibrutinib therapy - continue current regimen with close CBC monitoring",
        "Supportive care includes infection prophylaxis and anemia management with Epoetin",
        "Hormone therapy well-tolerated with no interactions with CLL treatment noted",
      ],
    },
  },
};

interface PatientContextType {
  currentPatient: PatientData;
  switchPatient: (patientId: string) => void;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export function PatientProvider({ children }: { children: ReactNode }) {
  const [currentPatientId, setCurrentPatientId] = useState<string>("georgie");

  const currentPatient = PATIENTS[currentPatientId];

  const switchPatient = (patientId: string) => {
    if (PATIENTS[patientId]) {
      setCurrentPatientId(patientId);
    }
  };

  return (
    <PatientContext.Provider value={{ currentPatient, switchPatient }}>
      {children}
    </PatientContext.Provider>
  );
}

export function usePatient() {
  const context = useContext(PatientContext);
  if (!context) {
    throw new Error("usePatient must be used within a PatientProvider");
  }
  return context;
}