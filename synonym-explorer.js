/* synonym-explorer.js — 同义词四象限交互
   数据：data/synonym_groups.json（分组）+ data/synonym_axes.json（AI 标注） */
(function () {
  "use strict";

  var state = { groups: [], axes: [], current: null, detailWord: null, filter: "" };

  function byId(id) { return document.getElementById(id); }

  function load() {
    Promise.all([
      fetch("data/synonym_groups.json").then(function (r) { return r.json(); }),
      fetch("data/synonym_axes.json").then(function (r) { return r.json(); }),
    ]).then(function (rs) {
      state.groups = rs[0].groups || [];
      state.axes = rs[1].groups || [];
      byId("statGroups").textContent = state.axes.length;
      byId("statWords").textContent = state.axes.reduce(function (s, g) {
        return s + Object.keys(g.points || {}).length;
      }, 0);
      renderList();
      if (state.axes.length) select(state.axes[0].rank);
      window.__SYN_READY = true;
      console.log("ASSERT_JSON:" + JSON.stringify({
        groups: state.axes.length,
        words: state.axes.reduce(function (s, g) { return s + Object.keys(g.points || {}).length; }, 0),
        status: "ready",
      }));
    }).catch(function (e) {
      byId("groupList").innerHTML = '<p style="padding:12px;font-size:12px;color:var(--text-3)">数据加载失败：' + e.message + '</p>';
      window.__SYN_READY = false;
      console.log("ASSERT_JSON:" + JSON.stringify({ status: "error", message: e.message }));
    });
  }

  function renderList() {
    var q = state.filter.trim();
    var items = state.axes.filter(function (g) { return !q || g.sense.indexOf(q) >= 0; });
    byId("listCount").textContent = items.length + " / " + state.axes.length;
    var html = items.map(function (g) {
      return '<button class="se-item' + (state.current === g.rank ? " active" : "") +
        '" data-rank="' + g.rank + '" role="option" aria-selected="' + (state.current === g.rank) + '">' +
        '<span><span class="se-item-rank">' + String(g.rank).padStart(2, "0") + "</span>" + g.sense + "</span>" +
        '<span class="se-item-num">' + g.shown + "</span></button>";
    }).join("");
    byId("groupList").innerHTML = html || '<p style="padding:12px;font-size:12px;color:var(--text-3)">没有匹配的义项</p>';
    Array.prototype.forEach.call(byId("groupList").querySelectorAll(".se-item"), function (btn) {
      btn.addEventListener("click", function () { select(Number(btn.dataset.rank)); });
    });
  }

  function quadName(g, qx, qy) {
    var xx = qx ? g.axisX.high : g.axisX.low;
    var yy = qy ? g.axisY.high : g.axisY.low;
    return yy + " · " + xx;
  }

  function select(rank) {
    var g = state.axes.find(function (x) { return x.rank === rank; });
    if (!g) return;
    state.current = rank;
    state.detailWord = null;
    byId("chartTitle").textContent = g.rank + ". " + g.sense + " · " + g.shown + " 词";
    byId("chartSub").textContent = "横轴 " + g.axisX.low + " ↔ " + g.axisX.high +
      "　·　纵轴 " + g.axisY.low + " ↔ " + g.axisY.high;
    byId("detail").innerHTML = '<span class="se-detail-hint">点一个词，看它在这组里的位置与辨析。</span>';
    renderList();
    draw(g);
    console.log("ASSERT_JSON:" + JSON.stringify({
      action: "select", rank: rank, sense: g.sense,
      points: Object.keys(g.points).length, plotPoints: document.querySelectorAll("#chart .pt").length,
      axisX: g.axisX, axisY: g.axisY,
    }));
  }

  function draw(g) {
    var wrap = byId("chartWrap");
    var W = Math.max(560, Math.min(wrap.clientWidth || 760, 1000));
    var H = Math.round(W * 0.62);
    var m = { t: 44, r: 24, b: 48, l: 64 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var svg = d3.select("#chart").attr("viewBox", "0 0 " + W + " " + H);
    svg.selectAll("*").remove();

    var X = function (v) { return m.l + (v / 100) * iw; };
    var Y = function (v) { return m.t + ih - (v / 100) * ih; };

    // 四象限底色（1=左下，2=右下，3=左上，4=右上）
    var quads = [
      { x: m.l, y: m.t, w: iw / 2, h: ih / 2, c: "quad-3" },
      { x: m.l + iw / 2, y: m.t, w: iw / 2, h: ih / 2, c: "quad-4" },
      { x: m.l, y: m.t + ih / 2, w: iw / 2, h: ih / 2, c: "quad-1" },
      { x: m.l + iw / 2, y: m.t + ih / 2, w: iw / 2, h: ih / 2, c: "quad-2" },
    ];
    svg.selectAll("rect.quadrant").data(quads).join("rect")
      .attr("class", function (d) { return "quadrant " + d.c; })
      .attr("x", function (d) { return d.x; }).attr("y", function (d) { return d.y; })
      .attr("width", function (d) { return d.w; }).attr("height", function (d) { return d.h; });

    // 十字中线
    svg.append("line").attr("class", "grid-line")
      .attr("x1", X(50)).attr("x2", X(50)).attr("y1", m.t).attr("y2", m.t + ih);
    svg.append("line").attr("class", "grid-line")
      .attr("x1", m.l).attr("x2", m.l + iw).attr("y1", Y(50)).attr("y2", Y(50));

    // 轴名（写在图外）
    svg.append("text").attr("class", "axis-title")
      .attr("x", m.l).attr("y", 22).text("↑ " + g.axisY.high);
    svg.append("text").attr("class", "axis-title")
      .attr("x", m.l).attr("y", H - 12).text("↓ " + g.axisY.low);
    svg.append("text").attr("class", "axis-title")
      .attr("x", W - m.r).attr("y", 22).attr("text-anchor", "end").text(g.axisX.low + " ←");
    svg.append("text").attr("class", "axis-title")
      .attr("x", W - m.r).attr("y", H - 12).attr("text-anchor", "end").text("→ " + g.axisX.high);

    // 四角象限名
    var corners = [
      { x: m.l + 10, y: m.t + 18, t: quadName(g, 0, 1), a: "start" },
      { x: m.l + iw - 10, y: m.t + 18, t: quadName(g, 1, 1), a: "end" },
      { x: m.l + 10, y: m.t + ih - 10, t: quadName(g, 0, 0), a: "start" },
      { x: m.l + iw - 10, y: m.t + ih - 10, t: quadName(g, 1, 0), a: "end" },
    ];
    svg.selectAll("text.quad-label").data(corners).join("text")
      .attr("class", "quad-label")
      .attr("x", function (d) { return d.x; }).attr("y", function (d) { return d.y; })
      .attr("text-anchor", function (d) { return d.a; })
      .text(function (d) { return d.t; });

    // 词点：按坐标排序后做纵向碰撞避让，避免标签糊成一团
    var entries = Object.keys(g.points).map(function (w) { return { w: w, p: g.points[w] }; })
      .sort(function (a, b) { return a.p.x - b.p.x || a.p.y - b.p.y; });
    var placed = [];
    entries.forEach(function (e) {
      var bx = X(e.p.x), by = Y(e.p.y);
      var halfW = e.w.length * 3.3 + 14;
      for (var pass = 0; pass < 12; pass++) {
        var hit = placed.some(function (q) {
          return Math.abs(q.x - bx) < (q.w + halfW) * 0.92 && Math.abs(q.y - by) < 23;
        });
        if (!hit) break;
        by += 24; // 向下找空位
        if (by > m.t + ih - 12) { by = m.t + 12 + (pass % 4) * 24; }
      }
      e.bx = bx; e.by = by; e.halfW = halfW;
      placed.push({ x: bx, y: by, w: halfW });
    });
    var nodes = svg.selectAll("g.pt").data(entries).join("g")
      .attr("class", function (d) { return "pt" + (d.w.indexOf(" ") >= 0 ? " phrase" : ""); })
      .attr("transform", function (d) { return "translate(" + d.bx + "," + d.by + ")"; })
      .on("click", function (ev, d) {
        ev.stopPropagation();
        svg.selectAll("g.pt").classed("selected", false);
        d3.select(this).classed("selected", true);
        showDetail(g, d.w);
      });
    nodes.append("rect")
      .attr("x", function (d) { return -(d.w.length * 3.3 + 12); })
      .attr("y", -11)
      .attr("width", function (d) { return d.w.length * 6.6 + 24; })
      .attr("height", 22);
    nodes.append("text").attr("text-anchor", "middle").attr("dy", 4).text(function (d) { return d.w; });

    console.log("ASSERT_JSON:" + JSON.stringify({ action: "draw", sense: g.sense, nodes: nodes.size() }));
  }

  function showDetail(g, word) {
    state.detailWord = word;
    var p = g.points[word];
    var qx = p.x >= 50, qy = p.y >= 50;
    var isPhrase = word.indexOf(" ") >= 0;
    byId("detail").innerHTML =
      '<div><span class="se-detail-word">' + word + '</span>' +
      '<span class="se-detail-tag">' + (isPhrase ? "短语" : "单词") + "</span></div>" +
      '<div style="margin-top:4px">' + p.note + "</div>" +
      '<div class="se-detail-meta">所在象限：' + quadName(g, qx, qy) +
      "　·　坐标 " + Math.round(p.x) + " / " + Math.round(p.y) + "</div>";
    console.log("ASSERT_JSON:" + JSON.stringify({
      action: "detail", word: word, note: p.note, quadrant: quadName(g, qx, qy),
    }));
  }

  byId("seSearch").addEventListener("input", function (e) {
    state.filter = e.target.value;
    renderList();
  });
  byId("seThemeToggle").addEventListener("click", function () {
    var cur = document.documentElement.getAttribute("data-theme") || "light";
    var next = cur === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("vocab-theme", next); } catch (e) {}
    if (state.current) select(state.current);
  });
  window.addEventListener("resize", function () {
    if (state.current) select(state.current);
  });

  // 启动时同步主题
  try {
    var t = localStorage.getItem("vocab-theme");
    if (t) document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}

  load();
})();
