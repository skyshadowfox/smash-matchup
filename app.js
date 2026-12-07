/* ============================================================
   大乱斗 SP 对位笔记 — 显示 + 编辑逻辑
   ============================================================ */

(function () {
  "use strict";

  var STORE_KEY = "ssbu_matchup_v1";
  var BASE = window.SMASH_DATA || [];

  /* ---------- 存取 ---------- */
  function loadOverrides() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  function saveOverrides(o) {
    localStorage.setItem(STORE_KEY, JSON.stringify(o));
  }

  function buildData() {
    var ov = loadOverrides();
    return BASE.map(function (c) {
      return ov[c.id] ? JSON.parse(JSON.stringify(ov[c.id])) : JSON.parse(JSON.stringify(c));
    });
  }

  var DATA = buildData();
  var currentId = DATA.length ? DATA[0].id : null;
  var editMode = false;

  /* ---------- 工具 ---------- */
  var el = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stars(n) {
    var k = Math.max(0, Math.min(5, Number(n) || 0));
    return "★".repeat(k) + "☆".repeat(5 - k);
  }

  function isDone(c) {
    return !!(c.matchup || c.stars > 0);
  }

  function findChar(id) {
    for (var i = 0; i < DATA.length; i++) if (DATA[i].id === id) return DATA[i];
    return null;
  }

  var MATCHUP_LABEL = {
    good: { text: "优势", cls: "good" },
    even: { text: "五五开", cls: "even" },
    bad: { text: "劣势", cls: "bad" }
  };

  /* ---------- 侧栏 ---------- */
  function renderList(data, activeId) {
    var list = el("list");
    list.innerHTML = "";
    if (!data.length) {
      var empty = document.createElement("li");
      empty.className = "empty";
      empty.textContent = "没有匹配的角色";
      list.appendChild(empty);
      return;
    }
    data.forEach(function (c) {
      var li = document.createElement("li");
      li.className = "item" + (c.id === activeId ? " active" : "");
      li.setAttribute("data-id", c.id);
      var done = isDone(c);
      li.innerHTML =
        (c.icon ? '<img class="ico" src="' + esc(c.icon) + '" alt="" loading="lazy">' : '<span class="ico ico-none"></span>') +
        '<span class="nm">' + esc(c.name) + "</span>" +
        '<span class="meta' + (done ? "" : " todo") + '">' +
        (done ? stars(c.stars) : "未整理") + "</span>";
      li.addEventListener("click", function () {
        el("search").value = "";
        currentId = c.id;
        editMode = false;
        renderList(DATA, c.id);
        renderDetail(c);
        window.scrollTo({ top: 0, behavior: "smooth" });
        updateProgress();
      });
      list.appendChild(li);
    });
  }

  function updateProgress() {
    var done = DATA.filter(isDone).length;
    el("progress").textContent = "已整理 " + done + " / " + DATA.length;
  }

  /* ---------- 编辑控件 ---------- */
  function field(path, value, multiline) {
    var v = esc(value);
    if (multiline) {
      return '<textarea class="inp" data-path="' + path + '" rows="3">' + v + "</textarea>";
    }
    return '<input class="inp" type="text" data-path="' + path + '" value="' + v + '">';
  }

  function fieldOr(path, value, multiline) {
    if (!editMode) {
      return '<div class="v">' + (value ? esc(value) : '<span class="blank">（未填写）</span>') + "</div>";
    }
    return field(path, value, multiline);
  }

  function matchupControl(c) {
    if (!editMode) {
      var m = MATCHUP_LABEL[c.matchup];
      return m
        ? '<span class="badge ' + m.cls + '">相性 ' + m.text + "</span>"
        : '<span class="badge">相性 未评</span>';
    }
    var opts = [["", "未评"], ["good", "优势"], ["even", "五五开"], ["bad", "劣势"]];
    return '<select class="inp sel" data-path="matchup">' +
      opts.map(function (o) {
        return '<option value="' + o[0] + '"' + (c.matchup === o[0] ? " selected" : "") + ">" + o[1] + "</option>";
      }).join("") + "</select>";
  }

  function starsControl(c) {
    if (!editMode) {
      return '<span class="badge stars">' + stars(c.stars) + (c.stars ? "" : " 未评") + "</span>";
    }
    var opts = [];
    for (var i = 0; i <= 5; i++) {
      opts.push('<option value="' + i + '"' + (Number(c.stars) === i ? " selected" : "") + ">" + (i === 0 ? "未评" : i + " 星") + "</option>");
    }
    return '<select class="inp sel" data-path="stars">' + opts.join("") + "</select>";
  }

  function levelField(c, key, label) {
    if (!editMode) {
      var lv = c[key] && c[key].level;
      return '<span class="badge">' + label + " " + (lv ? esc(lv) : "未评") + "</span>";
    }
    return '<span class="badge">' + label + " " +
      '<input class="inp inline" type="text" data-path="' + key + '.level" value="' +
      esc(c[key] ? c[key].level : "") + '" placeholder="难度">' + "</span>";
  }

  function chipRow(arr, cls, pathBase) {
    var chips = arr && arr.length
      ? arr.map(function (s) { return '<span class="chip ' + cls + '">' + esc(s) + "</span>"; }).join("")
      : '<span class="blank">（未选）</span>';
    if (!editMode) return '<div class="chiprow">' + chips + "</div>";
    return '<div class="chiprow">' + chips +
      '<input class="inp inline" type="text" data-path="' + pathBase +
      '" value="' + esc((arr || []).join("、")) + '" placeholder="用、分隔，如：战场、小战场">' +
      "</div>";
  }

  /* ---------- 正文 ---------- */
  function renderDetail(c) {
    if (!c) {
      el("main").innerHTML = '<div class="empty">没有数据</div>';
      return;
    }
    var m = MATCHUP_LABEL[c.matchup];

    el("main").innerHTML =
      '<div class="hero">' +
        (c.icon ? '<div class="heroicon"><img src="' + esc(c.icon) + '" alt="' + esc(c.name) + '"></div>' : "") +
        '<div class="herobody">' +
        '<div class="kana">' + esc(c.en) + "</div>" +
        "<h2>" + esc(c.name) + "</h2>" +
        '<div class="badges">' +
          matchupControl(c) +
          starsControl(c) +
          levelField(c, "recovery", "拦截回场") +
          levelField(c, "combo", "连招") +
        "</div>" +
        (editMode
          ? '<div class="draftbar editing"><b>编辑中</b> — 改完点右上角「保存」。角标里的难度框直接输入文字。</div>'
          : (!isDone(c)
              ? '<div class="draftbar"><b>还没整理</b> — 点右上角「编辑」开始填写这个角色的内容。</div>'
              : "")) +
        "</div>" +
      "</div>" +

      section("01", "棘手度",
        '<div class="card">' +
          '<div class="starrow"><span class="s">' + stars(c.stars) + "</span></div>" +
          '<div class="note">' + fieldOr("stage.note", c.stage && c.stage.note, true) + "</div>" +
          '<div class="legend">★1＝轻松／★3＝五五开／★5＝接近无解</div>' +
        "</div>") +

      section("02", "场地选择",
        '<div class="card">' +
          '<div class="chiprole pick">想选</div>' +
          chipRow((c.stage && c.stage.pick) || [], "pick", "stage.pick") +
          '<div class="chiprole ban">想避开</div>' +
          chipRow((c.stage && c.stage.ban) || [], "ban", "stage.ban") +
        "</div>") +

      section("03", "拦截回场",
        '<div class="card">' + fieldOr("recovery.note", c.recovery && c.recovery.note, true) + "</div>") +

      section("04", "连招",
        '<div class="card">' + fieldOr("combo.note", c.combo && c.combo.note, true) + "</div>") +

      section("05", "按距离的立回",
        '<div class="card"><div class="rows">' +
          (c.ranges || []).map(function (r, i) {
            return '<div class="row"><div class="k">' + esc(r.k) + "</div>" +
              fieldOr("ranges." + i + ".v", r.v, true) + "</div>";
          }).join("") +
        "</div></div>") +

      section("06", "按百分比的立回",
        '<div class="card"><div class="rows">' +
          (c.percents || []).map(function (r, i) {
            return '<div class="row"><div class="k">' + esc(r.k) + "</div>" +
              fieldOr("percents." + i + ".v", r.v, true) + "</div>";
          }).join("") +
        "</div></div>") +

      section("07", "注意事项", renderCautions(c)) +

      '<div class="footnote">我方角色：魅塔骑士 / 共 ' + DATA.length + " 名斗士 / 改动存在浏览器里，导出后覆盖 data.js 才会永久保留。</div>";
  }

  function section(idx, title, inner) {
    return '<div class="section">' +
      '<div class="section-head"><span class="idx">' + idx + "</span><h3>" + title + "</h3></div>" +
      inner + "</div>";
  }

  function renderCautions(c) {
    var arr = c.cautions || [];
    if (!editMode) {
      if (!arr.length) return '<div class="cautions"><span class="blank">（未填写）</span></div>';
      return '<div class="cautions"><ul>' + arr.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
    }
    var rows = arr.map(function (t, i) {
      return '<div class="row"><div class="k">第 ' + (i + 1) + " 条</div>" +
        field("cautions." + i, t, true) + "</div>";
    }).join("");
    if (!rows) rows = '<div class="blank" style="padding:8px 0;">还没有注意事项，点下面「加一条」。</div>';
    return '<div class="cautions"><div class="rows">' + rows + "</div>" +
      '<button class="btn small" id="addCaution">+ 加一条</button></div>';
  }

  /* ---------- 路径读写 ---------- */
  function setPath(obj, path, value) {
    var parts = path.split(".");
    var o = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      var k = parts[i];
      if (o[k] == null) o[k] = /^\d+$/.test(parts[i + 1]) ? [] : {};
      o = o[k];
    }
    o[parts[parts.length - 1]] = value;
  }

  /* ---------- 事件 ---------- */
  function bindMainEvents() {
    var addBtn = el("addCaution");
    if (addBtn) {
      addBtn.addEventListener("click", function () {
        var c = findChar(currentId);
        collect(); // 先收当前已填的
        if (!c.cautions) c.cautions = [];
        c.cautions.push("");
        renderDetail(c);
      });
    }
  }

  /* 把页面上所有输入收进当前角色对象 */
  function collect() {
    var c = findChar(currentId);
    if (!c) return;
    var inputs = el("main").querySelectorAll("[data-path]");
    for (var i = 0; i < inputs.length; i++) {
      var inp = inputs[i];
      var path = inp.getAttribute("data-path");
      var val = inp.value;
      if (path === "stars") val = Number(val) || 0;
      if (path === "stage.pick" || path === "stage.ban") {
        val = val.split(/[、,，]/).map(function (s) { return s.trim(); }).filter(Boolean);
      }
      setPath(c, path, val);
    }
  }

  /* ---------- 顶部按钮 ---------- */
  function setEdit(on) {
    editMode = on;
    var c = findChar(currentId);
    renderDetail(c);
    bindMainEvents();
    el("btnEdit").textContent = on ? "取消" : "编辑";
    el("btnSave").style.display = on ? "" : "none";
    el("btnAdd").style.display = on ? "" : "none";
  }

  el("search").addEventListener("input", function (e) {
    var q = e.target.value.trim().toLowerCase();
    var hit = DATA.filter(function (c) {
      return c.name.toLowerCase().indexOf(q) !== -1 ||
        (c.py || "").toLowerCase().indexOf(q) !== -1 ||
        (c.en || "").toLowerCase().indexOf(q) !== -1;
    });
    renderList(hit, currentId);
  });

  el("btnEdit").addEventListener("click", function () {
    if (editMode) {
      // 取消：丢弃未保存改动，重新从 DATA 渲染
      setEdit(false);
    } else {
      setEdit(true);
    }
  });

  el("btnSave").addEventListener("click", function () {
    collect();
    var c = findChar(currentId);
    var ov = loadOverrides();
    ov[c.id] = JSON.parse(JSON.stringify(c));
    saveOverrides(ov);
    editMode = false;
    renderDetail(c);
    renderList(DATA, c.id);
    updateProgress();
    el("btnEdit").textContent = "编辑";
    el("btnSave").style.display = "none";
    el("btnAdd").style.display = "none";
    flash("已保存到浏览器。要永久保存请点「导出 data.js」。");
  });

  el("btnAdd").addEventListener("click", function () {
    collect();
    var c = findChar(currentId);
    if (!c.cautions) c.cautions = [];
    c.cautions.push("");
    renderDetail(c);
    bindMainEvents();
  });

  el("btnExport").addEventListener("click", function () {
    var out = [];
    var ov = loadOverrides();
    for (var i = 0; i < DATA.length; i++) {
      var c = DATA[i];
      out.push(ov[c.id] ? ov[c.id] : c);
    }
    var header = "/* 大乱斗 SP 对位笔记 — 数据文件\n   共 " + out.length + " 名斗士。\n   本文件由页面「导出」生成，可直接覆盖原 data.js。\n*/\n\nwindow.SMASH_DATA = ";
    var blob = new Blob([header + JSON.stringify(out, null, 2) + ";\n"], { type: "text/javascript;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    flash("已下载 data.js，用它覆盖文件夹里原文件即可。");
  });

  el("btnReset").addEventListener("click", function () {
    if (!confirm("清除浏览器里保存的所有改动？（不影响 data.js 文件）")) return;
    localStorage.removeItem(STORE_KEY);
    DATA = buildData();
    currentId = DATA.length ? DATA[0].id : null;
    editMode = false;
    renderList(DATA, currentId);
    renderDetail(findChar(currentId));
    updateProgress();
    flash("已清除浏览器改动。");
  });

  var flashTimer = null;
  function flash(msg) {
    var box = el("flash");
    box.textContent = msg;
    box.style.display = "block";
    if (flashTimer) clearTimeout(flashTimer);
    flashTimer = setTimeout(function () { box.style.display = "none"; }, 4000);
  }

  /* ---------- 启动 ---------- */
  renderList(DATA, currentId);
  renderDetail(findChar(currentId));
  updateProgress();
  bindMainEvents();
})();
