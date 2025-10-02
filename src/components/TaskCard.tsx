import React from 'react';
import styles from './TaskCard.module.css';
import { Clock } from 'lucide-react';

type TaskCardProps = {
  title: string;
  description: string;
  dueDate: string;
  statusColor: 'green' | 'yellow' | 'red';
  completed?: boolean;
};

const TaskCard: React.FC<TaskCardProps> = ({ title, description, dueDate, statusColor, completed = false }) => {
  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <div className={`${styles.statusBar} ${styles[statusColor]}`} />
        <div className={styles.text}>
          <h3 className={`${styles.title} ${completed ? styles.completed : ''}`}>{title}</h3>
          <p className={styles.description}>{description}</p>
        </div>
        <div className={styles.date}>
          <Clock className={styles.clockIcon} size={14} strokeWidth={2} />
          {dueDate}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
