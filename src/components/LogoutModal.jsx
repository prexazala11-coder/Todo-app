import React, { useState } from "react";

function LogoutModal({ onCancel, onLogout }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Are you sure want to logout?</h3>
        <div className="modal-actions">
          <button className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default LogoutModal;
