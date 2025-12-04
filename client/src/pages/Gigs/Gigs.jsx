import { useState, useRef, useEffect } from 'react';
import { GigCard, Loader } from '../../components';
import { useQuery } from "@tanstack/react-query";
import { useLocation } from 'react-router-dom';
import axiosFetch from '../../utils/axiosFetch';
import './Gigs.scss';

const Gigs = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [sortBy, setSortBy] = useState('sales');
  const minRef = useRef();
  const maxRef = useRef();
  const neighborhoodRef = useRef(); 
  const { search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ['gigs', search, sortBy], 
    queryFn: () => {
      const min = minRef.current?.value || '';
      const max = maxRef.current?.value || '';
      const neighborhood = neighborhoodRef.current?.value || '';
      
      // Constrói a URL corretamente
      return axiosFetch.get(`/gigs${search ? search + '&' : '?'}min=${min}&max=${max}&neighborhood=${neighborhood}&sort=${sortBy}`)
        .then(({ data }) => {
          return data;
        })
        .catch((error) => {
          console.log(error);
          return [];
        })
    }
  });

  const applyFilters = () => {
    refetch();
  }

  const handleSortBy = (type) => {
    setSortBy(type);
    setOpenMenu(false);
    refetch();
  }

  const params = new URLSearchParams(search);
  const categoryTitle = params.get('category') || "Todos os Serviços";

  return (
    <div className='gigs'>
      <div className="container">
        <span className="breadcrumbs">ConectaAí {'>'} {categoryTitle}</span>
        <h1>Serviços Disponíveis</h1>
        <p>Encontre vizinhos talentosos prontos para te ajudar.</p>
        
        <div className="menu">
          <div className="left">
            <span>Filtros:</span>
            <input ref={neighborhoodRef} type="text" placeholder='Qual seu bairro?' className="neighborhood-input" />
            <input ref={minRef} type="number" placeholder='Min R$' />
            <input ref={maxRef} type="number" placeholder='Max R$' />
            <button onClick={applyFilters}>Filtrar</button>
          </div>
          
          <div className="right">
            <span className='sortBy'>Ordenar por:</span>
            <span className='sortType'>{sortBy === 'sales' ? 'Mais Populares' : 'Mais Recentes'}</span>
            <img src="./media/down.png" alt="" onClick={() => setOpenMenu(!openMenu)} />
            {
              openMenu && (<div className="rightMenu">
                {
                  sortBy === 'sales' ? <span onClick={() => handleSortBy('createdAt')}>Mais Recentes</span>
                    : <span onClick={() => handleSortBy('sales')}>Mais Populares</span>
                }
              </div>)
            }
          </div>
        </div>

        <div className="cards">
          {
            isLoading
              ? <div className='loader'> <Loader size={45} /> </div>
              : error
                ? 'Algo deu errado ao carregar os serviços!'
                : data?.length === 0 
                    ? <div className="no-results">Nenhum serviço encontrado com esses filtros.</div>
                    : data?.map((gig) => <GigCard key={gig._id} data={gig} />)
          }
        </div>
      </div>
    </div>
  )
}

export default Gigs;