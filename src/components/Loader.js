import React from 'react';
import './Loader.css';

const Loader = () => {
  return (
    <div className="loader">
      <div className="loader__inner">
        <div className="loader__ring">
          <div className="loader__ring-inner"></div>
        </div>
        <div className="loader__text">
          <span className="loader__name">LAK</span>
          <span className="loader__dots">
            <span>.</span><span>.</span><span>.</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Loader;
