import React from 'react';
//import './LivePreview.css';

const LivePreview = ({ name, email, message }) => {
  return (
    <div className="live-preview">
      <h3>Live Preview</h3>
      <p><strong>Name:</strong> {name || 'Your Name'}</p>
      <p><strong>Email:</strong> {email || 'your.email@example.com'}</p>
      <p><strong>Message:</strong> {message || 'Your message will appear here...'}</p>
    </div>
  );
};

export default LivePreview;
