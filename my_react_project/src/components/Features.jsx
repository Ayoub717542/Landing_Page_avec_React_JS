function Features(){
  const features = [
    {
      icon: <FaRocket />,
      title: "Fast Performance",
      description: "Optimized and responsive experience for every device."
    },
    {
      icon: <FaMobileAlt />,
      title: "Responsive Design",
      description: "Looks great on desktop, tablet and mobile."
    },
    {
      icon: <FaPaintBrush />,
      title: "Modern UI",
      description: "Clean and beautiful interface for users."
    }
  ];

  return (
    <section className="features">
      <h2>Features</h2>

      <div className="cards">
        {features.map((item, index) => (
          <div className="card" key={index}>
            <div className="icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
);}
export default Features