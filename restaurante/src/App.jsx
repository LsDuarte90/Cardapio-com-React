import React, { useState } from 'react';
import './App.css';
import Categorias from './components/Categorias.jsx';
import Cards from './components/Cards.jsx';
import Banner from './components/Banner.jsx';

function App() {
  const [numCategoriaSelecionada, setNumCategoriaSelecionada] = useState(0);

  return (
    <div className="container">      
      <Banner />
      <Categorias numCategoriaSelecionada={numCategoriaSelecionada} setNumCategoriaSelecionada={setNumCategoriaSelecionada}/>
      <Cards numCategoriaSelecionada={numCategoriaSelecionada}/>      
    </div>
    
    
  )
}

export default App
