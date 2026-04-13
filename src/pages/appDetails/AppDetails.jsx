import React, { useContext, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import UseApps from '../../hooks/UseApps';
import { InstallAppsContext } from '../../context/InstallAppsContext';
import { toast } from 'react-toastify';

const RatingBar = ({ star, pct }) => (
  <div className="flex items-center gap-2 mb-[5px]">
    <span className="text-[11px] text-gray-400 w-8 text-right shrink-0">{star} ★</span>
    <div className="flex-1 h-[6px] bg-gray-100 rounded-full overflow-hidden">
      <div
        className="h-full bg-amber-400 rounded-full transition-all duration-500"
        style={{ width: pct + '%' }}
      />
    </div>
    <span className="text-[11px] text-gray-400 w-7 shrink-0">{Math.round(pct)}%</span>
  </div>
);

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading } = UseApps();
  const [descExpanded, setDescExpanded] = useState(false);
  
  // Array destructuring as per your provider [data, function]
  const contextData = useContext(InstallAppsContext);
  const installedApps = contextData ? contextData[0] : [];
  const setInstalledApps = contextData ? contextData[1] : () => {};

  const app = useMemo(
    () => apps?.find((a) => String(a.id) === id),
    [apps, id]
  );

  const ratingBars = useMemo(() => {
    if (!app?.ratings) return [];
    const total = app.ratings.reduce((sum, r) => sum + r.count, 0);
    return [...app.ratings]
      .sort((a, b) => parseInt(b.name) - parseInt(a.name))
      .map((r) => ({
        star: parseInt(r.name),
        pct: total > 0 ? (r.count / total) * 100 : 0,
      }));
  }, [app]);

  const isAlreadyInstalled = useMemo(
    () => installedApps?.some((a) => String(a.id) === id),
    [installedApps, id]
  );

  const handleInstallApp = () => {
    if (!app) return;
    if (isAlreadyInstalled) {
      toast.info(app.title + ' is already installed!');
      return;
    }
    setInstalledApps([...installedApps, app]);
    toast.success(app.title + ' installed successfully!');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-7 h-7 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!app) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-400">
        <p className="text-lg font-medium">App not found</p>
      </div>
    );
  }

  const DESC_LIMIT = 160;
  const isLong = (app.description?.length || 0) > DESC_LIMIT;
  const shortDesc = isLong ? app.description.slice(0, DESC_LIMIT) : app.description;
  const restDesc = isLong ? app.description.slice(DESC_LIMIT) : '';
  const mailtoHref = 'mailto:' + (app.developerEmail || '');
  const filledStars = Math.round(app.ratingAvg || 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">

      {/* Header - Added flex-col for mobile, flex-row for desktop */}
      <div className="flex flex-col md:flex-row gap-4 items-center md:items-start mb-5 text-center md:text-left">
        <img
          src={app.image}
          alt={app.title}
          className="w-32 h-32 md:w-50 md:h-50 rounded-[18px] object-cover border border-gray-100 shrink-0"
        />
        <div className="flex-1 min-w-0 w-full">
          <h1 className="text-2xl md:text-3xl font-medium text-gray-900 leading-snug mb-[3px]">
            {app.title}
          </h1>
          <p className="text-xs text-blue-700 mb-2">
            Developed by: {app.companyName}
          </p>
          <div className="flex gap-2 justify-center md:justify-start flex-wrap mt-5 mb-8 md:mb-12">
            <span className="text-[11px] font-medium px-2.5 py-0.5 bg-blue-50 text-blue-800 rounded-full ">
              {app.category || 'App'}
            </span>
            <span className="text-[11px] font-medium px-2.5 py-0.5 bg-emerald-50 text-emerald-800 rounded-full">
              Free
            </span>
            <span className="text-[11px] font-medium px-2.5 py-0.5 bg-amber-50 text-amber-800 rounded-full">
              {app.ratingAvg} ★
            </span>
          </div>
          
          {/* Stats - Centered on mobile */}
          <div className="flex justify-around md:justify-start gap-5">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-gray-400">Downloads</p>
              <p className="text-[15px] font-medium text-gray-900">{app.downloads}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-gray-400">Reviews</p>
              <p className="text-[15px] font-medium text-gray-900">{app.reviews}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-gray-400">Size</p>
              <p className="text-[15px] font-medium text-gray-900">{app.size} MB</p>
            </div>
          </div>
        </div>
      </div>

      {/* Install Button */}
      <button
        onClick={handleInstallApp}
        disabled={isAlreadyInstalled}
        className={
          'w-full text-white text-sm font-medium py-3 rounded-xl transition-all ' +
          (isAlreadyInstalled
            ? 'bg-gray-300 cursor-not-allowed'
            : 'bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98]')
        }
      >
        {isAlreadyInstalled
          ? '✓ Already Installed'
          : 'Install Now (' + app.size + ' MB)'}
      </button>
      <p className="text-xs text-gray-400 text-center mt-1 mb-5">
        Requires Android 8.0 or later
      </p>

      <hr className="border-gray-100 my-5" />

      {/* Ratings - Centered on mobile */}
      <h2 className="text-sm font-medium text-gray-900 mb-3 text-center md:text-left">Ratings</h2>
      <div className="flex flex-col md:flex-row gap-5 items-center mb-1">
        <div className="text-center shrink-0">
          <p className="text-[42px] font-medium text-gray-900 leading-none">{app.ratingAvg}</p>
          <p className="text-amber-400 text-sm mt-1">
            {'★'.repeat(filledStars)}{'☆'.repeat(5 - filledStars)}
          </p>
          <p className="text-[11px] text-gray-400 mt-1">{app.reviews} ratings</p>
        </div>
        <div className="flex-1 w-full">
          {ratingBars.map((r) => (
            <RatingBar key={r.star} star={r.star} pct={r.pct} />
          ))}
        </div>
      </div>

      <hr className="border-gray-100 my-5" />

      {/* Description */}
      <h2 className="text-sm font-medium text-gray-900 mb-2">About this app</h2>
      <p className="text-[13px] text-gray-500 leading-relaxed">
        {shortDesc}
        {isLong && (
          <>
            <span className={descExpanded ? '' : 'hidden'}>{restDesc}</span>
            <button
              onClick={() => setDescExpanded((p) => !p)}
              className="text-blue-600 text-[13px] ml-1"
            >
              {descExpanded ? 'less' : 'more'}
            </button>
          </>
        )}
      </p>

      <hr className="border-gray-100 my-5" />

      {/* Developer */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <div>
          <p className="text-[11px] text-gray-400">Developer</p>
          <p className="text-[13px] font-medium text-gray-800">{app.companyName}</p>
        </div>
        {app.developerEmail && (
          <a href={mailtoHref} className="text-xs text-blue-600 hover:underline">
            {app.developerEmail}
          </a>
        )}
      </div>

    </div>
  );
};

export default AppDetails;