(() => {
  "use strict";

  const MARKETS = [
    {
      id: "uk",
      name: "United Kingdom",
      importsB: 3.36,
      importsLabel: "$3.36B",
      growth: "+11%",
      uv: 131.5,
      uvLabel: "$131.5",
      share: 13.6,
      shareLabel: "13.6%",
      indiaExportsM: 457.3,
      accessLabel: "2→0%* (4)",
      riskLabel: "End-mkt (5)",
      scores: [3, 4, 5, 4, 4, 5],
    },
    {
      id: "uae",
      name: "UAE",
      importsB: 19.85,
      importsLabel: "$19.85B",
      growth: "+22%",
      uv: 103.6,
      uvLabel: "$103.6",
      share: 31.8,
      shareLabel: "31.8%",
      indiaExportsM: 6312.3,
      accessLabel: "0% CEPA (3)",
      riskLabel: "Hub/51% (2)",
      scores: [5, 5, 3, 5, 3, 2],
    },
    {
      id: "malaysia",
      name: "Malaysia",
      importsB: 1.90,
      importsLabel: "$1.90B",
      growth: "+33%",
      uv: 91.2,
      uvLabel: "$91.2",
      share: 12.3,
      shareLabel: "12.3%",
      indiaExportsM: 233.7,
      accessLabel: "0% MFN (5)",
      riskLabel: "Reg. mkt (4)",
      scores: [2, 5, 2, 4, 5, 4],
    },
    {
      id: "singapore",
      name: "Singapore",
      importsB: 5.78,
      importsLabel: "$5.78B",
      growth: "+14%",
      uv: 93.5,
      uvLabel: "$93.5",
      share: 10.0,
      shareLabel: "10.0%",
      indiaExportsM: 578.0,
      accessLabel: "0% MFN (5)",
      riskLabel: "Reg. hub (3)",
      scores: [4, 4, 2, 3, 5, 3],
    },
    {
      id: "hk",
      name: "Hong Kong",
      importsB: 19.31,
      importsLabel: "$19.31B",
      growth: "+6%",
      uv: 127.7,
      uvLabel: "$127.7",
      share: 1.5,
      shareLabel: "1.5%",
      indiaExportsM: 289.7,
      accessLabel: "0% MFN (4)",
      riskLabel: "Re-exp. (3)",
      scores: [5, 3, 4, 1, 4, 3],
    },
  ];

  const PRESETS = {
    base: { label: "Base (Balanced)", weights: [20, 15, 15, 15, 15, 20] },
    risk: { label: "Risk & Access-First", weights: [10, 10, 15, 10, 25, 30] },
    growth: { label: "Size & Growth-Seeker", weights: [35, 25, 10, 15, 10, 5] },
  };

  const ACCESS_BRIEFS = {
    uk: {
      title: "United Kingdom — Tariffs, Parity & Statutory Rules (MacMap 2026)",
      sub: "India–UK CETA eliminates India's 2% MFN disadvantage against Italy and Türkiye; zero anti-dumping or countervailing duties apply.",
      tariffTable: [
        { exporter: "India (Us)", mfn: "2.0%", applied: "0.0% (Jul 2026 India–UK CETA; 2% MacMap base)", remedies: "None", impact: "Full zero-duty parity with Certificate of Origin", highlight: true },
        { exporter: "Italy (#1 Rival)", mfn: "2.0%", applied: "0.0% (UK–EU TCA)", remedies: "None", impact: "Zero-duty incumbent", highlight: false },
        { exporter: "Türkiye (#2)", mfn: "2.0%", applied: "0.0% (UK–Turkey FTA)", remedies: "None", impact: "Zero-duty incumbent", highlight: false },
      ],
      ntmHeadline: "Non-Tariff Measures: 0 in MacMap (SPS = 0) + 3 Binding UK Rules",
      ntmBullets: [
        "<strong>MacMap Count &amp; SPS:</strong> 0 measures logged in MacMap (No data available) and SPS = 0 (inorganic precious metal; no sanitary checks). Three UK statutory rules govern clearance:",
        "<strong>1. TBT — Mandatory Hallmarking:</strong> UK Hallmarking Act 1973 requires a UK Assay Office 916 fineness stamp on all gold jewellery &gt;1 gram.",
        "<strong>2. TBT — Chemical Safety (UK REACH):</strong> Strict statutory limits on nickel release, cadmium, and lead content in gold alloys.",
        "<strong>3. Licensing &amp; Provenance:</strong> CETA Certificate of Origin &amp; RJC/AML provenance (22K unstudded SKU 7113.19.11 avoids Kimberley Process diamond delays).",
      ],
    },
    uae: {
      title: "UAE (Plan B) — High Volume CEPA Hub with Heavy NTM Friction",
      sub: "Largest global importer ($19.85B, +22% 5Y) with 0% India–UAE CEPA tariff, but serves as a Gulf re-export hub.",
      tariffTable: [
        { exporter: "India (Plan B)", mfn: "5.0%", applied: "0.0% (India–UAE CEPA)", remedies: "None", impact: "Duty-free access; already 51.4% of India's exports", highlight: true },
        { exporter: "Italy (#1 Rival)", mfn: "5.0%", applied: "5.0% MFN", remedies: "None", impact: "India holds 5% tariff preference over EU peers", highlight: false },
        { exporter: "Türkiye (#2)", mfn: "5.0%", applied: "0.0% (UAE–Türkiye CEPA)", remedies: "None", impact: "Zero-duty direct competitor in Dubai souks", highlight: false },
      ],
      ntmHeadline: "Non-Tariff Measures: 13 NTMs Logged in MacMap + Corridor Risk",
      ntmBullets: [
        "<strong>13 Active NTMs:</strong> Strict Dubai Multi Commodities Centre (DMCC) provenance, hallmarking, customs valuation, and AML/KYC documentation checks.",
        "<strong>Concentration &amp; Hub Risk:</strong> UAE already absorbs 51.4% of India's HS 711319 exports (HHI 0.56) and routes via Strait of Hormuz air/sea corridors.",
        "<strong>Role in Strategy:</strong> Held as high-volume Plan B (3.80 Base score; 3.30 Risk-First) to absorb excess workshop capacity if UK demand slows.",
      ],
    },
    malaysia: {
      title: "Malaysia — Fast-Growing Regional Consumer Market (+33% 5Y)",
      sub: "Ranks #3 in Base (3.60) and #2 in Risk & Access-First (3.85) with clean 0% MFN access.",
      tariffTable: [
        { exporter: "India", mfn: "0.0%", applied: "0.0% MFN", remedies: "None", impact: "Open zero-duty access; strong diaspora 22K demand", highlight: true },
        { exporter: "Italy / Türkiye", mfn: "0.0%", applied: "0.0% MFN", remedies: "None", impact: "Equal 0% MFN tariff footing", highlight: false },
      ],
      ntmHeadline: "Market Access Profile: 0% MFN + Regional Standards",
      ntmBullets: [
        "<strong>Tariff &amp; Access Score (5/5):</strong> 0% MFN keeps border friction low for Indian bridal &amp; temple gold SKUs.",
        "<strong>Unit Value Constraint:</strong> India FOB averages $91.2/g (vs. $131.5/g in UK), limiting premium realization on studded SKUs.",
      ],
    },
    singapore: {
      title: "Singapore — Clean 0% MFN Hub & Secondary Contingency",
      sub: "$5.78B import market (+14% 5Y) with 0% MFN duty; ideal secondary allocation alongside UAE if UK slows.",
      tariffTable: [
        { exporter: "India", mfn: "0.0%", applied: "0.0% MFN", remedies: "None", impact: "Zero-duty freeport access; 10.0% India share", highlight: true },
        { exporter: "Italy / Türkiye", mfn: "0.0%", applied: "0.0% MFN", remedies: "None", impact: "Equal 0% MFN duty parity", highlight: false },
      ],
      ntmHeadline: "Market Access Profile: 0% MFN + Strict AML Compliance",
      ntmBullets: [
        "<strong>Tariff &amp; Access Score (5/5):</strong> Zero import duty and fast Changi bonded vault clearance.",
        "<strong>Strategic Fit:</strong> Regional hub ($93.5/g FOB) serving ASEAN luxury buyers; listed as Plan B alongside UAE.",
      ],
    },
    hk: {
      title: "Hong Kong — High-Realization Freeport ($127.7/g) with Low India Share",
      sub: "$19.31B import scale and 0% MFN duty, but acts largely as a Greater China re-export hub (1.5% India share).",
      tariffTable: [
        { exporter: "India", mfn: "0.0%", applied: "0.0% MFN", remedies: "None", impact: "0% freeport access, but only 1.5% market share", highlight: true },
        { exporter: "China / Italy", mfn: "0.0%", applied: "0.0% MFN", remedies: "None", impact: "Dominant mainland & European trade networks", highlight: false },
      ],
      ntmHeadline: "Market Access Profile: Freeport Entry vs. Re-Export Structure",
      ntmBullets: [
        "<strong>High Price Point ($127.7/g):</strong> Second only to UK ($131.5/g) for India's diamond-studded export mix.",
        "<strong>Why Ranked #5 (3.40):</strong> Slowest 5Y growth (+6%), tiny 1.5% India penetration, and high re-export pass-through risk.",
      ],
    },
  };

  const DEFAULTS = {
    shP: 9.12,
    shW: 1.75,
    indUv: 106.06,
    worldUv: 62.26,
    preset: "base",
    weights: [20, 15, 15, 15, 15, 20],
    pcsWk: 35,
    wks: 48,
    gramsPc: 10,
    fobPrice: 1150,
    fxRate: 86,
    costBullion: 880,
    costMaking: 120,
    fixedCost: 120,
    accessMarket: "uk",
    checks: [false, false, false, false, false, false, false, false],
  };

  const state = structuredClone(DEFAULTS);

  const el = (id) => document.getElementById(id);

  function fmtCurrency(num, decimals = 0) {
    const sign = num < 0 ? "-" : "";
    const abs = Math.abs(num);
    return `${sign}$${abs.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}`;
  }

  function fmtSignedUsd(num) {
    const sign = num > 0 ? "+" : num < 0 ? "-" : "";
    return `${sign}$${Math.abs(Math.round(num)).toLocaleString("en-US")}`;
  }

  function fmtSignedK(num) {
    const sign = num > 0 ? "+" : num < 0 ? "-" : "";
    return `${sign}$${(Math.abs(num) / 1000).toFixed(1)}k`;
  }

  function bindPairedControl(rangeId, numId, key) {
    const rangeEl = el(rangeId);
    const numEl = el(numId);

    const sync = (val) => {
      const parsed = parseFloat(val);
      if (Number.isNaN(parsed)) return;
      const min = parseFloat(rangeEl.min);
      const max = parseFloat(rangeEl.max);
      const clamped = Math.min(max, Math.max(min, parsed));
      state[key] = clamped;
      rangeEl.value = clamped;
      numEl.value = clamped;
      renderAll();
    };

    rangeEl.addEventListener("input", (e) => sync(e.target.value));
    numEl.addEventListener("input", (e) => {
      const raw = parseFloat(e.target.value);
      if (!Number.isNaN(raw)) {
        state[key] = raw;
        rangeEl.value = Math.min(parseFloat(rangeEl.max), Math.max(parseFloat(rangeEl.min), raw));
        renderAll();
      }
    });
    numEl.addEventListener("blur", () => sync(numEl.value));
  }

  function computeNormalizedWeights() {
    const sum = state.weights.reduce((a, b) => a + b, 0);
    if (sum <= 0) return [20, 15, 15, 15, 15, 20].map((w) => w / 100);
    return state.weights.map((w) => w / sum);
  }

  function computeMarketRankings() {
    const norm = computeNormalizedWeights();
    return MARKETS.map((m) => {
      const score = m.scores.reduce((acc, s, idx) => acc + s * norm[idx], 0);
      return { ...m, score };
    }).sort((a, b) => b.score - a.score);
  }

  function renderStep2() {
    const isBaseRca = Math.abs(state.shP - 9.12) < 0.001 && Math.abs(state.shW - 1.75) < 0.001;
    const rca = isBaseRca ? 5.20 : state.shP / Math.max(0.01, state.shW);
    const uvRatio = state.indUv / Math.max(1, state.worldUv);

    el("rcaFormulaText").innerHTML = `RCA = ${state.shP.toFixed(2)}% ÷ ${state.shW.toFixed(2)}% = <strong>${rca.toFixed(2)}</strong>`;
    const badge = el("rcaStrengthBadge");
    if (rca >= 4) {
      badge.textContent = "Strong (>4)";
      badge.className = "badge-strong";
    } else if (rca >= 1) {
      badge.textContent = "Competitive (1–4)";
      badge.className = "badge-gold";
    } else {
      badge.textContent = "Disadvantage (<1)";
      badge.className = "badge-gold";
    }
    el("rcaBaseNote").style.display = isBaseRca ? "block" : "none";

    el("uvFormulaText").innerHTML = `$${state.indUv.toFixed(2)}/g ÷ $${state.worldUv.toFixed(2)}/g = <strong>${uvRatio.toFixed(2)}×</strong> value-add edge`;
    const ukVsGlobal = ((131.5 / Math.max(1, state.indUv)) - 1) * 100;
    const sign = ukVsGlobal >= 0 ? "+" : "";
    el("ukPremiumNote").textContent = `UK FOB: $131.5/g (${sign}${ukVsGlobal.toFixed(0)}%)`;

    return { rca, uvRatio };
  }

  function renderStep3() {
    const norm = computeNormalizedWeights();
    norm.forEach((w, i) => {
      el(`w${i}Pct`).textContent = `${(w * 100).toFixed(state.weights.reduce((a, b) => a + b, 0) === 100 ? 0 : 1)}%`;
    });

    const pctLabels = norm.map((w) => `${(w * 100).toFixed(0)}%`);
    el("weightSumNote").textContent =
      `Active normalized weights: ${pctLabels[0]} Size / ${pctLabels[1]} Growth / ${pctLabels[2]} Price / ${pctLabels[3]} Share / ${pctLabels[4]} Access / ${pctLabels[5]} Risk (Total = 100%)`;

    const ranked = computeMarketRankings();
    const winner = ranked[0];
    const runner = ranked[1];

    el("marketWinnerBanner").innerHTML =
      `<strong>${winner.name}</strong> wins with <strong>${winner.score.toFixed(2)}</strong> / 5 <span class="planb-tag">Runner-up: ${runner.name} (${runner.score.toFixed(2)})</span>`;

    const barsHtml = ranked
      .map((m, idx) => {
        const pct = (m.score / 5) * 100;
        const fillClass = idx === 0 ? "winner" : idx === 1 ? "runner" : "other";
        return `
          <div>
            <div class="mkt-bar-head">
              <span><strong>#${idx + 1} ${m.name}</strong></span>
              <span><strong>${m.score.toFixed(2)}</strong> / 5.00</span>
            </div>
            <div class="mkt-track">
              <div class="mkt-fill ${fillClass}" style="width: ${pct.toFixed(1)}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
    el("marketBarChart").innerHTML = barsHtml;

    const rowsHtml = ranked
      .map((m, idx) => {
        const cls = idx === 0 ? "highlight-green" : "";
        return `
          <tr class="${cls}">
            <td><strong>${m.name}</strong></td>
            <td class="num">${m.importsLabel} <span class="score-pill">(${m.scores[0]})</span></td>
            <td class="num">${m.growth} <span class="score-pill">(${m.scores[1]})</span></td>
            <td class="num">${m.uvLabel} <span class="score-pill">(${m.scores[2]})</span></td>
            <td class="num">${m.shareLabel} <span class="score-pill">(${m.scores[3]})</span></td>
            <td>${m.accessLabel}</td>
            <td>${m.riskLabel}</td>
            <td class="num"><strong>${m.score.toFixed(2)} (#${idx + 1})</strong></td>
          </tr>
        `;
      })
      .join("");
    el("marketEvidenceBody").innerHTML = rowsHtml;

    return { winner, runner };
  }

  function renderStep4(winner) {
    const totalPcs = Math.round(state.pcsWk * state.wks);
    const totalKg = (totalPcs * state.gramsPc) / 1000;
    const revenue = totalPcs * state.fobPrice;
    const revenueM = revenue / 1e6;
    const revenueCr = (revenue * state.fxRate) / 1e7;
    const perGram = state.fobPrice / Math.max(0.5, state.gramsPc);

    el("volFormulaLine1").innerHTML =
      `${state.pcsWk} pcs/wk × ${state.wks} wks = <strong>${totalPcs.toLocaleString("en-US")} pcs</strong> (${totalKg.toFixed(1)} kg)`;
    el("volFormulaLine2").innerHTML =
      `${totalPcs.toLocaleString("en-US")} pcs × ${fmtCurrency(state.fobPrice)} = <strong>${fmtCurrency(revenue)}</strong> ($${revenueM.toFixed(2)}M ≈ ₹${revenueCr.toFixed(2)} cr)`;

    el("sanityMarketName").textContent = winner.name;
    el("sanityMktImports").textContent = winner.importsLabel;
    el("sanityIndiaExports").textContent = `$${winner.indiaExportsM.toFixed(1)}M (${winner.shareLabel})`;
    el("sanityPerGram").textContent = `$${perGram.toFixed(1)} / g`;
    el("sanityBenchPerGram").textContent = `$${winner.uv.toFixed(1)} / g`;

    const mktSharePct = (revenue / (winner.importsB * 1e9)) * 100;
    const indiaSharePct = (revenue / (winner.indiaExportsM * 1e6)) * 100;

    el("sanityMktShare").textContent = `${mktSharePct.toFixed(3)}%`;
    el("sanityShareDesc").textContent =
      `of ${winner.name} HS 711319 imports (${indiaSharePct.toFixed(2)}% of India's $${winner.indiaExportsM.toFixed(1)}M exports to ${winner.name})`;

    let verdict = "";
    if (mktSharePct < 0.2) {
      verdict = `Conservative & realistic B2B launch — requires ${indiaSharePct.toFixed(2)}% of India's existing ${winner.name} jewellery shipments.`;
    } else if (mktSharePct < 1.0) {
      verdict = `Ambitious scale-up target — capturing ${indiaSharePct.toFixed(2)}% of India's current ${winner.name} flow.`;
    } else {
      verdict = `Aggressive market share capture — requires significant new wholesale accounts and capacity expansion.`;
    }
    el("sanityVerdict").textContent = verdict;

    el("priceCalibText").innerHTML =
      `At <strong>$${perGram.toFixed(1)}/g</strong> (${fmtCurrency(state.fobPrice)} for ${state.gramsPc}g), our B2B wholesale FOB aligns with India's $106.5/g DGCIS benchmark ($${state.indUv.toFixed(1)}/g Trade Map global) and ${winner.name} FOB benchmark ($${winner.uv.toFixed(1)}/g).`;

    return { totalPcs, totalKg, revenue, revenueCr, perGram };
  }

  function renderStep5(totalPcs, revenue) {
    const varCost = state.costBullion + state.costMaking;
    const margin = state.fobPrice - varCost;
    const fixedUsd = state.fixedCost * 1000;

    const varPct = (varCost / Math.max(1, state.fobPrice)) * 100;
    const marginPct = (margin / Math.max(1, state.fobPrice)) * 100;

    const bePcs = margin > 0 ? Math.ceil(fixedUsd / margin) : Infinity;
    const beRev = Number.isFinite(bePcs) ? bePcs * state.fobPrice : Infinity;
    const bePct = Number.isFinite(bePcs) && totalPcs > 0 ? (bePcs / totalPcs) * 100 : Infinity;

    const baseProfit = totalPcs * margin - fixedUsd;
    const cushion = Number.isFinite(bePcs) ? totalPcs - bePcs : -totalPcs;

    const stress1Vol = Math.round(totalPcs * 0.75);
    const stress1Margin = margin - 40;
    const stress1Profit = stress1Vol * stress1Margin - fixedUsd;

    const stress2Vol = Math.round(totalPcs * 0.65);
    const dutyShock = state.fobPrice * 0.02;
    const stress2Margin = margin - (dutyShock + 22);
    const stress2Profit = Math.round(stress2Vol * stress2Margin - fixedUsd);

    el("econVarCost").textContent = `${fmtCurrency(varCost)} / pc`;
    el("econVarPct").textContent = `${varPct.toFixed(1)}% of FOB`;

    const marginEl = el("econMargin");
    marginEl.textContent = `${fmtCurrency(margin)} / pc`;
    marginEl.className = margin > 0 ? "green" : "red";
    el("econMarginPct").textContent = `${marginPct.toFixed(1)}% of FOB`;

    el("econBePcs").textContent = Number.isFinite(bePcs) ? `${bePcs.toLocaleString("en-US")} pcs` : "Unprofitable";
    el("econBeNote").textContent = Number.isFinite(bePcs)
      ? `${bePct.toFixed(1)}% of plan (${fmtCurrency(beRev / 1000, 0)}k)`
      : "Variable cost exceeds FOB";

    const cushEl = el("econCushion");
    cushEl.textContent = Number.isFinite(bePcs)
      ? `${cushion >= 0 ? "+" : ""}${cushion.toLocaleString("en-US")} pcs`
      : "N/A";
    cushEl.className = cushion >= 0 ? "green" : "red";
    el("econBaseProfit").textContent = `Base Profit: ${fmtSignedUsd(baseProfit)}`;

    el("beChartTitle").textContent = Number.isFinite(bePct)
      ? `Break-Even Analysis (${bePct.toFixed(1)}% of Plan)`
      : "Break-Even Analysis (Negative Margin)";

    const s1PctDrop = baseProfit > 0 ? (((stress1Profit - baseProfit) / baseProfit) * 100).toFixed(1) : "—";
    el("stressTableBody").innerHTML = `
      <tr class="highlight-green">
        <td><strong>Base Case</strong></td>
        <td>Planned ${state.wks} wks, 0% CETA duty, GML hedged</td>
        <td class="num">${totalPcs.toLocaleString("en-US")}</td>
        <td class="num">${fmtCurrency(margin)}/pc</td>
        <td class="num"><strong class="${baseProfit >= 0 ? "green" : "red"}">${fmtSignedUsd(baseProfit)}</strong></td>
      </tr>
      <tr>
        <td><strong>Stress 1: Gold Spike</strong></td>
        <td>+20% bullion surge; buyers downsize (−25% vol); +$40/pc unhedged squeeze</td>
        <td class="num">${stress1Vol.toLocaleString("en-US")}</td>
        <td class="num">${fmtCurrency(stress1Margin)}/pc</td>
        <td class="num"><strong class="${stress1Profit >= 0 ? "amber" : "red"}">${fmtSignedUsd(stress1Profit)}</strong> ${baseProfit > 0 ? `<small>(${s1PctDrop}%)</small>` : ""}</td>
      </tr>
      <tr>
        <td><strong>Stress 2: Duty + Shock</strong></td>
        <td>CETA delay (2% MFN = +$${dutyShock.toFixed(0)}/pc) + assay rework &amp; insurance (+$22/pc); −35% vol</td>
        <td class="num">${stress2Vol.toLocaleString("en-US")}</td>
        <td class="num">${fmtCurrency(stress2Margin)}/pc</td>
        <td class="num"><strong class="${stress2Profit >= 0 ? "green" : "red"}">${fmtSignedUsd(stress2Profit)}</strong> ${stress2Profit < 0 ? "<small>(Loss)</small>" : ""}</td>
      </tr>
    `;

    el("stressTakeaway").innerHTML =
      `<strong>Takeaway:</strong> Cushion of ${cushion >= 0 ? cushion.toLocaleString("en-US") : 0} pieces above break-even ${
        stress1Profit >= 0
          ? `absorbs a 25% volume drop + $40/pc cost spike profitably (${fmtSignedK(stress1Profit)}).`
          : `is wiped out under Stress 1 (${fmtSignedK(stress1Profit)}).`
      } ${
        stress2Profit < 0
          ? `A simultaneous 35% volume crash and 2% duty/assay shock turns negative (${fmtSignedK(stress2Profit)}), triggering Plan B (UAE 0% CEPA / Singapore 0% MFN).`
          : `Even Stress 2 remains positive (${fmtSignedK(stress2Profit)}) under current parameters.`
      }`;

    renderBreakEvenSvg({ totalPcs, revenue, varCost, fixedUsd, bePcs, beRev, baseProfit });
    renderStressBarSvg({ totalPcs, baseProfit, stress1Profit, stress2Profit });

    return { bePcs, bePct, baseProfit, stress2Profit };
  }

  function renderBreakEvenSvg({ totalPcs, revenue, varCost, fixedUsd, bePcs, beRev, baseProfit }) {
    const svg = el("breakEvenSvg");
    const W = 480;
    const H = 215;
    const pad = { l: 52, r: 22, t: 22, b: 36 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;

    const maxVol = Math.max(totalPcs * 1.12, Number.isFinite(bePcs) ? bePcs * 1.2 : 1000, 100);
    const maxCostAtMaxVol = fixedUsd + varCost * maxVol;
    const maxRevAtMaxVol = state.fobPrice * maxVol;
    const maxUsd = Math.max(maxCostAtMaxVol, maxRevAtMaxVol, revenue, 10000);

    const x = (v) => pad.l + (v / maxVol) * pw;
    const y = (u) => pad.t + ph - (u / maxUsd) * ph;

    const yTicks = 4;
    let gridHtml = "";
    for (let i = 0; i <= yTicks; i++) {
      const val = (maxUsd * i) / yTicks;
      const py = y(val);
      gridHtml += `<line x1="${pad.l}" y1="${py}" x2="${W - pad.r}" y2="${py}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 3" />`;
      gridHtml += `<text x="${pad.l - 7}" y="${py + 3}" text-anchor="end" fill="#989080" font-size="10">$${Math.round(val / 1000)}k</text>`;
    }

    const xTicks = 4;
    for (let i = 0; i <= xTicks; i++) {
      const v = Math.round((maxVol * i) / xTicks);
      const px = x(v);
      gridHtml += `<text x="${px}" y="${H - 15}" text-anchor="middle" fill="#989080" font-size="10">${v}</text>`;
    }

    const revLine = `<line x1="${x(0)}" y1="${y(0)}" x2="${x(maxVol)}" y2="${y(maxRevAtMaxVol)}" stroke="#10b981" stroke-width="2.5" />`;
    const costLine = `<line x1="${x(0)}" y1="${y(fixedUsd)}" x2="${x(maxVol)}" y2="${y(maxCostAtMaxVol)}" stroke="#f6f1e4" stroke-width="2" stroke-dasharray="5 4" />`;

    let markersHtml = "";
    if (Number.isFinite(bePcs) && bePcs <= maxVol) {
      const bx = x(bePcs);
      const by = y(beRev);
      markersHtml += `<circle cx="${bx}" cy="${by}" r="5.5" fill="#f59e0b" stroke="#17191d" stroke-width="1.5" />`;
      markersHtml += `<text x="${Math.min(bx + 9, W - 135)}" y="${Math.min(by + 16, H - pad.b - 6)}" fill="#f59e0b" font-size="10.5" font-weight="700">BE: ${bePcs} pcs ($${Math.round(beRev / 1000)}k)</text>`;
    }

    const pxPlan = x(totalPcs);
    const pyPlan = y(revenue);
    markersHtml += `<circle cx="${pxPlan}" cy="${pyPlan}" r="5.5" fill="#6ee7b7" stroke="#17191d" stroke-width="1.5" />`;
    markersHtml += `<text x="${Math.max(pxPlan - 125, pad.l + 6)}" y="${Math.max(pyPlan - 10, 16)}" fill="#6ee7b7" font-size="10.5" font-weight="700">Plan: ${totalPcs} (${fmtSignedK(baseProfit)})</text>`;

    svg.innerHTML = `
      ${gridHtml}
      <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="rgba(255,255,255,0.22)" />
      <line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="rgba(255,255,255,0.22)" />
      ${revLine}
      ${costLine}
      ${markersHtml}
      <g id="beCrosshair" visibility="hidden">
        <line id="beCrossLine" x1="0" y1="${pad.t}" x2="0" y2="${H - pad.b}" stroke="rgba(236, 201, 119, 0.75)" stroke-width="1.2" stroke-dasharray="3 3" />
        <circle id="beCrossRev" cx="0" cy="0" r="4.5" fill="#10b981" stroke="#fff" stroke-width="1.5" />
        <circle id="beCrossCost" cx="0" cy="0" r="4.5" fill="#f6f1e4" stroke="#17191d" stroke-width="1.5" />
      </g>
      <rect id="beHitArea" x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="transparent" style="cursor: crosshair; touch-action: none;" />
      <text x="${W / 2}" y="${H - 2}" text-anchor="middle" fill="#989080" font-size="9.5">Annual Volume (10g 22K Pieces)</text>
    `;

    const hit = svg.querySelector("#beHitArea");
    const cross = svg.querySelector("#beCrosshair");
    const crossLine = svg.querySelector("#beCrossLine");
    const crossRev = svg.querySelector("#beCrossRev");
    const crossCost = svg.querySelector("#beCrossCost");
    const hintEl = el("beHoverHint");
    const defaultHint = "Hover or tap across the Break-Even chart to inspect volume, revenue, total cost & profit.";

    const updateCrosshair = (clientX) => {
      const rect = svg.getBoundingClientRect();
      if (!rect.width) return;
      const svgX = ((clientX - rect.left) / rect.width) * W;
      const clampedX = Math.min(W - pad.r, Math.max(pad.l, svgX));
      const v = Math.round(((clampedX - pad.l) / pw) * maxVol);
      const revAtV = v * state.fobPrice;
      const costAtV = fixedUsd + varCost * v;
      const profAtV = revAtV - costAtV;

      const px = x(v);
      cross.setAttribute("visibility", "visible");
      crossLine.setAttribute("x1", px);
      crossLine.setAttribute("x2", px);
      crossRev.setAttribute("cx", px);
      crossRev.setAttribute("cy", y(revAtV));
      crossCost.setAttribute("cx", px);
      crossCost.setAttribute("cy", y(costAtV));

      if (hintEl) {
        hintEl.innerHTML = `At <strong>${v.toLocaleString("en-US")} pcs</strong> → Revenue: <strong>$${(revAtV / 1000).toFixed(1)}k</strong> · Cost: <strong>$${(costAtV / 1000).toFixed(1)}k</strong> · Profit: <strong class="${profAtV >= 0 ? "green" : "red"}">${fmtSignedUsd(profAtV)}</strong>`;
      }
    };

    hit.addEventListener("pointermove", (e) => updateCrosshair(e.clientX));
    hit.addEventListener("pointerdown", (e) => updateCrosshair(e.clientX));
    hit.addEventListener("pointerleave", () => {
      cross.setAttribute("visibility", "hidden");
      if (hintEl) hintEl.textContent = defaultHint;
    });
  }

  function renderStressBarSvg({ totalPcs, baseProfit, stress1Profit, stress2Profit }) {
    const svg = el("stressBarSvg");
    const W = 480;
    const H = 185;
    const pad = { l: 52, r: 22, t: 24, b: 38 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;

    const vals = [baseProfit, stress1Profit, stress2Profit];
    const maxV = Math.max(20000, ...vals) * 1.18;
    const minV = Math.min(-15000, ...vals) * 1.25;
    const span = maxV - minV;

    const y = (v) => pad.t + ((maxV - v) / span) * ph;
    const yZero = y(0);

    const bars = [
      { label: `Base Case (${totalPcs} pcs)`, val: baseProfit, color: baseProfit >= 0 ? "#10b981" : "#f87171" },
      { label: "Stress 1: Gold Spike (-25%)", val: stress1Profit, color: stress1Profit >= 0 ? "#f59e0b" : "#f87171" },
      { label: "Stress 2: Duty + Shock (-35%)", val: stress2Profit, color: stress2Profit >= 0 ? "#6ee7b7" : "#ef4444" },
    ];

    let html = `
      <line x1="${pad.l}" y1="${yZero}" x2="${W - pad.r}" y2="${yZero}" stroke="rgba(246,241,228,0.45)" stroke-width="1.2" />
      <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="rgba(255,255,255,0.2)" />
      <text x="${pad.l - 7}" y="${yZero + 3}" text-anchor="end" fill="#989080" font-size="10">$0</text>
      <text x="${pad.l - 7}" y="${pad.t + 8}" text-anchor="end" fill="#989080" font-size="10">+$${Math.round(maxV / 1000)}k</text>
    `;

    const colW = pw / 3;
    const barW = 54;

    bars.forEach((b, i) => {
      const cx = pad.l + colW * i + colW / 2;
      const bx = cx - barW / 2;
      const byVal = y(b.val);
      const top = Math.min(byVal, yZero);
      const h = Math.max(2, Math.abs(yZero - byVal));
      const labelY = b.val >= 0 ? top - 6 : top + h + 12;

      html += `<rect x="${bx}" y="${top}" width="${barW}" height="${h}" rx="5" fill="${b.color}" />`;
      html += `<text x="${cx}" y="${labelY}" text-anchor="middle" fill="${b.color}" font-size="11" font-weight="700">${fmtSignedK(b.val)}</text>`;
      html += `<text x="${cx}" y="${H - 12}" text-anchor="middle" fill="#cbc2b0" font-size="10">${b.label}</text>`;
    });

    svg.innerHTML = html;
  }

  function renderStep6() {
    const brief = ACCESS_BRIEFS[state.accessMarket];
    const tariffRows = brief.tariffTable
      .map(
        (r) => `
      <tr class="${r.highlight ? "highlight-green" : ""}">
        <td><strong>${r.exporter}</strong></td>
        <td class="num">${r.mfn}</td>
        <td>${r.applied}</td>
        <td>${r.remedies}</td>
        <td>${r.impact}</td>
      </tr>
    `
      )
      .join("");

    el("accessBriefCard").innerHTML = `
      <h3>${brief.title}</h3>
      <p class="card-sub">${brief.sub}</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Exporter</th>
              <th class="num">MFN</th>
              <th>Applied / Pref. Tariff</th>
              <th>Remedies</th>
              <th>Competitive Impact</th>
            </tr>
          </thead>
          <tbody>${tariffRows}</tbody>
        </table>
      </div>
      <div class="callout-list">
        <h4>${brief.ntmHeadline}</h4>
        <ul>${brief.ntmBullets.map((b) => `<li>${b}</li>`).join("")}</ul>
      </div>
    `;

    const doneCount = state.checks.filter(Boolean).length;
    const readyPct = Math.round((doneCount / state.checks.length) * 100);
    el("localReadyBadge").textContent = `Ready: ${readyPct}%`;
    return readyPct;
  }

  function renderManifest({ winner, rca, uvRatio, totalPcs, totalKg, revenue, revenueCr, bePcs, bePct, baseProfit, stress2Profit, readyPct }) {
    el("cardMarket").textContent = winner.name;
    el("cardEdge").textContent = `${rca.toFixed(2)} · ${uvRatio.toFixed(2)}×`;
    el("cardVolume").textContent = `${totalPcs.toLocaleString("en-US")} pcs (${totalKg.toFixed(1)} kg)`;
    el("cardRevenue").textContent = fmtCurrency(revenue);
    el("cardRevenueInr").textContent = `≈ ₹${revenueCr.toFixed(2)} cr (@ ₹${state.fxRate.toFixed(1)}/$)`;

    const profitEl = el("cardProfit");
    profitEl.textContent = fmtSignedUsd(baseProfit);
    profitEl.className = `kpi-val ${baseProfit >= 0 ? "accent-green" : "accent-red"}`;
    const profitCr = (baseProfit * state.fxRate) / 1e7;
    el("cardProfitInr").textContent = `≈ ₹${profitCr.toFixed(2)} cr`;

    el("cardBreakeven").textContent = Number.isFinite(bePcs)
      ? `${bePcs.toLocaleString("en-US")} pcs (${bePct.toFixed(1)}%)`
      : "Unprofitable";

    const worstEl = el("cardWorstCase");
    worstEl.textContent = fmtSignedUsd(stress2Profit);
    worstEl.className = `kpi-val ${stress2Profit >= 0 ? "accent-green" : "accent-red"}`;

    el("cardReady").textContent = `${readyPct}%`;
    el("manifestSkuSub").textContent = `${state.gramsPc}g 22K Unstudded (916) · India HS-8 7113.19.11 · B2B FOB`;
  }

  const STORAGE_KEY = "gold_jewellery_export_v1";
  const VALID_STEPS = ["product", "edge", "markets", "volume", "money", "access"];
  const CONTROL_PAIRS = [
    ["shP", "shPn", "shP"],
    ["shWr", "shW", "shW"],
    ["indUv", "indUvn", "indUv"],
    ["worldUv", "worldUvn", "worldUv"],
    ["pcsWk", "pcsWkn", "pcsWk"],
    ["wks", "wksn", "wks"],
    ["gramsPc", "gramsPcn", "gramsPc"],
    ["fobPrice", "fobPricen", "fobPrice"],
    ["fxRate", "fxRaten", "fxRate"],
    ["costBullion", "costBullionn", "costBullion"],
    ["costMaking", "costMakingn", "costMaking"],
    ["fixedCost", "fixedCostn", "fixedCost"],
  ];

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota/privacy mode errors
    }
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          Object.assign(state, parsed);
        }
      }
    } catch {
      // Ignore invalid localStorage payloads
    }

    const params = new URLSearchParams(window.location.search);
    if (![...params.keys()].length) return;

    const numKeys = ["shP", "shW", "indUv", "worldUv", "pcsWk", "wks", "gramsPc", "fobPrice", "fxRate", "costBullion", "costMaking", "fixedCost"];
    numKeys.forEach((k) => {
      if (params.has(k)) {
        const v = parseFloat(params.get(k));
        if (Number.isFinite(v)) state[k] = v;
      }
    });
    if (params.has("preset") && (PRESETS[params.get("preset")] || params.get("preset") === "custom")) {
      state.preset = params.get("preset");
    }
    if (params.has("w")) {
      const wArr = params.get("w").split(",").map(Number);
      if (wArr.length === 6 && wArr.every(Number.isFinite)) {
        state.weights = wArr;
      }
    }
    if (params.has("mkt") && ACCESS_BRIEFS[params.get("mkt")]) {
      state.accessMarket = params.get("mkt");
    }
    if (params.has("chk")) {
      const bits = params.get("chk").split("");
      if (bits.length === 8) {
        state.checks = bits.map((b) => b === "1");
      }
    }
  }

  function syncInputsFromState() {
    CONTROL_PAIRS.forEach(([r, n, k]) => {
      el(r).value = state[k];
      el(n).value = state[k];
    });
    state.weights.forEach((w, i) => {
      el(`w${i}`).value = w;
    });
    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.preset === state.preset);
    });
    el("activePresetBadge").textContent = PRESETS[state.preset]
      ? `Profile: ${PRESETS[state.preset].label}`
      : "Profile: Custom Weights";
    document.querySelectorAll(".access-mkt-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mkt === state.accessMarket);
    });
    document.querySelectorAll("#readinessChecklist input[type='checkbox']").forEach((inp) => {
      const idx = parseInt(inp.dataset.check, 10);
      const checked = Boolean(state.checks[idx]);
      inp.checked = checked;
      inp.closest(".check-item").classList.toggle("checked", checked);
    });
  }

  function renderAll() {
    const { rca, uvRatio } = renderStep2();
    const { winner } = renderStep3();
    const { totalPcs, totalKg, revenue, revenueCr } = renderStep4(winner);
    const { bePcs, bePct, baseProfit, stress2Profit } = renderStep5(totalPcs, revenue);
    const readyPct = renderStep6();
    renderManifest({ winner, rca, uvRatio, totalPcs, totalKg, revenue, revenueCr, bePcs, bePct, baseProfit, stress2Profit, readyPct });
    saveState();
  }

  function activateStep(step, updateHash = true) {
    if (!VALID_STEPS.includes(step)) return;
    const tabs = document.querySelectorAll(".step-tab");
    const panels = document.querySelectorAll(".step-panel");
    tabs.forEach((t) => {
      const active = t.dataset.step === step;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    panels.forEach((p) => {
      p.classList.toggle("active", p.id === `panel-${step}`);
    });
    if (updateHash && window.location.hash !== `#${step}`) {
      history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${step}`);
    }
  }

  function initTabs() {
    const tabs = [...document.querySelectorAll(".step-tab")];
    tabs.forEach((btn, idx) => {
      btn.addEventListener("click", () => activateStep(btn.dataset.step, true));
      btn.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
        else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          tabs[next].focus();
          activateStep(tabs[next].dataset.step, true);
        }
      });
    });

    window.addEventListener("hashchange", () => {
      const step = window.location.hash.replace("#", "");
      if (VALID_STEPS.includes(step)) activateStep(step, false);
    });

    const initialStep = window.location.hash.replace("#", "");
    if (VALID_STEPS.includes(initialStep)) activateStep(initialStep, false);
  }

  function initWeightsAndPresets() {
    const presetBtns = document.querySelectorAll(".preset-btn");
    const setPreset = (key) => {
      state.preset = key;
      state.weights = [...PRESETS[key].weights];
      state.weights.forEach((w, i) => {
        el(`w${i}`).value = w;
      });
      presetBtns.forEach((b) => b.classList.toggle("active", b.dataset.preset === key));
      el("activePresetBadge").textContent = `Profile: ${PRESETS[key].label}`;
      renderAll();
    };

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => setPreset(btn.dataset.preset));
    });

    for (let i = 0; i < 6; i++) {
      el(`w${i}`).addEventListener("input", (e) => {
        state.weights[i] = parseFloat(e.target.value) || 0;
        state.preset = "custom";
        presetBtns.forEach((b) => b.classList.remove("active"));
        el("activePresetBadge").textContent = "Profile: Custom Weights";
        renderAll();
      });
    }
  }

  function initAccessAndChecklist() {
    const mktBtns = document.querySelectorAll(".access-mkt-btn");
    mktBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.accessMarket = btn.dataset.mkt;
        mktBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderAll();
      });
    });

    const checkInputs = document.querySelectorAll("#readinessChecklist input[type='checkbox']");
    checkInputs.forEach((inp) => {
      inp.addEventListener("change", () => {
        const idx = parseInt(inp.dataset.check, 10);
        state.checks[idx] = inp.checked;
        inp.closest(".check-item").classList.toggle("checked", inp.checked);
        renderAll();
      });
    });
  }

  function initActions() {
    el("resetBtn").addEventListener("click", () => {
      Object.assign(state, structuredClone(DEFAULTS));
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
      history.replaceState(null, "", `${window.location.pathname}${window.location.hash}`);
      syncInputsFromState();
      renderAll();
    });
  }

  function init() {
    loadState();
    initTabs();
    CONTROL_PAIRS.forEach(([r, n, k]) => bindPairedControl(r, n, k));
    initWeightsAndPresets();
    initAccessAndChecklist();
    initActions();
    syncInputsFromState();
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
