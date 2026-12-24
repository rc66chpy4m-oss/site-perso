/* ==========================================================================
   app.js — Moteur d'interface (HTML5 / CSS3 / Vanilla JS, zéro dépendance)
   Charge les données depuis window.PROFILE_DATA défini dans ./data.js
   ========================================================================== */

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const VALID_TABS = ["accueil", "profil", "projets", "liens"];
  const SYNODIC_MONTH = 29.530588853;
  const REF_NEW_MOON_UTC = Date.UTC(2000, 0, 6, 18, 14, 0);

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const ICON_PATHS = {
    github:
      "M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.84c.85 0 1.7.11 2.5.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10Z",
    globe:
      "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.93 9h-3.02a15.3 15.3 0 0 0-1.38-5.02A8.03 8.03 0 0 1 18.93 11ZM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96ZM4.26 14a7.8 7.8 0 0 1 0-4h3.38a16.6 16.6 0 0 0 0 4H4.26Zm.81 2h3.02a15.3 15.3 0 0 0 1.38 5.02A8.03 8.03 0 0 1 5.07 16Zm3.02-8H5.07a8.03 8.03 0 0 1 4.4-5.02A15.3 15.3 0 0 0 8.09 8ZM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96ZM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4Zm.19 7.02A15.3 15.3 0 0 0 15.91 16h3.02a8.03 8.03 0 0 1-4.4 5.02ZM16.36 14a16.6 16.6 0 0 0 0-4h3.38a7.8 7.8 0 0 1 0 4h-3.38Z",
    chess:
      "M9 2h6v2h-2v2.1c1.7.36 3 1.88 3 3.7 0 1.56-.93 2.9-2.27 3.5L15 17h2l1 3H6l1-3h2l1.27-3.7A3.8 3.8 0 0 1 8 9.8c0-1.82 1.3-3.34 3-3.7V4H9V2Zm3 6a1.8 1.8 0 1 0 0 3.6A1.8 1.8 0 0 0 12 8Z",
    music:
      "M19 3v12.5a3.5 3.5 0 1 1-2-3.16V7.5l-8 1.78v8.22a3.5 3.5 0 1 1-2-3.16V6.6L19 3Z",
    link:
      "M10.59 13.41a1.99 1.99 0 0 0 2.82 0l3.59-3.59a3 3 0 1 0-4.24-4.24l-1.42 1.42 1.42 1.41 1.41-1.41a1 1 0 0 1 1.42 1.41l-3.59 3.59a1 1 0 0 1-1.41 0l-.71-.7-1.41 1.41.71.7Zm2.82-2.82a1.99 1.99 0 0 0-2.82 0l-3.59 3.59a3 3 0 1 0 4.24 4.24l1.42-1.42-1.42-1.41-1.41 1.41a1 1 0 0 1-1.42-1.41l3.59-3.59a1 1 0 0 1 1.41 0l.71.7 1.41-1.41-.71-.7Z",
    arrowUpRight:
      "M7 17 17 7M9 7h8v8",
  };

  /* ------------------------------------------------------------------------
     Helpers DOM & sécurité
     ------------------------------------------------------------------------ */

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function svgEl(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        node.setAttribute(key, String(attrs[key]));
      });
    }
    return node;
  }

  function setText(id, value) {
    const target = document.getElementById(id);
    if (target && value !== undefined && value !== null) {
      target.textContent = String(value);
    }
  }

  function sanitizeUrl(raw) {
    if (typeof raw !== "string") {
      return "";
    }
    const trimmed = raw.trim();
    if (!trimmed) {
      return "";
    }
    try {
      const parsed = new URL(trimmed, window.location.href);
      if (
        parsed.protocol === "https:" ||
        parsed.protocol === "http:" ||
        parsed.protocol === "mailto:"
      ) {
        return trimmed;
      }
      return "";
    } catch (_err) {
      return "";
    }
  }

  function createIconSvg(iconName, strokeOnly) {
    const svg = svgEl("svg", {
      viewBox: "0 0 24 24",
      width: "24",
      height: "24",
      fill: strokeOnly ? "none" : "currentColor",
      stroke: strokeOnly ? "currentColor" : "none",
      "stroke-width": strokeOnly ? "2.2" : "0",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      focusable: "false",
    });
    const pathData = ICON_PATHS[iconName] || ICON_PATHS.link;
    svg.appendChild(svgEl("path", { d: pathData }));
    return svg;
  }

  /* ------------------------------------------------------------------------
     Date en français & phase lunaire astronomique (SVG dynamique)
     ------------------------------------------------------------------------ */

  function getMoonPhaseInfo(dateObj) {
    const elapsedDays = (dateObj.getTime() - REF_NEW_MOON_UTC) / 86400000;
    const rawPhase = elapsedDays / SYNODIC_MONTH;
    const phase = ((rawPhase % 1) + 1) % 1;
    const illumination = Math.round(((1 - Math.cos(phase * Math.PI * 2)) / 2) * 100);

    let label = "Nouvelle lune";
    if (phase < 0.03 || phase >= 0.97) {
      label = "Nouvelle lune";
    } else if (phase < 0.22) {
      label = "Premier croissant";
    } else if (phase < 0.28) {
      label = "Premier quartier";
    } else if (phase < 0.47) {
      label = "Gibbeuse croissante";
    } else if (phase < 0.53) {
      label = "Pleine lune";
    } else if (phase < 0.72) {
      label = "Gibbeuse décroissante";
    } else if (phase < 0.78) {
      label = "Dernier quartier";
    } else {
      label = "Dernier croissant";
    }

    return { phase: phase, illumination: illumination, label: label };
  }

  function buildMoonSvg(phaseInfo) {
    const p = phaseInfo.phase;
    const cx = 24;
    const cy = 24;
    const r = 16;

    const svg = svgEl("svg", {
      viewBox: "0 0 48 48",
      "aria-hidden": "true",
      focusable: "false",
    });

    const defs = svgEl("defs");
    const litGrad = svgEl("linearGradient", {
      id: "hudMoonLitGrad",
      x1: "0%",
      y1: "0%",
      x2: "100%",
      y2: "100%",
    });
    litGrad.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#f4f9ff" }));
    litGrad.appendChild(svgEl("stop", { offset: "55%", "stop-color": "#a8f0ff" }));
    litGrad.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#00e5ff" }));
    defs.appendChild(litGrad);
    svg.appendChild(defs);

    // Anneau HUD extérieur discret
    svg.appendChild(
      svgEl("circle", {
        cx: cx,
        cy: cy,
        r: 21,
        fill: "none",
        stroke: "#00e5ff",
        "stroke-width": "0.9",
        "stroke-dasharray": "4 4",
        opacity: "0.45",
      })
    );

    // Disque lunaire sombre de base
    svg.appendChild(
      svgEl("circle", {
        cx: cx,
        cy: cy,
        r: r,
        fill: "#071426",
        stroke: "#1446a0",
        "stroke-width": "1.5",
      })
    );

    // Portion illuminée calculée par double arc SVG
    if (p < 0.015 || p > 0.985) {
      svg.appendChild(
        svgEl("circle", {
          cx: cx,
          cy: cy,
          r: r - 0.5,
          fill: "none",
          stroke: "#a8f0ff",
          "stroke-width": "1.1",
          opacity: "0.55",
        })
      );
    } else if (Math.abs(p - 0.5) < 0.015) {
      svg.appendChild(
        svgEl("circle", {
          cx: cx,
          cy: cy,
          r: r - 0.6,
          fill: "url(#hudMoonLitGrad)",
        })
      );
    } else {
      const tx = Math.max(0.01, Math.abs(Math.cos(p * Math.PI * 2)) * r);
      const topY = cy - r;
      const bottomY = cy + r;
      let d;
      if (p < 0.5) {
        const backSweep = p < 0.25 ? 0 : 1;
        d =
          "M " +
          cx +
          " " +
          topY +
          " A " +
          r +
          " " +
          r +
          " 0 0 1 " +
          cx +
          " " +
          bottomY +
          " A " +
          tx.toFixed(2) +
          " " +
          r +
          " 0 0 " +
          backSweep +
          " " +
          cx +
          " " +
          topY +
          " Z";
      } else {
        const backSweep = p < 0.75 ? 0 : 1;
        d =
          "M " +
          cx +
          " " +
          topY +
          " A " +
          r +
          " " +
          r +
          " 0 0 0 " +
          cx +
          " " +
          bottomY +
          " A " +
          tx.toFixed(2) +
          " " +
          r +
          " 0 0 " +
          backSweep +
          " " +
          cx +
          " " +
          topY +
          " Z";
      }
      svg.appendChild(
        svgEl("path", {
          d: d,
          fill: "url(#hudMoonLitGrad)",
        })
      );
    }

    // Liseré net
    svg.appendChild(
      svgEl("circle", {
        cx: cx,
        cy: cy,
        r: r,
        fill: "none",
        stroke: "#a8f0ff",
        "stroke-width": "0.9",
        opacity: "0.75",
      })
    );

    return svg;
  }

  function renderHudDateAndMoon() {
    const now = new Date();
    const weekday = new Intl.DateTimeFormat("fr-FR", { weekday: "short" })
      .format(now)
      .toUpperCase();
    const day = new Intl.DateTimeFormat("fr-FR", { day: "2-digit" }).format(now);
    const month = new Intl.DateTimeFormat("fr-FR", { month: "short" })
      .format(now)
      .toUpperCase();
    const year = new Intl.DateTimeFormat("fr-FR", { year: "numeric" }).format(now);

    setText("hud-weekday", weekday);
    setText("hud-date", day + " " + month);
    setText("hud-year", year);

    const moonInfo = getMoonPhaseInfo(now);
    const moonHost = document.getElementById("hud-moon-svg");
    if (moonHost) {
      moonHost.textContent = "";
      moonHost.appendChild(buildMoonSvg(moonInfo));
      moonHost.setAttribute(
        "aria-label",
        moonInfo.label + " (" + moonInfo.illumination + " % illuminée)"
      );
    }
    setText("hud-moon-label", moonInfo.label);
    setText("hud-moon-illum", moonInfo.illumination + " % illum.");
  }

  /* ------------------------------------------------------------------------
     Graphique radar SVG + barres segmentées inclinées
     ------------------------------------------------------------------------ */

  function splitLabelLines(label) {
    const text = String(label || "").trim();
    if (text.length <= 14) {
      return [text];
    }
    if (text.indexOf(" & ") !== -1) {
      const parts = text.split(" & ");
      return [parts[0] + " &", parts.slice(1).join(" & ")];
    }
    const words = text.split(/\s+/);
    if (words.length < 2) {
      return [text];
    }
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
  }

  function renderStats(stats) {
    const chartHost = document.getElementById("radar-chart");
    const barsHost = document.getElementById("stats-bars");
    if (!chartHost || !barsHost || !Array.isArray(stats) || stats.length < 3) {
      return;
    }

    const sanitized = stats.map(function (item) {
      const numeric = Number(item.value);
      const clamped = Number.isFinite(numeric)
        ? Math.max(0, Math.min(100, Math.round(numeric)))
        : 0;
      return {
        label: String(item.label || "Domaine"),
        value: clamped,
        note: String(item.note || ""),
      };
    });

    const width = 520;
    const height = 430;
    const cx = width / 2;
    const cy = 216;
    const radius = 108;
    const labelRadius = 140;
    const count = sanitized.length;

    const svg = svgEl("svg", {
      viewBox: "0 0 " + width + " " + height,
      "aria-hidden": "true",
      focusable: "false",
    });

    const defs = svgEl("defs");
    const polyGrad = svgEl("linearGradient", {
      id: "radarFillGrad",
      x1: "0%",
      y1: "0%",
      x2: "100%",
      y2: "100%",
    });
    polyGrad.appendChild(
      svgEl("stop", { offset: "0%", "stop-color": "#00e5ff", "stop-opacity": "0.46" })
    );
    polyGrad.appendChild(
      svgEl("stop", { offset: "100%", "stop-color": "#1446a0", "stop-opacity": "0.52" })
    );
    defs.appendChild(polyGrad);
    svg.appendChild(defs);

    function pointAt(index, ratio) {
      const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
      return {
        x: cx + Math.cos(angle) * radius * ratio,
        y: cy + Math.sin(angle) * radius * ratio,
        angle: angle,
      };
    }

    // Grille concentrique (20 / 40 / 60 / 80 / 100 %)
    [0.2, 0.4, 0.6, 0.8, 1].forEach(function (level) {
      const pts = [];
      for (let i = 0; i < count; i += 1) {
        const p = pointAt(i, level);
        pts.push(p.x.toFixed(1) + "," + p.y.toFixed(1));
      }
      svg.appendChild(
        svgEl("polygon", {
          points: pts.join(" "),
          fill: level === 1 ? "rgba(7, 20, 38, 0.56)" : "none",
          stroke: level === 1 ? "rgba(0, 229, 255, 0.5)" : "rgba(168, 240, 255, 0.18)",
          "stroke-width": level === 1 ? "1.4" : "1",
        })
      );
    });

    // Axes radiaux
    for (let i = 0; i < count; i += 1) {
      const outer = pointAt(i, 1);
      svg.appendChild(
        svgEl("line", {
          x1: cx,
          y1: cy,
          x2: outer.x.toFixed(1),
          y2: outer.y.toFixed(1),
          stroke: "rgba(168, 240, 255, 0.24)",
          "stroke-width": "1",
        })
      );
    }

    // Polygone des valeurs
    const dataCoords = sanitized.map(function (item, idx) {
      return pointAt(idx, item.value / 100);
    });
    const dataPointsStr = dataCoords
      .map(function (p) {
        return p.x.toFixed(1) + "," + p.y.toFixed(1);
      })
      .join(" ");

    svg.appendChild(
      svgEl("polygon", {
        points: dataPointsStr,
        fill: "url(#radarFillGrad)",
        stroke: "#00e5ff",
        "stroke-width": "2.4",
        "stroke-linejoin": "round",
      })
    );

    const vertexNodes = [];
    const labelGroupNodes = [];

    // Sommets en losange + libellés français multi-lignes
    sanitized.forEach(function (item, idx) {
      const p = dataCoords[idx];
      const diamond = svgEl("polygon", {
        class: "radar-vertex",
        points:
          p.x.toFixed(1) +
          "," +
          (p.y - 5).toFixed(1) +
          " " +
          (p.x + 5).toFixed(1) +
          "," +
          p.y.toFixed(1) +
          " " +
          p.x.toFixed(1) +
          "," +
          (p.y + 5).toFixed(1) +
          " " +
          (p.x - 5).toFixed(1) +
          "," +
          p.y.toFixed(1),
        fill: "#00e5ff",
        stroke: "#f4f9ff",
        "stroke-width": "1.2",
      });
      svg.appendChild(diamond);
      vertexNodes.push(diamond);

      const angle = p.angle;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const lx = cx + cosA * labelRadius;
      const ly = cy + sinA * labelRadius;

      let anchor = "middle";
      if (cosA > 0.25) {
        anchor = "start";
      } else if (cosA < -0.25) {
        anchor = "end";
      }

      const lines = splitLabelLines(item.label);
      const totalLines = lines.length + 1;
      const lineStep = 16;
      let startY;
      if (sinA < -0.7) {
        // Sommet supérieur : garde un dégagement net au-dessus de la pointe à 100 %
        startY = cy - radius - 18 - (totalLines - 1) * lineStep;
      } else if (sinA > 0.7) {
        // Sommet inférieur : garde un dégagement net sous la pointe à 100 %
        startY = cy + radius + 24;
      } else {
        startY = ly - ((totalLines - 1) * lineStep) / 2 + 4;
      }

      const group = svgEl("g", { class: "radar-label-group" });
      const textNode = svgEl("text", {
        x: lx.toFixed(1),
        y: startY.toFixed(1),
        "text-anchor": anchor,
        "font-family": "Barlow Condensed, Segoe UI, sans-serif",
        "font-size": "15",
        "font-weight": "700",
        fill: "#f4f9ff",
        class: "radar-axis-label",
      });

      lines.forEach(function (line, lineIdx) {
        const tspan = svgEl("tspan", {
          x: lx.toFixed(1),
          dy: lineIdx === 0 ? "0" : String(lineStep),
        });
        tspan.textContent = line;
        textNode.appendChild(tspan);
      });

      const scoreSpan = svgEl("tspan", {
        x: lx.toFixed(1),
        dy: String(lineStep),
        fill: "#00e5ff",
        "font-size": "13",
        "font-weight": "800",
      });
      scoreSpan.textContent = item.value + " / 100";
      textNode.appendChild(scoreSpan);

      group.appendChild(textNode);
      svg.appendChild(group);
      labelGroupNodes.push(group);
    });

    chartHost.textContent = "";
    chartHost.appendChild(svg);
    chartHost.setAttribute(
      "aria-label",
      "Graphique radar : " +
        sanitized
          .map(function (s) {
            return s.label + " " + s.value + " sur 100";
          })
          .join(", ")
    );

    // Barres segmentées synchronisées avec le radar
    barsHost.textContent = "";
    sanitized.forEach(function (item, idx) {
      const row = el("li", "stat-row");
      row.setAttribute("tabindex", "0");

      const head = el("div", "stat-row-head");
      head.appendChild(el("span", "stat-name", item.label));
      head.appendChild(el("span", "stat-score", item.value + " / 100"));
      row.appendChild(head);

      const segWrap = el("div", "stat-segments");
      segWrap.setAttribute("aria-hidden", "true");
      const filledCount = Math.round(item.value / 10);
      for (let s = 0; s < 10; s += 1) {
        segWrap.appendChild(el("span", s < filledCount ? "stat-seg is-filled" : "stat-seg"));
      }
      row.appendChild(segWrap);

      if (item.note) {
        row.appendChild(el("p", "stat-note", item.note));
      }

      function highlight(active) {
        row.classList.toggle("is-active", active);
        if (vertexNodes[idx]) {
          vertexNodes[idx].classList.toggle("is-active", active);
        }
        if (labelGroupNodes[idx]) {
          labelGroupNodes[idx].classList.toggle("is-active", active);
        }
      }

      row.addEventListener("mouseenter", function () {
        highlight(true);
      });
      row.addEventListener("mouseleave", function () {
        highlight(false);
      });
      row.addEventListener("focus", function () {
        highlight(true);
      });
      row.addEventListener("blur", function () {
        highlight(false);
      });

      barsHost.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------------
     Rendu des projets & passions + filtrage
     ------------------------------------------------------------------------ */

  let allProjectItems = [];

  function renderProjectCards(filter) {
    const grid = document.getElementById("projects-grid");
    if (!grid) {
      return;
    }
    grid.textContent = "";

    const activeFilter = filter || "all";
    const visible = allProjectItems.filter(function (item) {
      if (activeFilter === "all") {
        return true;
      }
      return String(item.category || "").toLowerCase() === activeFilter;
    });

    if (visible.length === 0) {
      grid.appendChild(
        el("div", "empty-state", "Aucun élément dans cette catégorie pour le moment.")
      );
      return;
    }

    visible.forEach(function (item) {
      const cat =
        String(item.category || "projet").toLowerCase() === "passion"
          ? "passion"
          : "projet";

      const frame = el("article", "chamfer-frame project-card");
      const surface = el("div", "chamfer-surface project-surface");

      const top = el("div", "project-top");
      top.appendChild(
        el(
          "span",
          "category-badge " +
            (cat === "passion" ? "category-badge--passion" : "category-badge--projet"),
          cat === "passion" ? "Passion" : "Projet"
        )
      );
      if (item.status) {
        top.appendChild(el("span", "project-status", item.status));
      }
      surface.appendChild(top);

      surface.appendChild(el("h3", "project-title", item.title || "[TITRE]"));
      surface.appendChild(el("p", "project-desc", item.description || ""));

      if (Array.isArray(item.tags) && item.tags.length > 0) {
        const tagList = el("ul", "project-tags");
        tagList.setAttribute("aria-label", "Mots-clés");
        item.tags.forEach(function (tag) {
          tagList.appendChild(el("li", "project-tag", tag));
        });
        surface.appendChild(tagList);
      }

      const safeUrl = sanitizeUrl(item.url);
      if (safeUrl) {
        const linkWrap = el("div", "project-link-wrap");
        const anchor = el("a", "project-link");
        anchor.href = safeUrl;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.appendChild(el("span", "", item.urlLabel || "Ouvrir"));
        anchor.appendChild(createIconSvg("arrowUpRight", true));
        linkWrap.appendChild(anchor);
        surface.appendChild(linkWrap);
      }

      frame.appendChild(surface);
      grid.appendChild(frame);
    });
  }

  function initProjectFilters() {
    const filterButtons = Array.prototype.slice.call(
      document.querySelectorAll(".filter-btn")
    );
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const selected = btn.getAttribute("data-filter") || "all";
        filterButtons.forEach(function (other) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });
        renderProjectCards(selected);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Rendu des liens publics
     ------------------------------------------------------------------------ */

  function renderLinks(links) {
    const grid = document.getElementById("links-grid");
    if (!grid) {
      return;
    }
    grid.textContent = "";

    if (!Array.isArray(links) || links.length === 0) {
      grid.appendChild(
        el("div", "empty-state", "Ajoutez vos liens publics dans le fichier data.js.")
      );
      return;
    }

    links.forEach(function (item) {
      const safeUrl = sanitizeUrl(item.url) || "#";
      const isExternal = safeUrl !== "#";

      const frame = el("div", "chamfer-frame chamfer-frame--subtle");
      const anchor = el("a", "link-card");
      anchor.href = safeUrl;
      if (isExternal) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }

      const surface = el("div", "chamfer-surface link-surface");

      const iconBox = el("span", "link-icon-box");
      iconBox.appendChild(createIconSvg(item.icon || "link", false));
      surface.appendChild(iconBox);

      const body = el("div", "link-body");
      const labelRow = el("div", "link-label-row");
      labelRow.appendChild(el("span", "link-label", item.label || "Lien"));
      if (item.handle) {
        labelRow.appendChild(el("span", "link-handle", item.handle));
      }
      body.appendChild(labelRow);
      if (item.description) {
        body.appendChild(el("span", "link-desc", item.description));
      }
      surface.appendChild(body);

      const arrow = el("span", "link-arrow");
      arrow.appendChild(createIconSvg("arrowUpRight", true));
      surface.appendChild(arrow);

      anchor.appendChild(surface);
      frame.appendChild(anchor);
      grid.appendChild(frame);
    });
  }

  /* ------------------------------------------------------------------------
     Hydratation complète depuis window.PROFILE_DATA
     ------------------------------------------------------------------------ */

  function hydrateFromData(data, activateTabFn) {
    if (!data || typeof data !== "object") {
      return;
    }

    // Métadonnées & marque
    if (data.meta) {
      if (data.meta.pageTitle) {
        document.title = String(data.meta.pageTitle);
      }
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta && data.meta.description) {
        descMeta.setAttribute("content", String(data.meta.description));
      }
      setText("brand-code", data.meta.brandCode);
      setText("brand-name", data.meta.brandName);
    }

    // Accueil / Hero
    if (data.hero) {
      setText("hero-status", data.hero.statusLabel);
      setText("hero-greeting", data.hero.greeting);
      setText("hero-handle", data.hero.handle);
      setText("hero-tagline", data.hero.tagline);
      setText("hero-intro", data.hero.intro);
      setText("hero-emblem-code", data.hero.emblemCode);
      setText("hero-emblem-caption", data.hero.emblemCaption);

      const highlightsHost = document.getElementById("hero-highlights");
      if (highlightsHost && Array.isArray(data.hero.highlights)) {
        highlightsHost.textContent = "";
        data.hero.highlights.forEach(function (chip) {
          highlightsHost.appendChild(el("li", "chip-item", chip));
        });
      }

      const actionsHost = document.getElementById("hero-actions");
      if (actionsHost && Array.isArray(data.hero.quickActions)) {
        actionsHost.textContent = "";
        data.hero.quickActions.forEach(function (action) {
          const targetTab = VALID_TABS.indexOf(action.target) !== -1 ? action.target : "profil";
          const styleKey =
            action.style === "primary" || action.style === "secondary"
              ? action.style
              : "ghost";
          const btn = el("button", "action-btn action-btn--" + styleKey);
          btn.type = "button";
          btn.appendChild(el("span", "", action.label || targetTab));
          btn.addEventListener("click", function () {
            activateTabFn(targetTab, { updateHash: true, focusTab: false, animate: true });
          });
          actionsHost.appendChild(btn);
        });
      }
    }

    // Profil & Stats
    if (data.profile) {
      setText("profile-eyebrow", data.profile.sectionEyebrow);
      setText("profile-title", data.profile.sectionTitle);
      setText("profile-subtitle", data.profile.subtitle);
      setText("profile-bio-title", data.profile.bioTitle);
      setText("stats-title", data.profile.statsTitle);
      setText("stats-subtitle", data.profile.statsSubtitle);

      const bioHost = document.getElementById("profile-bio-body");
      if (bioHost && Array.isArray(data.profile.bioParagraphs)) {
        bioHost.textContent = "";
        data.profile.bioParagraphs.forEach(function (para) {
          bioHost.appendChild(el("p", "", para));
        });
      }

      const metaHost = document.getElementById("profile-meta-cards");
      if (metaHost && Array.isArray(data.profile.metaCards)) {
        metaHost.textContent = "";
        data.profile.metaCards.forEach(function (card) {
          const box = el("div", "meta-card");
          box.appendChild(el("span", "meta-label", card.label || ""));
          box.appendChild(el("span", "meta-value", card.value || ""));
          metaHost.appendChild(box);
        });
      }

      renderStats(data.profile.stats);
    }

    // Projets & Passions
    if (data.projectsSection) {
      setText("projects-eyebrow", data.projectsSection.sectionEyebrow);
      setText("projects-title", data.projectsSection.sectionTitle);
      setText("projects-subtitle", data.projectsSection.subtitle);
      allProjectItems = Array.isArray(data.projectsSection.items)
        ? data.projectsSection.items
        : [];
      renderProjectCards("all");
    }

    // Liens
    if (data.linksSection) {
      setText("links-eyebrow", data.linksSection.sectionEyebrow);
      setText("links-title", data.linksSection.sectionTitle);
      setText("links-subtitle", data.linksSection.subtitle);
      renderLinks(data.linksSection.links);
    }

    // Pied de page
    if (data.footer) {
      setText("footer-text", data.footer.text);
      setText("footer-note", data.footer.note);
    }
  }

  /* ------------------------------------------------------------------------
     Navigation par onglets (WAI-ARIA, clavier, hash sync & wipe diagonal)
     ------------------------------------------------------------------------ */

  function initTabs() {
    const tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
    const panels = Array.prototype.slice.call(document.querySelectorAll('[role="tabpanel"]'));
    const wipeEl = document.getElementById("tab-wipe");
    let currentTab = "accueil";

    function triggerDiagonalWipe() {
      if (!wipeEl || reducedMotionQuery.matches) {
        return;
      }
      wipeEl.classList.remove("is-sweeping");
      // Forcer un reflow pour relancer l'animation sur des clics rapides
      void wipeEl.offsetWidth;
      wipeEl.classList.add("is-sweeping");
    }

    function activateTab(tabId, options) {
      const opts = options || {};
      const nextTab = VALID_TABS.indexOf(tabId) !== -1 ? tabId : "accueil";
      const changed = nextTab !== currentTab;

      if (changed && opts.animate !== false) {
        triggerDiagonalWipe();
      }

      currentTab = nextTab;

      tabs.forEach(function (tab) {
        const isActive = tab.getAttribute("data-tab") === nextTab;
        tab.setAttribute("aria-selected", isActive ? "true" : "false");
        tab.setAttribute("tabindex", isActive ? "0" : "-1");
        if (isActive && opts.focusTab) {
          tab.focus();
        }
      });

      panels.forEach(function (panel) {
        const isActive = panel.getAttribute("data-panel") === nextTab;
        panel.hidden = !isActive;
      });

      if (opts.updateHash && window.location.hash !== "#" + nextTab) {
        if (window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(null, "", "#" + nextTab);
        } else {
          window.location.hash = nextTab;
        }
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activateTab(tab.getAttribute("data-tab"), {
          updateHash: true,
          focusTab: false,
          animate: true,
        });
      });

      tab.addEventListener("keydown", function (event) {
        let targetIdx = null;
        if (event.key === "ArrowRight") {
          targetIdx = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          targetIdx = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          targetIdx = 0;
        } else if (event.key === "End") {
          targetIdx = tabs.length - 1;
        }

        if (targetIdx !== null) {
          event.preventDefault();
          activateTab(tabs[targetIdx].getAttribute("data-tab"), {
            updateHash: true,
            focusTab: true,
            animate: true,
          });
        }
      });
    });

    window.addEventListener("hashchange", function () {
      const fromHash = window.location.hash.replace("#", "").toLowerCase();
      if (VALID_TABS.indexOf(fromHash) !== -1) {
        activateTab(fromHash, { updateHash: false, focusTab: false, animate: true });
      }
    });

    const initialHash = window.location.hash.replace("#", "").toLowerCase();
    activateTab(VALID_TABS.indexOf(initialHash) !== -1 ? initialHash : "accueil", {
      updateHash: false,
      focusTab: false,
      animate: false,
    });

    return activateTab;
  }

  /* ------------------------------------------------------------------------
     Particules géométriques légères sur <canvas>
     ------------------------------------------------------------------------ */

  function initParticles() {
    const canvas = document.getElementById("particle-canvas");
    if (!canvas || !canvas.getContext) {
      return;
    }
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    let running = false;

    function createParticle() {
      const types = ["diamond", "shard", "ring"];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: 3 + Math.random() * 8,
        vx: (Math.random() - 0.35) * 0.28,
        vy: -0.18 - Math.random() * 0.34,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.008,
        alpha: 0.14 + Math.random() * 0.34,
        type: types[Math.floor(Math.random() * types.length)],
        color: Math.random() > 0.35 ? "0, 229, 255" : "168, 240, 255",
      };
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 720 ? 18 : 34;
      particles = [];
      for (let i = 0; i < count; i += 1) {
        particles.push(createParticle());
      }
      drawFrame();
    }

    function drawParticle(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = "rgba(" + p.color + ", " + p.alpha.toFixed(2) + ")";
      ctx.strokeStyle = "rgba(" + p.color + ", " + (p.alpha * 1.1).toFixed(2) + ")";
      ctx.lineWidth = 1;

      if (p.type === "diamond") {
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.72, 0);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-p.size * 0.72, 0);
        ctx.closePath();
        ctx.fill();
      } else if (p.type === "shard") {
        ctx.beginPath();
        ctx.moveTo(-p.size * 1.3, 0);
        ctx.lineTo(0, -p.size * 0.25);
        ctx.lineTo(p.size * 1.3, 0);
        ctx.lineTo(0, p.size * 0.25);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.75, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        drawParticle(particles[i]);
      }
    }

    function step() {
      if (!running) {
        return;
      }
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;

        if (p.y < -20) {
          p.y = height + 16;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) {
          p.x = -16;
        } else if (p.x < -20) {
          p.x = width + 16;
        }
      }
      drawFrame();
      rafId = window.requestAnimationFrame(step);
    }

    function start() {
      if (reducedMotionQuery.matches || document.hidden || running) {
        return;
      }
      running = true;
      rafId = window.requestAnimationFrame(step);
    }

    function stop() {
      running = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resize();
    start();

    let resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });

    if (typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", function (event) {
        if (event.matches) {
          stop();
          drawFrame();
        } else {
          start();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Initialisation
     ------------------------------------------------------------------------ */

  document.addEventListener("DOMContentLoaded", function () {
    const activateTab = initTabs();
    hydrateFromData(window.PROFILE_DATA, activateTab);
    initProjectFilters();
    renderHudDateAndMoon();
    initParticles();
  });
})();
