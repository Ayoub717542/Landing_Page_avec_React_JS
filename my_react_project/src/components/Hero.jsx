import heroImg from "../assets/heroImg.jpg";
function Hero(){
    return(
    <section className="hero">
<div className="hero-text">
    <h1>Build Modern Websites Easily</h1>
     <p> Create fast, responsive and beautiful landing pages using React JS.  </p>
     <button className="hero-btn">
          Get Started
     </button>
</div>
<div className="hero-img">
    <img src={heroImg} alt="hero image" />
</div>
    </section>
    )
}
export default Hero