import React from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { axiosFetch } from '../../utils';
import toast from 'react-hot-toast';
import './Reviews.scss';

// MENTOR FIX: Importando diretamente para evitar Dependência Circular com o index.js
import Review from '../Review/Review';
import Loader from '../Loader/Loader';

const Reviews = (props) => {
    const { gigID } = props;
    const navigation = useNavigate();
    const queryClient = useQueryClient();
    
    const { isLoading, error, data } = useQuery({
        queryKey: ['reviews', gigID], // Adicionei gigID na key para atualizar se mudar o serviço
        queryFn: () =>
            axiosFetch.get(`/reviews/${gigID}`)
                .then(({ data }) => {
                    return data;
                })
                .catch((err) => {
                    console.error(err);
                    return [];
                })
    });

    const mutation = useMutation({
        mutationFn: (review) =>
            axiosFetch.post('/reviews', review)
            .then(({data}) => {
                return data;
            })
            .catch((error) => {
                // Tratamento de erro seguro
                const msg = error?.response?.data?.message;
                if(msg === 'jwt expired') {
                    navigation('/login');
                }
                toast.error(msg || "Erro ao enviar avaliação");
            })
        ,
        onSuccess: () => {
            queryClient.invalidateQueries(['reviews'])
        }
    })

    const handleReviewSubmit = (event) => {
        event.preventDefault();

        const description = event.target[0].value;
        const star = event.target[1].value;
        
        if(star && description) {
            mutation.mutate({ gigID, description, star });
            event.target.reset();
        }
    }

    return (
        <div className="reviews">
            <h2>Avaliações</h2>
            {
                isLoading
                    ? <div className='loader'><Loader size={35} /></div>
                    : error
                        ? 'Erro ao carregar avaliações'
                        : data?.map((review) => <Review key={review._id} review={review} />)
            }
            <div className="add">
                <h3>Deixe sua avaliação</h3>
                <form className='addForm' onSubmit={handleReviewSubmit}>
                    <textarea cols="20" rows="10" placeholder='Conte como foi o serviço...'></textarea>
                    <select>
                        <option value={1}>1 Estrela</option>
                        <option value={2}>2 Estrelas</option>
                        <option value={3}>3 Estrelas</option>
                        <option value={4}>4 Estrelas</option>
                        <option value={5}>5 Estrelas</option>
                    </select>
                    <button>Enviar</button>
                </form>
            </div>
        </div>
    )
}

export default Reviews;