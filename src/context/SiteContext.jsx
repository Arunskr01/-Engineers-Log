import React, { createContext, useState, useEffect } from 'react';

export const SiteContext = createContext();

export const SiteProvider = ({ children }) => {
  const [sites, setSites] = useState([]);

  useEffect(() => {
    const storedSites = JSON.parse(localStorage.getItem('sites')) || [];
    setSites(storedSites);
  }, []);

  useEffect(() => {
    localStorage.setItem('sites', JSON.stringify(sites));
  }, [sites]);

  const addSite = (site) => {
    setSites([...sites, site]);
  };

  const updateSite = (updatedSite) => {
    setSites(sites.map(site => site.id === updatedSite.id ? updatedSite : site));
  };

  const deleteSite = (id) => {
    setSites(sites.filter(site => site.id !== id));
  };

  return (
    <SiteContext.Provider value={{ sites, addSite, updateSite, deleteSite }}>
      {children}
    </SiteContext.Provider>
  );
};