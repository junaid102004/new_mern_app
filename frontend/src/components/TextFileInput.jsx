import React, { useState } from 'react';

const TestFileInput = () => {
    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setSelectedFile(file);
        console.log(file);
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Test File Input</h1>
            <input
                type="file"
                onChange={handleFileChange}
                style={{ display: 'block', margin: '20px 0' }}
            />
            {selectedFile && (
                <div>
                    <h2>Selected File:</h2>
                    <p>{selectedFile.name}</p>
                    <img src={URL.createObjectURL(selectedFile)} alt="Selected" style={{ maxWidth: '200px' }} />
                </div>
            )}
        </div>
    );
};

export default TestFileInput;
