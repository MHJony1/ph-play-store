import { div } from 'framer-motion/client';
import { HashLoader } from 'react-spinners';
import AppCard from '../../ui/AppCard';
import UseApps from '../../hooks/UseApps';

const Apps = () => {

  const {apps, loading} = UseApps();

  return (
    <div className='max-w-330 mx-auto px-6 py-12'>

      <div className='text-center space-y-3 mb-12'>
        <h2 className='text-3xl md:text-4xl font-bold text-gray-800'>Our All Applications</h2>
        <p className='text-gray-500 text-md'>
         Explore All Apps on the Market developed by us. We code for Millions.
        </p>
      </div>

      <div className='flex items-center justify-between mb-4'>
        <h2 className='font-bold text-gray-700 text-[20px]'>({apps?.length || 0}) Apps Found</h2>
      
      </div>

       <div>
        { loading ? (
        <div className="flex justify-center items-center min-h-100 w-full">
          <HashLoader color="#36d7b7" size={50} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {apps?.map((app, index) => (
            <AppCard key={index} app={app} />
          ))}
        </div>  
      )}
       </div>
    </div>
  );
};

export default Apps;