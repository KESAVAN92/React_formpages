import React, { useContext } from 'react';
import { DataContext } from '../DataContext';

const Home = () => {
  const { tableData } = useContext(DataContext);

  return (
    <div className="home">
      <h1>Home page</h1>
      <table className="home-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Occupation</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.age}</td>
              <td>{item.occupation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Home;

