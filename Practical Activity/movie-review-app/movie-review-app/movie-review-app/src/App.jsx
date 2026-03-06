import React from 'react';
import './App.css';
import Header from './components/header/Header';
import Movies from './components/movies/Movies';

function App() {
  return (
    <div className='app-root'>
      <Header />
      <main className='main-content'>
        <Movies />
      </main>
    </div>
  );
}

export default App;
