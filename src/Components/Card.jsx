import "../Components/Card.css";

export function Card() {
  return (
    <div className="card-container">
      <div className="logo">
        <img
          src="https://www.citypng.com/public/uploads/preview/official-hq-amazon-a-letter-symbol-logo-icon-70175169479214184uavt0v1m.png"
          alt="logo"
        />
        <div className="save">
          <h6>Save</h6>
          <img
            src="https://i.pinimg.com/736x/07/07/c7/0707c7cbf51159718d7596abb19f0562.jpg"
            alt="save"
          />
        </div>
      </div>

      <div className="mid-content">
        <h2>
          Amazon <span className="days">5 days ago</span>
        </h2>
        <h3>Graphic Designer</h3>
        <div className="button">
          <button>Part-Time</button>
          <button>Flexible-Time</button>
        </div>
      </div>

      <div className="lower-content">
        <div className="salary">
          <div className="price">$150-220k</div>
          <div className="location">Mumbai India</div>
        </div>
        <div>
          <button className="apply-btn">Apply</button>
        </div>
      </div>
    </div>
  );
}
