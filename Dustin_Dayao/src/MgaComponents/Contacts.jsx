import "./Contacts.css";

function Contacts() {
  return (
    <section id="contacts" className="contacts">
      <h2>Contacts</h2>

      <div className="contact-list">
        <div className="contact">
          <h3>Phone</h3>
         09055428364
        </div>

        <div className="contact">
          <h3>Email</h3>
          <a href="mailto:dustinchristopher.dayao@cvsu.edu.ph">
            dustinchristopher.dayao@cvsu.edu.ph
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contacts;