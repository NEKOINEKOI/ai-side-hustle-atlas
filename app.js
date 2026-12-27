(function () {
  const D = window.ATLAS;
  const state = { profile: null, stars: "all", time: "all", money: "all", q: "", sort: "stars" };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function starsSvg(n) {
    let s = '<span class="stars" aria-label="难度 ' + n + ' 星">';
    for (let i = 1; i <= 5; i++) s += '<svg' + (i > n ? ' class="off"' : '') + ' aria-hidden="true"><use href="#star"/></svg>';
    return s + '</span>';
  }

  function timeLevel(p) {
    if (p.daily.indexOf("5–10 分钟") >= 0 || p.daily.indexOf("0.5") >= 0 || p.daily.indexOf("约 1 小时") >= 0) return 1;
    if (p.daily.indexOf("1–2 小时") >= 0) return 2;
    return 3;
  }
  function moneyLevel(p) {
    if (p.money.indexOf("高") >= 0) return "high";
    if (p.money.indexOf("0 元起") === 0) return "0";
    return "low";
  }
  function dailyMinutes(p) {
    if (p.daily.indexOf("5–10 分钟") >= 0) return 10;
    const m = p.daily.match(/(\d+(?:\.\d+)?)/);
    const h = m ? parseFloat(m[1]) : 2;
    return p.daily.indexOf("分钟") >= 0 ? h : Math.round(h * 60);
  }

  function renderLadder() {
    const short = {
      1: "零起步，先跑通",
      2: "靠作品与交付",
      3: "长期输出或专业底子",
      4: "技术、资金或供应链",
      5: "资源与长期积累"
    };
    $("ladder").innerHTML = D.tiers.map((t) => {
      const count = D.projects.filter((p) => p.stars === t.stars).length;
      return `<button type="button" class="rung" data-stars="${t.stars}">
        <span class="rung-num">${t.stars}</span>
        <span class="rung-text"><strong>${esc(short[t.stars])}</strong><small>难度 ${t.stars} 星</small></span>
        <span class="rung-count">${count} 个方向</span>
      </button>`;
    }).join("");
    $("ladder").addEventListener("click", (e) => {
      const btn = e.target.closest(".rung");
      if (!btn) return;
      const n = Number(btn.dataset.stars);
      if (state.stars !== "all" && state.stars !== String(n)) {
        state.stars = "all";
        syncOptions("f-stars", "all");
        renderProjects();
      }
      const target = document.querySelector('.tier-block[data-stars="' + n + '"]');
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function renderProfiles() {
    $("profile-grid").innerHTML = D.profiles.map((p) => `
      <button type="button" class="cond-item" data-id="${p.id}" aria-pressed="false">
        <span class="cond-bar" aria-hidden="true"></span>
        <span>
          <span class="cond-name">${esc(p.name)}</span>
          <span class="cond-desc">${esc(p.desc)}</span>
          <span class="cond-avoid">${esc(p.avoid)}</span>
        </span>
      </button>`).join("");
    $("profile-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".cond-item");
      if (!btn) return;
      state.profile = state.profile === btn.dataset.id ? null : btn.dataset.id;
      updateProfiles();
      renderProjects();
    });
  }
  function updateProfiles() {
    document.querySelectorAll(".cond-item").forEach((el) => {
      const on = el.dataset.id === state.profile;
      el.classList.toggle("active", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
    });
    const p = D.profiles.find((x) => x.id === state.profile);
    $("profile-status").textContent = p ? "已选：" + p.name + "，下方方向表已收窄" : "当前显示全部方向";
  }

  function syncOptions(id, val) {
    $(id).querySelectorAll(".opt").forEach((c) => c.classList.toggle("active", c.dataset.val === val));
  }
  function renderStarChips() {
    $("f-stars").innerHTML = ["all", 1, 2, 3, 4, 5].map((v) => {
      const label = v === "all" ? "不限" : starsSvg(v);
      return `<button type="button" class="opt${v === "all" ? " active" : ""}" data-val="${v}" aria-label="${v === "all" ? "不限难度" : v + " 星"}">${label}</button>`;
    }).join("");
  }

  function bindFilters() {
    ["f-stars", "f-time", "f-money"].forEach((id) => {
      const key = { "f-stars": "stars", "f-time": "time", "f-money": "money" }[id];
      $(id).addEventListener("click", (e) => {
        const btn = e.target.closest(".opt");
        if (!btn) return;
        state[key] = btn.dataset.val;
        syncOptions(id, btn.dataset.val);
        renderProjects();
      });
    });
    $("search-input").addEventListener("input", (e) => { state.q = e.target.value.trim(); renderProjects(); });
    $("sort-select").addEventListener("change", (e) => { state.sort = e.target.value; renderProjects(); });
    $("reset-all").addEventListener("click", () => {
      state.profile = null; state.stars = "all"; state.time = "all"; state.money = "all"; state.q = ""; state.sort = "stars";
      $("search-input").value = ""; $("sort-select").value = "stars";
      ["f-stars", "f-time", "f-money"].forEach((id) => syncOptions(id, "all"));
      updateProfiles(); renderProjects();
    });
  }

  function filtered() {
    const q = state.q.toLowerCase();
    return D.projects.filter((p) => {
      if (state.profile && p.profiles.indexOf(state.profile) < 0) return false;
      if (state.stars !== "all" && p.stars !== Number(state.stars)) return false;
      if (state.time !== "all" && String(timeLevel(p)) !== state.time) return false;
      if (state.money !== "all" && moneyLevel(p) !== state.money) return false;
      if (q) {
        const hay = [p.name, p.cat, p.what, p.how, p.who, p.bar].join(" ").toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    }).sort((a, b) => {
      if (state.sort === "stars-desc") return b.stars - a.stars || a.name.localeCompare(b.name, "zh-CN");
      if (state.sort === "daily") return dailyMinutes(a) - dailyMinutes(b) || a.stars - b.stars;
      if (state.sort === "name") return a.name.localeCompare(b.name, "zh-CN");
      return a.stars - b.stars || dailyMinutes(a) - dailyMinutes(b) || a.name.localeCompare(b.name, "zh-CN");
    });
  }

  function caseBadges(p) {
    if (!p.cases.length) return '<span>暂无可核对的公开收入记录</span>';
    const badges = p.cases.map((code) => {
      const c = D.cases.find((x) => x.code === code);
      const neg = c && (c.note.indexOf("负面对照") >= 0 || c.amount.indexOf("0 单") >= 0);
      return `<a class="case-badge${neg ? " neg" : ""}" href="#rec-${code}" title="${esc(c ? c.project : code)}">${code}</a>`;
    }).join("");
    return `<span>收入记录代号：</span>${badges}`;
  }

  function renderProjects() {
    const list = filtered();
    $("result-count").textContent = `共 ${list.length} 个方向 / 全部 ${D.projects.length} 个`;
    $("empty").hidden = list.length > 0;
    const groups = [];
    list.forEach((p) => {
      let g = groups.find((x) => x.stars === p.stars);
      if (!g) { g = { stars: p.stars, items: [] }; groups.push(g); }
      g.items.push(p);
    });
    if (state.sort === "stars-desc") groups.sort((a, b) => b.stars - a.stars);
    else groups.sort((a, b) => a.stars - b.stars);

    $("tier-list").innerHTML = groups.map((g) => {
      const tier = D.tiers.find((t) => t.stars === g.stars);
      return `<div class="tier-block" data-stars="${g.stars}">
        <div class="tier-rail">
          <div class="tier-rail-num">${g.stars}</div>
          ${starsSvg(g.stars)}
          <h3>${g.stars} 星 · ${g.items.length} 个方向</h3>
          <p>${esc(tier.desc)}</p>
        </div>
        <div class="project-list">
          ${g.items.map((p) => `
            <details class="entry">
              <summary class="entry-summary">
                <span class="entry-name-row"><span class="entry-name">${esc(p.name)}</span><span class="entry-cat">${esc(p.cat)}</span></span>
                <svg class="entry-chevron" aria-hidden="true"><use href="#chevron"/></svg>
                <span class="entry-what">${esc(p.what)}</span>
                <span class="entry-tags">
                  <span><b>启动钱</b>${esc(p.money)}</span>
                  <span><b>每天</b>${esc(p.daily)}</span>
                  <span><b>适合</b>${esc(p.who)}</span>
                </span>
              </summary>
              <div class="entry-detail">
                <div class="detail-rows">
                  <p><span>基础玩法</span>${esc(p.how)}</p>
                  <p><span>设备账号</span>${esc(p.device)}；${esc(p.account)}</p>
                  <p><span>反馈节奏</span>${esc(p.pace)}</p>
                  <p><span>真正卡点</span>${esc(p.bar)}</p>
                </div>
                <div class="entry-cases">${caseBadges(p)}</div>
              </div>
            </details>`).join("")}
        </div>
      </div>`;
    }).join("");
  }

  function renderRecords() {
    $("records-grid").innerHTML = D.cases.map((c) => {
      const neg = c.note.indexOf("负面对照") >= 0 || c.amount.indexOf("0 单") >= 0;
      return `<article class="record-item${neg ? " neg" : ""}" id="rec-${c.code}">
        <div class="record-head"><span class="record-code">${c.code}</span><span class="record-proj">${esc(c.project)}</span></div>
        <p class="record-amount">${esc(c.amount)}</p>
        <p class="record-metric">${esc(c.metric)}</p>
        <p class="record-note">${esc(c.note)}</p>
      </article>`;
    }).join("");
  }

  function renderBoundaries() {
    $("boundaries-grid").innerHTML = D.boundaries.map((b) => `
      <div class="bound-row"><h3>${esc(b.k)}</h3><p>${esc(b.v)}</p></div>`).join("");
  }

  $("stat-count").textContent = D.projects.length;
  $("stat-records").textContent = D.cases.length;
  renderLadder();
  renderProfiles();
  renderStarChips();
  bindFilters();
  renderProjects();
  renderRecords();
  renderBoundaries();
})();
