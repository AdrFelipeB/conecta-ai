import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { Loader, Slide } from '../../components'; // Mantenha os componentes originais se existirem
import axiosFetch from '../../utils/axiosFetch';
import './Gig.scss';

const Gig = () => {
  const { _id } = useParams();

  const { isLoading, error, data } = useQuery({
    queryKey: ['gig', _id],
    queryFn: () =>
      axiosFetch.get(`/gigs/${_id}`)
        .then(({ data }) => {
          return data;
        })
        .catch((error) => {
          console.error(error);
        })
  });

  // Função para limpar o telefone e gerar link do WhatsApp
  const getWhatsAppLink = (phone, title) => {
    if (!phone) return "#";
    // Remove tudo que não é número
    const cleanPhone = phone.replace(/\D/g, "");
    // Assume Brasil (55) se não tiver código de país, ajustável conforme necessidade
    const fullPhone = cleanPhone.length <= 11 ? `55${cleanPhone}` : cleanPhone;
    
    const message = `Olá! Vi seu anúncio "${title}" no ConectaAí e gostaria de um orçamento.`;
    return `https://wa.me/${fullPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className='gig'>
      {isLoading ? (
        <div className='loader'><Loader /></div>
      ) : error ? (
        "Algo deu errado ao carregar o serviço."
      ) : (
        <div className="container">
          <div className="left">
            <span className="breadcrumbs">ConectaAí {'>'} {data.category}</span>
            <h1>{data.title}</h1>
            
            <div className="user">
              <img className="pp" src={data.userID.image || "/media/noavatar.png"} alt="" />
              <span>{data.userID.username}</span>
              <div className="stars">
                {/* Exibe estrelas se tiver avaliações, senão mostra "Novo" */}
                {!isNaN(Math.round(data.totalStars / data.starNumber)) && (
                    <>
                        {[...Array(Math.round(data.totalStars / data.starNumber))].map((_, i) => (
                            <img src="/media/star.png" key={i} alt="" />
                        ))}
                        <span>{Math.round(data.totalStars / data.starNumber)}</span>
                    </>
                )}
              </div>
            </div>

            {/* Carrosel de Imagens */}
            {data.images && data.images.length > 0 && (
                <div className="slider-container">
                    {/* Se tiver só uma imagem, mostra direto, se tiver mais, usa o Slide se configurado, ou apenas a primeira por enquanto para simplificar o MVP */}
                     <img src={data.images[0]} alt="Detalhe do serviço" className="main-image" />
                </div>
            )}

            <h2>Sobre este serviço</h2>
            <p className="description">{data.description}</p>
            
            <div className="seller">
              <h2>Sobre o Vizinho(a)</h2>
              <div className="user">
                <img src={data.userID.image || "/media/noavatar.png"} alt="" />
                <div className="info">
                  <span>{data.userID.username}</span>
                  {!isNaN(Math.round(data.totalStars / data.starNumber)) && (
                    <div className="stars">
                        <img src="/media/star.png" alt="" />
                        <span>{Math.round(data.totalStars / data.starNumber)}</span>
                        <span className="rating">({data.starNumber})</span>
                    </div>
                  )}
                  {/* MENTOR: Mostra o bairro aqui também */}
                  <button className="neighborhood-btn">📍 {data.neighborhood || "Bairro não informado"}</button>
                </div>
              </div>
              <div className="box">
                <div className="items">
                  <div className="item">
                    <span className="title">Membro desde</span>
                    <span className="desc">{new Date(data.userID.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="item">
                    <span className="title">Tempo médio de resposta</span>
                    <span className="desc">2 horas</span>
                  </div>
                  <div className="item">
                    <span className="title">Última entrega</span>
                    <span className="desc">1 dia atrás</span>
                  </div>
                  <div className="item">
                    <span className="title">Idiomas</span>
                    <span className="desc">Português</span>
                  </div>
                </div>
                <hr />
                <p>{data.userID.description || "Olá! Estou pronto para ajudar meus vizinhos."}</p>
              </div>
            </div>
            
            {/* Seção de Reviews removida ou simplificada para MVP */}
            <div className="reviews">
                <h2>Avaliações</h2>
                <p>Ainda não há avaliações para este serviço.</p>
            </div>
          </div>

          {/* BARRA LATERAL (DIREITA) */}
          <div className="right">
            <div className="price">
              <h3>{data.shortTitle}</h3>
              <h2>R$ {data.price}</h2>
            </div>
            <p>{data.shortDesc}</p>
            <div className="details">
              <div className="item">
                <img src="/media/clock.png" alt="" />
                <span>Entrega em {data.deliveryTime} dias</span>
              </div>
              <div className="item">
                <img src="/media/recycle.png" alt="" />
                <span>Orçamento flexível</span>
              </div>
            </div>
            <div className="features">
              {data.features.map((feature) => (
                <div className="item" key={feature}>
                  <img src="/media/check.png" alt="" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            
            {/* O BOTÃO MÁGICO DO CONECTAAÍ */}
            <a 
                href={getWhatsAppLink(data.userID.phone, data.title)} 
                target="_blank" 
                rel="noopener noreferrer"
            >
                <button className="contact-btn">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="Whatsapp" width="20" style={{marginRight: '10px'}}/>
                    Conversar no WhatsApp
                </button>
            </a>
            
            <p className="security-note">🔒 Combine o pagamento e detalhes diretamente com o prestador.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gig