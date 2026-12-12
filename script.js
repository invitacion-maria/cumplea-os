function mostrarFormulario() {

  document.getElementById("formulario").style.display = "block";

  document.getElementById("gracias").innerHTML = "";

  const botones =
    document.querySelectorAll(".confirmacion > button");

  botones.forEach((boton) => {
    boton.style.display = "none";
  });

}

function mostrarPopup(titulo, mensaje) {

document.getElementById("popupTitulo").innerHTML = titulo;

document.getElementById("popupTexto").innerHTML = mensaje;

document.getElementById("popup").style.display = "block";

document.getElementById("velo").style.display = "block";

}

function cerrarPopup() {

document.getElementById("popup").style.display = "none";

document.getElementById("velo").style.display = "none";

}

function noAsiste() {

document.getElementById("formulario").style.display = "none";

mostrarPopup(
"💛 Gracias por avisarnos",
"Te entendemos y esperamos verte pronto."
);

}
/* Si el sistema de confirmaciones aún no termina de cargar */
window.confirmarAsistencia = function () {
  mostrarPopup("Un momento", "Estamos conectando, intenta de nuevo en unos segundos.");
};

function reproducirMusica() {
  const musica = document.getElementById("musica");
  musica.play();
}
function controlarMusica() {
  const musica = document.getElementById("musica");
  if (musica.paused) { musica.play().catch(() => {}); } else { musica.pause(); }
}

/* =========================
   DECORACIÓN (abejas, margaritas, destellos, entrada suave)
========================= */
(function () {
  const musica = document.getElementById("musica");

  document.querySelectorAll("[data-flor]").forEach((el) => {
    const n = +el.dataset.flor || 12;
    let p = "";
    for (let i = 0; i < n; i++) p += `<ellipse cx="50" cy="19" rx="8" ry="17" transform="rotate(${(i * 360) / n} 50 50)"/>`;
    el.innerHTML = `<svg viewBox="0 0 100 100"><g class="petalos">${p}</g><circle class="centro" cx="50" cy="50" r="13"/></svg>`;
  });

  document.querySelectorAll("[data-abeja]").forEach((el, k) => {
    el.innerHTML = `<span class="abeja" style="animation-delay:${-k * 0.7}s"><svg viewBox="0 0 72 60"><defs><clipPath id="cb${k}"><ellipse cx="36" cy="36" rx="20" ry="14"/></clipPath></defs>
<g class="ala"><ellipse cx="30" cy="17" rx="11" ry="8" transform="rotate(-25 30 17)" fill="#fff" fill-opacity=".9" stroke="#BFE3F5"/></g>
<g class="ala" style="animation-delay:-.1s"><ellipse cx="43" cy="17" rx="10" ry="7" transform="rotate(18 43 17)" fill="#fff" fill-opacity=".9" stroke="#BFE3F5"/></g>
<path d="M17 36l-6 2 6 2z" fill="#5A3A1A"/><ellipse cx="36" cy="36" rx="20" ry="14" fill="#FFD54A" stroke="#E2A21A" stroke-width="1.5"/>
<g clip-path="url(#cb${k})" fill="#5A3A1A"><rect x="26" y="20" width="6" height="32"/><rect x="38" y="20" width="6" height="32"/></g>
<circle cx="57" cy="34" r="11" fill="#FFD54A" stroke="#E2A21A" stroke-width="1.5"/><circle cx="60" cy="32" r="2.3" fill="#3B2412"/><circle cx="62" cy="39" r="2.6" fill="#FF9FB4" opacity=".8"/>
<path d="M56 39q3 2.5 6 0M54 24q-2-8-6-9M61 24q1-8 5-10" fill="none" stroke="#3B2412" stroke-width="1.4" stroke-linecap="round"/></svg></span>`;
  });

  const hero = document.querySelector(".hero");
  ["✦", "♥", "✧", "♥", "✦", "✧", "♥", "✦"].forEach((c, i) => {
    const e = document.createElement("i");
    e.className = "chispa";
    e.textContent = c;
    e.style.cssText = `left:${8 + ((i * 37) % 84)}%;top:${14 + ((i * 53) % 66)}%;font-size:${12 + (i % 3) * 6}px;animation-delay:${-i * 0.8}s`;
    e.setAttribute("aria-hidden", "true");
    hero.appendChild(e);
  });

  /* Pausa animaciones de lo que no se ve (portada y pie) para aligerar el celular */
  const pausa = new IntersectionObserver((es) => es.forEach((x) => x.target.classList.toggle("fuera", !x.isIntersecting)), { rootMargin: "80px" });
  document.querySelectorAll(".hero, .pie").forEach((el) => pausa.observe(el));

  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("visible"); io.unobserve(x.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
