import toast from 'react-hot-toast';
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axiosFetch from '../../utils/axiosFetch';
import { useRecoilValue } from 'recoil';
import { userState } from '../../atoms';
import Loader from '../../components/Loader/Loader';
import './MyGigs.scss';

const MyGigs = () => {
  const user = useRecoilValue(userState);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { isLoading, error, data } = useQuery({
    queryKey: ['my-gigs'],
    queryFn: () =>
      axiosFetch.get(`/gigs?userID=${user._id}`)
        .then(({ data }) => {
          return data;
        })
        .catch((err) => {
          console.error("Erro ao buscar meus serviços:", err);
          return [];
        })
  });

  const mutation = useMutation({
    mutationFn: (id) =>
      axiosFetch.delete(`/gigs/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['my-gigs']);
    }
  });

  const handleGigDelete = (event, id) => {
    event.stopPropagation();
    
    if(window.confirm("Tem certeza que deseja remover este serviço?")) {
        mutation.mutate(id);
        toast.success('Serviço removido!');
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className='myGigs'>
      {
        isLoading
          ? <div className='loader'> <Loader size={35} /> </div>
          : error
            ? <div className="error">Ocorreu um erro ao carregar seus serviços.</div>
            : <div className="container">
              <div className="title">
                <h1>Meus Serviços</h1>
                <Link to='/organize' className='link'>
                  <button>Criar Novo Anúncio</button>
                </Link>
              </div>
              
              {data?.length === 0 ? (
                  <div className="empty-state">
                      <p>Você ainda não tem nenhum serviço anunciado.</p>
                  </div>
              ) : (
                  <table>
                    <thead>
                      <tr>
                        <th>Capa</th>
                        <th>Título</th>
                        <th>Preço</th>
                        <th>Vendas</th>
                        <th>Ação</th>
                      </tr>
                    </thead>
                    <tbody>
                      {
                        data.map((gig) => (
                          // MENTOR FIX: Rota corrigida para /gigs/ (PLURAL)
                          <tr key={gig._id} onClick={() => navigate(`/gigs/${gig._id}`)}>
                            <td>
                              <img
                                className="cover"
                                src={gig.cover || "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=800&q=80"}
                                alt="Capa"
                              />
                            </td>
                            <td>{gig.title}</td>
                            <td>
                                {gig.price.toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL",
                                })}
                            </td>
                            <td>{gig.sales || 0}</td>
                            <td>
                              <img 
                                className='delete' 
                                src="./media/delete.png" 
                                alt="Deletar" 
                                onClick={(e) => handleGigDelete(e, gig._id)} 
                              />
                            </td>
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
              )}
            </div>
      }
    </div>
  )
}

export default MyGigs;