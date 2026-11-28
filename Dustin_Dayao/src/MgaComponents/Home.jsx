import PalmTree from "./Palmtree";
import "./Home.css";



const photo = "dayao.jpg";

function Home() {
  return (
    <section id="home" className="home">
      <PalmTree className="palm palm-left" />
      <PalmTree className="palm palm-right" />

      <div className="home-text">
        <h1>Dustin Dayao</h1>
        <p>BS INFORMATION TECHNOLOGY | LOVERBOY | EMO GENGGENG</p>
      </div>

      <div className="home-photo">
        {photo && (
          <img src={import.meta.env.BASE_URL + photo} alt="Dustin Christopher Dayao" />
        )}
      </div>
    </section>
  );
}

export default Home;