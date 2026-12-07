/* ============================================================
   大乱斗 SP 对位笔记 — 只读展示版（公开站点专用）
   本页不能编辑、不能保存；改动只在你自己的本地工作版进行。
   ============================================================ */

(function () {
  "use strict";

  var DATA = window.SMASH_DATA || [];
  var currentId = DATA.length ? DATA[0].id : null;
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
        renderList(DATA, c.id);
        renderDetail(c);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      list.appendChild(li);
    });
  }

  function section(idx, title, inner) {
    return '<div class="section">' +
      '<div class="section-head"><span class="idx">' + idx + "</span><h3>" + title + "</h3></div>" +
      inner + "</div>";
  }

  function note(value) {
    return '<div class="note">' + (value ? esc(value) : '<span class="blank">（未填写）</span>') + "</div>";
  }

  function chipRow(arr, cls) {
    if (!arr || !arr.length) return '<div class="chiprow"><span class="blank">（未选）</span></div>';
    return '<div class="chiprow">' + arr.map(function (s) {
      return '<span class="chip ' + cls + '">' + esc(s) + "</span>";
    }).join("") + "</div>";
  }

  function rows(arr) {
    if (!arr || !arr.length) return '<div class="rows"><div class="blank">（未填写）</div></div>';
    return '<div class="rows">' + arr.map(function (r) {
      return '<div class="row"><div class="k">' + esc(r.k) + "</div>" +
        '<div class="v">' + (r.v ? esc(r.v) : '<span class="blank">（未填写）</span>') + "</div></div>";
    }).join("") + "</div>";
  }

  function renderDetail(c) {
    if (!c) { el("main").innerHTML = '<div class="empty">没有数据</div>'; return; }
    var m = MATCHUP_LABEL[c.matchup];

    var badges = "";
    badges += m ? '<span class="badge ' + m.cls + '">相性 ' + m.text + "</span>"
                : '<span class="badge">相性 未评</span>';
    badges += '<span class="badge stars">' + stars(c.stars) + (c.stars ? "" : " 未评") + "</span>";
    badges += '<span class="badge">拦截回场 ' + esc((c.recovery && c.recovery.level) || "未评") + "</span>";
    badges += '<span class="badge">连招 ' + esc((c.combo && c.combo.level) || "未评") + "</span>";

    var cautions = (c.cautions && c.cautions.length)
      ? '<div class="cautions"><ul>' + c.cautions.map(function (t) {
          return "<li>" + esc(t) + "</li>";
        }).join("") + "</ul></div>"
      : '<div class="cautions"><span class="blank">（未填写）</span></div>';

    el("main").innerHTML =
      '<div class="hero">' +
        (c.icon ? '<div class="heroicon"><img src="' + esc(c.icon) + '" alt="' + esc(c.name) + '"></div>' : "") +
        '<div class="herobody">' +
          '<div class="kana">' + esc(c.en) + "</div>" +
          "<h2>" + esc(c.name) + "</h2>" +
          '<div class="badges">' + badges + "</div>" +
          (!isDone(c) ? '<div class="draftbar"><b>还没整理</b> — 这个角色的内容尚未填写。</div>' : "") +
        "</div>" +
      "</div>" +

      section("01", "棘手度",
        '<div class="card"><div class="starrow"><span class="s">' + stars(c.stars) + "</span></div>" +
        note(c.stage && c.stage.note) +
        '<div class="legend">★1＝轻松／★3＝五五开／★5＝接近无解</div></div>') +

      section("02", "场地选择",
        '<div class="card">' +
          '<div class="chiprole pick">想选</div>' + chipRow((c.stage && c.stage.pick) || [], "pick") +
          '<div class="chiprole ban">想避开</div>' + chipRow((c.stage && c.stage.ban) || [], "ban") +
        "</div>") +

      section("03", "拦截回场", '<div class="card">' + note(c.recovery && c.recovery.note) + "</div>") +
      section("04", "连招", '<div class="card">' + note(c.combo && c.combo.note) + "</div>") +
      section("05", "按距离的立回", '<div class="card">' + rows(c.ranges) + "</div>") +
      section("06", "按百分比的立回", '<div class="card">' + rows(c.percents) + "</div>") +
      section("07", "注意事项", cautions) +

      '<div class="footnote">我方角色：魅塔骑士 / 共 ' + DATA.length + " 名斗士 / 本页为只读展示。</div>";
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

  renderList(DATA, currentId);
  renderDetail(findChar(currentId));
})();
