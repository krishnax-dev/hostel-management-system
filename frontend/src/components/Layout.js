import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children, title, subtitle }) => {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        {(title || subtitle) && (
          <div className="page-header">
            <div>
              {title && <h1>{title}</h1>}
              {subtitle && <p>{subtitle}</p>}
            </div>
          </div>
        )}
        <div className="page-body">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
