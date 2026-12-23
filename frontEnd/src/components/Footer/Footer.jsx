import "./Footer.scss";

const anioActual = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>EntreParticulares</strong> · Compra, vende y alquila entre particulares. Sin comisiones.
      </p>
      <p className="footer__nota">Proyecto final Full Stack · {anioActual}</p>
    </footer>
  );
}

export default Footer;
