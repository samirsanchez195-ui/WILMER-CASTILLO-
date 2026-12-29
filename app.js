document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme Toggle
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("warroom_theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeBtn) themeBtn.textContent = "☀️ Modo Claro";
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      localStorage.setItem("warroom_theme", isDark ? "dark" : "light");
      themeBtn.textContent = isDark ? "☀️ Modo Claro" : "🌙 Modo Oscuro";
    });
  }

  // 2. Mobile Sidebar Toggle
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  // Close sidebar on nav click (mobile)
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 820 && sidebar) {
        sidebar.classList.remove("open");
      }
    });
  });

  // 3. ScrollSpy for Sidebar
  const sections = document.querySelectorAll(".section-block");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((l) => {
            l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-20% 0px -70% 0px" }
  );
  sections.forEach((sec) => observer.observe(sec));

  // 4. Sidebar Quick Search (Filters sections by visibility)
  const searchInput = document.getElementById("globalSearch");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      sections.forEach((sec) => {
        if (!q) {
          sec.style.display = "";
          return;
        }
        const text = sec.innerText.toLowerCase();
        sec.style.display = text.includes(q) ? "" : "none";
      });
    });
  }

  // 5. Image Lightbox Modal
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const modalCaption = document.getElementById("modalCaption");
  const modalClose = document.getElementById("modalClose");

  document.querySelectorAll("[data-zoom-src]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!modal || !modalImg) return;
      modalImg.src = el.getAttribute("data-zoom-src");
      if (modalCaption) {
        modalCaption.textContent = el.getAttribute("data-zoom-caption") || "";
      }
      modal.classList.add("open");
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  // 6. Interactive Map Territory Selector
  const mapPins = document.querySelectorAll(".pin-btn");
  const mapInfoBox = document.getElementById("mapDetailBox");
  const mapData = {
    cabecera: {
      title: "Cabecera municipal de Oporapa",
      badge: "4,5 • Corporate office • Abierto",
      necesidad: "Saneamiento, agua, gestión de residuos y calidad de servicios",
      oportunidad: "Mejoramiento de redes, tratamiento, espacio público y gestión de servicios",
      ficha: "Cabecera: servicios públicos y espacio urbano (4,5 • Corporate office • Abierto)"
    },
    carmen: {
      title: "Vereda El Carmen",
      badge: "5,0 • Housing complex",
      necesidad: "Operación y conexiones del alcantarillado entregado en 2025; acceso vial y educativo (623 estudiantes en 2024)",
      oportunidad: "Evaluación de funcionamiento, mantenimiento y saneamiento integral",
      ficha: "El Carmen: saneamiento y operación (3,7 • Housing society • Abierto)"
    },
    sanroque: {
      title: "San Roque",
      badge: "4,7 • Park • Abierto",
      necesidad: "Transitabilidad, drenajes, acceso a servicios y conectividad",
      oportunidad: "Mantenimiento preventivo y acceso rural",
      ficha: "San Roque: conectividad y mantenimiento vial (4,7 • Housing society)"
    },
    caparrosa: {
      title: "Alto Caparrosa",
      badge: "Zona rural • Matrícula 2024: 63 estudiantes",
      necesidad: "Acceso educativo y conectividad",
      oportunidad: "Fortalecimiento de sede, transporte y conectividad",
      ficha: "Priorización técnica según necesidad, beneficiarios, cierre de brecha y viabilidad"
    },
    resto: {
      title: "Resto de veredas",
      badge: "81,21% población rural proyectada 2025",
      necesidad: "Agua, saneamiento, vías, producción y gestión del riesgo",
      oportunidad: "Inventario de necesidades y proyectos priorizados por evidencia",
      ficha: "Evaluación vereda por vereda sin asumir que una obra de cabecera resuelve todo el territorio"
    }
  };

  mapPins.forEach((btn) => {
    btn.addEventListener("click", () => {
      mapPins.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.getAttribute("data-zone");
      const info = mapData[key];
      if (info && mapInfoBox) {
        mapInfoBox.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <strong>${info.title}</strong>
            <span class="badge badge-navy">${info.badge}</span>
          </div>
          <p style="font-size:0.86rem;margin-bottom:6px;"><strong>Asunto que debe verificarse:</strong> ${info.necesidad}</p>
          <p style="font-size:0.86rem;margin-bottom:6px;"><strong>Oportunidad de desarrollo:</strong> ${info.oportunidad}</p>
          <p style="font-size:0.8rem;color:var(--text-muted);"><strong>Referencia de tablero:</strong> ${info.ficha}</p>
        `;
      }
    });
  });

  // 7. Electoral Participation Calculator (Section 7)
  const inpCenso = document.getElementById("calcCenso");
  const inpSufragantes = document.getElementById("calcSufragantes");
  const inpValidos = document.getElementById("calcValidos");

  const outParticipacion = document.getElementById("outParticipacion");
  const outAbstencion = document.getElementById("outAbstencion");
  const outNoValidos = document.getElementById("outNoValidos");
  const outRatioValidos = document.getElementById("outRatioValidos");

  function updateCalculator() {
    if (!inpCenso || !inpSufragantes || !inpValidos) return;
    const censo = Math.max(1, parseFloat(inpCenso.value) || 0);
    const sufragantes = Math.max(0, parseFloat(inpSufragantes.value) || 0);
    const validos = Math.max(0, Math.min(sufragantes, parseFloat(inpValidos.value) || 0));

    const participacion = (sufragantes / censo) * 100;
    const abstencion = Math.max(0, 100 - participacion);
    const noValidos = Math.max(0, sufragantes - validos);
    const ratioValidos = sufragantes > 0 ? (validos / sufragantes) * 100 : 0;

    outParticipacion.textContent = `${participacion.toFixed(2)}%`;
    outAbstencion.textContent = `${abstencion.toFixed(2)}%`;
    outNoValidos.textContent = noValidos.toLocaleString("es-CO");
    outRatioValidos.textContent = `${ratioValidos.toFixed(2)}%`;
  }

  [inpCenso, inpSufragantes, inpValidos].forEach((inp) => {
    if (inp) inp.addEventListener("input", updateCalculator);
  });

  const btnResetCalc = document.getElementById("btnResetCalc");
  if (btnResetCalc) {
    btnResetCalc.addEventListener("click", () => {
      inpCenso.value = 7200;
      inpSufragantes.value = 5000;
      inpValidos.value = 4800;
      updateCalculator();
    });
  }

  const btnCenso2023 = document.getElementById("btnCenso2023");
  if (btnCenso2023) {
    btnCenso2023.addEventListener("click", () => {
      inpCenso.value = 8797;
      inpSufragantes.value = 5000;
      inpValidos.value = 4800;
      updateCalculator();
    });
  }

  // 8. Master KPI Table Filter (Section 10)
  const kpiSearch = document.getElementById("kpiTableSearch");
  const kpiRows = document.querySelectorAll("#masterKpiTable tbody tr");
  if (kpiSearch) {
    kpiSearch.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      kpiRows.forEach((row) => {
        row.style.display = row.innerText.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }

  // 9. 90-Day Control Board Checklist (12 activities)
  const checklistItems = document.querySelectorAll(".checklist-item");
  const progressBar = document.getElementById("checklistProgressBar");
  const progressPct = document.getElementById("checklistPct");
  const progressCount = document.getElementById("checklistCount");
  const btnResetChecklist = document.getElementById("btnResetChecklist");

  const STORAGE_KEY_90D = "warroom_oporapa_90d_v1";
  let savedChecks = JSON.parse(localStorage.getItem(STORAGE_KEY_90D) || "[]");

  function renderChecklist() {
    let doneCount = 0;
    checklistItems.forEach((item, idx) => {
      const cb = item.querySelector("input[type='checkbox']");
      const isChecked = savedChecks.includes(idx);
      cb.checked = isChecked;
      item.classList.toggle("completed", isChecked);
      if (isChecked) doneCount++;
    });
    const total = checklistItems.length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (progressPct) progressPct.textContent = `${pct}%`;
    if (progressCount) progressCount.textContent = `${doneCount} de ${total} actividades marcadas como realizadas`;
  }

  checklistItems.forEach((item, idx) => {
    const cb = item.querySelector("input[type='checkbox']");
    item.addEventListener("click", (e) => {
      if (e.target !== cb) cb.checked = !cb.checked;
      if (cb.checked) {
        if (!savedChecks.includes(idx)) savedChecks.push(idx);
      } else {
        savedChecks = savedChecks.filter((i) => i !== idx);
      }
      localStorage.setItem(STORAGE_KEY_90D, JSON.stringify(savedChecks));
      renderChecklist();
    });
  });

  if (btnResetChecklist) {
    btnResetChecklist.addEventListener("click", () => {
      savedChecks = [];
      localStorage.removeItem(STORAGE_KEY_90D);
      renderChecklist();
    });
  }
  renderChecklist();

  // 10. Interactive Territorial Visit Ficha Form
  const fichaForm = document.getElementById("fichaVisitaForm");
  const fichaList = document.getElementById("fichaSavedList");
  const STORAGE_KEY_FICHAS = "warroom_oporapa_fichas_v1";
  let savedFichas = JSON.parse(localStorage.getItem(STORAGE_KEY_FICHAS) || "[]");

  function renderFichas() {
    if (!fichaList) return;
    if (savedFichas.length === 0) {
      fichaList.innerHTML = `<p style="font-size:0.84rem;color:var(--text-muted);">No hay fichas registradas en esta sesión local todavía.</p>`;
      return;
    }
    fichaList.innerHTML = savedFichas
      .map(
        (f, i) => `
      <div class="card" style="padding:14px;margin-bottom:10px;background:var(--bg-surface-alt);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong>${f.ubicacion} — ${f.problema}</strong>
          <span class="badge badge-amber">${f.estado}</span>
        </div>
        <p style="font-size:0.82rem;margin-bottom:4px;"><strong>Afectación:</strong> ${f.afectacion} | <strong>Competencia:</strong> ${f.competencia}</p>
        <p style="font-size:0.82rem;margin-bottom:4px;"><strong>Posible solución:</strong> ${f.solucion} | <strong>Costo preliminar:</strong> ${f.costo || "Por calcular"}</p>
        <p style="font-size:0.78rem;color:var(--text-muted);"><strong>Evidencia fotográfica:</strong> ${f.evidencia} <button onclick="deleteFicha(${i})" style="margin-left:10px;color:var(--accent-red);background:none;border:none;cursor:pointer;font-weight:700;">Eliminar</button></p>
      </div>`
      )
      .join("");
  }

  window.deleteFicha = (index) => {
    savedFichas.splice(index, 1);
    localStorage.setItem(STORAGE_KEY_FICHAS, JSON.stringify(savedFichas));
    renderFichas();
  };

  if (fichaForm) {
    fichaForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nueva = {
        problema: document.getElementById("fProblema").value.trim(),
        ubicacion: document.getElementById("fUbicacion").value.trim(),
        afectacion: document.getElementById("fAfectacion").value.trim(),
        evidencia: document.getElementById("fEvidencia").value.trim(),
        competencia: document.getElementById("fCompetencia").value.trim(),
        solucion: document.getElementById("fSolucion").value.trim(),
        costo: document.getElementById("fCosto").value.trim(),
        estado: document.getElementById("fEstado").value
      };
      savedFichas.unshift(nueva);
      localStorage.setItem(STORAGE_KEY_FICHAS, JSON.stringify(savedFichas));
      fichaForm.reset();
      renderFichas();
    });
  }
  renderFichas();

  // 11. Content Plan Filter (90 Days)
  const filterPhase = document.getElementById("filterContentPhase");
  const filterAxis = document.getElementById("filterContentAxis");
  const contentRows = document.querySelectorAll("#contentPlanTable tbody tr");
  const contentCountBadge = document.getElementById("contentCountBadge");

  function applyContentFilter() {
    if (!filterPhase || !filterAxis) return;
    const p = filterPhase.value;
    const a = filterAxis.value;
    let visible = 0;
    contentRows.forEach((row) => {
      const rowPhase = row.getAttribute("data-phase");
      const rowAxis = row.getAttribute("data-axis");
      const matchPhase = p === "all" || rowPhase === p;
      const matchAxis = a === "all" || rowAxis === a;
      const show = matchPhase && matchAxis;
      row.style.display = show ? "" : "none";
      if (show) visible++;
    });
    if (contentCountBadge) {
      contentCountBadge.textContent = `${visible} semana${visible === 1 ? "" : "s"}`;
    }
  }

  if (filterPhase) filterPhase.addEventListener("change", applyContentFilter);
  if (filterAxis) filterAxis.addEventListener("change", applyContentFilter);

  // 12. Interactive Campaign Team Roster
  const teamForm = document.getElementById("teamRosterForm");
  const teamList = document.getElementById("teamRosterList");
  const STORAGE_KEY_TEAM = "warroom_oporapa_team_v1";
  const defaultTeam = [
    { area: "Dirección / War Room", puesto: "Vocería Principal / Candidatura", nombre: "Wilmer Castillo Cruz", zona: "Oporapa – Todo el municipio" }
  ];
  let savedTeam = JSON.parse(localStorage.getItem(STORAGE_KEY_TEAM) || "null") || defaultTeam;

  function renderTeam() {
    if (!teamList) return;
    if (savedTeam.length === 0) {
      teamList.innerHTML = `<p style="font-size:0.84rem;color:var(--text-muted);">No hay integrantes registrados en el directorio local.</p>`;
      return;
    }
    teamList.innerHTML = `
      <div class="table-wrap" style="margin-bottom:0;">
        <table>
          <thead>
            <tr><th>Área</th><th>Puesto de trabajo</th><th>Responsable</th><th>Zona / Contacto</th><th>Acción</th></tr>
          </thead>
          <tbody>
            ${savedTeam
              .map(
                (m, idx) => `
              <tr>
                <td><span class="badge badge-navy">${m.area}</span></td>
                <td><strong>${m.puesto}</strong></td>
                <td>${m.nombre}</td>
                <td>${m.zona || "—"}</td>
                <td><button onclick="deleteTeamMember(${idx})" style="color:var(--accent-red);background:none;border:none;cursor:pointer;font-weight:700;font-size:0.8rem;">Quitar</button></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
  }

  window.deleteTeamMember = (idx) => {
    savedTeam.splice(idx, 1);
    localStorage.setItem(STORAGE_KEY_TEAM, JSON.stringify(savedTeam));
    renderTeam();
  };

  if (teamForm) {
    teamForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const member = {
        area: document.getElementById("tArea").value,
        puesto: document.getElementById("tPuesto").value.trim(),
        nombre: document.getElementById("tNombre").value.trim(),
        zona: document.getElementById("tZona").value.trim()
      };
      savedTeam.push(member);
      localStorage.setItem(STORAGE_KEY_TEAM, JSON.stringify(savedTeam));
      teamForm.reset();
      renderTeam();
    });
  }
  renderTeam();
});
