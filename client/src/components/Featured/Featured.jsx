import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Featured.scss';

const Featured = () => {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  
  const handleSearch = () => {
    if(search) {
      navigate(`/gigs?search=${search}`);
    }
  }

  const handleKeyPress = (e) => {
      if (e.key === 'Enter') {
          handleSearch();
      }
  }

  return (
    <div className='featured'>
      <div className="container">

        <div className="left">
          <h1>Conecte-se com vizinhos para <span>serviços</span> e ajuda local.</h1>
          <div className="search">
            <div className="searchInput">
              {/* Ícone de busca online */}
              <img src="https://img.icons8.com/ios-glyphs/30/737373/search--v1.png" alt="search" />
              <input 
                type="search" 
                placeholder='Ex: "Eletricista", "Jardim", "Centro"' 
                onChange={(e) => setSearch(e.target.value)}
                onKeyPress={handleKeyPress}
              />
            </div>
            <button onClick={handleSearch}>Buscar</button>
          </div>
          <div className="popular">
            <span>Mais buscados:</span>
            <button onClick={() => navigate('/gigs?search=Faxina')}>Faxina</button>
            <button onClick={() => navigate('/gigs?search=Pintor')}>Pintor</button>
            <button onClick={() => navigate('/gigs?search=Bolo')}>Bolos</button>
            <button onClick={() => navigate('/gigs?search=Frete')}>Frete</button>
          </div>
        </div>

        <div className="right">
          {/* MENTOR FIX: Nova imagem de vizinhos conversando */}
          <img 
            src="https://images.pexels.com/photos/6146978/pexels-photo-6146978.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
            alt="Vizinhos conversando" 
          />
        </div>
        
      </div>
    </div>
  )
}

export default Featured;