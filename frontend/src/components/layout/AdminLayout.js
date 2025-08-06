// src/components/layout/AdminLayout.js
import React from 'react';

// This component provides a clean layout for admin pages without the public navbar
const AdminLayout = ({ children }) => {
  return (
    <div className="admin-layout">
      {children}
    </div>
  );
};

export default AdminLayout;