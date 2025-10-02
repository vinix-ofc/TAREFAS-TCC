/*
Projeto — sugestão de estrutura (não altera comportamento):
- public/
  - maintech-logo.png        <-- coloque a logo aqui se for servir direto via "/maintech-logo.png"
- src/
  - assets/                  <-- imagens e ícones importáveis (ex: import logo from 'assets/logo.png')
  - components/
    - Sidebar/
      - Sidebar.jsx
      - Sidebar.css
    - Header/
    - ...                    <-- cada componente em sua pasta com .jsx + .css
    - index.js               <-- exports: export { default as Sidebar } from './Sidebar/Sidebar';
  - pages/
  - hooks/
  - services/
  - styles/                  <-- globals, variables
  - lib/
  - index.js
  - App.jsx

Passo a passo rápido para organizar:
1) Criar pastas acima dentro de src.
2) Mover cada componente para sua própria pasta (JSX + CSS juntos).
3) Criar src/components/index.js para reexportar componentes (barrel).
4) Mover imagens para public/ ou src/assets; se usar public, acesse com "/maintech-logo.png" ou process.env.PUBLIC_URL + '/maintech-logo.png'.
5) Opcional: criar jsconfig.json com "baseUrl": "src" para imports absolutos (ex: import { Sidebar } from 'components';).
6) Rodar eslint --fix / prettier --write e reiniciar o dev server.

Observação: essas mudanças são estruturais — depois de mover arquivos será necessário atualizar os caminhos de import em todo o projeto (ex: import './Sidebar.css' -> import 'components/Sidebar/Sidebar.css' ou usar barrel).
*/
import { useState } from 'react';
import './Sidebar.module.css';
import logo from '../components/Assets/logo.png'; // Importe a logo corretamente

// ALTERADO: Importando os ícones da biblioteca lucide-react
import {
  Home, 
  ClipboardList,
  FileText,
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  LucideLayoutDashboard,
  ChartBar,
  ChartColumn,
  Files,
  ChartColumnIncreasing,
  SquareCheckBig
} from 'lucide-react';

function Sidebar() {
  const logoSrc = '/maintech-logo.png';

  const [imgError, setImgError] = useState(false);

  // ALTERADO: O array de menu agora usa os componentes de ícone do Lucide
  const menuItems = [
    {
      key: 'home',
      label: 'Home',
      icon: <Home size={18} strokeWidth={1.6} />
    },
    {
      key: 'transfers',
      label: 'Tarefas',
      // Escolhi ClipboardList para "Tarefas", que é mais adequado
      icon: <SquareCheckBig size={18} strokeWidth={1.6} /> 
    },
    {
      key: 'documents',
      label: 'Documentos',
      icon: <FileText size={18} strokeWidth={1.6} />
    },
    {
      key: 'dashboard',
      label: 'DashBoard',
      icon: <ChartColumnIncreasing  size={18} strokeWidth={1.6} />
    },
    {
      key: 'teams',
      label: 'Equipes',
      icon: <Users size={18} strokeWidth={1.6} />
    },
    {
      key: 'settings',
      label: 'Configurações',
      icon: <Settings size={18} strokeWidth={1.6} />
    }
  ];

  return (
    <aside className="sidebar" aria-label="Barra lateral principal">
      <h2 className="logo">
        {!imgError ? (
          <img
            src={logoSrc}
            alt="Maintech"
            className="logo-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="logo-img-fallback" aria-label="Logo não disponível" />
        )}
       
        <img src= {logo} alt="" className='logo-image' />
    
      </h2>

      <nav>
        <ul className="menu-list">
          {menuItems.map(item => (
            <li key={item.key}>
              <a href="#" className="menu-link" aria-label={item.label}>
                <span className="icon" aria-hidden="true">{item.icon}</span>
                <span className="label">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* A seção de perfil do usuário permanece como estava no seu código original */}
      <div className="user-profile">
        {/* ...existing code... */}
      </div>

      <button className="signout" type="button" aria-label="Sair da conta">
        <span className="signout-icon" aria-hidden="true">
          {/* ALTERADO: Ícone de sair também foi atualizado */}
          <LogOut size={16} strokeWidth={1.6} />
        </span>
        <span className="signout-label">Sair da conta</span>
      </button>
    </aside>
  );
}

export default Sidebar;