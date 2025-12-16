import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const API_URL = 'https://api.restful-api.dev/objects';

export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [object, setObject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then(res => res.json())
      .then(data => {
        setObject(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleDelete = () => {
    if (!window.confirm('Удалить это устройство?')) return;

    setDeleting(true);
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(() => navigate('/'))
      .catch(() => setDeleting(false));
  };

  if (loading) return <div className="text-center mt-5">Загрузка...</div>;

  if (!object || object.error) {
    return (
      <div className="container mt-5 text-center">
        <h4>Устройство не найдено</h4>
        <Link to="/" className="btn btn-secondary mt-3">
          Назад
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <Link to="/" className="btn btn-link mb-3">← Назад</Link>

      <div className="card shadow border-0">
        <div className="card-body">
          <h3 className="fw-bold mb-3">{object.name}</h3>

          {object.data ? (
            <div className="row">
              {Object.entries(object.data).map(([key, value]) => (
                <div className="col-md-6 mb-3" key={key}>
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted">{key}</small>
                    <div className="fw-semibold">{String(value)}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>Нет данных</p>
          )}

          <button
            className="btn btn-danger mt-4"
            onClick={handleDelete}
            disabled={deleting}
          >
            🗑 Удалить устройство
          </button>
        </div>
      </div>
    </div>
  );
}
