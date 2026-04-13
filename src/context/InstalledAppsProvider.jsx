
import { useState } from "react";
import { InstallAppsContext } from "./InstallAppsContext";

const InstalledAppsProvider = ({ children }) => {
  const [installedApps, setInstalledApps] = useState([]);

  return (
    <InstallAppsContext.Provider value={[installedApps, setInstalledApps]}>
      {children}
    </InstallAppsContext.Provider>
  );
};

export default InstalledAppsProvider;