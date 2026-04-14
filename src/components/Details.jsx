import { useState, useEffect, useRef } from 'react';

function Details({ info }) {
  const [userData, setUserData] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [errorDetails, setError] = useState(null);
  const prevIdRef = useRef(null);

  useEffect(() => {
    if (!info || info.id === prevIdRef.current) return;
    prevIdRef.current = info.id;
    setUserData(null);
    setError(null);
    setLoadingDetails(true);
    fetch(`https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${info.id}.json`)
      .then(res => {
        if (!res.ok) throw new Error('Ошибка загрузки данных');
        return res.json();
      })
      .then(data => {
        setUserData(data);
        setLoadingDetails(false);
      })
      .catch(err => {
        setError(err.message);
        setLoadingDetails(false);
      });
  }, [info]);

  return (
    <div className='details'>
      {loadingDetails && <div>Загрузка</div>}
      {errorDetails && <div>Ошибка: {error}</div>}
      {userData && (
        <div>
          <img src={userData.avatar} />
          <p>{userData.name}</p>
          <p>City: {userData.details.city}</p>
          <p>Company: {userData.details.company}</p>
          <p>Position: {userData.details.position}</p>
        </div>
      )}
    </div>
  );
}

export default Details;