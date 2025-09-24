import React, { useContext, useState } from 'react';
import { SiteContext } from '../context/SiteContext';
import SiteCard from '../components/SiteCard';
import { v4 as uuidv4 } from 'uuid';

const Home = () => {
  const { sites, addSite } = useContext(SiteContext);
  const [name, setName] = useState('');

  const handleAdd = () => {
    if (!name.trim()) return;
    const newSite = {
      id: uuidv4(),
      name,
      description: '',
      inventory: [],
      logs: {}
    };
    addSite(newSite);
    setName('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Work Sites</h2>
      <div className="mb-4 d-flex gap-2">
        <input
          type="text"
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Enter new site name"
        />
        <button className="btn btn-success" onClick={handleAdd}>Add Site</button>
      </div>
      <div>
        {sites.length === 0 ? <p>No sites added yet.</p> : sites.map(site => (
          <SiteCard key={site.id} site={site} />
        ))}
      </div>
    </div>
  );
};

export default Home;