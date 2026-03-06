function Home() {

  const showMessage = () => {
    alert("Thank you for showing interest! 😊");
  };

  return (
    <section id="home" className="section">
              <img src="https://i.pinimg.com/736x/19/f8/bc/19f8bc3ba724255543dd45289d0e11fc.jpg" height="200px" width="300px"/>

      <h1>Hello, I'm <span> Gayathri </span></h1>
      <p>Full Stack Developer | Student</p>


      <button onClick={showMessage}>Hire Me</button>
    </section>
  );
}

export default Home;