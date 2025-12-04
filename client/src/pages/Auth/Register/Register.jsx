import toast from 'react-hot-toast';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosFetch from '../../../utils/axiosFetch'; // Ajustei a importação
// import { generateImageURL } from '../../../utils'; // Vamos ignorar o upload por enquanto para o MVP
import './Register.scss';

const Register = () => {
  const navigate = useNavigate();
  // eslint-disable-next-line no-unused-vars
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formInput, setFormInput] = useState({
    username: "",
    email: "",
    password: "",
    phone: '',
    description: '',
    isSeller: false,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Validação básica
    for (let key in formInput) {
      // Ignora validação estrita para descrição se não for vendedor, por exemplo
      if (formInput[key] === '' && key !== 'description') {
        toast.error('Por favor, preencha o campo: ' + key);
        return;
      }
    }

    setLoading(true);
    try {
      // MENTOR FIX: Para o MVP, não vamos travar no upload de imagem.
      // Se quiserem usar Cloudinary depois, configuramos as chaves corretamente.
      // Por enquanto, enviamos uma imagem padrão ou a URL que vier.
      
      const defaultImage = "https://i.imgur.com/HeIi0wU.png"; // Avatar genérico
      
      // Enviamos os dados para o servidor
      await axiosFetch.post('/auth/register', { 
        ...formInput, 
        image: defaultImage,
        country: "Brasil" // Forçando Brasil já que a geolocalização por IP pode falhar localmente
      });

      toast.success('Cadastro realizado com sucesso!');
      setLoading(false);
      navigate('/login');
    }
    catch (error) {
      console.error("Erro no registro:", error);
      // Tratamento de erro robusto (evita a tela branca/travamento)
      const errorMessage = error.response?.data?.message || "Erro ao tentar registrar. Verifique o console.";
      toast.error(errorMessage);
      setLoading(false);
    }
  }

  const handleChange = (event) => {
    const { value, name, type, checked } = event.target;
    const inputValue = type === 'checkbox' ? checked : value;
    setFormInput({
      ...formInput,
      [name]: inputValue
    });
  }

  return (
    <div className="register">
      <form onSubmit={handleSubmit}>
        <div className="left">
          <h1>Criar nova conta (ConectaAí)</h1>
          <label>Nome de Usuário</label>
          <input
            name="username"
            type="text"
            placeholder="Ex: joaosilva"
            onChange={handleChange}
          />
          <label>Email</label>
          <input
            name="email"
            type="email"
            placeholder="email@exemplo.com"
            onChange={handleChange}
          />
          <label>Senha</label>
          <input name="password" type="password" onChange={handleChange} />
          
          {/* MENTOR: Escondi o input de imagem por enquanto para simplificar o teste */}
          {/* <label>Foto de Perfil</label>
          <input type="file" onChange={(event) => setImage(event.target.files[0])} /> */}
          
          <button type="submit" disabled={loading}>{loading ? 'Carregando...' : 'Registrar'}</button>
        </div>
        <div className="right">
          <p>Já tem uma conta? <Link to='/login'>Entrar</Link></p>
          <h1>Quero oferecer serviços</h1>
          <div className="toggle">
            <label>Ativar conta de prestador</label>
            <label className="switch">
              <input type="checkbox" name='isSeller' onChange={handleChange} />
              <span className="slider round"></span>
            </label>
          </div>
          <label>Telefone (WhatsApp)</label>
          <input
            name="phone"
            type="text"
            placeholder="(DD) 99999-9999"
            onChange={handleChange}
          />
          <label>Descrição / Habilidades</label>
          <textarea
            placeholder="Conte um pouco sobre você e o que você faz..."
            name="description"
            cols="30"
            rows="10"
            onChange={handleChange}
          ></textarea>
        </div>
      </form>
    </div>
  )
}

export default Register;