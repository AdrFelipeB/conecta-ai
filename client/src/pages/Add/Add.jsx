import toast from 'react-hot-toast';
import { useEffect, useReducer, useState } from 'react';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { gigReducer, initialState } from '../../reducers/gigReducer';
import { cards } from '../../data';
import axiosFetch from '../../utils/axiosFetch';
import { useRecoilValue } from 'recoil';
import { userState } from '../../atoms';
import './Add.scss';

const Add = () => {
  const user = useRecoilValue(userState);
  const [state, dispatch] = useReducer(gigReducer, initialState);
  // eslint-disable-next-line no-unused-vars
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [])

  const mutation = useMutation({
    mutationFn: (gig) => {
      // Retorna a promessa do axios
      return axiosFetch.post('/gigs', gig);
    },
    onSuccess: () => {
      // MENTOR FIX: O sucesso só acontece AQUI agora
      queryClient.invalidateQueries(['my-gigs']);
      toast.dismiss(); // Limpa o "Carregando..."
      toast.success("Serviço publicado no ConectaAí!");
      setTimeout(() => {
        navigate('/my-gigs');
      }, 1000);
    },
    onError: (error) => {
      // MENTOR FIX: Se der erro, cai AQUI e avisa o usuário
      console.error("Erro ao criar:", error);
      toast.dismiss();
      const message = error.response?.data?.message || "Erro ao criar serviço. Verifique os campos.";
      toast.error("Erro: " + message);
    }
  });

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    const finalValue = (name === 'price' || name === 'deliveryTime') ? Number(value) : value;
    
    dispatch({
      type: 'CHANGE_INPUT',
      payload: { name, value: finalValue }
    })
  }

  const handleFormFeature = (event) => {
    event.preventDefault();
    const value = event.target[0].value;
    if(value) {
        dispatch({
        type: 'ADD_FEATURE',
        payload: value
        })
        event.target.reset();
    }
  }

  const handleFormSubmit = (event) => {
    event.preventDefault();
    
    const defaultCover = "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=800&q=80";

    const form = {
        ...state, 
        userID: user._id,
        cover: defaultCover,
        images: [defaultCover],
        price: Number(state.price),
        deliveryTime: Number(state.deliveryTime),
        revisionNumber: 0
    }

    if(!form.title || !form.category || !form.neighborhood || !form.price || !form.description) {
        toast.error('Preencha todos os campos obrigatórios!');
        return;
    }

    // Inicia o processo e mostra loading
    toast.loading("Criando seu anúncio...");
    mutation.mutate(form);
  }

  return (
    <div className='add'>
      <div className="container">
        <h1>Anunciar um Serviço</h1>
        <div className="sections">
          <div className="left">
            <label>Título do Serviço</label>
            <input 
                name='title' 
                type="text" 
                placeholder="Ex: Faço reparos elétricos residenciais" 
                onChange={handleFormChange} 
            />

            <label>Categoria</label>
            <select name="category" onChange={handleFormChange}>
              <option value=''>Selecione uma categoria</option>
              {cards.map((item) => (
                  <option key={item.id} value={item.slug}>
                    {item.slug.toUpperCase()}
                  </option>
                ))
              }
            </select>

            <label>Bairro de Atuação</label>
            <input 
                name='neighborhood' 
                type="text" 
                placeholder="Ex: Centro, Vila Nova, Copacabana..." 
                onChange={handleFormChange} 
            />

            <label>Descrição Detalhada</label>
            <textarea 
                name='description' 
                cols="30" 
                rows="16" 
                placeholder='Explique detalhadamente o que você faz...' 
                onChange={handleFormChange}
            ></textarea>
            
            <button onClick={handleFormSubmit}>Publicar Serviço</button>
          </div>

          <div className="right">
            <label>Título Curto (Cartão)</label>
            <input type="text" name='shortTitle' placeholder='Ex: Eletricista Predial' onChange={handleFormChange} />

            <label>Descrição Curta</label>
            <textarea name='shortDesc' cols="30" rows="10" placeholder='Resumo rápido...' onChange={handleFormChange}></textarea>

            <label>Prazo Estimado (dias)</label>
            <input type="number" name='deliveryTime' min='1' onChange={handleFormChange} />

            <label>Destaques / Inclusos</label>
            <form className='add' onSubmit={handleFormFeature}>
              <input type="text" placeholder='Ex: Orçamento grátis' />
              <button type='submit'>Adicionar</button>
            </form>
            <div className="addedFeatures">
              {
                state.features?.map((feature) => (
                  <div key={feature} className="item">
                    <button type="button" onClick={() => dispatch({ type: 'REMOVE_FEATURE', payload: feature })}>
                      {feature}
                      <span> X</span>
                    </button>
                  </div>
                ))
              }
            </div>
            
            <label>Preço Mínimo (R$)</label>
            <input name='price' type="number" min='1' onChange={handleFormChange} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Add