import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = 'https://api.restful-api.dev/objects';

export default function ListPage() {
  const [objects, setObjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    setLoading(true);
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setObjects(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Список устройств</h2>
        <button className="btn btn-outline-primary" onClick={loadData}>
          🔄 Обновить
        </button>
      </div>

      {loading && <p>Загрузка...</p>}

      <div className="row">
        {objects.map(item => (
          <div className="col-md-4 mb-4" key={item.id}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="fw-bold">{item.name}</h5>

                {item.data && (
                  <p className="text-muted small">
                    {Object.keys(item.data).slice(0, 2).join(', ')}
                  </p>
                )}

                <Link
                  to={`/objects/${item.id}`}
                  className="btn btn-primary w-100"
                >
                  Подробнее
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
