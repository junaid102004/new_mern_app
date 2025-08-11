// // import React, { useState } from 'react';

// // const TestForm = () => {
// //   const [name, setName] = useState('');
// //   const [gender, setGender] = useState('');

// //   const handleOnChange = (e) => {
// //     setName(e.target.value);
// //   };

// //   const handleRadioChange = (e) => {
// //     setGender(e.target.value);
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     console.log('Submitted Data:', { name, gender });
// //   };

// //   return (
// //     <div className='flex justify-center'>
// //       <form onSubmit={handleSubmit}>
// //         <label>
// //           Username
// //           <input
// //             name="name"
// //             value={name}
// //             onChange={handleOnChange}
// //             className='bg-white-500'
// //           />
// //         </label>
// //         <br />
// //         <label>
// //           Select Gender
// //           <br />
// //           <label>
// //             Male
// //             <input
// //               type="radio"
// //               name="gender"
// //               value="male"
// //               checked={gender === 'male'}
// //               onChange={handleRadioChange}
// //             />
// //           </label>
// //           <br />
// //           <label>
// //             Female
// //             <input
// //               type="radio"
// //               name="gender"
// //               value="female"
// //               checked={gender === 'female'}
// //               onChange={handleRadioChange}
// //             />
// //           </label>
// //         </label>
// //         <br />
// //         <button type="submit" className='py-2 px-4 bg-green-500'>
// //           Submit
// //         </button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default TestForm;
// // import React, { useState } from 'react';

// // const TestForm = () => {
// //   // Step 1: Define the categories
// //   const categories = ['Electronics', 'Books', 'Clothing', 'Toys', 'Food'];

// //   // Step 2: Define state for selected categories and select all checkbox
// //   const [selectedCategories, setSelectedCategories] = useState([]);
// //   const [selectAll, setSelectAll] = useState(false);

// //   // Step 3: Handle change for individual category checkboxes
// //   const handleCheckboxChange = (e) => {
// //     const { name, checked } = e.target;
// //     setSelectedCategories((prevCategories) =>
// //       checked
// //         ? [...prevCategories, name] // Add category if checked
// //         : prevCategories.filter((category) => category !== name) // Remove category if unchecked
// //     );
// //   };

// //   // Step 4: Handle change for the "Select All" checkbox
// //   const handleSelectAllChange = (e) => {
// //     const { checked } = e.target;
// //     setSelectAll(checked);
// //     setSelectedCategories(checked ? categories : []); // Select all or deselect all
// //   };

// //   // Step 5: Handle form submission
// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     console.log('Submitted Data:', { selectedCategories });
// //   };

// //   return (
// //     <div className="flex justify-center">
// //       <form onSubmit={handleSubmit}>
// //         <label>
// //           Select All
// //           <input
// //             type="checkbox"
// //             name="selectAll"
// //             checked={selectAll}
// //             onChange={handleSelectAllChange}
// //           />
// //         </label>
// //         <br />
// //         {categories.map((category) => (
// //           <label key={category}>
// //             {category}
// //             <input
// //               type="checkbox"
// //               name={category}
// //               checked={selectedCategories.includes(category)}
// //               onChange={handleCheckboxChange}
// //             />
// //           </label>
// //         ))}
// //         <br />
// //         <button type="submit" className="py-2 px-4 bg-green-500">
// //           Submit
// //         </button>
// //       </form>
// //     </div>
// //   );
// // };
// // second test
// import React, { useState } from 'react';

// const TestForm = () => {
//   const [checkedItems, setCheckedItems] = useState({
//     item1: false,
//     // item2: false,
//     // item3: false,
//   }
    
  
//   );

//   const handleCheckboxChange = (e) => {
//     const { name, checked } = e.target;
//     // console.log(name)
//     setCheckedItems(
//      {...checkedItems,
//       [name]: checked,
// }
//  ) };
//   const add_sub=()=>{
//     console.log(checkedItems)
//   }

//   return (
//     <div className='flex justify-center'>
//       <label>
//         Item 1
//         <input
//           type="checkbox"
//           name="item1"
//           checked={checkedItems.item1}
//           onChange={handleCheckboxChange}
//         />
//       </label>
//       <label>
//         Item 2
//         <input
//           type="checkbox"
//           name="item2"
//           checked={checkedItems.item2}
//           onChange={handleCheckboxChange}
//         />
//       </label>
//       <label>
//         Item 3
//         <input
//           type="checkbox"
//           name="item3"
//           checked={checkedItems.item3}
//           onChange={handleCheckboxChange}
//         />
//       </label>
//     <button onClick={add_sub}>submit
//         </button>
//         </div>
//   );
// };



// export default TestForm;





// import React, { useState } from 'react';

// const TestForm = () => {
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//   });

//   const [errors, setErrors] = useState({
//     username: '',
//     email: '',
//     password: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const validateForm = () => {
//     let valid = true;
//     let errors = {};

//     if (!formData.username) {
//       valid = false;
//       errors.username = 'Username is required';
//     }

//     if (!formData.email) {
//       valid = false;
//       errors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       valid = false;
//       errors.email = 'Email is invalid';
//     }

//     if (!formData.password) {
//       valid = false;
//       errors.password = 'Password is required';
//     } else if (formData.password.length < 6) {
//       valid = false;
//       errors.password = 'Password must be at least 6 characters';
//     }

//     setErrors(errors);
//     return valid;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (validateForm()) {
//       console.log('Form submitted successfully');
//       console.log(formData);
//       // Clear form fields
//       setFormData({
//         username: '',
//         email: '',
//         password: '',
//       });
//       setErrors({});
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <div>
//         <label>Username:</label>
//         <input
//           type="text"
//           name="username"
//           value={formData.username}
//           onChange={handleChange}
//         />
//         {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
//       </div>

//       <div>
//         <label>Email:</label>
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//         />
//         {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
//       </div>

//       <div>
//         <label>Password:</label>
//         <input
//           type="password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//         />
//         {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
//       </div>

//       <button type="submit">Submit</button>
//     </form>
//   );
// };
import React, { useState } from 'react';

const TestForm = () => {
  // Single state object to manage all fields
  const [formData, setFormData] = useState(
   {
    username:"",
    email:"",
    password:""
   }
  );

  // Handle input change for all fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
   console.log({[name]: value});
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission, e.g., send data to an API
    console.log('Form submitted:', formData);
  };

return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto p-4 shadow-md">
      <div className="mb-4">
        <label htmlFor="username" className="block text-sm font-medium text-gray-700">
          Username
        </label>
        <input
          type="text"
          id="username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          className="mt-1 p-2 border border-gray-300 rounded w-full"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="mt-1 p-2 border border-gray-300 rounded w-full"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className="mt-1 p-2 border border-gray-300 rounded w-full"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
      >
        Submit
      </button>
    </form>)
}
export default TestForm;
