import heroBg from "../assets/bg.jpg";
function Hero(){
    return(
    <section id="hero" className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
<div  className="hero-text">
        <h1>
          Data to enrich your <br />
          online business
        </h1>
        <p>
          Create fast, responsive and beautiful landing pages
          using React JS.
        </p>

        <div className="hero-buttons">
          <button>Get Started</button>
          <a href="/">Learn more →</a>
        </div>
</div>

    </section>
    )
}
export default Hero