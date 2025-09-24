import React, { useState, useEffect } from 'react';

const WorkerCalendar = ({ site, setSite, date }) => {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const logs = site.workers[date] || [];
    setEntries(logs);
  }, [date, site]);

  const handleAdd = () => {
    setEntries([...entries, { name: '', shift: 'full', overtime: 0 }]);
  };

  const updateEntry = (index, key, value) => {
    const updated = [...entries];
    updated[index][key] = key === 'overtime' ? parseFloat(value) : value;
    setEntries(updated);
  };

  const saveEntries = () => {
    const updatedSite = { ...site };
    updatedSite.workers[date] = entries;
    setSite(updatedSite);
  };

  return (
    <div>
      <h4>Worker Logs for {date}</h4>
      {entries.map((entry, idx) => (
        <div key={idx} className="d-flex gap-2 mb-2">
          <input className="form-control" value={entry.name} placeholder="Name" onChange={e => updateEntry(idx, 'name', e.target.value)} />
          <select className="form-control" value={entry.shift} onChange={e => updateEntry(idx, 'shift', e.target.value)}>
            <option value="half">Half Day</option>
            <option value="full">Full Day</option>
          </select>
          <input type="number" className="form-control" value={entry.overtime} placeholder="OT Hours" onChange={e => updateEntry(idx, 'overtime', e.target.value)} />
        </div>
      ))}
      <button className="btn btn-secondary me-2" onClick={handleAdd}>Add Worker</button>
      <button className="btn btn-success" onClick={saveEntries}>Save</button>
    </div>
  );
};

export default WorkerCalendar;
