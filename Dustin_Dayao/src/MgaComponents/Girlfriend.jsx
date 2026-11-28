import "./Girlfriend.css";


const photo = "gfNiDayao.jpg";


const name = "Hazel  Alcantara(zei)";
const caption = "My favorite person.";

function Girlfriend() {
  return (
    <section id="girlfriend" className="girlfriend">
      <h2>My Girlfriend</h2>

      <div className="my-gf-card">
        <div className="my-gf-photo">
          {photo && <img src={import.meta.env.BASE_URL + photo} alt={name} />}
        </div>
        <h3>{name}</h3>
        <p>{caption}</p>
      </div>
    </section>
  );
}

export default Girlfriend;