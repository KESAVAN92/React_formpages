import React, { createContext, useState } from 'react';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [tableData, setTableData] = useState([
    { name: 'Barani', age: 30, occupation: 'Engineer' },
    { name: 'palani', age: 25, occupation: 'Designer' },
    { name: 'Kesavan', age: 35, occupation: 'Manager' }
  ]);

  const addData = (newData) => {
    setTableData([...tableData, newData]);
  };

  return (
    <DataContext.Provider value={{ tableData, addData }}>
      {children}
    </DataContext.Provider>
  );
};
