import Swal from "sweetalert2";

export function Contacto() {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "6b0755ff-8807-4cb8-ac43-586512582587");
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      Swal.fire({
        title: "Confirmado!",
        text: "Mensaje Enviado!",
        icon: "success",
      });
    }
  };

  return (
    <section className="contact text-black flex flex-col md:flex-row max-md:items-center md:justify-center p-5 gap-10 bg-slate-100">
      <form onSubmit={onSubmit} className="font-semibold">
        <h2 className="text-3xl md:text-5xl font-semibold">
          Envíanos tu mensaje!
        </h2>
        <div className="input-box flex flex-col py-3">
          <div className="flex">
            <label id="name">Nombre </label>
            <p className="text-red-500 text-lg">*</p>
          </div>
          <input
            type="text"
            className="field border-2 bg-white border-gray-400 w-auto"
            placeholder=""
            name="name"
            aria-labelledby="name"
            required
          />
        </div>
        <div className="input-box flex flex-col py-3">
          <div className="flex">
            <label id="email">Dirección de Email</label>
            <p className="text-red-500 text-lg">*</p>
          </div>
          <input
            type="email"
            className="field border-2 bg-white border-gray-400"
            placeholder=""
            name="email"
            aria-labelledby="email"
            required
          />
        </div>
        <div className="input-box flex flex-col py-3">
          <div className="flex">
            <label id="phone-number">Número de Teléfono</label>
            <p className="text-red-500 text-lg">*</p>
          </div>
          <input
            type="text"
            className="field border-2 bg-white border-gray-400"
            placeholder=""
            name="phone Number"
            aria-labelledby="phone-number"
            required
          />
        </div>
        <div className="input-box flex flex-col py-3">
          <div className="flex">
            <label id="msg">Mensaje</label>
            <p className="text-red-500 text-lg">*</p>
          </div>
          <textarea
            className="resize-none border-2 bg-white border-gray-400"
            name="message"
            placeholder=""
            aria-labelledby="msg"
            required
          />
        </div>
        <div className="flex justify-center">
          <button
            className="h-auto w-auto px-6 py-3 rounded-xl mb-5 text-white hover:font-bold duration-200 hover:bg-slate-800 bg-[#AE0F26] hover:scale-110"
            type="submit"
          >
            Enviar Mensaje
          </button>
        </div>
      </form>
      <div className="flex flex-col items-center ">
        <h2 className="text-3xl md:text-5xl font-semibold">Información</h2>
        <ul className="list-inside md:text-center">
          <li className="py-3">
            <h3 className="text-xl md: md:text-2xl font-semibold pb-1">
              Ubicación
            </h3>
            <p className="md:text-lg">
              Urb. Industrial. El Recreo, 1era. Av. c/c “D”, Parcela I-186,
              Galpón No. 87-261.{" "}
            </p>
            <p> Flor Amarillo. Valencia – Edo. Carabobo Venezuela</p>
          </li>
          <li className="py-3">
            <h3 className="text-xl md:text-2xl font-semibold pb-1">Teléfono</h3>
            <p className="md:text-lg">(0241) 833-6097</p>
          </li>
          <li className="py-3">
            <h3 className="text-xl md:text-2xl font-semibold pb-1">Email</h3>
            <p className="md:text-lg">info@vencatalyst.com.ve</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
