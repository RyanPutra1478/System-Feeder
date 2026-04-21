import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Bell, BellOff, Trash2, X } from 'lucide-react';

const Schedules = ({ schedules, setSchedules }) => {
  const [showModal, setShowModal] = useState(false);
  const [newTime, setNewTime] = useState('12:00');
  const [newLabel, setNewLabel] = useState('');

  const toggleSchedule = (id) => {
    setSchedules(schedules.map(s => 
      s.id === id ? { ...s, active: !s.active } : s
    ));
  };

  const deleteSchedule = (id) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };

  const addSchedule = () => {
    if (!newTime) return;
    const newSchedule = {
      id: Date.now(),
      time: newTime,
      active: true,
      label: newLabel || `Feed at ${newTime}`,
      days: 'Every Day'
    };
    setSchedules([...schedules, newSchedule]);
    setShowModal(false);
    setNewLabel('');
    setNewTime('12:00');
  };

  return (
    <div className="schedules">
      <div className="schedules-header">
        <h2>Feeding Schedules</h2>
        <button className="add-btn" onClick={() => setShowModal(true)} aria-label="Add Schedule">
          <Plus size={20} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <AnimatePresence>
          {schedules.map((schedule) => (
            <motion.div
              layout
              key={schedule.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -80 }}
              className="glass schedule-card"
            >
              <div className="schedule-left">
                <button 
                  onClick={() => toggleSchedule(schedule.id)}
                  className={`schedule-toggle ${schedule.active ? 'active' : 'inactive'}`}
                >
                  {schedule.active ? <Bell size={20} /> : <BellOff size={20} />}
                </button>
                <div>
                  <div className="schedule-time">{schedule.time}</div>
                  <div className="schedule-label">
                    {schedule.label}
                    {schedule.days && <span> · {schedule.days}</span>}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => deleteSchedule(schedule.id)}
                className="schedule-delete"
                aria-label="Delete"
              >
                <Trash2 size={18} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {schedules.length === 0 && (
        <div className="empty-state">
          <p>No schedules created yet.<br />Tap <strong>+</strong> to add one.</p>
        </div>
      )}

      {/* Add Schedule Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="glass modal-content"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3>Add New Schedule</h3>
              <div className="modal-input-group">
                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="modal-input"
                />
                <input
                  type="text"
                  placeholder="Label (e.g. Morning Feed)"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  className="modal-input"
                />
              </div>
              <div className="modal-actions">
                <button className="modal-btn secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button className="modal-btn primary" onClick={addSchedule}>
                  Add Schedule
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Schedules;
