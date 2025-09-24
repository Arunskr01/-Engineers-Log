import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { SiteContext } from '../context/SiteContext';

const SiteCard = ({ site }) => {
  const navigate = useNavigate();
  const { deleteSite } = useContext(SiteContext);

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete '${site.name}'?`)) {
      deleteSite(site.id);
    }
  };

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">
        <h5 className="card-title">{site.name}</h5>
        <p className="card-text">{site.description?.slice(0, 80) || 'No description provided.'}</p>
        <div className="d-flex justify-content-between">
          <button className="btn btn-primary" onClick={() => navigate(`/site/${site.id}`)}>View Details</button>
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default SiteCard;