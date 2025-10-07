import { defineComponent as U, ref as r, watch as o, nextTick as j, computed as h, resolveComponent as x, createElementBlock as i, openBlock as s, createElementVNode as c, createCommentVNode as A, createVNode as k, normalizeProps as D, guardReactiveProps as b, unref as w, withCtx as R, mergeProps as C, createStaticVNode as W, Fragment as F, renderList as T, createBlock as q, normalizeClass as G } from "vue";
import { isDate as H, date as p } from "lkt-date-tools";
import { ButtonType as J, FieldType as M } from "lkt-vue-kernel";
const K = { class: "lkt-calendar" }, Q = { class: "calendar" }, X = { class: "lkt-calendar--header-grid lkt-flex-row" }, Z = { class: "lkt-calendar--header-text lkt-flex-row" }, $ = {
  key: 0,
  class: "lkt-calendar--day-grid lkt-flex-rows-7"
}, ee = { class: "lkt-calendar--day lkt-calendar--filling-day" }, le = /* @__PURE__ */ U({
  __name: "LktCalendar",
  props: {
    modelValue: {},
    events: {},
    disabled: { type: [Boolean, Object] }
  },
  emits: [
    "update:modelValue"
  ],
  setup(m, { emit: _ }) {
    const N = _, Y = m, t = r(Y.modelValue);
    o(() => Y.modelValue, (a) => t.value = a, { deep: !0 }), o(t, (a) => N("update:modelValue", a), { deep: !0 });
    const y = r(/* @__PURE__ */ new Date()), e = r(/* @__PURE__ */ new Date());
    H(t.value) && typeof t.value < "u" && (e.value = new Date(t.value.getFullYear(), t.value.getMonth(), t.value.getDate()));
    const u = r(e.value.getFullYear()), l = r(e.value.getMonth()), g = r(!1), v = r(p("Y-m", e.value));
    o(g, (a) => {
      a && j(() => g.value = !1);
    });
    const B = h(() => new Date(u.value, l.value + 1, 0).getDate()), S = h(() => new Date(u.value, l.value, 1).getDay()), P = () => {
      l.value > 11 && (l.value = 0, u.value += 1), l.value += 1, e.value.setFullYear(u.value, l.value), e.value = new Date(e.value), v.value = p("Y-m", e.value);
    }, E = () => {
      l.value < 0 && (l.value = 11, u.value -= 1), l.value -= 1, e.value.setFullYear(u.value, l.value), e.value = new Date(e.value), v.value = p("Y-m", e.value);
    }, L = (a) => typeof t.value > "u" || t.value.getFullYear() !== u.value || t.value.getMonth() !== l.value ? !1 : t.value.getDate() === a, z = (a) => typeof t.value > "u" || y.value.getFullYear() !== u.value || y.value.getMonth() !== l.value ? !1 : y.value.getDate() === a, I = (a) => ({
      "is-picked": L(a),
      "is-today": z(a)
    }), O = (a) => {
      var n;
      typeof t.value > "u" ? t.value = new Date(u.value, l.value, a) : ((n = t.value) == null || n.setFullYear(u.value, l.value, a), t.value = new Date(t.value));
    };
    return o(u, () => {
      e.value.setFullYear(u.value, l.value), e.value = new Date(e.value), v.value = p("Y-m", e.value);
    }, { deep: !0 }), o(l, () => {
      e.value.setFullYear(u.value, l.value), e.value = new Date(e.value), v.value = p("Y-m", e.value);
    }, { deep: !0 }), (a, n) => {
      const f = x("lkt-button"), V = x("lkt-field");
      return s(), i("div", K, [
        c("div", Q, [
          c("header", X, [
            k(f, D(b({
              class: "lkt-calendar--day",
              icon: "lkt-icn-triangle-left",
              events: {
                click: E
              }
            })), null, 16),
            k(f, D(b({
              type: w(J).Tooltip,
              text: v.value,
              class: "lkt-calendar--header-text"
            })), {
              tooltip: R(() => [
                c("div", Z, [
                  k(V, C({
                    modelValue: u.value,
                    "onUpdate:modelValue": n[0] || (n[0] = (d) => u.value = d)
                  }, {
                    type: w(M).Number,
                    label: "Year"
                  }), null, 16, ["modelValue"]),
                  k(V, C({
                    modelValue: l.value,
                    "onUpdate:modelValue": n[1] || (n[1] = (d) => l.value = d)
                  }, {
                    type: w(M).Select,
                    label: "Month",
                    options: [
                      { value: 0, label: "1" },
                      { value: 1, label: "2" },
                      { value: 2, label: "3" },
                      { value: 3, label: "4" },
                      { value: 4, label: "5" },
                      { value: 5, label: "6" },
                      { value: 6, label: "7" },
                      { value: 7, label: "8" },
                      { value: 8, label: "9" },
                      { value: 9, label: "10" },
                      { value: 10, label: "11" },
                      { value: 11, label: "12" }
                    ]
                  }), null, 16, ["modelValue"])
                ])
              ]),
              _: 1
            }, 16),
            k(f, D(b({
              class: "lkt-calendar--day",
              icon: "lkt-icn-triangle-right",
              events: {
                click: P
              }
            })), null, 16)
          ]),
          g.value ? A("", !0) : (s(), i("div", $, [
            n[2] || (n[2] = W('<div class="lkt-calendar--day lkt-calendar--week-day">Su</div><div class="lkt-calendar--day lkt-calendar--week-day">Mo</div><div class="lkt-calendar--day lkt-calendar--week-day">Tu</div><div class="lkt-calendar--day lkt-calendar--week-day">We</div><div class="lkt-calendar--day lkt-calendar--week-day">Th</div><div class="lkt-calendar--day lkt-calendar--week-day">Fr</div><div class="lkt-calendar--day lkt-calendar--week-day">Sa</div>', 7)),
            (s(!0), i(F, null, T(S.value, (d) => (s(), i("div", ee))), 256)),
            (s(!0), i(F, null, T(B.value, (d) => (s(), q(f, {
              class: G(["lkt-calendar--day", I(d)]),
              text: d.toString(),
              onClick: () => O(d)
            }, null, 8, ["class", "text", "onClick"]))), 256))
          ]))
        ]),
        n[3] || (n[3] = c("div", { class: "display-selected" }, [
          c("p", { class: "selected" })
        ], -1))
      ]);
    };
  }
}), ne = {
  install: (m, _) => {
    m.component("lkt-calendar", le);
  }
};
export {
  ne as default
};
