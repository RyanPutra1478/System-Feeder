import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';

const History = ({ logs }) => {
  return (
    <div className="history">
      <h2>Activity History</h2>

      <div className="history-list">
        {logs.map((log, index) => (
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.04, ease: 'easeOut' }}
            key={log.id}
            className="glass history-card"
          >
            <div className="history-left">
              <div className={`history-icon ${log.status === 'Success' ? 'success' : 'fail'}`}>
                {log.status === 'Success' 
                  ? <CheckCircle2 size={18} /> 
                  : <AlertCircle size={18} />
                }
              </div>
              
              <div>
                <div className="history-title">Feeding {log.type}</div>
                <div className="history-time">
                  <Clock size={10} />
                  <span>{log.time}</span>
                </div>
              </div>
            </div>

            <div className={`history-badge ${log.type === 'Manual' ? 'manual' : 'scheduled'}`}>
              {log.type}
            </div>
          </motion.div>
        ))}
      </div>

      {logs.length === 0 && (
        <div className="empty-state">
          <p>No feeding history yet.</p>
        </div>
      )}
    </div>
  );
};

export default History;
