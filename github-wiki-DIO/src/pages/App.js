import { useState } from 'react';
import gitLogo from '../assets/github.png'
import Input from '../components/Input';
import Button from '../components/Button';
import ItemRepo from '../components/ItemRepo';
import { api } from '../services/api';

import { Container } from './styles';

function App() {
  const [currentRepo, setCurrentRepo] = useState('');
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSearchRepo = async () => {
    setMessage({ type: '', text: '' });
    if (!currentRepo.trim() || !currentRepo.includes('/')) {
      setMessage({ type: 'error', text: 'Digite no formato: usuario/repositorio' });
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.get(`repos/${currentRepo}`);
      if (data.id) {
        const isExist = repos.find(repo => repo.id === data.id);
        if (!isExist) {
          setRepos(prev => [...prev, data]);
          setCurrentRepo('');
          setMessage({ type: 'success', text: 'Repositório adicionado!' });
        } else {
          setMessage({ type: 'error', text: 'Repositório já está na lista.' });
        }
      }
    } catch (e) {
      setMessage({ type: 'error', text: 'Repositório não encontrado.' });
    }
    setLoading(false);
  }

  const handleRemoveRepo = (id) => {
    setRepos(prev => prev.filter(repo => repo.id !== id));
    setMessage({ type: 'success', text: 'Repositório removido.' });
  }

  return (
    <Container>
      <img src={gitLogo} width={72} height={72} alt="github logo" style={{marginBottom: 8}}/>
      <h1 style={{
        fontSize: 28,
        fontWeight: 700,
        marginBottom: 8,
        color: "#2d8cff",
        letterSpacing: 0.02 + "em"
      }}>
        Wiki GitHub
      </h1>
      <span style={{
        color: "#FAFAFA90",
        fontSize: 16,
        marginBottom: 18,
        textAlign: "center"
      }}>
        Consulte informações de qualquer repositório público do GitHub.<br/>
        Exemplo: <b>facebook/react</b>
      </span>
      <Input value={currentRepo} onChange={(e) => setCurrentRepo(e.target.value)} />
      <Button onClick={handleSearchRepo} disabled={loading}>
        {loading ? "Buscando..." : "Buscar"}
      </Button>
      {message.text && (
        <div style={{
          margin: "10px 0",
          color: message.type === 'error' ? "#ff4d4f" : "#52c41a",
          background: message.type === 'error' ? "#ff4d4f22" : "#52c41a22",
          borderRadius: 8,
          padding: "8px 16px",
          fontWeight: 500,
          fontSize: 15,
          maxWidth: 420,
          width: "100%",
          textAlign: "center"
        }}>
          {message.text}
        </div>
      )}
      {repos.length === 0 && (
        <div style={{
          color: "#FAFAFA60",
          fontSize: 16,
          marginTop: 24,
          textAlign: "center"
        }}>
          Nenhum repositório listado.<br/>Adicione um acima!
        </div>
      )}
      {repos.map(repo =>
        <ItemRepo key={repo.id} handleRemoveRepo={handleRemoveRepo} repo={repo}/>
      )}
    </Container>
  );
}

export default App;
