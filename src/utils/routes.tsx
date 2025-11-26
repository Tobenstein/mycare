import { createBrowserRouter } from "react-router";
import { Layout } from "../components/Layout";
import { Dashboard } from "../components/Dashboard";
import { VitalStats } from "../components/VitalStats";
import { Appointments } from "../components/Appointments";
import { ShareData } from "../components/ShareData";
import { MyInformation } from "../components/MyInformation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "vitals", Component: VitalStats },
      { path: "appointments", Component: Appointments },
      { path: "share", Component: ShareData },
      { path: "my-info", Component: MyInformation },
    ],
  },
]);