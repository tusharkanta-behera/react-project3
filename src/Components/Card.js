const Card = (Props) => {
  return (
    <>
      <div className="col-md-3 m-6">
        <div className="card shadow-lg bg-secondary mb-5 rounded">
          <img src={Props.img} alt="" />
          <div className="card-body">
            <h5 className="card-title">{Props.title}</h5>
            <p className="card-text">{Props.description}</p>
            <a href={Props.link} className="btn btn-primary">
              Check Here
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
export default Card;
