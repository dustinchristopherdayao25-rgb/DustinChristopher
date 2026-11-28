import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>

      <div className="about-box">
        <p>
          Hi, I'm Dustin. I am 20 years old and a 2nd year BSIT student
          from section 2D.
        </p>

        <ul>
          <li><b>Name:</b> Dustin Christopher Dayao</li>
          <li><b>Course:</b> BSIT 2D</li>
          <li><b>Year:</b> 2nd Year</li>
          <li><b>Age:</b> 20</li>
        </ul>
      </div>
    </section>
  );
}

export default About;