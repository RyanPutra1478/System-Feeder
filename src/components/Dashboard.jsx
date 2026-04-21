import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Clock, Fish } from 'lucide-react';

const Dashboard = ({ onFeed }) => {
  const [isFeeding, setIsFeeding] = useState(false);
  const [lastFeedMinutes, setLastFeedMinutes] = useState(12);
  const [hopperLevel, setHopperLevel] = useState(72); // percentage

  const handleFeed = () => {
    if (isFeeding) return;
    setIsFeeding(true);
    onFeed();
    setLastFeedMinutes(0);
    setHopperLevel((prev) => Math.max(0, prev - 5));
    setTimeout(() => setIsFeeding(false), 3000);
  };

  const getHopperColor = () => {
    if (hopperLevel > 60) return 'high';
    if (hopperLevel > 25) return 'medium';
    return 'low';
  };

  return (
    <div className="dashboard">
      {/* Hopper Level Bar */}
      <div className="glass hopper-card">
        <div className="hopper-header">
          <div className="hopper-info">
            <span className="hopper-label">Hopper Level</span>
            <span className={`hopper-percent ${getHopperColor()}`}>{hopperLevel}%</span>
          </div>
          <span className={`hopper-status ${getHopperColor()}`}>
            {hopperLevel > 60 ? 'Sufficient' : hopperLevel > 25 ? 'Moderate' : 'Refill Soon'}
          </span>
        </div>
        <div className="hopper-track">
          <motion.div
            className={`hopper-fill ${getHopperColor()}`}
            initial={{ width: 0 }}
            animate={{ width: `${hopperLevel}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
          <div className="hopper-segments">
            <div className="hopper-seg" />
            <div className="hopper-seg" />
            <div className="hopper-seg" />
            <div className="hopper-seg" />
          </div>
        </div>
      </div>

      {/* Main Feed Button */}
      <div className="feed-area">
        <div className={`feed-btn-wrapper ${isFeeding ? 'feeding' : ''}`}>
          <div className="feed-btn-glow" />
          <div className="feed-btn-ring" />
          
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={handleFeed}
            disabled={isFeeding}
            className={`feed-btn ${isFeeding ? 'feeding' : ''}`}
          >
            <div className="icon-wrap">
              <Droplets 
                size={32} 
                color="white" 
                className={isFeeding ? 'bounce-anim' : ''}
              />
            </div>
            <span className="feed-label">
              {isFeeding ? 'Feeding...' : 'Feed Now'}
            </span>
          </motion.button>
        </div>
        
        <p className="feed-subtitle">
          {isFeeding
            ? 'Dispensing food now...'
            : `Last feed was ${lastFeedMinutes} minutes ago`
          }
        </p>
      </div>

      {/* Stats Row */}
      <div className="glass stats-card">
        <h3>Today's Summary</h3>
        <div className="stats-row">
          <div className="stat-item">
            <div className="stat-icon cyan">
              <Clock size={20} />
            </div>
            <div>
              <div className="stat-meta">Scheduled</div>
              <div className="stat-value">4×</div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon orange">
              <Fish size={20} />
            </div>
            <div>
              <div className="stat-meta">Dispensed</div>
              <div className="stat-value">120g</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
