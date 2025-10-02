import React from 'react';
import Sidebar from './components/Sidebar';
import TaskDashboard from './components/TaskDashboard';

const App: React.FC = () => {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <TaskDashboard />
      </div>
    </div>
  );
};

export default App;
