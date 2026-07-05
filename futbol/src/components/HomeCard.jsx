function HomeCard({ titulo, total }) {
  return (
    <div className="card border-0 shadow-lg h-100 home-card">
      <div className="card-body text-center p-4">
        <h1 className="display-5 semi-bold ">{total}</h1>

        <h5 className="fw-semibold mt-3">{titulo}</h5>
      </div>
    </div>
  );
}

export default HomeCard;
