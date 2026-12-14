import { defineComponent as ne, useCssVars as ce, unref as t, computed as y, inject as ie, openBlock as f, createElementBlock as m, withModifiers as Te, createElementVNode as C, normalizeClass as F, ref as Q, watch as ae, onMounted as Re, onBeforeUnmount as _t, toDisplayString as J, Fragment as z, renderList as ve, useSlots as et, renderSlot as L, createCommentVNode as O, reactive as It, toRefs as Bt, provide as Xe, nextTick as At, normalizeStyle as Ne, createBlock as ke, mergeProps as te, normalizeProps as Ce, guardReactiveProps as Se, createTextVNode as Ye, createVNode as Ze, isRef as $t, createSlots as Rt, withCtx as Tt } from "vue";
const Lt = ["checked"], Ft = /* @__PURE__ */ ne({
  __name: "MultipleSelectCheckBox",
  props: {
    status: { type: String, required: !0 }
  },
  emits: ["change"],
  setup(i, { emit: o }) {
    ce((n) => ({
      v6c4ddd9d: t(h)
    }));
    const d = o, e = i, c = y(() => e.status === "allSelected"), r = () => {
      d("change", !c.value);
    }, h = ie("themeColor");
    return (n, a) => (f(), m("div", {
      class: "easy-checkbox",
      onClick: Te(r, ["stop", "prevent"])
    }, [
      C("input", {
        type: "checkbox",
        checked: c.value,
        class: F(i.status)
      }, null, 10, Lt),
      a[0] || (a[0] = C("label", { for: "checbox" }, null, -1))
    ]));
  }
}), re = (i, o) => {
  const d = i.__vccOpts || i;
  for (const [e, c] of o)
    d[e] = c;
  return d;
}, Et = /* @__PURE__ */ re(Ft, [["__scopeId", "data-v-a4f7a9f7"]]), Mt = ["checked"], Dt = /* @__PURE__ */ ne({
  __name: "SingleSelectCheckBox",
  props: {
    checked: { type: Boolean, required: !0 }
  },
  emits: ["change"],
  setup(i, { emit: o }) {
    ce((c) => ({
      v40e7d8e4: t(e)
    }));
    const d = o, e = ie("themeColor");
    return (c, r) => (f(), m("div", {
      class: "easy-checkbox",
      onClick: r[0] || (r[0] = Te((h) => d("change"), ["stop", "prevent"]))
    }, [
      C("input", {
        type: "checkbox",
        checked: i.checked
      }, null, 8, Mt),
      r[1] || (r[1] = C("label", { for: "checbox" }, null, -1))
    ]));
  }
}), Ht = /* @__PURE__ */ re(Dt, [["__scopeId", "data-v-6888cda2"]]), Ot = { class: "easy-data-table__rows-selector" }, Wt = { class: "rows-input" }, Vt = ["onClick"], qt = /* @__PURE__ */ ne({
  __name: "RowsSelector",
  props: {
    modelValue: { type: Number, required: !0 },
    rowsItems: { type: Array, required: !0 }
  },
  emits: ["update:modelValue"],
  setup(i, { emit: o }) {
    ce((g) => ({
      v0cb8ba64: t(E)
    }));
    const d = i, e = o, c = Q(!1), r = Q(!1), h = ie("dataTable");
    ae(c, (g) => {
      if (g && h) {
        const I = window.innerHeight, w = h.value.getBoundingClientRect().height, k = h.value.getBoundingClientRect().top;
        I - (w + k) <= 100 ? r.value = !0 : r.value = !1;
      }
    });
    const n = y({
      get: () => d.modelValue,
      set: (g) => {
        e("update:modelValue", g);
      }
    }), a = (g) => {
      n.value = g, c.value = !1;
    }, u = (g, I) => {
      let w = g.parentNode;
      for (; w != null; ) {
        if (w.classList && w.classList.contains(I))
          return !0;
        w = w.parentNode;
      }
      return !1;
    }, P = (g) => {
      u(g.target, "easy-data-table__rows-selector") || (c.value = !1);
    };
    Re(() => {
      document.addEventListener("click", P);
    }), _t(() => {
      document.removeEventListener("click", P);
    });
    const E = ie("themeColor");
    return (g, I) => (f(), m("div", Ot, [
      C("div", {
        class: "rows-input__wrapper",
        onClick: I[0] || (I[0] = (w) => c.value = !c.value)
      }, [
        C("div", Wt, J(n.value), 1),
        I[1] || (I[1] = C("div", { class: "triangle" }, null, -1))
      ]),
      C("ul", {
        class: F(["select-items", { show: c.value, inside: r.value }])
      }, [
        (f(!0), m(z, null, ve(i.rowsItems, (w) => (f(), m("li", {
          key: w,
          class: F({ selected: w === n.value }),
          onClick: (k) => a(w)
        }, J(w), 11, Vt))), 128))
      ], 2)
    ]));
  }
}), Jt = /* @__PURE__ */ re(qt, [["__scopeId", "data-v-987edf5d"]]), jt = { class: "lds-ring" }, zt = /* @__PURE__ */ ne({
  __name: "Loading",
  setup(i) {
    ce((d) => ({
      v644dfd8b: t(o)
    }));
    const o = ie("themeColor");
    return (d, e) => (f(), m("div", jt, [...e[0] || (e[0] = [
      C("div", null, null, -1),
      C("div", null, null, -1),
      C("div", null, null, -1),
      C("div", null, null, -1)
    ])]));
  }
}), Ut = /* @__PURE__ */ re(zt, [["__scopeId", "data-v-5bb24651"]]), Gt = { class: "loader-line" }, Kt = /* @__PURE__ */ ne({
  __name: "LoadingLine",
  setup(i) {
    ce((d) => ({
      v2e803a57: t(o)
    }));
    const o = ie("themeColor");
    return (d, e) => (f(), m("div", Gt));
  }
}), Qt = /* @__PURE__ */ re(Kt, [["__scopeId", "data-v-f4b8ce45"]]), Xt = { class: "buttons-pagination" }, Yt = ["onClick"], ue = 7, Zt = /* @__PURE__ */ ne({
  __name: "ButtonsPagination",
  props: {
    maxPaginationNumber: { type: Number, required: !0 },
    currentPaginationNumber: { type: Number, required: !0 }
  },
  emits: ["updatePage"],
  setup(i, { emit: o }) {
    ce((n) => ({
      v956548d4: t(h)
    }));
    const d = o, e = i, c = (n) => {
      n.type === "button" && !n.active && d("updatePage", n.page);
    }, r = y(() => {
      const n = [];
      if (e.maxPaginationNumber <= ue)
        for (let a = 1; a <= e.maxPaginationNumber; a += 1)
          n.push({
            type: "button",
            page: a,
            active: a === e.currentPaginationNumber,
            activePrev: a + 1 === e.currentPaginationNumber
          });
      else if ([1, 2, e.maxPaginationNumber, e.maxPaginationNumber - 1].includes(e.currentPaginationNumber))
        for (let a = 1; a <= ue; a += 1)
          if (a <= 3)
            n.push({
              type: "button",
              page: a,
              active: a === e.currentPaginationNumber,
              activePrev: a + 1 === e.currentPaginationNumber
            });
          else if (a === 4)
            n.push({
              type: "omission"
            });
          else {
            const u = e.maxPaginationNumber - (ue - a);
            n.push({
              type: "button",
              page: u,
              active: u === e.currentPaginationNumber,
              activePrev: u + 1 === e.currentPaginationNumber
            });
          }
      else if ([3, 4].includes(e.currentPaginationNumber))
        for (let a = 1; a <= ue; a += 1)
          a <= 5 ? n.push({
            type: "button",
            page: a,
            active: a === e.currentPaginationNumber,
            activePrev: a + 1 === e.currentPaginationNumber
          }) : a === 6 ? n.push({
            type: "omission"
          }) : n.push({
            type: "button",
            page: e.maxPaginationNumber,
            active: e.maxPaginationNumber === e.currentPaginationNumber,
            activePrev: a + 1 === e.currentPaginationNumber
          });
      else if ([e.maxPaginationNumber - 2, e.maxPaginationNumber - 3].includes(e.currentPaginationNumber))
        for (let a = 1; a <= ue; a += 1)
          if (a === 1)
            n.push({
              type: "button",
              page: 1,
              active: e.currentPaginationNumber === 1,
              activePrev: a + 1 === e.currentPaginationNumber
            });
          else if (a === 2)
            n.push({
              type: "omission"
            });
          else {
            const u = e.maxPaginationNumber - (ue - a);
            n.push({
              type: "button",
              page: u,
              active: u === e.currentPaginationNumber,
              activePrev: u + 1 === e.currentPaginationNumber
            });
          }
      else
        for (let a = 1; a <= ue; a += 1)
          if (a === 1)
            n.push({
              type: "button",
              page: 1,
              active: e.currentPaginationNumber === 1,
              activePrev: a + 1 === e.currentPaginationNumber
            });
          else if (a === 2 || a === 6)
            n.push({
              type: "omission"
            });
          else if (a === 7)
            n.push({
              type: "button",
              page: e.maxPaginationNumber,
              active: e.maxPaginationNumber === e.currentPaginationNumber,
              activePrev: a + 1 === e.currentPaginationNumber
            });
          else {
            const u = 4 - a, P = e.currentPaginationNumber - u;
            n.push({
              type: "button",
              page: P,
              active: P === e.currentPaginationNumber,
              activePrev: P + 1 === e.currentPaginationNumber
            });
          }
      return n;
    }), h = ie("themeColor");
    return (n, a) => (f(), m("div", Xt, [
      (f(!0), m(z, null, ve(r.value, (u, P) => (f(), m("div", {
        key: P,
        class: F(["item", {
          button: u.type === "button",
          active: u.type === "button" && u.active,
          "active-prev": u.type === "button" && u.activePrev,
          omission: u.type === "omission"
        }]),
        onClick: (E) => c(u)
      }, J(u.type === "button" ? u.page : "..."), 11, Yt))), 128))
    ]));
  }
}), ea = /* @__PURE__ */ re(Zt, [["__scopeId", "data-v-a6c9fa11"]]), ta = /* @__PURE__ */ ne({
  __name: "PaginationArrows",
  props: {
    isFirstPage: { type: Boolean, required: !1 },
    isLastPage: { type: Boolean, required: !1 }
  },
  emits: ["clickPrevPage", "clickNextPage"],
  setup(i, { emit: o }) {
    const d = o, e = et();
    return (c, r) => (f(), m(z, null, [
      C("div", {
        class: F(["previous-page__click-button", { "first-page": i.isFirstPage }]),
        onClick: r[0] || (r[0] = (h) => d("clickPrevPage"))
      }, [...r[2] || (r[2] = [
        C("span", { class: "arrow arrow-right" }, null, -1)
      ])], 2),
      t(e).buttonsPagination ? L(c.$slots, "buttonsPagination", {}, void 0, !0, 0) : O("", !0),
      C("div", {
        class: F(["next-page__click-button", { "last-page": i.isLastPage }]),
        onClick: r[1] || (r[1] = (h) => d("clickNextPage"))
      }, [...r[3] || (r[3] = [
        C("span", { class: "arrow arrow-left" }, null, -1)
      ])], 2)
    ], 64));
  }
}), aa = /* @__PURE__ */ re(ta, [["__scopeId", "data-v-47c369b3"]]);
function na(i, o, d, e) {
  return {
    clickRow: (r, h, n) => {
      if (i.value !== h) return;
      const a = { ...r };
      if (o.value) {
        const { checkbox: u } = r;
        delete a.checkbox, a.isSelected = u;
      }
      if (d.value) {
        const { index: u } = r;
        delete a.index, a.indexInCurrentPage = u;
      }
      e("clickRow", a, n);
    }
  };
}
function ra(i, o, d) {
  const e = Q([]);
  return {
    expandingItemIndexList: e,
    updateExpandingItemIndexList: (h, n, a) => {
      a.stopPropagation();
      const u = e.value.indexOf(h);
      if (u !== -1)
        e.value.splice(u, 1);
      else {
        const P = i.value.findIndex((E) => JSON.stringify(E) === JSON.stringify(n));
        d("expandRow", o.value + P, n), e.value.push(o.value + P);
      }
    },
    clearExpandingItemIndexList: () => {
      e.value = [];
    }
  };
}
function la(i) {
  const o = y(() => i.value.filter((c) => c.fixed)), d = y(() => o.value.length ? o.value[o.value.length - 1].value : ""), e = y(() => {
    if (!o.value.length) return [];
    const c = o.value.map((r) => r.width ?? 100);
    return o.value.map((r, h) => ({
      value: r.value,
      fixed: r.fixed ?? !0,
      width: r.width ?? 100,
      distance: h === 0 ? 0 : c.reduce((n, a, u) => {
        let P = n;
        return u < h && (P += a), P;
      })
    }));
  });
  return {
    fixedHeaders: o,
    lastFixedColumn: d,
    fixedColumnsInfos: e
  };
}
function sa(i, o, d, e, c, r, h, n, a, u, P, E, g, I, w, k, $, j, U) {
  const v = y(() => h.value.findIndex((b) => b.fixed) !== -1), _ = y(() => v.value ? h.value.filter((b) => b.fixed) : []), B = y(() => h.value.filter((b) => !b.fixed)), p = Q(((b, W) => Array.isArray(b) && Array.isArray(W) ? {
    sortBy: b,
    sortDesc: W.map((S) => S === "desc")
  } : b !== "" ? {
    sortBy: w.value,
    sortDesc: k.value === "desc"
  } : null)(w.value, k.value)), A = y(() => {
    const W = [
      ..._.value,
      ...B.value
    ].map((Y) => {
      const M = Object.assign(Y);
      if (M.sortable && (M.sortType = "none"), g.value)
        if (Array.isArray(g.value.sortBy) && Array.isArray(g.value.sortType) && g.value.sortBy.includes(M.value)) {
          const fe = g.value.sortBy.indexOf(M.value);
          M.sortType = g.value.sortType[fe];
        } else M.value === g.value.sortBy && g.value.sortType && (M.sortType = g.value.sortType);
      if (p.value && Array.isArray(p.value.sortBy) && Array.isArray(p.value.sortDesc) && p.value.sortBy.includes(M.value)) {
        const fe = p.value.sortBy.indexOf(M.value);
        M.sortType = p.value.sortDesc[fe] ? "desc" : "asc";
      } else p.value && M.value === p.value.sortBy && (M.sortType = p.value.sortDesc ? "desc" : "asc");
      return M;
    });
    let S = [];
    n.value ? S = [c.value || v.value ? {
      text: "",
      value: "expand",
      fixed: !0,
      width: d.value
    } : { text: "", value: "expand" }, ...W] : S = W;
    let V = [];
    I.value ? V = [r.value || v.value ? {
      text: i.value,
      value: "index",
      fixed: !0,
      width: a.value
    } : { text: i.value, value: "index" }, ...S] : V = S;
    let X = [];
    return u.value ? X = [e.value || v.value ? {
      text: "checkbox",
      value: "checkbox",
      fixed: !0,
      width: o.value ?? 36
    } : { text: "checkbox", value: "checkbox" }, ...V] : X = V, X;
  }), R = y(() => A.value.map((b) => b.value));
  return {
    clientSortOptions: p,
    headerColumns: R,
    headersForRender: A,
    updateSortField: (b, W) => {
      let S = null;
      if (W === "none" ? S = "asc" : W === "asc" ? S = "desc" : S = E.value ? "asc" : null, P.value && j(b, S), p.value && Array.isArray(p.value.sortBy) && Array.isArray(p.value.sortDesc)) {
        const V = p.value.sortBy.indexOf(b);
        V === -1 ? S !== null && (p.value.sortBy.push(b), p.value.sortDesc.push(S === "desc")) : S === null ? (p.value.sortDesc.splice(V, 1), p.value.sortBy.splice(V, 1)) : p.value.sortDesc[V] = S === "desc";
      } else S === null ? p.value = null : p.value = {
        sortBy: b,
        sortDesc: S === "desc"
      };
      U("updateSort", {
        sortType: S,
        sortBy: b
      });
    },
    isMultiSorting: (b) => g.value && Array.isArray(g.value.sortBy) ? g.value.sortBy.includes(b) : p.value && Array.isArray(p.value.sortBy) ? p.value.sortBy.includes(b) : !1,
    getMultiSortNumber: (b) => g.value && Array.isArray(g.value.sortBy) ? g.value.sortBy.indexOf(b) + 1 : p.value && Array.isArray(p.value.sortBy) ? p.value.sortBy.indexOf(b) + 1 : !1
  };
}
function oa(i, o, d, e, c, r, h, n, a) {
  const u = y(() => (i.value - 1) * c.value + 1), P = y(() => d.value ? Math.min(a.value, i.value * c.value) : Math.min(
    n.value.length,
    i.value * c.value
  )), E = y(() => d.value ? e.value : n.value.slice(u.value - 1, P.value)), g = y(() => h.value ? E.value.map((k, $) => ({ index: u.value + $, ...k })) : E.value), I = y(() => r.value.length === 0 || r.value.every(($) => n.value.findIndex((j) => JSON.stringify($) === JSON.stringify(j)) === -1) ? "noneSelected" : r.value.length === n.value.length && r.value.every((j) => n.value.findIndex((U) => JSON.stringify(j) === JSON.stringify(U)) !== -1) ? "allSelected" : "partSelected"), w = y(() => o.value ? I.value === "allSelected" ? g.value.map((k) => ({ checkbox: !0, ...k })) : I.value === "noneSelected" ? g.value.map((k) => ({ checkbox: !1, ...k })) : g.value.map((k) => ({ checkbox: r.value.findIndex((j) => {
    const U = { ...k };
    return delete U.index, JSON.stringify(j) === JSON.stringify(U);
  }) !== -1, ...k })) : g.value);
  return {
    currentPageFirstIndex: u,
    currentPageLastIndex: P,
    multipleSelectStatus: I,
    pageItems: w
  };
}
function ua(i, o, d, e, c, r, h) {
  const n = Q(r.value ? r.value.page : i.value), a = y(() => Math.ceil(e.value / c.value)), u = y(() => a.value === 0 || n.value === a.value), P = y(() => n.value === 1);
  return {
    currentPaginationNumber: n,
    maxPaginationNumber: a,
    isLastPage: u,
    isFirstPage: P,
    nextPage: () => {
      if (e.value !== 0 && !u.value && !d.value)
        if (o.value) {
          const k = n.value + 1;
          h(k);
        } else
          n.value += 1;
    },
    prevPage: () => {
      if (e.value !== 0 && !P.value && !d.value)
        if (o.value) {
          const k = n.value - 1;
          h(k);
        } else
          n.value -= 1;
    },
    updatePage: (k) => {
      if (d.value || !Number.isFinite(k)) return;
      const $ = Math.min(Math.max(1, Math.trunc(k)), Math.max(1, a.value));
      o.value ? h($) : n.value = $;
    },
    updateCurrentPaginationNumber: (k) => {
      n.value = k;
    }
  };
}
function ia(i, o, d, e) {
  const c = y(() => !i.value && o.value.findIndex((n) => n === e.value) === -1 ? [e.value, ...o.value] : o.value), r = Q(d.value ? d.value.rowsPerPage : e.value);
  return {
    rowsItemsComputed: c,
    rowsPerPageRef: r,
    updateRowsPerPage: (n) => {
      r.value = n;
    }
  };
}
function ca(i, o, d) {
  const e = y({
    get: () => {
      if (i.value) {
        const {
          page: n,
          rowsPerPage: a,
          sortBy: u,
          sortType: P
        } = i.value;
        return {
          page: n,
          rowsPerPage: a,
          sortBy: u ?? null,
          sortType: P ?? null
        };
      }
      return null;
    },
    set: (n) => {
      d("update:serverOptions", n);
    }
  });
  return {
    serverOptionsComputed: e,
    updateServerOptionsPage: (n) => {
      e.value && (e.value = {
        ...e.value,
        page: n
      });
    },
    updateServerOptionsSort: (n, a) => {
      if (e.value)
        if (o.value && Array.isArray(e.value.sortBy) && Array.isArray(e.value.sortType)) {
          const u = e.value.sortBy.findIndex((P) => P === n);
          u === -1 && a !== null && (e.value.sortBy.push(n), e.value.sortType.push(a)), a === null ? (e.value.sortBy.splice(u, 1), e.value.sortType.splice(u, 1)) : e.value.sortType[u] = a;
        } else
          e.value = {
            ...e.value,
            sortBy: a !== null ? n : null,
            sortType: a
          };
    },
    updateServerOptionsRowsPerPage: (n) => {
      e.value && (e.value = {
        ...e.value,
        page: 1,
        rowsPerPage: n
      });
    }
  };
}
function D(i, o) {
  if (i.includes(".")) {
    const d = i.split("."), { length: e } = d;
    let c, r = 0;
    for (; r < e; ) {
      if (r === 0)
        c = o[d[0]];
      else if (c && typeof c == "object")
        c = c[d[r]];
      else {
        c = "";
        break;
      }
      r += 1;
    }
    return c ?? "";
  }
  return o[i] ?? "";
}
function da(i, o, d) {
  const e = d.find((c) => c.value === i);
  return e && e.formatFn ? e.formatFn(o) : o;
}
function va(i, o, d) {
  const e = D(i, o), c = Array.isArray(e) ? e.join(",") : e;
  return da(i, c, d);
}
function pa(i, o, d, e, c, r, h, n, a, u) {
  const P = (v) => {
    if (typeof r.value == "string" && r.value !== "") return D(r.value, v);
    if (Array.isArray(r.value)) {
      let _ = "";
      return r.value.forEach((B) => {
        _ += D(B, v);
      }), _;
    }
    return Object.values(v).join(" ");
  }, E = y(() => {
    if (!d.value && h.value !== "") {
      const v = new RegExp(h.value, "i");
      return e.value.filter((_) => v.test(P(_)));
    }
    return e.value;
  }), g = y(() => {
    let v = [...E.value];
    return o.value ? (o.value.forEach((_) => {
      v = v.filter((B) => {
        const { field: H, comparison: p, criteria: A } = _;
        if (typeof p == "function")
          return p(D(H, B), A);
        const R = D(H, B);
        switch (p) {
          case "=":
            return R === A;
          case "!=":
            return R !== A;
          case ">":
            return R > A;
          case "<":
            return R < A;
          case "<=":
            return R <= A;
          case ">=":
            return R >= A;
          case "between":
            return R >= Math.min(...A) && R <= Math.max(...A);
          case "in":
            return A.includes(R);
          default:
            return R === A;
        }
      });
    }), v) : E.value;
  });
  ae(g, (v) => {
    o.value && u("updateFilter", v);
  }, { immediate: !0, deep: !0 });
  function I(v, _, B, H) {
    const p = v[H], A = _[H];
    return (H === 0 ? B : I(v, _, B, H - 1)).sort((de, G) => {
      let pe = !0;
      for (let b = 0; b < H; b += 1)
        if (D(v[b], de) !== D(v[b], G)) {
          pe = !1;
          break;
        }
      return pe ? D(p, de) < D(p, G) ? A ? 1 : -1 : D(p, de) > D(p, G) ? A ? -1 : 1 : 0 : 0;
    });
  }
  const w = y(() => {
    if (d.value) return e.value;
    if (i.value === null) return g.value;
    const { sortBy: v, sortDesc: _ } = i.value, B = [...g.value];
    return a && Array.isArray(v) && Array.isArray(_) ? v.length === 0 ? B : I(v, _, B, v.length - 1) : B.sort((H, p) => D(v, H) < D(v, p) ? _ ? 1 : -1 : D(v, H) > D(v, p) ? _ ? -1 : 1 : 0);
  }), k = y(() => d.value ? n.value : w.value.length), $ = y({
    get: () => c.value ?? [],
    set: (v) => {
      u("update:itemsSelected", v);
    }
  });
  return {
    totalItems: w,
    selectItemsComputed: $,
    totalItemsLength: k,
    toggleSelectAll: (v) => {
      $.value = v ? w.value : [], v && u("selectAll");
    },
    toggleSelectItem: (v) => {
      const _ = v.checkbox;
      if (delete v.checkbox, delete v.index, _)
        $.value = $.value.filter((B) => JSON.stringify(B) !== JSON.stringify(v)), u("deselectRow", v);
      else {
        const B = $.value;
        B.unshift(v), $.value = B, u("selectRow", v);
      }
    }
  };
}
const fa = {
  alternating: {
    type: Boolean,
    default: !1
  },
  buttonsPagination: {
    type: Boolean,
    default: !1
  },
  checkboxColumnWidth: {
    type: Number,
    default: null
  },
  currentPage: {
    type: Number,
    default: 1
  },
  emptyMessage: {
    type: String,
    default: "No Available Data"
  },
  expandColumnWidth: {
    type: Number,
    default: 36
  },
  expandFullWidth: {
    type: Boolean,
    default: !1
  },
  filterOptions: {
    type: Array,
    default: null
  },
  fixedExpand: {
    type: Boolean,
    default: !1
  },
  fixedHeader: {
    type: Boolean,
    default: !0
  },
  fixedCheckbox: {
    type: Boolean,
    default: !1
  },
  fixedIndex: {
    type: Boolean,
    default: !1
  },
  headerTextDirection: {
    type: String,
    default: "left"
  },
  bodyTextDirection: {
    type: String,
    default: "left"
  },
  hideFooter: {
    type: Boolean,
    default: !1
  },
  hideRowsPerPage: {
    type: Boolean,
    default: !1
  },
  hideHeader: {
    type: Boolean,
    default: !1
  },
  indexColumnWidth: {
    type: Number,
    default: 60
  },
  itemsSelected: {
    type: Array,
    default: null
  },
  loading: {
    type: Boolean,
    default: !1
  },
  rowsPerPage: {
    type: Number,
    default: 25
  },
  rowsItems: {
    type: Array,
    default: () => [25, 50, 100]
  },
  rowsPerPageMessage: {
    type: String,
    default: "rows per page:"
  },
  searchField: {
    type: [String, Array],
    default: ""
  },
  searchValue: {
    type: String,
    default: ""
  },
  serverOptions: {
    type: Object,
    default: null
  },
  serverItemsLength: {
    type: Number,
    default: 0
  },
  showIndex: {
    type: Boolean,
    default: !1
  },
  sortBy: {
    type: [String, Array],
    default: ""
  },
  sortType: {
    type: [String, Array],
    default: "asc"
  },
  multiSort: {
    type: Boolean,
    default: !1
  },
  tableMinHeight: {
    type: Number,
    default: 180
  },
  tableHeight: {
    type: Number,
    default: null
  },
  themeColor: {
    type: String,
    default: "#42b883"
  },
  tableClassName: {
    type: String,
    default: ""
  },
  headerClassName: {
    type: String,
    default: ""
  },
  headerItemClassName: {
    type: [Function, String],
    default: ""
  },
  bodyRowClassName: {
    type: [Function, String],
    default: ""
  },
  bodyExpandRowClassName: {
    type: [Function, String],
    default: ""
  },
  bodyItemClassName: {
    type: [Function, String],
    default: ""
  },
  noHover: {
    type: Boolean,
    default: !1
  },
  borderCell: {
    type: Boolean,
    default: !1
  },
  mustSort: {
    type: Boolean,
    default: !1
  },
  rowsOfPageSeparatorMessage: {
    type: String,
    default: "of"
  },
  clickEventType: {
    type: String,
    default: "single"
  },
  clickRowToExpand: {
    type: Boolean,
    default: !1
  },
  showExpandIcon: {
    type: Function,
    default: (i, o) => !0
  },
  useColumnMaxWidth: {
    type: [Boolean, Number],
    default: !1
  },
  tableNodeId: {
    type: String,
    default: ""
  },
  showIndexSymbol: {
    type: String,
    default: "#"
  },
  preventContextMenuRow: {
    type: Boolean,
    default: !0
  }
}, ga = ["id"], ya = ["onClick"], ma = {
  key: 3,
  class: "header-text"
}, ha = {
  key: 5,
  class: "multi-sort__number"
}, ba = ["onClick", "onDblclick", "onContextmenu"], xa = ["onClick"], Pa = { key: 1 }, ka = ["colspan"], wa = {
  key: 0,
  class: "vue3-easy-data-table__loading"
}, Na = { class: "loading-entity" }, Ca = {
  key: 1,
  class: "vue3-easy-data-table__message"
}, Sa = {
  key: 0,
  class: "vue3-easy-data-table__footer"
}, _a = {
  key: 0,
  class: "pagination__rows-per-page"
}, Ia = { class: "pagination__items-index" }, Ba = /* @__PURE__ */ ne({
  __name: "DataTable",
  props: {
    ...fa,
    items: {
      type: Array,
      required: !0
    },
    headers: {
      type: Array,
      required: !0
    }
  },
  emits: [
    "clickRow",
    "contextmenuRow",
    "selectRow",
    "deselectRow",
    "expandRow",
    "updateSort",
    "updateFilter",
    "update:itemsSelected",
    "update:serverOptions",
    "updatePageItems",
    "updateTotalItems",
    "selectAll"
  ],
  setup(i, { expose: o, emit: d }) {
    ce((l) => ({
      v6b1128eb: ot.value,
      v72ad42e5: st.value
    }));
    const e = i, c = {}, r = It({}), h = y(() => e.useColumnMaxWidth ? `max-width: ${e.useColumnMaxWidth}px; word-break: break-word; overflow-wrap: break-word` : ""), n = (l, T) => {
      l && (c[T] = l);
    }, {
      tableNodeId: a,
      clickEventType: u,
      bodyTextDirection: P,
      checkboxColumnWidth: E,
      currentPage: g,
      expandColumnWidth: I,
      expandFullWidth: w,
      filterOptions: k,
      fixedCheckbox: $,
      fixedExpand: j,
      fixedHeader: U,
      fixedIndex: v,
      headers: _,
      headerTextDirection: B,
      indexColumnWidth: H,
      items: p,
      itemsSelected: A,
      loading: R,
      mustSort: de,
      multiSort: G,
      rowsItems: pe,
      rowsPerPage: b,
      searchField: W,
      searchValue: S,
      serverItemsLength: V,
      serverOptions: X,
      showIndex: Y,
      sortBy: M,
      sortType: fe,
      tableHeight: _e,
      tableMinHeight: tt,
      themeColor: at,
      rowsOfPageSeparatorMessage: nt,
      showIndexSymbol: rt,
      preventContextMenuRow: lt
    } = Bt(e), st = y(() => _e.value ? `${_e.value}px` : null), ot = y(() => `${tt.value}px`);
    Xe("themeColor", at.value);
    const q = et(), ut = y(() => !!q.pagination), it = y(() => !!q.loading), Le = y(() => !!q.expand), ct = y(() => !!q.body), Fe = Q(), Ie = Q();
    Xe("dataTable", Fe);
    const Ee = Q(!1);
    Re(() => {
      Ie.value.addEventListener("scroll", () => {
        Ee.value = Ie.value.scrollLeft > 0;
      });
    });
    const Z = d, Be = y(() => A.value !== null), le = y(() => X.value !== null), {
      serverOptionsComputed: Ae,
      updateServerOptionsPage: dt,
      updateServerOptionsSort: vt,
      updateServerOptionsRowsPerPage: pt
    } = ca(
      X,
      G,
      Z
    ), {
      clientSortOptions: Me,
      headerColumns: De,
      headersForRender: se,
      updateSortField: ft,
      isMultiSorting: gt,
      getMultiSortNumber: yt
    } = sa(
      rt,
      E,
      I,
      $,
      j,
      v,
      _,
      Le,
      H,
      Be,
      le,
      de,
      Ae,
      Y,
      M,
      fe,
      G,
      vt,
      Z
    ), {
      rowsItemsComputed: He,
      rowsPerPageRef: ee,
      updateRowsPerPage: mt
    } = ia(
      le,
      pe,
      X,
      b
    ), {
      totalItems: Oe,
      selectItemsComputed: ht,
      totalItemsLength: we,
      toggleSelectAll: bt,
      toggleSelectItem: xt
    } = pa(
      Me,
      k,
      le,
      p,
      A,
      W,
      S,
      V,
      G,
      Z
    ), {
      currentPaginationNumber: K,
      maxPaginationNumber: ge,
      isLastPage: ye,
      isFirstPage: me,
      nextPage: he,
      prevPage: be,
      updatePage: xe,
      updateCurrentPaginationNumber: Pt
    } = ua(
      g,
      le,
      R,
      we,
      ee,
      X,
      dt
    ), {
      currentPageFirstIndex: We,
      currentPageLastIndex: Ve,
      multipleSelectStatus: qe,
      pageItems: oe
    } = oa(
      K,
      Be,
      le,
      p,
      ee,
      ht,
      Y,
      Oe,
      we
    ), Pe = y(() => K.value === 0 ? 0 : (K.value - 1) * ee.value), {
      expandingItemIndexList: Je,
      updateExpandingItemIndexList: je,
      clearExpandingItemIndexList: ze
    } = ra(
      oe,
      Pe,
      Z
    ), {
      fixedHeaders: $e,
      lastFixedColumn: Ue,
      fixedColumnsInfos: kt
    } = la(
      se
    ), {
      clickRow: Ge
    } = na(
      u,
      Be,
      Y,
      Z
    ), wt = (l, T) => {
      lt.value && T.preventDefault(), Z("contextmenuRow", l, T);
    }, Nt = (l, T) => {
      const s = r[T], N = e.useColumnMaxWidth;
      let x = l.width ?? ($e.value.length ? 100 : s);
      return (!x || N && x > N) && (x = N), x ? `width: ${x}px; min-width: ${x}px;` : "";
    }, Ct = () => {
      for (const l in c) {
        const T = c[l];
        r[l] = T.getBoundingClientRect().width;
      }
    };
    Re(() => {
      At(Ct);
    });
    const Ke = (l, T = "th") => {
      if (!$e.value.length) return;
      const s = kt.value.find((N) => N.value === l);
      if (s)
        return `left: ${s.distance}px;z-index: ${T === "th" ? 3 : 1};position: sticky;`;
    };
    return ae(R, (l, T) => {
      Ae.value && l === !1 && T === !0 && (Pt(Ae.value.page), ze());
    }), ae(ee, (l) => {
      le.value ? pt(l) : xe(1);
    }), ae([S, k], () => {
      le.value || xe(1);
    }), ae([K, Me, W, S, k], () => {
      ze();
    }, { deep: !0 }), ae(oe, (l) => {
      Z("updatePageItems", l);
    }, { deep: !0 }), ae(Oe, (l) => {
      Z("updateTotalItems", l);
    }, { deep: !0 }), o({
      currentPageFirstIndex: We,
      currentPageLastIndex: Ve,
      clientItemsLength: we,
      maxPaginationNumber: ge,
      currentPaginationNumber: K,
      isLastPage: ye,
      isFirstPage: me,
      nextPage: he,
      prevPage: be,
      updatePage: xe,
      rowsPerPageOptions: He,
      rowsPerPageActiveOption: ee,
      updateRowsPerPageActiveOption: mt
    }), (l, T) => (f(), m("div", {
      ref_key: "dataTable",
      ref: Fe,
      class: F(["vue3-easy-data-table", [l.tableClassName]])
    }, [
      C("div", {
        ref_key: "tableBody",
        ref: Ie,
        class: F(["vue3-easy-data-table__main", {
          "fixed-header": t(U),
          "fixed-height": t(_e),
          "show-shadow": Ee.value,
          "table-fixed": t($e).length,
          hoverable: !l.noHover,
          "border-cell": l.borderCell
        }])
      }, [
        C("table", { id: t(a) }, [
          C("colgroup", null, [
            (f(!0), m(z, null, ve(t(se), (s, N) => (f(), m("col", {
              ref_for: !0,
              ref: (x) => n(x, N),
              key: N,
              style: Ne(Nt(s, N))
            }, null, 4))), 128))
          ]),
          t(q)["customize-headers"] ? L(l.$slots, "customize-headers", {}, void 0, !0, 0) : t(se).length && !l.hideHeader ? (f(), m("thead", {
            key: 1,
            class: F(["vue3-easy-data-table__header", [l.headerClassName]])
          }, [
            C("tr", null, [
              (f(!0), m(z, null, ve(t(se), (s, N) => (f(), m("th", {
                key: N,
                class: F([{
                  sortable: s.sortable,
                  none: s.sortable && s.sortType === "none",
                  desc: s.sortable && s.sortType === "desc",
                  asc: s.sortable && s.sortType === "asc",
                  shadow: s.value === t(Ue)
                  // eslint-disable-next-line max-len
                }, typeof l.headerItemClassName == "string" ? l.headerItemClassName : l.headerItemClassName(s, N + 1)]),
                style: Ne(Ke(s.value)),
                onClick: Te((x) => s.sortable && s.sortType ? t(ft)(s.value, s.sortType) : null, ["stop"])
              }, [
                s.text === "checkbox" ? (f(), ke(Et, {
                  key: t(qe),
                  status: t(qe),
                  onChange: t(bt)
                }, null, 8, ["status", "onChange"])) : (f(), m("span", {
                  key: 1,
                  class: F(["header", `direction-${t(B)}`])
                }, [
                  t(q)[`header-${s.value}`] ? L(l.$slots, `header-${s.value}`, te({ ref_for: !0 }, s), void 0, !0, 0) : t(q)[`header-${s.value.toLowerCase()}`] ? L(l.$slots, `header-${s.value.toLowerCase()}`, te({ ref_for: !0 }, s), void 0, !0, 1) : t(q).header ? L(l.$slots, "header", te({ ref_for: !0 }, s), void 0, !0, 2) : (f(), m("span", ma, J(s.text), 1)),
                  s.sortable ? (f(), m("i", {
                    key: s.sortType ? s.sortType : "none",
                    class: F(["sortType-icon", { desc: s.sortType === "desc" }])
                  }, null, 2)) : O("", !0),
                  t(G) && t(gt)(s.value) ? (f(), m("span", ha, J(t(yt)(s.value)), 1)) : O("", !0)
                ], 2))
              ], 14, ya))), 128))
            ])
          ], 2)) : O("", !0),
          ct.value ? L(l.$slots, "body", Ce(Se(t(oe))), void 0, !0, 2) : t(De).length ? (f(), m("tbody", {
            key: 3,
            class: F(["vue3-easy-data-table__body", { "row-alternation": l.alternating }])
          }, [
            L(l.$slots, "body-prepend", Ce(Se({
              items: t(oe),
              pagination: {
                isFirstPage: t(me),
                isLastPage: t(ye),
                currentPaginationNumber: t(K),
                maxPaginationNumber: t(ge),
                nextPage: t(he),
                prevPage: t(be)
              },
              headers: t(se)
            })), void 0, !0),
            (f(!0), m(z, null, ve(t(oe), (s, N) => (f(), m(z, { key: N }, [
              C("tr", {
                class: F([
                  { "even-row": (N + 1) % 2 === 0 },
                  typeof l.bodyRowClassName == "string" ? l.bodyRowClassName : l.bodyRowClassName(s, N + 1)
                ]),
                onClick: (x) => {
                  t(Ge)(s, "single", x), l.showExpandIcon(s, N) && l.clickRowToExpand && t(je)(N + Pe.value, s, x);
                },
                onDblclick: (x) => {
                  t(Ge)(s, "double", x);
                },
                onContextmenu: (x) => {
                  wt(s, x);
                }
              }, [
                (f(!0), m(z, null, ve(t(De), (x, St) => (f(), m("td", {
                  key: St,
                  style: Ne(Ke(x, "td")),
                  class: F([{
                    shadow: x === t(Ue),
                    "can-expand": x === "expand" && l.showExpandIcon(s, N)
                    // eslint-disable-next-line max-len
                  }, typeof l.bodyItemClassName == "string" ? l.bodyItemClassName : l.bodyItemClassName(x, N + 1), `direction-${t(P)}`]),
                  onClick: (Qe) => x === "expand" && l.showExpandIcon(s, N) ? t(je)(N + Pe.value, s, Qe) : null
                }, [
                  t(q)[`item-${x}`] ? L(l.$slots, `item-${x}`, te({ ref_for: !0 }, s), void 0, !0, 0) : t(q)[`item-${x.toLowerCase()}`] ? L(l.$slots, `item-${x.toLowerCase()}`, te({ ref_for: !0 }, s), void 0, !0, 1) : x === "expand" ? (f(), m(z, { key: 2 }, [
                    l.showExpandIcon(s, N) ? (f(), m("i", {
                      key: 0,
                      class: F(["expand-icon", { expanding: t(Je).includes(Pe.value + N) }])
                    }, null, 2)) : O("", !0)
                  ], 64)) : x === "checkbox" ? (f(), ke(Ht, {
                    key: 3,
                    checked: s[x],
                    onChange: (Qe) => t(xt)(s)
                  }, null, 8, ["checked", "onChange"])) : t(q).item ? L(l.$slots, "item", te({ ref_for: !0 }, { column: x, item: s }), void 0, !0, 4) : (f(), m("div", {
                    key: 5,
                    style: Ne(h.value)
                  }, J(t(va)(x, s, t(_))), 5))
                ], 14, xa))), 128))
              ], 42, ba),
              Le.value && t(Je).includes(N + Pe.value) ? (f(), m(z, { key: 0 }, [
                s.expandLoading ? (f(), ke(Qt, {
                  key: 0,
                  class: "expand-loading"
                })) : O("", !0),
                t(w) ? (f(), m("tr", Pa, [
                  C("td", {
                    colspan: t(se).length
                  }, [
                    L(l.$slots, "expand", te({ ref_for: !0 }, s), void 0, !0)
                  ], 8, ka)
                ])) : L(l.$slots, "expand", te({ ref_for: !0 }, s), void 0, !0, 2)
              ], 64)) : O("", !0)
            ], 64))), 128)),
            L(l.$slots, "body-append", Ce(Se({
              items: t(oe),
              pagination: {
                isFirstPage: t(me),
                isLastPage: t(ye),
                currentPaginationNumber: t(K),
                maxPaginationNumber: t(ge),
                nextPage: t(he),
                prevPage: t(be),
                updatePage: t(xe)
              },
              headers: t(se)
            })), void 0, !0)
          ], 2)) : O("", !0)
        ], 8, ga),
        t(R) ? (f(), m("div", wa, [
          T[1] || (T[1] = C("div", { class: "vue3-easy-data-table__loading-mask" }, null, -1)),
          C("div", Na, [
            it.value ? L(l.$slots, "loading", {}, void 0, !0, 0) : (f(), ke(Ut, { key: 1 }))
          ])
        ])) : O("", !0),
        !t(oe).length && !t(R) ? (f(), m("div", Ca, [
          L(l.$slots, "empty-message", {}, () => [
            Ye(J(l.emptyMessage), 1)
          ], !0)
        ])) : O("", !0)
      ], 2),
      l.hideFooter ? O("", !0) : (f(), m("div", Sa, [
        l.hideRowsPerPage ? O("", !0) : (f(), m("div", _a, [
          Ye(J(l.rowsPerPageMessage) + " ", 1),
          Ze(Jt, {
            modelValue: t(ee),
            "onUpdate:modelValue": T[0] || (T[0] = (s) => $t(ee) ? ee.value = s : null),
            "rows-items": t(He)
          }, null, 8, ["modelValue", "rows-items"])
        ])),
        C("div", Ia, J(`${t(We)}–${t(Ve)}`) + " " + J(t(nt)) + " " + J(t(we)), 1),
        ut.value ? L(l.$slots, "pagination", Ce(Se({
          isFirstPage: t(me),
          isLastPage: t(ye),
          currentPaginationNumber: t(K),
          maxPaginationNumber: t(ge),
          nextPage: t(he),
          prevPage: t(be)
        })), void 0, !0, 1) : (f(), ke(aa, {
          key: 2,
          "is-first-page": t(me),
          "is-last-page": t(ye),
          onClickNextPage: t(he),
          onClickPrevPage: t(be)
        }, Rt({ _: 2 }, [
          l.buttonsPagination ? {
            name: "buttonsPagination",
            fn: Tt(() => [
              Ze(ea, {
                "current-pagination-number": t(K),
                "max-pagination-number": t(ge),
                onUpdatePage: t(xe)
              }, null, 8, ["current-pagination-number", "max-pagination-number", "onUpdatePage"])
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["is-first-page", "is-last-page", "onClickNextPage", "onClickPrevPage"]))
      ]))
    ], 2));
  }
}), Aa = /* @__PURE__ */ re(Ba, [["__scopeId", "data-v-94970977"]]);
typeof window < "u" && window.Vue && window.Vue.createApp({}).component("Vue3EasyDataTable", Aa);
export {
  Aa as default
};
