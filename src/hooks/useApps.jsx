import React, { useEffect, useState } from 'react';

const UseApps = () => {

    const [apps, setApps] = useState([]);
      const [loading, setLoading] = useState(true);
    
      useEffect(() => {
        const fetchData = async () => {
          try {
            const res = await fetch("/data.json");
            const data = await res.json();
            setTimeout(() => {
              setApps(data);
              setLoading(false);
            }, 1500); // Simulate loading time
          } catch (error) {
            console.error("Data fetch korte somossa hocche:", error);
            setLoading(false);
          }
        };
        fetchData();
      }, []);

  return { apps, loading };
 
};

export default UseApps;