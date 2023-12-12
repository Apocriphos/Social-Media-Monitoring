"use client"

import { useState } from 'react';

import Navbar from './components/navbar';
import QueryStats from './components/query-stats';
import SearchBar from './components/searchbar';


export default function Home() {

  let [keyword, setKeyword] = useState('Ford Europe');
  let [totalQueryResults, setTotalQueryResults] = useState('31,765');

  return (
    <div id="app-container" className="w-screen grid grid-cols-12 mx-auto">

      <Navbar></Navbar>


      <main className='col-span-8 my-3 py-3 rounded bg-slate-900'>
        <SearchBar></SearchBar>
        <p className='text-center mt-5'>main content</p>
      </main>

      <QueryStats keyword={keyword} totalQueryResults={totalQueryResults}></QueryStats>

    </div >
  )
}
