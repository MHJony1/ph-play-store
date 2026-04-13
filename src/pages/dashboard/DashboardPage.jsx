
import React, { useContext } from 'react';
import { Pie, PieChart, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { InstallAppsContext } from '../../context/InstallAppsContext';
import UseApps from '../../hooks/UseApps';

const DashboardPage = () => {
  const { apps = [] } = UseApps();
  
  // Context theke data array format-e nawa hochche
  const contextData = useContext(InstallAppsContext);
  const installedApps = contextData ? contextData[0] : []; 

  const installedCount = installedApps.length;
  const totalAppsCount = apps.length || 0;
  const uninstalledCount = Math.max(0, totalAppsCount - installedCount);

  const data = [
    { name: 'Installed', value: installedCount, color: '#AE2448' },
    { name: 'Uninstalled', value: uninstalledCount, color: '#FF85BB' },
  ];

  return (
    // Responsive padding ebong max-width set kora hoyeche
    <div className='bg-white shadow-xl p-6 md:p-12 border border-gray-100 mt-6 md:mt-10 max-w-5xl mx-auto rounded-[1.5rem] md:rounded-[2rem] mb-10'>
      <header className="mb-8 md:mb-10 text-center">
        <h2 className='text-2xl md:text-3xl font-bold text-gray-800 tracking-tight'>App Usage Insights</h2>
        <div className="h-1 w-16 md:w-20 bg-[#AE2448] mx-auto mt-3 rounded-full"></div>
      </header>

      {/* flex-col mobile-er jonno, lg:flex-row desktop-er jonno */}
      <div className='flex flex-col lg:flex-row justify-around items-center gap-8 md:gap-12'>
        
        {/* Pie Chart Container - Responsive size */}
        <div className='w-full flex justify-center' style={{ height: '280px', md: '300px', maxWidth: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius="75%"
                outerRadius="100%"
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Stats Card Section */}
        <div className='flex flex-col gap-4 w-full max-w-sm'>
          <div className="flex items-center justify-between p-4 md:p-5 bg-gray-50 rounded-2xl border border-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#AE2448]"></div>
              <span className="font-semibold text-sm md:text-base text-gray-700">Installed Apps</span>
            </div>
            <span className="text-xl md:text-2xl font-bold text-[#AE2448]">{installedCount}</span>
          </div>

          <div className="flex items-center justify-between p-4 md:p-5 bg-gray-50 rounded-2xl border border-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#FF85BB]"></div>
              <span className="font-semibold text-sm md:text-base text-gray-700">Uninstalled Apps</span>
            </div>
            <span className="text-xl md:text-2xl font-bold text-[#FF85BB]">{uninstalledCount}</span>
          </div>

          <div className="mt-2 text-center">
            <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">
              Total Inventory: {totalAppsCount}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;