/* Funcionamiento de la página. No hace falta cambiar este archivo. */
{
  const C = window.CLUB || {};
  const $ = id => document.getElementById(id);
  document.documentElement.classList.add("js");

  /* ---------- Menú del celular ---------- */
  const menu = $("menu"), abrir = $("abrir-menu");
  const mostrarMenu = si => { menu.classList.toggle("abierto", si); abrir.setAttribute("aria-expanded", si); };
  abrir.addEventListener("click", () => mostrarMenu(!menu.classList.contains("abierto")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) mostrarMenu(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("abierto")) { mostrarMenu(false); abrir.focus(); }
  });

  /* ---------- Hora en Santa Cruz (UTC-4, sin horario de verano) ---------- */
  const ahora = new Date(Date.now() - 4 * 3600e3);   // se lee siempre con getUTC...
  const hoy = ahora.toISOString().slice(0, 10);

  /* ---------- Un día en el club ---------- */
  const PROGRAMA = [
    [8, 8.75, "Movimiento suave", "Para despertar el cuerpo, al ritmo de cada uno. De 8:00 a 8:45.", "hombre", "Hombre mayor haciendo ejercicio"],
    [8.75, 10, "Conversación y amigos", "Juegos, arte y temas que nunca faltan. De 8:45 a 10:00.", "amigos", "Dos hombres mayores riéndose"],
    [10, 10.75, "Pausa con refresco", "Un descanso para compartir la mesa. De 10:00 a 10:45.", "refresco", "Bebida servida en la mesa"],
    [10.75, 12, "Juegos de memoria", "Retos entretenidos para ejercitar la mente. De 10:45 a 12:00.", "ajedrez", "Hombres mayores jugando ajedrez"],
    [12, 14, "Almuerzo y descanso", "Cada uno elige su comida, que se compra aparte. De 12:00 a 14:00.", "almuerzo", "Plato de comida servido"],
    [14, 16.5, "Aprender algo nuevo", "Talleres de memoria, economía de la casa y buena alimentación. De 14:00 a 16:30.", "domino", "Mujeres mayores jugando dominó"],
    [16.5, 17.25, "Otra pausa con refresco", "Tiempo para contar cómo va el día. De 16:30 a 17:15.", "fruta", "Frutas frescas"],
    [17.25, 18, "Estiramiento y a casa", "Un cierre tranquilo, con cosas que contar. De 17:15 a 18:00.", "mujer", "Mujer mayor estirando los brazos"],
    [18, 19, "De vuelta en su casa", "El día terminó. Hoy hay de qué conversar en la cena.", "portada-800", "Una mujer y un hombre mayores abrazados en un jardín"]
  ];
  const decirHora = h => {
    const n = Math.floor(h), doce = n > 12 ? n - 12 : n, media = h % 1 ? ":30" : "";
    const parte = n < 12 ? "de la mañana" : n === 12 ? "del mediodía" : "de la tarde";
    return (doce === 1 ? "Es la 1" : "Son las " + doce) + media + " " + parte + ".";
  };
  const mezclar = (a, b, t) => "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",") + ")";
  const control = $("hora");
  if (control) {
  const escena = $("dia");
  const pintar = () => {
    const h = Number(control.value), x = (h - 8) / 10, y = Math.sin(Math.PI * (0.12 + x * 0.8));
    const acto = PROGRAMA.find(p => h >= p[0] && h < p[1]);
    $("titulo-hora").textContent = decirHora(h);
    $("actividad").textContent = acto[2];
    $("actividad-detalle").textContent = acto[3];
    const foto = $("foto-hora"), ruta = "img/fotos/" + acto[4] + ".jpg";
    if (foto.getAttribute("src") !== ruta) foto.src = ruta;
    foto.alt = acto[5]; foto.className = "f-" + acto[4];
    control.setAttribute("aria-valuetext", decirHora(h) + " " + acto[2]);
    const tarde = Math.max(0, (h - 15) / 3), st = escena.style;
    st.setProperty("--x", x); st.setProperty("--y", y);
    st.setProperty("--cielo", mezclar([190, 232, 246], [255, 205, 150], tarde));
    st.setProperty("--horizonte", mezclar([255, 250, 224], [255, 236, 190], tarde));
    st.setProperty("--luz", h >= 17 ? "#ffd75e" : "#cdeaf2");
  };
  const dia = ahora.getUTCDay(), horaReal = Math.floor((ahora.getUTCHours() + ahora.getUTCMinutes() / 60) * 2) / 2;
  control.value = C.estado === "abierto" && dia >= 1 && dia <= 5 && horaReal >= 8 && horaReal < 18 ? horaReal : 15;
  control.addEventListener("input", pintar);
  pintar();
  }

  /* ---------- WhatsApp ---------- */
  const numero = String(C.whatsapp || "").replace(/\D/g, "");
  const hayNumero = /^591\d{8}$/.test(numero);
  const enlace = texto => "https://wa.me/" + numero + "?text=" + encodeURIComponent(texto);
  /* Botones de WhatsApp siempre visibles: solo si hay un número en configuracion.js. */
  if (hayNumero) document.querySelectorAll("[data-whatsapp]").forEach(a => {
    a.href = enlace("Hola, vi la página de Vivir Bien y quisiera más información.");
    const n = a.querySelector("[data-numero]");
    if (n) n.textContent = "\u00a0" + numero.slice(3, 6) + " " + numero.slice(6);
    a.hidden = false;
  });
  /* La barra de reservar aparece en el celular después de la portada y se esconde al llegar al formulario. */
  const barra = $("barra");
  if (barra) {
    const revisar = () => {
      barra.hidden = $("inicio").getBoundingClientRect().bottom > 80 || $("visita").getBoundingClientRect().top < innerHeight - 120;
    };
    addEventListener("scroll", revisar, { passive: true });
    addEventListener("resize", revisar);
    revisar();
  }

  /* ---------- Formulario: guarda la solicitud en la hoja del club ---------- */
  const formulario = $("formulario");
  if (formulario) {
    const hoja = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(C.hojaDeDatos || "") ? C.hojaDeDatos : "";
    const motivo = $("motivo"), aviso = $("aviso"), boton = $("enviar"), seguir = $("seguir-wa");
    const ajustar = () => { $("solo-visita").hidden = motivo.value !== "Una visita gratuita"; };
    motivo.addEventListener("change", ajustar);
    document.querySelectorAll("[data-motivo], a[href='#visita']").forEach(a => {
      if (a !== seguir) a.addEventListener("click", () => { motivo.value = a.dataset.motivo || "Una visita gratuita"; ajustar(); });
    });
    ajustar();

    formulario.addEventListener("submit", async e => {
      e.preventDefault();
      const d = new FormData(formulario), v = k => String(d.get(k) || "").trim();
      const cifras = v("celular").replace(/\D/g, "").length;
      seguir.hidden = true;
      if (!v("nombre")) { aviso.textContent = "Escribe tu nombre para continuar."; $("nombre").focus(); return; }
      if (cifras < 7 || cifras > 15) { aviso.textContent = "Revisa tu celular: parece que falta algún número."; $("celular").focus(); return; }
      const visita = motivo.value === "Una visita gratuita";
      if (!visita) { d.delete("dia"); d.delete("gusto"); }
      if (hayNumero) seguir.href = enlace(`Hola, soy ${v("nombre")}. Motivo: ${v("motivo")}. Es para ${v("quien")}.` + (visita ? ` Día: ${v("dia")}.` : "") + (visita && v("gusto") ? ` Le gusta: ${v("gusto")}.` : ""));

      let guardado = false;
      if (hoja) {
        boton.disabled = true; aviso.textContent = "Enviando…";
        const corte = new AbortController(), reloj = setTimeout(() => corte.abort(), 25000);
        try {
          const r = await fetch(hoja, { method: "POST", body: new URLSearchParams(d), signal: corte.signal });
          guardado = (await r.json()).ok === true;
        } catch (error) { /* sin conexión o sin respuesta: se avisa abajo */ }
        clearTimeout(reloj); boton.disabled = false;
      }
      if (guardado) {
        aviso.textContent = `¡Gracias, ${v("nombre")}! Recibimos tu solicitud y te escribiremos al ${v("celular")}.`;
        formulario.reset(); ajustar();
      } else aviso.textContent = hayNumero ? "No pudimos guardar tu solicitud. Puedes enviarla por WhatsApp."
        : hoja ? "No pudimos confirmar tu solicitud. Revisa tu conexión e inténtalo de nuevo." : "Todavía estamos activando el formulario. Por favor, vuelve a intentarlo en unos días.";
      seguir.hidden = !hayNumero;
    });
  }

  /* ---------- Secciones que se muestran o se ocultan ---------- */
  document.querySelectorAll("[data-si]").forEach(el => { el.hidden = !C[el.dataset.si]; if (el.tagName === "OPTION") el.disabled = el.hidden; });

  document.querySelectorAll("[data-estado]").forEach(el => { el.hidden = el.dataset.estado !== (C.estado === "abierto" ? "abierto" : "antes"); if (el.tagName === "OPTION") el.disabled = el.hidden; });

  if ($("ir-consejos") && !C.mostrarConsejos && !C.mostrarTradicion) $("ir-consejos").hidden = true;

  /* ---------- Equipo: solo las personas que aceptaron aparecer ---------- */
  if ($("equipo")) (C.equipo || []).filter(p => p.nombre).forEach(p => {
    const li = document.createElement("li");
    if (p.foto) { const i = document.createElement("img"); i.src = "img/equipo/" + p.foto; i.alt = "Foto de " + p.nombre; i.loading = "lazy"; li.append(i); }
    const b = document.createElement("b"); b.textContent = p.nombre; li.append(b, p.profesion || "");
    $("equipo").append(li); $("equipo").hidden = false;
  });

  /* ---------- Fechas de las charlas ---------- */
  const proximas = (C.charlas || []).filter(c => /^\d{4}-\d\d-\d\d$/.test(c.fecha) && c.fecha >= hoy)
    .sort((a, b) => a.fecha.localeCompare(b.fecha)).slice(0, 4);
  if (proximas.length && $("fechas")) {
    proximas.forEach(c => {
      const li = document.createElement("li"), b = document.createElement("b");
      const f = new Date(c.fecha + "T12:00:00Z").toLocaleDateString("es-BO", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
      b.textContent = f[0].toUpperCase() + f.slice(1) + ", 18:00";
      li.append(b, c.tema);
      $("fechas").append(li);
    });
    $("fechas").hidden = false;
    $("sin-fechas").hidden = true;
  }

  /* ---------- Precios: solo con el club abierto ---------- */
  if (C.estado === "abierto" && $("lista-precios")) {
    const s = document.createElement("script");
    s.src = "precios.js";
    s.onload = () => {
      const P = window.PRECIOS;
      P.planes.forEach(p => {
        const li = document.createElement("li");
        if (p.destacado) li.className = "destacado";
        for (const [et, tx] of [["b", p.nombre], ["strong", p.precio], ["span", p.detalle]]) {
          const n = document.createElement(et); n.textContent = tx; li.append(n);
        }
        $("lista-precios").append(li);
      });
      $("otros-precios").textContent = P.otros;
      $("domicilio-precios").textContent = P.domicilio;
      $("planes-antes").hidden = true;
      $("planes-abierto").hidden = false;
    };
    document.body.append(s);
  }

  /* ---------- Música: suena mientras la persona está en la página ---------- */
  if (C.musica) {
    const leer = (t, k) => { try { return t.getItem(k); } catch (e) { return null; } };
    const guardar = (t, k, v) => { try { t.setItem(k, v); } catch (e) { /* navegación privada */ } };
    const melodia = new Audio(), botonMusica = document.createElement("button");
    let quiere = leer(localStorage, "musica") !== "no";
    melodia.preload = "none"; melodia.loop = true; melodia.volume = 0.35; melodia.src = C.musica;
    /* Al pasar de una página a otra continúa donde iba. */
    const desde = Number(leer(sessionStorage, "musica-segundo")) || 0;
    if (desde) melodia.addEventListener("loadedmetadata", () => { melodia.currentTime = desde; }, { once: true });
    addEventListener("pagehide", () => { if (melodia.currentTime) guardar(sessionStorage, "musica-segundo", melodia.currentTime); });

    botonMusica.type = "button"; botonMusica.id = "musica"; botonMusica.className = "musica";
    const rotular = () => { botonMusica.textContent = melodia.paused ? "♪ Poner música" : "♪ Quitar música"; };
    ["play", "pause", "error"].forEach(e => melodia.addEventListener(e, rotular));
    rotular();
    document.querySelector(".saltar").after(botonMusica);

    /* Los navegadores suelen impedir el sonido hasta el primer toque: se intenta al entrar y, si no se puede, con ese toque. */
    const primerToque = e => { if (!e.target.closest || !e.target.closest("#musica")) sonar(); };
    const dejarDeEsperar = () => ["click", "keydown"].forEach(t => document.removeEventListener(t, primerToque));
    const sonar = () => { if (quiere && !document.hidden) melodia.play().then(dejarDeEsperar, () => {}); };
    if (quiere) { ["click", "keydown"].forEach(t => document.addEventListener(t, primerToque)); sonar(); }

    botonMusica.addEventListener("click", () => {
      quiere = melodia.paused;
      guardar(localStorage, "musica", quiere ? "si" : "no");
      if (quiere) sonar(); else { dejarDeEsperar(); melodia.pause(); }
    });
    /* Se detiene si la persona cambia de pestaña o bloquea el celular, y sigue cuando vuelve. */
    let sonaba = false;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { sonaba = !melodia.paused; melodia.pause(); } else if (sonaba) sonar();
    });
  }

  /* ---------- Redes ---------- */
  for (const [clave, nombre] of [["facebook", "Facebook"], ["instagram", "Instagram"], ["tiktok", "TikTok"]]) {
    if (!/^https:\/\//.test(C[clave] || "")) continue;
    const a = document.createElement("a");
    a.href = C[clave]; a.textContent = nombre; a.target = "_blank"; a.rel = "noopener";
    $("redes").append(a);
  }
}
