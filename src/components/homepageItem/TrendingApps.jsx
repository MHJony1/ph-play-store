import AppCard from '../../ui/AppCard';
import { HashLoader } from 'react-spinners';
import { Link } from 'lucide-react';
import { NavLink } from 'react-router';
import UseApps from '../../hooks/UseApps';

const TrendingApps = () => {
  
  const {apps, loading} = UseApps();

  return (
    <div className='max-w-330 mx-auto px-6 py-12'>
      <div className='text-center space-y-3 mb-12'>
        <h2 className='text-3xl md:text-4xl font-bold text-gray-800'>Trending Apps</h2>
        <p className='text-gray-500 text-md'>
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      {/* maping all apps data */}
      { loading ? (
        <div className="flex justify-center items-center min-h-100 w-full">
          <HashLoader color="#36d7b7" size={50} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {apps?.slice(0, 8).map((app, index) => (
            <AppCard key={index} app={app} />
          ))}
        </div>  
      )}
    
       <div className="flex justify-center items-center mt-12 w-full px-4"> 
      <NavLink to="/apps">
    <button className="bg-gradient-to-r from-purple-700 to-violet-500 text-white px-8 py-3 rounded-full font-semibold transition-transform hover:scale-105 shadow-lg flex items-center gap-2">
    
      {/* Text */}
      <span className="text-white">Show All</span>
    </button>
    </NavLink>
 
</div>
    </div>
  );
};

export default TrendingApps;