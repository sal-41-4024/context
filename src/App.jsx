import { useState } from 'react';
import List from './components/List';
import Details from './components/Details';
import './App.css';

function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className='list-container'>
      <List onSelect={setSelectedUser} />
      <Details info={selectedUser} />
    </div>
  );
}

export default App;