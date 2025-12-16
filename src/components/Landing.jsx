import data from "../data/landing.json";
import "./landing.css";

function Landing() {
  return (
    <div className="landing">
      <section className="banner" style={{ background: data.banner.bgColor }}>
        <h1>{data.banner.title}</h1>
        <p>{data.banner.subtitle}</p>
        <button>{data.banner.button}</button>
      </section>

      <section className="features">
        <h2>Our Features</h2>

        <div className="feature-list">
          {data.features.map((item, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pricing">
        <h2>Pricing Plans</h2>

        <div className="pricing-list">
          {data.pricing.map((price, index) => (
            <div className="pricing-card" key={index}>
              <h3>{price.plan}</h3>
              <h2>{price.price}</h2>
              <p>{price.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">{data.footer.text}</footer>
    </div>
  );
}

export default Landing;
