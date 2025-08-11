import React, { useState } from 'react';

const Barcode = () => {
  const [barcodeText, setBarcodeText] = useState('');
  const [barcodeSrc, setBarcodeSrc] = useState('');

  const generateBarcode = () => {
    if (barcodeText) {
      // Fetch the barcode image from the backend
      setBarcodeSrc(`http://localhost:5019/barcode?text=${encodeURIComponent(barcodeText)}`);
    }
  };

  return (
    <div className='container'>
      <div className='flex justify-center'>
      <input
        type="text"
        value={barcodeText}
        onChange={(e) => setBarcodeText(e.target.value)}
        placeholder="Enter text for barcode"
      />
      <button onClick={generateBarcode}>Generate Barcode</button>

      {barcodeSrc && <img src={barcodeSrc} alt="Barcode" />}
    </div>
    </div>
  );
};

export default Barcode;
