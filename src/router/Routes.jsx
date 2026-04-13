import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import Homepage from "../pages/homepage/Homepage";
import Apps from "../pages/apps/Apps";
import InstallApps from "../pages/installApps/InstallApps";
import ErrorPage from "../pages/errorPage/ErrorPage";
import AppDetails from "../pages/appDetails/AppDetails";
import DashboardPage from "../pages/dashboard/DashboardPage";

export const router = createBrowserRouter(
  [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Homepage />,
        loader: () => fetch('/data.json'),
      },
      {
        path: '/apps',
        element: <Apps />
      },
      {
        path: '/apps/:id',
        element: <AppDetails />
      },
      {
        path: '/install-apps',
        element: <InstallApps />
      },
      {
        path: '/dashboard',
        element: <DashboardPage />
      }
    ],
    errorElement: <ErrorPage />
  },


  ]
)