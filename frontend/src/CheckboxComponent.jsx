import React, { useState } from 'react';

const CheckboxComponent = () => {
  const [checkedValues, setCheckedValues] = useState([]);

  const handleChange = (e) => {
    const value = e.target.value;
    console.log(value)
    setCheckedValues((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  };
  const submit=()=>{
  console.log(checkedValues)
  }

  return (
    <div className='flex justify-center'>
      <label className='text-white'>
        <input className='text-white'
          type="checkbox"
          value="option1"
          checked={checkedValues.includes('option1')}
          onChange={handleChange}
        />
        Option 1
      </label>
      <label>
        <input
          type="checkbox"
          value="option2"
          checked={checkedValues.includes('option2')}
          onChange={handleChange}
        />
        Option 2
      </label>
      <label>
        <input
          type="checkbox"
          value="option3"
          checked={checkedValues.includes('option3')}
          onChange={handleChange}
        />
        Option 3
      </label>
      <button onClick={submit}>dd</button>
    </div>
  );
};

export default CheckboxComponent;
