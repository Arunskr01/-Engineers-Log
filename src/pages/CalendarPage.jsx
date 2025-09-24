import React, { useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SiteContext } from '../context/SiteContext';
import { v4 as uuidv4 } from 'uuid';

const CalendarPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { sites, updateSite } = useContext(SiteContext);
  const site = sites.find((s) => s.id === id);

  const [selectedDate, setSelectedDate] = useState('');
  const [workerName, setWorkerName] = useState('');
  const [type, setType] = useState('full');
  const [overtime, setOvertime] = useState('');

  if (!site) return <div className="container mt-5">Site not found.</div>;

  const handleAddWorker = () => {
    if (!selectedDate || !workerName) return;
    const newWorker = {
      id: uuidv4(),
      name: workerName,
      type,
      overtime
    };
    const updatedLogs = {
      ...site.logs,
      [selectedDate]: [...(site.logs[selectedDate] || []), newWorker]
    };
    updateSite({ ...site, logs: updatedLogs });
    setWorkerName('');
    setType('full');
    setOvertime('');
  };

  const handleDeleteWorker = (date, workerId) => {
    const updatedWorkers = site.logs[date].filter(w => w.id !== workerId);
    const updatedLogs = { ...site.logs, [date]: updatedWorkers };
    updateSite({ ...site, logs: updatedLogs });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddWorker();
    }
  };

  return (
    <div className="container mt-4 bg-white text-dark p-4 rounded shadow">
      <h3>Worker Calendar - {site.name}</h3>
      <div className="mb-3">
        <label className="form-label">Select Date</label>
        <input
          type="date"
          className="form-control"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>
      {selectedDate && (
        <div className="mb-4">
          <h5>Add Worker for {selectedDate}</h5>
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Worker Name"
            value={workerName}
            onChange={(e) => setWorkerName(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <select
            className="form-select mb-2"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="full">Full Day</option>
            <option value="half">Half Day</option>
          </select>
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Overtime (e.g., 2hrs)"
            value={overtime}
            onChange={(e) => setOvertime(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn btn-primary" onClick={handleAddWorker}>Add Worker</button>
        </div>
      )}

      <hr />

      <h4 className="mt-4">Worker Logs</h4>
      {Object.entries(site.logs).map(([date, workers]) => (
        <div key={date} className="mb-3">
          <h5>{date}</h5>
          <ul className="list-group">
            {workers.map(worker => (
              <li key={worker.id} className="list-group-item d-flex justify-content-between align-items-center">
                <span>{worker.name} - {worker.type} - OT: {worker.overtime || 'N/A'}</span>
                <button className="btn btn-sm btn-danger" onClick={() => handleDeleteWorker(date, worker.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default CalendarPage;