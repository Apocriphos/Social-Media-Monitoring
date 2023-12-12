"use client"

import { Bubblegum_Sans } from 'next/font/google';
import React, { useState } from 'react';

interface Keyword {
  id: number;
  name: string;
}

const items: Keyword[] = [
  { id: 1, name: 'Ford Europe'},
  { id: 2, name: 'Ford USA'},
  { id: 3, name: 'Ford Asia'},
  // Add more items as needed
];

const SearchBar: React.FC = () => {

  const [selectedKeyword, setselectedKeyword] = useState('');

  const handleKeywordChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setselectedKeyword(event.target.value);
  };

  const buttonStyle = {
    backgroundColor: 'green',
    color: 'white',
    padding: '10px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
  }

  const selectionStyle = {
    backgroundColor: 'gray',
    padding: '8px',
    width: '200px',
    marginLeft: '30px'
  }

  return (
    <div className='flex justify-between'>
      <select style={selectionStyle} value={selectedKeyword} onChange={handleKeywordChange}>
        <option value="Ford Europe">Ford Europe</option>
        <option value="Ford USA">Ford USA</option>
        <option value="Ford Asia">Ford Asia</option>
      </select>
      <button style={buttonStyle}>Show Results</button>
    </div>
  );
};

export default SearchBar;