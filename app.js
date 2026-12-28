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
    if (/1–2 小时|约 2 小时$/.test(p.daily)) return 2;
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
    const h = m ? parseFloat(m[1]) : Infinity;
    return p.daily.indexOf("分钟") >= 0 ? h : Math.round(h * 60);
  }

  function renderLadder() {
    const short = {
      1: "零基础起步",
      2: "靠作品接单",
      3: "需要专业积累",
      4: "技术或资金投入",
      5: "行业资源整合"
    };
    $("ladder").innerHTML = D.tiers.map((t) => {
      const count = D.projects.filter((p) => p.stars === t.stars).length;
      return `<button type="button" class="rung" data-stars="${t.stars}">
        <span class="rung-num">${t.stars}</span>
        <span class="rung-text"><strong>${esc(short[t.stars])}</strong><small>${t.stars} 星 · ${count} 个方向</small></span>
        <span class="rung-count">↘</span>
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
        <span class="cond-name">${esc(p.name)}</span>
        <span class="cond-count"></span>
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
  }

  function syncOptions(id, val) {
    $(id).querySelectorAll(".opt").forEach((c) => c.classList.toggle("active", c.dataset.val === val));
  }
  function renderStarChips() {
    $("f-stars").innerHTML = ["all", 1, 2, 3, 4, 5].map((v) => {
      const label = v === "all" ? "不限" : v + " 星";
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
    const normalize = (text) => text.toLowerCase().replace(/\s+/g, "");
    const q = normalize(state.q);
    return D.projects.filter((p) => {
      if (state.stars !== "all" && p.stars !== Number(state.stars)) return false;
      if (state.time !== "all" && String(timeLevel(p)) !== state.time) return false;
      if (state.money !== "all" && moneyLevel(p) !== state.money) return false;
      if (q) {
        if (q === "海外") return Boolean(p.overseas);
        const fields = [p.name, p.cat, p.what, p.how, p.who, p.pay, p.result];
        if (p.cat === "商业绘画与设计") fields.push("AI绘画", "AI设计");
        if (p.cat === "3D 建模") fields.push("AI建模", "AI 3D建模", "三维建模");
        if (p.cat === "3D 建模" && p.id !== "shop-3d") fields.push("3D打印");
        if (p.id === "figure") fields.push("AI手办", "3D手办");
        if (p.cat === "AI 硬件") fields.push("智能硬件");
        if (p.id === "ai-phone") fields.push("AI手机");
        if (p.id === "desk-gadget") fields.push("代码养鱼", "电子鱼缸", "圆盘", "圆屏小游戏", "AI小硬件");
        if (p.id === "xianyu") {
          const services = ["接单", "AI接单", "AI服务", "文案代写", "代写", "PPT", "Excel", "AI绘画", "AI出图", "远程安装", "远程安装WorkBuddy", "电子资料"];
          fields.push("咸鱼", ...services, ...services.map(service => "闲鱼" + service), ...services.map(service => "咸鱼" + service));
        }
        if (p.id === "mini-program" || p.id === "wx-tool") fields.push("AI小程序");
        if (p.id === "mini-game" || p.id === "steam") fields.push("AI小游戏开发");
        if (p.id === "train") fields.push("企业培训讲师", "企培讲师");
        if (p.id === "local-leads") fields.push("AI实体店引流营销", "AI实体店营销", "实体店获客", "门店引流", "门店营销", "同城引流", "本地生活", "同城获客", "探店代运营");
        if (p.id === "dianping") fields.push("本地生活", "点评");
        if (p.id === "ip") fields.push("个人IP", "垂直账号");
        if (p.id === "n8n") fields.push("跨系统自动化工作流");
        if (p.id === "b2b-leads") fields.push("To B", "B端服务");
        if (p.id === "xhs-shop") fields.push("小红书实物商品", "小红书实物产品");
        if (p.id === "xhs-files") fields.push("小红书虚拟产品", "小红书虚拟资料");
        if (!fields.some((field) => field && normalize(field).includes(q))) return false;
      }
      return true;
    }).sort((a, b) => {
      if (state.sort === "stars-desc") return b.stars - a.stars || a.name.localeCompare(b.name, "zh-CN");
      if (state.sort === "daily") return dailyMinutes(a) - dailyMinutes(b) || a.stars - b.stars;
      if (state.sort === "name") return a.name.localeCompare(b.name, "zh-CN");
      return a.stars - b.stars || Number(!!a.overseas) - Number(!!b.overseas) || Number(!!a.estimate) - Number(!!b.estimate);
    });
  }

  function renderProjects() {
    const matches = filtered();
    document.querySelectorAll(".cond-item").forEach((btn) => {
      const count = matches.filter((p) => p.profiles.includes(btn.dataset.id)).length;
      btn.querySelector(".cond-count").textContent = count + " 项";
    });
    const list = state.profile ? matches.filter((p) => p.profiles.includes(state.profile)) : matches;
    $("result-count").hidden = !list.length || list.length === D.projects.length;
    $("result-count").textContent = $("result-count").hidden ? "" : `找到 ${list.length} 个项目`;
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
      return `<div class="tier-block" data-stars="${g.stars}">
        <div class="tier-rail">
          <div class="tier-rail-num">${g.stars}</div>
          ${starsSvg(g.stars)}
          <h3>${g.stars} 星 · ${g.items.length} 个方向</h3>
        </div>
        <div class="project-list">
          ${g.items.map((p) => `
            <details class="entry">
              <summary class="entry-summary">
                <span class="entry-name-row"><span class="entry-name">${esc(p.name)}</span><span class="entry-cat">${esc(p.cat)}</span></span>
                <svg class="entry-chevron" aria-hidden="true"><use href="#chevron"/></svg>
                <span class="entry-what">${esc(p.what)}</span>
                <span class="entry-income"${p.estimate ? ` title="${esc(p.estimate)}"` : ""}>预估收入 · ${esc(p.result)}</span>
                <span class="entry-tags">
                  <span><b>启动资金</b>${esc(p.money)}</span>
                  <span><b>${p.daily.startsWith("按") ? "时间" : "每天"}</b>${esc(p.daily)}</span>
                  <span><b>适合</b>${esc(p.who)}</span>
                </span>
              </summary>
              <div class="entry-detail">
                <div class="detail-rows">
                  <p><span>赚钱方式</span>${esc(p.pay)}</p>
                  <p><span>基础玩法</span>${esc(p.how)}</p>
                  <p><span>设备账号</span>${esc(p.device)}；${esc(p.account)}</p>
                </div>
              </div>
            </details>`).join("")}
        </div>
      </div>`;
    }).join("");
  }

  $("project-total").textContent = D.projects.length;
  renderLadder();
  renderProfiles();
  renderStarChips();
  bindFilters();
  renderProjects();
})();
