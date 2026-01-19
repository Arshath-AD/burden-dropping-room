import React from 'react';
import Layout from './components/Layout';
import { TaskProvider } from './context/TaskContext';

function App() {
  return (
    <TaskProvider>
      <Layout />
    </TaskProvider>
  );
}

export default App;
