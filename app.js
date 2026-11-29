(() => {
  let docs = {};
  let activeDoc = "aviso";

  function buildDocs() {
    const d = {
      nombre: document.getElementById("f-nombre").value.trim(),
      nif: document.getElementById("f-nif").value.trim(),
      dir: document.getElementById("f-dir").value.trim(),
      email: document.getElementById("f-email").value.trim(),
      web: document.getElementById("f-web").value.trim(),
      url: document.getElementById("f-url").value.trim(),
      tipo: document.getElementById("f-tipo").value,
      ga: document.getElementById("f-ga").value,
      afil: document.getElementById("f-afil").value,
      pago: document.getElementById("f-pago").value,
    };

    const afilTxt = d.afil === "si" ? "\n\nEn calidad de Afiliado de Amazon y otras redes, el titular obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables." : "";

    docs.aviso = `# Aviso Legal (${d.web})\n\nEn cumplimiento del artículo 10 de la Ley 34/2002 (LSSI-CE), se informa:\n- Titular: ${d.nombre}\n- NIF/CIF: ${d.nif}\n- Domicilio: ${d.dir}\n- Correo electrónico: ${d.email}\n- Sitio web: ${d.url}${afilTxt}`;

    docs.privacidad = `# Política de Privacidad (RGPD / LOPDGDD)\n\nResponsable del tratamiento: ${d.nombre} (${d.nif}), con dirección en ${d.dir} y contacto ${d.email}.\n\nFinalidad: Atender consultas, gestionar pedidos (${d.tipo}) y cumplir obligaciones legales en España.\nDerechos: Puedes ejercer acceso, rectificación, supresión y oposición escribiendo a ${d.email}.`;

    docs.cookies = `# Política de Cookies\n\nEl sitio ${d.url} utiliza cookies técnicas necesarias para su funcionamiento.${d.ga === "si" ? " Asimismo, emplea cookies analíticas de medición estadística previo consentimiento del usuario." : " No se instalan cookies publicitarias sin consentimiento."}`;

    docs.condiciones = `# Condiciones Generales de Contratación\n\nTitular: ${d.nombre} (${d.nif}).\nMétodos de pago aceptados: ${d.pago}.\nDerecho de desistimiento: Conforme al Real Decreto Legislativo 1/2007, el consumidor dispone de 14 días naturales salvo en contenidos digitales ya descargados o ejecutados con su consentimiento previo.`;

    document.getElementById("doc-out").value = docs[activeDoc] || "";
  }

  document.querySelectorAll(".step-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".step-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".step-pane").forEach(p => p.classList.add("hidden"));
      document.getElementById(`step-${btn.dataset.step}`).classList.remove("hidden");
    });
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeDoc = btn.dataset.doc;
      document.getElementById("doc-out").value = docs[activeDoc] || "";
    });
  });

  document.getElementById("btn-gen").addEventListener("click", buildDocs);
  document.getElementById("btn-copy-md").addEventListener("click", (e) => {
    navigator.clipboard?.writeText(docs[activeDoc] || "");
    e.target.textContent = "✓ Markdown copiado";
    setTimeout(() => e.target.textContent = "Copiar Markdown", 1300);
  });
  document.getElementById("btn-copy-html").addEventListener("click", (e) => {
    const md = docs[activeDoc] || "";
    const html = md.replace(/^# (.*)$/gm, "<h1>$1</h1>").replace(/\n/g, "<br>\n");
    navigator.clipboard?.writeText(html);
    e.target.textContent = "✓ HTML copiado";
    setTimeout(() => e.target.textContent = "Copiar HTML", 1300);
  });
  document.getElementById("btn-print").addEventListener("click", () => window.print());

  buildDocs();
})();
