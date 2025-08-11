import React from 'react';
import Pagination from '@mui/material/Pagination';

const MyPagination = ({ count, page, onChange }) => {
  return (
    <Pagination
      count={count} // Number of pages (total count)
      page={page} // Current page
      onChange={onChange} // Page change handler
      variant="outlined"
      sx={{
        '& .MuiPaginationItem-root': {
          color: 'white', // Text color
          borderColor: 'blue', // Border color for outlined variant
        },
        '& .MuiPaginationItem-root.Mui-selected': {
          backgroundColor: 'blue', // Background for selected item
          color: 'white', // Text color for selected item
        },
        '& .MuiPaginationItem-root:hover': {
          backgroundColor: 'rgba(0, 0, 255, 0.1)', // Hover background color
        },
      }}
    />
  );
};

export default MyPagination;
