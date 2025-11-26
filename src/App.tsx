import { RouterProvider } from 'react-router';
import { router } from './utils/routes';
import { PatientProvider } from './utils/patientContext';
import { LanguageProvider } from './utils/languageContext';

export default function App() {
  return (
    <LanguageProvider>
      <PatientProvider>
        <RouterProvider router={router} />
      </PatientProvider>
    </LanguageProvider>
  );
}