import React, { useContext, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SiteContext } from '../context/SiteContext';
import InventoryTable from '../components/InventoryTable';

const SiteDetail = () => {
  const { id } = useParams();
  const { sites, updateSite } = useContext(SiteContext);
  const navigate = useNavigate();
  const [site, setSite] = useState(null);

  useEffect(() => {
    const selected = sites.find(s => s.id === id);
    setSite(selected);
  }, [id, sites]);

  const handleDescriptionChange = (e) => {
    const updated = { ...site, description: e.target.value };
    setSite(updated);
    updateSite(updated);
  };

  if (!site) return <div>Loading...</div>;

  return (
    <div className="container mt-4">
      <h2>{site.name}</h2>
      <textarea className="form-control my-3" value={site.description} onChange={handleDescriptionChange} placeholder="Site Description" />
      <h4>Inventory</h4>
      <InventoryTable site={site} setSite={setSite} />
      <button onClick={() => navigate(`/site/${id}/calendar`)} className="btn btn-outline-primary mt-4">Open Calendar</button>
    </div>
  );
};

export default SiteDetail;
