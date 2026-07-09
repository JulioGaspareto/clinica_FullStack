import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

//react router
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

//toastify
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import DashboardLayout from './layouts/DashboardLayout';
import MedicalRecordList from './components/MedicalRecordList';
import RegisterFormPatient from './components/RegisterFormPatient';
import ConsultationForm from './components/ConsultationForm';
<<<<<<< HEAD
import MedicationStock from './pages/MedicationStock';
=======
import ExamsForm from './components/ExamsForm';
import PatientDetails from './components/PatientDetails';
>>>>>>> 1ccecb28413874b694481af40d37193c276be35c


const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />
  },
  {

    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/prontuarios", element: <MedicalRecordList /> },
      { path: "/pacientes", element: <RegisterFormPatient /> },
      { path: "/consultas", element: <ConsultationForm /> },
<<<<<<< HEAD
      { path: "/medicamentos", element: <MedicationStock /> },
=======
      { path: "/exames", element: <ExamsForm /> },
      { path: "/paciente/:id", element: <PatientDetails /> },
>>>>>>> 1ccecb28413874b694481af40d37193c276be35c
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ToastContainer />
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
