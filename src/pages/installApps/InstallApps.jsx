
import React, { useContext } from "react";
import { InstallAppsContext } from "../../context/InstallAppsContext";
import { toast } from "react-toastify";

const InstallApps = () => {

  const [installedApps, setInstalledApps] = useContext(InstallAppsContext);

  const handleUninstall = (app) => {
    const restApps = installedApps.filter((iApp) => iApp.id !== app.id);
    setInstalledApps(restApps);
    toast.warning(app.title + " is uninstalled!");
  };

  if (installedApps.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-400">
        <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        </div>
        <p className="text-lg font-medium text-gray-700">No installed apps</p>
        <p className="text-sm mt-1">Apps you install will appear here.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-medium text-gray-900">Installed apps</h1>
          <p className="text-xs text-gray-400 mt-0.5">{installedApps.length} app{installedApps.length > 1 ? 's' : ''} installed</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {installedApps.map((app) => (
          <div
            key={app.id}
            className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl"
          >
            {/* App Icon */}
            <img
              src={app.image}
              alt={app.title}
              className="w-14 h-14 rounded-xl object-cover border border-gray-100 shrink-0"
            />

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-medium text-gray-900 truncate">{app.title}</p>
              <p className="text-xs text-gray-400 mt-0.5">{app.companyName}</p>
              <div className="flex items-center gap-3 mt-1.5">
                <span className="text-[11px] text-amber-500">{app.ratingAvg} ★</span>
                <span className="text-[11px] text-gray-300">•</span>
                <span className="text-[11px] text-gray-400">{app.size} MB</span>
              </div>
            </div>

            {/* Uninstall Button */}
            <button
              onClick={() => handleUninstall(app)}
              className="shrink-0 text-xs font-medium px-4 py-2 rounded-lg border border-red-100 bg-red-50 text-red-700 hover:bg-red-100 active:scale-95 transition-all"
            >
              Uninstall
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};

export default InstallApps;
