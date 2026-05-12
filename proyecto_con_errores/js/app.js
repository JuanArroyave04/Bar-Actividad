const nombreBar = "Origen Bar de Autor";

const getById = (id) => document.getElementById(id);

const siteHeader = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navPanel = document.querySelector(".nav-panel");
const navLinks = document.querySelectorAll(".nav-links a");
const year = getById("year");
const form = getById("reservationForm");
const mensaje = getById("mensajeReserva");
const fechaInput = getById("fecha");
const horaInput = getById("hora");

if (year) {
  year.textContent = new Date().getFullYear();
}

const toggleScrolledHeader = () => {
  if (!siteHeader) {
    return;
  }

  siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
};

toggleScrolledHeader();
window.addEventListener("scroll", toggleScrolledHeader, { passive: true });

const closeMenu = () => {
  if (!navToggle || !navPanel) {
    return;
  }

  navToggle.setAttribute("aria-expanded", "false");
  navPanel.classList.remove("is-open");
};

if (navToggle && navPanel) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navPanel.classList.toggle("is-open", !isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

function reservarMesa() {
  const reservas = getById("reservas");

  if (!reservas) {
    return;
  }

  reservas.scrollIntoView({ behavior: "smooth", block: "start" });

  const nombreInput = getById("nombre");
  if (nombreInput) {
    window.setTimeout(() => nombreInput.focus(), 350);
  }
}

window.reservarMesa = reservarMesa;

if (fechaInput) {
  const hoy = new Date();
  const yyyy = hoy.getFullYear();
  const mm = String(hoy.getMonth() + 1).padStart(2, "0");
  const dd = String(hoy.getDate()).padStart(2, "0");
  fechaInput.min = `${yyyy}-${mm}-${dd}`;
}

const setFormMessage = (text, type) => {
  if (!mensaje) {
    return;
  }

  mensaje.textContent = text;
  mensaje.classList.remove("is-success", "is-error");

  if (type) {
    mensaje.classList.add(type === "success" ? "is-success" : "is-error");
  }
};

const isValidColombianPhone = (value) => /^3\d{9}$/.test(value);

const isValidDate = (value) => {
  if (!value) {
    return false;
  }

  const selectedDate = new Date(`${value}T00:00:00`);
  if (Number.isNaN(selectedDate.getTime())) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selectedDate >= today;
};

const isValidTime = (value) => {
  if (!value) {
    return false;
  }

  return value >= "18:00" && value <= "23:30";
};

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombreInput = getById("nombre");
    const telefonoInput = getById("telefono");
    const personasInput = getById("personas");
    const fechaReservaInput = getById("fecha");
    const horaReservaInput = getById("hora");

    if (!nombreInput || !telefonoInput || !personasInput || !fechaReservaInput || !horaReservaInput) {
      setFormMessage("No fue posible completar la reserva. Revisa la estructura del formulario.", "error");
      return;
    }

    const nombre = nombreInput.value.trim();
    const telefono = telefonoInput.value.trim();
    const personas = Number(personasInput.value);
    const fecha = fechaReservaInput.value;
    const hora = horaReservaInput.value;

    if (nombre.length < 3 || !/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(nombre)) {
      setFormMessage("Ingresa un nombre completo valido.", "error");
      nombreInput.focus();
      return;
    }

    if (!isValidColombianPhone(telefono)) {
      setFormMessage("Escribe un telefono colombiano valido de 10 digitos que inicie por 3.", "error");
      telefonoInput.focus();
      return;
    }

    if (!Number.isInteger(personas) || personas < 1 || personas > 8) {
      setFormMessage("Selecciona una reserva entre 1 y 8 personas.", "error");
      personasInput.focus();
      return;
    }

    if (!isValidDate(fecha)) {
      setFormMessage("Elige una fecha valida a partir de hoy.", "error");
      fechaReservaInput.focus();
      return;
    }

    if (!isValidTime(hora)) {
      setFormMessage("Selecciona una hora entre 18:00 y 23:30.", "error");
      horaReservaInput.focus();
      return;
    }

    setFormMessage(
      `Reserva confirmada en ${nombreBar} para ${nombre}, ${personas} persona(s), el ${fecha} a las ${hora}. Te contactaremos al ${telefono}.`,
      "success"
    );

    form.reset();
  });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealElements.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
