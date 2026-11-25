import whatsappImg from "../assets/whatsapp.png";

export function WhatsappButton() {
  return (
    <nav className="sticky">
      <div className="fixed bottom-0 right-0">
        <a
          href="https://wa.me/+584127340992?text=Buen día, estoy solicitando información"
          target="_blank"
        >
          <img src={whatsappImg} alt="Whatsapp" className="size-12 m-3" />
        </a>
      </div>
    </nav>
  );
}
