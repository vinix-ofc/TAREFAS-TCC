import React, { useState } from 'react';
import TaskCard from './TaskCard';
import styles from './TaskDashboard.module.css';

type Task = {
  title: string;
  description: string;
  dueDate: string;
  statusColor: 'green' | 'yellow' | 'red';
};

const tasks: Task[] = [
 
  {
    title: 'Lavadora de peças por imersão',
    description: 'Analisar dados de venda e preparar apresentação',
    dueDate: '15/07/2025',
    statusColor: 'green',
  },
  {
    title: 'Analisador de carga inteligente',
    description: 'Validar desempenho de vendas e gerar relatório técnico',
    dueDate: '14/07/2025',
    statusColor: 'yellow',
  },
  {
    title: 'Máquina de ensaio e limpeza de injetores eletrônicos',
    description: 'Analisar dados de venda e preparar apresentação',
    dueDate: '16/07/2025',
    statusColor: 'red',
  },
  {
    title: 'Sangrador pneumático de freios',
    description: 'Analisar dados de venda e preparar apresentação',
    dueDate: '17/07/2025',
    statusColor: 'green',
  },
  {
    title: 'Motoesmeril de bancada',
    description: 'Analisar dados de venda e preparar apresentação',
    dueDate: '18/07/2025',
    statusColor: 'yellow',
  },
  {
    title: 'Scanner automotivo',
    description: 'Analisar dados de venda e preparar apresentação',
    dueDate: '19/07/2025',
    statusColor: 'red',
  },
  {
    title: 'Calibrador de pneus',
    description: 'Analisar dados de venda e preparar apresentação',
    dueDate: '20/07/2025',
    statusColor: 'green',
  },
  {
    title: 'Balanceador de rodas',
    description: 'Analisar dados de venda e preparar apresentação',
    dueDate: '21/07/2025',
    statusColor: 'yellow',
  },
  {
    title: 'Elevador automotivo',
    description: 'Analisar dados de venda e preparar apresentação',
    dueDate: '22/07/2025',
    statusColor: 'red',
  },
  {
    title: 'Injetor eletrônico',
    description: 'Analisar dados de venda e preparar apresentação',
    dueDate: '23/07/2025',
    statusColor: 'green',
  },
  {
    title: 'Motor de partida',
    description: 'Analisar dados de venda e preparar apresentação',
    dueDate: '24/07/2025',
    statusColor: 'yellow',
  },
  {
    title: 'Alternador automotivo',
    description: 'Analisar dados de venda e preparar apresentação',
    dueDate: '25/07/2025',
    statusColor: 'red',
  },
];

const filters = ['Todas', 'Pendente', 'Concluidas', 'Pendentes'];

const TaskDashboard: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('Todas');

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Tarefas</h1>
        <p>Gerencie suas atividades e acompanhe o progresso</p>
      </header>
      <div className={styles.filters}>
        {filters.map((filter) => (
          <button
            key={filter}
            className={`${styles.filterButton} ${
              activeFilter === filter ? styles.active : ''
            }`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className={styles.taskGrid}>
        {tasks.map((task) => (
          <TaskCard
            key={task.title}
            title={task.title}
            description={task.description}
            dueDate={task.dueDate}
            statusColor={task.statusColor}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskDashboard;
