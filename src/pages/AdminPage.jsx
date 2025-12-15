import React from 'react';
import QRCodeMaker from '../components/QRCodeMaker';
import { Link } from 'react-router-dom';

const AdminPage = () => {
  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>QR Generator</h1>
        <Link to="/connect" className="preview-link">View Public Page &rarr;</Link>
      </div>
      <QRCodeMaker />
    </div>
  );
};

export default AdminPage;