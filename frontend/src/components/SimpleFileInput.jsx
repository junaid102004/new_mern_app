import React from 'react';

const SimpleFileInput = () => {
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    console.log('Selected file:', file);
  };

  return (
    <div style={{ margin: '50px' }}>
      <label htmlFor="file-upload" style={{ display: 'block', marginBottom: '10px' }}>
        Upload image here:
      </label>
      <input
        id="file-upload"
        type="file"
        onChange={handleFileChange}
        style={{ display: 'block', border: '1px solid #ccc', padding: '10px' }}
      />
    </div>
  );
};

export default SimpleFileInput;
