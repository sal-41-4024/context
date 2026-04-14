import { useState, useEffect } from 'react';

function List({ onSelect }) {
  const [usersList, setUsers] = useState([]);
  const [loadingList, setLoading] = useState(false);
  const [errorList, setError] = useState(null);
  const [activeUserId, setActiveUserId] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch('https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json')
      .then(res => {
        if (!res.ok) throw new Error('Ошибка загрузки');
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loadingList) return <div>Загрузка</div>;
  if (errorList) return <div>Ошибка: {errorList}</div>;

  return (
    <ul className='user-list'>
      {usersList.map(user => (
        <li 
          className={`user-element ${activeUserId === user.id ? 'active' : ''}`}
          key={user.id}
          onClick={
            () => {
              onSelect(user.id ? user : null);
              setActiveUserId(user.id);
            }
        }
        >
          {user && user.name}
        </li>
      ))}
    </ul>
  );
}

export default List;