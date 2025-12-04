import { useEffect } from 'react';
import { Featured, Slide } from '../../components';
import { CategoryCard, ProjectCard } from '../../components';
import { cards, projects } from '../../data';
import './Home.scss';

const Home = () => {

  useEffect(() => {
    window.scrollTo(0, 0)
  }, []);

  return (
    <div className='home'>
      <Featured />
      
      <Slide slidesToShow={4}>
        {cards.map((card) => (
            <CategoryCard key={card.id} data={card} />
          ))
        }
      </Slide>

      <div className="features">
        <div className="container">
          <div className="item">
            <h1>O melhor do seu bairro em um só lugar</h1>
            
            <div className="title">
              <img src="./media/check.png" alt="check" />
              <h6>Economia Local</h6>
            </div>
            <p>Contrate quem mora perto de você e ajude a comunidade a crescer.</p>
            
            <div className="title">
              <img src="./media/check.png" alt="check" />
              <h6>Segurança e Confiança</h6>
            </div>
            <p>Veja avaliações de outros vizinhos antes de fechar o serviço.</p>
            
            <div className="title">
              <img src="./media/check.png" alt="check" />
              <h6>Negocie Direto</h6>
            </div>
            <p>Combine valores e horários pelo WhatsApp sem taxas escondidas.</p>
          </div>
          
          {/* MENTOR FIX: Removido o vídeo em inglês. Coloquei uma imagem ilustrativa de comunidade. */}
          <div className="item">
            <img 
                src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1000&q=80" 
                alt="Comunidade unida" 
                style={{width: '100%', borderRadius: '10px'}}
            />
          </div>
        </div>
      </div>

      <div className="explore-projects">
         <h2 style={{textAlign: 'center', marginBottom: '20px', color: '#555', marginTop: '50px'}}>Destaques da Comunidade</h2>
         <Slide slidesToShow={4}>
            {projects.map((card) => (
                <ProjectCard key={card.id} data={card} />
            ))}
         </Slide>
      </div>
    </div>
  )
}

export default Home;