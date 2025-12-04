import { Link } from 'react-router-dom';
import './GigCard.scss';

const GigCard = ({ data }) => {
  return (
    // MENTOR FIX: Rota corrigida para /gigs/ (PLURAL) para bater com o App.jsx
    <Link to={`/gigs/${data._id}`} className="link">
      <div className="gigCard">
        {/* Proteção caso a imagem de capa (cover) não exista ou dê erro */}
        <img 
          src={data.cover || "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=800&q=80"} 
          alt="Capa do serviço" 
        />
        <div className="info">
          <div className="user">
            <img src={data.userID.image || '/media/noavatar.png'} alt="" />
            <div className="user-details">
                <span>{data.userID.username}</span>
                {/* Exibe o bairro ou "Local" se não estiver definido */}
                <span className="neighborhood-tag">📍 {data.neighborhood || "Local"}</span>
            </div>
          </div>
          <p>{data.title}</p>
          <div className="star">
            <img src="./media/star.png" alt="" />
            <span>
                {!isNaN(Math.round(data.totalStars / data.starNumber)) 
                    ? Math.round(data.totalStars / data.starNumber) 
                    : 0}
            </span>
            <span className='totalStars'>({data.starNumber})</span>
          </div>
        </div>
        <hr />
        <div className="detail">
          <img src="./media/heart.png" alt="" className="heart-icon"/> 
          <div className="price">
            <span>A PARTIR DE</span>
            <h2>
              {data.price.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </h2>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default GigCard;