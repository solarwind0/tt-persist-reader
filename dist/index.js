/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Si(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const je = {}, ys = [], Ts = () => {
}, wu = () => !1, Jl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Zl = (e) => e.startsWith("onUpdate:"), zt = Object.assign, ku = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Vf = Object.prototype.hasOwnProperty, Oe = (e, t) => Vf.call(e, t), Ee = Array.isArray, ss = (e) => tr(e) === "[object Map]", Qs = (e) => tr(e) === "[object Set]", ko = (e) => tr(e) === "[object Date]", Fe = (e) => typeof e == "function", it = (e) => typeof e == "string", xn = (e) => typeof e == "symbol", Ge = (e) => e !== null && typeof e == "object", _u = (e) => (Ge(e) || Fe(e)) && Fe(e.then) && Fe(e.catch), xu = Object.prototype.toString, tr = (e) => xu.call(e), Wf = (e) => tr(e).slice(8, -1), Su = (e) => tr(e) === "[object Object]", Ti = (e) => it(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Ir = /* @__PURE__ */ Si(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), qf = 1e4, ea = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const r = t[s];
    return r !== void 0 ? r : (++n > qf && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, jf = /-\w/g, At = /* @__PURE__ */ ea((e) => e.replace(jf, (t) => t.slice(1).toUpperCase())), Gf = /\B([A-Z])/g, ls = /* @__PURE__ */ ea(
  (e) => e.replace(Gf, "-$1").toLowerCase()
), ta = /* @__PURE__ */ ea((e) => e.charAt(0).toUpperCase() + e.slice(1)), Sa = /* @__PURE__ */ ea((e) => e ? `on${ta(e)}` : ""), _n = (e, t) => !Object.is(e, t), Il = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Tu = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Ci = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let _o;
const na = () => _o || (_o = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function kt(e) {
  if (Ee(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], r = it(s) ? Jf(s) : kt(s);
      if (r)
        for (const l in r)
          t[l] = r[l];
    }
    return t;
  } else if (it(e) || Ge(e))
    return e;
}
const Yf = /;(?![^(]*\))/g, Xf = /:([^]+)/, Qf = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Jf(e) {
  const t = {};
  return e.replace(Qf, (n) => n.startsWith("/*") ? "" : n).split(Yf).forEach((n) => {
    if (n) {
      const s = n.split(Xf);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function pe(e) {
  let t = "";
  if (it(e))
    t = e;
  else if (Ee(e))
    for (let n = 0; n < e.length; n++) {
      const s = pe(e[n]);
      s && (t += s + " ");
    }
  else if (Ge(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Zf = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", ep = /* @__PURE__ */ Si(Zf);
function Cu(e) {
  return !!e || e === "";
}
function tp(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let r = 0; s && r < e.length; r++)
    s = nr(e[r], t[r], n);
  return s;
}
function xo(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), r = new Uint8Array(s.length);
  for (const l of e) {
    let a = -1;
    for (let i = 0; i < s.length; i++)
      if (!r[i] && nr(l, s[i], n)) {
        a = i;
        break;
      }
    if (a < 0) return !1;
    r[a] = 1;
  }
  return !0;
}
function np(e, t, n) {
  let s = ss(e), r = ss(t);
  if (s || r || (s = Qs(e), r = Qs(t), s || r))
    return s && r ? xo(e, t, n) : !1;
  const l = Object.keys(e).length, a = Object.keys(t).length;
  if (l !== a)
    return !1;
  for (const i in e) {
    const o = Oe(e, i), u = Oe(t, i);
    if (o && !u || !o && u || !nr(e[i], t[i], n))
      return !1;
  }
  return To(e) === To(t);
}
function So(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [r, l] = n;
  if (r.has(e) || l.has(t))
    return r.get(e) === t && l.get(t) === e;
  r.set(e, t), l.set(t, e);
  const a = s(e, t, n);
  return r.delete(e), l.delete(t), a;
}
function nr(e, t, n) {
  if (e === t) return !0;
  let s = ko(e), r = ko(t);
  return s || r ? s && r ? e.getTime() === t.getTime() : !1 : (s = xn(e), r = xn(t), s || r ? e === t : (s = Ee(e), r = Ee(t), s || r ? s && r ? So(e, t, n, tp) : !1 : (s = Ge(e), r = Ge(t), s || r ? !s || !r ? !1 : So(e, t, n, np) : String(e) === String(t))));
}
function Eu(e, t) {
  return e.findIndex((n) => nr(n, t));
}
function To(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? tr(e) : String(e);
}
const Au = (e) => !!(e && e.__v_isRef === !0), h = (e) => it(e) ? e : e == null ? "" : Ee(e) || Ge(e) && (e.toString === xu || !Fe(e.toString)) ? Au(e) ? h(e.value) : JSON.stringify(e, Ru, 2) : String(e), Ru = (e, t) => Au(t) ? Ru(e, t.value) : ss(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, r], l) => (n[Ta(s, l) + " =>"] = r, n),
    {}
  )
} : Qs(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ta(n))
} : xn(t) ? Ta(t) : Ge(t) && !Ee(t) && !Su(t) ? String(t) : t, Ta = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    xn(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let lt;
class Iu {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && lt && (lt.active ? (this.parent = lt, this.index = (lt.scopes || (lt.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const r = this.scopes.slice();
        for (t = 0, n = r.length; t < n; t++)
          r[t].resume();
      }
      const s = this.effects.slice();
      for (t = 0, n = s.length; t < n; t++)
        s[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = lt;
      try {
        return lt = this, t();
      } finally {
        lt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = lt, lt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (lt === this)
        lt = this.prevScope;
      else {
        let t = lt;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const r = this.scopes.slice();
        for (n = 0, s = r.length; n < s; n++)
          r[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Mu() {
  return lt;
}
function sp(e, t = !1) {
  lt && (lt.active ? lt.cleanups.push(e) : e());
}
let We;
const Ca = /* @__PURE__ */ new WeakSet();
class $u {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, lt && (lt.active ? lt.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ca.has(this) && (Ca.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Pu(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Co(this), Ou(this);
    const t = We, n = sn;
    We = this, sn = !0;
    try {
      return this.fn();
    } finally {
      Nu(this), We = t, sn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ri(t);
      this.deps = this.depsTail = void 0, Co(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ca.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    si(this) && this.run();
  }
  get dirty() {
    return si(this);
  }
}
let Lu = 0, Mr, $r;
function Pu(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = $r, $r = e;
    return;
  }
  e.next = Mr, Mr = e;
}
function Ei() {
  Lu++;
}
function Ai() {
  if (--Lu > 0)
    return;
  if ($r) {
    let t = $r;
    for ($r = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Mr; ) {
    let t = Mr;
    for (Mr = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Ou(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Nu(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const r = s.prevDep;
    s.version === -1 ? (s === n && (n = r), Ri(s), rp(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = r;
  }
  e.deps = t, e.depsTail = n;
}
function si(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Du(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Du(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === qr) || (e.globalVersion = qr, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !si(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = We, s = sn;
  We = e, sn = !0;
  try {
    Ou(e);
    const r = e.fn(e._value);
    (t.version === 0 || _n(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    We = n, sn = s, Nu(e), e.flags &= -3;
  }
}
function Ri(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: r } = e;
  if (s && (s.nextSub = r, e.prevSub = void 0), r && (r.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let l = n.computed.deps; l; l = l.nextDep)
      Ri(l, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function rp(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let sn = !0;
const Fu = [];
function Wn() {
  Fu.push(sn), sn = !1;
}
function qn() {
  const e = Fu.pop();
  sn = e === void 0 ? !0 : e;
}
function Co(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = We;
    We = void 0;
    try {
      t();
    } finally {
      We = n;
    }
  }
}
let qr = 0;
class lp {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Ii {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!We || !sn || We === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== We)
      n = this.activeLink = new lp(We, this), We.deps ? (n.prevDep = We.depsTail, We.depsTail.nextDep = n, We.depsTail = n) : We.deps = We.depsTail = n, Uu(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = We.depsTail, n.nextDep = void 0, We.depsTail.nextDep = n, We.depsTail = n, We.deps === n && (We.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, qr++, this.notify(t);
  }
  notify(t) {
    Ei();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ai();
    }
  }
}
function Uu(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Uu(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const ri = /* @__PURE__ */ new WeakMap(), Cs = /* @__PURE__ */ Symbol(
  ""
), li = /* @__PURE__ */ Symbol(
  ""
), Js = /* @__PURE__ */ Symbol(
  ""
);
function gt(e, t, n) {
  if (sn && We) {
    let s = ri.get(e);
    s || ri.set(e, s = /* @__PURE__ */ new Map());
    let r = s.get(n);
    r || (s.set(n, r = new Ii()), r.map = s, r.key = n), r.track();
  }
}
function Un(e, t, n, s, r, l) {
  const a = ri.get(e);
  if (!a) {
    qr++;
    return;
  }
  const i = (o) => {
    o && o.trigger();
  };
  if (Ei(), t === "clear")
    a.forEach(i);
  else {
    const o = Ee(e), u = o && Ti(n);
    if (o && n === "length") {
      const d = Number(s);
      a.forEach((f, p) => {
        (p === "length" || p === Js || !xn(p) && p >= d) && i(f);
      });
    } else
      switch ((n !== void 0 || a.has(void 0)) && i(a.get(n)), u && i(a.get(Js)), t) {
        case "add":
          o ? u && i(a.get("length")) : (i(a.get(Cs)), ss(e) && i(a.get(li)));
          break;
        case "delete":
          o || (i(a.get(Cs)), ss(e) && i(a.get(li)));
          break;
        case "set":
          ss(e) && i(a.get(Cs));
          break;
      }
  }
  Ai();
}
function Ns(e) {
  const t = /* @__PURE__ */ Pe(e);
  return t === e || (gt(t, "iterate", Js), /* @__PURE__ */ Ht(e)) ? t : /* @__PURE__ */ rn(e) ? /* @__PURE__ */ Vn(e) ? t.map((n) => rs(Kt(n))) : t.map(rs) : t.map(Kt);
}
function sa(e) {
  return gt(e = /* @__PURE__ */ Pe(e), "iterate", Js), e;
}
const ap = (e) => rs(Kt(e));
function On(e) {
  return /* @__PURE__ */ rn(e) ? /* @__PURE__ */ Vn(e) ? ap : rs : Kt;
}
const ip = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ea(this, Symbol.iterator, On(this));
  },
  concat(...e) {
    return Ns(this).concat(
      ...e.map((t) => Ee(t) ? Ns(t) : t)
    );
  },
  entries() {
    const e = On(this);
    return Ea(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return In(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return In(
      this,
      "filter",
      e,
      t,
      (n) => n.map(On(this)),
      arguments
    );
  },
  find(e, t) {
    return In(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => On(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return In(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return In(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => On(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return In(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return In(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Aa(this, "includes", e);
  },
  indexOf(...e) {
    return Aa(this, "indexOf", e);
  },
  join(e) {
    return Ns(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Aa(this, "lastIndexOf", e);
  },
  map(e, t) {
    return In(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return hr(this, "pop");
  },
  push(...e) {
    return hr(this, "push", e);
  },
  reduce(e, ...t) {
    return Ao(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ao(this, "reduceRight", e, t);
  },
  shift() {
    return hr(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return In(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return hr(this, "splice", e);
  },
  toReversed() {
    return Ns(this).toReversed();
  },
  toSorted(e) {
    return Ns(this).toSorted(e);
  },
  toSpliced(...e) {
    return Ns(this).toSpliced(...e);
  },
  unshift(...e) {
    return hr(this, "unshift", e);
  },
  values() {
    return Ea(this, "values", On(this));
  }
};
function Ea(e, t, n) {
  const s = sa(e), r = s[t], l = r.call(s);
  if (s !== e && !/* @__PURE__ */ Ht(e)) {
    if (l[Symbol.toStringTag] === "Array Iterator") {
      const a = Object.create(Object.getPrototypeOf(l));
      return a.next = () => Eo(l.next(), n), r !== Bu[t] && Object.defineProperties(a, {
        return: {
          get() {
            const i = l.return;
            return typeof i == "function" ? i.bind(l) : i;
          }
        },
        throw: {
          get() {
            const i = l.throw;
            return typeof i == "function" ? i.bind(l) : i;
          }
        }
      }), a;
    }
    l._next = l.next, l.next = () => Eo(l._next(), n);
  }
  return l;
}
function Eo(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Bu = Array.prototype;
function In(e, t, n, s, r, l) {
  const a = sa(e), i = a !== e && !/* @__PURE__ */ Ht(e), o = a[t];
  if (o !== Bu[t]) {
    const f = o.apply(e, l);
    return i ? Kt(f) : f;
  }
  let u = n;
  if (a !== e)
    if (i) {
      const f = On(e);
      u = function(p, x) {
        return n.call(this, f(p), x, e);
      };
    } else n.length > 2 && (u = function(f, p) {
      return n.call(this, f, p, e);
    });
  const d = o.call(a, u, s);
  return i && r ? r(d) : d;
}
function Ao(e, t, n, s) {
  const r = sa(e), l = r !== e && !/* @__PURE__ */ Ht(e);
  let a = n, i = !1;
  if (r !== e)
    if (l) {
      const u = On(e);
      i = s.length === 0, a = function(d, f, p) {
        return i && (i = !1, d = u(d)), n.call(this, d, u(f), p, e);
      };
    } else n.length > 3 && (a = function(u, d, f) {
      return n.call(this, u, d, f, e);
    });
  const o = r[t](a, ...s);
  return i ? On(e)(o) : o;
}
function Aa(e, t, n) {
  const s = /* @__PURE__ */ Pe(e);
  gt(s, "iterate", Js);
  const r = s[t](...n);
  return (r === -1 || r === !1) && /* @__PURE__ */ Li(n[0]) ? (n[0] = /* @__PURE__ */ Pe(n[0]), s[t](...n)) : r;
}
function hr(e, t, n = []) {
  Wn(), Ei();
  const s = (/* @__PURE__ */ Pe(e))[t].apply(e, n);
  return Ai(), qn(), s;
}
const op = /* @__PURE__ */ Si("__proto__,__v_isRef,__isVue"), Hu = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(xn)
);
function cp(e) {
  xn(e) || (e = String(e));
  const t = /* @__PURE__ */ Pe(this);
  return gt(t, "has", e), t.hasOwnProperty(e);
}
class zu {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, l = this._isShallow;
    if (n === "__v_isReactive")
      return !r;
    if (n === "__v_isReadonly")
      return r;
    if (n === "__v_isShallow")
      return l;
    if (n === "__v_raw")
      return s === (r ? l ? yp : qu : l ? Wu : Vu).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const a = Ee(t);
    if (!r) {
      let o;
      if (a && (o = ip[n]))
        return o;
      if (n === "hasOwnProperty")
        return cp;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ _t(t) ? t : s
    );
    if ((xn(n) ? Hu.has(n) : op(n)) || (r || gt(t, "get", n), l))
      return i;
    if (/* @__PURE__ */ _t(i)) {
      const o = a && Ti(n) ? i : i.value;
      return r && Ge(o) ? /* @__PURE__ */ ii(o) : o;
    }
    return Ge(i) ? r ? /* @__PURE__ */ ii(i) : /* @__PURE__ */ ra(i) : i;
  }
}
class Ku extends zu {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, r) {
    let l = t[n];
    const a = Ee(t) && Ti(n);
    if (!this._isShallow) {
      const u = /* @__PURE__ */ rn(l);
      if (!/* @__PURE__ */ Ht(s) && !/* @__PURE__ */ rn(s) && (l = /* @__PURE__ */ Pe(l), s = /* @__PURE__ */ Pe(s)), !a && /* @__PURE__ */ _t(l) && !/* @__PURE__ */ _t(s))
        return u || (l.value = s), !0;
    }
    const i = a ? Number(n) < t.length : Oe(t, n), o = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ _t(t) ? t : r
    );
    return t === /* @__PURE__ */ Pe(r) && o && (i ? _n(s, l) && Un(t, "set", n, s) : Un(t, "add", n, s)), o;
  }
  deleteProperty(t, n) {
    const s = Oe(t, n);
    t[n];
    const r = Reflect.deleteProperty(t, n);
    return r && s && Un(t, "delete", n, void 0), r;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!xn(n) || !Hu.has(n)) && gt(t, "has", n), s;
  }
  ownKeys(t) {
    return gt(
      t,
      "iterate",
      Ee(t) ? "length" : Cs
    ), Reflect.ownKeys(t);
  }
}
class up extends zu {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const dp = /* @__PURE__ */ new Ku(), fp = /* @__PURE__ */ new up(), pp = /* @__PURE__ */ new Ku(!0);
const ai = (e) => e, yl = (e) => Reflect.getPrototypeOf(e);
function hp(e, t, n) {
  return function(...s) {
    const r = this.__v_raw, l = /* @__PURE__ */ Pe(r), a = ss(l), i = e === "entries" || e === Symbol.iterator && a, o = e === "keys" && a, u = r[e](...s), d = n ? ai : t ? rs : Kt;
    return !t && gt(
      l,
      "iterate",
      o ? li : Cs
    ), zt(
      // inheriting all iterator properties
      Object.create(u),
      {
        // iterator protocol
        next() {
          const { value: f, done: p } = u.next();
          return p ? { value: f, done: p } : {
            value: i ? [d(f[0]), d(f[1])] : d(f),
            done: p
          };
        }
      }
    );
  };
}
function wl(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function mp(e, t) {
  const n = {
    get(r) {
      const l = this.__v_raw, a = /* @__PURE__ */ Pe(l), i = /* @__PURE__ */ Pe(r);
      e || (_n(r, i) && gt(a, "get", r), gt(a, "get", i));
      const { has: o } = yl(a), u = t ? ai : e ? rs : Kt;
      if (o.call(a, r))
        return u(l.get(r));
      if (o.call(a, i))
        return u(l.get(i));
      l !== a && l.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && gt(/* @__PURE__ */ Pe(r), "iterate", Cs), r.size;
    },
    has(r) {
      const l = this.__v_raw, a = /* @__PURE__ */ Pe(l), i = /* @__PURE__ */ Pe(r);
      return e || (_n(r, i) && gt(a, "has", r), gt(a, "has", i)), r === i ? l.has(r) : l.has(r) || l.has(i);
    },
    forEach(r, l) {
      const a = this, i = a.__v_raw, o = /* @__PURE__ */ Pe(i), u = t ? ai : e ? rs : Kt;
      return !e && gt(o, "iterate", Cs), i.forEach((d, f) => r.call(l, u(d), u(f), a));
    }
  };
  return zt(
    n,
    e ? {
      add: wl("add"),
      set: wl("set"),
      delete: wl("delete"),
      clear: wl("clear")
    } : {
      add(r) {
        const l = /* @__PURE__ */ Pe(this), a = yl(l), i = /* @__PURE__ */ Pe(r), o = !t && !/* @__PURE__ */ Ht(r) && !/* @__PURE__ */ rn(r) ? i : r;
        return a.has.call(l, o) || _n(r, o) && a.has.call(l, r) || _n(i, o) && a.has.call(l, i) || (l.add(o), Un(l, "add", o, o)), this;
      },
      set(r, l) {
        !t && !/* @__PURE__ */ Ht(l) && !/* @__PURE__ */ rn(l) && (l = /* @__PURE__ */ Pe(l));
        const a = /* @__PURE__ */ Pe(this), { has: i, get: o } = yl(a);
        let u = i.call(a, r);
        u || (r = /* @__PURE__ */ Pe(r), u = i.call(a, r));
        const d = o.call(a, r);
        return a.set(r, l), u ? _n(l, d) && Un(a, "set", r, l) : Un(a, "add", r, l), this;
      },
      delete(r) {
        const l = /* @__PURE__ */ Pe(this), { has: a, get: i } = yl(l);
        let o = a.call(l, r);
        o || (r = /* @__PURE__ */ Pe(r), o = a.call(l, r)), i && i.call(l, r);
        const u = l.delete(r);
        return o && Un(l, "delete", r, void 0), u;
      },
      clear() {
        const r = /* @__PURE__ */ Pe(this), l = r.size !== 0, a = r.clear();
        return l && Un(
          r,
          "clear",
          void 0,
          void 0
        ), a;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((r) => {
    n[r] = hp(r, e, t);
  }), n;
}
function Mi(e, t) {
  const n = mp(e, t);
  return (s, r, l) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_isShallow" ? t : r === "__v_raw" ? s : Reflect.get(
    Oe(n, r) && r in s ? n : s,
    r,
    l
  );
}
const gp = {
  get: /* @__PURE__ */ Mi(!1, !1)
}, vp = {
  get: /* @__PURE__ */ Mi(!1, !0)
}, bp = {
  get: /* @__PURE__ */ Mi(!0, !1)
};
const Vu = /* @__PURE__ */ new WeakMap(), Wu = /* @__PURE__ */ new WeakMap(), qu = /* @__PURE__ */ new WeakMap(), yp = /* @__PURE__ */ new WeakMap();
function wp(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function ra(e) {
  return /* @__PURE__ */ rn(e) ? e : $i(
    e,
    !1,
    dp,
    gp,
    Vu
  );
}
// @__NO_SIDE_EFFECTS__
function kp(e) {
  return $i(
    e,
    !1,
    pp,
    vp,
    Wu
  );
}
// @__NO_SIDE_EFFECTS__
function ii(e) {
  return $i(
    e,
    !0,
    fp,
    bp,
    qu
  );
}
function $i(e, t, n, s, r) {
  if (!Ge(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const l = r.get(e);
  if (l)
    return l;
  const a = wp(Wf(e));
  if (a === 0)
    return e;
  const i = new Proxy(
    e,
    a === 2 ? s : n
  );
  return r.set(e, i), i;
}
// @__NO_SIDE_EFFECTS__
function Vn(e) {
  return /* @__PURE__ */ rn(e) ? /* @__PURE__ */ Vn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function rn(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Li(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Pe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ Pe(t) : e;
}
function Tr(e) {
  return !Oe(e, "__v_skip") && Object.isExtensible(e) && Tu(e, "__v_skip", !0), e;
}
const Kt = (e) => Ge(e) ? /* @__PURE__ */ ra(e) : e, rs = (e) => Ge(e) ? /* @__PURE__ */ ii(e) : e;
// @__NO_SIDE_EFFECTS__
function _t(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ne(e) {
  return ju(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Ln(e) {
  return ju(e, !0);
}
function ju(e, t) {
  return /* @__PURE__ */ _t(e) ? e : new _p(e, t);
}
class _p {
  constructor(t, n) {
    this.dep = new Ii(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ Pe(t), this._value = n ? t : Kt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ Ht(t) || /* @__PURE__ */ rn(t);
    t = s ? t : /* @__PURE__ */ Pe(t), _n(t, n) && (this._rawValue = t, this._value = s ? t : Kt(t), this.dep.trigger());
  }
}
function y(e) {
  return /* @__PURE__ */ _t(e) ? e.value : e;
}
const xp = {
  get: (e, t, n) => t === "__v_raw" ? e : y(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const r = e[t];
    return /* @__PURE__ */ _t(r) && !/* @__PURE__ */ _t(n) ? (r.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Gu(e) {
  return /* @__PURE__ */ Vn(e) ? e : new Proxy(e, xp);
}
class Sp {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Ii(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = qr - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    We !== this)
      return Pu(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Du(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Tp(e, t, n = !1) {
  let s, r;
  return Fe(e) ? s = e : (s = e.get, r = e.set), new Sp(s, r, n);
}
const kl = {}, Nl = /* @__PURE__ */ new WeakMap();
let vs;
function Cp(e, t = !1, n = vs) {
  if (n) {
    let s = Nl.get(n);
    s || Nl.set(n, s = []), s.push(e);
  }
}
function Ep(e, t, n = je) {
  const { immediate: s, deep: r, once: l, scheduler: a, augmentJob: i, call: o, onStop: u } = n, d = (S) => r ? S : /* @__PURE__ */ Ht(S) || r === !1 || r === 0 ? bn(S, 1) : bn(S);
  let f, p, x, b, g = !1, E = !1;
  if (/* @__PURE__ */ _t(e) ? (p = () => e.value, g = /* @__PURE__ */ Ht(e)) : /* @__PURE__ */ Vn(e) ? (p = () => d(e), g = !0) : Ee(e) ? (E = !0, g = e.some((S) => /* @__PURE__ */ Vn(S) || /* @__PURE__ */ Ht(S)), p = () => e.map((S) => {
    if (/* @__PURE__ */ _t(S))
      return S.value;
    if (/* @__PURE__ */ Vn(S))
      return d(S);
    if (Fe(S))
      return o ? o(S, 2) : S();
  })) : Fe(e) ? t ? p = o ? () => o(e, 2) : e : p = () => {
    if (x) {
      Wn();
      try {
        x();
      } finally {
        qn();
      }
    }
    const S = vs;
    vs = f;
    try {
      return o ? o(e, 3, [b]) : e(b);
    } finally {
      vs = S;
    }
  } : p = Ts, t && r) {
    const S = p, M = r === !0 ? 1 / 0 : r;
    p = () => bn(S(), E ? M + 1 : M);
  }
  const _ = Mu(), k = () => {
    f.stop(), _ && _.active && ku(_.effects, f);
  };
  let m = !1;
  if (l && t) {
    const S = t;
    t = (...M) => {
      m = !0;
      try {
        return S(...M);
      } finally {
        k();
      }
    };
  }
  let w = E ? new Array(e.length).fill(kl) : kl;
  const T = (S) => {
    if (!(m || !(f.flags & 1) || !f.dirty && !S))
      if (t) {
        const M = f.run();
        if (S || r || g || (E ? M.some((I, D) => _n(I, w[D])) : _n(M, w))) {
          const I = vs;
          Wn();
          try {
            x && x(), vs = f;
            const D = [
              M,
              // pass undefined as the old value when it's changed for the first time
              w === kl ? void 0 : E && w[0] === kl ? [] : w,
              b
            ];
            w = M, o ? o(t, 3, D) : (
              // @ts-expect-error
              t(...D)
            );
          } finally {
            vs = I, qn();
          }
        }
      } else
        f.run();
  };
  return i && i(T), f = new $u(p), f.scheduler = a ? () => a(T, !1) : T, b = (S) => Cp(S, !1, f), x = f.onStop = () => {
    const S = Nl.get(f);
    if (S) {
      if (o)
        o(S, 4);
      else
        for (const M of S) M();
      Nl.delete(f);
    }
  }, u && (f.onStop = () => {
    x(), u();
  }), t ? s ? T(!0) : w = f.run() : a ? a(T.bind(null, !0), !0) : f.run(), k.pause = f.pause.bind(f), k.resume = f.resume.bind(f), k.stop = k, k;
}
function bn(e, t = 1 / 0, n) {
  if (t <= 0 || !Ge(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ _t(e))
    bn(e.value, t, n);
  else if (Ee(e))
    if (/* @__PURE__ */ Vn(e) && !/* @__PURE__ */ rn(e) && !/* @__PURE__ */ Ht(e)) {
      const s = /* @__PURE__ */ Pe(e);
      gt(s, "iterate", Js);
      for (let r = 0; r < s.length; r++) {
        const l = s[r];
        bn(/* @__PURE__ */ _t(l) ? l : Kt(l), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        bn(e[s], t, n);
  else if (Qs(e) || ss(e))
    e.forEach((s) => {
      bn(s, t, n);
    });
  else if (Su(e)) {
    for (const r in e)
      bn(e[r], t, n);
    const s = /* @__PURE__ */ Pe(e);
    for (const r of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, r) && bn(e[r], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Jr(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (r) {
    la(r, t, n);
  }
}
function Sn(e, t, n, s) {
  if (Fe(e)) {
    const r = Jr(e, t, n, s);
    return r && _u(r) && r.catch((l) => {
      la(l, t, n, void 0, !0);
    }), r;
  }
  if (Ee(e)) {
    const r = [];
    for (let l = 0; l < e.length; l++)
      r.push(Sn(e[l], t, n, s));
    return r;
  }
}
function la(e, t, n, s = !0, r = !1) {
  const l = t ? t.vnode : null, { errorHandler: a, throwUnhandledErrorInProduction: i } = t && t.appContext.config || je;
  if (t) {
    let o = t.parent;
    const u = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const f = o.ec;
      if (f && !o.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!r || o.scope.active)) {
        for (let p = 0; p < f.length; p++)
          if (f[p](e, u, d) === !1)
            return;
      }
      o = o.parent;
    }
    if (a) {
      Wn(), Jr(a, null, 10, [
        e,
        u,
        d
      ]), qn();
      return;
    }
  }
  Ap(e, n, l, s, i);
}
function Ap(e, t, n, s = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const Ct = [];
let tn = -1;
const yn = [];
let ts = null, Bs = 0;
const Yu = /* @__PURE__ */ Promise.resolve();
let Dl = null;
function Hs(e) {
  const t = Dl || Yu;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Rp(e) {
  let t = tn + 1, n = Ct.length;
  for (; t < n; ) {
    const s = t + n >>> 1, r = Ct[s], l = jr(r);
    l < e || l === e && r.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Pi(e) {
  if (!(e.flags & 1)) {
    const t = jr(e), n = Ct[Ct.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= jr(n) ? Ct.push(e) : Ct.splice(Rp(t), 0, e), e.flags |= 1, Xu();
  }
}
function Xu() {
  Dl || (Dl = Yu.then(Zu));
}
function Ip(e) {
  if (!Ee(e))
    ts && e.id === -1 ? ts.splice(Bs + 1, 0, e) : e.flags & 1 || (yn.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      yn.push(e[t]);
  Xu();
}
function Qu(e, t, n, s = tn + 1) {
  for (; s < Ct.length; s++) {
    const r = Ct[s];
    if (r && r.flags & 2) {
      if (e && r.id !== e.uid || t !== void 0 && !(r.id >= t))
        continue;
      Ct.splice(s, 1), s = e ? s - 1 : tn, r.flags & 4 && (r.flags &= -2), r(), r.flags & 4 || (r.flags &= -2);
    }
  }
}
function Ju(e, t, n = 0) {
  if (yn.length) {
    let s = yn, r = 0;
    if (t) {
      s = [];
      for (let a = 0; a < yn.length; a++) {
        const i = yn[a];
        (i.i !== void 0 ? !i.i || i.i.uid < n : t.has(i)) ? yn[r++] = i : s.push(i);
      }
    }
    const l = [...new Set(s)].sort((a, i) => jr(a) - jr(i));
    if (yn.length = r, ts) {
      for (let a = 0; a < l.length; a++)
        ts.push(l[a]);
      return;
    }
    for (ts = l, Bs = 0; Bs < ts.length; Bs++) {
      const a = ts[Bs];
      a.flags & 4 && (a.flags &= -2), a.flags & 8 || a(), a.flags &= -2;
    }
    ts = null, Bs = 0;
  }
}
let Ra = !1;
function Mp(e, t) {
  if (Ra) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(yn);
  e(), Ra = !0;
  try {
    Qu(void 0, t), Ju(void 0, n, t);
  } finally {
    Ra = !1;
  }
}
const jr = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Zu(e) {
  try {
    for (tn = 0; tn < Ct.length; tn++) {
      const t = Ct[tn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Jr(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; tn < Ct.length; tn++) {
      const t = Ct[tn];
      t && (t.flags &= -2);
    }
    tn = -1, Ct.length = 0, Ju(), Dl = null, (Ct.length || yn.length) && Zu();
  }
}
let Ft = null, ed = null;
function Fl(e) {
  const t = Ft;
  return Ft = e, ed = e && e.type.__scopeId || null, t;
}
function $p(e, t = Ft, n) {
  if (!t || e._n)
    return e;
  const s = (...r) => {
    s._d && No(-1);
    const l = Fl(t), a = Es.length;
    let i;
    try {
      i = e(...r);
    } finally {
      for (let o = Es.length; o > a; o--) vd();
      Fl(l), s._d && No(1);
    }
    return i;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Tt(e, t) {
  if (Ft === null)
    return e;
  const n = ua(Ft), s = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [l, a, i, o = je] = t[r];
    l && (Fe(l) && (l = {
      mounted: l,
      updated: l
    }), l.deep && bn(a), s.push({
      dir: l,
      instance: n,
      value: a,
      oldValue: void 0,
      arg: i,
      modifiers: o
    }));
  }
  return e;
}
function fs(e, t, n, s) {
  let r = e;
  if (s === "beforeMount")
    e._mount = e;
  else if (s === "beforeUpdate") {
    const i = t && t._mount;
    i && (i._latest = e, e._mount = i);
  } else if (s === "mounted") {
    const i = e._latest;
    e._mount = e._latest = void 0, i && (r = i, i._mount = void 0);
  }
  const l = r.dirs, a = t && t.dirs;
  for (let i = 0; i < l.length; i++) {
    let o = l[i];
    a ? o.oldValue = a[i].value : s === "mounted" && o.oldValue !== void 0 && (o = zt({}, o, { oldValue: void 0 }));
    let u = o.dir[s];
    u && (Wn(), Sn(u, n, 8, [
      e.el,
      o,
      r,
      t
    ]), qn());
  }
}
function Zr(e, t, n = !1) {
  const s = bh();
  if (s || Ws) {
    let r = Ws ? Ws._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return n && Fe(t) ? t.call(s && s.proxy) : t;
  }
}
const Lp = /* @__PURE__ */ Symbol.for("v-scx"), Pp = () => Zr(Lp);
function Jt(e, t, n) {
  return Op(e, t, n);
}
function Op(e, t, n = je) {
  const { immediate: s, deep: r, flush: l, once: a } = n, i = zt({}, n), o = t && s || !t && l !== "post";
  let u;
  if (Xr) {
    if (l === "sync") {
      const b = Pp();
      u = b.__watcherHandles || (b.__watcherHandles = []);
    } else if (!o) {
      const b = () => {
      };
      return b.stop = Ts, b.resume = Ts, b.pause = Ts, b;
    }
  }
  let d = jn, f;
  if (d && Mu() !== d.scope)
    if (d.scope.active) {
      const b = d.scope.run(() => new Iu());
      b.run(
        () => sp(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              d = null, f && (f.i = null);
            })
          )
        )
      ), i.onStop = () => b.stop();
    } else
      d = null;
  i.call = (b, g, E) => Sn(b, d, g, E);
  let p = !1;
  l === "post" ? i.scheduler = (b) => {
    b.i = d, St(b, d && d.suspense);
  } : l !== "sync" && (p = !0, i.scheduler = (b, g) => {
    g ? b() : Pi(b);
  }), i.augmentJob = (b) => {
    f = b, t && (b.flags |= 4), p && (b.flags |= 2, d && (b.id = d.uid, b.i = d));
  };
  const x = Ep(e, t, i);
  return Xr && (u ? u.push(x) : o && x()), x;
}
const Np = /* @__PURE__ */ Symbol("_vte"), aa = (e) => e.__isTeleport, Ia = /* @__PURE__ */ Symbol("_leaveCb");
function Dp(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== ln) {
        t = n;
        break;
      }
  }
  return t;
}
function td(e) {
  if (!nd(e))
    return aa(e.type) && e.children ? Dp(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && Fe(n.default))
      return n.default();
  }
}
function Lr(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Lr(
      aa(n.type) && td(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && Lr(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === te && Ee(e.children)) {
    const n = ld(e.children, !1);
    n && Lr(n, t);
  }
}
function oi(e) {
  if (e.component)
    return oi(e.component.subTree);
  if (e.type === te) {
    const t = Ee(e.children) && ld(e.children, !1);
    return t ? oi(t) : void 0;
  }
  if (e.type !== ln)
    return e;
}
// @__NO_SIDE_EFFECTS__
function ct(e, t) {
  return Fe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    zt({ name: e.name }, t, { setup: e })
  ) : e;
}
function Fp(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Ro(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Ul = /* @__PURE__ */ new WeakMap();
function Pr(e, t, n, s, r = !1) {
  if (Ee(e)) {
    e.forEach(
      (g, E) => Pr(
        g,
        t && (Ee(t) ? t[E] : t),
        n,
        s,
        r
      )
    );
    return;
  }
  if (Or(s) && !r) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Pr(e, t, n, s.component.subTree);
    return;
  }
  const l = s.shapeFlag & 4 ? ua(s.component) : s.el, a = r ? null : l, { i, r: o } = e, u = t && t.r, d = i.refs === je ? i.refs = {} : i.refs, f = i.setupState, p = /* @__PURE__ */ Pe(f), x = f === je ? wu : (g) => Ro(d, g) ? !1 : Oe(p, g), b = (g, E) => !(E && Ro(d, E));
  if (u != null && u !== o) {
    if (Io(t), it(u))
      d[u] = null, x(u) && (f[u] = null);
    else if (/* @__PURE__ */ _t(u)) {
      const g = t;
      b(u, g.k) && (u.value = null), g.k && (d[g.k] = null);
    }
  }
  if (Fe(o))
    Jr(o, i, 12, [a, d]);
  else {
    const g = it(o), E = /* @__PURE__ */ _t(o);
    if (g || E) {
      const _ = () => {
        if (e.f) {
          const k = g ? x(o) ? f[o] : d[o] : b() || !e.k ? o.value : d[e.k];
          if (r)
            Ee(k) && ku(k, l);
          else if (Ee(k))
            k.includes(l) || k.push(l);
          else if (g)
            d[o] = [l], x(o) && (f[o] = d[o]);
          else {
            const m = [l];
            b(o, e.k) && (o.value = m), e.k && (d[e.k] = m);
          }
        } else g ? (d[o] = a, x(o) && (f[o] = a)) : E && (b(o, e.k) && (o.value = a), e.k && (d[e.k] = a));
      };
      if (a) {
        const k = () => {
          _(), Ul.delete(e);
        };
        k.id = -1, Ul.set(e, k), St(k, n);
      } else
        Io(e), _();
    }
  }
}
function Io(e) {
  const t = Ul.get(e);
  t && (t.flags |= 8, Ul.delete(e));
}
na().requestIdleCallback;
na().cancelIdleCallback;
const Or = (e) => !!e.type.__asyncLoader, nd = (e) => e.type.__isKeepAlive;
function Up(e, t, n = jn, s = !1) {
  if (n) {
    const r = n[e] || (n[e] = []), l = t.__weh || (t.__weh = (...a) => {
      Wn();
      const i = Fi(n), o = Sn(t, n, e, a);
      return i(), qn(), o;
    });
    return s ? r.unshift(l) : r.push(l), l;
  }
}
const sd = (e) => (t, n = jn) => {
  (!Xr || e === "sp") && Up(e, (...s) => t(...s), n);
}, el = sd("m"), ia = sd("um"), Bp = "components";
function Hp(e, t) {
  return Kp(Bp, e, !0, t) || e;
}
const zp = /* @__PURE__ */ Symbol.for("v-ndc");
function Kp(e, t, n = !0, s = !1) {
  const r = Ft || jn;
  if (r) {
    const l = r.type;
    {
      const i = xh(
        l,
        !1
      );
      if (i && (i === t || i === At(t) || i === ta(At(t))))
        return l;
    }
    const a = (
      // local registration
      // check instance[type] first which is resolved for options API
      Mo(r[e] || l[e], t) || // global registration
      Mo(r.appContext[e], t)
    );
    return !a && s ? l : a;
  }
}
function Mo(e, t) {
  return e && (e[t] || e[At(t)] || e[ta(At(t))]);
}
function Me(e, t, n, s) {
  let r;
  const l = n, a = Ee(e);
  if (a || it(e)) {
    const i = a && /* @__PURE__ */ Vn(e);
    let o = !1, u = !1;
    i && (o = !/* @__PURE__ */ Ht(e), u = /* @__PURE__ */ rn(e), e = sa(e)), r = new Array(e.length);
    for (let d = 0, f = e.length; d < f; d++)
      r[d] = t(
        o ? u ? rs(Kt(e[d])) : Kt(e[d]) : e[d],
        d,
        void 0,
        l
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      r = [];
    else {
      r = new Array(e);
      for (let i = 0; i < e; i++)
        r[i] = t(i + 1, i, void 0, l);
    }
  else if (Ge(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (i, o) => t(i, o, void 0, l)
      );
    else {
      const i = Object.keys(e);
      r = new Array(i.length);
      for (let o = 0, u = i.length; o < u; o++) {
        const d = i[o];
        r[o] = t(e[d], d, o, l);
      }
    }
  else
    r = [];
  return r;
}
const ci = (e) => e ? kd(e) ? ua(e) : ci(e.parent) : null, Nr = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ zt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ci(e.parent),
    $root: (e) => ci(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      Pi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Hs.bind(e.proxy)),
    $watch: (e) => Ts
  })
), Ma = (e, t) => e !== je && !e.__isScriptSetup && Oe(e, t), Vp = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: r, props: l, accessCache: a, type: i, appContext: o } = e;
    if (t[0] !== "$") {
      const p = a[t];
      if (p !== void 0)
        switch (p) {
          case 1:
            return s[t];
          case 2:
            return r[t];
          case 4:
            return n[t];
          case 3:
            return l[t];
        }
      else {
        if (Ma(s, t))
          return a[t] = 1, s[t];
        if (Oe(l, t))
          return a[t] = 3, l[t];
        if (n !== je && Oe(n, t))
          return a[t] = 4, n[t];
        a[t] = 0;
      }
    }
    const u = Nr[t];
    let d, f;
    if (u)
      return t === "$attrs" && gt(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = i.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== je && Oe(n, t))
      return a[t] = 4, n[t];
    if (
      // global properties
      f = o.config.globalProperties, Oe(f, t)
    )
      return f[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: r, ctx: l } = e;
    return Ma(r, t) ? (r[t] = n, !0) : Oe(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (l[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: r, props: l, type: a }
  }, i) {
    let o;
    return !!(n[i] || Ma(t, i) || Oe(l, i) || Oe(s, i) || Oe(Nr, i) || Oe(r.config.globalProperties, i) || (o = a.__cssModules) && o[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Oe(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function rd() {
  return {
    app: null,
    config: {
      isNativeTag: wu,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let Wp = 0;
function qp(e, t) {
  return function(s, r = null) {
    Fe(s) || (s = zt({}, s)), r != null && !Ge(r) && (r = null);
    const l = rd(), a = /* @__PURE__ */ new WeakSet(), i = [];
    let o = !1;
    const u = l.app = {
      _uid: Wp++,
      _component: s,
      _props: r,
      _container: null,
      _context: l,
      _instance: null,
      version: Th,
      get config() {
        return l.config;
      },
      set config(d) {
      },
      use(d, ...f) {
        return a.has(d) || (d && Fe(d.install) ? (a.add(d), d.install(u, ...f)) : Fe(d) && (a.add(d), d(u, ...f))), u;
      },
      mixin(d) {
        return u;
      },
      component(d, f) {
        return f ? (l.components[d] = f, u) : l.components[d];
      },
      directive(d, f) {
        return f ? (l.directives[d] = f, u) : l.directives[d];
      },
      mount(d, f, p) {
        if (!o) {
          const x = u._ceVNode || ce(s, r);
          return x.appContext = l, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(x, d, p), o = !0, u._container = d, d.__vue_app__ = u, ua(x.component);
        }
      },
      onUnmount(d) {
        i.push(d);
      },
      unmount() {
        o && (Sn(
          i,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(d, f) {
        return l.provides[d] = f, u;
      },
      runWithContext(d) {
        const f = Ws;
        Ws = u;
        try {
          return d();
        } finally {
          Ws = f;
        }
      }
    };
    return u;
  };
}
let Ws = null;
const jp = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${At(t)}Modifiers`] || e[`${ls(t)}Modifiers`];
function Gp(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || je;
  let r = n;
  const l = t.startsWith("update:"), a = l && jp(s, t.slice(7));
  a && (a.trim && (r = n.map((d) => it(d) ? d.trim() : d)), a.number && (r = r.map(Ci)));
  let i, o = s[i = Sa(t)] || // also try camelCase event handler (#2249)
  s[i = Sa(At(t))];
  !o && l && (o = s[i = Sa(ls(t))]), o && Sn(
    o,
    e,
    6,
    r
  );
  const u = s[i + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[i])
      return;
    e.emitted[i] = !0, Sn(
      u,
      e,
      6,
      r
    );
  }
}
function Yp(e, t, n = !1) {
  const s = t.emitsCache, r = s.get(e);
  if (r !== void 0)
    return r;
  const l = e.emits;
  let a = {};
  return l ? (Ee(l) ? l.forEach((i) => a[i] = null) : zt(a, l), Ge(e) && s.set(e, a), a) : (Ge(e) && s.set(e, null), null);
}
function oa(e, t) {
  return !e || !Jl(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), Oe(e, t[0].toLowerCase() + t.slice(1)) || Oe(e, ls(t)) || Oe(e, t));
}
function $o(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: r,
    propsOptions: [l],
    slots: a,
    attrs: i,
    emit: o,
    render: u,
    renderCache: d,
    props: f,
    data: p,
    setupState: x,
    ctx: b,
    inheritAttrs: g
  } = e, E = Fl(e);
  let _, k;
  try {
    if (n.shapeFlag & 4) {
      const w = r || s, T = w;
      _ = wn(
        u.call(
          T,
          w,
          d,
          f,
          x,
          p,
          b
        )
      ), k = i;
    } else {
      const w = t;
      _ = wn(
        w.length > 1 ? w(
          f,
          { attrs: i, slots: a, emit: o }
        ) : w(
          f,
          null
        )
      ), k = t.props ? i : Xp(i);
    }
  } catch (w) {
    Es.length = 0, la(w, e, 1), _ = ce(ln);
  }
  let m = _;
  if (k && g !== !1) {
    const w = Object.keys(k), { shapeFlag: T } = m;
    w.length && T & 7 && (l && w.some(Zl) && (k = Qp(
      k,
      l
    )), m = Zs(m, k, !1, !0));
  }
  if (n.dirs && (m = Zs(m, null, !1, !0), m.dirs = m.dirs ? m.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const w = aa(m.type) && td(m) || m;
    Lr(w, n.transition);
  }
  return _ = m, Fl(E), _;
}
function ld(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const r = e[s];
    if (Di(r)) {
      if (r.type !== ln || r.children === "v-if") {
        if (n)
          return;
        n = r;
      }
    } else
      return;
  }
  return n;
}
const Xp = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Jl(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Qp = (e, t) => {
  const n = {};
  for (const s in e)
    (!Zl(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Jp(e, t, n) {
  const { props: s, children: r, component: l } = e, { props: a, children: i, patchFlag: o } = t, u = l.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && o >= 0) {
    if (o & 1024)
      return !0;
    if (o & 16)
      return s ? Lo(s, a, u) : !!a;
    if (o & 8) {
      const d = t.dynamicProps;
      for (let f = 0; f < d.length; f++) {
        const p = d[f];
        if (ad(a, s, p) && !oa(u, p))
          return !0;
      }
    }
  } else
    return (r || i) && (!i || !i.$stable) ? !0 : s === a ? !1 : s ? a ? Lo(s, a, u) : !0 : !!a;
  return !1;
}
function Lo(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < s.length; r++) {
    const l = s[r];
    if (!Oe(e, l) || ad(t, e, l) && !oa(n, l))
      return !0;
  }
  return !1;
}
function ad(e, t, n) {
  const s = e[n], r = t[n];
  return n === "style" && Ge(s) && Ge(r) ? !nr(s, r) : s !== r;
}
function Zp({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const r = t.subTree;
    if (r.suspense && r.suspense.activeBranch === e && (r.suspense.vnode.el = r.el = s, e = r), r === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const id = {}, od = () => Object.create(id), cd = (e) => Object.getPrototypeOf(e) === id;
function eh(e, t, n, s = !1) {
  const r = {}, l = od();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), ud(e, t, r, l);
  for (const a in e.propsOptions[0])
    a in r || (r[a] = void 0);
  n ? e.props = s ? r : /* @__PURE__ */ kp(r) : e.type.props ? e.props = r : e.props = l, e.attrs = l;
}
function th(e, t, n, s) {
  const {
    props: r,
    attrs: l,
    vnode: { patchFlag: a }
  } = e, i = /* @__PURE__ */ Pe(r), [o] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || a > 0) && !(a & 16)
  ) {
    if (a & 8) {
      const d = e.vnode.dynamicProps;
      for (let f = 0; f < d.length; f++) {
        let p = d[f];
        if (oa(e.emitsOptions, p))
          continue;
        const x = t[p];
        if (o)
          if (Oe(l, p))
            x !== l[p] && (l[p] = x, u = !0);
          else {
            const b = At(p);
            r[b] = ui(
              o,
              i,
              b,
              x,
              e,
              !1
            );
          }
        else
          x !== l[p] && (l[p] = x, u = !0);
      }
    }
  } else {
    ud(e, t, r, l) && (u = !0);
    let d;
    for (const f in i)
      (!t || // for camelCase
      !Oe(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = ls(f)) === f || !Oe(t, d))) && (o ? n && // for camelCase
      (n[f] !== void 0 || // for kebab-case
      n[d] !== void 0) && (r[f] = ui(
        o,
        i,
        f,
        void 0,
        e,
        !0
      )) : delete r[f]);
    if (l !== i)
      for (const f in l)
        (!t || !Oe(t, f)) && (delete l[f], u = !0);
  }
  u && Un(e.attrs, "set", "");
}
function ud(e, t, n, s) {
  const [r, l] = e.propsOptions;
  let a = !1, i;
  if (t)
    for (let o in t) {
      if (Ir(o))
        continue;
      const u = t[o];
      let d;
      r && Oe(r, d = At(o)) ? !l || !l.includes(d) ? n[d] = u : (i || (i = {}))[d] = u : oa(e.emitsOptions, o) || (!(o in s) || u !== s[o]) && (s[o] = u, a = !0);
    }
  if (l) {
    const o = /* @__PURE__ */ Pe(n), u = i || je;
    for (let d = 0; d < l.length; d++) {
      const f = l[d];
      n[f] = ui(
        r,
        o,
        f,
        u[f],
        e,
        !Oe(u, f)
      );
    }
  }
  return a;
}
function ui(e, t, n, s, r, l) {
  const a = e[n];
  if (a != null) {
    const i = Oe(a, "default");
    if (i && s === void 0) {
      const o = a.default;
      if (a.type !== Function && !a.skipFactory && Fe(o)) {
        const { propsDefaults: u } = r;
        if (n in u)
          s = u[n];
        else {
          const d = Fi(r);
          s = u[n] = o.call(
            null,
            t
          ), d();
        }
      } else
        s = o;
      r.ce && r.ce._setProp(n, s);
    }
    a[
      0
      /* shouldCast */
    ] && (l && !i ? s = !1 : a[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === ls(n)) && (s = !0));
  }
  return s;
}
function nh(e, t, n = !1) {
  const s = t.propsCache, r = s.get(e);
  if (r)
    return r;
  const l = e.props, a = {}, i = [];
  if (!l)
    return Ge(e) && s.set(e, ys), ys;
  if (Ee(l))
    for (let u = 0; u < l.length; u++) {
      const d = At(l[u]);
      Po(d) && (a[d] = je);
    }
  else if (l)
    for (const u in l) {
      const d = At(u);
      if (Po(d)) {
        const f = l[u], p = a[d] = Ee(f) || Fe(f) ? { type: f } : zt({}, f), x = p.type;
        let b = !1, g = !0;
        if (Ee(x))
          for (let E = 0; E < x.length; ++E) {
            const _ = x[E], k = Fe(_) && _.name;
            if (k === "Boolean") {
              b = !0;
              break;
            } else k === "String" && (g = !1);
          }
        else
          b = Fe(x) && x.name === "Boolean";
        p[
          0
          /* shouldCast */
        ] = b, p[
          1
          /* shouldCastTrue */
        ] = g, (b || Oe(p, "default")) && i.push(d);
      }
    }
  const o = [a, i];
  return Ge(e) && s.set(e, o), o;
}
function Po(e) {
  return e[0] !== "$" && !Ir(e);
}
const Oi = (e) => e === "_" || e === "_ctx" || e === "$stable", Ni = (e) => Ee(e) ? e.map(wn) : [wn(e)], sh = (e, t, n) => {
  if (t._n)
    return t;
  const s = $p((...r) => Ni(t(...r)), n);
  return s._c = !1, s;
}, dd = (e, t, n) => {
  const s = e._ctx;
  for (const r in e) {
    if (Oi(r)) continue;
    const l = e[r];
    if (Fe(l))
      t[r] = sh(r, l, s);
    else if (l != null) {
      const a = Ni(l);
      t[r] = () => a;
    }
  }
}, fd = (e, t) => {
  const n = Ni(t);
  e.slots.default = () => n;
}, pd = (e, t, n) => {
  for (const s in t)
    (n || !Oi(s)) && (e[s] = t[s]);
}, rh = (e, t, n) => {
  const s = e.slots = od();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (pd(s, t, n), n && Tu(s, "_", r, !0)) : dd(t, s);
  } else t && fd(e, t);
}, lh = (e, t, n) => {
  const { vnode: s, slots: r } = e;
  let l = !0, a = je;
  if (s.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? l = !1 : pd(r, t, n) : (l = !t.$stable, dd(t, r)), a = t;
  } else t && (fd(e, t), a = { default: 1 });
  if (l)
    for (const i in r)
      !Oi(i) && a[i] == null && delete r[i];
}, St = dh;
function ah(e) {
  return ih(e);
}
function ih(e, t) {
  const n = na();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: r,
    patchProp: l,
    createElement: a,
    createText: i,
    createComment: o,
    setText: u,
    setElementText: d,
    parentNode: f,
    nextSibling: p,
    setScopeId: x = Ts,
    insertStaticContent: b
  } = e, g = (R, $, L, U = null, O = null, F = null, H = void 0, Y = null, W = !!$.dynamicChildren) => {
    if (R === $)
      return;
    R && !mr(R, $) && (U = rt(R), Ae(R, O, F, !0), R = null), $.patchFlag === -2 && (W = !1, $.dynamicChildren = null), $.dynamicChildren && R && R.dynamicChildren && R.dynamicChildren.hasOnce && ($.dynamicChildren === ys && ($.dynamicChildren = []), $.dynamicChildren.hasOnce = !0);
    const { type: V, ref: Z, shapeFlag: ee } = $;
    switch (V) {
      case ca:
        E(R, $, L, U);
        break;
      case ln:
        _(R, $, L, U);
        break;
      case Ml:
        R == null && k($, L, U, H);
        break;
      case te:
        oe(
          R,
          $,
          L,
          U,
          O,
          F,
          H,
          Y,
          W
        );
        break;
      default:
        ee & 1 ? T(
          R,
          $,
          L,
          U,
          O,
          F,
          H,
          Y,
          W
        ) : ee & 6 ? le(
          R,
          $,
          L,
          U,
          O,
          F,
          H,
          Y,
          W
        ) : (ee & 64 || ee & 128) && V.process(
          R,
          $,
          L,
          U,
          O,
          F,
          H,
          Y,
          W,
          Ie
        );
    }
    Z != null && O ? Pr(Z, R && R.ref, F, $ || R, !$) : Z == null && R && R.ref != null && Pr(R.ref, null, F, R, !0);
  }, E = (R, $, L, U) => {
    if (R == null)
      s(
        $.el = i($.children),
        L,
        U
      );
    else {
      const O = $.el = R.el;
      $.children !== R.children && u(O, $.children);
    }
  }, _ = (R, $, L, U) => {
    R == null ? s(
      $.el = o($.children || ""),
      L,
      U
    ) : $.el = R.el;
  }, k = (R, $, L, U) => {
    [R.el, R.anchor] = b(
      R.children,
      $,
      L,
      U,
      R.el,
      R.anchor
    );
  }, m = ({ el: R, anchor: $ }, L, U) => {
    let O;
    for (; R && R !== $; )
      O = p(R), s(R, L, U), R = O;
    s($, L, U);
  }, w = ({ el: R, anchor: $ }) => {
    let L;
    for (; R && R !== $; )
      L = p(R), r(R), R = L;
    r($);
  }, T = (R, $, L, U, O, F, H, Y, W) => {
    if ($.type === "svg" ? H = "svg" : $.type === "math" && (H = "mathml"), R == null)
      S(
        $,
        L,
        U,
        O,
        F,
        H,
        Y,
        W
      );
    else {
      const V = R.el && R.el._isVueCE ? R.el : null;
      try {
        V && V._beginPatch(), D(
          R,
          $,
          O,
          F,
          H,
          Y,
          W
        );
      } finally {
        V && V._endPatch();
      }
    }
  }, S = (R, $, L, U, O, F, H, Y) => {
    let W, V;
    const { props: Z, shapeFlag: ee, transition: ie, dirs: ge } = R;
    if (W = R.el = a(
      R.type,
      F,
      Z && Z.is,
      Z
    ), ee & 8 ? d(W, R.children) : ee & 16 && I(
      R.children,
      W,
      null,
      U,
      O,
      $a(R, F),
      H,
      Y
    ), ge && fs(R, null, U, "created"), M(W, R, R.scopeId, H, U), Z) {
      for (const Ce in Z)
        Ce !== "value" && !Ir(Ce) && l(W, Ce, null, Z[Ce], F, U);
      "value" in Z && l(W, "value", null, Z.value, F), (V = Z.onVnodeBeforeMount) && pn(V, U, R);
    }
    ge && fs(R, null, U, "beforeMount");
    const Te = oh(O, ie);
    Te ? ie.beforeEnter(W) : ie && !ie.persisted && (W[uh] = !0), s(W, $, L), ((V = Z && Z.onVnodeMounted) || Te || ge) && St(() => {
      try {
        V && pn(V, U, R), Te && ie.enter(W), ge && fs(R, null, U, "mounted");
      } finally {
      }
    }, O);
  }, M = (R, $, L, U, O) => {
    if (L && x(R, L), U)
      for (let F = 0; F < U.length; F++)
        x(R, U[F]);
    if (O) {
      let F = O.subTree;
      if ($ === F || gd(F.type) && (F.ssContent === $ || F.ssFallback === $)) {
        const H = O.vnode;
        M(
          R,
          H,
          H.scopeId,
          H.slotScopeIds,
          O.parent
        );
      }
    }
  }, I = (R, $, L, U, O, F, H, Y, W = 0) => {
    for (let V = W; V < R.length; V++) {
      const Z = R[V] = Y ? Nn(R[V]) : wn(R[V]);
      g(
        null,
        Z,
        $,
        L,
        U,
        O,
        F,
        H,
        Y
      );
    }
  }, D = (R, $, L, U, O, F, H) => {
    const Y = $.el = R.el;
    let { patchFlag: W, dynamicChildren: V, dirs: Z } = $;
    W |= R.patchFlag & 16;
    const ee = R.props || je, ie = $.props || je;
    let ge;
    if (L && ps(L, !1), (ge = ie.onVnodeBeforeUpdate) && pn(ge, L, $, R), Z && fs($, R, L, "beforeUpdate"), L && ps(L, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    V && (!R.dynamicChildren || R.dynamicChildren.length !== V.length) && (W = 0, H = !1, V = null), (ee.innerHTML && ie.innerHTML == null || ee.textContent && ie.textContent == null) && d(Y, ""), V ? G(
      R.dynamicChildren,
      V,
      Y,
      L,
      U,
      $a($, O),
      F
    ) : H || J(
      R,
      $,
      Y,
      null,
      L,
      U,
      $a($, O),
      F,
      !1
    ), W > 0) {
      if (W & 16)
        z(Y, ee, ie, L, O);
      else if (W & 2 && ee.class !== ie.class && l(Y, "class", null, ie.class, O), W & 4 && l(Y, "style", ee.style, ie.style, O), W & 8) {
        const Te = $.dynamicProps;
        for (let Ce = 0; Ce < Te.length; Ce++) {
          const Re = Te[Ce], Ue = ee[Re], Qe = ie[Re];
          (Qe !== Ue || Re === "value") && l(Y, Re, Ue, Qe, O, L);
        }
      }
      W & 1 && R.children !== $.children && d(Y, $.children);
    } else !H && V == null && z(Y, ee, ie, L, O);
    ((ge = ie.onVnodeUpdated) || Z) && St(() => {
      ge && pn(ge, L, $, R), Z && fs($, R, L, "updated");
    }, U);
  }, G = (R, $, L, U, O, F, H) => {
    for (let Y = 0; Y < $.length; Y++) {
      const W = R[Y], V = $[Y], Z = W.el || Dr(W), ee = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        Z && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (W.type === te || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !mr(W, V) || // - In the case of a component, it could contain anything.
        W.shapeFlag & 198) ? f(Z) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          L
        )
      );
      g(
        W,
        V,
        ee,
        null,
        U,
        O,
        F,
        H,
        !0
      );
    }
  }, z = (R, $, L, U, O) => {
    if ($ !== L) {
      if ($ !== je)
        for (const F in $)
          !Ir(F) && !(F in L) && l(
            R,
            F,
            $[F],
            null,
            O,
            U
          );
      for (const F in L) {
        if (Ir(F)) continue;
        const H = L[F], Y = $[F];
        H !== Y && F !== "value" && l(R, F, Y, H, O, U);
      }
      "value" in L && l(R, "value", $.value, L.value, O);
    }
  }, oe = (R, $, L, U, O, F, H, Y, W) => {
    const V = $.el = R ? R.el : i(""), Z = $.anchor = R ? R.anchor : i("");
    let { patchFlag: ee, dynamicChildren: ie, slotScopeIds: ge } = $;
    ge && (Y = Y ? Y.concat(ge) : ge), R == null ? (s(V, L, U), s(Z, L, U), I(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      $.children || [],
      L,
      Z,
      O,
      F,
      H,
      Y,
      W
    )) : ee > 0 && ee & 64 && ie && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    R.dynamicChildren && R.dynamicChildren.length === ie.length ? (G(
      R.dynamicChildren,
      ie,
      L,
      O,
      F,
      H,
      Y
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    ($.key != null || O && $ === O.subTree) && hd(
      R,
      $,
      !0
      /* shallow */
    )) : J(
      R,
      $,
      L,
      Z,
      O,
      F,
      H,
      Y,
      W
    );
  }, le = (R, $, L, U, O, F, H, Y, W) => {
    $.slotScopeIds = Y, R == null ? $.shapeFlag & 512 ? O.ctx.activate(
      $,
      L,
      U,
      H,
      W
    ) : he(
      $,
      L,
      U,
      O,
      F,
      H,
      W
    ) : se(R, $, W);
  }, he = (R, $, L, U, O, F, H) => {
    const Y = R.component = vh(
      R,
      U,
      O
    );
    if (nd(R) && (Y.ctx.renderer = Ie), yh(Y, !1, H), Y.asyncDep) {
      if (O && O.registerDep(
        Y,
        K,
        H,
        F
      ), !R.el) {
        const W = Y.subTree = ce(ln);
        _(null, W, $, L), R.placeholder = W.el;
      }
    } else
      K(
        Y,
        R,
        $,
        L,
        O,
        F,
        H
      );
  }, se = (R, $, L) => {
    const U = $.component = R.component;
    if (Jp(R, $, L))
      if (U.asyncDep && !U.asyncResolved) {
        $.el = R.el, $.placeholder = R.placeholder, be(U, $, L);
        return;
      } else
        U.next = $, U.update();
    else
      $.el = R.el, $.placeholder = R.placeholder, U.vnode = $;
  }, K = (R, $, L, U, O, F, H) => {
    const Y = () => {
      if (R.isMounted) {
        let { next: ee, bu: ie, u: ge, parent: Te, vnode: Ce } = R;
        {
          const Be = md(R);
          if (Be) {
            ee && (ee.el = Ce.el, be(R, ee, H)), Be.asyncDep.then(() => {
              const Ze = () => {
                R.job.flags & 8 || (O && O.pendingBranch ? St(Ze, O) : V());
              };
              Ze.flags = 48, St(Ze, O);
            });
            return;
          }
        }
        let Re = ee, Ue;
        ps(R, !1), ee ? (ee.el = Ce.el, be(R, ee, H)) : ee = Ce, ie && Il(ie), (Ue = ee.props && ee.props.onVnodeBeforeUpdate) && pn(Ue, Te, ee, Ce), ps(R, !0);
        const Qe = $o(R), ht = R.subTree;
        R.subTree = Qe, g(
          ht,
          Qe,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          f(
            ht.el || Dr(ht)
          ),
          // anchor may have changed if it's in a fragment
          rt(ht),
          R,
          O,
          F
        ), ee.el = Qe.el, Re === null && Zp(R, Qe.el), ge && St(ge, O), (Ue = ee.props && ee.props.onVnodeUpdated) && St(
          () => pn(Ue, Te, ee, Ce),
          O
        );
      } else {
        let ee;
        const { el: ie, props: ge } = $, { bm: Te, m: Ce, parent: Re, root: Ue, type: Qe } = R, ht = Or($);
        ps(R, !1), Te && Il(Te), !ht && (ee = ge && ge.onVnodeBeforeMount) && pn(ee, Re, $), ps(R, !0);
        {
          Ue.ce && Ue.ce._hasShadowRoot() && Ue.ce._injectChildStyle(
            Qe,
            R.parent ? R.parent.type : void 0
          );
          const Be = R.subTree = $o(R);
          g(
            null,
            Be,
            L,
            U,
            R,
            O,
            F
          ), $.el = Be.el;
        }
        if (Ce && St(Ce, O), !ht && (ee = ge && ge.onVnodeMounted)) {
          const Be = $;
          St(
            () => pn(ee, Re, Be),
            O
          );
        }
        ($.shapeFlag & 256 || Re && Or(Re.vnode) && Re.vnode.shapeFlag & 256) && R.a && St(R.a, O), R.isMounted = !0, $ = L = U = null;
      }
    };
    R.scope.on();
    const W = R.effect = new $u(Y);
    R.scope.off();
    const V = R.update = W.run.bind(W), Z = R.job = W.runIfDirty.bind(W);
    Z.i = R, Z.id = R.uid, W.scheduler = () => Pi(Z), ps(R, !0), V();
  }, be = (R, $, L) => {
    $.component = R;
    const U = R.vnode.props;
    R.vnode = $, R.next = null, th(R, $.props, U, L), lh(R, $.children, L), Wn(), Qu(R), qn();
  }, J = (R, $, L, U, O, F, H, Y, W = !1) => {
    const V = R && R.children, Z = R ? R.shapeFlag : 0, ee = $.children, { patchFlag: ie, shapeFlag: ge } = $;
    if (ie > 0) {
      if (ie & 128) {
        _e(
          V,
          ee,
          L,
          U,
          O,
          F,
          H,
          Y,
          W
        );
        return;
      } else if (ie & 256) {
        me(
          V,
          ee,
          L,
          U,
          O,
          F,
          H,
          Y,
          W
        );
        return;
      }
    }
    ge & 8 ? (Z & 16 && Xe(V, O, F), ee !== V && d(L, ee)) : Z & 16 ? ge & 16 ? _e(
      V,
      ee,
      L,
      U,
      O,
      F,
      H,
      Y,
      W
    ) : Xe(V, O, F, !0) : (Z & 8 && d(L, ""), ge & 16 && I(
      ee,
      L,
      U,
      O,
      F,
      H,
      Y,
      W
    ));
  }, me = (R, $, L, U, O, F, H, Y, W) => {
    R = R || ys, $ = $ || ys;
    const V = R.length, Z = $.length, ee = Math.min(V, Z);
    let ie;
    for (ie = 0; ie < ee; ie++) {
      const ge = $[ie] = W ? Nn($[ie]) : wn($[ie]);
      g(
        R[ie],
        ge,
        L,
        null,
        O,
        F,
        H,
        Y,
        W
      );
    }
    V > Z ? Xe(
      R,
      O,
      F,
      !0,
      !1,
      ee
    ) : I(
      $,
      L,
      U,
      O,
      F,
      H,
      Y,
      W,
      ee
    );
  }, _e = (R, $, L, U, O, F, H, Y, W) => {
    let V = 0;
    const Z = $.length;
    let ee = R.length - 1, ie = Z - 1;
    for (; V <= ee && V <= ie; ) {
      const ge = R[V], Te = $[V] = W ? Nn($[V]) : wn($[V]);
      if (mr(ge, Te))
        g(
          ge,
          Te,
          L,
          null,
          O,
          F,
          H,
          Y,
          W
        );
      else
        break;
      V++;
    }
    for (; V <= ee && V <= ie; ) {
      const ge = R[ee], Te = $[ie] = W ? Nn($[ie]) : wn($[ie]);
      if (mr(ge, Te))
        g(
          ge,
          Te,
          L,
          null,
          O,
          F,
          H,
          Y,
          W
        );
      else
        break;
      ee--, ie--;
    }
    if (V > ee) {
      if (V <= ie) {
        const ge = ie + 1, Te = ge < Z ? $[ge].el : U;
        for (; V <= ie; )
          g(
            null,
            $[V] = W ? Nn($[V]) : wn($[V]),
            L,
            Te,
            O,
            F,
            H,
            Y,
            W
          ), V++;
      }
    } else if (V > ie)
      for (; V <= ee; )
        Ae(R[V], O, F, !0), V++;
    else {
      const ge = V, Te = V, Ce = /* @__PURE__ */ new Map();
      for (V = Te; V <= ie; V++) {
        const nt = $[V] = W ? Nn($[V]) : wn($[V]);
        nt.key != null && Ce.set(nt.key, V);
      }
      let Re, Ue = 0;
      const Qe = ie - Te + 1;
      let ht = !1, Be = 0;
      const Ze = new Array(Qe);
      for (V = 0; V < Qe; V++) Ze[V] = 0;
      for (V = ge; V <= ee; V++) {
        const nt = R[V];
        if (Ue >= Qe) {
          Ae(nt, O, F, !0);
          continue;
        }
        let ot;
        if (nt.key != null)
          ot = Ce.get(nt.key);
        else
          for (Re = Te; Re <= ie; Re++)
            if (Ze[Re - Te] === 0 && mr(nt, $[Re])) {
              ot = Re;
              break;
            }
        ot === void 0 ? Ae(nt, O, F, !0) : (Ze[ot - Te] = V + 1, ot >= Be ? Be = ot : ht = !0, g(
          nt,
          $[ot],
          L,
          null,
          O,
          F,
          H,
          Y,
          W
        ), Ue++);
      }
      const $t = ht ? ch(Ze) : ys;
      for (Re = $t.length - 1, V = Qe - 1; V >= 0; V--) {
        const nt = Te + V, ot = $[nt], Lt = $[nt + 1], bt = nt + 1 < Z ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Lt.el || Dr(Lt)
        ) : U;
        Ze[V] === 0 ? g(
          null,
          ot,
          L,
          bt,
          O,
          F,
          H,
          Y,
          W
        ) : ht && (Re < 0 || V !== $t[Re] ? ft(ot, L, bt, 2) : Re--);
      }
    }
  }, ft = (R, $, L, U, O = null) => {
    const { el: F, type: H, transition: Y, children: W, shapeFlag: V } = R;
    if (V & 6) {
      ft(R.component.subTree, $, L, U);
      return;
    }
    if (V & 128) {
      R.suspense.move($, L, U);
      return;
    }
    if (V & 64) {
      H.move(R, $, L, Ie);
      return;
    }
    if (H === te) {
      s(F, $, L);
      for (let ee = 0; ee < W.length; ee++)
        ft(W[ee], $, L, U);
      s(R.anchor, $, L);
      return;
    }
    if (H === Ml) {
      m(R, $, L);
      return;
    }
    if (U !== 2 && V & 1 && Y)
      if (U === 0)
        Y.persisted && !F[Ia] ? s(F, $, L) : (Y.beforeEnter(F), s(F, $, L), St(() => Y.enter(F), O));
      else {
        const { leave: ee, delayLeave: ie, afterLeave: ge } = Y, Te = () => {
          R.ctx.isUnmounted ? r(F) : s(F, $, L);
        }, Ce = () => {
          const Re = F._isLeaving || !!F[Ia];
          F._isLeaving && F[Ia](
            !0
            /* cancelled */
          ), Y.persisted && !Re ? Te() : ee(F, () => {
            Te(), ge && ge();
          });
        };
        ie ? ie(F, Te, Ce) : Ce();
      }
    else
      s(F, $, L);
  }, Ae = (R, $, L, U = !1, O = !1) => {
    const {
      type: F,
      props: H,
      ref: Y,
      children: W,
      dynamicChildren: V,
      shapeFlag: Z,
      patchFlag: ee,
      dirs: ie,
      cacheIndex: ge,
      memo: Te
    } = R;
    if ((ee === -2 || V && V.hasOnce) && (O = !1), Y != null && (Wn(), Pr(Y, null, L, R, !0), qn()), ge != null && (!R.ctx || R.ctx === $) && ($.renderCache[ge] = void 0), Z & 256 && $.ctx.deactivate(R))
      return;
    const Ce = Z & 1 && ie, Re = !Or(R);
    let Ue;
    if (Re && (Ue = H && H.onVnodeBeforeUnmount) && pn(Ue, $, R), Z & 6)
      ze(R.component, L, U);
    else {
      if (Z & 128) {
        R.suspense.unmount(L, U);
        return;
      }
      Ce && fs(R, null, $, "beforeUnmount"), Z & 64 ? R.type.remove(
        R,
        $,
        L,
        Ie,
        U
      ) : V && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !V.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (F !== te || ee > 0 && ee & 64) ? Xe(
        V,
        $,
        L,
        !1,
        !0
      ) : (F === te && ee & 384 || !O && Z & 16) && Xe(W, $, L), U && $e(R);
    }
    const Qe = Te != null && ge == null;
    (Re && (Ue = H && H.onVnodeUnmounted) || Ce || Qe) && St(() => {
      Ue && pn(Ue, $, R), Ce && fs(R, null, $, "unmounted"), Qe && (R.el = null);
    }, L);
  }, $e = (R) => {
    const { type: $, el: L, anchor: U, transition: O } = R, F = $ === te;
    if (F && !O) {
      Ye(L, U);
      return;
    }
    if ($ === Ml) {
      w(R), O && !O.persisted && O.afterLeave && O.afterLeave();
      return;
    }
    const H = F ? oi(R) : R, Y = () => {
      F ? f(L) && Ye(L, U) : r(L), O && !O.persisted && O.afterLeave && O.afterLeave();
    };
    if (H && H.shapeFlag & 1 && O && !O.persisted) {
      const { leave: W, delayLeave: V } = O, Z = H.el, ee = () => W(Z, Y);
      V ? V(Z, Y, ee) : ee();
    } else
      Y();
  }, Ye = (R, $) => {
    let L;
    for (; R !== $; )
      L = p(R), r(R), R = L;
    r($);
  }, ze = (R, $, L) => {
    const { bum: U, scope: O, job: F, subTree: H, um: Y, m: W, a: V } = R;
    Oo(W), Oo(V), U && Il(U), O.stop(), F ? (F.flags |= 8, Ae(H, R, $, L)) : H && (H.transition = R.vnode.transition, Ae(H, R, $, L)), Y && St(Y, $);
    const Z = () => {
      R.isUnmounted = !0;
    };
    Z.flags = 16, St(Z, $);
  }, Xe = (R, $, L, U = !1, O = !1, F = 0) => {
    for (let H = F; H < R.length; H++)
      Ae(R[H], $, L, U, O);
  }, rt = (R) => {
    if (R.shapeFlag & 6)
      return rt(R.component.subTree);
    if (R.shapeFlag & 128)
      return R.suspense.next();
    const $ = p(R.anchor || R.el), L = $ && $[Np];
    return L ? p(L) : $;
  }, pt = (R, $, L) => {
    const U = R && $._vnode ? void 0 : R && R.component ? R.component.uid : gh();
    Mp(() => {
      R == null ? $._vnode && Ae($._vnode, null, null, !0) : g(
        $._vnode || null,
        R,
        $,
        null,
        null,
        null,
        L
      ), $._vnode = R;
    }, U);
  }, Ie = {
    p: g,
    um: Ae,
    m: ft,
    r: $e,
    mt: he,
    mc: I,
    pc: J,
    pbc: G,
    n: rt,
    o: e
  };
  return {
    render: pt,
    hydrate: void 0,
    createApp: qp(pt)
  };
}
function $a({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ps({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function oh(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function hd(e, t, n = !1) {
  const s = e.children, r = t.children;
  if (Ee(s) && Ee(r))
    for (let l = 0; l < s.length; l++) {
      const a = s[l];
      let i = r[l];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = r[l] = Nn(r[l]), i.el = a.el), !n && i.patchFlag !== -2 && hd(a, i)), i.type === ca && (i.patchFlag === -1 && (i = r[l] = Nn(i)), i.el = a.el), i.type === ln && !i.el && (i.el = a.el);
    }
}
function ch(e) {
  const t = e.slice(), n = [0];
  let s, r, l, a, i;
  const o = e.length;
  for (s = 0; s < o; s++) {
    const u = e[s];
    if (u !== 0) {
      if (r = n[n.length - 1], e[r] < u) {
        t[s] = r, n.push(s);
        continue;
      }
      for (l = 0, a = n.length - 1; l < a; )
        i = l + a >> 1, e[n[i]] < u ? l = i + 1 : a = i;
      u < e[n[l]] && (l > 0 && (t[s] = n[l - 1]), n[l] = s);
    }
  }
  for (l = n.length, a = n[l - 1]; l-- > 0; )
    n[l] = a, a = t[a];
  return n;
}
function md(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : md(t);
}
function Oo(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Dr(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Dr(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Dr(n.activeBranch) : null;
}
const gd = (e) => e.__isSuspense, uh = /* @__PURE__ */ Symbol("_deferredEnter");
function dh(e, t) {
  t && t.pendingBranch ? Ee(e) ? t.effects.push(...e) : t.effects.push(e) : Ip(e);
}
const te = /* @__PURE__ */ Symbol.for("v-fgt"), ca = /* @__PURE__ */ Symbol.for("v-txt"), ln = /* @__PURE__ */ Symbol.for("v-cmt"), Ml = /* @__PURE__ */ Symbol.for("v-stc"), Es = [];
let Ut = null;
function C(e = !1) {
  Es.push(Ut = e ? null : []);
}
function vd() {
  Es.pop(), Ut = Es[Es.length - 1] || null;
}
let Gr = 1;
function No(e, t = !1) {
  Gr += e, e < 0 && Ut && t && (Ut.hasOnce = !0);
}
function bd(e) {
  return e.dynamicChildren = Gr > 0 ? Ut || ys : null, vd(), Gr > 0 && Ut && Ut.push(e), e;
}
function A(e, t, n, s, r, l) {
  return bd(
    c(
      e,
      t,
      n,
      s,
      r,
      l,
      !0
    )
  );
}
function Bt(e, t, n, s, r) {
  return bd(
    ce(
      e,
      t,
      n,
      s,
      r,
      !0
    )
  );
}
function Di(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function mr(e, t) {
  return e.type === t.type && e.key === t.key;
}
const yd = ({ key: e }) => e ?? null, $l = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? it(e) || /* @__PURE__ */ _t(e) || Fe(e) ? { i: Ft, r: e, k: t, f: !!n } : e : null);
function c(e, t = null, n = null, s = 0, r = null, l = e === te ? 0 : 1, a = !1, i = !1) {
  const o = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && yd(t),
    ref: t && $l(t),
    scopeId: ed,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: l,
    patchFlag: s,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: Ft
  };
  return i ? (Bl(o, n), l & 128 && e.normalize(o)) : n && (o.shapeFlag |= it(n) ? 8 : 16), Gr > 0 && // avoid a block node from tracking itself
  !a && // has current parent block
  Ut && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (o.patchFlag > 0 || l & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  o.patchFlag !== 32 && Ut.push(o), o;
}
const ce = fh;
function fh(e, t = null, n = null, s = 0, r = null, l = !1) {
  if ((!e || e === zp) && (e = ln), Di(e)) {
    const i = Zs(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Bl(i, n), Gr > 0 && !l && Ut && (i.shapeFlag & 6 ? Ut[Ut.indexOf(e)] = i : Ut.push(i)), i.patchFlag = -2, i;
  }
  if (Sh(e) && (e = e.__vccOpts), t) {
    t = ph(t);
    let { class: i, style: o } = t;
    i && !it(i) && (t.class = pe(i)), Ge(o) && (/* @__PURE__ */ Li(o) && !Ee(o) && (o = zt({}, o)), t.style = kt(o));
  }
  const a = it(e) ? 1 : gd(e) ? 128 : aa(e) ? 64 : Ge(e) ? 4 : Fe(e) ? 2 : 0;
  return c(
    e,
    t,
    n,
    s,
    r,
    a,
    l,
    !0
  );
}
function ph(e) {
  return e ? /* @__PURE__ */ Li(e) ? zt({}, e) : cd(e) ? zt({}, e[xd] || e) : e : null;
}
function Zs(e, t, n = !1, s = !1) {
  const { props: r, ref: l, patchFlag: a, children: i, transition: o } = e, u = t ? hh(r || {}, t) : r, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && yd(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && l ? Ee(l) ? l.concat($l(t)) : [l, $l(t)] : $l(t)
    ) : l,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: i,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== te ? a === -1 ? 16 : a | 16 : a,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: o,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Zs(e.ssContent),
    ssFallback: e.ssFallback && Zs(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return o && s && Lr(
    d,
    o.clone(d)
  ), d;
}
function Hn(e = " ", t = 0) {
  return ce(ca, null, e, t);
}
function Cr(e, t) {
  const n = ce(Ml, null, e);
  return n.staticCount = t, n;
}
function Q(e = "", t = !1) {
  return t ? (C(), Bt(ln, null, e)) : ce(ln, null, e);
}
function wn(e) {
  return e == null || typeof e == "boolean" ? ce(ln) : Ee(e) ? ce(
    te,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Di(e) ? Nn(e) : ce(ca, null, String(e));
}
function Nn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Zs(e);
}
function Bl(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (Ee(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), Bl(e, r()), r._c && (r._d = !0));
      return;
    } else {
      n = 32;
      const r = t._;
      !r && !cd(t) ? t._ctx = Ft : r === 3 && Ft && (Ft.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (Fe(t)) {
    if (s & 65) {
      Bl(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ft }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [Hn(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function hh(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const r in s)
      if (r === "class")
        t.class !== s.class && (t.class = pe([t.class, s.class]));
      else if (r === "style")
        t.style = kt([t.style, s.style]);
      else if (Jl(r)) {
        const l = t[r], a = s[r];
        a && l !== a && !(Ee(l) && l.includes(a)) ? t[r] = l ? [].concat(l, a) : a : a == null && l == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Zl(r) && (t[r] = a);
      } else r !== "" && (t[r] = s[r]);
  }
  return t;
}
function pn(e, t, n, s = null) {
  Sn(e, t, 7, [
    n,
    s
  ]);
}
const mh = /* @__PURE__ */ rd();
let wd = 0;
function gh() {
  return wd;
}
function vh(e, t, n) {
  const s = e.type, r = (t ? t.appContext : e.appContext) || mh, l = {
    uid: wd++,
    vnode: e,
    type: s,
    parent: t,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Iu(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(r.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: nh(s, r),
    emitsOptions: Yp(s, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: je,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: je,
    data: je,
    props: je,
    attrs: je,
    slots: je,
    refs: je,
    setupState: je,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return l.ctx = { _: l }, l.root = t ? t.root : l, l.emit = Gp.bind(null, l), e.ce && e.ce(l), l;
}
let jn = null;
const bh = () => jn || Ft;
let Hl, Yr;
{
  const e = na(), t = (n, s) => {
    let r;
    return (r = e[n]) || (r = e[n] = []), r.push(s), (l) => {
      r.length > 1 ? r.forEach((a) => a(l)) : r[0](l);
    };
  };
  Hl = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => jn = n
  ), Yr = t(
    "__VUE_SSR_SETTERS__",
    (n) => Xr = n
  );
}
const Fi = (e) => {
  const t = jn;
  return Hl(e), e.scope.on(), () => {
    e.scope.off(), Hl(t);
  };
}, Do = () => {
  jn && jn.scope.off(), Hl(null);
};
function kd(e) {
  return e.vnode.shapeFlag & 4;
}
let Xr = !1;
function yh(e, t = !1, n = !1) {
  t && Yr(t);
  const { props: s, children: r } = e.vnode, l = kd(e);
  eh(e, s, l, t), rh(e, r, n || t);
  const a = l ? wh(e, t) : void 0;
  return t && Yr(!1), a;
}
function wh(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Vp);
  const { setup: s } = n;
  if (s) {
    Wn();
    const r = e.setupContext = s.length > 1 ? _h(e) : null, l = Fi(e), a = Jr(
      s,
      e,
      0,
      [
        e.props,
        r
      ]
    ), i = _u(a);
    if (qn(), l(), (i || e.sp) && !Or(e) && Fp(e), i) {
      if (a.then(Do, Do), t)
        return a.then((o) => {
          Yr(!0);
          try {
            Fo(e, o, t);
          } finally {
            Yr(!1);
          }
        }).catch((o) => {
          la(o, e, 0, void 0, !0), e.ssrRender = (u, d) => d("<!---->");
        });
      e.asyncDep = a;
    } else
      Fo(e, a);
  } else
    _d(e);
}
function Fo(e, t, n) {
  Fe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ge(t) && (e.setupState = Gu(t)), _d(e);
}
function _d(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ts);
}
const xd = /* @__PURE__ */ Symbol(), kh = {
  get(e, t) {
    return gt(e, "get", ""), t === xd ? e : e[t];
  }
};
function _h(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, kh),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ua(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Gu(Tr(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Nr)
        return Nr[n](e);
    },
    has(t, n) {
      return n in t || n in Nr;
    }
  })) : e.proxy;
}
function xh(e, t = !0) {
  return Fe(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Sh(e) {
  return Fe(e) && "__vccOpts" in e;
}
const fe = (e, t) => /* @__PURE__ */ Tp(e, t, Xr), Th = "3.5.47";
/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let di;
const Uo = typeof window < "u" && window.trustedTypes;
if (Uo)
  try {
    di = /* @__PURE__ */ Uo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Sd = di ? (e) => di.createHTML(e) : (e) => e, Ch = "http://www.w3.org/2000/svg", Eh = "http://www.w3.org/1998/Math/MathML", Pn = typeof document < "u" ? document : null, Bo = Pn && /* @__PURE__ */ Pn.createElement("template"), Ah = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const r = t === "svg" ? Pn.createElementNS(Ch, e) : t === "mathml" ? Pn.createElementNS(Eh, e) : n ? Pn.createElement(e, { is: n }) : Pn.createElement(e);
    return e === "select" && s && s.multiple != null && r.setAttribute("multiple", s.multiple), r;
  },
  createText: (e) => Pn.createTextNode(e),
  createComment: (e) => Pn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Pn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, r, l) {
    const a = n ? n.previousSibling : t.lastChild;
    if (r && (r === l || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), n), !(r === l || !(r = r.nextSibling)); )
        ;
    else {
      Bo.innerHTML = Sd(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const i = Bo.content;
      if (s === "svg" || s === "mathml") {
        const o = i.firstChild;
        for (; o.firstChild; )
          i.appendChild(o.firstChild);
        i.removeChild(o);
      }
      t.insertBefore(i, n);
    }
    return [
      // first
      a ? a.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Rh = /* @__PURE__ */ Symbol("_vtc");
function Ih(e, t, n) {
  const s = e[Rh];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const zl = /* @__PURE__ */ Symbol("_vod"), Td = /* @__PURE__ */ Symbol("_vsh"), Mh = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[zl] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : gr(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), gr(e, !0), s.enter(e)) : s.leave(e, () => {
      gr(e, !1);
    }) : gr(e, t));
  },
  beforeUnmount(e, { value: t }) {
    gr(e, t);
  }
};
function gr(e, t) {
  e.style.display = t ? e[zl] : "none", e[Td] = !t;
}
const $h = /* @__PURE__ */ Symbol(""), Lh = /(?:^|;)\s*display\s*:/;
function Ph(e, t, n) {
  const s = e.style, r = it(n);
  let l = !1;
  if (n && !r) {
    if (t)
      if (it(t))
        for (const a of t.split(";")) {
          const i = a.slice(0, a.indexOf(":")).trim();
          n[i] == null && Er(s, i, "");
        }
      else
        for (const a in t)
          n[a] == null && Er(s, a, "");
    for (const a in n) {
      a === "display" && (l = !0);
      const i = n[a];
      i != null ? Nh(
        e,
        a,
        !it(t) && t ? t[a] : void 0,
        i
      ) || Er(s, a, i) : Er(s, a, "");
    }
  } else if (r) {
    if (t !== n) {
      const a = s[$h];
      a && (n += ";" + a), s.cssText = n, l = Lh.test(n);
    }
  } else t && e.removeAttribute("style");
  zl in e && ((!r || t !== n) && (e[zl] = l ? s.display : ""), e[Td] && (s.display = "none"));
}
const _l = /\s*!important$/;
function Er(e, t, n) {
  if (Ee(n))
    n.forEach((s) => Er(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    _l.test(n) ? e.setProperty(t, n.replace(_l, ""), "important") : e.setProperty(t, n);
  else {
    const s = Oh(e, t);
    _l.test(n) ? e.setProperty(
      ls(s),
      n.replace(_l, ""),
      "important"
    ) : e[s] = n;
  }
}
const Ho = ["Webkit", "Moz", "ms"], La = {};
function Oh(e, t) {
  const n = La[t];
  if (n)
    return n;
  let s = At(t);
  if (s !== "filter" && s in e)
    return La[t] = s;
  s = ta(s);
  for (let r = 0; r < Ho.length; r++) {
    const l = Ho[r] + s;
    if (l in e)
      return La[t] = l;
  }
  return t;
}
function Nh(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && it(s) && n === s;
}
const zo = "http://www.w3.org/1999/xlink";
function Ko(e, t, n, s, r, l = ep(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(zo, t.slice(6, t.length)) : e.setAttributeNS(zo, t, n) : n == null || l && !Cu(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    l ? "" : xn(n) ? String(n) : n
  );
}
function Vo(e, t, n, s, r) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Sd(n) : n);
    return;
  }
  const l = e.tagName;
  if (t === "value" && l !== "PROGRESS" && // custom elements may use _value internally
  !l.includes("-")) {
    const i = l === "OPTION" ? e.getAttribute("value") || "" : e.value, o = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (i !== o || !("_value" in e)) && (e.value = o), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let a = !1;
  if (n === "" || n == null) {
    const i = typeof e[t];
    i === "boolean" ? n = Cu(n) : n == null && i === "string" ? (n = "", a = !0) : i === "number" && (n = 0, a = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  a && e.removeAttribute(r || t);
}
function bs(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Dh(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Wo = /* @__PURE__ */ Symbol("_vei");
function Fh(e, t, n, s, r = null) {
  const l = e[Wo] || (e[Wo] = {}), a = l[t];
  if (s && a)
    a.value = s;
  else {
    const [i, o] = Hh(t);
    if (s) {
      const u = l[t] = Vh(
        s,
        r
      );
      bs(e, i, u, o);
    } else a && (Dh(e, i, a, o), l[t] = void 0);
  }
}
const Uh = /(Once|Passive|Capture)$/, Bh = /^on:?(?:Once|Passive|Capture)$/;
function Hh(e) {
  let t, n;
  for (; (n = e.match(Uh)) && !Bh.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : ls(e.slice(2)), t];
}
let Pa = 0;
const zh = /* @__PURE__ */ Promise.resolve(), Kh = () => Pa || (zh.then(() => Pa = 0), Pa = Date.now());
function Vh(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const r = n.value;
    if (Ee(r)) {
      const l = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        l.call(s), s._stopped = !0;
      };
      const a = r.slice(), i = [s];
      for (let o = 0; o < a.length && !s._stopped; o++) {
        const u = a[o];
        u && Sn(
          u,
          t,
          5,
          i
        );
      }
    } else
      Sn(
        r,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = Kh(), n;
}
const qo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Wh = (e, t, n, s, r, l) => {
  const a = r === "svg";
  t === "class" ? Ih(e, s, a) : t === "style" ? Ph(e, n, s) : Jl(t) ? Zl(t) || Fh(e, t, n, s, l) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : qh(e, t, s, a)) ? (Vo(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ko(e, t, s, a, l, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (jh(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !it(s))) ? Vo(e, At(t), s, l, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Ko(e, t, s, a));
};
function qh(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && qo(t) && Fe(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return qo(t) && it(n) ? !1 : t in e;
}
function jh(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = At(t);
  return Array.isArray(n) ? n.some((r) => At(r) === s) : Object.keys(n).some((r) => At(r) === s);
}
const Kl = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ee(t) ? (n) => Il(t, n) : t;
};
function Gh(e) {
  e.target.composing = !0;
}
function jo(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ws = /* @__PURE__ */ Symbol("_assign"), xl = /* @__PURE__ */ Symbol("_initialValue");
function Oa(e, t, n) {
  return t && (e = e.trim()), n && (e = Ci(e)), e;
}
const Dt = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, r) {
    e.parentNode && (e.type === "text" ? e[xl] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[xl] = e.defaultValue.replace(/\r\n?/g, `
`))), e[ws] = Kl(r);
    const l = s || r.props && r.props.type === "number";
    bs(e, t ? "change" : "input", (a) => {
      a.target.composing || e[ws](Oa(e.value, n, l));
    }), (n || l) && bs(e, "change", () => {
      e.value = Oa(e.value, n, l);
    }), t || (bs(e, "compositionstart", Gh), bs(e, "compositionend", jo), bs(e, "change", jo));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const r = t ?? "", l = e[xl];
    delete e[xl], l !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== l ? e[ws](Oa(e.value, n, s)) : e.value = r;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: r, number: l } }, a) {
    if (e[ws] = Kl(a), e.composing) return;
    const i = (l || e.type === "number") && !/^0\d/.test(e.value) ? Ci(e.value) : e.value, o = t ?? "";
    if (i === o)
      return;
    const u = e.getRootNode();
    (u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (s && t === n || r && e.value.trim() === o) || (e.value = o);
  }
}, Yh = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[ws] = Kl(n), bs(e, "change", () => {
      const s = e._modelValue, r = Xh(e), l = e.checked, a = e[ws];
      if (Ee(s)) {
        const i = Eu(s, r), o = i !== -1;
        if (l && !o)
          a(s.concat(r));
        else if (!l && o) {
          const u = [...s];
          u.splice(i, 1), a(u);
        }
      } else if (Qs(s)) {
        const i = new Set(s);
        l ? i.add(r) : i.delete(r), a(i);
      } else
        a(Cd(e, l));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Go,
  beforeUpdate(e, t, n) {
    e[ws] = Kl(n), Go(e, t, n);
  }
};
function Go(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let r;
  if (Ee(t))
    r = Eu(t, s.props.value) > -1;
  else if (Qs(t))
    r = t.has(s.props.value);
  else {
    if (t === n) return;
    r = nr(t, Cd(e, !0));
  }
  e.checked !== r && (e.checked = r);
}
function Xh(e) {
  return "_value" in e ? e._value : e.value;
}
function Cd(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Qh = ["ctrl", "shift", "alt", "meta"], Jh = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => Qh.some((n) => e[`${n}Key`] && !t.includes(n))
}, Nt = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((r, ...l) => {
    for (let a = 0; a < t.length; a++) {
      const i = Jh[t[a]];
      if (i && i(r, t)) return;
    }
    return e(r, ...l);
  }));
}, Zh = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Dn = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), r = n[s];
  if (r) return r;
  const l = t.some((a) => a === "left" || a === "right");
  return n[s] = ((a) => {
    if (!("key" in a))
      return l ? e(a) : void 0;
    const i = ls(a.key);
    if (t.some(
      (o) => o === i || Zh[o] === i
    ))
      return e(a);
  });
}, em = /* @__PURE__ */ zt({ patchProp: Wh }, Ah);
let Yo;
function tm() {
  return Yo || (Yo = ah(em));
}
const Ed = ((...e) => {
  const t = tm().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const r = sm(s);
    if (!r) return;
    const l = t._component;
    !Fe(l) && !l.render && !l.template && (l.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const a = n(r, !1, nm(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
  }, t;
});
function nm(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function sm(e) {
  return it(e) ? document.querySelector(e) : e;
}
const Ad = {
  "app.title": "Persist Reader",
  "app.subtitle": "Read-only Markdown viewer & diff tool for Agent persist/ workspaces",
  "app.menuLabel": "Persist Reader",
  "app.bubbleTitle": "Open Persist Reader (draggable)",
  "app.close": "Close",
  "app.refresh": "Refresh",
  "app.loading": "Loading…",
  "app.noChat": "Open a character or group chat first.",
  "app.noHost": "TauriTavern Host API was not detected. This extension requires TauriTavern.",
  "app.emptyVersions": "No completed Agent persist/ snapshots in this chat yet",
  "app.emptyVersionsHint": "Once at least one Agent reply completes and commits persist/ files, you can browse and diff snapshots here.",
  "app.runningBanner": "An Agent run is currently in progress. Showing the previous completed message snapshot.",
  "app.newVersionBanner": "The latest Agent run completed with a new persist/ snapshot.",
  "app.switchToLatest": "Switch to Latest",
  "app.dismiss": "Dismiss",
  "app.pruneHint": "Note: Older run artifacts may have been pruned by retention settings and will gracefully degrade.",
  "app.refreshFailed": "Refresh failed: {message}",
  "app.loadEarlierFailed": "Failed to load earlier floors: {message}",
  "versions.title": "Floors",
  "versions.floor": "Floor #{n}",
  "versions.swipe": "Swipe #{n}",
  "versions.activeSwipe": "Active",
  "versions.latest": "Latest Stable",
  "versions.changes": "{n} changes",
  "versions.noChanges": "Unchanged",
  "versions.noPersist": "No persistent state",
  "versions.coldSwipeHint": "Some cold swipe metadata is unavailable; switch to that swipe in chat and refresh if needed.",
  "versions.loadEarlier": "Load Earlier Floors",
  "versions.loadingEarlier": "Loading…",
  "versions.allLoaded": "Beginning of chat reached",
  "versions.compareParent": "Diff vs Parent",
  "versions.compareCustom": "Compare",
  "versions.exitCompare": "Exit Diff",
  "versions.moreSwipes": "Show {n} swipes",
  "versions.hideSwipes": "Hide swipes",
  "versions.parentNotLoaded": "Parent version is not in the loaded history window yet.",
  "versions.parentUnavailable": "Parent version could not be found in chat history.",
  "versions.loadParent": "Load Parent",
  "versions.noParent": "Root version (no parent)",
  "meta.stateId": "State",
  "meta.baseId": "Parent",
  "meta.rootState": "Root",
  "meta.runId": "Run",
  "meta.changeCount": "Changes",
  "files.title": "persist/ Files",
  "files.changedOnly": "Changed only",
  "files.diffOnly": "Diff files only",
  "files.empty": "No persist/ files discovered yet. Enter a relative path below to read directly.",
  "files.emptyFiltered": "No files match the current filter.",
  "files.manualPlaceholder": "Path, e.g. persist/state.md",
  "files.manualOpen": "Open",
  "files.manualInvalid": "Path must stay inside persist/ without .. segments",
  "files.badgeAdded": "A",
  "files.badgeModified": "M",
  "files.badgeDeleted": "D",
  "files.badgeUnchanged": "·",
  "files.badgeUnknown": "?",
  "files.sourceReplay": "Chain replay",
  "files.sourceList": "list_files",
  "files.sourceEvents": "Events",
  "files.sourceFallback": "Probed",
  "files.sourceManual": "Manual",
  "files.prunedWarning": "Run events or artifacts for this version may be partially pruned.",
  "files.manifestIncomplete": "History or manifest for this version is incomplete; some files may not be listed.",
  "files.workspaceUnavailable": "Workspace snapshot for this run is unavailable or has been pruned.",
  "files.workspaceSuspectedSlim": "Workspace may be slimmed or partially pruned; some unchanged files might be unavailable.",
  "reader.selectFile": "Select a persist/ file on the left to start reading.",
  "reader.fileNotFound": "File does not exist in this version: {path}",
  "reader.fileDeletedInVersion": "File {path} was deleted in this version.",
  "reader.directoryError": "Path is a directory, not a file: {path}",
  "reader.readError": "Failed to read file: {message}",
  "reader.modeRendered": "Rendered",
  "reader.modeRaw": "Raw",
  "reader.modeDiff": "Diff",
  "reader.copy": "Copy Raw",
  "reader.copied": "Copied",
  "reader.toc": "Outline",
  "reader.tocEmpty": "No headings in this document",
  "reader.jumpBottom": "Bottom",
  "reader.jumpTop": "Top",
  "reader.loadMoreChunks": "Load next section ({n} sections remaining)",
  "reader.loadAllChunks": "Load all remaining sections",
  "reader.chunkProgress": "Loaded {loaded}/{total} sections ({lines} lines)",
  "reader.largeFileNotice": "Large document ({lines} lines, {kb} KB): progressive chunk rendering enabled.",
  "reader.forceFullRender": "Render Full Document",
  "reader.frontmatter": "Frontmatter",
  "reader.linesStats": "{lines} lines · {chars} chars",
  "reader.externalLinkBlocked": "Blocked unsafe link: {href}",
  "reader.linkNotFound": "Linked file not found: {path}",
  "reader.linkUnconfirmed": "Unable to open linked file {path}: workspace snapshot is unavailable.",
  "reader.fileUnavailable": "File {path} is unavailable: workspace artifacts for this version may have been pruned.",
  "reader.copyFailed": "Copy failed. Please select and copy the text manually.",
  "reader.legacyTocUnavailable": "Outline navigation is unavailable in ST Legacy renderer mode.",
  "reader.loadEarlierEmpty": "No persist/ snapshots found in earlier floors.",
  "reader.rendererGfm": "GFM",
  "reader.rendererLegacy": "ST Legacy",
  "diff.title": "Version Diff",
  "diff.baseLabel": "Base (Older)",
  "diff.targetLabel": "Target (Newer)",
  "diff.swap": "Swap",
  "diff.unified": "Unified",
  "diff.split": "Split",
  "diff.backToRead": "Back to Reader",
  "diff.identical": "Files are identical between these two versions.",
  "diff.selectTwoVersions": "Select two different versions to compare.",
  "diff.addedLines": "+{n}",
  "diff.removedLines": "-{n}",
  "diff.expandHidden": "Expand {n} unchanged lines",
  "diff.expandAllHidden": "Expand all unchanged",
  "diff.fileAddedOnly": "This file was added in the target version (absent in base).",
  "diff.fileDeletedOnly": "This file was deleted in the target version (only in base).",
  "diff.bothMissing": "This file does not exist in either version.",
  "diff.tooLargeNotice": "Diff region is very large ({lines} lines / {kb} KB). Automatic line diff paused to keep the UI responsive.",
  "diff.diffForce": "Compute Diff Anyway",
  "diff.fastPathHint": "Skipped {n} identical prefix/suffix lines",
  "diff.selectFile": "Select a file on the left to view version differences.",
  "diff.unknownPresence": "Note: Manifest or workspace info is incomplete for at least one version; file presence is unconfirmed.",
  "diff.contentUnavailable": "File content is unavailable for the selected version(s), possibly due to artifact pruning.",
  "diff.trailingNewlineAdded": "Target version added a trailing newline at end of file.",
  "diff.trailingNewlineRemoved": "Target version removed the trailing newline at end of file.",
  "diff.lineEndingOnly": "File contents match; only line endings (CRLF / LF) differ.",
  "mobile.tabVersions": "Floors",
  "mobile.tabFiles": "Files",
  "mobile.tabContent": "Reader",
  "settings.title": "TauriTavern Persist Reader",
  "settings.openReader": "Open Persist Reader",
  "settings.showBubble": "Show floating bubble",
  "settings.showBubbleHint": "When hidden, you can still open the reader from the bottom-left magic wand menu.",
  "settings.resetBubblePos": "Reset bubble position",
  "settings.renderer": "Markdown renderer",
  "settings.rendererGfm": "Clean GFM Renderer (Recommended, immune to chat regex)",
  "settings.rendererLegacy": "SillyTavern messageFormatting (Matches chat styling & regex)",
  "settings.rendererHint": "Both modes sanitize HTML via DOMPurify.",
  "settings.defaultDiffLayout": "Default Diff layout (wide screens)",
  "settings.defaultFloors": "Default recent floors to load",
  "settings.storageHint": "Preferences are stored in TauriTavern extension-store and never modify SillyTavern settings or chats.",
  "appearance.button": "Theme",
  "appearance.title": "Appearance & Typography",
  "appearance.themes": "Reader Skins",
  "appearance.theme.claude-paper": "Claude Paper",
  "appearance.theme.claude-paper.desc": "Ivory paper · Editorial serif",
  "appearance.theme.claude-ink": "Folio Charcoal",
  "appearance.theme.claude-ink.desc": "Warm dark · Night prose",
  "appearance.theme.parchment": "Archival Linen",
  "appearance.theme.parchment.desc": "Warm linen · Book serif",
  "appearance.theme.notion": "Notion Clean",
  "appearance.theme.notion.desc": "Crisp white · Structured doc",
  "appearance.theme.obsidian": "Obsidian Vault",
  "appearance.theme.obsidian.desc": "Matte dark · Amethyst ink",
  "appearance.fontPairing": "Font Pairing",
  "appearance.font.theme": "Default",
  "appearance.font.editorial": "Serif + Sans",
  "appearance.font.serif": "All Serif",
  "appearance.font.sans": "All Sans",
  "appearance.font.system": "System",
  "appearance.font.host": "Tavern",
  "appearance.fontHint.editorial": "Serif headings · Sans body",
  "appearance.fontHint.serif": "Serif headings & body",
  "appearance.fontHint.sans": "Clean sans everywhere",
  "appearance.fontHint.system": "OS default system font",
  "appearance.fontHint.host": "Follow SillyTavern & theme font",
  "appearance.fontSize": "Font Size",
  "appearance.width": "Line Measure",
  "appearance.width.narrow": "Narrow",
  "appearance.width.comfortable": "Comfort",
  "appearance.width.wide": "Wide",
  "appearance.focusEnter": "Focus mode (hide sidebars)",
  "appearance.focusExit": "Show sidebars",
  "appearance.metaDetails": "Snapshot Metadata",
  "recall.navTab": "Recall",
  "recall.title": "Memory Recall & Debug Console",
  "recall.subtitle": "Window injection, automatic push recall & on-demand search (Beta / v0.3)",
  "recall.tabSettings": "Models & Index",
  "recall.tabTraces": "Recall Traces",
  "recall.tabSandbox": "Search Sandbox",
  "recall.openConsole": "Open Memory Recall Console",
  "recall.panelTitle": "Memory Recall (Beta / v0.3)",
  "recall.panelEnable": "Enable Memory Recall (Window / Push / Pull)",
  "recall.panelToolReady": "Tool Registered",
  "recall.panelToolOff": "Tool Inactive",
  "recall.panelMacroNew": "New Macro Engine",
  "recall.panelMacroLegacy": "Legacy Macro Engine",
  "recall.panelMacroUnknown": "Macro Engine Unknown",
  "recall.panelIndexSummary": "Indexed: {indexed}/{total} entries",
  "recall.panelIndexEmpty": "Index not inspected yet",
  "recall.panelHint": "Manage Embedding/Rerank API keys, index rebuild, trace logs, and live search in the console.",
  "recall.masterEnable": "Enable Memory Recall System",
  "recall.masterDesc": "Provides summaries.md window macros, automatic per-turn push recall, and the search_summaries Agent tool.",
  "recall.statusOn": "Enabled",
  "recall.statusOff": "Disabled",
  "recall.macroEngineBadge": "Macro Engine: {mode}",
  "recall.toolStatusBadge": "Agent Tool: {status}",
  "recall.legacyMacroNotice": "Legacy macro engine detected: {{persist_summaries}} and {{persist_recall}} run in zero-arg mode using the default window range below.",
  "recall.sourceSection": "Summary Source & Credential Security",
  "recall.pathMode": "Summary File Path Mode",
  "recall.pathAuto": "Auto-detect",
  "recall.pathManual": "Manual path",
  "recall.manualPathLabel": "Manual relative path",
  "recall.manualPathPlaceholder": "persist/memory/summaries.md",
  "recall.detectedPathPreview": "Detected path: {path} (source: {source})",
  "recall.detectedPathNone": "No summary file detected in current chat",
  "recall.pathSource.auto-memory": "Auto (memory)",
  "recall.pathSource.auto-root": "Auto (root)",
  "recall.pathSource.auto-manifest": "Auto (manifest)",
  "recall.pathSource.manual": "Manual",
  "recall.pathSource.tool-arg": "Tool arg",
  "recall.credStorageLabel": "API Key Storage",
  "recall.credStorageStore": "Persistent Private Store (extension-store)",
  "recall.credStorageSession": "Session RAM Only (cleared on reload)",
  "recall.credStorageHint": "API keys stay in isolated storage or RAM only; they are never written to localStorage, chats, or traces, and never echoed back.",
  "recall.windowSection": "Window Macro {{persist_summaries}}",
  "recall.windowEnable": "Enable window macro expansion",
  "recall.windowDesc": "Slices a reverse-indexed range of logical lines from summaries.md (supports {{persist_summaries::from::to}} overrides).",
  "recall.windowFrom": "From (tail offset)",
  "recall.windowTo": "To (tail offset)",
  "recall.pushSection": "Push Recall {{persist_recall}}",
  "recall.pushEnable": "Enable automatic per-turn push recall",
  "recall.pushDesc": "Prewarms and freezes distant summary recall before normal, regenerate, and swipe generations (skipped on dryRun or non-Agent chats).",
  "recall.pushQueryMode": "Query Mode",
  "recall.pushQueryMode.combined": "Combined (tail + user)",
  "recall.pushQueryMode.tail": "Recent summary lines only",
  "recall.pushQueryMode.user": "Latest user message only",
  "recall.pushTailLines": "Tail lines",
  "recall.pushUserMaxChars": "User max chars",
  "recall.pushExcludeRecent": "Exclude recent lines",
  "recall.pushTimeoutMs": "Timeout (ms)",
  "recall.pushTopK": "Top K",
  "recall.pushContextLines": "Context lines",
  "recall.pushMaxChars": "Max chars",
  "recall.pullSection": "Pull Tool search_summaries",
  "recall.pullEnable": "Enable Agent search tool",
  "recall.pullProfileHint": "Reminder: also enable extension/tt-persist-reader:search_summaries in your Agent Profile tool list so the model can invoke it.",
  "recall.pullTopK": "Default topK per query",
  "recall.pullExcludeRecent": "Default exclude recent",
  "recall.pullContextLines": "Default context lines",
  "recall.pullMaxTotalHits": "Max total hits",
  "recall.pullMaxTotalChars": "Max total chars",
  "recall.pullAllowCustomPath": "Allow custom persist/ filePath tool argument",
  "recall.embeddingTitle": "Embedding Model",
  "recall.rerankTitle": "Rerank Model",
  "recall.rerankEnable": "Enable Rerank refinement (uses RRF fusion when off)",
  "recall.endpointLabel": "Endpoint URL",
  "recall.endpointHint": "Enter a base URL (e.g. .../v1) or full endpoint path; normalized automatically.",
  "recall.modelLabel": "Model ID",
  "recall.dimensionsLabel": "Dimensions (optional)",
  "recall.dimensionsPlaceholder": "Leave blank for default",
  "recall.batchSizeLabel": "Batch size",
  "recall.thresholdLabel": "Score threshold (optional)",
  "recall.thresholdPlaceholder": "Leave blank for none, e.g. 0.35",
  "recall.concurrencyLabel": "Concurrency",
  "recall.useProxy": "Route via TauriTavern /proxy/ (avoids browser CORS)",
  "recall.apiKeyLabel": "API Key",
  "recall.apiKeyConfigured": "Configured ({preview})",
  "recall.apiKeyConfiguredNoPreview": "Configured",
  "recall.apiKeyUnconfigured": "Not configured",
  "recall.apiKeyPlaceholder": "Enter new API Key (cleared after save, never echoed)",
  "recall.apiKeySave": "Save Key",
  "recall.apiKeySaving": "Saving…",
  "recall.apiKeyClear": "Clear Key",
  "recall.apiKeySavedHint": "API key saved securely.",
  "recall.apiKeyClearedHint": "API key cleared.",
  "recall.testConnection": "Test Connection",
  "recall.testing": "Testing…",
  "recall.testOk": "Connected · {ms} ms",
  "recall.testFailed": "Failed · {ms} ms",
  "recall.testDimensions": "Dimensions: {dim}",
  "recall.testScores": "Sample scores: {scores}",
  "recall.testResolvedUrl": "Resolved URL: {url}",
  "recall.indexTitle": "Current Chat Vector Index",
  "recall.indexRefresh": "Refresh Stats",
  "recall.indexLoading": "Inspecting index…",
  "recall.indexNoStats": 'Index stats not loaded yet. Click "Refresh Stats" to inspect.',
  "recall.indexPath": "Summary file",
  "recall.indexBaseFloor": "Base floor",
  "recall.indexModel": "Active model",
  "recall.indexDimensions": "Vector dimensions",
  "recall.indexLines": "Logical lines",
  "recall.indexUnique": "Unique entries",
  "recall.indexCoverage": "Indexed coverage",
  "recall.indexPending": "Pending",
  "recall.indexOtherBranch": "Other branches",
  "recall.indexOldModel": "Old model leftovers",
  "recall.indexOldModelDetail": "{entries} entries / {buckets} buckets",
  "recall.indexSize": "Estimated size",
  "recall.indexRebuild": "Rebuild Current Chat Vectors",
  "recall.indexCancel": "Cancel",
  "recall.indexClearOld": "Clear Old Model Cache",
  "recall.indexClearChat": "Clear Current Chat Cache",
  "recall.indexClearAll": "Clear All Vectors",
  "recall.indexConfirmClearAll": "Confirm clearing ALL vector caches across all chats and models? This cannot be undone.",
  "recall.indexConfirmYes": "Confirm Clear",
  "recall.indexConfirmNo": "Cancel",
  "recall.rebuildPhase.idle": "Idle",
  "recall.rebuildPhase.scanning": "Scanning summaries…",
  "recall.rebuildPhase.embedding": "Embedding (batch {current}/{total})…",
  "recall.rebuildPhase.saving": "Saving vectors…",
  "recall.rebuildPhase.done": "Rebuild complete ({cached} cached, {added} newly embedded)",
  "recall.rebuildPhase.cancelled": "Rebuild cancelled",
  "recall.rebuildPhase.error": "Rebuild failed",
  "recall.rebuildProgressCount": "{completed}/{total} entries",
  "recall.tracesTitle": "Recall Execution Traces",
  "recall.tracesClear": "Clear Logs",
  "recall.tracesEmpty": "No recall traces yet. Run a chat generation or try the Search Sandbox to inspect traces here.",
  "recall.tracesSelectHint": "Select a trace on the left to inspect timings, reasons, and hit scores.",
  "recall.filterAll": "All",
  "recall.kind.window": "Window",
  "recall.kind.push": "Push",
  "recall.kind.pull": "Tool",
  "recall.kind.sandbox": "Sandbox",
  "recall.status.ok": "OK",
  "recall.status.empty": "Empty",
  "recall.status.partial": "Partial",
  "recall.status.timeout": "Timeout",
  "recall.status.cancelled": "Cancelled",
  "recall.status.skipped": "Skipped",
  "recall.status.error": "Error",
  "recall.traceHitsCount": "{n} hits",
  "recall.traceMeta": "Execution Metadata",
  "recall.traceGenType": "Generation",
  "recall.traceFloor": "Floor",
  "recall.traceRunId": "Run ID",
  "recall.traceSourceRunId": "Source Run",
  "recall.traceFilePath": "File path",
  "recall.traceMacroExpanded": "Macro expanded",
  "recall.traceWindowRange": "Window range",
  "recall.traceWindowValue": "Tail {from}–{to} ({returned}/{total} lines)",
  "recall.traceYes": "Yes",
  "recall.traceNo": "No",
  "recall.traceTimings": "Timing Breakdown",
  "recall.timingRead": "Read",
  "recall.timingEmbedding": "Embed",
  "recall.timingBm25": "BM25",
  "recall.timingRerank": "Rerank",
  "recall.timingTotal": "Total",
  "recall.traceCacheStats": "Cache hits: {hits} · Newly embedded: {embedded}",
  "recall.traceQueries": "Queries",
  "recall.traceReasons": "Notes & Fallback Reasons",
  "recall.traceHits": "Matched Hits ({n})",
  "recall.tracePreview": "Rendered Output Preview",
  "recall.tracePreviewExpand": "Show rendered preview",
  "recall.tracePreviewCollapse": "Hide rendered preview",
  "recall.hitExpand": "Expand summary",
  "recall.hitCollapse": "Collapse summary",
  "recall.hitHiddenHint": "Summary collapsed by default (click to reveal)",
  "recall.hitContextBefore": "Before",
  "recall.hitContextAfter": "After",
  "recall.hitFallback": "Fallback",
  "recall.sandboxTitle": "Live Search Sandbox",
  "recall.sandboxDesc": "Run batch queries against the current chat summaries.md and tune rerank thresholds live without mutating saved settings.",
  "recall.sandboxQueriesLabel": "Queries (1 per line, up to 6 queries)",
  "recall.sandboxQueriesPlaceholder": `e.g.
Important promise between characters
Clues about the ruin key`,
  "recall.sandboxQueryCount": "{n}/6 queries",
  "recall.sandboxTopK": "Top K",
  "recall.sandboxExcludeRecent": "Exclude recent",
  "recall.sandboxContextLines": "Context lines",
  "recall.sandboxFilePath": "File path override (optional)",
  "recall.sandboxFilePathPlaceholder": "Leave empty for auto/default",
  "recall.sandboxRerankToggle": "Enable Rerank for this run (override)",
  "recall.sandboxRerankThreshold": "Temp rerank threshold",
  "recall.sandboxRun": "Run Search",
  "recall.sandboxRunning": "Searching…",
  "recall.sandboxCancel": "Cancel",
  "recall.sandboxEmptyQuery": "Enter at least one non-empty query.",
  "recall.sandboxNoHits": "No matching summary entries found.",
  "recall.sandboxRenderedTitle": "Formatted Output (Model Input)",
  "recall.sandboxCopyOutput": "Copy Output"
}, rm = {
  "app.title": "持久化文件阅读器",
  "app.subtitle": "Agent persist/ 只读 Markdown 浏览与版本对比",
  "app.menuLabel": "持久化文件阅读器",
  "app.bubbleTitle": "打开持久化文件阅读器（可拖拽）",
  "app.close": "关闭",
  "app.refresh": "刷新",
  "app.loading": "正在加载…",
  "app.noChat": "请先打开一个角色聊天或群聊。",
  "app.noHost": "未检测到 TauriTavern 宿主 API，本插件仅支持在 TauriTavern 中运行。",
  "app.emptyVersions": "当前会话暂无已完成的 Agent 持久化文件",
  "app.emptyVersionsHint": "在 Agent 模式下完成至少一轮带 persist/ 的回复后，可在此浏览其快照与历史差异。",
  "app.runningBanner": "当前最新消息正在运行中，已自动展示上一轮已完成消息的稳定状态。",
  "app.newVersionBanner": "最新一轮 Agent 运行已完成，产生新的 persist/ 快照。",
  "app.switchToLatest": "切换到最新版本",
  "app.dismiss": "忽略",
  "app.pruneHint": "提示：更早的运行记录可能已被保留策略清理，缺失时会自动局部降级。",
  "app.refreshFailed": "刷新失败：{message}",
  "app.loadEarlierFailed": "加载更早楼层失败：{message}",
  "versions.title": "楼层版本",
  "versions.floor": "第 {n} 楼",
  "versions.swipe": "候选 #{n}",
  "versions.activeSwipe": "当前",
  "versions.latest": "最新稳定",
  "versions.changes": "{n} 处变动",
  "versions.noChanges": "无变动",
  "versions.noPersist": "该版本无持久状态",
  "versions.coldSwipeHint": "部分冷 swipe 元数据未加载，可先在聊天中切至该候选再刷新。",
  "versions.loadEarlier": "加载更早楼层",
  "versions.loadingEarlier": "加载中…",
  "versions.allLoaded": "已到会话开头",
  "versions.compareParent": "与上一版对比",
  "versions.compareCustom": "版本对比",
  "versions.exitCompare": "退出对比",
  "versions.moreSwipes": "展开 {n} 个候选",
  "versions.hideSwipes": "收起候选",
  "versions.parentNotLoaded": "父版本尚未加载到当前窗口，可先加载更早楼层。",
  "versions.parentUnavailable": "无法在会话历史中定位父版本，可能已被清理。",
  "versions.loadParent": "加载父版本",
  "versions.noParent": "初始版本（无父版本）",
  "meta.stateId": "状态",
  "meta.baseId": "父状态",
  "meta.rootState": "初始根版本",
  "meta.runId": "Run",
  "meta.changeCount": "本版改动",
  "files.title": "persist/ 文件",
  "files.changedOnly": "仅看本版变动",
  "files.diffOnly": "仅看差异文件",
  "files.empty": "未发现 persist/ 文件，可尝试在下方手动输入路径。",
  "files.emptyFiltered": "当前筛选条件下没有匹配文件。",
  "files.manualPlaceholder": "手动路径，如 persist/state.md",
  "files.manualOpen": "读取",
  "files.manualInvalid": "路径必须位于 persist/ 内且不能包含 ..",
  "files.badgeAdded": "新增",
  "files.badgeModified": "修改",
  "files.badgeDeleted": "删除",
  "files.badgeUnchanged": "未变",
  "files.badgeUnknown": "未知",
  "files.sourceReplay": "链重放",
  "files.sourceList": "list_files",
  "files.sourceEvents": "事件并集",
  "files.sourceFallback": "约定探测",
  "files.sourceManual": "手动路径",
  "files.prunedWarning": "该版本对应的运行事件或工作区文件可能已被清理，列表可能不完整。",
  "files.manifestIncomplete": "该版本的历史事件链或文件列表不完整，部分文件可能未显示。",
  "files.workspaceUnavailable": "当前运行的工作区快照已不可用或已被清理，无法读取文件内容。",
  "files.workspaceSuspectedSlim": "当前工作区可能处于精简或部分清理状态，部分未变更文件可能无法直接读取。",
  "reader.selectFile": "请从左侧选择一个 persist/ 文件开始阅读。",
  "reader.fileNotFound": "该版本中不存在文件：{path}",
  "reader.fileDeletedInVersion": "文件 {path} 在此版本中已被删除。",
  "reader.directoryError": "目标是目录而非文件：{path}",
  "reader.readError": "读取文件失败：{message}",
  "reader.modeRendered": "渲染",
  "reader.modeRaw": "原文",
  "reader.modeDiff": "对比",
  "reader.copy": "复制原文",
  "reader.copied": "已复制",
  "reader.toc": "大纲",
  "reader.tocEmpty": "当前文档无标题结构",
  "reader.jumpBottom": "直达底部",
  "reader.jumpTop": "回到顶部",
  "reader.loadMoreChunks": "继续加载后续内容（剩余 {n} 段）",
  "reader.loadAllChunks": "展开全部剩余段落",
  "reader.chunkProgress": "已加载 {loaded}/{total} 段（共 {lines} 行）",
  "reader.largeFileNotice": "大文件保护：共 {lines} 行（{kb} KB），已启用分段渐进渲染以防卡顿。",
  "reader.forceFullRender": "强制全文渲染",
  "reader.frontmatter": "Frontmatter 元数据",
  "reader.linesStats": "{lines} 行 · {chars} 字",
  "reader.externalLinkBlocked": "已阻止不安全链接：{href}",
  "reader.linkNotFound": "未找到内链目标文件：{path}",
  "reader.linkUnconfirmed": "无法打开内链文件 {path}：该版本的工作区快照不可用。",
  "reader.fileUnavailable": "无法读取文件 {path}：该版本的工作区快照已不可用或已被清理。",
  "reader.copyFailed": "复制失败，请手动选中文本后复制。",
  "reader.legacyTocUnavailable": "ST 兼容渲染模式下暂不支持大纲跳转。",
  "reader.loadEarlierEmpty": "更早的楼层中也未发现带 persist/ 的记录。",
  "reader.rendererGfm": "GFM",
  "reader.rendererLegacy": "ST 兼容",
  "diff.title": "版本差异对比",
  "diff.baseLabel": "基准版（旧）",
  "diff.targetLabel": "目标版（新）",
  "diff.swap": "互换",
  "diff.unified": "统一视图",
  "diff.split": "左右分栏",
  "diff.backToRead": "返回阅读",
  "diff.identical": "两个版本中该文件内容完全一致。",
  "diff.selectTwoVersions": "请选择两个不同的版本进行对比。",
  "diff.addedLines": "+{n}",
  "diff.removedLines": "-{n}",
  "diff.expandHidden": "展开中间隐藏的 {n} 行未改动内容",
  "diff.expandAllHidden": "展开全部未改动行",
  "diff.fileAddedOnly": "此文件为目标版本新增（基准版本中不存在）。",
  "diff.fileDeletedOnly": "此文件在目标版本中已删除（仅基准版本存在）。",
  "diff.bothMissing": "基准版本与目标版本中均不存在该文件。",
  "diff.tooLargeNotice": "文件差异区间过大（{lines} 行 / {kb} KB），为避免页面卡死已暂停自动逐行 Diff。",
  "diff.diffForce": "仍然计算完整 Diff",
  "diff.fastPathHint": "已跳过 {n} 行相同前后缀",
  "diff.selectFile": "请从左侧选择一个文件查看版本差异。",
  "diff.unknownPresence": "注意：至少一个版本的清单或工作区信息不完整，文件存在状态未能完全确认。",
  "diff.contentUnavailable": "所选版本的工作区文件内容不可用（可能已被保留策略清理），无法生成对比。",
  "diff.trailingNewlineAdded": "目标版本在文件末尾新增了换行符。",
  "diff.trailingNewlineRemoved": "目标版本移除了文件末尾的换行符。",
  "diff.lineEndingOnly": "两版本正文一致，仅换行符格式（CRLF / LF）存在差异。",
  "mobile.tabVersions": "楼层",
  "mobile.tabFiles": "文件",
  "mobile.tabContent": "正文",
  "settings.title": "持久化文件阅读器",
  "settings.openReader": "打开阅读器",
  "settings.showBubble": "显示悬浮球",
  "settings.showBubbleHint": "关闭后仍可通过聊天输入框左下角魔法棒菜单打开。",
  "settings.resetBubblePos": "重置悬浮球位置",
  "settings.renderer": "Markdown 渲染引擎",
  "settings.rendererGfm": "独立 GFM 渲染器（推荐，不受聊天正则影响）",
  "settings.rendererLegacy": "SillyTavern messageFormatting（兼容聊天样式与正则）",
  "settings.rendererHint": "两种模式均经过 DOMPurify 安全清洗。",
  "settings.defaultDiffLayout": "默认 Diff 视图（宽屏）",
  "settings.defaultFloors": "默认加载最近楼层数",
  "settings.storageHint": "插件偏好保存在 TauriTavern 独立 extension-store 中，不会修改 SillyTavern 设置或聊天记录。",
  "appearance.button": "外观",
  "appearance.title": "阅读外观与排版",
  "appearance.themes": "阅读皮肤",
  "appearance.theme.claude-paper": "Claude 暖纸",
  "appearance.theme.claude-paper.desc": "象牙纸感 · 衬线标题",
  "appearance.theme.claude-ink": "墨韵暗纸",
  "appearance.theme.claude-ink.desc": "暖炭深底 · 夜间长读",
  "appearance.theme.parchment": "书卷羊皮",
  "appearance.theme.parchment.desc": "古籍麻纸 · 全书衬线",
  "appearance.theme.notion": "Notion 极简",
  "appearance.theme.notion.desc": "纯粹白底 · 清晰文档",
  "appearance.theme.obsidian": "Obsidian 黑曜",
  "appearance.theme.obsidian.desc": "深邃知识库 · 紫晶点缀",
  "appearance.fontPairing": "字体风格",
  "appearance.font.theme": "跟随皮肤",
  "appearance.font.editorial": "宋标黑文",
  "appearance.font.serif": "全宋体",
  "appearance.font.sans": "全黑体",
  "appearance.font.system": "跟随系统",
  "appearance.font.host": "跟随酒馆",
  "appearance.fontHint.editorial": "宋体标题 · 黑体正文",
  "appearance.fontHint.serif": "全衬线宋体（书卷）",
  "appearance.fontHint.sans": "全无衬线黑体",
  "appearance.fontHint.system": "操作系统默认字体",
  "appearance.fontHint.host": "跟随酒馆与美化插件字体",
  "appearance.fontSize": "正文字号",
  "appearance.width": "正文栏宽",
  "appearance.width.narrow": "紧凑",
  "appearance.width.comfortable": "舒适",
  "appearance.width.wide": "宽阔",
  "appearance.focusEnter": "沉浸阅读（收起侧栏）",
  "appearance.focusExit": "显示侧栏",
  "appearance.metaDetails": "快照元信息",
  "recall.navTab": "记忆召回",
  "recall.title": "记忆召回与调试台",
  "recall.subtitle": "滑窗注入、既视感推送与按需检索（Beta / v0.3）",
  "recall.tabSettings": "模型与索引",
  "recall.tabTraces": "召回日志",
  "recall.tabSandbox": "在线试搜",
  "recall.openConsole": "打开记忆召回与调试台",
  "recall.panelTitle": "记忆召回（Beta / v0.3）",
  "recall.panelEnable": "启用记忆召回（滑窗 / 既视感 / 检索工具）",
  "recall.panelToolReady": "工具已注册",
  "recall.panelToolOff": "工具未启用",
  "recall.panelMacroNew": "新版宏引擎",
  "recall.panelMacroLegacy": "旧版宏引擎",
  "recall.panelMacroUnknown": "宏引擎未知",
  "recall.panelIndexSummary": "索引覆盖：{indexed}/{total} 条",
  "recall.panelIndexEmpty": "当前聊天尚未统计索引",
  "recall.panelHint": "Embedding / Rerank 密钥、参数调优、向量重建与在线试搜请在调试台中管理。",
  "recall.masterEnable": "启用记忆召回系统",
  "recall.masterDesc": "为 Agent 聊天提供 summaries.md 滑窗宏、每轮自动“既视感”召回及 search_summaries 检索工具。",
  "recall.statusOn": "已启用",
  "recall.statusOff": "已关闭",
  "recall.macroEngineBadge": "宏引擎：{mode}",
  "recall.toolStatusBadge": "Agent 工具：{status}",
  "recall.legacyMacroNotice": "当前为旧版宏引擎：{{persist_summaries}} 与 {{persist_recall}} 将以无参模式工作，滑窗范围由下方默认区间控制。",
  "recall.sourceSection": "摘要源与密钥安全",
  "recall.pathMode": "摘要文件路径模式",
  "recall.pathAuto": "自动探测",
  "recall.pathManual": "手动指定",
  "recall.manualPathLabel": "手动相对路径",
  "recall.manualPathPlaceholder": "persist/memory/summaries.md",
  "recall.detectedPathPreview": "当前探测路径：{path}（来源：{source}）",
  "recall.detectedPathNone": "当前聊天暂未探测到摘要文件",
  "recall.pathSource.auto-memory": "自动(memory)",
  "recall.pathSource.auto-root": "自动(根目录)",
  "recall.pathSource.auto-manifest": "自动(清单)",
  "recall.pathSource.manual": "手动配置",
  "recall.pathSource.tool-arg": "工具参数",
  "recall.credStorageLabel": "API Key 存储方式",
  "recall.credStorageStore": "私有持久化存储（extension-store）",
  "recall.credStorageSession": "仅当前会话内存（刷新即焚）",
  "recall.credStorageHint": "API Key 仅保存在隔离存储或内存中，绝不写入 localStorage、聊天记录或召回日志，也不会回显明文。",
  "recall.windowSection": "滑窗宏 {{persist_summaries}}",
  "recall.windowEnable": "启用滑窗宏展开",
  "recall.windowDesc": "从 summaries.md 末尾倒数截取指定范围的逻辑行注入提示词（支持 {{persist_summaries::from::to}} 参数覆盖）。",
  "recall.windowFrom": "起始倒数行 (from)",
  "recall.windowTo": "结束倒数行 (to)",
  "recall.pushSection": "既视感推送 {{persist_recall}}",
  "recall.pushEnable": "启用每轮自动推送召回",
  "recall.pushDesc": "在普通、重生与 Swipe 生成前自动预热检索远期摘要并冻结到本轮快照（dryRun 或非 Agent 聊天自动跳过）。",
  "recall.pushQueryMode": "查询构造方式",
  "recall.pushQueryMode.combined": "综合（最近摘要 + 用户消息）",
  "recall.pushQueryMode.tail": "仅最近摘要行",
  "recall.pushQueryMode.user": "仅最新用户消息",
  "recall.pushTailLines": "尾部摘要行数",
  "recall.pushUserMaxChars": "用户消息截断字数",
  "recall.pushExcludeRecent": "排除末尾行数",
  "recall.pushTimeoutMs": "预热超时 (ms)",
  "recall.pushTopK": "召回条数 (topK)",
  "recall.pushContextLines": "上下文邻行",
  "recall.pushMaxChars": "注入最大字数",
  "recall.pullSection": "按需检索工具 search_summaries",
  "recall.pullEnable": "启用 Agent 检索工具",
  "recall.pullProfileHint": "提示：需同时在 TauriTavern 的 Agent Profile 工具列表中启用 extension/tt-persist-reader:search_summaries，模型方可主动调用。",
  "recall.pullTopK": "默认每查条数 (topK)",
  "recall.pullExcludeRecent": "默认排除末尾行数",
  "recall.pullContextLines": "默认上下文邻行",
  "recall.pullMaxTotalHits": "合并总命中上限",
  "recall.pullMaxTotalChars": "返回最大字数",
  "recall.pullAllowCustomPath": "允许工具参数指定自定义 persist/ 文件路径",
  "recall.embeddingTitle": "Embedding 向量模型",
  "recall.rerankTitle": "Rerank 重排模型",
  "recall.rerankEnable": "启用 Rerank 精排（关闭则使用 RRF 融合排序）",
  "recall.endpointLabel": "接口地址 (Endpoint URL)",
  "recall.endpointHint": "支持填写基础路径（如 .../v1）或完整接口路径，请求时将自动规范化。",
  "recall.modelLabel": "模型 ID",
  "recall.dimensionsLabel": "向量维度（可选）",
  "recall.dimensionsPlaceholder": "留空使用模型默认",
  "recall.batchSizeLabel": "批处理大小 (batchSize)",
  "recall.thresholdLabel": "重排阈值（可选）",
  "recall.thresholdPlaceholder": "留空不过滤，如 0.35",
  "recall.concurrencyLabel": "并发请求数",
  "recall.useProxy": "通过 TauriTavern /proxy/ 转发（避免浏览器跨域 CORS）",
  "recall.apiKeyLabel": "API Key",
  "recall.apiKeyConfigured": "已配置 ({preview})",
  "recall.apiKeyConfiguredNoPreview": "已配置",
  "recall.apiKeyUnconfigured": "未配置",
  "recall.apiKeyPlaceholder": "输入新的 API Key（保存后立即清空，绝不回显）",
  "recall.apiKeySave": "保存密钥",
  "recall.apiKeySaving": "保存中…",
  "recall.apiKeyClear": "清除密钥",
  "recall.apiKeySavedHint": "密钥已安全保存。",
  "recall.apiKeyClearedHint": "密钥已清除。",
  "recall.testConnection": "测试连接",
  "recall.testing": "测试中…",
  "recall.testOk": "连接成功 · {ms} ms",
  "recall.testFailed": "连接失败 · {ms} ms",
  "recall.testDimensions": "向量维度：{dim}",
  "recall.testScores": "示例重排分：{scores}",
  "recall.testResolvedUrl": "解析地址：{url}",
  "recall.indexTitle": "当前聊天向量索引",
  "recall.indexRefresh": "刷新统计",
  "recall.indexLoading": "正在读取索引状态…",
  "recall.indexNoStats": "尚未加载当前聊天索引统计，点击“刷新统计”立即检测。",
  "recall.indexPath": "摘要文件",
  "recall.indexBaseFloor": "基准楼层",
  "recall.indexModel": "当前模型指纹",
  "recall.indexDimensions": "实际向量维度",
  "recall.indexLines": "逻辑行数",
  "recall.indexUnique": "去重条目",
  "recall.indexCoverage": "已索引覆盖",
  "recall.indexPending": "待向量化",
  "recall.indexOtherBranch": "其他分支缓存",
  "recall.indexOldModel": "旧模型残留",
  "recall.indexOldModelDetail": "{entries} 条 / {buckets} 个桶",
  "recall.indexSize": "估算占用",
  "recall.indexRebuild": "一键重建当前聊天向量",
  "recall.indexCancel": "取消",
  "recall.indexClearOld": "清理旧模型缓存",
  "recall.indexClearChat": "清理当前聊天缓存",
  "recall.indexClearAll": "清空全部向量",
  "recall.indexConfirmClearAll": "确认清空全部聊天与模型的向量缓存？此操作不可撤销。",
  "recall.indexConfirmYes": "确认清空",
  "recall.indexConfirmNo": "取消",
  "recall.rebuildPhase.idle": "就绪",
  "recall.rebuildPhase.scanning": "正在扫描摘要文件…",
  "recall.rebuildPhase.embedding": "正在向量化（第 {current}/{total} 批）…",
  "recall.rebuildPhase.saving": "正在写入向量存储…",
  "recall.rebuildPhase.done": "重建完成（命中缓存 {cached}，新嵌入 {added}）",
  "recall.rebuildPhase.cancelled": "已取消重建",
  "recall.rebuildPhase.error": "重建失败",
  "recall.rebuildProgressCount": "{completed}/{total} 条",
  "recall.tracesTitle": "召回执行日志",
  "recall.tracesClear": "清空日志",
  "recall.tracesEmpty": "暂无召回记录。完成一次对话生成或运行“在线试搜”后即可在此查看明细。",
  "recall.tracesSelectHint": "从左侧选择一条日志查看详情、耗时分布与命中打分。",
  "recall.filterAll": "全部",
  "recall.kind.window": "滑窗",
  "recall.kind.push": "既视感",
  "recall.kind.pull": "工具",
  "recall.kind.sandbox": "试搜",
  "recall.status.ok": "正常",
  "recall.status.empty": "无命中",
  "recall.status.partial": "降级",
  "recall.status.timeout": "超时",
  "recall.status.cancelled": "已取消",
  "recall.status.skipped": "已跳过",
  "recall.status.error": "错误",
  "recall.traceHitsCount": "{n} 条命中",
  "recall.traceMeta": "执行元数据",
  "recall.traceGenType": "生成类型",
  "recall.traceFloor": "楼层",
  "recall.traceRunId": "Run ID",
  "recall.traceSourceRunId": "源 Run ID",
  "recall.traceFilePath": "文件路径",
  "recall.traceMacroExpanded": "宏已展开",
  "recall.traceWindowRange": "滑窗区间",
  "recall.traceWindowValue": "倒数第 {from}–{to} 行（返回 {returned}/{total} 行）",
  "recall.traceYes": "是",
  "recall.traceNo": "否",
  "recall.traceTimings": "阶段耗时分布",
  "recall.timingRead": "读取",
  "recall.timingEmbedding": "向量",
  "recall.timingBm25": "BM25",
  "recall.timingRerank": "重排",
  "recall.timingTotal": "总耗时",
  "recall.traceCacheStats": "向量缓存命中：{hits} · 新嵌入：{embedded}",
  "recall.traceQueries": "查询语句",
  "recall.traceReasons": "状态说明与降级原因",
  "recall.traceHits": "命中结果 ({n})",
  "recall.tracePreview": "注入文本预览",
  "recall.tracePreviewExpand": "展开预览文本",
  "recall.tracePreviewCollapse": "收起预览文本",
  "recall.hitExpand": "展开摘要",
  "recall.hitCollapse": "收起摘要",
  "recall.hitHiddenHint": "摘要正文默认折叠（点击展开）",
  "recall.hitContextBefore": "前文",
  "recall.hitContextAfter": "后文",
  "recall.hitFallback": "重排降级",
  "recall.sandboxTitle": "在线试搜沙盒",
  "recall.sandboxDesc": "在当前聊天的 summaries.md 上实时试搜并调节重排阈值，所有临时参数均不会覆盖已保存设置。",
  "recall.sandboxQueriesLabel": "查询列表（每行 1 条，最多 6 条批量试搜）",
  "recall.sandboxQueriesPlaceholder": `例如：
角色之间的重要约定
关于遗迹钥匙的线索`,
  "recall.sandboxQueryCount": "{n}/6 条查询",
  "recall.sandboxTopK": "每查 topK",
  "recall.sandboxExcludeRecent": "排除末尾行数",
  "recall.sandboxContextLines": "上下文邻行",
  "recall.sandboxFilePath": "指定文件路径（可选）",
  "recall.sandboxFilePathPlaceholder": "留空按默认路径探测",
  "recall.sandboxRerankToggle": "本次启用 Rerank（临时覆盖）",
  "recall.sandboxRerankThreshold": "临时重排阈值",
  "recall.sandboxRun": "开始试搜",
  "recall.sandboxRunning": "检索中…",
  "recall.sandboxCancel": "取消检索",
  "recall.sandboxEmptyQuery": "请至少输入一条非空查询。",
  "recall.sandboxNoHits": "未命中符合条件的摘要条目。",
  "recall.sandboxRenderedTitle": "模型最终收到的格式化输出",
  "recall.sandboxCopyOutput": "复制输出"
}, lm = {
  "zh-Hans": rm,
  en: Ad
}, Ui = Symbol("tt-persist-reader-i18n");
function am(e) {
  return (typeof navigator < "u" ? navigator.language : "en").toLowerCase().startsWith("zh") ? "zh-Hans" : "en";
}
function Bi(e) {
  const t = am(), n = lm[t];
  function s(r, l) {
    let a = n[r] ?? Ad[r] ?? r;
    if (l)
      for (const [i, o] of Object.entries(l))
        a = a.replaceAll(`{${i}}`, String(o));
    return a;
  }
  return { locale: t, t: s };
}
function vt() {
  const e = Zr(Ui);
  return e || Bi();
}
const im = ["title", "aria-label"], om = {
  key: 0,
  class: "ttpr-bubble-dot is-running",
  "aria-hidden": "true"
}, cm = {
  key: 1,
  class: "ttpr-bubble-dot is-new",
  "aria-hidden": "true"
}, Sl = 46, Ds = 14, um = 6, dm = /* @__PURE__ */ ct({
  __name: "FloatingBubble",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ ne(t.host.getViewport()), r = /* @__PURE__ */ ne(!1), l = /* @__PURE__ */ ne(null);
    let a = null, i = { x: 0, y: 0, originX: 0, originY: 0 }, o = !1, u = !1, d = null, f = !1, p = null;
    function x(M, I) {
      const D = Math.max(Ds, s.value.width - Sl - Ds), G = Math.max(Ds, s.value.height - Sl - Ds);
      return {
        x: Math.min(Math.max(Ds, Math.round(M)), D),
        y: Math.min(Math.max(Ds, Math.round(I)), G)
      };
    }
    const b = fe(() => {
      if (l.value)
        return x(l.value.x, l.value.y);
      const M = t.settings.state.bubbleX, I = t.settings.state.bubbleY;
      return M !== null && I !== null ? x(M, I) : x(s.value.width - Sl - 18, s.value.height - Sl - 110);
    }), g = fe(() => ({
      left: `${b.value.x}px`,
      top: `${b.value.y}px`
    }));
    function E() {
      u = !1, d !== null && (clearTimeout(d), d = null);
    }
    function _() {
      E(), u = !0, d = setTimeout(() => {
        u = !1, d = null;
      }, 350);
    }
    function k(M) {
      if (a !== null || M.button !== 0 && M.pointerType === "mouse") return;
      a = M.pointerId;
      const I = M.currentTarget;
      try {
        I?.setPointerCapture?.(M.pointerId);
      } catch {
      }
      const D = b.value;
      i = { x: M.clientX, y: M.clientY, originX: D.x, originY: D.y }, o = !1, r.value = !0;
    }
    function m(M) {
      if (!r.value || M.pointerId !== a) return;
      const I = M.clientX - i.x, D = M.clientY - i.y;
      !o && Math.hypot(I, D) >= um && (o = !0), o && (l.value = x(i.originX + I, i.originY + D));
    }
    function w(M) {
      if (!r.value || M.pointerId !== a) return;
      const I = M.currentTarget;
      try {
        I?.releasePointerCapture?.(M.pointerId);
      } catch {
      }
      const D = o, G = l.value;
      if (a = null, r.value = !1, l.value = null, o = !1, D && G) {
        _();
        const z = x(G.x, G.y);
        t.settings.update({ bubbleX: z.x, bubbleY: z.y });
      }
    }
    function T(M) {
      a !== null && M.pointerId !== a || a === null && !r.value || (o && _(), a = null, r.value = !1, l.value = null, o = !1);
    }
    function S() {
      if (u) {
        E();
        return;
      }
      t.controller.toggle();
    }
    return el(async () => {
      const M = await t.host.subscribeViewport((I) => {
        f || (s.value = I);
      });
      if (f) {
        M();
        return;
      }
      p = M;
    }), ia(() => {
      f = !0, p?.(), p = null, E();
    }), (M, I) => e.settings.state.showFloatingBubble ? (C(), A("button", {
      key: 0,
      type: "button",
      class: pe(["ttpr-bubble", {
        "is-dragging": r.value,
        "is-open": e.controller.isOpen.value,
        "is-running": e.controller.isAgentRunning.value
      }]),
      style: kt(g.value),
      title: y(n)("app.bubbleTitle"),
      "aria-label": y(n)("app.bubbleTitle"),
      onPointerdown: k,
      onPointermove: m,
      onPointerup: w,
      onPointercancel: T,
      onLostpointercapture: T,
      onClick: S
    }, [
      I[0] || (I[0] = Cr('<span class="ttpr-bubble-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path><path d="M8 7h8"></path><path d="M8 11h6"></path></svg></span>', 1)),
      e.controller.isAgentRunning.value ? (C(), A("span", om)) : e.controller.hasNewVersionNotice.value ? (C(), A("span", cm)) : Q("", !0)
    ], 46, im)) : Q("", !0);
  }
});
function es(e) {
  return [e.runId, e.stateId].map(encodeURIComponent).join(":");
}
function Rd(e, t, n, s) {
  return [e, t, es({ runId: n, stateId: s })].join(":");
}
function Xo(e) {
  return !(!e || typeof e != "object" || typeof e.runId != "string" || !e.runId.trim() || typeof e.persistStateId != "string" || !e.persistStateId.trim() || typeof e.persistStateStatus == "string" && e.persistStateStatus.length > 0 && e.persistStateStatus !== "committed");
}
function Qo(e, t = 72) {
  if (typeof e != "string") return "";
  const n = e.replace(/\s+/g, " ").trim();
  return n.length <= t ? n : `${n.slice(0, t - 1)}…`;
}
function fm(e) {
  const t = e.swipe_info;
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t)) {
    const s = [];
    for (let r = 0; r < t.length; r++) {
      const l = t[r];
      l && typeof l == "object" && s.push([r, l]);
    }
    return s;
  }
  const n = [];
  for (const [s, r] of Object.entries(t)) {
    const l = Number(s);
    Number.isInteger(l) && l >= 0 && r && typeof r == "object" && n.push([l, r]);
  }
  return n.sort((s, r) => s[0] - r[0]), n;
}
function pm(e, t) {
  return !!(e.extra?.tt_swipe_cold === !0 || Array.isArray(e.swipes) && (e.swipes.some((n) => n === null) || e.swipes.length > 1 && t < e.swipes.length));
}
function hm(e, t) {
  if (!e || e.is_user === !0 || e.is_system === !0)
    return null;
  const n = typeof e.swipe_id == "number" && Number.isInteger(e.swipe_id) && e.swipe_id >= 0 ? e.swipe_id : 0, s = typeof e.name == "string" && e.name.trim() ? e.name.trim() : "Assistant", r = fm(e), l = new Map(r), a = e.extra?.tauritavern?.agent;
  l.has(n) || l.set(n, {});
  const i = [];
  for (const [u, d] of l) {
    const f = u === n;
    let p = d.extra?.tauritavern?.agent;
    if (f && a) {
      if (Xo(a)) p = a;
      else if (a.runId === p?.runId && a.persistStateStatus) continue;
    }
    if (!Xo(p)) continue;
    const x = Array.isArray(e.swipes) ? e.swipes[u] : void 0;
    i.push({
      id: Rd(t, u, p.runId, p.persistStateId),
      messageIndex: t,
      swipeIndex: u,
      isActiveSwipe: u === n,
      runId: p.runId,
      stateId: p.persistStateId,
      baseStateId: typeof p.persistBaseStateId == "string" && p.persistBaseStateId.trim() ? p.persistBaseStateId.trim() : null,
      changeCount: typeof p.persistChangeCount == "number" ? p.persistChangeCount : 0,
      status: p.persistStateStatus ?? "committed",
      characterName: s,
      previewSnippet: Qo(x ?? (u === n ? e.mes : "")),
      timestamp: d.gen_finished ?? d.send_date ?? e.send_date
    });
  }
  i.sort((u, d) => u.swipeIndex - d.swipeIndex);
  const o = i.find((u) => u.isActiveSwipe) ?? null;
  return {
    messageIndex: t,
    activeSwipeIndex: n,
    characterName: s,
    swipes: i,
    activeVersion: o,
    hasColdSwipes: pm(e, r.length),
    hasAnyPersist: i.length > 0,
    previewSnippet: o?.previewSnippet || Qo(e.mes)
  };
}
function Fr(e, t, n) {
  const s = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const l = hm(e[r], t + r);
    l && l.hasAnyPersist && s.push(l);
  }
  return s;
}
function fi(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.messageIndex, s);
  for (const s of t)
    n.set(s.messageIndex, s);
  return [...n.values()].sort((s, r) => r.messageIndex - s.messageIndex);
}
function Hi(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e].sort((s, r) => s.messageIndex - r.messageIndex);
  for (const s of n)
    for (const r of s.swipes) {
      const l = t.get(r.stateId) ?? [];
      l.push(r), t.set(r.stateId, l);
    }
  return t;
}
function hs(e, t) {
  if (!t) return null;
  for (const n of e)
    for (const s of n.swipes)
      if (s.id === t) return s;
  return null;
}
function Ur(e, t, n = Hi(t)) {
  if (!e.baseStateId) return null;
  const s = n.get(e.baseStateId) ?? [];
  for (let r = s.length - 1; r >= 0; r--) {
    const l = s[r];
    if (l.id !== e.id && (l.messageIndex < e.messageIndex || l.messageIndex === e.messageIndex && l.swipeIndex < e.swipeIndex))
      return l;
  }
  return null;
}
function Jo(e, t) {
  for (const n of e) {
    const s = n.activeVersion;
    if (s && (!t || !t.has(s.runId)))
      return s;
    for (let r = n.swipes.length - 1; r >= 0; r--) {
      const l = n.swipes[r];
      if (!t || !t.has(l.runId))
        return l;
    }
  }
  return null;
}
function zi(e, t = 8) {
  if (!e) return "—";
  const n = e.startsWith("run_") ? e.slice(4) : e;
  return n.length <= t ? n : n.slice(0, t);
}
const Qr = [
  {
    id: "claude-paper",
    colorScheme: "light",
    swatches: { sidebar: "#f0eee6", canvas: "#faf9f5", accent: "#c96442", ink: "#141413" }
  },
  {
    id: "claude-ink",
    colorScheme: "dark",
    swatches: { sidebar: "#1b1a18", canvas: "#242422", accent: "#d97757", ink: "#f2f0e8" }
  },
  {
    id: "parchment",
    colorScheme: "light",
    swatches: { sidebar: "#eae1ce", canvas: "#f5efe1", accent: "#b85838", ink: "#231d16" }
  },
  {
    id: "notion",
    colorScheme: "light",
    swatches: { sidebar: "#f7f7f5", canvas: "#ffffff", accent: "#2383e2", ink: "#37352f" }
  },
  {
    id: "obsidian",
    colorScheme: "dark",
    swatches: { sidebar: "#161616", canvas: "#1e1e1e", accent: "#8b6cef", ink: "#dcddde" }
  }
], mm = new Set(Qr.map((e) => e.id)), gm = /* @__PURE__ */ new Set(["theme", "editorial", "serif", "sans", "system", "host"]), vm = /* @__PURE__ */ new Set(["narrow", "comfortable", "wide"]), nn = {
  showFloatingBubble: !0,
  bubbleX: null,
  bubbleY: null,
  theme: "claude-paper",
  fontPairing: "theme",
  fontSize: 16,
  readingWidth: "comfortable",
  focusMode: !1,
  markdownRenderer: "gfm",
  defaultDiffLayout: "unified",
  defaultFloorLimit: 10,
  showChangedFilesOnly: !1,
  showToc: !0
}, Zo = "tt-persist-reader", ec = "settings", Id = "tt-persist-reader:settings", bm = 150;
function ym(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(5, Math.min(50, Math.round(t))) : nn.defaultFloorLimit;
}
function wm(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(13, Math.min(22, Math.round(t))) : nn.fontSize;
}
function tc(e) {
  if (!e || typeof e != "object")
    return { ...nn };
  const t = e;
  return {
    showFloatingBubble: typeof t.showFloatingBubble == "boolean" ? t.showFloatingBubble : nn.showFloatingBubble,
    bubbleX: typeof t.bubbleX == "number" && Number.isFinite(t.bubbleX) ? t.bubbleX : null,
    bubbleY: typeof t.bubbleY == "number" && Number.isFinite(t.bubbleY) ? t.bubbleY : null,
    theme: typeof t.theme == "string" && mm.has(t.theme) ? t.theme : nn.theme,
    fontPairing: typeof t.fontPairing == "string" && gm.has(t.fontPairing) ? t.fontPairing : nn.fontPairing,
    fontSize: wm(t.fontSize),
    readingWidth: typeof t.readingWidth == "string" && vm.has(t.readingWidth) ? t.readingWidth : nn.readingWidth,
    focusMode: typeof t.focusMode == "boolean" ? t.focusMode : nn.focusMode,
    markdownRenderer: t.markdownRenderer === "legacy" ? "legacy" : "gfm",
    defaultDiffLayout: t.defaultDiffLayout === "split" ? "split" : "unified",
    defaultFloorLimit: ym(t.defaultFloorLimit),
    showChangedFilesOnly: typeof t.showChangedFilesOnly == "boolean" ? t.showChangedFilesOnly : nn.showChangedFilesOnly,
    showToc: typeof t.showToc == "boolean" ? t.showToc : nn.showToc
  };
}
function Na(e) {
  if (!e || typeof e != "object")
    return { hasMeta: !1, updatedAt: 0, rev: 0 };
  const t = e, n = typeof t._updatedAt == "number" && Number.isFinite(t._updatedAt) && t._updatedAt > 0 ? t._updatedAt : 0, s = typeof t._rev == "number" && Number.isFinite(t._rev) && t._rev > 0 ? t._rev : 0;
  return {
    hasMeta: n > 0 || s > 0,
    updatedAt: n,
    rev: s
  };
}
function km(e, t) {
  return t.hasMeta ? e.hasMeta ? t.updatedAt !== e.updatedAt ? t.updatedAt > e.updatedAt : t.rev > e.rev : !0 : !1;
}
function _m() {
  if (typeof localStorage > "u") return null;
  try {
    const e = localStorage.getItem(Id);
    if (!e) return null;
    const t = JSON.parse(e);
    return t && typeof t == "object" ? t : null;
  } catch {
    return null;
  }
}
function Da(e) {
  if (!(typeof localStorage > "u"))
    try {
      localStorage.setItem(Id, JSON.stringify(e));
    } catch {
    }
}
function xm(e) {
  const t = /* @__PURE__ */ ra({ ...nn });
  let n = null, s = 0, r = 0, l = 0, a = null, i = !1, o = [];
  function u(T, S) {
    return {
      showFloatingBubble: t.showFloatingBubble,
      bubbleX: t.bubbleX,
      bubbleY: t.bubbleY,
      theme: t.theme,
      fontPairing: t.fontPairing,
      fontSize: t.fontSize,
      readingWidth: t.readingWidth,
      focusMode: t.focusMode,
      markdownRenderer: t.markdownRenderer,
      defaultDiffLayout: t.defaultDiffLayout,
      defaultFloorLimit: t.defaultFloorLimit,
      showChangedFilesOnly: t.showChangedFilesOnly,
      showToc: t.showToc,
      _updatedAt: S,
      _rev: T
    };
  }
  function d() {
    const T = Date.now();
    return r = T > r ? T : r + 1, s += 1, { rev: s, updatedAt: r };
  }
  function f(T) {
    if (o.length === 0) return;
    const S = [];
    for (const M of o)
      M.targetRev <= T ? M.resolve() : S.push(M);
    o = S;
  }
  function p(T) {
    return l >= T ? Promise.resolve() : new Promise((S) => {
      o.push({ targetRev: T, resolve: S });
    });
  }
  async function x(T) {
    const S = e();
    if (S?.setJson)
      try {
        await S.setJson({
          namespace: Zo,
          key: ec,
          value: T
        }), Da(T);
        return;
      } catch (M) {
        console.warn("[Persist Reader] Failed to persist to api.extension.store, using local fallback.", M);
      }
    Da(T);
  }
  function b() {
    return a ? (i = !0, a) : (a = (async () => {
      try {
        for (; ; ) {
          n !== null && (clearTimeout(n), n = null), i = !1;
          const S = s;
          if (S <= l) {
            f(l);
            break;
          }
          const M = u(S, r);
          if (await x(M), l = Math.max(l, S), f(l), !(i && s > l))
            break;
        }
      } finally {
        a = null, i && s > l && b();
      }
    })(), a);
  }
  function g(T) {
    const S = p(T);
    return n !== null && clearTimeout(n), n = setTimeout(() => {
      n = null, b();
    }, bm), S;
  }
  async function E() {
    const T = s;
    let S = null;
    const M = e();
    if (M?.tryGetJson)
      try {
        const G = await M.tryGetJson({ namespace: Zo, key: ec });
        G?.found && G.value && typeof G.value == "object" && (S = G.value);
      } catch (G) {
        console.warn("[Persist Reader] Failed to read from api.extension.store.", G);
      }
    const I = _m();
    if (s !== T)
      return;
    let D = null;
    if (S && I) {
      const G = Na(S), z = Na(I);
      D = km(G, z) ? I : S;
    } else
      D = S ?? I;
    if (D) {
      const G = Na(D);
      Object.assign(t, tc(D)), r = Math.max(r, G.updatedAt), s = Math.max(s, G.rev), l = s;
    }
  }
  async function _(T) {
    const S = tc({ ...t, ...T });
    Object.assign(t, S);
    const { rev: M } = d();
    await g(M);
  }
  async function k() {
    await _({ bubbleX: null, bubbleY: null });
  }
  async function m() {
    n !== null && (clearTimeout(n), n = null);
    const T = s;
    if (T > l) {
      Da(u(T, r));
      const S = p(T);
      b(), await S;
      return;
    }
    a && await a;
  }
  async function w() {
    await m(), n !== null && (clearTimeout(n), n = null);
  }
  return {
    state: t,
    load: E,
    update: _,
    resetBubblePosition: k,
    flush: m,
    dispose: w
  };
}
const tl = Symbol("tt-persist-reader-recall-ui"), Sm = ["width", "height"], Tm = {
  key: 3,
  d: "m9 18 6-6-6-6"
}, Cm = {
  key: 4,
  d: "m6 9 6 6 6-6"
}, Em = {
  key: 5,
  d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"
}, Am = {
  key: 6,
  d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"
}, Rm = {
  key: 13,
  d: "M20 6 9 17l-5-5"
}, Im = {
  key: 15,
  d: "m18 15-6-6-6 6"
}, Mm = {
  key: 16,
  d: "m6 9 6 6 6-6"
}, $m = {
  key: 24,
  d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
}, Lm = {
  key: 28,
  d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
}, Pm = {
  key: 30,
  points: "6 3 20 12 6 21 6 3"
}, Om = {
  key: 31,
  width: "14",
  height: "14",
  x: "5",
  y: "5",
  rx: "2"
}, ve = /* @__PURE__ */ ct({
  __name: "Icon",
  props: {
    name: {},
    size: { default: 15 }
  },
  setup(e) {
    return (t, n) => (C(), A("svg", {
      class: "ttpr-svg-icon",
      width: e.size,
      height: e.size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    }, [
      e.name === "book" ? (C(), A(te, { key: 0 }, [
        n[0] || (n[0] = c("path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" }, null, -1)),
        n[1] || (n[1] = c("path", { d: "M8 7h8" }, null, -1)),
        n[2] || (n[2] = c("path", { d: "M8 11h5" }, null, -1))
      ], 64)) : e.name === "refresh" ? (C(), A(te, { key: 1 }, [
        n[3] || (n[3] = c("path", { d: "M21 12a9 9 0 1 1-2.64-6.36" }, null, -1)),
        n[4] || (n[4] = c("path", { d: "M21 3v6h-6" }, null, -1))
      ], 64)) : e.name === "close" ? (C(), A(te, { key: 2 }, [
        n[5] || (n[5] = c("path", { d: "M18 6 6 18" }, null, -1)),
        n[6] || (n[6] = c("path", { d: "m6 6 12 12" }, null, -1))
      ], 64)) : e.name === "chevron-right" ? (C(), A("path", Tm)) : e.name === "chevron-down" ? (C(), A("path", Cm)) : e.name === "folder" ? (C(), A("path", Em)) : e.name === "folder-open" ? (C(), A("path", Am)) : e.name === "file-text" ? (C(), A(te, { key: 7 }, [
        n[7] || (n[7] = Cr('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path>', 5))
      ], 64)) : e.name === "file-code" ? (C(), A(te, { key: 8 }, [
        n[8] || (n[8] = c("path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }, null, -1)),
        n[9] || (n[9] = c("path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }, null, -1)),
        n[10] || (n[10] = c("path", { d: "m10 13-2 2 2 2" }, null, -1)),
        n[11] || (n[11] = c("path", { d: "m14 17 2-2-2-2" }, null, -1))
      ], 64)) : e.name === "diff" ? (C(), A(te, { key: 9 }, [
        n[12] || (n[12] = c("path", { d: "M12 3v14" }, null, -1)),
        n[13] || (n[13] = c("path", { d: "M5 10h14" }, null, -1)),
        n[14] || (n[14] = c("path", { d: "M5 21h14" }, null, -1))
      ], 64)) : e.name === "code" ? (C(), A(te, { key: 10 }, [
        n[15] || (n[15] = c("path", { d: "m16 18 6-6-6-6" }, null, -1)),
        n[16] || (n[16] = c("path", { d: "m8 6-6 6 6 6" }, null, -1))
      ], 64)) : e.name === "eye" ? (C(), A(te, { key: 11 }, [
        n[17] || (n[17] = c("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }, null, -1)),
        n[18] || (n[18] = c("circle", {
          cx: "12",
          cy: "12",
          r: "3"
        }, null, -1))
      ], 64)) : e.name === "copy" ? (C(), A(te, { key: 12 }, [
        n[19] || (n[19] = c("rect", {
          width: "14",
          height: "14",
          x: "8",
          y: "8",
          rx: "2",
          ry: "2"
        }, null, -1)),
        n[20] || (n[20] = c("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }, null, -1))
      ], 64)) : e.name === "check" ? (C(), A("path", Rm)) : e.name === "toc" ? (C(), A(te, { key: 14 }, [
        n[21] || (n[21] = Cr('<path d="M3 5h1"></path><path d="M3 12h1"></path><path d="M3 19h1"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h9"></path>', 6))
      ], 64)) : e.name === "arrow-up" ? (C(), A("path", Im)) : e.name === "arrow-down" ? (C(), A("path", Mm)) : e.name === "palette" ? (C(), A(te, { key: 17 }, [
        n[22] || (n[22] = Cr('<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"></path>', 5))
      ], 64)) : e.name === "panel-left" ? (C(), A(te, { key: 18 }, [
        n[23] || (n[23] = c("rect", {
          width: "18",
          height: "18",
          x: "3",
          y: "3",
          rx: "2"
        }, null, -1)),
        n[24] || (n[24] = c("path", { d: "M9 3v18" }, null, -1))
      ], 64)) : e.name === "swap" ? (C(), A(te, { key: 19 }, [
        n[25] || (n[25] = c("path", { d: "m16 3 4 4-4 4" }, null, -1)),
        n[26] || (n[26] = c("path", { d: "M20 7H4" }, null, -1)),
        n[27] || (n[27] = c("path", { d: "m8 21-4-4 4-4" }, null, -1)),
        n[28] || (n[28] = c("path", { d: "M4 17h16" }, null, -1))
      ], 64)) : e.name === "info" ? (C(), A(te, { key: 20 }, [
        n[29] || (n[29] = c("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }, null, -1)),
        n[30] || (n[30] = c("path", { d: "M12 16v-4" }, null, -1)),
        n[31] || (n[31] = c("path", { d: "M12 8h.01" }, null, -1))
      ], 64)) : e.name === "layers" ? (C(), A(te, { key: 21 }, [
        n[32] || (n[32] = c("path", { d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" }, null, -1)),
        n[33] || (n[33] = c("path", { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" }, null, -1)),
        n[34] || (n[34] = c("path", { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" }, null, -1))
      ], 64)) : e.name === "sparkles" ? (C(), A(te, { key: 22 }, [
        n[35] || (n[35] = c("path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }, null, -1)),
        n[36] || (n[36] = c("path", { d: "M20 3v4" }, null, -1)),
        n[37] || (n[37] = c("path", { d: "M22 5h-4" }, null, -1))
      ], 64)) : e.name === "sliders" ? (C(), A(te, { key: 23 }, [
        n[38] || (n[38] = Cr('<line x1="21" x2="14" y1="4" y2="4"></line><line x1="10" x2="3" y1="4" y2="4"></line><line x1="21" x2="12" y1="12" y2="12"></line><line x1="8" x2="3" y1="12" y2="12"></line><line x1="21" x2="16" y1="20" y2="20"></line><line x1="12" x2="3" y1="20" y2="20"></line><line x1="14" x2="14" y1="2" y2="6"></line><line x1="8" x2="8" y1="10" y2="14"></line><line x1="16" x2="16" y1="18" y2="22"></line>', 9))
      ], 64)) : e.name === "activity" ? (C(), A("path", $m)) : e.name === "search" ? (C(), A(te, { key: 25 }, [
        n[39] || (n[39] = c("circle", {
          cx: "11",
          cy: "11",
          r: "8"
        }, null, -1)),
        n[40] || (n[40] = c("path", { d: "m21 21-4.3-4.3" }, null, -1))
      ], 64)) : e.name === "database" ? (C(), A(te, { key: 26 }, [
        n[41] || (n[41] = c("ellipse", {
          cx: "12",
          cy: "5",
          rx: "9",
          ry: "3"
        }, null, -1)),
        n[42] || (n[42] = c("path", { d: "M3 5v14a9 3 0 0 0 18 0V5" }, null, -1)),
        n[43] || (n[43] = c("path", { d: "M3 12a9 3 0 0 0 18 0" }, null, -1))
      ], 64)) : e.name === "key" ? (C(), A(te, { key: 27 }, [
        n[44] || (n[44] = c("path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" }, null, -1)),
        n[45] || (n[45] = c("path", { d: "m21 2-9.6 9.6" }, null, -1)),
        n[46] || (n[46] = c("circle", {
          cx: "7.5",
          cy: "15.5",
          r: "5.5"
        }, null, -1))
      ], 64)) : e.name === "shield" ? (C(), A("path", Lm)) : e.name === "trash" ? (C(), A(te, { key: 29 }, [
        n[47] || (n[47] = c("path", { d: "M3 6h18" }, null, -1)),
        n[48] || (n[48] = c("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }, null, -1)),
        n[49] || (n[49] = c("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }, null, -1))
      ], 64)) : e.name === "play" ? (C(), A("polygon", Pm)) : e.name === "stop" ? (C(), A("rect", Om)) : e.name === "alert" ? (C(), A(te, { key: 32 }, [
        n[50] || (n[50] = c("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }, null, -1)),
        n[51] || (n[51] = c("path", { d: "M12 9v4" }, null, -1)),
        n[52] || (n[52] = c("path", { d: "M12 17h.01" }, null, -1))
      ], 64)) : e.name === "clock" ? (C(), A(te, { key: 33 }, [
        n[53] || (n[53] = c("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }, null, -1)),
        n[54] || (n[54] = c("polyline", { points: "12 6 12 12 16 14" }, null, -1))
      ], 64)) : e.name === "terminal" ? (C(), A(te, { key: 34 }, [
        n[55] || (n[55] = c("polyline", { points: "4 17 10 11 4 5" }, null, -1)),
        n[56] || (n[56] = c("line", {
          x1: "12",
          x2: "20",
          y1: "19",
          y2: "19"
        }, null, -1))
      ], 64)) : e.name === "plug" ? (C(), A(te, { key: 35 }, [
        n[57] || (n[57] = c("path", { d: "M12 22v-5" }, null, -1)),
        n[58] || (n[58] = c("path", { d: "M9 8V2" }, null, -1)),
        n[59] || (n[59] = c("path", { d: "M15 8V2" }, null, -1)),
        n[60] || (n[60] = c("path", { d: "M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" }, null, -1))
      ], 64)) : Q("", !0)
    ], 8, Sm));
  }
}), Nm = ["aria-label"], Dm = { class: "ttpr-popover-head" }, Fm = { class: "ttpr-popover-title" }, Um = ["aria-label"], Bm = { class: "ttpr-popover-section" }, Hm = { class: "ttpr-popover-label" }, zm = { class: "ttpr-theme-grid" }, Km = ["onClick"], Vm = { class: "ttpr-swatch-lines" }, Wm = { class: "ttpr-theme-text" }, qm = { class: "ttpr-theme-name" }, jm = { class: "ttpr-theme-desc" }, Gm = { class: "ttpr-popover-section" }, Ym = { class: "ttpr-popover-label-row" }, Xm = { class: "ttpr-popover-label" }, Qm = { class: "ttpr-popover-subhint" }, Jm = { class: "ttpr-pill-group is-wrap" }, Zm = ["onClick"], eg = { class: "ttpr-popover-row" }, tg = { class: "ttpr-popover-half" }, ng = { class: "ttpr-popover-label" }, sg = { class: "ttpr-stepper" }, rg = ["disabled"], lg = { class: "ttpr-step-val" }, ag = ["disabled"], ig = { class: "ttpr-popover-half" }, og = { class: "ttpr-popover-label" }, cg = { class: "ttpr-pill-group" }, ug = ["onClick"], dg = { class: "ttpr-popover-section ttpr-popover-footer-sec" }, fg = { class: "ttpr-popover-label" }, pg = { class: "ttpr-pill-group" }, hg = /* @__PURE__ */ ct({
  __name: "AppearancePopover",
  props: {
    settings: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, s = t, { t: r } = vt(), l = ["theme", "editorial", "serif", "sans", "system", "host"], a = ["narrow", "comfortable", "wide"], i = fe(() => {
      const _ = n.settings.state.fontPairing;
      if (_ !== "theme")
        return r(`appearance.fontHint.${_}`);
      const k = n.settings.state.theme;
      return r(k === "parchment" ? "appearance.fontHint.serif" : k === "notion" || k === "obsidian" ? "appearance.fontHint.sans" : "appearance.fontHint.editorial");
    });
    function o(_) {
      return r(`appearance.theme.${_}`);
    }
    function u(_) {
      return r(`appearance.theme.${_}.desc`);
    }
    function d(_) {
      return r(`appearance.font.${_}`);
    }
    function f(_) {
      return r(`appearance.width.${_}`);
    }
    function p(_) {
      n.settings.update({ theme: _ });
    }
    function x(_) {
      n.settings.update({ fontPairing: _ });
    }
    function b(_) {
      n.settings.update({ readingWidth: _ });
    }
    function g(_) {
      n.settings.update({ fontSize: n.settings.state.fontSize + _ });
    }
    function E(_) {
      n.settings.update({ markdownRenderer: _ });
    }
    return (_, k) => (C(), A("div", {
      class: "ttpr-popover ttpr-appearance-popover",
      role: "dialog",
      "aria-label": y(r)("appearance.title")
    }, [
      c("div", Dm, [
        c("span", Fm, h(y(r)("appearance.title")), 1),
        c("button", {
          type: "button",
          class: "ttpr-ghost-icon-btn",
          "aria-label": y(r)("app.close"),
          onClick: k[0] || (k[0] = (m) => s("close"))
        }, [
          ce(ve, {
            name: "close",
            size: 14
          })
        ], 8, Um)
      ]),
      c("div", Bm, [
        c("div", Hm, h(y(r)("appearance.themes")), 1),
        c("div", zm, [
          (C(!0), A(te, null, Me(y(Qr), (m) => (C(), A("button", {
            key: m.id,
            type: "button",
            class: pe(["ttpr-theme-option", { "is-active": e.settings.state.theme === m.id }]),
            onClick: (w) => p(m.id)
          }, [
            c("span", {
              class: "ttpr-swatch",
              style: kt({ background: m.swatches.canvas, borderColor: m.swatches.ink + "24" }),
              "aria-hidden": "true"
            }, [
              c("span", {
                class: "ttpr-swatch-rail",
                style: kt({ background: m.swatches.sidebar })
              }, null, 4),
              c("span", Vm, [
                c("span", {
                  class: "ttpr-swatch-bar is-title",
                  style: kt({ background: m.swatches.ink })
                }, null, 4),
                c("span", {
                  class: "ttpr-swatch-bar",
                  style: kt({ background: m.swatches.ink + "55" })
                }, null, 4),
                c("span", {
                  class: "ttpr-swatch-accent",
                  style: kt({ background: m.swatches.accent })
                }, null, 4)
              ])
            ], 4),
            c("span", Wm, [
              c("span", qm, h(o(m.id)), 1),
              c("span", jm, h(u(m.id)), 1)
            ]),
            e.settings.state.theme === m.id ? (C(), Bt(ve, {
              key: 0,
              name: "check",
              size: 14,
              class: "ttpr-theme-check"
            })) : Q("", !0)
          ], 10, Km))), 128))
        ])
      ]),
      c("div", Gm, [
        c("div", Ym, [
          c("span", Xm, h(y(r)("appearance.fontPairing")), 1),
          c("span", Qm, h(i.value), 1)
        ]),
        c("div", Jm, [
          (C(), A(te, null, Me(l, (m) => c("button", {
            key: m,
            type: "button",
            class: pe(["ttpr-pill-opt", { "is-active": e.settings.state.fontPairing === m }]),
            onClick: (w) => x(m)
          }, h(d(m)), 11, Zm)), 64))
        ])
      ]),
      c("div", eg, [
        c("div", tg, [
          c("div", ng, h(y(r)("appearance.fontSize")), 1),
          c("div", sg, [
            c("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize <= 13,
              onClick: k[1] || (k[1] = (m) => g(-1))
            }, " A− ", 8, rg),
            c("span", lg, h(e.settings.state.fontSize) + "px", 1),
            c("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize >= 22,
              onClick: k[2] || (k[2] = (m) => g(1))
            }, " A+ ", 8, ag)
          ])
        ]),
        c("div", ig, [
          c("div", og, h(y(r)("appearance.width")), 1),
          c("div", cg, [
            (C(), A(te, null, Me(a, (m) => c("button", {
              key: m,
              type: "button",
              class: pe(["ttpr-pill-opt", { "is-active": e.settings.state.readingWidth === m }]),
              onClick: (w) => b(m)
            }, h(f(m)), 11, ug)), 64))
          ])
        ])
      ]),
      c("div", dg, [
        c("div", fg, h(y(r)("settings.renderer")), 1),
        c("div", pg, [
          c("button", {
            type: "button",
            class: pe(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "gfm" }]),
            onClick: k[3] || (k[3] = (m) => E("gfm"))
          }, h(y(r)("reader.rendererGfm")), 3),
          c("button", {
            type: "button",
            class: pe(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "legacy" }]),
            onClick: k[4] || (k[4] = (m) => E("legacy"))
          }, h(y(r)("reader.rendererLegacy")), 3)
        ])
      ])
    ], 8, Nm));
  }
});
class Md {
  diff(t, n, s = {}) {
    let r;
    typeof s == "function" ? (r = s, s = {}) : "callback" in s && (r = s.callback);
    const l = this.castInput(t, s), a = this.castInput(n, s), i = this.removeEmpty(this.tokenize(l, s)), o = this.removeEmpty(this.tokenize(a, s));
    return this.diffWithOptionsObj(i, o, s, r);
  }
  diffWithOptionsObj(t, n, s, r) {
    var l;
    const a = (k) => {
      if (k = this.postProcess(k, s), r) {
        setTimeout(function() {
          r(k);
        }, 0);
        return;
      } else
        return k;
    }, i = n.length, o = t.length;
    let u = 1, d = i + o;
    s.maxEditLength != null && (d = Math.min(d, s.maxEditLength));
    const f = (l = s.timeout) !== null && l !== void 0 ? l : 1 / 0, p = Date.now() + f, x = [{ oldPos: -1, lastComponent: void 0 }];
    let b = this.extractCommon(x[0], n, t, 0, s);
    if (x[0].oldPos + 1 >= o && b + 1 >= i)
      return a(this.buildValues(x[0].lastComponent, n, t));
    let g = -1 / 0, E = 1 / 0;
    const _ = () => {
      for (let k = Math.max(g, -u); k <= Math.min(E, u); k += 2) {
        let m;
        const w = x[k - 1], T = x[k + 1];
        w && (x[k - 1] = void 0);
        let S = !1;
        if (T) {
          const I = T.oldPos - k;
          S = T && 0 <= I && I < i;
        }
        const M = w && w.oldPos + 1 < o;
        if (!S && !M) {
          x[k] = void 0;
          continue;
        }
        if (!M || S && w.oldPos < T.oldPos ? m = this.addToPath(T, !0, !1, 0, s) : m = this.addToPath(w, !1, !0, 1, s), b = this.extractCommon(m, n, t, k, s), m.oldPos + 1 >= o && b + 1 >= i)
          return a(this.buildValues(m.lastComponent, n, t)) || !0;
        x[k] = m, m.oldPos + 1 >= o && (E = Math.min(E, k - 1)), b + 1 >= i && (g = Math.max(g, k + 1));
      }
      u++;
    };
    if (r)
      (function k() {
        setTimeout(function() {
          if (u > d || Date.now() > p)
            return r(void 0);
          _() || k();
        }, 0);
      })();
    else
      for (; u <= d && Date.now() <= p; ) {
        const k = _();
        if (k)
          return k;
      }
  }
  addToPath(t, n, s, r, l) {
    const a = t.lastComponent;
    return a && !l.oneChangePerToken && a.added === n && a.removed === s ? {
      oldPos: t.oldPos + r,
      lastComponent: { count: a.count + 1, added: n, removed: s, previousComponent: a.previousComponent }
    } : {
      oldPos: t.oldPos + r,
      lastComponent: { count: 1, added: n, removed: s, previousComponent: a }
    };
  }
  extractCommon(t, n, s, r, l) {
    const a = n.length, i = s.length;
    let o = t.oldPos, u = o - r, d = 0;
    for (; u + 1 < a && o + 1 < i && this.equals(s[o + 1], n[u + 1], l); )
      u++, o++, d++, l.oneChangePerToken && (t.lastComponent = { count: 1, previousComponent: t.lastComponent, added: !1, removed: !1 });
    return d && !l.oneChangePerToken && (t.lastComponent = { count: d, previousComponent: t.lastComponent, added: !1, removed: !1 }), t.oldPos = o, u;
  }
  equals(t, n, s) {
    return s.comparator ? s.comparator(t, n) : t === n || !!s.ignoreCase && t.toLowerCase() === n.toLowerCase();
  }
  removeEmpty(t) {
    const n = [];
    for (let s = 0; s < t.length; s++)
      t[s] && n.push(t[s]);
    return n;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  castInput(t, n) {
    return t;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  tokenize(t, n) {
    return Array.from(t);
  }
  join(t) {
    return t.join("");
  }
  postProcess(t, n) {
    return t;
  }
  get useLongestToken() {
    return !1;
  }
  buildValues(t, n, s) {
    const r = [];
    let l;
    for (; t; )
      r.push(t), l = t.previousComponent, delete t.previousComponent, t = l;
    r.reverse();
    const a = r.length;
    let i = 0, o = 0, u = 0;
    for (; i < a; i++) {
      const d = r[i];
      if (d.removed)
        d.value = this.join(s.slice(u, u + d.count)), u += d.count;
      else {
        if (!d.added && this.useLongestToken) {
          let f = n.slice(o, o + d.count);
          f = f.map(function(p, x) {
            const b = s[u + x];
            return b.length > p.length ? b : p;
          }), d.value = this.join(f);
        } else
          d.value = this.join(n.slice(o, o + d.count));
        o += d.count, d.added || (u += d.count);
      }
    }
    return r;
  }
}
const nc = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
class mg extends Md {
  tokenize(t) {
    const n = new RegExp(`(\\r?\\n)|[${nc}]+|[^\\S\\n\\r]+|[^${nc}]`, "ug");
    return t.match(n) || [];
  }
}
const gg = new mg();
function vg(e, t, n) {
  return gg.diff(e, t, n);
}
class bg extends Md {
  tokenize(t) {
    return t.slice();
  }
  join(t) {
    return t;
  }
  removeEmpty(t) {
    return t;
  }
}
const yg = new bg();
function wg(e, t, n) {
  return yg.diff(e, t, n);
}
const kg = 4, _g = 8e3, xg = 4e5, sc = 40, rc = 1500;
function lc(e) {
  return e.replace(/\r\n?/g, `
`);
}
function ac(e) {
  if (!e) return [];
  const t = e.split(`
`);
  return t.length > 1 && t[t.length - 1] === "" && t.pop(), t;
}
function Sg(e) {
  let t = 0;
  for (; t < e.length; ) {
    if (e[t].kind !== "removed") {
      t++;
      continue;
    }
    const n = t;
    for (; t < e.length && e[t].kind === "removed"; ) t++;
    const s = t;
    for (; t < e.length && e[t].kind === "added"; ) t++;
    const r = s - n, l = t - s;
    if (r === 0 || l === 0 || r > sc || l > sc)
      continue;
    const a = Math.min(r, l);
    for (let i = 0; i < a; i++) {
      const o = e[n + i], u = e[s + i];
      if (o.text.length > rc || u.text.length > rc)
        continue;
      const d = vg(o.text, u.text), f = [], p = [];
      for (const x of d)
        x.added ? p.push({ text: x.value, kind: "added" }) : x.removed ? f.push({ text: x.value, kind: "removed" }) : (f.push({ text: x.value, kind: "same" }), p.push({ text: x.value, kind: "same" }));
      o.inlineTokens = f, u.inlineTokens = p;
    }
  }
}
function Tg(e, t) {
  const n = [];
  let s = [], r = 0;
  const l = () => {
    s.length !== 0 && (Sg(s), n.push({
      kind: "hunk",
      id: `hunk-${r++}`,
      rows: s
    }), s = []);
  };
  for (let a = 0; a < e.length; a++) {
    const i = e[a];
    if (i.kind === "added") {
      for (let b = 0; b < i.lines.length; b++)
        s.push({
          kind: "added",
          oldLine: null,
          newLine: i.newStart + b,
          text: i.lines[b]
        });
      continue;
    }
    if (i.kind === "removed") {
      for (let b = 0; b < i.lines.length; b++)
        s.push({
          kind: "removed",
          oldLine: i.oldStart + b,
          newLine: null,
          text: i.lines[b]
        });
      continue;
    }
    const o = a > 0, u = a < e.length - 1, d = i.lines.length, f = o ? Math.min(t, d) : 0, p = u ? Math.min(t, d - f) : 0, x = d - f - p;
    if (x <= 2) {
      for (let b = 0; b < d; b++)
        s.push({
          kind: "context",
          oldLine: i.oldStart + b,
          newLine: i.newStart + b,
          text: i.lines[b]
        });
      continue;
    }
    for (let b = 0; b < f; b++)
      s.push({
        kind: "context",
        oldLine: i.oldStart + b,
        newLine: i.newStart + b,
        text: i.lines[b]
      });
    l(), n.push({
      kind: "collapsed",
      id: `fold-${r++}`,
      hiddenCount: x,
      oldStart: i.oldStart + f,
      newStart: i.newStart + f,
      lines: i.lines.slice(f, d - p)
    });
    for (let b = d - p; b < d; b++)
      s.push({
        kind: "context",
        oldLine: i.oldStart + b,
        newLine: i.newStart + b,
        text: i.lines[b]
      });
  }
  return l(), n;
}
function Cg(e, t, n) {
  const s = n?.contextLines ?? kg, r = n?.maxMiddleLines ?? _g, l = n?.maxMiddleChars ?? xg, a = n?.force ?? !1, i = lc(e), o = lc(t), u = i.endsWith(`
`), d = o.endsWith(`
`), f = ac(i), p = ac(o), x = f.length > 0 && p.length > 0 && u !== d;
  let b = 0;
  const g = Math.min(f.length, p.length);
  for (; b < g && f[b] === p[b]; )
    b++;
  if (b === f.length && b === p.length) {
    const z = !x && e !== t;
    return {
      identical: !x && !z,
      tooLarge: !1,
      oldEndsWithNewline: u,
      newEndsWithNewline: d,
      trailingNewlineChanged: x,
      lineEndingOnlyChanged: z,
      middleLines: 0,
      middleChars: 0,
      skippedCommonLines: b,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  }
  let E = 0;
  for (; E < f.length - b && E < p.length - b && f[f.length - 1 - E] === p[p.length - 1 - E]; )
    E++;
  const _ = f.slice(b, f.length - E), k = p.slice(b, p.length - E), m = _.length + k.length;
  let w = 0;
  for (const z of _) w += z.length + 1;
  for (const z of k) w += z.length + 1;
  if (!a && (m > r || w > l))
    return {
      identical: !1,
      tooLarge: !0,
      oldEndsWithNewline: u,
      newEndsWithNewline: d,
      trailingNewlineChanged: x,
      lineEndingOnlyChanged: !1,
      middleLines: m,
      middleChars: w,
      skippedCommonLines: b + E,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  const T = [];
  let S = 1, M = 1;
  b > 0 && (T.push({
    kind: "same",
    lines: f.slice(0, b),
    oldStart: S,
    newStart: M
  }), S += b, M += b);
  let I = 0, D = 0;
  if (_.length === 0 && k.length > 0)
    T.push({
      kind: "added",
      lines: k,
      oldStart: S,
      newStart: M
    }), I += k.length, M += k.length;
  else if (k.length === 0 && _.length > 0)
    T.push({
      kind: "removed",
      lines: _,
      oldStart: S,
      newStart: M
    }), D += _.length, S += _.length;
  else if (_.length > 0 && k.length > 0) {
    const z = wg(_, k);
    for (const oe of z) {
      const le = oe.value;
      oe.added ? (T.push({ kind: "added", lines: le, oldStart: S, newStart: M }), I += le.length, M += le.length) : oe.removed ? (T.push({ kind: "removed", lines: le, oldStart: S, newStart: M }), D += le.length, S += le.length) : (T.push({ kind: "same", lines: le, oldStart: S, newStart: M }), S += le.length, M += le.length);
    }
  }
  E > 0 && T.push({
    kind: "same",
    lines: f.slice(f.length - E),
    oldStart: S,
    newStart: M
  });
  const G = Tg(T, s);
  return {
    identical: !1,
    tooLarge: !1,
    oldEndsWithNewline: u,
    newEndsWithNewline: d,
    trailingNewlineChanged: x,
    lineEndingOnlyChanged: !1,
    middleLines: m,
    middleChars: w,
    skippedCommonLines: b + E,
    addedCount: I,
    removedCount: D,
    segments: G
  };
}
function Eg(e) {
  return e.lines.map((t, n) => ({
    kind: "context",
    oldLine: e.oldStart + n,
    newLine: e.newStart + n,
    text: t
  }));
}
function Ag(e) {
  const t = [];
  let n = 0;
  for (; n < e.length; ) {
    const s = e[n];
    if (s.kind === "context") {
      t.push({ left: s, right: s }), n++;
      continue;
    }
    if (s.kind === "removed") {
      const r = [];
      for (; n < e.length && e[n].kind === "removed"; )
        r.push(e[n]), n++;
      const l = [];
      for (; n < e.length && e[n].kind === "added"; )
        l.push(e[n]), n++;
      const a = Math.max(r.length, l.length);
      for (let i = 0; i < a; i++)
        t.push({
          left: r[i] ?? null,
          right: l[i] ?? null
        });
      continue;
    }
    t.push({ left: null, right: s }), n++;
  }
  return t;
}
const Rg = { class: "ttpr-diff-shell" }, Ig = { class: "ttpr-diff-bar" }, Mg = { class: "ttpr-diff-selectors" }, $g = { class: "ttpr-diff-select-wrap" }, Lg = { class: "ttpr-dim" }, Pg = ["value"], Og = ["value"], Ng = ["title"], Dg = { class: "ttpr-diff-select-wrap" }, Fg = { class: "ttpr-dim" }, Ug = ["value"], Bg = ["value"], Hg = { class: "ttpr-diff-actions" }, zg = {
  key: 0,
  class: "ttpr-diff-stat-group"
}, Kg = { class: "ttpr-stat-add" }, Vg = { class: "ttpr-stat-del" }, Wg = { class: "ttpr-segmented" }, qg = {
  key: 0,
  class: "ttpr-diff-file-bar"
}, jg = { class: "ttpr-mono" }, Gg = { class: "ttpr-diff-file-right" }, Yg = {
  key: 0,
  class: "ttpr-dim ttpr-small-text"
}, Xg = { class: "ttpr-diff-scroll" }, Qg = {
  key: 0,
  class: "ttpr-empty-state"
}, Jg = {
  key: 1,
  class: "ttpr-empty-state"
}, Zg = {
  key: 2,
  class: "ttpr-empty-state"
}, ev = {
  key: 3,
  class: "ttpr-empty-state"
}, tv = {
  key: 4,
  class: "ttpr-empty-state"
}, nv = {
  key: 5,
  class: "ttpr-empty-state ttpr-error-text"
}, sv = {
  key: 0,
  class: "ttpr-inline-banner is-warning"
}, rv = {
  key: 1,
  class: "ttpr-inline-banner is-added"
}, lv = {
  key: 2,
  class: "ttpr-inline-banner is-deleted"
}, av = {
  key: 3,
  class: "ttpr-inline-banner is-info"
}, iv = {
  key: 4,
  class: "ttpr-inline-banner is-info"
}, ov = {
  key: 5,
  class: "ttpr-empty-state"
}, cv = {
  key: 7,
  class: "ttpr-empty-state"
}, uv = {
  key: 8,
  class: "ttpr-diff-table ttpr-diff-unified"
}, dv = {
  key: 0,
  class: "ttpr-diff-fold"
}, fv = ["onClick"], pv = {
  key: 1,
  class: "ttpr-diff-hunk"
}, hv = { class: "ttpr-ln" }, mv = { class: "ttpr-ln" }, gv = { class: "ttpr-sign" }, vv = { class: "ttpr-code-line" }, bv = {
  key: 9,
  class: "ttpr-diff-table ttpr-diff-split"
}, yv = {
  key: 0,
  class: "ttpr-diff-fold"
}, wv = ["onClick"], kv = {
  key: 1,
  class: "ttpr-diff-hunk"
}, _v = { class: "ttpr-ln" }, xv = { class: "ttpr-sign" }, Sv = { class: "ttpr-code-line" }, Tv = { class: "ttpr-ln" }, Cv = { class: "ttpr-sign" }, Ev = { class: "ttpr-code-line" }, ic = 860, Av = /* @__PURE__ */ ct({
  __name: "DiffViewer",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ ne(/* @__PURE__ */ new Set()), r = /* @__PURE__ */ ne(
      typeof window < "u" ? window.innerWidth <= ic : !1
    ), l = fe(() => t.controller.diffState.value), a = fe(() => l.value.result), i = fe(
      () => r.value ? "unified" : t.controller.diffLayout.value
    ), o = fe(
      () => l.value.basePresence === "unknown" || l.value.targetPresence === "unknown"
    ), u = fe(() => o.value ? !1 : l.value.basePresence === "absent" && l.value.targetPresence === "present" ? !0 : !l.value.baseFile && !!l.value.targetFile), d = fe(() => o.value ? !1 : l.value.basePresence === "present" && l.value.targetPresence === "absent" ? !0 : !!l.value.baseFile && !l.value.targetFile), f = fe(() => {
      const S = a.value;
      return S?.trailingNewlineChanged ? S.newEndsWithNewline && !S.oldEndsWithNewline ? n("diff.trailingNewlineAdded") : !S.newEndsWithNewline && S.oldEndsWithNewline ? n("diff.trailingNewlineRemoved") : null : null;
    }), p = fe(() => l.value.status !== "ready" || !a.value || a.value.tooLarge ? !1 : !a.value.identical || a.value.addedCount > 0 || a.value.removedCount > 0), x = fe(() => {
      const S = a.value;
      if (!S || S.tooLarge) return [];
      const M = s.value, I = i.value === "split";
      return S.segments.map((D) => {
        if (D.kind === "collapsed" && !M.has(D.id))
          return {
            kind: "collapsed",
            id: D.id,
            hiddenCount: D.hiddenCount
          };
        const G = D.kind === "hunk" ? D.rows : Eg(D);
        return {
          kind: "rows",
          id: D.id,
          rows: G,
          splitRows: I ? Ag(G) : []
        };
      });
    });
    Jt(
      () => `${t.controller.compareBaseId.value}::${t.controller.compareTargetId.value}::${t.controller.selectedFilePath.value}`,
      () => {
        s.value = /* @__PURE__ */ new Set();
      }
    );
    function b() {
      r.value = window.innerWidth <= ic;
    }
    el(() => {
      typeof window < "u" && (b(), window.addEventListener("resize", b));
    }), ia(() => {
      typeof window < "u" && window.removeEventListener("resize", b);
    });
    function g(S) {
      const M = n("versions.floor", { n: S.messageIndex }), I = n("versions.swipe", { n: S.swipeIndex });
      return `${M} · ${I} (${zi(S.stateId, 6)})`;
    }
    function E(S) {
      const M = S.target.value || null;
      t.controller.setComparePair(M, t.controller.compareTargetId.value);
    }
    function _(S) {
      const M = S.target.value || null;
      t.controller.setComparePair(t.controller.compareBaseId.value, M);
    }
    function k(S) {
      const M = new Set(s.value);
      M.add(S), s.value = M;
    }
    function m() {
      if (!a.value) return;
      const S = new Set(s.value);
      for (const M of a.value.segments)
        M.kind === "collapsed" && S.add(M.id);
      s.value = S;
    }
    const w = fe(() => a.value ? a.value.segments.some(
      (S) => S.kind === "collapsed" && !s.value.has(S.id)
    ) : !1);
    function T(S) {
      return S === "added" ? "+" : S === "removed" ? "-" : " ";
    }
    return (S, M) => (C(), A("section", Rg, [
      c("div", Ig, [
        c("div", Mg, [
          c("label", $g, [
            c("span", Lg, h(y(n)("diff.baseLabel")), 1),
            c("select", {
              class: "ttpr-select",
              value: e.controller.compareBaseId.value ?? "",
              onChange: E
            }, [
              M[5] || (M[5] = c("option", { value: "" }, "—", -1)),
              (C(!0), A(te, null, Me(e.controller.allVersions.value, (I) => (C(), A("option", {
                key: `base-${I.id}`,
                value: I.id
              }, h(g(I)), 9, Og))), 128))
            ], 40, Pg)
          ]),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn",
            title: y(n)("diff.swap"),
            onClick: M[0] || (M[0] = (I) => e.controller.swapCompareVersions())
          }, [
            ce(ve, {
              name: "swap",
              size: 12
            }),
            c("span", null, h(y(n)("diff.swap")), 1)
          ], 8, Ng),
          c("label", Dg, [
            c("span", Fg, h(y(n)("diff.targetLabel")), 1),
            c("select", {
              class: "ttpr-select",
              value: e.controller.compareTargetId.value ?? "",
              onChange: _
            }, [
              M[6] || (M[6] = c("option", { value: "" }, "—", -1)),
              (C(!0), A(te, null, Me(e.controller.allVersions.value, (I) => (C(), A("option", {
                key: `target-${I.id}`,
                value: I.id
              }, h(g(I)), 9, Bg))), 128))
            ], 40, Ug)
          ])
        ]),
        c("div", Hg, [
          p.value && a.value ? (C(), A("span", zg, [
            c("span", Kg, h(y(n)("diff.addedLines", { n: a.value.addedCount })), 1),
            c("span", Vg, h(y(n)("diff.removedLines", { n: a.value.removedCount })), 1)
          ])) : Q("", !0),
          c("div", Wg, [
            c("button", {
              type: "button",
              class: pe(["ttpr-seg-btn", { "is-active": i.value === "unified" }]),
              onClick: M[1] || (M[1] = (I) => e.controller.setDiffLayout("unified"))
            }, h(y(n)("diff.unified")), 3),
            r.value ? Q("", !0) : (C(), A("button", {
              key: 0,
              type: "button",
              class: pe(["ttpr-seg-btn ttpr-split-toggle", { "is-active": i.value === "split" }]),
              onClick: M[2] || (M[2] = (I) => e.controller.setDiffLayout("split"))
            }, h(y(n)("diff.split")), 3))
          ]),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn",
            onClick: M[3] || (M[3] = (I) => e.controller.exitCompareMode())
          }, h(y(n)("diff.backToRead")), 1)
        ])
      ]),
      e.controller.selectedFilePath.value ? (C(), A("div", qg, [
        c("span", jg, h(e.controller.selectedFilePath.value), 1),
        c("div", Gg, [
          a.value && a.value.skippedCommonLines > 50 && !a.value.identical ? (C(), A("span", Yg, h(y(n)("diff.fastPathHint", { n: a.value.skippedCommonLines })), 1)) : Q("", !0),
          w.value ? (C(), A("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: m
          }, h(y(n)("diff.expandAllHidden")), 1)) : Q("", !0)
        ])
      ])) : Q("", !0),
      c("div", Xg, [
        l.value.status === "idle" ? (C(), A("div", Qg, h(y(n)("diff.selectFile")), 1)) : l.value.status === "need_pair" ? (C(), A("div", Jg, h(y(n)("diff.selectTwoVersions")), 1)) : l.value.status === "loading" ? (C(), A("div", Zg, h(y(n)("app.loading")), 1)) : l.value.status === "unavailable" ? (C(), A("div", ev, h(y(n)("diff.contentUnavailable")), 1)) : l.value.status === "both_missing" ? (C(), A("div", tv, h(y(n)("diff.bothMissing")), 1)) : l.value.status === "error" ? (C(), A("div", nv, h(y(n)("reader.readError", { message: l.value.errorMessage ?? "" })), 1)) : l.value.status === "ready" && a.value ? (C(), A(te, { key: 6 }, [
          o.value ? (C(), A("div", sv, h(y(n)("diff.unknownPresence")), 1)) : u.value ? (C(), A("div", rv, h(y(n)("diff.fileAddedOnly")), 1)) : d.value ? (C(), A("div", lv, h(y(n)("diff.fileDeletedOnly")), 1)) : Q("", !0),
          a.value.lineEndingOnlyChanged ? (C(), A("div", av, h(y(n)("diff.lineEndingOnly")), 1)) : Q("", !0),
          f.value ? (C(), A("div", iv, h(f.value), 1)) : Q("", !0),
          a.value.tooLarge ? (C(), A("div", ov, [
            c("p", null, h(y(n)("diff.tooLargeNotice", {
              lines: a.value.middleLines,
              kb: Math.max(1, Math.round(a.value.middleChars / 1024))
            })), 1),
            c("button", {
              type: "button",
              class: "ttpr-btn",
              onClick: M[4] || (M[4] = (I) => e.controller.forceComputeDiff())
            }, h(y(n)("diff.diffForce")), 1)
          ])) : (u.value || d.value || o.value && (!l.value.baseFile || !l.value.targetFile) || a.value.lineEndingOnlyChanged || f.value) && x.value.length === 0 ? (C(), A(te, { key: 6 }, [], 64)) : a.value.identical ? (C(), A("div", cv, h(y(n)("diff.identical")), 1)) : i.value === "unified" ? (C(), A("div", uv, [
            (C(!0), A(te, null, Me(x.value, (I) => (C(), A(te, {
              key: I.id
            }, [
              I.kind === "collapsed" ? (C(), A("div", dv, [
                c("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (D) => k(I.id)
                }, h(y(n)("diff.expandHidden", { n: I.hiddenCount })), 9, fv)
              ])) : (C(), A("div", pv, [
                (C(!0), A(te, null, Me(I.rows, (D, G) => (C(), A("div", {
                  key: `${I.id}-${G}`,
                  class: pe(["ttpr-diff-row", `is-${D.kind}`])
                }, [
                  c("span", hv, h(D.oldLine ?? ""), 1),
                  c("span", mv, h(D.newLine ?? ""), 1),
                  c("span", gv, h(T(D.kind)), 1),
                  c("span", vv, [
                    D.inlineTokens ? (C(!0), A(te, { key: 0 }, Me(D.inlineTokens, (z, oe) => (C(), A("span", {
                      key: oe,
                      class: pe(z.kind !== "same" ? `ttpr-tok-${z.kind}` : "")
                    }, h(z.text), 3))), 128)) : (C(), A(te, { key: 1 }, [
                      Hn(h(D.text), 1)
                    ], 64))
                  ])
                ], 2))), 128))
              ]))
            ], 64))), 128))
          ])) : (C(), A("div", bv, [
            (C(!0), A(te, null, Me(x.value, (I) => (C(), A(te, {
              key: I.id
            }, [
              I.kind === "collapsed" ? (C(), A("div", yv, [
                c("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (D) => k(I.id)
                }, h(y(n)("diff.expandHidden", { n: I.hiddenCount })), 9, wv)
              ])) : (C(), A("div", kv, [
                (C(!0), A(te, null, Me(I.splitRows, (D, G) => (C(), A("div", {
                  key: `${I.id}-sp-${G}`,
                  class: "ttpr-split-row"
                }, [
                  c("div", {
                    class: pe(["ttpr-split-cell", D.left ? `is-${D.left.kind}` : "is-empty"])
                  }, [
                    c("span", _v, h(D.left?.oldLine ?? ""), 1),
                    c("span", xv, h(D.left ? T(D.left.kind) : ""), 1),
                    c("span", Sv, [
                      D.left?.inlineTokens ? (C(!0), A(te, { key: 0 }, Me(D.left.inlineTokens, (z, oe) => (C(), A("span", {
                        key: oe,
                        class: pe(z.kind !== "same" ? `ttpr-tok-${z.kind}` : "")
                      }, h(z.text), 3))), 128)) : (C(), A(te, { key: 1 }, [
                        Hn(h(D.left?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2),
                  c("div", {
                    class: pe(["ttpr-split-cell", D.right ? `is-${D.right.kind}` : "is-empty"])
                  }, [
                    c("span", Tv, h(D.right?.newLine ?? ""), 1),
                    c("span", Cv, h(D.right ? T(D.right.kind) : ""), 1),
                    c("span", Ev, [
                      D.right?.inlineTokens ? (C(!0), A(te, { key: 0 }, Me(D.right.inlineTokens, (z, oe) => (C(), A("span", {
                        key: oe,
                        class: pe(z.kind !== "same" ? `ttpr-tok-${z.kind}` : "")
                      }, h(z.text), 3))), 128)) : (C(), A(te, { key: 1 }, [
                        Hn(h(D.right?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2)
                ]))), 128))
              ]))
            ], 64))), 128))
          ]))
        ], 64)) : Q("", !0)
      ])
    ]));
  }
});
function Ki() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null
  };
}
var Ms = Ki();
function $d(e) {
  Ms = e;
}
var Br = { exec: () => null };
function De(e, t = "") {
  let n = typeof e == "string" ? e : e.source;
  const s = {
    replace: (r, l) => {
      let a = typeof l == "string" ? l : l.source;
      return a = a.replace(Et.caret, "$1"), n = n.replace(r, a), s;
    },
    getRegex: () => new RegExp(n, t)
  };
  return s;
}
var Et = {
  codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
  outputLinkReplace: /\\([\[\]])/g,
  indentCodeCompensation: /^(\s+)(?:```)/,
  beginningSpace: /^\s+/,
  endingHash: /#$/,
  startingSpaceChar: /^ /,
  endingSpaceChar: / $/,
  nonSpaceChar: /[^ ]/,
  newLineCharGlobal: /\n/g,
  tabCharGlobal: /\t/g,
  multipleSpaceGlobal: /\s+/g,
  blankLine: /^[ \t]*$/,
  doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
  blockquoteStart: /^ {0,3}>/,
  blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
  blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
  listReplaceTabs: /^\t+/,
  listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
  listIsTask: /^\[[ xX]\] /,
  listReplaceTask: /^\[[ xX]\] +/,
  anyLine: /\n.*\n/,
  hrefBrackets: /^<(.*)>$/,
  tableDelimiter: /[:|]/,
  tableAlignChars: /^\||\| *$/g,
  tableRowBlankLine: /\n[ \t]*$/,
  tableAlignRight: /^ *-+: *$/,
  tableAlignCenter: /^ *:-+: *$/,
  tableAlignLeft: /^ *:-+ *$/,
  startATag: /^<a /i,
  endATag: /^<\/a>/i,
  startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
  endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
  startAngleBracket: /^</,
  endAngleBracket: />$/,
  pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
  unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
  escapeTest: /[&<>"']/,
  escapeReplace: /[&<>"']/g,
  escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
  escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
  unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,
  caret: /(^|[^\[])\^/g,
  percentDecode: /%25/g,
  findPipe: /\|/g,
  splitPipe: / \|/,
  slashPipe: /\\\|/g,
  carriageReturn: /\r\n|\r/g,
  spaceLine: /^ +$/gm,
  notSpaceStart: /^\S*/,
  endingNewline: /\n$/,
  listItemRegex: (e) => new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
  nextBulletRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
  hrRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
  fencesBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
  headingBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
  htmlBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
}, Rv = /^(?:[ \t]*(?:\n|$))+/, Iv = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, Mv = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, nl = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, $v = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Vi = /(?:[*+-]|\d{1,9}[.)])/, Ld = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, Pd = De(Ld).replace(/bull/g, Vi).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), Lv = De(Ld).replace(/bull/g, Vi).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Wi = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, Pv = /^[^\n]+/, qi = /(?!\s*\])(?:\\.|[^\[\]\\])+/, Ov = De(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", qi).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), Nv = De(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Vi).getRegex(), da = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", ji = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, Dv = De(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", ji).replace("tag", da).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Od = De(Wi).replace("hr", nl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", da).getRegex(), Fv = De(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Od).getRegex(), Gi = {
  blockquote: Fv,
  code: Iv,
  def: Ov,
  fences: Mv,
  heading: $v,
  hr: nl,
  html: Dv,
  lheading: Pd,
  list: Nv,
  newline: Rv,
  paragraph: Od,
  table: Br,
  text: Pv
}, oc = De(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", nl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", da).getRegex(), Uv = {
  ...Gi,
  lheading: Lv,
  table: oc,
  paragraph: De(Wi).replace("hr", nl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", oc).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", da).getRegex()
}, Bv = {
  ...Gi,
  html: De(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", ji).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: Br,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: De(Wi).replace("hr", nl).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", Pd).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Hv = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, zv = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Nd = /^( {2,}|\\)\n(?!\s*$)/, Kv = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, fa = /[\p{P}\p{S}]/u, Yi = /[\s\p{P}\p{S}]/u, Dd = /[^\s\p{P}\p{S}]/u, Vv = De(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Yi).getRegex(), Fd = /(?!~)[\p{P}\p{S}]/u, Wv = /(?!~)[\s\p{P}\p{S}]/u, qv = /(?:[^\s\p{P}\p{S}]|~)/u, jv = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, Ud = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Gv = De(Ud, "u").replace(/punct/g, fa).getRegex(), Yv = De(Ud, "u").replace(/punct/g, Fd).getRegex(), Bd = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", Xv = De(Bd, "gu").replace(/notPunctSpace/g, Dd).replace(/punctSpace/g, Yi).replace(/punct/g, fa).getRegex(), Qv = De(Bd, "gu").replace(/notPunctSpace/g, qv).replace(/punctSpace/g, Wv).replace(/punct/g, Fd).getRegex(), Jv = De(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, Dd).replace(/punctSpace/g, Yi).replace(/punct/g, fa).getRegex(), Zv = De(/\\(punct)/, "gu").replace(/punct/g, fa).getRegex(), eb = De(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), tb = De(ji).replace("(?:-->|$)", "-->").getRegex(), nb = De(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", tb).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Vl = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, sb = De(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", Vl).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Hd = De(/^!?\[(label)\]\[(ref)\]/).replace("label", Vl).replace("ref", qi).getRegex(), zd = De(/^!?\[(ref)\](?:\[\])?/).replace("ref", qi).getRegex(), rb = De("reflink|nolink(?!\\()", "g").replace("reflink", Hd).replace("nolink", zd).getRegex(), Xi = {
  _backpedal: Br,
  // only used for GFM url
  anyPunctuation: Zv,
  autolink: eb,
  blockSkip: jv,
  br: Nd,
  code: zv,
  del: Br,
  emStrongLDelim: Gv,
  emStrongRDelimAst: Xv,
  emStrongRDelimUnd: Jv,
  escape: Hv,
  link: sb,
  nolink: zd,
  punctuation: Vv,
  reflink: Hd,
  reflinkSearch: rb,
  tag: nb,
  text: Kv,
  url: Br
}, lb = {
  ...Xi,
  link: De(/^!?\[(label)\]\((.*?)\)/).replace("label", Vl).getRegex(),
  reflink: De(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Vl).getRegex()
}, pi = {
  ...Xi,
  emStrongRDelimAst: Qv,
  emStrongLDelim: Yv,
  url: De(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, ab = {
  ...pi,
  br: De(Nd).replace("{2,}", "*").getRegex(),
  text: De(pi.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, Tl = {
  normal: Gi,
  gfm: Uv,
  pedantic: Bv
}, vr = {
  normal: Xi,
  gfm: pi,
  breaks: ab,
  pedantic: lb
}, ib = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, cc = (e) => ib[e];
function vn(e, t) {
  if (t) {
    if (Et.escapeTest.test(e))
      return e.replace(Et.escapeReplace, cc);
  } else if (Et.escapeTestNoEncode.test(e))
    return e.replace(Et.escapeReplaceNoEncode, cc);
  return e;
}
function uc(e) {
  try {
    e = encodeURI(e).replace(Et.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function dc(e, t) {
  const n = e.replace(Et.findPipe, (l, a, i) => {
    let o = !1, u = a;
    for (; --u >= 0 && i[u] === "\\"; ) o = !o;
    return o ? "|" : " |";
  }), s = n.split(Et.splitPipe);
  let r = 0;
  if (s[0].trim() || s.shift(), s.length > 0 && !s.at(-1)?.trim() && s.pop(), t)
    if (s.length > t)
      s.splice(t);
    else
      for (; s.length < t; ) s.push("");
  for (; r < s.length; r++)
    s[r] = s[r].trim().replace(Et.slashPipe, "|");
  return s;
}
function br(e, t, n) {
  const s = e.length;
  if (s === 0)
    return "";
  let r = 0;
  for (; r < s && e.charAt(s - r - 1) === t; )
    r++;
  return e.slice(0, s - r);
}
function ob(e, t) {
  if (e.indexOf(t[1]) === -1)
    return -1;
  let n = 0;
  for (let s = 0; s < e.length; s++)
    if (e[s] === "\\")
      s++;
    else if (e[s] === t[0])
      n++;
    else if (e[s] === t[1] && (n--, n < 0))
      return s;
  return n > 0 ? -2 : -1;
}
function fc(e, t, n, s, r) {
  const l = t.href, a = t.title || null, i = e[1].replace(r.other.outputLinkReplace, "$1");
  s.state.inLink = !0;
  const o = {
    type: e[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: l,
    title: a,
    text: i,
    tokens: s.inlineTokens(i)
  };
  return s.state.inLink = !1, o;
}
function cb(e, t, n) {
  const s = e.match(n.other.indentCodeCompensation);
  if (s === null)
    return t;
  const r = s[1];
  return t.split(`
`).map((l) => {
    const a = l.match(n.other.beginningSpace);
    if (a === null)
      return l;
    const [i] = a;
    return i.length >= r.length ? l.slice(r.length) : l;
  }).join(`
`);
}
var Wl = class {
  options;
  rules;
  // set by the lexer
  lexer;
  // set by the lexer
  constructor(e) {
    this.options = e || Ms;
  }
  space(e) {
    const t = this.rules.block.newline.exec(e);
    if (t && t[0].length > 0)
      return {
        type: "space",
        raw: t[0]
      };
  }
  code(e) {
    const t = this.rules.block.code.exec(e);
    if (t) {
      const n = t[0].replace(this.rules.other.codeRemoveIndent, "");
      return {
        type: "code",
        raw: t[0],
        codeBlockStyle: "indented",
        text: this.options.pedantic ? n : br(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], s = cb(n, t[3] || "", this.rules);
      return {
        type: "code",
        raw: n,
        lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
        text: s
      };
    }
  }
  heading(e) {
    const t = this.rules.block.heading.exec(e);
    if (t) {
      let n = t[2].trim();
      if (this.rules.other.endingHash.test(n)) {
        const s = br(n, "#");
        (this.options.pedantic || !s || this.rules.other.endingSpaceChar.test(s)) && (n = s.trim());
      }
      return {
        type: "heading",
        raw: t[0],
        depth: t[1].length,
        text: n,
        tokens: this.lexer.inline(n)
      };
    }
  }
  hr(e) {
    const t = this.rules.block.hr.exec(e);
    if (t)
      return {
        type: "hr",
        raw: br(t[0], `
`)
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = br(t[0], `
`).split(`
`), s = "", r = "";
      const l = [];
      for (; n.length > 0; ) {
        let a = !1;
        const i = [];
        let o;
        for (o = 0; o < n.length; o++)
          if (this.rules.other.blockquoteStart.test(n[o]))
            i.push(n[o]), a = !0;
          else if (!a)
            i.push(n[o]);
          else
            break;
        n = n.slice(o);
        const u = i.join(`
`), d = u.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        s = s ? `${s}
${u}` : u, r = r ? `${r}
${d}` : d;
        const f = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(d, l, !0), this.lexer.state.top = f, n.length === 0)
          break;
        const p = l.at(-1);
        if (p?.type === "code")
          break;
        if (p?.type === "blockquote") {
          const x = p, b = x.raw + `
` + n.join(`
`), g = this.blockquote(b);
          l[l.length - 1] = g, s = s.substring(0, s.length - x.raw.length) + g.raw, r = r.substring(0, r.length - x.text.length) + g.text;
          break;
        } else if (p?.type === "list") {
          const x = p, b = x.raw + `
` + n.join(`
`), g = this.list(b);
          l[l.length - 1] = g, s = s.substring(0, s.length - p.raw.length) + g.raw, r = r.substring(0, r.length - x.raw.length) + g.raw, n = b.substring(l.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: s,
        tokens: l,
        text: r
      };
    }
  }
  list(e) {
    let t = this.rules.block.list.exec(e);
    if (t) {
      let n = t[1].trim();
      const s = n.length > 1, r = {
        type: "list",
        raw: "",
        ordered: s,
        start: s ? +n.slice(0, -1) : "",
        loose: !1,
        items: []
      };
      n = s ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = s ? n : "[*+-]");
      const l = this.rules.other.listItemRegex(n);
      let a = !1;
      for (; e; ) {
        let o = !1, u = "", d = "";
        if (!(t = l.exec(e)) || this.rules.block.hr.test(e))
          break;
        u = t[0], e = e.substring(u.length);
        let f = t[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (_) => " ".repeat(3 * _.length)), p = e.split(`
`, 1)[0], x = !f.trim(), b = 0;
        if (this.options.pedantic ? (b = 2, d = f.trimStart()) : x ? b = t[1].length + 1 : (b = t[2].search(this.rules.other.nonSpaceChar), b = b > 4 ? 1 : b, d = f.slice(b), b += t[1].length), x && this.rules.other.blankLine.test(p) && (u += p + `
`, e = e.substring(p.length + 1), o = !0), !o) {
          const _ = this.rules.other.nextBulletRegex(b), k = this.rules.other.hrRegex(b), m = this.rules.other.fencesBeginRegex(b), w = this.rules.other.headingBeginRegex(b), T = this.rules.other.htmlBeginRegex(b);
          for (; e; ) {
            const S = e.split(`
`, 1)[0];
            let M;
            if (p = S, this.options.pedantic ? (p = p.replace(this.rules.other.listReplaceNesting, "  "), M = p) : M = p.replace(this.rules.other.tabCharGlobal, "    "), m.test(p) || w.test(p) || T.test(p) || _.test(p) || k.test(p))
              break;
            if (M.search(this.rules.other.nonSpaceChar) >= b || !p.trim())
              d += `
` + M.slice(b);
            else {
              if (x || f.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || m.test(f) || w.test(f) || k.test(f))
                break;
              d += `
` + p;
            }
            !x && !p.trim() && (x = !0), u += S + `
`, e = e.substring(S.length + 1), f = M.slice(b);
          }
        }
        r.loose || (a ? r.loose = !0 : this.rules.other.doubleBlankLine.test(u) && (a = !0));
        let g = null, E;
        this.options.gfm && (g = this.rules.other.listIsTask.exec(d), g && (E = g[0] !== "[ ] ", d = d.replace(this.rules.other.listReplaceTask, ""))), r.items.push({
          type: "list_item",
          raw: u,
          task: !!g,
          checked: E,
          loose: !1,
          text: d,
          tokens: []
        }), r.raw += u;
      }
      const i = r.items.at(-1);
      if (i)
        i.raw = i.raw.trimEnd(), i.text = i.text.trimEnd();
      else
        return;
      r.raw = r.raw.trimEnd();
      for (let o = 0; o < r.items.length; o++)
        if (this.lexer.state.top = !1, r.items[o].tokens = this.lexer.blockTokens(r.items[o].text, []), !r.loose) {
          const u = r.items[o].tokens.filter((f) => f.type === "space"), d = u.length > 0 && u.some((f) => this.rules.other.anyLine.test(f.raw));
          r.loose = d;
        }
      if (r.loose)
        for (let o = 0; o < r.items.length; o++)
          r.items[o].loose = !0;
      return r;
    }
  }
  html(e) {
    const t = this.rules.block.html.exec(e);
    if (t)
      return {
        type: "html",
        block: !0,
        raw: t[0],
        pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
        text: t[0]
      };
  }
  def(e) {
    const t = this.rules.block.def.exec(e);
    if (t) {
      const n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), s = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
      return {
        type: "def",
        tag: n,
        raw: t[0],
        href: s,
        title: r
      };
    }
  }
  table(e) {
    const t = this.rules.block.table.exec(e);
    if (!t || !this.rules.other.tableDelimiter.test(t[2]))
      return;
    const n = dc(t[1]), s = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), r = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], l = {
      type: "table",
      raw: t[0],
      header: [],
      align: [],
      rows: []
    };
    if (n.length === s.length) {
      for (const a of s)
        this.rules.other.tableAlignRight.test(a) ? l.align.push("right") : this.rules.other.tableAlignCenter.test(a) ? l.align.push("center") : this.rules.other.tableAlignLeft.test(a) ? l.align.push("left") : l.align.push(null);
      for (let a = 0; a < n.length; a++)
        l.header.push({
          text: n[a],
          tokens: this.lexer.inline(n[a]),
          header: !0,
          align: l.align[a]
        });
      for (const a of r)
        l.rows.push(dc(a, l.header.length).map((i, o) => ({
          text: i,
          tokens: this.lexer.inline(i),
          header: !1,
          align: l.align[o]
        })));
      return l;
    }
  }
  lheading(e) {
    const t = this.rules.block.lheading.exec(e);
    if (t)
      return {
        type: "heading",
        raw: t[0],
        depth: t[2].charAt(0) === "=" ? 1 : 2,
        text: t[1],
        tokens: this.lexer.inline(t[1])
      };
  }
  paragraph(e) {
    const t = this.rules.block.paragraph.exec(e);
    if (t) {
      const n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
      return {
        type: "paragraph",
        raw: t[0],
        text: n,
        tokens: this.lexer.inline(n)
      };
    }
  }
  text(e) {
    const t = this.rules.block.text.exec(e);
    if (t)
      return {
        type: "text",
        raw: t[0],
        text: t[0],
        tokens: this.lexer.inline(t[0])
      };
  }
  escape(e) {
    const t = this.rules.inline.escape.exec(e);
    if (t)
      return {
        type: "escape",
        raw: t[0],
        text: t[1]
      };
  }
  tag(e) {
    const t = this.rules.inline.tag.exec(e);
    if (t)
      return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
        type: "html",
        raw: t[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: !1,
        text: t[0]
      };
  }
  link(e) {
    const t = this.rules.inline.link.exec(e);
    if (t) {
      const n = t[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(n)) {
        if (!this.rules.other.endAngleBracket.test(n))
          return;
        const l = br(n.slice(0, -1), "\\");
        if ((n.length - l.length) % 2 === 0)
          return;
      } else {
        const l = ob(t[2], "()");
        if (l === -2)
          return;
        if (l > -1) {
          const i = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + l;
          t[2] = t[2].substring(0, l), t[0] = t[0].substring(0, i).trim(), t[3] = "";
        }
      }
      let s = t[2], r = "";
      if (this.options.pedantic) {
        const l = this.rules.other.pedanticHrefTitle.exec(s);
        l && (s = l[1], r = l[3]);
      } else
        r = t[3] ? t[3].slice(1, -1) : "";
      return s = s.trim(), this.rules.other.startAngleBracket.test(s) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? s = s.slice(1) : s = s.slice(1, -1)), fc(t, {
        href: s && s.replace(this.rules.inline.anyPunctuation, "$1"),
        title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
      }, t[0], this.lexer, this.rules);
    }
  }
  reflink(e, t) {
    let n;
    if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
      const s = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "), r = t[s.toLowerCase()];
      if (!r) {
        const l = n[0].charAt(0);
        return {
          type: "text",
          raw: l,
          text: l
        };
      }
      return fc(n, r, n[0], this.lexer, this.rules);
    }
  }
  emStrong(e, t, n = "") {
    let s = this.rules.inline.emStrongLDelim.exec(e);
    if (!s || s[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
    if (!(s[1] || s[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      const l = [...s[0]].length - 1;
      let a, i, o = l, u = 0;
      const d = s[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (d.lastIndex = 0, t = t.slice(-1 * e.length + l); (s = d.exec(t)) != null; ) {
        if (a = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !a) continue;
        if (i = [...a].length, s[3] || s[4]) {
          o += i;
          continue;
        } else if ((s[5] || s[6]) && l % 3 && !((l + i) % 3)) {
          u += i;
          continue;
        }
        if (o -= i, o > 0) continue;
        i = Math.min(i, i + o + u);
        const f = [...s[0]][0].length, p = e.slice(0, l + s.index + f + i);
        if (Math.min(l, i) % 2) {
          const b = p.slice(1, -1);
          return {
            type: "em",
            raw: p,
            text: b,
            tokens: this.lexer.inlineTokens(b)
          };
        }
        const x = p.slice(2, -2);
        return {
          type: "strong",
          raw: p,
          text: x,
          tokens: this.lexer.inlineTokens(x)
        };
      }
    }
  }
  codespan(e) {
    const t = this.rules.inline.code.exec(e);
    if (t) {
      let n = t[2].replace(this.rules.other.newLineCharGlobal, " ");
      const s = this.rules.other.nonSpaceChar.test(n), r = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
      return s && r && (n = n.substring(1, n.length - 1)), {
        type: "codespan",
        raw: t[0],
        text: n
      };
    }
  }
  br(e) {
    const t = this.rules.inline.br.exec(e);
    if (t)
      return {
        type: "br",
        raw: t[0]
      };
  }
  del(e) {
    const t = this.rules.inline.del.exec(e);
    if (t)
      return {
        type: "del",
        raw: t[0],
        text: t[2],
        tokens: this.lexer.inlineTokens(t[2])
      };
  }
  autolink(e) {
    const t = this.rules.inline.autolink.exec(e);
    if (t) {
      let n, s;
      return t[2] === "@" ? (n = t[1], s = "mailto:" + n) : (n = t[1], s = n), {
        type: "link",
        raw: t[0],
        text: n,
        href: s,
        tokens: [
          {
            type: "text",
            raw: n,
            text: n
          }
        ]
      };
    }
  }
  url(e) {
    let t;
    if (t = this.rules.inline.url.exec(e)) {
      let n, s;
      if (t[2] === "@")
        n = t[0], s = "mailto:" + n;
      else {
        let r;
        do
          r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
        while (r !== t[0]);
        n = t[0], t[1] === "www." ? s = "http://" + t[0] : s = t[0];
      }
      return {
        type: "link",
        raw: t[0],
        text: n,
        href: s,
        tokens: [
          {
            type: "text",
            raw: n,
            text: n
          }
        ]
      };
    }
  }
  inlineText(e) {
    const t = this.rules.inline.text.exec(e);
    if (t) {
      const n = this.lexer.state.inRawBlock;
      return {
        type: "text",
        raw: t[0],
        text: t[0],
        escaped: n
      };
    }
  }
}, zn = class hi {
  tokens;
  options;
  state;
  tokenizer;
  inlineQueue;
  constructor(t) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || Ms, this.options.tokenizer = this.options.tokenizer || new Wl(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: Et,
      block: Tl.normal,
      inline: vr.normal
    };
    this.options.pedantic ? (n.block = Tl.pedantic, n.inline = vr.pedantic) : this.options.gfm && (n.block = Tl.gfm, this.options.breaks ? n.inline = vr.breaks : n.inline = vr.gfm), this.tokenizer.rules = n;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: Tl,
      inline: vr
    };
  }
  /**
   * Static Lex Method
   */
  static lex(t, n) {
    return new hi(n).lex(t);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(t, n) {
    return new hi(n).inlineTokens(t);
  }
  /**
   * Preprocessing
   */
  lex(t) {
    t = t.replace(Et.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let n = 0; n < this.inlineQueue.length; n++) {
      const s = this.inlineQueue[n];
      this.inlineTokens(s.src, s.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, n = [], s = !1) {
    for (this.options.pedantic && (t = t.replace(Et.tabCharGlobal, "    ").replace(Et.spaceLine, "")); t; ) {
      let r;
      if (this.options.extensions?.block?.some((a) => (r = a.call({ lexer: this }, t, n)) ? (t = t.substring(r.raw.length), n.push(r), !0) : !1))
        continue;
      if (r = this.tokenizer.space(t)) {
        t = t.substring(r.raw.length);
        const a = n.at(-1);
        r.raw.length === 1 && a !== void 0 ? a.raw += `
` : n.push(r);
        continue;
      }
      if (r = this.tokenizer.code(t)) {
        t = t.substring(r.raw.length);
        const a = n.at(-1);
        a?.type === "paragraph" || a?.type === "text" ? (a.raw += `
` + r.raw, a.text += `
` + r.text, this.inlineQueue.at(-1).src = a.text) : n.push(r);
        continue;
      }
      if (r = this.tokenizer.fences(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.heading(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.hr(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.blockquote(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.list(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.html(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.def(t)) {
        t = t.substring(r.raw.length);
        const a = n.at(-1);
        a?.type === "paragraph" || a?.type === "text" ? (a.raw += `
` + r.raw, a.text += `
` + r.raw, this.inlineQueue.at(-1).src = a.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
          href: r.href,
          title: r.title
        });
        continue;
      }
      if (r = this.tokenizer.table(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.lheading(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      let l = t;
      if (this.options.extensions?.startBlock) {
        let a = 1 / 0;
        const i = t.slice(1);
        let o;
        this.options.extensions.startBlock.forEach((u) => {
          o = u.call({ lexer: this }, i), typeof o == "number" && o >= 0 && (a = Math.min(a, o));
        }), a < 1 / 0 && a >= 0 && (l = t.substring(0, a + 1));
      }
      if (this.state.top && (r = this.tokenizer.paragraph(l))) {
        const a = n.at(-1);
        s && a?.type === "paragraph" ? (a.raw += `
` + r.raw, a.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : n.push(r), s = l.length !== t.length, t = t.substring(r.raw.length);
        continue;
      }
      if (r = this.tokenizer.text(t)) {
        t = t.substring(r.raw.length);
        const a = n.at(-1);
        a?.type === "text" ? (a.raw += `
` + r.raw, a.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : n.push(r);
        continue;
      }
      if (t) {
        const a = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(a);
          break;
        } else
          throw new Error(a);
      }
    }
    return this.state.top = !0, n;
  }
  inline(t, n = []) {
    return this.inlineQueue.push({ src: t, tokens: n }), n;
  }
  /**
   * Lexing/Compiling
   */
  inlineTokens(t, n = []) {
    let s = t, r = null;
    if (this.tokens.links) {
      const i = Object.keys(this.tokens.links);
      if (i.length > 0)
        for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(s)) != null; )
          i.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (s = s.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + s.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(s)) != null; )
      s = s.slice(0, r.index) + "++" + s.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    for (; (r = this.tokenizer.rules.inline.blockSkip.exec(s)) != null; )
      s = s.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + s.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    let l = !1, a = "";
    for (; t; ) {
      l || (a = ""), l = !1;
      let i;
      if (this.options.extensions?.inline?.some((u) => (i = u.call({ lexer: this }, t, n)) ? (t = t.substring(i.raw.length), n.push(i), !0) : !1))
        continue;
      if (i = this.tokenizer.escape(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.tag(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.link(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.reflink(t, this.tokens.links)) {
        t = t.substring(i.raw.length);
        const u = n.at(-1);
        i.type === "text" && u?.type === "text" ? (u.raw += i.raw, u.text += i.text) : n.push(i);
        continue;
      }
      if (i = this.tokenizer.emStrong(t, s, a)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.codespan(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.br(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.del(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.autolink(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (!this.state.inLink && (i = this.tokenizer.url(t))) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      let o = t;
      if (this.options.extensions?.startInline) {
        let u = 1 / 0;
        const d = t.slice(1);
        let f;
        this.options.extensions.startInline.forEach((p) => {
          f = p.call({ lexer: this }, d), typeof f == "number" && f >= 0 && (u = Math.min(u, f));
        }), u < 1 / 0 && u >= 0 && (o = t.substring(0, u + 1));
      }
      if (i = this.tokenizer.inlineText(o)) {
        t = t.substring(i.raw.length), i.raw.slice(-1) !== "_" && (a = i.raw.slice(-1)), l = !0;
        const u = n.at(-1);
        u?.type === "text" ? (u.raw += i.raw, u.text += i.text) : n.push(i);
        continue;
      }
      if (t) {
        const u = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(u);
          break;
        } else
          throw new Error(u);
      }
    }
    return n;
  }
}, ql = class {
  options;
  parser;
  // set by the parser
  constructor(e) {
    this.options = e || Ms;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    const s = (t || "").match(Et.notSpaceStart)?.[0], r = e.replace(Et.endingNewline, "") + `
`;
    return s ? '<pre><code class="language-' + vn(s) + '">' + (n ? r : vn(r, !0)) + `</code></pre>
` : "<pre><code>" + (n ? r : vn(r, !0)) + `</code></pre>
`;
  }
  blockquote({ tokens: e }) {
    return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
  }
  html({ text: e }) {
    return e;
  }
  heading({ tokens: e, depth: t }) {
    return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
  }
  hr(e) {
    return `<hr>
`;
  }
  list(e) {
    const t = e.ordered, n = e.start;
    let s = "";
    for (let a = 0; a < e.items.length; a++) {
      const i = e.items[a];
      s += this.listitem(i);
    }
    const r = t ? "ol" : "ul", l = t && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + r + l + `>
` + s + "</" + r + `>
`;
  }
  listitem(e) {
    let t = "";
    if (e.task) {
      const n = this.checkbox({ checked: !!e.checked });
      e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + vn(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
        type: "text",
        raw: n + " ",
        text: n + " ",
        escaped: !0
      }) : t += n + " ";
    }
    return t += this.parser.parse(e.tokens, !!e.loose), `<li>${t}</li>
`;
  }
  checkbox({ checked: e }) {
    return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
  }
  paragraph({ tokens: e }) {
    return `<p>${this.parser.parseInline(e)}</p>
`;
  }
  table(e) {
    let t = "", n = "";
    for (let r = 0; r < e.header.length; r++)
      n += this.tablecell(e.header[r]);
    t += this.tablerow({ text: n });
    let s = "";
    for (let r = 0; r < e.rows.length; r++) {
      const l = e.rows[r];
      n = "";
      for (let a = 0; a < l.length; a++)
        n += this.tablecell(l[a]);
      s += this.tablerow({ text: n });
    }
    return s && (s = `<tbody>${s}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + s + `</table>
`;
  }
  tablerow({ text: e }) {
    return `<tr>
${e}</tr>
`;
  }
  tablecell(e) {
    const t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
    return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
  }
  /**
   * span level renderer
   */
  strong({ tokens: e }) {
    return `<strong>${this.parser.parseInline(e)}</strong>`;
  }
  em({ tokens: e }) {
    return `<em>${this.parser.parseInline(e)}</em>`;
  }
  codespan({ text: e }) {
    return `<code>${vn(e, !0)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: t, tokens: n }) {
    const s = this.parser.parseInline(n), r = uc(e);
    if (r === null)
      return s;
    e = r;
    let l = '<a href="' + e + '"';
    return t && (l += ' title="' + vn(t) + '"'), l += ">" + s + "</a>", l;
  }
  image({ href: e, title: t, text: n, tokens: s }) {
    s && (n = this.parser.parseInline(s, this.parser.textRenderer));
    const r = uc(e);
    if (r === null)
      return vn(n);
    e = r;
    let l = `<img src="${e}" alt="${n}"`;
    return t && (l += ` title="${vn(t)}"`), l += ">", l;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : vn(e.text);
  }
}, Qi = class {
  // no need for block level renderers
  strong({ text: e }) {
    return e;
  }
  em({ text: e }) {
    return e;
  }
  codespan({ text: e }) {
    return e;
  }
  del({ text: e }) {
    return e;
  }
  html({ text: e }) {
    return e;
  }
  text({ text: e }) {
    return e;
  }
  link({ text: e }) {
    return "" + e;
  }
  image({ text: e }) {
    return "" + e;
  }
  br() {
    return "";
  }
}, Kn = class mi {
  options;
  renderer;
  textRenderer;
  constructor(t) {
    this.options = t || Ms, this.options.renderer = this.options.renderer || new ql(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Qi();
  }
  /**
   * Static Parse Method
   */
  static parse(t, n) {
    return new mi(n).parse(t);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(t, n) {
    return new mi(n).parseInline(t);
  }
  /**
   * Parse Loop
   */
  parse(t, n = !0) {
    let s = "";
    for (let r = 0; r < t.length; r++) {
      const l = t[r];
      if (this.options.extensions?.renderers?.[l.type]) {
        const i = l, o = this.options.extensions.renderers[i.type].call({ parser: this }, i);
        if (o !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(i.type)) {
          s += o || "";
          continue;
        }
      }
      const a = l;
      switch (a.type) {
        case "space": {
          s += this.renderer.space(a);
          continue;
        }
        case "hr": {
          s += this.renderer.hr(a);
          continue;
        }
        case "heading": {
          s += this.renderer.heading(a);
          continue;
        }
        case "code": {
          s += this.renderer.code(a);
          continue;
        }
        case "table": {
          s += this.renderer.table(a);
          continue;
        }
        case "blockquote": {
          s += this.renderer.blockquote(a);
          continue;
        }
        case "list": {
          s += this.renderer.list(a);
          continue;
        }
        case "html": {
          s += this.renderer.html(a);
          continue;
        }
        case "paragraph": {
          s += this.renderer.paragraph(a);
          continue;
        }
        case "text": {
          let i = a, o = this.renderer.text(i);
          for (; r + 1 < t.length && t[r + 1].type === "text"; )
            i = t[++r], o += `
` + this.renderer.text(i);
          n ? s += this.renderer.paragraph({
            type: "paragraph",
            raw: o,
            text: o,
            tokens: [{ type: "text", raw: o, text: o, escaped: !0 }]
          }) : s += o;
          continue;
        }
        default: {
          const i = 'Token with "' + a.type + '" type was not found.';
          if (this.options.silent)
            return console.error(i), "";
          throw new Error(i);
        }
      }
    }
    return s;
  }
  /**
   * Parse Inline Tokens
   */
  parseInline(t, n = this.renderer) {
    let s = "";
    for (let r = 0; r < t.length; r++) {
      const l = t[r];
      if (this.options.extensions?.renderers?.[l.type]) {
        const i = this.options.extensions.renderers[l.type].call({ parser: this }, l);
        if (i !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(l.type)) {
          s += i || "";
          continue;
        }
      }
      const a = l;
      switch (a.type) {
        case "escape": {
          s += n.text(a);
          break;
        }
        case "html": {
          s += n.html(a);
          break;
        }
        case "link": {
          s += n.link(a);
          break;
        }
        case "image": {
          s += n.image(a);
          break;
        }
        case "strong": {
          s += n.strong(a);
          break;
        }
        case "em": {
          s += n.em(a);
          break;
        }
        case "codespan": {
          s += n.codespan(a);
          break;
        }
        case "br": {
          s += n.br(a);
          break;
        }
        case "del": {
          s += n.del(a);
          break;
        }
        case "text": {
          s += n.text(a);
          break;
        }
        default: {
          const i = 'Token with "' + a.type + '" type was not found.';
          if (this.options.silent)
            return console.error(i), "";
          throw new Error(i);
        }
      }
    }
    return s;
  }
}, Ll = class {
  options;
  block;
  constructor(e) {
    this.options = e || Ms;
  }
  static passThroughHooks = /* @__PURE__ */ new Set([
    "preprocess",
    "postprocess",
    "processAllTokens"
  ]);
  /**
   * Process markdown before marked
   */
  preprocess(e) {
    return e;
  }
  /**
   * Process HTML after marked is finished
   */
  postprocess(e) {
    return e;
  }
  /**
   * Process all tokens before walk tokens
   */
  processAllTokens(e) {
    return e;
  }
  /**
   * Provide function to tokenize markdown
   */
  provideLexer() {
    return this.block ? zn.lex : zn.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? Kn.parse : Kn.parseInline;
  }
}, Ji = class {
  defaults = Ki();
  options = this.setOptions;
  parse = this.parseMarkdown(!0);
  parseInline = this.parseMarkdown(!1);
  Parser = Kn;
  Renderer = ql;
  TextRenderer = Qi;
  Lexer = zn;
  Tokenizer = Wl;
  Hooks = Ll;
  constructor(...e) {
    this.use(...e);
  }
  /**
   * Run callback for every token
   */
  walkTokens(e, t) {
    let n = [];
    for (const s of e)
      switch (n = n.concat(t.call(this, s)), s.type) {
        case "table": {
          const r = s;
          for (const l of r.header)
            n = n.concat(this.walkTokens(l.tokens, t));
          for (const l of r.rows)
            for (const a of l)
              n = n.concat(this.walkTokens(a.tokens, t));
          break;
        }
        case "list": {
          const r = s;
          n = n.concat(this.walkTokens(r.items, t));
          break;
        }
        default: {
          const r = s;
          this.defaults.extensions?.childTokens?.[r.type] ? this.defaults.extensions.childTokens[r.type].forEach((l) => {
            const a = r[l].flat(1 / 0);
            n = n.concat(this.walkTokens(a, t));
          }) : r.tokens && (n = n.concat(this.walkTokens(r.tokens, t)));
        }
      }
    return n;
  }
  use(...e) {
    const t = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return e.forEach((n) => {
      const s = { ...n };
      if (s.async = this.defaults.async || s.async || !1, n.extensions && (n.extensions.forEach((r) => {
        if (!r.name)
          throw new Error("extension name required");
        if ("renderer" in r) {
          const l = t.renderers[r.name];
          l ? t.renderers[r.name] = function(...a) {
            let i = r.renderer.apply(this, a);
            return i === !1 && (i = l.apply(this, a)), i;
          } : t.renderers[r.name] = r.renderer;
        }
        if ("tokenizer" in r) {
          if (!r.level || r.level !== "block" && r.level !== "inline")
            throw new Error("extension level must be 'block' or 'inline'");
          const l = t[r.level];
          l ? l.unshift(r.tokenizer) : t[r.level] = [r.tokenizer], r.start && (r.level === "block" ? t.startBlock ? t.startBlock.push(r.start) : t.startBlock = [r.start] : r.level === "inline" && (t.startInline ? t.startInline.push(r.start) : t.startInline = [r.start]));
        }
        "childTokens" in r && r.childTokens && (t.childTokens[r.name] = r.childTokens);
      }), s.extensions = t), n.renderer) {
        const r = this.defaults.renderer || new ql(this.defaults);
        for (const l in n.renderer) {
          if (!(l in r))
            throw new Error(`renderer '${l}' does not exist`);
          if (["options", "parser"].includes(l))
            continue;
          const a = l, i = n.renderer[a], o = r[a];
          r[a] = (...u) => {
            let d = i.apply(r, u);
            return d === !1 && (d = o.apply(r, u)), d || "";
          };
        }
        s.renderer = r;
      }
      if (n.tokenizer) {
        const r = this.defaults.tokenizer || new Wl(this.defaults);
        for (const l in n.tokenizer) {
          if (!(l in r))
            throw new Error(`tokenizer '${l}' does not exist`);
          if (["options", "rules", "lexer"].includes(l))
            continue;
          const a = l, i = n.tokenizer[a], o = r[a];
          r[a] = (...u) => {
            let d = i.apply(r, u);
            return d === !1 && (d = o.apply(r, u)), d;
          };
        }
        s.tokenizer = r;
      }
      if (n.hooks) {
        const r = this.defaults.hooks || new Ll();
        for (const l in n.hooks) {
          if (!(l in r))
            throw new Error(`hook '${l}' does not exist`);
          if (["options", "block"].includes(l))
            continue;
          const a = l, i = n.hooks[a], o = r[a];
          Ll.passThroughHooks.has(l) ? r[a] = (u) => {
            if (this.defaults.async)
              return Promise.resolve(i.call(r, u)).then((f) => o.call(r, f));
            const d = i.call(r, u);
            return o.call(r, d);
          } : r[a] = (...u) => {
            let d = i.apply(r, u);
            return d === !1 && (d = o.apply(r, u)), d;
          };
        }
        s.hooks = r;
      }
      if (n.walkTokens) {
        const r = this.defaults.walkTokens, l = n.walkTokens;
        s.walkTokens = function(a) {
          let i = [];
          return i.push(l.call(this, a)), r && (i = i.concat(r.call(this, a))), i;
        };
      }
      this.defaults = { ...this.defaults, ...s };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t) {
    return zn.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return Kn.parse(e, t ?? this.defaults);
  }
  parseMarkdown(e) {
    return (n, s) => {
      const r = { ...s }, l = { ...this.defaults, ...r }, a = this.onError(!!l.silent, !!l.async);
      if (this.defaults.async === !0 && r.async === !1)
        return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof n > "u" || n === null)
        return a(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string")
        return a(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      l.hooks && (l.hooks.options = l, l.hooks.block = e);
      const i = l.hooks ? l.hooks.provideLexer() : e ? zn.lex : zn.lexInline, o = l.hooks ? l.hooks.provideParser() : e ? Kn.parse : Kn.parseInline;
      if (l.async)
        return Promise.resolve(l.hooks ? l.hooks.preprocess(n) : n).then((u) => i(u, l)).then((u) => l.hooks ? l.hooks.processAllTokens(u) : u).then((u) => l.walkTokens ? Promise.all(this.walkTokens(u, l.walkTokens)).then(() => u) : u).then((u) => o(u, l)).then((u) => l.hooks ? l.hooks.postprocess(u) : u).catch(a);
      try {
        l.hooks && (n = l.hooks.preprocess(n));
        let u = i(n, l);
        l.hooks && (u = l.hooks.processAllTokens(u)), l.walkTokens && this.walkTokens(u, l.walkTokens);
        let d = o(u, l);
        return l.hooks && (d = l.hooks.postprocess(d)), d;
      } catch (u) {
        return a(u);
      }
    };
  }
  onError(e, t) {
    return (n) => {
      if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
        const s = "<p>An error occurred:</p><pre>" + vn(n.message + "", !0) + "</pre>";
        return t ? Promise.resolve(s) : s;
      }
      if (t)
        return Promise.reject(n);
      throw n;
    };
  }
}, Is = new Ji();
function He(e, t) {
  return Is.parse(e, t);
}
He.options = He.setOptions = function(e) {
  return Is.setOptions(e), He.defaults = Is.defaults, $d(He.defaults), He;
};
He.getDefaults = Ki;
He.defaults = Ms;
He.use = function(...e) {
  return Is.use(...e), He.defaults = Is.defaults, $d(He.defaults), He;
};
He.walkTokens = function(e, t) {
  return Is.walkTokens(e, t);
};
He.parseInline = Is.parseInline;
He.Parser = Kn;
He.parser = Kn.parse;
He.Renderer = ql;
He.TextRenderer = Qi;
He.Lexer = zn;
He.lexer = zn.lex;
He.Tokenizer = Wl;
He.Hooks = Ll;
He.parse = He;
He.options;
He.setOptions;
He.use;
He.walkTokens;
He.parseInline;
Kn.parse;
zn.lex;
function Zi(e) {
  return typeof e != "string" || /[\u0000-\u001f\u007f-\u009f]/.test(e) ? "" : e.trim().replaceAll("\\", "/").replace(/\/+/g, "/").replace(/^(?:\.\/|\/)+/, "");
}
function Vt(e) {
  const t = Zi(e);
  return t.startsWith("persist/") ? t.split("/").some((s) => !s || s === "." || s === "..") ? null : t : null;
}
function Kd(e) {
  return Vt(Zi(e).replace(/\/$/, ""));
}
function ub(e) {
  const t = Zi(e);
  return !t || t === "persist" || /^[a-z]:\//i.test(t) ? null : Vt(t.startsWith("persist/") ? t : "persist/" + t);
}
function er(e) {
  return typeof e == "string" && !!e.trim();
}
function eo(e) {
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0;
}
function* gi(e) {
  for (let t = e.lastIndexOf("/"); t > 7; t = e.lastIndexOf("/", t - 1))
    yield e.slice(0, t);
}
function to(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return { ok: !1, reason: "invalid_json" };
  }
  if (!t || !Array.isArray(t.files) || t.baseStateId !== null && !er(t.baseStateId) || t.directories !== void 0 && !Array.isArray(t.directories))
    return { ok: !1, reason: "invalid_snapshot" };
  const n = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  for (const r of t.directories ?? []) {
    const l = Kd(r);
    if (!l) return { ok: !1, reason: "invalid_directory" };
    s.add(l);
  }
  for (const r of t.files) {
    const l = Vt(r?.path);
    if (!l || !er(r.sha256) || !eo(r.bytes))
      return { ok: !1, reason: "invalid_file" };
    if (n.has(l) || s.has(l)) return { ok: !1, reason: "duplicate_path" };
    n.set(l, { path: l, sha256: r.sha256.trim(), bytes: r.bytes });
  }
  for (const r of [...n.keys(), ...s])
    for (const l of gi(r))
      if (n.has(l)) return { ok: !1, reason: "file_as_directory" };
  return { ok: !0, snapshot: { baseStateId: t.baseStateId, files: [...n.values()], directories: [...s] } };
}
function db(e) {
  if (!er(e)) return null;
  const t = e.trim().toLowerCase().replaceAll("-", "_");
  return ["added", "add", "created"].includes(t) ? "added" : ["modified", "modify", "updated"].includes(t) ? "modified" : ["deleted", "delete", "removed"].includes(t) ? "deleted" : t === "directory_added" || t === "directoryadded" ? "directory_added" : t === "directory_deleted" || t === "directorydeleted" ? "directory_deleted" : null;
}
function no(e) {
  if (!Array.isArray(e)) return null;
  const t = [];
  for (const n of e) {
    const s = db(n?.kind ?? n?.type);
    if (!s) return null;
    const r = s.startsWith("directory_") ? Kd(n.path) : Vt(n.path);
    if (!r) return null;
    const l = { kind: s, path: r };
    er(n.sha256) && (l.sha256 = n.sha256.trim()), eo(n.bytes) && (l.bytes = n.bytes), t.push(l);
  }
  return t;
}
function pc(e, t) {
  let n = null, s = null;
  for (const r of e) {
    if (r.type !== "persistent_changes_committed" || !eo(r.seq)) continue;
    const { stateId: l, baseStateId: a, changes: i } = r.payload ?? {};
    if (!er(l) || a != null && !er(a)) continue;
    const o = no(i);
    if (!o) continue;
    const u = { seq: r.seq, stateId: l, baseStateId: a ?? null, changes: o };
    (!s || r.seq > s.seq) && (s = u), l === t && (!n || r.seq > n.seq) && (n = u);
  }
  return { target: n, latest: s };
}
function Vd(e, t) {
  const n = new Map(e.files), s = new Set(e.directories);
  for (const l of [...n.keys(), ...s])
    for (const a of gi(l)) s.add(a);
  function r(l) {
    if (!s.delete(l)) return;
    const a = l + "/";
    for (const i of n.keys()) i.startsWith(a) && n.delete(i);
    for (const i of s) i.startsWith(a) && s.delete(i);
  }
  for (const { path: l, kind: a, sha256: i, bytes: o } of t)
    if (a === "directory_deleted")
      r(l);
    else if (a === "deleted")
      n.delete(l);
    else {
      for (const u of gi(l))
        n.delete(u), s.add(u);
      a === "directory_added" ? (n.delete(l), s.add(l)) : (r(l), n.set(l, { sha256: i, bytes: o }));
    }
  return { files: n, directories: s };
}
const fb = /* @__PURE__ */ new Set([
  "workspace.read_file",
  "builtin:workspace.read_file",
  "workspace.write_file",
  "builtin:workspace.write_file",
  "workspace.apply_patch",
  "builtin:workspace.apply_patch",
  "workspace.commit",
  "builtin:workspace.commit"
]);
function so(e, t) {
  let n = e.lastIndexOf("/");
  for (; n > 7; )
    t.add(e.slice(0, n)), n = e.lastIndexOf("/", n - 1);
}
function pb(e) {
  const t = /* @__PURE__ */ new Set();
  for (const { payload: s, type: r } of e)
    if (s) {
      if (r === "workspace_file_written" || r === "workspace_patch_applied") {
        const l = Vt(String(s.path ?? ""));
        l && t.add(l);
      } else if (r === "tool_call_completed" && fb.has(String(s.name ?? s.toolId)) && Array.isArray(s.resourceRefs))
        for (const l of s.resourceRefs) {
          const a = Vt(l);
          a && t.add(a);
        }
    }
  const n = /* @__PURE__ */ new Set();
  for (const s of t) so(s, n);
  return [...t].filter((s) => !n.has(s)).map((s) => ({ kind: "added", path: s }));
}
async function hb(e, t, n) {
  const s = [], { runId: r, stateId: l } = e;
  try {
    if (t.readRunEvents) {
      let b = Number.MAX_SAFE_INTEGER;
      for (let g = 0; g < 4; g++) {
        const E = await t.readRunEvents({ runId: r, beforeSeq: b, limit: 500 });
        if (s.push(...E.events), pc(E.events, l).target || E.events.length < 500) break;
        if (E.minSeq === null || E.minSeq >= b || g === 3) {
          n.add("history_truncated");
          break;
        }
        b = E.minSeq;
      }
    } else t.getRunEvents && s.push(...await t.getRunEvents(r));
  } catch {
    n.add("missing_events");
  }
  const { target: a, latest: i } = pc(s, l), o = s.filter((b) => b.type === "persistent_changes_committed").sort((b, g) => g.seq - b.seq), u = o[0], d = u?.payload?.stateId ?? i?.stateId, f = typeof d == "string" && d !== l;
  let p = a;
  const x = o.find((b) => b.payload?.stateId === l);
  if (x && x.seq !== a?.seq)
    p = null, n.add("invalid_commit");
  else if (p && x?.payload?.baseStateId === void 0)
    n.add("legacy_metadata"), p.baseStateId = e.baseStateId;
  else if (!p && u && !i && u.payload?.stateId === void 0) {
    const b = no(u.payload?.changes);
    b && (n.add("legacy_metadata"), p = { seq: u.seq, stateId: l, baseStateId: e.baseStateId, changes: b });
  }
  return !p && !f && n.add(u ? "invalid_commit" : "missing_events"), { commit: p, mismatch: f, changes: p?.changes ?? (f ? [] : pb(s)) };
}
async function mb(e, t) {
  if (t.readSnapshot) return t.readSnapshot(e);
  const n = await t.readWorkspaceFile(e, "input/persist_snapshot.json");
  if (!n) return null;
  const s = to(n.text);
  return s.ok ? s.snapshot : null;
}
function Pl(e) {
  return e.slice(e.lastIndexOf("/") + 1);
}
async function Wd(e, t, n, s = []) {
  const r = Hi(t), l = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), i = [];
  let o = { files: /* @__PURE__ */ new Map(), directories: /* @__PURE__ */ new Set() }, u = e, d = !1;
  for (; ; ) {
    if (l.has(u.id)) {
      a.add("cycle");
      break;
    }
    if (l.add(u.id), u !== e) {
      const S = n.getCachedManifest?.(u.id);
      if (S && !S.mayBeIncomplete && S.stateId === u.stateId) {
        for (const M of S.files)
          !M.deletedInTarget && M.source !== "manual" && o.files.set(M.path, M);
        d = !0;
        break;
      }
    }
    const m = await hb(u, n, a);
    i.push(m);
    const w = m.commit ? m.commit.baseStateId : u.baseStateId;
    if (w === null) {
      d = !0;
      break;
    }
    const T = Ur({ ...u, baseStateId: w }, t, r);
    if (!T) {
      const S = w !== u.stateId && r.get(w)?.some((M) => l.has(M.id));
      a.add(S ? "cycle" : "missing_ancestor");
      break;
    }
    u = T;
  }
  const f = i[0];
  f.mismatch && a.add("state_mismatch");
  let p = d && i.every((m) => m.commit) ? "replay" : "partial";
  if (a.has("missing_ancestor") && f.commit) {
    const m = await mb(e.runId, n).catch(() => null);
    m && m.baseStateId === f.commit.baseStateId && (o = { files: new Map(m.files.map((w) => [w.path, w])), directories: new Set(m.directories) }, p = "snapshot");
  }
  const x = /* @__PURE__ */ new Set(), b = [];
  if (p !== "snapshot")
    for (let m = i.length - 1; m >= 0; m--) {
      const w = i[m];
      for (const T of w.changes)
        w.commit ? x.delete(T.path) : x.add(T.path), b.push(T);
    }
  const g = Vd(o, p === "snapshot" ? f.changes : b), E = /* @__PURE__ */ new Map();
  if (f.commit)
    for (const { path: m, kind: w } of f.changes)
      (w === "added" || w === "modified" || w === "deleted") && E.set(m, w);
  const _ = [];
  for (const [m, { sha256: w, bytes: T }] of g.files) {
    const S = p === "snapshot" && !E.has(m) ? "snapshot" : "replay";
    _.push({
      path: m,
      name: Pl(m),
      sha256: w,
      bytes: T,
      deletedInTarget: !1,
      changeKind: E.get(m) ?? "unchanged",
      source: x.has(m) ? "events" : S
    });
  }
  for (const [m, w] of E) {
    if (w !== "deleted" || g.files.has(m) || g.directories.has(m)) continue;
    const T = /* @__PURE__ */ new Set();
    so(m, T), ![...T].some((S) => g.files.has(S)) && _.push({ path: m, name: Pl(m), changeKind: w, deletedInTarget: !0, source: "replay" });
  }
  for (const m of new Set(s)) {
    const w = Vt(m);
    if (!w || g.directories.has(w)) continue;
    const T = _.find((S) => S.path === w);
    T?.source === "events" && (T.source = "manual"), !T && _.push({ path: w, name: Pl(w), changeKind: "unchanged", deletedInTarget: !1, source: "manual" });
  }
  _.sort((m, w) => m.path.localeCompare(w.path));
  const k = new Set(_.map((m) => m.source));
  return f.commit && k.add("replay"), p === "snapshot" && k.add("snapshot"), {
    versionId: e.id,
    runId: e.runId,
    stateId: e.stateId,
    baseStateId: f.commit ? f.commit.baseStateId : e.baseStateId,
    source: p,
    issues: [...a],
    stateMismatch: f.mismatch,
    mayBeIncomplete: p === "partial",
    files: _,
    byPath: new Map(_.map((m) => [m.path, m])),
    sourcesUsed: [...k]
  };
}
function jl(e, t) {
  const n = e.byPath.get(t);
  return n?.deletedInTarget ? "absent" : n?.source === "events" ? "unknown" : n ? "present" : e.mayBeIncomplete ? "unknown" : "absent";
}
function gb(e, t, n) {
  const s = /* @__PURE__ */ new Set();
  for (const r of [...e.files, ...t.files])
    r.deletedInTarget || s.add(r.path);
  return [...s].sort((r, l) => r.localeCompare(l)).map((r) => {
    const l = jl(e, r), a = jl(t, r), i = l === "present", o = a === "present";
    let u = "unknown";
    if (l === "absent" && o && (u = "added"), a === "absent" && i && (u = "deleted"), i && o) {
      const d = e.byPath.get(r)?.sha256, f = t.byPath.get(r)?.sha256;
      d && f && (u = d === f ? "unchanged" : "modified");
    }
    return { path: r, name: Pl(r), status: u, inBase: i, inTarget: o, basePresence: l, targetPresence: a };
  });
}
function hc(e, t, n = !1) {
  const s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
  for (const u of e)
    so(u.path, r);
  const l = e.filter((u) => {
    if (r.has(u.path)) return !1;
    const d = t ? t.get(u.path) ?? "unknown" : u.changeKind;
    return n ? d !== "unchanged" : !0;
  });
  function a(u, d, f) {
    let p = u.get(f);
    return (!p || p.kind !== "directory") && (p = {
      path: d,
      name: f,
      kind: "directory",
      children: [],
      changedDescendants: 0
    }, u.set(f, p)), p;
  }
  const i = /* @__PURE__ */ new WeakMap();
  for (const u of l) {
    const f = (u.path.startsWith("persist/") ? u.path.slice(8) : u.path).split("/");
    let p = s, x = "persist";
    for (let b = 0; b < f.length; b++) {
      const g = f[b];
      if (x = `${x}/${g}`, b === f.length - 1) {
        const _ = t ? t.get(u.path) ?? "unknown" : u.changeKind;
        p.set(g, {
          path: u.path,
          name: g,
          kind: "file",
          children: [],
          entry: u,
          diffKind: _,
          changedDescendants: _ !== "unchanged" ? 1 : 0
        });
      } else {
        const _ = a(p, x, g);
        let k = i.get(_);
        k || (k = /* @__PURE__ */ new Map(), i.set(_, k)), p = k;
      }
    }
  }
  function o(u) {
    const d = [...u.values()];
    for (const f of d)
      if (f.kind === "directory") {
        const p = i.get(f);
        f.children = p ? o(p) : [], f.changedDescendants = f.children.reduce((x, b) => x + b.changedDescendants, 0);
      }
    return d.sort((f, p) => f.kind !== p.kind ? f.kind === "directory" ? -1 : 1 : f.name.localeCompare(p.name)), d;
  }
  return o(s);
}
function vb(e, t) {
  const n = e.filter((r) => !r.deletedInTarget);
  if (t && n.some((r) => r.path === t))
    return t;
  for (const r of ["persist/index.md", "persist/state.md", "persist/summaries.md"])
    if (n.some((l) => l.path === r))
      return r;
  const s = n.find((r) => r.path.toLowerCase().endsWith(".md"));
  return s ? s.path : n[0]?.path ?? e[0]?.path ?? null;
}
const qd = 400, jd = 28e3, ks = 220, bb = 140, yb = 24e3, wb = 14e3, kb = new TextEncoder(), _b = {
  json: "json",
  jsonl: "json",
  yaml: "yaml",
  yml: "yaml",
  toml: "ini",
  xml: "xml",
  html: "html",
  css: "css",
  js: "javascript",
  mjs: "javascript",
  ts: "typescript",
  py: "python",
  sh: "bash",
  sql: "sql",
  csv: "plaintext",
  txt: "plaintext",
  log: "plaintext"
};
function ro(e) {
  const t = e.toLowerCase();
  return t.endsWith(".md") || t.endsWith(".markdown") || t.endsWith(".mdx");
}
function Gd(e) {
  const t = e.lastIndexOf(".");
  if (t < 0) return "plaintext";
  const n = e.slice(t + 1).toLowerCase();
  return _b[n] ?? "plaintext";
}
function Fa(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function Yd(e) {
  const n = (e.startsWith("\uFEFF") ? e.slice(1) : e).replace(/\r\n?/g, `
`), s = n.match(/^---[ \t]*\n/);
  if (!s)
    return { frontmatter: null, body: n };
  const r = n.slice(s[0].length), l = r.match(/^---[ \t]*(?:\n|$)/m);
  if (!l || l.index === void 0)
    return { frontmatter: null, body: n };
  const a = r.slice(0, l.index).trim(), i = r.slice(l.index + l[0].length);
  return {
    frontmatter: a || null,
    body: i
  };
}
function Xd(e, t) {
  const n = (t ?? "").trim();
  if (!n || /[\u0000-\u001f]/.test(n))
    return { kind: "blocked", target: n };
  if (n.startsWith("#"))
    return { kind: "anchor", target: Fa(n.slice(1)) };
  if (n.startsWith("//") || n.startsWith("\\\\"))
    return { kind: "blocked", target: n };
  if (/^https?:\/\//i.test(n))
    return { kind: "external", target: n };
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n))
    return { kind: "blocked", target: n };
  const s = n.indexOf("#"), r = s >= 0 ? n.slice(0, s) : n, l = s >= 0 ? n.slice(s + 1) : "", a = l ? Fa(l) : void 0, i = r.indexOf("?"), o = i >= 0 ? r.slice(0, i) : r;
  if (!o)
    return { kind: "blocked", target: n };
  const u = Fa(o);
  if (u.startsWith("//") || u.startsWith("\\\\"))
    return { kind: "blocked", target: n };
  const d = e.replaceAll("\\", "/"), f = d.includes("/") ? d.slice(0, d.lastIndexOf("/")) : "persist", x = (u.startsWith("/") ? u.slice(1) : u.startsWith("persist/") ? u : `${f}/${u}`).replaceAll("\\", "/").split("/"), b = [];
  for (const E of x)
    if (!(!E || E === "."))
      if (E === "..") {
        if (b.length <= 1)
          return { kind: "blocked", target: n };
        b.pop();
      } else
        b.push(E);
  const g = Vt(b.join("/"));
  return g ? a ? { kind: "internal", target: g, fragment: a } : { kind: "internal", target: g } : { kind: "blocked", target: n };
}
function xb(e, t) {
  const n = e.toLowerCase().replace(/[`*_~[\]()<>!]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-").slice(0, 48) || "section";
  let s = `ttpr-h-${n}`;
  if (!t.has(s))
    return t.add(s), s;
  let r = 2;
  for (; t.has(`ttpr-h-${n}-${r}`); )
    r++;
  return s = `ttpr-h-${n}-${r}`, t.add(s), s;
}
function Ar(e, t) {
  if (!e || e.length === 0)
    return t.replace(/\s+/g, " ").trim();
  let n = "";
  for (const r of e)
    switch (r.type) {
      case "text": {
        const l = r;
        l.tokens && l.tokens.length > 0 ? n += Ar(l.tokens, l.text) : n += l.text;
        break;
      }
      case "escape":
      case "codespan": {
        n += r.text;
        break;
      }
      case "strong":
      case "em":
      case "del":
      case "link": {
        const l = r;
        l.tokens && l.tokens.length > 0 ? n += Ar(l.tokens, l.text) : n += l.text;
        break;
      }
      case "image": {
        const l = r;
        l.tokens && l.tokens.length > 0 ? n += Ar(l.tokens, l.text) : n += l.text;
        break;
      }
      case "br": {
        n += " ";
        break;
      }
      case "html": {
        n += r.text.replace(/<[^>]*>/g, "");
        break;
      }
      default: {
        "tokens" in r && Array.isArray(r.tokens) ? n += Ar(r.tokens, "") : "text" in r && typeof r.text == "string" && (n += r.text);
        break;
      }
    }
  return n.replace(/\s+/g, " ").trim() || t.replace(/\s+/g, " ").trim();
}
function Mn(e, t = 0, n = e.length) {
  let s = 0;
  for (let r = t; r < n; r++)
    e.charCodeAt(r) === 10 && s++;
  return s;
}
function Sb(e, t) {
  const n = t.indexOf(`
`), s = (n >= 0 ? t.slice(0, n) : t).trim();
  if (!s) return e.parentStartLine;
  const r = e.parentRaw.indexOf(s, e.searchOffset);
  return r < 0 ? e.parentStartLine : (e.searchOffset = r + s.length, e.parentStartLine + Mn(e.parentRaw, 0, r));
}
function Gl(e, t, n) {
  if (e.type === "heading") {
    const s = e;
    if (s.depth > 4) return;
    const r = Ar(s.tokens, s.text), l = xb(r, t.usedIds);
    if (t.chunkHeadingIds.push(l), r) {
      const a = n ? t.parentStartLine : Sb(t, s.raw ?? s.text);
      t.toc.push({
        id: l,
        level: s.depth,
        text: r,
        line: a,
        chunkIndex: t.chunkIndex
      });
    }
    return;
  }
  if (e.type === "blockquote") {
    const s = e;
    for (const r of s.tokens)
      Gl(r, t, !1);
    return;
  }
  if (e.type === "list") {
    const s = e;
    for (const r of s.items)
      for (const l of r.tokens)
        Gl(l, t, !1);
  }
}
function Tb(e, t) {
  if (!e)
    return [{ index: 0, startLine: 1, endLine: 1, text: "" }];
  const n = e.split(`
`);
  if (!t || n.length <= ks)
    return [
      {
        index: 0,
        startLine: 1,
        endLine: n.length,
        text: e
      }
    ];
  const s = [];
  for (let r = 0; r < n.length; r += ks) {
    const l = Math.min(n.length, r + ks);
    s.push({
      index: s.length,
      startLine: r + 1,
      endLine: l,
      text: n.slice(r, l).join(`
`)
    });
  }
  return s;
}
function Qd(e, t) {
  const n = ro(e), s = n ? "markdown" : Gd(e), r = t.replace(/\r\n?/g, `
`), l = kb.encode(t).length, a = t.length, i = t.length === 0 ? 0 : Mn(r) + 1, o = i > qd || a > jd, { frontmatter: u, body: d } = n ? Yd(t) : { frontmatter: null, body: r }, f = Tb(r, o);
  if (!n) {
    const z = d.split(`
`), oe = [];
    if (!o || z.length <= ks)
      oe.push({
        index: 0,
        startLine: 1,
        endLine: z.length,
        text: d,
        headingIds: []
      });
    else
      for (let le = 0; le < z.length; le += ks) {
        const he = Math.min(z.length, le + ks);
        oe.push({
          index: oe.length,
          startLine: le + 1,
          endLine: he,
          text: z.slice(le, he).join(`
`),
          headingIds: []
        });
      }
    return {
      isMarkdown: !1,
      language: s,
      frontmatter: null,
      rawText: t,
      bodyText: d,
      totalLines: i,
      totalChars: a,
      totalBytes: l,
      isLarge: o,
      chunks: oe,
      rawChunks: f,
      toc: []
    };
  }
  const x = new Ji({ gfm: !0, breaks: !0 }).lexer(d), b = x.links, g = /* @__PURE__ */ new Set(), E = [], _ = [], k = d.length === 0 ? 1 : Mn(d) + 1;
  if (!o) {
    const z = [];
    let oe = 0, le = 1;
    for (const he of x) {
      const se = he.raw ?? "";
      let K = le;
      if (se)
        if (d.startsWith(se, oe))
          oe += se.length, le += Mn(se);
        else {
          const be = d.indexOf(se, oe);
          be >= oe && (le += Mn(d, oe, be), K = le, oe = be + se.length), le += Mn(se);
        }
      Gl(
        he,
        {
          chunkIndex: 0,
          usedIds: g,
          toc: E,
          chunkHeadingIds: z,
          parentRaw: se,
          parentStartLine: K,
          searchOffset: 0
        },
        !0
      );
    }
    return _.push({
      index: 0,
      startLine: 1,
      endLine: k,
      text: d,
      headingIds: z,
      tokens: [...x],
      links: b
    }), {
      isMarkdown: !0,
      language: s,
      frontmatter: u,
      rawText: t,
      bodyText: d,
      totalLines: i,
      totalChars: a,
      totalBytes: l,
      isLarge: !1,
      chunks: _,
      rawChunks: f,
      toc: E,
      links: b
    };
  }
  let m = [], w = [], T = 1, S = 1, M = 0, I = 0, D = 1;
  const G = () => {
    if (m.length === 0) return;
    let z = "";
    for (const oe of m)
      z += oe.raw ?? "";
    _.push({
      index: _.length,
      startLine: T,
      endLine: Math.max(T, S),
      text: z,
      headingIds: w,
      tokens: m,
      links: b
    }), m = [], w = [], M = 0;
  };
  for (const z of x) {
    const oe = z.raw ?? "";
    let le = D, he = 0;
    if (oe)
      if (he = Mn(oe), d.startsWith(oe, I))
        I += oe.length, D += he;
      else {
        const K = d.indexOf(oe, I);
        K >= I && (D += Mn(d, I, K), le = D, I = K + oe.length), D += he;
      }
    const se = oe.endsWith(`
`) ? Math.max(le, D - 1) : D;
    if (m.length > 0) {
      const K = Math.max(1, le - T);
      (z.type === "heading" && (K >= bb || M >= wb) || z.type !== "space" && (K >= ks || M >= yb)) && G();
    }
    m.length === 0 ? (T = le, S = se) : se > S && (S = se), m.push(z), M += oe.length, Gl(
      z,
      {
        chunkIndex: _.length,
        usedIds: g,
        toc: E,
        chunkHeadingIds: w,
        parentRaw: oe,
        parentStartLine: le,
        searchOffset: 0
      },
      !0
    );
  }
  return G(), _.length === 0 && _.push({
    index: 0,
    startLine: 1,
    endLine: k,
    text: d,
    headingIds: [],
    tokens: [],
    links: b
  }), {
    isMarkdown: !0,
    language: s,
    frontmatter: u,
    rawText: t,
    bodyText: d,
    totalLines: i,
    totalChars: a,
    totalBytes: l,
    isLarge: !0,
    chunks: _,
    rawChunks: f,
    toc: E,
    links: b
  };
}
function en(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function mc(e) {
  return e ? '<span class="ttpr-task-box is-checked" aria-hidden="true">☑</span>' : '<span class="ttpr-task-box" aria-hidden="true">☐</span>';
}
function Jd(e, t) {
  let n = 0;
  const s = new Ji({
    gfm: !0,
    breaks: !0
  });
  return s.use({
    renderer: {
      heading({ tokens: r, depth: l }) {
        const a = this.parser.parseInline(r), i = l <= 4 ? t[n++] : void 0, o = i ? ` id="${en(i)}" data-ttpr-heading-id="${en(i)}"` : "";
        return `<h${l}${o}>${a}</h${l}>
`;
      },
      link({ href: r, title: l, tokens: a }) {
        const i = this.parser.parseInline(a), o = Xd(e.currentFilePath, r ?? ""), u = l ? ` title="${en(l)}"` : "";
        if (o.kind === "internal") {
          const d = o.fragment ? ` data-ttpr-fragment="${en(o.fragment)}"` : "";
          return `<a href="#ttpr-nav" class="ttpr-internal-link" data-ttpr-href="${en(o.target)}"${d}${u}>${i}</a>`;
        }
        return o.kind === "anchor" ? `<a href="#${en(o.target)}" class="ttpr-anchor-link"${u}>${i}</a>` : o.kind === "external" ? `<a href="${en(o.target)}" target="_blank" rel="noopener noreferrer"${u}>${i}</a>` : `<span class="ttpr-blocked-link"${u}>${i}</span>`;
      },
      checkbox({ checked: r }) {
        return mc(!!r);
      },
      listitem(r) {
        if (!r.task)
          return `<li>${this.parser.parse(r.tokens, !!r.loose)}</li>
`;
        const l = mc(!!r.checked);
        let a = "";
        if (r.loose) {
          const i = r.tokens[0];
          if (i && i.type === "paragraph") {
            const o = i;
            a += `<p>${l} ${this.parser.parseInline(o.tokens)}</p>
`, r.tokens.length > 1 && (a += this.parser.parse(r.tokens.slice(1), !0));
          } else if (i && i.type === "text") {
            let o = 0, u = "";
            for (; o < r.tokens.length && r.tokens[o].type === "text"; ) {
              const d = this.text(r.tokens[o]);
              u = o === 0 ? d : `${u}
${d}`, o++;
            }
            a += `<p>${l} ${u}</p>
`, o < r.tokens.length && (a += this.parser.parse(r.tokens.slice(o), !0));
          } else
            a += `${l} ${this.parser.parse(r.tokens, !0)}`;
        } else
          a += `${l} ${this.parser.parse(r.tokens, !1)}`;
        return `<li class="ttpr-task-item">${a}</li>
`;
      },
      code({ text: r, lang: l }) {
        const a = (l ?? "").trim().split(/\s+/)[0] ?? "", i = e.highlightCode?.(r, a), o = a ? ` class="language-${en(a)} hljs"` : ' class="hljs"', u = i ?? en(r);
        return `<pre class="ttpr-code-block"><code${o}>${u}</code></pre>
`;
      },
      table(r) {
        const l = r.header.map((i, o) => `<th${r.align[o] ? ` style="text-align:${r.align[o]}"` : ""}>${this.parser.parseInline(i.tokens)}</th>`).join(""), a = r.rows.map((i) => `<tr>${i.map((u, d) => `<td${r.align[d] ? ` style="text-align:${r.align[d]}"` : ""}>${this.parser.parseInline(u.tokens)}</td>`).join("")}</tr>`).join(`
`);
        return `<div class="ttpr-table-wrap"><table><thead><tr>${l}</tr></thead><tbody>${a}</tbody></table></div>
`;
      }
    }
  }), s;
}
function Cb(e, t) {
  const n = t.headingIds ?? e.headingIds;
  if (e.tokens) {
    const r = Jd(t, n).parser([...e.tokens]);
    return t.sanitizeHtml(typeof r == "string" ? r : "");
  }
  return lo(e.text, {
    ...t,
    headingIds: n,
    links: t.links ?? e.links
  });
}
function lo(e, t) {
  const n = t.headingIds ?? [], s = Jd(t, n);
  if (t.links && Object.keys(t.links).length > 0) {
    const l = new s.Lexer(s.defaults);
    Object.assign(l.tokens.links, t.links);
    const a = l.lex(e), i = s.parser(a);
    return t.sanitizeHtml(typeof i == "string" ? i : "");
  }
  const r = s.parse(e, { async: !1 });
  return t.sanitizeHtml(typeof r == "string" ? r : "");
}
function Zd(e, t, n, s) {
  const l = s?.(e, t) ?? en(e), a = t ? ` class="language-${en(t)} hljs"` : ' class="hljs"';
  return n(`<pre class="ttpr-code-block ttpr-plain-file"><code${a}>${l}</code></pre>`);
}
const Eb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LARGE_DOC_CHAR_THRESHOLD: jd,
  LARGE_DOC_LINE_THRESHOLD: qd,
  detectLanguageFromPath: Gd,
  extractFrontmatter: Yd,
  isMarkdownPath: ro,
  prepareDocument: Qd,
  renderGfmChunk: lo,
  renderPlainCodeChunk: Zd,
  renderPreparedChunk: Cb,
  resolvePersistLink: Xd
}, Symbol.toStringTag, { value: "Module" })), Ab = { class: "ttpr-tree-item-wrap" }, Rb = ["title"], Ib = {
  class: "ttpr-tree-caret",
  "aria-hidden": "true"
}, Mb = { class: "ttpr-tree-name" }, $b = {
  key: 0,
  class: "ttpr-dir-count"
}, Lb = ["title"], Pb = {
  key: 0,
  class: "ttpr-tree-children"
}, Ob = /* @__PURE__ */ ct({
  __name: "FileTreeNode",
  props: {
    node: {},
    depth: {},
    selectedPath: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, s = t, { t: r } = vt(), l = /* @__PURE__ */ ne(!0), a = fe(() => n.node.diffKind), i = fe(
      () => ro(n.node.name) ? "file-text" : "file-code"
    );
    function o(d) {
      return d === "added" ? r("files.badgeAdded") : d === "modified" ? r("files.badgeModified") : d === "deleted" ? r("files.badgeDeleted") : d === "unknown" ? r("files.badgeUnknown") : "";
    }
    function u() {
      n.node.kind === "directory" ? l.value = !l.value : s("select", n.node.path);
    }
    return (d, f) => {
      const p = Hp("FileTreeNode", !0);
      return C(), A("div", Ab, [
        c("button", {
          type: "button",
          class: pe(["ttpr-tree-row", {
            "is-dir": e.node.kind === "directory",
            "is-file": e.node.kind === "file",
            "is-selected": e.node.kind === "file" && e.node.path === e.selectedPath,
            "is-deleted": a.value === "deleted"
          }]),
          style: kt({ paddingLeft: `${8 + e.depth * 15}px` }),
          title: e.node.path,
          onClick: u
        }, [
          c("span", Ib, [
            e.node.kind === "directory" ? (C(), Bt(ve, {
              key: 0,
              name: l.value ? "chevron-down" : "chevron-right",
              size: 12
            }, null, 8, ["name"])) : Q("", !0)
          ]),
          ce(ve, {
            class: "ttpr-tree-icon",
            name: e.node.kind === "directory" ? l.value ? "folder-open" : "folder" : i.value,
            size: 14
          }, null, 8, ["name"]),
          c("span", Mb, h(e.node.name), 1),
          e.node.kind === "directory" && e.node.changedDescendants > 0 ? (C(), A("span", $b, h(e.node.changedDescendants), 1)) : e.node.kind === "file" && a.value && a.value !== "unchanged" ? (C(), A("span", {
            key: 1,
            class: pe(["ttpr-file-badge", `is-${a.value}`]),
            title: a.value === "unknown" ? y(r)("diff.unknownPresence") : void 0
          }, h(o(a.value)), 11, Lb)) : Q("", !0)
        ], 14, Rb),
        e.node.kind === "directory" && l.value && e.node.children.length > 0 ? (C(), A("div", Pb, [
          (C(!0), A(te, null, Me(e.node.children, (x) => (C(), Bt(p, {
            key: x.path,
            node: x,
            depth: e.depth + 1,
            "selected-path": e.selectedPath,
            onSelect: f[0] || (f[0] = (b) => s("select", b))
          }, null, 8, ["node", "depth", "selected-path"]))), 128))
        ])) : Q("", !0)
      ]);
    };
  }
}), Nb = { class: "ttpr-pane ttpr-files-pane" }, Db = { class: "ttpr-pane-header" }, Fb = { class: "ttpr-pane-title" }, Ub = { class: "ttpr-filter-toggle" }, Bb = ["checked"], Hb = { class: "ttpr-pane-scroll" }, zb = {
  key: 0,
  class: "ttpr-empty-small"
}, Kb = {
  key: 0,
  class: "ttpr-inline-hint is-warning ttpr-workspace-notice"
}, Vb = {
  key: 1,
  class: "ttpr-inline-hint"
}, Wb = {
  key: 2,
  class: "ttpr-tree-root"
}, qb = {
  key: 3,
  class: "ttpr-empty-small"
}, jb = { class: "ttpr-manual-row" }, Gb = ["placeholder"], Yb = {
  type: "submit",
  class: "ttpr-chip-btn"
}, Xb = {
  key: 0,
  class: "ttpr-error-text"
}, Qb = /* @__PURE__ */ ct({
  __name: "FileTree",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ ne(""), r = /* @__PURE__ */ ne(null), l = fe(() => {
      const i = t.controller.workspaceAvailability?.value;
      return i === "unavailable" ? n("files.workspaceUnavailable") : i === "suspected_slim" ? n("files.workspaceSuspectedSlim") : null;
    });
    async function a() {
      r.value = null;
      const i = s.value.trim();
      if (!i) return;
      const o = await t.controller.openManualPath(i);
      if (o.kind === "opened") {
        s.value = "";
        return;
      }
      if (o.kind !== "cancelled") {
        if (o.kind === "invalid") {
          r.value = n("files.manualInvalid");
          return;
        }
        o.kind === "missing" ? t.controller.showToast(n("reader.fileNotFound", { path: i })) : o.kind === "directory" ? t.controller.showToast(n("reader.directoryError", { path: i })) : o.kind === "unavailable" ? t.controller.showToast(n("reader.fileUnavailable", { path: i })) : o.kind === "error" && t.controller.showToast(n("reader.readError", { message: o.message }));
      }
    }
    return (i, o) => (C(), A("aside", Nb, [
      c("div", Db, [
        c("span", Fb, [
          ce(ve, {
            name: "folder",
            size: 13
          }),
          c("span", null, h(y(n)("files.title")), 1)
        ]),
        c("label", Ub, [
          c("input", {
            type: "checkbox",
            checked: e.controller.onlyChangedFiles.value,
            onChange: o[0] || (o[0] = (u) => e.controller.setOnlyChangedFiles(u.target.checked))
          }, null, 40, Bb),
          c("span", null, h(e.controller.viewMode.value === "diff" ? y(n)("files.diffOnly") : y(n)("files.changedOnly")), 1)
        ])
      ]),
      c("div", Hb, [
        e.controller.manifestLoading.value ? (C(), A("div", zb, h(y(n)("app.loading")), 1)) : (C(), A(te, { key: 1 }, [
          l.value ? (C(), A("div", Kb, h(l.value), 1)) : Q("", !0),
          e.controller.currentManifest.value?.mayBeIncomplete && e.controller.viewMode.value !== "diff" ? (C(), A("div", Vb, h(y(n)("files.manifestIncomplete")), 1)) : Q("", !0),
          e.controller.fileTree.value.length > 0 ? (C(), A("div", Wb, [
            (C(!0), A(te, null, Me(e.controller.fileTree.value, (u) => (C(), Bt(Ob, {
              key: u.path,
              node: u,
              depth: 0,
              "selected-path": e.controller.selectedFilePath.value,
              onSelect: o[1] || (o[1] = (d) => e.controller.selectFile(d))
            }, null, 8, ["node", "selected-path"]))), 128))
          ])) : (C(), A("div", qb, h(e.controller.onlyChangedFiles.value ? y(n)("files.emptyFiltered") : y(n)("files.empty")), 1))
        ], 64))
      ]),
      c("form", {
        class: "ttpr-manual-form",
        onSubmit: Nt(a, ["prevent"])
      }, [
        c("div", jb, [
          Tt(c("input", {
            "onUpdate:modelValue": o[2] || (o[2] = (u) => s.value = u),
            type: "text",
            class: "ttpr-input",
            placeholder: y(n)("files.manualPlaceholder"),
            autocomplete: "off",
            spellcheck: "false",
            onInput: o[3] || (o[3] = (u) => r.value = null)
          }, null, 40, Gb), [
            [Dt, s.value]
          ]),
          c("button", Yb, h(y(n)("files.manualOpen")), 1)
        ]),
        r.value ? (C(), A("div", Xb, h(r.value), 1)) : Q("", !0)
      ], 32)
    ]));
  }
}), Jb = { class: "ttpr-reader-shell" }, Zb = {
  key: 0,
  class: "ttpr-reader-toolbar"
}, ey = { class: "ttpr-reader-path-group" }, ty = ["title"], ny = {
  key: 0,
  class: "ttpr-dim ttpr-stats-pill"
}, sy = { class: "ttpr-reader-tools" }, ry = { class: "ttpr-chip-count" }, ly = {
  key: 1,
  class: "ttpr-large-notice"
}, ay = ["disabled"], iy = { class: "ttpr-reader-body-wrap" }, oy = {
  key: 0,
  class: "ttpr-empty-state"
}, cy = {
  key: 1,
  class: "ttpr-empty-state"
}, uy = {
  key: 2,
  class: "ttpr-empty-state"
}, dy = ["disabled"], fy = {
  key: 3,
  class: "ttpr-empty-state"
}, py = {
  key: 4,
  class: "ttpr-empty-state"
}, hy = {
  key: 5,
  class: "ttpr-empty-state"
}, my = {
  key: 6,
  class: "ttpr-empty-state ttpr-error-text"
}, gy = {
  key: 7,
  class: "ttpr-reading-column"
}, vy = {
  key: 0,
  class: "ttpr-frontmatter"
}, by = {
  key: 0,
  class: "ttpr-frontmatter-body"
}, yy = {
  key: 1,
  class: "ttpr-raw-doc"
}, wy = {
  key: 0,
  class: "ttpr-chunk-line-tag"
}, ky = { class: "ttpr-raw-pre" }, _y = ["innerHTML"], xy = ["disabled"], Sy = {
  key: 0,
  class: "ttpr-toc-pane"
}, Ty = { class: "ttpr-toc-header" }, Cy = ["aria-label"], Ey = { class: "ttpr-toc-list" }, Ay = ["title", "onClick"], gc = 3, Ry = 3, Ua = 420, vc = 1060, Iy = /* @__PURE__ */ ct({
  __name: "MarkdownReader",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ ne(null), r = /* @__PURE__ */ ne(null), l = /* @__PURE__ */ ne(gc), a = /* @__PURE__ */ ne(!1), i = /* @__PURE__ */ ne(!1), o = /* @__PURE__ */ ne(!1), u = /* @__PURE__ */ ne(!1), d = /* @__PURE__ */ ne(!1), f = /* @__PURE__ */ ne(
      typeof window < "u" ? window.innerWidth <= vc : !1
    );
    let p = null, x = null, b = null, g = null, E = 0, _ = !1;
    const k = fe(() => t.controller.activeFile.value), m = fe(() => k.value.document ?? null), w = fe(() => t.controller.viewMode.value === "raw"), T = fe(() => t.settings.state.markdownRenderer === "legacy"), S = fe(() => m.value ? w.value ? m.value.rawChunks ?? m.value.chunks : m.value.chunks : []), M = fe(() => S.value.length), I = fe(() => {
      const O = Math.min(l.value, S.value.length);
      return S.value.slice(0, O);
    }), D = fe(() => Math.max(0, M.value - I.value.length)), G = fe(
      () => k.value.status === "ready" && !!m.value?.isMarkdown && !w.value && !T.value && (m.value?.toc.length ?? 0) > 0
    ), z = fe(
      () => f.value ? d.value : t.controller.showToc.value
    ), oe = fe(() => (t.settings.state.markdownRenderer, w.value || !m.value ? [] : I.value.map((O) => ({
      index: O.index,
      startLine: O.startLine,
      endLine: O.endLine,
      html: t.controller.renderChunkHtml(O.index)
    })))), le = fe(() => {
      const O = m.value?.totalBytes ?? m.value?.totalChars ?? 0;
      return Math.max(1, Math.round(O / 1024));
    });
    function he() {
      const O = window.innerWidth <= vc;
      O !== f.value && (f.value = O, O || (d.value = !1));
    }
    function se() {
      f.value ? d.value = !d.value : t.controller.toggleToc();
    }
    function K() {
      b !== null && (cancelAnimationFrame(b), b = null), o.value = !1;
    }
    function be() {
      g !== null && (cancelAnimationFrame(g), g = null);
    }
    function J() {
      i.value = !1, x !== null && (clearTimeout(x), x = null);
    }
    function me() {
      E += 1, K(), be(), J(), a.value = !1, d.value = !1, l.value = gc, s.value && (s.value.scrollTop = 0);
    }
    Jt(
      () => `${t.controller.selectedVersionId.value ?? ""}::${k.value.path}::${k.value.file?.sha256 ?? ""}::${t.controller.viewMode.value}`,
      () => {
        me();
      }
    );
    function _e() {
      const O = s.value, F = r.value;
      if (!O || !F) return !1;
      const H = O.getBoundingClientRect(), Y = F.getBoundingClientRect();
      return H.height <= 0 && H.width <= 0 ? !1 : Y.top <= H.bottom + Ua && Y.bottom >= H.top - Ua;
    }
    function ft() {
      if (_ || D.value <= 0 || o.value) return;
      be();
      const O = E;
      Hs(() => {
        _ || O !== E || D.value <= 0 || o.value || (g = requestAnimationFrame(() => {
          g = null, !(_ || O !== E || D.value <= 0 || o.value) && _e() && Ae();
        }));
      });
    }
    function Ae() {
      D.value <= 0 || (l.value = Math.min(M.value, l.value + Ry), ft());
    }
    function $e(O, F) {
      K(), be();
      const H = Math.min(M.value, O + 1);
      if (l.value >= H) {
        F?.();
        return;
      }
      if (H - l.value <= 6) {
        l.value = H, Hs(() => F?.());
        return;
      }
      const W = E;
      o.value = !0;
      const V = () => {
        if (_ || W !== E) {
          b = null, o.value = !1;
          return;
        }
        l.value = Math.min(H, l.value + 4), l.value < H ? b = requestAnimationFrame(V) : (b = null, o.value = !1, Hs(() => {
          !_ && W === E && F?.();
        }));
      };
      b = requestAnimationFrame(V);
    }
    function Ye() {
      M.value <= 0 || $e(M.value - 1);
    }
    function ze() {
      s.value && (typeof s.value.scrollTo == "function" ? s.value.scrollTo({ top: 0, behavior: "smooth" }) : s.value.scrollTop = 0);
    }
    function Xe() {
      M.value <= 0 || $e(M.value - 1, () => {
        s.value && (typeof s.value.scrollTo == "function" ? s.value.scrollTo({ top: s.value.scrollHeight, behavior: "smooth" }) : s.value.scrollTop = s.value.scrollHeight);
      });
    }
    function rt(O) {
      try {
        return decodeURIComponent(O);
      } catch {
        return O;
      }
    }
    function pt(O) {
      return O.toLowerCase().replace(/[`*_~[\]()<>!]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
    }
    function Ie(O) {
      const F = m.value?.toc;
      if (!F || F.length === 0) return;
      const H = O.replace(/^#/, "");
      if (!H) return;
      const Y = rt(H), W = /* @__PURE__ */ new Set([
        H.toLowerCase(),
        Y.toLowerCase(),
        pt(H),
        pt(Y)
      ]);
      return F.find((V) => {
        const Z = V.id.toLowerCase(), ee = Z.startsWith("ttpr-h-") ? Z.slice(7) : Z, ie = V.text.toLowerCase(), ge = pt(V.text);
        return W.has(Z) || W.has(ee) || W.has(ie) || W.has(ge);
      });
    }
    function Wt(O) {
      f.value && (d.value = !1), $e(O.chunkIndex, () => {
        const F = s.value;
        if (!F) return;
        const H = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(O.id) : O.id, Y = F.querySelector(`[data-ttpr-heading-id="${H}"]`) ?? F.querySelector(`#${H}`);
        Y && Y.scrollIntoView?.({ behavior: "smooth", block: "start" });
      });
    }
    async function R() {
      const O = m.value?.rawText ?? k.value.file?.text;
      if (O === void 0) return;
      let F = !1;
      try {
        navigator.clipboard?.writeText && (await navigator.clipboard.writeText(O), F = !0);
      } catch {
        F = !1;
      }
      if (!F) {
        const H = document.createElement("textarea");
        H.value = O, H.style.position = "fixed", H.style.opacity = "0", document.body.appendChild(H);
        try {
          H.select(), F = !!(typeof document.execCommand == "function" && document.execCommand("copy"));
        } catch {
          F = !1;
        } finally {
          H.remove();
        }
      }
      F ? (i.value = !0, x !== null && clearTimeout(x), x = setTimeout(() => {
        i.value = !1, x = null;
      }, 1600)) : (J(), t.controller.showToast(n("reader.copyFailed")));
    }
    async function $() {
      if (!u.value) {
        u.value = !0;
        try {
          const O = await t.controller.loadParentVersion();
          O.kind === "found" ? await t.controller.compareWithParent() : O.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : O.kind === "unavailable" && t.controller.showToast(n("versions.parentUnavailable"));
        } finally {
          u.value = !1;
        }
      }
    }
    async function L(O) {
      const H = O.target?.closest("a");
      if (!H) return;
      const Y = H.getAttribute("data-ttpr-href");
      if (Y) {
        O.preventDefault();
        const V = H.getAttribute("data-ttpr-fragment") ?? void 0, Z = await t.controller.navigateInternalLink(Y, V);
        if (Z.kind === "opened") {
          const ee = Z.fragment ?? V;
          if (ee && (await Hs(), k.value.path === Z.path && k.value.status === "ready" && !T.value)) {
            const ie = Ie(ee);
            ie && Wt(ie);
          }
          return;
        }
        if (Z.kind === "cancelled") return;
        Z.kind === "missing" ? t.controller.showToast(n("reader.linkNotFound", { path: Y })) : Z.kind === "directory" ? t.controller.showToast(n("reader.directoryError", { path: Y })) : Z.kind === "unavailable" ? t.controller.showToast(n("reader.linkUnconfirmed", { path: Y })) : Z.kind === "invalid" ? t.controller.showToast(n("reader.externalLinkBlocked", { href: Y })) : Z.kind === "error" && t.controller.showToast(n("reader.readError", { message: Z.message }));
        return;
      }
      const W = H.getAttribute("href") ?? "";
      if (W.startsWith("#") && W.length > 1) {
        O.preventDefault();
        const V = W.slice(1);
        if (!T.value) {
          const ie = Ie(V);
          ie && Wt(ie);
          return;
        }
        const Z = rt(V), ee = s.value;
        if (ee) {
          const ie = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(Z) : Z, ge = ee.querySelector(`#${ie}`);
          if (ge) {
            ge.scrollIntoView?.({ behavior: "smooth", block: "start" });
            return;
          }
        }
        t.controller.showToast(n("reader.legacyTocUnavailable"));
      }
    }
    function U() {
      p?.disconnect(), p = null, !(typeof IntersectionObserver > "u" || !s.value || !r.value) && (p = new IntersectionObserver(
        (O) => {
          O.some((F) => F.isIntersecting) && Ae();
        },
        {
          root: s.value,
          rootMargin: `${Ua}px 0px`
        }
      ), p.observe(r.value));
    }
    return Jt(
      [s, r, () => D.value > 0],
      () => {
        Hs(() => U());
      },
      { flush: "post" }
    ), el(() => {
      typeof window < "u" && (he(), window.addEventListener("resize", he)), U();
    }), ia(() => {
      _ = !0, typeof window < "u" && window.removeEventListener("resize", he), p?.disconnect(), p = null, K(), be(), J();
    }), (O, F) => (C(), A("section", Jb, [
      k.value.path ? (C(), A("div", Zb, [
        c("div", ey, [
          c("span", {
            class: "ttpr-mono ttpr-reader-path",
            title: k.value.path
          }, h(k.value.path), 9, ty),
          m.value ? (C(), A("span", ny, h(y(n)("reader.linesStats", { lines: m.value.totalLines, chars: m.value.totalChars })), 1)) : Q("", !0)
        ]),
        c("div", sy, [
          m.value?.isLarge ? (C(), A("button", {
            key: 0,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: ze
          }, [
            ce(ve, {
              name: "arrow-up",
              size: 12
            }),
            c("span", null, h(y(n)("reader.jumpTop")), 1)
          ])) : Q("", !0),
          m.value?.isLarge ? (C(), A("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn is-accent",
            onClick: Xe
          }, [
            ce(ve, {
              name: "arrow-down",
              size: 12
            }),
            c("span", null, h(y(n)("reader.jumpBottom")), 1)
          ])) : Q("", !0),
          G.value ? (C(), A("button", {
            key: 2,
            type: "button",
            class: pe(["ttpr-chip-btn ttpr-toc-toggle-btn", { "is-active": z.value }]),
            onClick: se
          }, [
            ce(ve, {
              name: "toc",
              size: 12
            }),
            c("span", null, h(y(n)("reader.toc")), 1),
            c("span", ry, h(m.value.toc.length), 1)
          ], 2)) : Q("", !0),
          k.value.status === "ready" ? (C(), A("button", {
            key: 3,
            type: "button",
            class: "ttpr-chip-btn ttpr-copy-btn",
            onClick: R
          }, [
            ce(ve, {
              name: i.value ? "check" : "copy",
              size: 12
            }, null, 8, ["name"]),
            c("span", null, h(i.value ? y(n)("reader.copied") : y(n)("reader.copy")), 1)
          ])) : Q("", !0)
        ])
      ])) : Q("", !0),
      k.value.status === "ready" && m.value?.isLarge ? (C(), A("div", ly, [
        c("span", null, h(y(n)("reader.largeFileNotice", { lines: m.value.totalLines, kb: le.value })) + " · " + h(y(n)("reader.chunkProgress", {
          loaded: I.value.length,
          total: M.value,
          lines: m.value.totalLines
        })), 1),
        D.value > 0 ? (C(), A("button", {
          key: 0,
          type: "button",
          class: "ttpr-chip-btn",
          disabled: o.value,
          onClick: Ye
        }, h(y(n)("reader.loadAllChunks")), 9, ay)) : Q("", !0)
      ])) : Q("", !0),
      c("div", iy, [
        c("div", {
          ref_key: "scrollEl",
          ref: s,
          class: "ttpr-reader-scroll"
        }, [
          k.value.status === "idle" ? (C(), A("div", oy, [
            ce(ve, {
              name: "file-text",
              size: 26,
              class: "ttpr-empty-icon"
            }),
            c("span", null, h(y(n)("reader.selectFile")), 1)
          ])) : k.value.status === "loading" ? (C(), A("div", cy, h(y(n)("app.loading")), 1)) : k.value.status === "deleted" ? (C(), A("div", uy, [
            c("p", null, h(y(n)("reader.fileDeletedInVersion", { path: k.value.path })), 1),
            e.controller.selectedParentVersion.value ? (C(), A("button", {
              key: 0,
              type: "button",
              class: "ttpr-btn",
              onClick: F[0] || (F[0] = (H) => e.controller.compareWithParent())
            }, h(y(n)("versions.compareParent")), 1)) : e.controller.parentResolution?.value.kind === "not_loaded" ? (C(), A("button", {
              key: 1,
              type: "button",
              class: "ttpr-btn",
              disabled: u.value,
              onClick: $
            }, h(u.value ? y(n)("versions.loadingEarlier") : y(n)("versions.loadParent")), 9, dy)) : Q("", !0)
          ])) : k.value.status === "missing" ? (C(), A("div", fy, h(y(n)("reader.fileNotFound", { path: k.value.path })), 1)) : k.value.status === "unavailable" ? (C(), A("div", py, h(y(n)("reader.fileUnavailable", { path: k.value.path })), 1)) : k.value.status === "directory" ? (C(), A("div", hy, h(y(n)("reader.directoryError", { path: k.value.path })), 1)) : k.value.status === "error" ? (C(), A("div", my, h(y(n)("reader.readError", { message: k.value.errorMessage ?? "" })), 1)) : k.value.status === "ready" && m.value ? (C(), A("div", gy, [
            m.value.frontmatter && !w.value ? (C(), A("div", vy, [
              c("button", {
                type: "button",
                class: "ttpr-frontmatter-toggle",
                onClick: F[1] || (F[1] = (H) => a.value = !a.value)
              }, [
                ce(ve, {
                  name: a.value ? "chevron-down" : "chevron-right",
                  size: 13
                }, null, 8, ["name"]),
                c("span", null, h(y(n)("reader.frontmatter")), 1)
              ]),
              a.value ? (C(), A("pre", by, h(m.value.frontmatter), 1)) : Q("", !0)
            ])) : Q("", !0),
            w.value ? (C(), A("div", yy, [
              (C(!0), A(te, null, Me(I.value, (H) => (C(), A("div", {
                key: `raw-${H.index}`,
                class: "ttpr-chunk-block ttpr-raw-chunk"
              }, [
                M.value > 1 ? (C(), A("div", wy, " L" + h(H.startLine) + "–" + h(H.endLine), 1)) : Q("", !0),
                c("pre", ky, h(H.text), 1)
              ]))), 128))
            ])) : (C(), A("article", {
              key: 2,
              class: "ttpr-markdown-body",
              onClick: L
            }, [
              (C(!0), A(te, null, Me(oe.value, (H) => (C(), A("section", {
                key: `md-${H.index}`,
                class: "ttpr-chunk-block",
                innerHTML: H.html
              }, null, 8, _y))), 128))
            ])),
            D.value > 0 ? (C(), A("div", {
              key: 3,
              ref_key: "sentinelEl",
              ref: r,
              class: "ttpr-chunk-footer"
            }, [
              c("button", {
                type: "button",
                class: "ttpr-btn",
                onClick: Ae
              }, h(y(n)("reader.loadMoreChunks", { n: D.value })), 1),
              c("button", {
                type: "button",
                class: "ttpr-btn ttpr-btn-ghost",
                disabled: o.value,
                onClick: Ye
              }, h(y(n)("reader.loadAllChunks")), 9, xy)
            ], 512)) : Q("", !0)
          ])) : Q("", !0)
        ], 512),
        G.value && z.value ? (C(), A("aside", Sy, [
          c("div", Ty, [
            c("span", null, h(y(n)("reader.toc")), 1),
            f.value ? (C(), A("button", {
              key: 0,
              type: "button",
              class: "ttpr-ghost-icon-btn ttpr-toc-close-btn",
              "aria-label": y(n)("app.close"),
              onClick: F[2] || (F[2] = (H) => d.value = !1)
            }, [
              ce(ve, {
                name: "close",
                size: 13
              })
            ], 8, Cy)) : Q("", !0)
          ]),
          c("nav", Ey, [
            (C(!0), A(te, null, Me(m.value.toc, (H) => (C(), A("button", {
              key: H.id,
              type: "button",
              class: pe(["ttpr-toc-item", `is-level-${H.level}`]),
              title: H.text,
              onClick: (Y) => Wt(H)
            }, h(H.text), 11, Ay))), 128))
          ])
        ])) : Q("", !0)
      ])
    ]));
  }
}), My = { class: "ttpr-recall-hit-head" }, $y = { class: "ttpr-recall-hit-loc" }, Ly = { class: "ttpr-pill ttpr-mono ttpr-recall-hit-line" }, Py = { class: "ttpr-pill ttpr-mono ttpr-recall-hit-ord" }, Oy = ["aria-expanded"], Ny = {
  key: 0,
  class: "ttpr-recall-score-rows"
}, Dy = { class: "ttpr-recall-score-q ttpr-mono" }, Fy = {
  key: 0,
  class: "ttpr-recall-score-pill is-vec ttpr-mono"
}, Uy = {
  key: 1,
  class: "ttpr-recall-score-pill is-bm25 ttpr-mono"
}, By = { class: "ttpr-recall-score-pill is-rrf ttpr-mono" }, Hy = {
  key: 2,
  class: "ttpr-recall-score-pill is-rerank ttpr-mono"
}, zy = {
  key: 3,
  class: "ttpr-recall-score-pill is-fallback"
}, Ky = {
  key: 2,
  class: "ttpr-recall-hit-body"
}, Vy = {
  key: 0,
  class: "ttpr-recall-hit-ctx"
}, Wy = { class: "ttpr-recall-hit-ctx-label" }, qy = { class: "ttpr-recall-hit-text" }, jy = {
  key: 1,
  class: "ttpr-recall-hit-ctx"
}, Gy = { class: "ttpr-recall-hit-ctx-label" }, ef = /* @__PURE__ */ ct({
  __name: "RecallHitCard",
  props: {
    hit: {},
    defaultExpanded: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ ne(t.defaultExpanded);
    function r() {
      s.value = !s.value;
    }
    function l(a, i = 3) {
      return Number.isFinite(a) ? a.toFixed(i) : "—";
    }
    return (a, i) => (C(), A("article", {
      class: pe(["ttpr-recall-hit", { "is-expanded": s.value }])
    }, [
      c("div", My, [
        c("div", $y, [
          c("span", Ly, "L" + h(e.hit.lineNo), 1),
          c("span", Py, "#" + h(e.hit.ordinal), 1),
          (C(!0), A(te, null, Me(e.hit.matchedQueries, (o) => (C(), A("span", {
            key: o,
            class: "ttpr-pill ttpr-pill-accent ttpr-mono ttpr-recall-q-tag"
          }, " Q" + h(o + 1), 1))), 128))
        ]),
        c("button", {
          type: "button",
          class: "ttpr-chip-btn ttpr-recall-hit-toggle",
          "aria-expanded": s.value,
          onClick: r
        }, [
          ce(ve, {
            name: s.value ? "chevron-down" : "chevron-right",
            size: 12
          }, null, 8, ["name"]),
          c("span", null, h(s.value ? y(n)("recall.hitCollapse") : y(n)("recall.hitExpand")), 1)
        ], 8, Oy)
      ]),
      e.hit.scores.length > 0 ? (C(), A("div", Ny, [
        (C(!0), A(te, null, Me(e.hit.scores, (o, u) => (C(), A("div", {
          key: `${o.queryIndex}-${u}`,
          class: "ttpr-recall-score-row"
        }, [
          c("span", Dy, "Q" + h(o.queryIndex + 1), 1),
          o.cosine !== void 0 ? (C(), A("span", Fy, [
            Hn(" vec " + h(l(o.cosine, 3)), 1),
            o.vectorRank !== void 0 ? (C(), A(te, { key: 0 }, [
              Hn(" (#" + h(o.vectorRank) + ")", 1)
            ], 64)) : Q("", !0)
          ])) : Q("", !0),
          o.bm25 !== void 0 ? (C(), A("span", Uy, [
            Hn(" bm25 " + h(l(o.bm25, 2)), 1),
            o.bm25Rank !== void 0 ? (C(), A(te, { key: 0 }, [
              Hn(" (#" + h(o.bm25Rank) + ")", 1)
            ], 64)) : Q("", !0)
          ])) : Q("", !0),
          c("span", By, " rrf " + h(l(o.rrf, 4)), 1),
          o.rerank !== void 0 ? (C(), A("span", Hy, " rerank " + h(l(o.rerank, 3)), 1)) : Q("", !0),
          o.rerankFallback ? (C(), A("span", zy, h(y(n)("recall.hitFallback")), 1)) : Q("", !0)
        ]))), 128))
      ])) : Q("", !0),
      s.value ? Q("", !0) : (C(), A("button", {
        key: 1,
        type: "button",
        class: "ttpr-recall-hit-collapsed-hint",
        onClick: r
      }, h(y(n)("recall.hitHiddenHint")), 1)),
      s.value ? (C(), A("div", Ky, [
        e.hit.contextBefore.length > 0 ? (C(), A("div", Vy, [
          c("div", Wy, h(y(n)("recall.hitContextBefore")), 1),
          (C(!0), A(te, null, Me(e.hit.contextBefore, (o, u) => (C(), A("p", {
            key: `b-${u}`,
            class: "ttpr-recall-hit-ctx-line"
          }, h(o), 1))), 128))
        ])) : Q("", !0),
        c("p", qy, h(e.hit.text), 1),
        e.hit.contextAfter.length > 0 ? (C(), A("div", jy, [
          c("div", Gy, h(y(n)("recall.hitContextAfter")), 1),
          (C(!0), A(te, null, Me(e.hit.contextAfter, (o, u) => (C(), A("p", {
            key: `a-${u}`,
            class: "ttpr-recall-hit-ctx-line"
          }, h(o), 1))), 128))
        ])) : Q("", !0)
      ])) : Q("", !0)
    ], 2));
  }
}), Yy = { class: "ttpr-recall-sandbox-scroll" }, Xy = { class: "ttpr-recall-sandbox-inner" }, Qy = { class: "ttpr-recall-card" }, Jy = { class: "ttpr-recall-card-head" }, Zy = { class: "ttpr-recall-card-title-wrap" }, ew = { class: "ttpr-recall-card-title" }, tw = { class: "ttpr-pill ttpr-mono" }, nw = { class: "ttpr-recall-card-desc" }, sw = { class: "ttpr-recall-field" }, rw = { class: "ttpr-recall-field-label" }, lw = ["placeholder", "onKeydown"], aw = { class: "ttpr-recall-num-grid ttpr-recall-sandbox-overrides" }, iw = { class: "ttpr-recall-field" }, ow = { class: "ttpr-recall-field-label" }, cw = { class: "ttpr-recall-field" }, uw = { class: "ttpr-recall-field-label" }, dw = { class: "ttpr-recall-field" }, fw = { class: "ttpr-recall-field-label" }, pw = { class: "ttpr-recall-field" }, hw = { class: "ttpr-recall-field-label" }, mw = ["placeholder"], gw = { class: "ttpr-recall-field is-span2" }, vw = { class: "ttpr-recall-field-label" }, bw = ["placeholder"], yw = { class: "ttpr-recall-check" }, ww = {
  key: 0,
  class: "ttpr-error-text",
  role: "alert"
}, kw = { class: "ttpr-recall-card-actions" }, _w = ["disabled"], xw = {
  key: 0,
  class: "ttpr-recall-card ttpr-recall-error-card",
  role: "alert"
}, Sw = { class: "ttpr-recall-card" }, Tw = { class: "ttpr-recall-block-title-row" }, Cw = { class: "ttpr-recall-block-title" }, Ew = { class: "ttpr-recall-cache-stat ttpr-mono" }, Aw = {
  class: "ttpr-recall-timing-bar",
  "aria-hidden": "true"
}, Rw = { class: "ttpr-recall-timing-legend ttpr-mono" }, Iw = { class: "ttpr-recall-timing-item is-total" }, Mw = {
  key: 0,
  class: "ttpr-recall-reason-list"
}, $w = { class: "ttpr-recall-card" }, Lw = { class: "ttpr-recall-block-title" }, Pw = {
  key: 0,
  class: "ttpr-recall-empty-inline"
}, Ow = {
  key: 1,
  class: "ttpr-recall-hit-list"
}, Nw = { class: "ttpr-recall-card" }, Dw = { class: "ttpr-recall-block-title-row" }, Fw = { class: "ttpr-recall-block-title" }, Uw = ["disabled"], Bw = { class: "ttpr-recall-preview-pre ttpr-mono" }, Hw = /* @__PURE__ */ ct({
  __name: "RecallSandbox",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ ne(""), r = /* @__PURE__ */ ne(t.recallUi.settings.pull.topK), l = /* @__PURE__ */ ne(t.recallUi.settings.pull.excludeRecentLines), a = /* @__PURE__ */ ne(t.recallUi.settings.pull.contextLines), i = /* @__PURE__ */ ne(""), o = /* @__PURE__ */ ne(t.recallUi.settings.rerank.enabled), u = /* @__PURE__ */ ne(
      t.recallUi.settings.rerank.threshold === null ? "" : String(t.recallUi.settings.rerank.threshold)
    ), d = /* @__PURE__ */ ne(null), f = /* @__PURE__ */ ne(!1), p = fe(
      () => s.value.split(/\r?\n/).map((k) => k.trim()).filter((k) => k.length > 0).slice(0, 6)
    ), x = fe(() => t.recallUi.sandboxResult.value), b = fe(() => {
      const k = x.value?.trace.timings;
      if (!k) return [];
      const m = k.readMs + k.embeddingMs + k.bm25Ms + k.rerankMs, w = Math.max(1, m, k.totalMs);
      return [
        { key: "read", label: n("recall.timingRead"), ms: k.readMs, pct: k.readMs / w * 100 },
        {
          key: "embedding",
          label: n("recall.timingEmbedding"),
          ms: k.embeddingMs,
          pct: k.embeddingMs / w * 100
        },
        { key: "bm25", label: n("recall.timingBm25"), ms: k.bm25Ms, pct: k.bm25Ms / w * 100 },
        {
          key: "rerank",
          label: n("recall.timingRerank"),
          ms: k.rerankMs,
          pct: k.rerankMs / w * 100
        }
      ];
    });
    function g(k) {
      if (k == null) return null;
      const m = String(k).trim();
      if (!m) return null;
      const w = Number(m);
      return Number.isFinite(w) ? w : null;
    }
    async function E() {
      if (t.recallUi.sandboxRunning.value) return;
      const k = p.value;
      if (k.length === 0) {
        d.value = n("recall.sandboxEmptyQuery");
        return;
      }
      d.value = null, f.value = !1;
      const m = Number.isFinite(r.value) ? Math.max(1, Math.min(20, Math.floor(r.value))) : 5, w = Number.isFinite(l.value) ? Math.max(0, Math.floor(l.value)) : 0, T = Number.isFinite(a.value) ? Math.max(0, Math.min(3, Math.floor(a.value))) : 0, S = i.value.trim();
      await t.recallUi.runSandboxSearch({
        queries: k,
        topK: m,
        excludeRecentLines: w,
        contextLines: T,
        rerankEnabled: o.value,
        rerankThreshold: g(u.value),
        ...S ? { filePath: S } : {}
      });
    }
    async function _() {
      const k = x.value?.renderedText;
      if (k)
        try {
          await navigator.clipboard.writeText(k), f.value = !0, setTimeout(() => {
            f.value = !1;
          }, 1800);
        } catch {
          f.value = !1;
        }
    }
    return (k, m) => (C(), A("div", Yy, [
      c("div", Xy, [
        c("section", Qy, [
          c("div", Jy, [
            c("div", Zy, [
              ce(ve, {
                name: "search",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", ew, h(y(n)("recall.sandboxTitle")), 1)
            ]),
            c("span", tw, h(y(n)("recall.sandboxQueryCount", { n: p.value.length })), 1)
          ]),
          c("p", nw, h(y(n)("recall.sandboxDesc")), 1),
          c("label", sw, [
            c("span", rw, h(y(n)("recall.sandboxQueriesLabel")), 1),
            Tt(c("textarea", {
              "onUpdate:modelValue": m[0] || (m[0] = (w) => s.value = w),
              rows: "4",
              class: "ttpr-input ttpr-recall-textarea",
              placeholder: y(n)("recall.sandboxQueriesPlaceholder"),
              onKeydown: Dn(Nt(E, ["ctrl", "prevent"]), ["enter"])
            }, null, 40, lw), [
              [Dt, s.value]
            ])
          ]),
          c("div", aw, [
            c("label", iw, [
              c("span", ow, h(y(n)("recall.sandboxTopK")), 1),
              Tt(c("input", {
                "onUpdate:modelValue": m[1] || (m[1] = (w) => r.value = w),
                type: "number",
                min: "1",
                max: "20",
                class: "ttpr-input ttpr-mono ttpr-sandbox-topk"
              }, null, 512), [
                [
                  Dt,
                  r.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", cw, [
              c("span", uw, h(y(n)("recall.sandboxExcludeRecent")), 1),
              Tt(c("input", {
                "onUpdate:modelValue": m[2] || (m[2] = (w) => l.value = w),
                type: "number",
                min: "0",
                max: "500",
                class: "ttpr-input ttpr-mono ttpr-sandbox-exclude"
              }, null, 512), [
                [
                  Dt,
                  l.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", dw, [
              c("span", fw, h(y(n)("recall.sandboxContextLines")), 1),
              Tt(c("input", {
                "onUpdate:modelValue": m[3] || (m[3] = (w) => a.value = w),
                type: "number",
                min: "0",
                max: "3",
                class: "ttpr-input ttpr-mono ttpr-sandbox-context"
              }, null, 512), [
                [
                  Dt,
                  a.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", pw, [
              c("span", hw, h(y(n)("recall.sandboxRerankThreshold")), 1),
              Tt(c("input", {
                "onUpdate:modelValue": m[4] || (m[4] = (w) => u.value = w),
                type: "number",
                step: "0.05",
                min: "0",
                max: "1",
                class: "ttpr-input ttpr-mono ttpr-sandbox-threshold",
                placeholder: y(n)("recall.thresholdPlaceholder")
              }, null, 8, mw), [
                [Dt, u.value]
              ])
            ]),
            c("label", gw, [
              c("span", vw, h(y(n)("recall.sandboxFilePath")), 1),
              Tt(c("input", {
                "onUpdate:modelValue": m[5] || (m[5] = (w) => i.value = w),
                type: "text",
                class: "ttpr-input ttpr-mono",
                placeholder: y(n)("recall.sandboxFilePathPlaceholder"),
                autocomplete: "off",
                spellcheck: "false"
              }, null, 8, bw), [
                [Dt, i.value]
              ])
            ])
          ]),
          c("label", yw, [
            Tt(c("input", {
              "onUpdate:modelValue": m[6] || (m[6] = (w) => o.value = w),
              type: "checkbox",
              class: "ttpr-sandbox-rerank-toggle"
            }, null, 512), [
              [Yh, o.value]
            ]),
            c("span", null, h(y(n)("recall.sandboxRerankToggle")), 1)
          ]),
          d.value ? (C(), A("div", ww, h(d.value), 1)) : Q("", !0),
          c("div", kw, [
            c("button", {
              type: "button",
              class: "ttpr-btn ttpr-recall-btn-primary ttpr-sandbox-run-btn",
              disabled: e.recallUi.sandboxRunning.value,
              onClick: E
            }, [
              ce(ve, {
                name: "play",
                size: 12
              }),
              c("span", null, h(e.recallUi.sandboxRunning.value ? y(n)("recall.sandboxRunning") : y(n)("recall.sandboxRun")), 1)
            ], 8, _w),
            e.recallUi.sandboxRunning.value ? (C(), A("button", {
              key: 0,
              type: "button",
              class: "ttpr-btn ttpr-recall-btn-warn ttpr-sandbox-cancel-btn",
              onClick: m[7] || (m[7] = (w) => e.recallUi.cancelSandboxSearch())
            }, [
              ce(ve, {
                name: "stop",
                size: 12
              }),
              c("span", null, h(y(n)("recall.sandboxCancel")), 1)
            ])) : Q("", !0)
          ])
        ]),
        e.recallUi.sandboxError.value ? (C(), A("div", xw, [
          ce(ve, {
            name: "alert",
            size: 15
          }),
          c("span", null, h(e.recallUi.sandboxError.value), 1)
        ])) : Q("", !0),
        x.value ? (C(), A(te, { key: 1 }, [
          c("section", Sw, [
            c("div", Tw, [
              c("span", Cw, h(y(n)("recall.traceTimings")), 1),
              c("span", Ew, h(y(n)("recall.traceCacheStats", {
                hits: x.value.trace.cacheHits,
                embedded: x.value.trace.embeddedCount
              })), 1)
            ]),
            c("div", Aw, [
              (C(!0), A(te, null, Me(b.value, (w) => (C(), A("div", {
                key: w.key,
                class: pe(["ttpr-recall-timing-seg", `is-${w.key}`]),
                style: kt({ width: `${w.pct}%` })
              }, null, 6))), 128))
            ]),
            c("div", Rw, [
              (C(!0), A(te, null, Me(b.value, (w) => (C(), A("span", {
                key: w.key,
                class: "ttpr-recall-timing-item"
              }, [
                c("span", {
                  class: pe(["ttpr-recall-timing-dot", `is-${w.key}`])
                }, null, 2),
                c("span", null, h(w.label) + " " + h(Math.round(w.ms)) + "ms", 1)
              ]))), 128)),
              c("span", Iw, h(y(n)("recall.timingTotal")) + " " + h(Math.round(x.value.trace.timings.totalMs)) + "ms ", 1)
            ]),
            x.value.reasons.length > 0 ? (C(), A("ul", Mw, [
              (C(!0), A(te, null, Me(x.value.reasons, (w, T) => (C(), A("li", {
                key: T,
                class: "ttpr-recall-reason-item"
              }, [
                ce(ve, {
                  name: "alert",
                  size: 13
                }),
                c("span", null, h(w), 1)
              ]))), 128))
            ])) : Q("", !0)
          ]),
          c("section", $w, [
            c("div", Lw, h(y(n)("recall.traceHits", { n: x.value.hits.length })), 1),
            x.value.hits.length === 0 ? (C(), A("div", Pw, h(y(n)("recall.sandboxNoHits")), 1)) : (C(), A("div", Ow, [
              (C(!0), A(te, null, Me(x.value.hits, (w) => (C(), Bt(ef, {
                key: `${w.lineNo}-${w.ordinal}`,
                hit: w
              }, null, 8, ["hit"]))), 128))
            ]))
          ]),
          c("section", Nw, [
            c("div", Dw, [
              c("span", Fw, h(y(n)("recall.sandboxRenderedTitle")), 1),
              c("button", {
                type: "button",
                class: "ttpr-chip-btn",
                disabled: !x.value.renderedText,
                onClick: _
              }, [
                ce(ve, {
                  name: f.value ? "check" : "copy",
                  size: 12
                }, null, 8, ["name"]),
                c("span", null, h(f.value ? y(n)("reader.copied") : y(n)("recall.sandboxCopyOutput")), 1)
              ], 8, Uw)
            ]),
            c("pre", Bw, h(x.value.renderedText), 1)
          ])
        ], 64)) : Q("", !0)
      ])
    ]));
  }
}), zw = ["data-service"], Kw = { class: "ttpr-recall-card-head" }, Vw = { class: "ttpr-recall-card-title-wrap" }, Ww = { class: "ttpr-recall-card-title" }, qw = {
  key: 0,
  class: "ttpr-recall-check ttpr-recall-rerank-toggle"
}, jw = ["checked"], Gw = { class: "ttpr-recall-form-grid" }, Yw = { class: "ttpr-recall-field is-full" }, Xw = { class: "ttpr-recall-field-label" }, Qw = ["placeholder"], Jw = { class: "ttpr-recall-field-hint" }, Zw = { class: "ttpr-recall-field is-full" }, e1 = { class: "ttpr-recall-field-label" }, t1 = ["placeholder"], n1 = { class: "ttpr-recall-field" }, s1 = { class: "ttpr-recall-field-label" }, r1 = ["placeholder"], l1 = { class: "ttpr-recall-field" }, a1 = { class: "ttpr-recall-field-label" }, i1 = { class: "ttpr-recall-field" }, o1 = { class: "ttpr-recall-field-label" }, c1 = ["placeholder"], u1 = { class: "ttpr-recall-field" }, d1 = { class: "ttpr-recall-field-label" }, f1 = ["value"], p1 = { class: "ttpr-recall-check" }, h1 = ["checked"], m1 = { class: "ttpr-recall-key-box" }, g1 = { class: "ttpr-recall-field-label" }, v1 = { class: "ttpr-recall-key-row" }, b1 = ["placeholder", "onKeydown"], y1 = ["disabled"], w1 = ["disabled"], k1 = { class: "ttpr-recall-card-actions" }, _1 = ["disabled"], x1 = { class: "ttpr-recall-test-head" }, S1 = {
  key: 0,
  class: "ttpr-mono"
}, T1 = {
  key: 1,
  class: "ttpr-mono"
}, C1 = {
  key: 0,
  class: "ttpr-recall-test-url ttpr-mono"
}, E1 = {
  key: 1,
  class: "ttpr-recall-test-err"
}, bc = /* @__PURE__ */ ct({
  __name: "ModelConnectionForm",
  props: {
    service: {},
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = fe(() => t.service === "embedding"), r = fe(
      () => s.value ? t.recallUi.embeddingCredential.value : t.recallUi.rerankCredential.value
    ), l = fe(
      () => s.value ? "https://dashscope.aliyuncs.com/compatible-mode/v1" : "https://api.siliconflow.cn/v1"
    ), a = fe(
      () => s.value ? "qwen3.7-text-embedding-flash" : "BAAI/bge-reranker-v2-m3"
    ), i = /* @__PURE__ */ ne(
      s.value ? t.recallUi.settings.embedding.endpoint : t.recallUi.settings.rerank.endpoint
    ), o = /* @__PURE__ */ ne(
      s.value ? t.recallUi.settings.embedding.model : t.recallUi.settings.rerank.model
    ), u = /* @__PURE__ */ ne(
      t.recallUi.settings.embedding.dimensions === null ? "" : String(t.recallUi.settings.embedding.dimensions)
    ), d = /* @__PURE__ */ ne(t.recallUi.settings.embedding.batchSize), f = /* @__PURE__ */ ne(
      t.recallUi.settings.rerank.threshold === null ? "" : String(t.recallUi.settings.rerank.threshold)
    ), p = /* @__PURE__ */ ne(t.recallUi.settings.rerank.concurrency), x = /* @__PURE__ */ ne(
      s.value ? t.recallUi.settings.embedding.useProxy : t.recallUi.settings.rerank.useProxy
    ), b = /* @__PURE__ */ ne(t.recallUi.settings.rerank.enabled);
    Jt(
      () => t.recallUi.settings.embedding,
      (J) => {
        s.value && (i.value = J.endpoint, o.value = J.model, u.value = J.dimensions === null ? "" : String(J.dimensions), d.value = J.batchSize, x.value = J.useProxy);
      },
      { deep: !0 }
    ), Jt(
      () => t.recallUi.settings.rerank,
      (J) => {
        s.value || (i.value = J.endpoint, o.value = J.model, f.value = J.threshold === null ? "" : String(J.threshold), p.value = J.concurrency, x.value = J.useProxy, b.value = J.enabled);
      },
      { deep: !0 }
    );
    const g = /* @__PURE__ */ ne(null), E = /* @__PURE__ */ ne(!1), _ = /* @__PURE__ */ ne(!1), k = /* @__PURE__ */ ne(null), m = /* @__PURE__ */ ne(!1), w = /* @__PURE__ */ ne(!1), T = /* @__PURE__ */ ne(null), S = fe(() => r.value.configured ? r.value.maskedPreview ? n("recall.apiKeyConfigured", { preview: r.value.maskedPreview }) : n("recall.apiKeyConfiguredNoPreview") : n("recall.apiKeyUnconfigured"));
    function M(J) {
      if (J == null) return null;
      const me = String(J).trim();
      if (!me) return null;
      const _e = Number(me);
      return !Number.isFinite(_e) || _e <= 0 ? null : Math.floor(_e);
    }
    function I(J) {
      if (J == null) return null;
      const me = String(J).trim();
      if (!me) return null;
      const _e = Number(me);
      return Number.isFinite(_e) ? _e : null;
    }
    function D() {
      if (s.value) {
        const J = Number.isFinite(d.value) ? Math.max(1, Math.min(128, Math.floor(d.value))) : t.recallUi.settings.embedding.batchSize;
        d.value = J, t.recallUi.updateSettings({
          embedding: {
            ...t.recallUi.settings.embedding,
            endpoint: i.value.trim(),
            model: o.value.trim(),
            dimensions: M(u.value),
            batchSize: J,
            useProxy: x.value
          }
        });
      } else
        t.recallUi.updateSettings({
          rerank: {
            ...t.recallUi.settings.rerank,
            enabled: b.value,
            endpoint: i.value.trim(),
            model: o.value.trim(),
            threshold: I(f.value),
            concurrency: p.value === 3 ? 3 : 2,
            useProxy: x.value
          }
        });
    }
    function G(J) {
      b.value = J.target.checked, D();
    }
    function z(J) {
      x.value = J.target.checked, D();
    }
    function oe(J) {
      const me = Number(J.target.value);
      p.value = me === 3 ? 3 : 2, D();
    }
    function le() {
      E.value = !!g.value?.value.trim(), k.value = null;
    }
    async function he() {
      const J = g.value, me = J?.value.trim() ?? "";
      if (!(!me || _.value)) {
        J && (J.value = ""), E.value = !1, _.value = !0, k.value = null, m.value = !1;
        try {
          await t.recallUi.saveCredential(t.service, me), k.value = n("recall.apiKeySavedHint");
        } catch (_e) {
          m.value = !0, k.value = _e instanceof Error ? _e.message : String(_e);
        } finally {
          _.value = !1;
        }
      }
    }
    async function se() {
      if (!_.value) {
        g.value && (g.value.value = ""), E.value = !1, _.value = !0, k.value = null, m.value = !1;
        try {
          await t.recallUi.clearCredential(t.service), k.value = n("recall.apiKeyClearedHint");
        } catch (J) {
          m.value = !0, k.value = J instanceof Error ? J.message : String(J);
        } finally {
          _.value = !1;
        }
      }
    }
    async function K() {
      if (w.value) return;
      w.value = !0, T.value = null;
      const J = Date.now(), me = g.value?.value.trim() || void 0;
      try {
        const _e = {
          endpoint: i.value.trim(),
          model: o.value.trim(),
          ...s.value ? { dimensions: M(u.value) } : {},
          useProxy: x.value,
          ...me ? { ephemeralApiKey: me } : {}
        };
        T.value = await t.recallUi.testModel(t.service, _e);
      } catch (_e) {
        T.value = {
          ok: !1,
          service: t.service,
          latencyMs: Math.max(0, Date.now() - J),
          resolvedUrl: "",
          errorMessage: _e instanceof Error ? _e.message : String(_e)
        };
      } finally {
        w.value = !1;
      }
    }
    function be(J) {
      return J.map((me) => Number.isFinite(me) ? me.toFixed(3) : "—").join(", ");
    }
    return (J, me) => (C(), A("section", {
      class: "ttpr-recall-card ttpr-recall-model-card",
      "data-service": e.service
    }, [
      c("div", Kw, [
        c("div", Vw, [
          ce(ve, {
            name: "plug",
            size: 15,
            class: "ttpr-recall-card-icon"
          }),
          c("h3", Ww, h(s.value ? y(n)("recall.embeddingTitle") : y(n)("recall.rerankTitle")), 1)
        ]),
        c("span", {
          class: pe(["ttpr-pill ttpr-recall-cred-pill", r.value.configured ? "is-configured" : "is-unconfigured"])
        }, [
          ce(ve, {
            name: "key",
            size: 11
          }),
          c("span", null, h(S.value), 1)
        ], 2)
      ]),
      s.value ? Q("", !0) : (C(), A("label", qw, [
        c("input", {
          type: "checkbox",
          checked: b.value,
          onChange: G
        }, null, 40, jw),
        c("span", null, h(y(n)("recall.rerankEnable")), 1)
      ])),
      c("div", Gw, [
        c("label", Yw, [
          c("span", Xw, h(y(n)("recall.endpointLabel")), 1),
          Tt(c("input", {
            "onUpdate:modelValue": me[0] || (me[0] = (_e) => i.value = _e),
            type: "text",
            class: "ttpr-input ttpr-mono",
            placeholder: l.value,
            autocomplete: "off",
            spellcheck: "false",
            onChange: D
          }, null, 40, Qw), [
            [Dt, i.value]
          ]),
          c("span", Jw, h(y(n)("recall.endpointHint")), 1)
        ]),
        c("label", Zw, [
          c("span", e1, h(y(n)("recall.modelLabel")), 1),
          Tt(c("input", {
            "onUpdate:modelValue": me[1] || (me[1] = (_e) => o.value = _e),
            type: "text",
            class: "ttpr-input ttpr-mono",
            placeholder: a.value,
            autocomplete: "off",
            spellcheck: "false",
            onChange: D
          }, null, 40, t1), [
            [Dt, o.value]
          ])
        ]),
        s.value ? (C(), A(te, { key: 0 }, [
          c("label", n1, [
            c("span", s1, h(y(n)("recall.dimensionsLabel")), 1),
            Tt(c("input", {
              "onUpdate:modelValue": me[2] || (me[2] = (_e) => u.value = _e),
              type: "number",
              min: "1",
              class: "ttpr-input ttpr-mono",
              placeholder: y(n)("recall.dimensionsPlaceholder"),
              onChange: D
            }, null, 40, r1), [
              [Dt, u.value]
            ])
          ]),
          c("label", l1, [
            c("span", a1, h(y(n)("recall.batchSizeLabel")), 1),
            Tt(c("input", {
              "onUpdate:modelValue": me[3] || (me[3] = (_e) => d.value = _e),
              type: "number",
              min: "1",
              max: "128",
              class: "ttpr-input ttpr-mono",
              onChange: D
            }, null, 544), [
              [
                Dt,
                d.value,
                void 0,
                { number: !0 }
              ]
            ])
          ])
        ], 64)) : (C(), A(te, { key: 1 }, [
          c("label", i1, [
            c("span", o1, h(y(n)("recall.thresholdLabel")), 1),
            Tt(c("input", {
              "onUpdate:modelValue": me[4] || (me[4] = (_e) => f.value = _e),
              type: "number",
              step: "0.05",
              min: "0",
              max: "1",
              class: "ttpr-input ttpr-mono",
              placeholder: y(n)("recall.thresholdPlaceholder"),
              onChange: D
            }, null, 40, c1), [
              [Dt, f.value]
            ])
          ]),
          c("label", u1, [
            c("span", d1, h(y(n)("recall.concurrencyLabel")), 1),
            c("select", {
              class: "ttpr-select ttpr-mono",
              value: p.value,
              onChange: oe
            }, [...me[5] || (me[5] = [
              c("option", { value: 2 }, "2", -1),
              c("option", { value: 3 }, "3", -1)
            ])], 40, f1)
          ])
        ], 64))
      ]),
      c("label", p1, [
        c("input", {
          type: "checkbox",
          checked: x.value,
          onChange: z
        }, null, 40, h1),
        c("span", null, h(y(n)("recall.useProxy")), 1)
      ]),
      c("div", m1, [
        c("div", g1, h(y(n)("recall.apiKeyLabel")), 1),
        c("div", v1, [
          c("input", {
            ref_key: "keyInputRef",
            ref: g,
            type: "password",
            class: "ttpr-input ttpr-mono ttpr-recall-key-input",
            placeholder: y(n)("recall.apiKeyPlaceholder"),
            autocomplete: "off",
            spellcheck: "false",
            onInput: le,
            onKeydown: Dn(Nt(he, ["prevent"]), ["enter"])
          }, null, 40, b1),
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-recall-save-key-btn",
            disabled: !E.value || _.value,
            onClick: he
          }, h(_.value ? y(n)("recall.apiKeySaving") : y(n)("recall.apiKeySave")), 9, y1),
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-btn-ghost ttpr-recall-clear-key-btn",
            disabled: !r.value.configured || _.value,
            onClick: se
          }, h(y(n)("recall.apiKeyClear")), 9, w1)
        ]),
        k.value ? (C(), A("div", {
          key: 0,
          class: pe(["ttpr-recall-key-notice", { "is-error": m.value }])
        }, h(k.value), 3)) : Q("", !0)
      ]),
      c("div", k1, [
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-test-btn",
          disabled: w.value,
          onClick: K
        }, [
          ce(ve, {
            name: "plug",
            size: 13
          }),
          c("span", null, h(w.value ? y(n)("recall.testing") : y(n)("recall.testConnection")), 1)
        ], 8, _1)
      ]),
      T.value ? (C(), A("div", {
        key: 1,
        class: pe(["ttpr-recall-test-result", T.value.ok ? "is-ok" : "is-err"]),
        role: "status"
      }, [
        c("div", x1, [
          c("strong", null, h(T.value.ok ? y(n)("recall.testOk", { ms: Math.round(T.value.latencyMs) }) : y(n)("recall.testFailed", { ms: Math.round(T.value.latencyMs) })), 1),
          T.value.ok && T.value.dimensions !== void 0 ? (C(), A("span", S1, h(y(n)("recall.testDimensions", { dim: T.value.dimensions })), 1)) : Q("", !0),
          T.value.ok && T.value.sampleScores && T.value.sampleScores.length > 0 ? (C(), A("span", T1, h(y(n)("recall.testScores", { scores: be(T.value.sampleScores) })), 1)) : Q("", !0)
        ]),
        T.value.resolvedUrl ? (C(), A("div", C1, h(y(n)("recall.testResolvedUrl", { url: T.value.resolvedUrl })), 1)) : Q("", !0),
        !T.value.ok && T.value.errorMessage ? (C(), A("div", E1, h(T.value.errorMessage), 1)) : Q("", !0)
      ], 2)) : Q("", !0)
    ], 8, zw));
  }
}), A1 = { class: "ttpr-recall-card ttpr-recall-index-card" }, R1 = { class: "ttpr-recall-card-head" }, I1 = { class: "ttpr-recall-card-title-wrap" }, M1 = { class: "ttpr-recall-card-title" }, $1 = ["disabled"], L1 = {
  key: 0,
  class: "ttpr-recall-empty-inline"
}, P1 = {
  key: 1,
  class: "ttpr-recall-empty-inline"
}, O1 = { class: "ttpr-recall-index-meta" }, N1 = { class: "ttpr-recall-meta-item" }, D1 = { class: "ttpr-recall-meta-label" }, F1 = { class: "ttpr-recall-meta-val ttpr-mono" }, U1 = {
  key: 0,
  class: "ttpr-pill"
}, B1 = { class: "ttpr-recall-meta-item" }, H1 = { class: "ttpr-recall-meta-label" }, z1 = { class: "ttpr-recall-meta-val" }, K1 = { class: "ttpr-recall-meta-item" }, V1 = { class: "ttpr-recall-meta-label" }, W1 = { class: "ttpr-recall-meta-val ttpr-mono" }, q1 = { class: "ttpr-recall-meta-item" }, j1 = { class: "ttpr-recall-meta-label" }, G1 = { class: "ttpr-recall-meta-val ttpr-mono" }, Y1 = { class: "ttpr-recall-coverage" }, X1 = { class: "ttpr-recall-coverage-head" }, Q1 = { class: "ttpr-mono" }, J1 = ["aria-valuenow"], Z1 = { class: "ttpr-recall-stat-grid" }, ek = { class: "ttpr-recall-stat-box" }, tk = { class: "ttpr-recall-stat-label" }, nk = { class: "ttpr-recall-stat-num ttpr-mono" }, sk = { class: "ttpr-recall-stat-box" }, rk = { class: "ttpr-recall-stat-label" }, lk = { class: "ttpr-recall-stat-num ttpr-mono" }, ak = { class: "ttpr-recall-stat-label" }, ik = { class: "ttpr-recall-stat-num ttpr-mono" }, ok = { class: "ttpr-recall-stat-box" }, ck = { class: "ttpr-recall-stat-label" }, uk = { class: "ttpr-recall-stat-num ttpr-mono" }, dk = { class: "ttpr-recall-stat-label" }, fk = { class: "ttpr-recall-stat-num ttpr-mono" }, pk = { class: "ttpr-recall-stat-box" }, hk = { class: "ttpr-recall-stat-label" }, mk = { class: "ttpr-recall-stat-num ttpr-mono" }, gk = { class: "ttpr-recall-rebuild-head" }, vk = {
  key: 0,
  class: "ttpr-mono"
}, bk = {
  key: 0,
  class: "ttpr-recall-progress-track"
}, yk = {
  key: 1,
  class: "ttpr-recall-rebuild-msg"
}, wk = { class: "ttpr-recall-index-actions" }, kk = ["disabled"], _k = ["disabled"], xk = ["disabled"], Sk = ["disabled"], Tk = {
  key: 4,
  class: "ttpr-recall-confirm-bar",
  role: "alert"
}, Ck = { class: "ttpr-recall-confirm-text" }, Ek = { class: "ttpr-recall-confirm-actions" }, Ak = ["disabled"], Rk = ["disabled"], Ik = /* @__PURE__ */ ct({
  __name: "RecallIndexPanel",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ ne(!1), r = /* @__PURE__ */ ne(!1), l = fe(() => t.recallUi.indexStats.value), a = fe(() => t.recallUi.rebuildProgress.value), i = fe(
      () => a.value.phase === "scanning" || a.value.phase === "embedding" || a.value.phase === "saving"
    ), o = fe(() => {
      const b = l.value;
      return !b || b.uniqueEntries <= 0 ? 0 : Math.min(100, Math.round(b.indexedUnique / b.uniqueEntries * 100));
    }), u = fe(() => {
      const b = a.value;
      return b.phase === "done" ? 100 : b.totalUnique <= 0 ? 0 : Math.min(100, Math.round(b.completedUnique / b.totalUnique * 100));
    }), d = fe(() => {
      const b = a.value;
      return b.phase === "embedding" ? n("recall.rebuildPhase.embedding", {
        current: b.currentBatch,
        total: Math.max(1, b.totalBatches)
      }) : b.phase === "done" ? n("recall.rebuildPhase.done", {
        cached: b.cachedUnique,
        added: b.newlyEmbedded
      }) : n(`recall.rebuildPhase.${b.phase}`);
    }), f = fe(() => {
      const b = l.value?.pathSource;
      return b ? n(`recall.pathSource.${b}`) : null;
    });
    function p(b) {
      return !Number.isFinite(b) || b <= 0 ? "0 B" : b < 1024 ? `${Math.round(b)} B` : b < 1024 * 1024 ? `${(b / 1024).toFixed(1)} KB` : `${(b / (1024 * 1024)).toFixed(2)} MB`;
    }
    async function x(b) {
      if (!(r.value || i.value)) {
        r.value = !0;
        try {
          await t.recallUi.clearVectorCache(b), b === "all" && (s.value = !1);
        } finally {
          r.value = !1;
        }
      }
    }
    return (b, g) => (C(), A("section", A1, [
      c("div", R1, [
        c("div", I1, [
          ce(ve, {
            name: "database",
            size: 15,
            class: "ttpr-recall-card-icon"
          }),
          c("h3", M1, h(y(n)("recall.indexTitle")), 1)
        ]),
        c("button", {
          type: "button",
          class: "ttpr-chip-btn ttpr-recall-refresh-stats-btn",
          disabled: e.recallUi.indexStatsLoading.value,
          onClick: g[0] || (g[0] = (E) => e.recallUi.refreshIndexStats())
        }, [
          ce(ve, {
            name: "refresh",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexRefresh")), 1)
        ], 8, $1)
      ]),
      e.recallUi.indexStatsLoading.value && !l.value ? (C(), A("div", L1, h(y(n)("recall.indexLoading")), 1)) : l.value ? (C(), A(te, { key: 2 }, [
        c("div", O1, [
          c("div", N1, [
            c("span", D1, h(y(n)("recall.indexPath")), 1),
            c("span", F1, [
              Hn(h(l.value.resolvedPath ?? "—") + " ", 1),
              f.value ? (C(), A("span", U1, h(f.value), 1)) : Q("", !0)
            ])
          ]),
          c("div", B1, [
            c("span", H1, h(y(n)("recall.indexBaseFloor")), 1),
            c("span", z1, h(l.value.baseMessageIndex !== null ? y(n)("versions.floor", { n: l.value.baseMessageIndex }) : "—"), 1)
          ]),
          c("div", K1, [
            c("span", V1, h(y(n)("recall.indexModel")), 1),
            c("span", W1, h(l.value.modelFingerprint || "—"), 1)
          ]),
          c("div", q1, [
            c("span", j1, h(y(n)("recall.indexDimensions")), 1),
            c("span", G1, h(l.value.actualDimensions !== null ? `${l.value.actualDimensions}d` : "—"), 1)
          ])
        ]),
        c("div", Y1, [
          c("div", X1, [
            c("span", null, h(y(n)("recall.indexCoverage")), 1),
            c("span", Q1, h(l.value.indexedUnique) + " / " + h(l.value.uniqueEntries) + " (" + h(o.value) + "%) ", 1)
          ]),
          c("div", {
            class: "ttpr-recall-progress-track",
            role: "progressbar",
            "aria-valuenow": o.value,
            "aria-valuemin": "0",
            "aria-valuemax": "100"
          }, [
            c("div", {
              class: "ttpr-recall-progress-fill",
              style: kt({ width: `${o.value}%` })
            }, null, 4)
          ], 8, J1)
        ]),
        c("div", Z1, [
          c("div", ek, [
            c("span", tk, h(y(n)("recall.indexLines")), 1),
            c("strong", nk, h(l.value.totalLogicalLines), 1)
          ]),
          c("div", sk, [
            c("span", rk, h(y(n)("recall.indexUnique")), 1),
            c("strong", lk, h(l.value.uniqueEntries), 1)
          ]),
          c("div", {
            class: pe(["ttpr-recall-stat-box", { "is-warn": l.value.pendingUnique > 0 }])
          }, [
            c("span", ak, h(y(n)("recall.indexPending")), 1),
            c("strong", ik, h(l.value.pendingUnique), 1)
          ], 2),
          c("div", ok, [
            c("span", ck, h(y(n)("recall.indexOtherBranch")), 1),
            c("strong", uk, h(l.value.otherBranchEntries), 1)
          ]),
          c("div", {
            class: pe(["ttpr-recall-stat-box ttpr-recall-old-model-box", { "is-warn": l.value.oldModelEntries > 0 || l.value.oldModelBuckets > 0 }])
          }, [
            c("span", dk, h(y(n)("recall.indexOldModel")), 1),
            c("strong", fk, h(y(n)("recall.indexOldModelDetail", {
              entries: l.value.oldModelEntries,
              buckets: l.value.oldModelBuckets
            })), 1)
          ], 2),
          c("div", pk, [
            c("span", hk, h(y(n)("recall.indexSize")), 1),
            c("strong", mk, h(p(l.value.estimatedBytes)), 1)
          ])
        ])
      ], 64)) : (C(), A("div", P1, h(y(n)("recall.indexNoStats")), 1)),
      a.value.phase !== "idle" ? (C(), A("div", {
        key: 3,
        class: pe(["ttpr-recall-rebuild-box", `is-${a.value.phase}`]),
        role: "status"
      }, [
        c("div", gk, [
          c("span", null, h(d.value), 1),
          a.value.totalUnique > 0 ? (C(), A("span", vk, h(y(n)("recall.rebuildProgressCount", {
            completed: a.value.completedUnique,
            total: a.value.totalUnique
          })), 1)) : Q("", !0)
        ]),
        i.value || a.value.phase === "done" ? (C(), A("div", bk, [
          c("div", {
            class: "ttpr-recall-progress-fill",
            style: kt({ width: `${u.value}%` })
          }, null, 4)
        ])) : Q("", !0),
        a.value.message ? (C(), A("div", yk, h(a.value.message), 1)) : Q("", !0)
      ], 2)) : Q("", !0),
      c("div", wk, [
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-primary ttpr-recall-rebuild-btn",
          disabled: i.value || r.value,
          onClick: g[1] || (g[1] = (E) => e.recallUi.startRebuild())
        }, [
          ce(ve, {
            name: "play",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexRebuild")), 1)
        ], 8, kk),
        i.value ? (C(), A("button", {
          key: 0,
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-warn ttpr-recall-cancel-rebuild-btn",
          onClick: g[2] || (g[2] = (E) => e.recallUi.cancelRebuild())
        }, [
          ce(ve, {
            name: "stop",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexCancel")), 1)
        ])) : Q("", !0),
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-clear-old-btn",
          disabled: i.value || r.value,
          onClick: g[3] || (g[3] = (E) => x("old-models"))
        }, [
          ce(ve, {
            name: "trash",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexClearOld")), 1)
        ], 8, _k),
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-clear-chat-btn",
          disabled: i.value || r.value,
          onClick: g[4] || (g[4] = (E) => x("current-chat"))
        }, [
          ce(ve, {
            name: "trash",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexClearChat")), 1)
        ], 8, xk),
        s.value ? Q("", !0) : (C(), A("button", {
          key: 1,
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-danger ttpr-recall-clear-all-btn",
          disabled: i.value || r.value,
          onClick: g[5] || (g[5] = (E) => s.value = !0)
        }, [
          ce(ve, {
            name: "trash",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexClearAll")), 1)
        ], 8, Sk))
      ]),
      s.value ? (C(), A("div", Tk, [
        c("div", Ck, [
          ce(ve, {
            name: "alert",
            size: 14
          }),
          c("span", null, h(y(n)("recall.indexConfirmClearAll")), 1)
        ]),
        c("div", Ek, [
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-recall-btn-danger ttpr-recall-confirm-clear-all-btn",
            disabled: r.value,
            onClick: g[6] || (g[6] = (E) => x("all"))
          }, h(y(n)("recall.indexConfirmYes")), 9, Ak),
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-btn-ghost",
            disabled: r.value,
            onClick: g[7] || (g[7] = (E) => s.value = !1)
          }, h(y(n)("recall.indexConfirmNo")), 9, Rk)
        ])
      ])) : Q("", !0)
    ]));
  }
}), Mk = { class: "ttpr-recall-settings-scroll" }, $k = { class: "ttpr-recall-settings-inner" }, Lk = { class: "ttpr-recall-card ttpr-recall-master-card" }, Pk = { class: "ttpr-recall-master-row" }, Ok = { class: "ttpr-recall-check ttpr-recall-master-check" }, Nk = ["checked"], Dk = { class: "ttpr-recall-master-title" }, Fk = { class: "ttpr-recall-status-pills" }, Uk = { class: "ttpr-pill" }, Bk = { class: "ttpr-recall-card-desc" }, Hk = {
  key: 0,
  class: "ttpr-inline-hint is-warning ttpr-recall-notice"
}, zk = { class: "ttpr-recall-models-grid" }, Kk = { class: "ttpr-recall-card" }, Vk = { class: "ttpr-recall-card-head" }, Wk = { class: "ttpr-recall-card-title-wrap" }, qk = { class: "ttpr-recall-card-title" }, jk = { class: "ttpr-recall-two-col" }, Gk = { class: "ttpr-recall-subsection" }, Yk = { class: "ttpr-recall-field-label" }, Xk = { class: "ttpr-pill-group" }, Qk = {
  key: 0,
  class: "ttpr-recall-detected-box"
}, Jk = {
  key: 0,
  class: "ttpr-mono"
}, Zk = {
  key: 1,
  class: "ttpr-dim"
}, e0 = {
  key: 1,
  class: "ttpr-recall-field"
}, t0 = { class: "ttpr-recall-field-label" }, n0 = ["placeholder"], s0 = { class: "ttpr-recall-subsection" }, r0 = { class: "ttpr-recall-field-label" }, l0 = { class: "ttpr-pill-group" }, a0 = { class: "ttpr-recall-field-hint" }, i0 = { class: "ttpr-recall-card" }, o0 = { class: "ttpr-recall-card-head" }, c0 = { class: "ttpr-recall-card-title-wrap" }, u0 = { class: "ttpr-recall-card-title" }, d0 = { class: "ttpr-recall-check" }, f0 = ["checked"], p0 = { class: "ttpr-recall-card-desc" }, h0 = { class: "ttpr-recall-num-grid" }, m0 = { class: "ttpr-recall-field" }, g0 = { class: "ttpr-recall-field-label" }, v0 = ["value"], b0 = { class: "ttpr-recall-field" }, y0 = { class: "ttpr-recall-field-label" }, w0 = ["value"], k0 = { class: "ttpr-recall-card" }, _0 = { class: "ttpr-recall-card-head" }, x0 = { class: "ttpr-recall-card-title-wrap" }, S0 = { class: "ttpr-recall-card-title" }, T0 = { class: "ttpr-recall-check" }, C0 = ["checked"], E0 = { class: "ttpr-recall-card-desc" }, A0 = { class: "ttpr-recall-num-grid" }, R0 = { class: "ttpr-recall-field is-span2" }, I0 = { class: "ttpr-recall-field-label" }, M0 = ["value"], $0 = { value: "combined" }, L0 = { value: "tail" }, P0 = { value: "user" }, O0 = { class: "ttpr-recall-field" }, N0 = { class: "ttpr-recall-field-label" }, D0 = ["value"], F0 = { class: "ttpr-recall-field" }, U0 = { class: "ttpr-recall-field-label" }, B0 = ["value"], H0 = { class: "ttpr-recall-field" }, z0 = { class: "ttpr-recall-field-label" }, K0 = ["value"], V0 = { class: "ttpr-recall-field" }, W0 = { class: "ttpr-recall-field-label" }, q0 = ["value"], j0 = { class: "ttpr-recall-field" }, G0 = { class: "ttpr-recall-field-label" }, Y0 = ["value"], X0 = { class: "ttpr-recall-field" }, Q0 = { class: "ttpr-recall-field-label" }, J0 = ["value"], Z0 = { class: "ttpr-recall-field" }, e_ = { class: "ttpr-recall-field-label" }, t_ = ["value"], n_ = { class: "ttpr-recall-card" }, s_ = { class: "ttpr-recall-card-head" }, r_ = { class: "ttpr-recall-card-title-wrap" }, l_ = { class: "ttpr-recall-card-title" }, a_ = { class: "ttpr-recall-check" }, i_ = ["checked"], o_ = { class: "ttpr-inline-hint ttpr-recall-notice" }, c_ = { class: "ttpr-recall-num-grid" }, u_ = { class: "ttpr-recall-field" }, d_ = { class: "ttpr-recall-field-label" }, f_ = ["value"], p_ = { class: "ttpr-recall-field" }, h_ = { class: "ttpr-recall-field-label" }, m_ = ["value"], g_ = { class: "ttpr-recall-field" }, v_ = { class: "ttpr-recall-field-label" }, b_ = ["value"], y_ = { class: "ttpr-recall-field" }, w_ = { class: "ttpr-recall-field-label" }, k_ = ["value"], __ = { class: "ttpr-recall-field" }, x_ = { class: "ttpr-recall-field-label" }, S_ = ["value"], T_ = { class: "ttpr-recall-check" }, C_ = ["checked"], E_ = /* @__PURE__ */ ct({
  __name: "RecallSettings",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ ne(t.recallUi.settings.manualPath);
    Jt(
      () => t.recallUi.settings.manualPath,
      (w) => {
        s.value = w;
      }
    );
    const r = fe(() => {
      const w = t.recallUi.macroEngineMode.value;
      return n(w === "new" ? "recall.panelMacroNew" : w === "legacy" ? "recall.panelMacroLegacy" : "recall.panelMacroUnknown");
    }), l = fe(() => {
      const w = t.recallUi.indexStats.value;
      if (!w?.resolvedPath) return null;
      const T = w.pathSource ? n(`recall.pathSource.${w.pathSource}`) : "—";
      return n("recall.detectedPathPreview", {
        path: w.resolvedPath,
        source: T
      });
    });
    function a(w, T, S) {
      const M = Number(w.target.value);
      if (!Number.isFinite(M)) return null;
      let I = Math.floor(M);
      return I < T && (I = T), S !== void 0 && I > S && (I = S), I;
    }
    function i(w) {
      const T = w.target.checked;
      t.recallUi.updateSettings({ enabled: T });
    }
    function o(w) {
      t.recallUi.updateSettings({ pathMode: w });
    }
    function u() {
      t.recallUi.updateSettings({ manualPath: s.value.trim() });
    }
    function d(w) {
      t.recallUi.updateSettings({ credentialStorage: w });
    }
    function f(w) {
      const T = w.target.checked;
      t.recallUi.updateSettings({
        window: { ...t.recallUi.settings.window, enabled: T }
      });
    }
    function p(w) {
      const T = a(w, 1, 5e3);
      T !== null && t.recallUi.updateSettings({
        window: { ...t.recallUi.settings.window, from: T }
      });
    }
    function x(w) {
      const T = a(w, 1, 5e3);
      T !== null && t.recallUi.updateSettings({
        window: { ...t.recallUi.settings.window, to: T }
      });
    }
    function b(w) {
      const T = w.target.checked;
      t.recallUi.updateSettings({
        push: { ...t.recallUi.settings.push, enabled: T }
      });
    }
    function g(w) {
      const T = w.target.value;
      t.recallUi.updateSettings({
        push: { ...t.recallUi.settings.push, queryMode: T }
      });
    }
    function E(w, T, S) {
      return (M) => {
        const I = a(M, T, S);
        I !== null && t.recallUi.updateSettings({
          push: { ...t.recallUi.settings.push, [w]: I }
        });
      };
    }
    function _(w) {
      const T = w.target.checked;
      t.recallUi.updateSettings({
        pull: { ...t.recallUi.settings.pull, enabled: T }
      });
    }
    function k(w) {
      const T = w.target.checked;
      t.recallUi.updateSettings({
        pull: { ...t.recallUi.settings.pull, allowCustomFilePath: T }
      });
    }
    function m(w, T, S) {
      return (M) => {
        const I = a(M, T, S);
        I !== null && t.recallUi.updateSettings({
          pull: { ...t.recallUi.settings.pull, [w]: I }
        });
      };
    }
    return (w, T) => (C(), A("div", Mk, [
      c("div", $k, [
        c("section", Lk, [
          c("div", Pk, [
            c("label", Ok, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.enabled,
                onChange: i
              }, null, 40, Nk),
              c("span", Dk, h(y(n)("recall.masterEnable")), 1)
            ]),
            c("div", Fk, [
              c("span", {
                class: pe(["ttpr-pill", e.recallUi.settings.enabled ? "ttpr-pill-target" : ""])
              }, h(e.recallUi.settings.enabled ? y(n)("recall.statusOn") : y(n)("recall.statusOff")), 3),
              c("span", {
                class: pe(["ttpr-pill", e.recallUi.toolRegistered.value ? "ttpr-pill-accent" : ""])
              }, h(y(n)("recall.toolStatusBadge", {
                status: e.recallUi.toolRegistered.value ? y(n)("recall.panelToolReady") : y(n)("recall.panelToolOff")
              })), 3),
              c("span", Uk, h(y(n)("recall.macroEngineBadge", { mode: r.value })), 1)
            ])
          ]),
          c("p", Bk, h(y(n)("recall.masterDesc")), 1),
          e.recallUi.macroEngineMode.value === "legacy" ? (C(), A("div", Hk, [
            ce(ve, {
              name: "alert",
              size: 14
            }),
            c("span", null, h(y(n)("recall.legacyMacroNotice")), 1)
          ])) : Q("", !0)
        ]),
        c("div", zk, [
          ce(bc, {
            service: "embedding",
            "recall-ui": e.recallUi
          }, null, 8, ["recall-ui"]),
          ce(bc, {
            service: "rerank",
            "recall-ui": e.recallUi
          }, null, 8, ["recall-ui"])
        ]),
        ce(Ik, { "recall-ui": e.recallUi }, null, 8, ["recall-ui"]),
        c("section", Kk, [
          c("div", Vk, [
            c("div", Wk, [
              ce(ve, {
                name: "shield",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", qk, h(y(n)("recall.sourceSection")), 1)
            ])
          ]),
          c("div", jk, [
            c("div", Gk, [
              c("div", Yk, h(y(n)("recall.pathMode")), 1),
              c("div", Xk, [
                c("button", {
                  type: "button",
                  class: pe(["ttpr-pill-opt", { "is-active": e.recallUi.settings.pathMode === "auto" }]),
                  onClick: T[0] || (T[0] = (S) => o("auto"))
                }, h(y(n)("recall.pathAuto")), 3),
                c("button", {
                  type: "button",
                  class: pe(["ttpr-pill-opt", { "is-active": e.recallUi.settings.pathMode === "manual" }]),
                  onClick: T[1] || (T[1] = (S) => o("manual"))
                }, h(y(n)("recall.pathManual")), 3)
              ]),
              e.recallUi.settings.pathMode === "auto" ? (C(), A("div", Qk, [
                l.value ? (C(), A("span", Jk, h(l.value), 1)) : (C(), A("span", Zk, h(y(n)("recall.detectedPathNone")), 1))
              ])) : (C(), A("label", e0, [
                c("span", t0, h(y(n)("recall.manualPathLabel")), 1),
                Tt(c("input", {
                  "onUpdate:modelValue": T[2] || (T[2] = (S) => s.value = S),
                  type: "text",
                  class: "ttpr-input ttpr-mono",
                  placeholder: y(n)("recall.manualPathPlaceholder"),
                  autocomplete: "off",
                  spellcheck: "false",
                  onChange: u
                }, null, 40, n0), [
                  [Dt, s.value]
                ])
              ]))
            ]),
            c("div", s0, [
              c("div", r0, h(y(n)("recall.credStorageLabel")), 1),
              c("div", l0, [
                c("button", {
                  type: "button",
                  class: pe(["ttpr-pill-opt", { "is-active": e.recallUi.settings.credentialStorage === "extension-store" }]),
                  onClick: T[3] || (T[3] = (S) => d("extension-store"))
                }, h(y(n)("recall.credStorageStore")), 3),
                c("button", {
                  type: "button",
                  class: pe(["ttpr-pill-opt", { "is-active": e.recallUi.settings.credentialStorage === "session" }]),
                  onClick: T[4] || (T[4] = (S) => d("session"))
                }, h(y(n)("recall.credStorageSession")), 3)
              ]),
              c("div", a0, h(y(n)("recall.credStorageHint")), 1)
            ])
          ])
        ]),
        c("section", i0, [
          c("div", o0, [
            c("div", c0, [
              ce(ve, {
                name: "layers",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", u0, h(y(n)("recall.windowSection")), 1)
            ]),
            c("label", d0, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.window.enabled,
                onChange: f
              }, null, 40, f0),
              c("span", null, h(y(n)("recall.windowEnable")), 1)
            ])
          ]),
          c("p", p0, h(y(n)("recall.windowDesc")), 1),
          c("div", h0, [
            c("label", m0, [
              c("span", g0, h(y(n)("recall.windowFrom")), 1),
              c("input", {
                type: "number",
                min: "1",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.window.from,
                onChange: p
              }, null, 40, v0)
            ]),
            c("label", b0, [
              c("span", y0, h(y(n)("recall.windowTo")), 1),
              c("input", {
                type: "number",
                min: "1",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.window.to,
                onChange: x
              }, null, 40, w0)
            ])
          ])
        ]),
        c("section", k0, [
          c("div", _0, [
            c("div", x0, [
              ce(ve, {
                name: "sparkles",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", S0, h(y(n)("recall.pushSection")), 1)
            ]),
            c("label", T0, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.push.enabled,
                onChange: b
              }, null, 40, C0),
              c("span", null, h(y(n)("recall.pushEnable")), 1)
            ])
          ]),
          c("p", E0, h(y(n)("recall.pushDesc")), 1),
          c("div", A0, [
            c("label", R0, [
              c("span", I0, h(y(n)("recall.pushQueryMode")), 1),
              c("select", {
                class: "ttpr-select",
                value: e.recallUi.settings.push.queryMode,
                onChange: g
              }, [
                c("option", $0, h(y(n)("recall.pushQueryMode.combined")), 1),
                c("option", L0, h(y(n)("recall.pushQueryMode.tail")), 1),
                c("option", P0, h(y(n)("recall.pushQueryMode.user")), 1)
              ], 40, M0)
            ]),
            c("label", O0, [
              c("span", N0, h(y(n)("recall.pushTailLines")), 1),
              c("input", {
                type: "number",
                min: "1",
                max: "50",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.tailLines,
                onChange: T[5] || (T[5] = (S) => E("tailLines", 1, 50))
              }, null, 40, D0)
            ]),
            c("label", F0, [
              c("span", U0, h(y(n)("recall.pushUserMaxChars")), 1),
              c("input", {
                type: "number",
                min: "50",
                max: "4000",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.userMaxChars,
                onChange: T[6] || (T[6] = (S) => E("userMaxChars", 50, 4e3))
              }, null, 40, B0)
            ]),
            c("label", H0, [
              c("span", z0, h(y(n)("recall.pushExcludeRecent")), 1),
              c("input", {
                type: "number",
                min: "0",
                max: "500",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.excludeRecentLines,
                onChange: T[7] || (T[7] = (S) => E("excludeRecentLines", 0, 500))
              }, null, 40, K0)
            ]),
            c("label", V0, [
              c("span", W0, h(y(n)("recall.pushTimeoutMs")), 1),
              c("input", {
                type: "number",
                min: "500",
                max: "60000",
                step: "100",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.timeoutMs,
                onChange: T[8] || (T[8] = (S) => E("timeoutMs", 500, 6e4))
              }, null, 40, q0)
            ]),
            c("label", j0, [
              c("span", G0, h(y(n)("recall.pushTopK")), 1),
              c("input", {
                type: "number",
                min: "1",
                max: "20",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.topK,
                onChange: T[9] || (T[9] = (S) => E("topK", 1, 20))
              }, null, 40, Y0)
            ]),
            c("label", X0, [
              c("span", Q0, h(y(n)("recall.pushContextLines")), 1),
              c("input", {
                type: "number",
                min: "0",
                max: "3",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.contextLines,
                onChange: T[10] || (T[10] = (S) => E("contextLines", 0, 3))
              }, null, 40, J0)
            ]),
            c("label", Z0, [
              c("span", e_, h(y(n)("recall.pushMaxChars")), 1),
              c("input", {
                type: "number",
                min: "100",
                max: "20000",
                step: "100",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.maxChars,
                onChange: T[11] || (T[11] = (S) => E("maxChars", 100, 2e4))
              }, null, 40, t_)
            ])
          ])
        ]),
        c("section", n_, [
          c("div", s_, [
            c("div", r_, [
              ce(ve, {
                name: "terminal",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", l_, h(y(n)("recall.pullSection")), 1)
            ]),
            c("label", a_, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.pull.enabled,
                onChange: _
              }, null, 40, i_),
              c("span", null, h(y(n)("recall.pullEnable")), 1)
            ])
          ]),
          c("div", o_, [
            ce(ve, {
              name: "info",
              size: 14
            }),
            c("span", null, h(y(n)("recall.pullProfileHint")), 1)
          ]),
          c("div", c_, [
            c("label", u_, [
              c("span", d_, h(y(n)("recall.pullTopK")), 1),
              c("input", {
                type: "number",
                min: "1",
                max: "10",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.pull.topK,
                onChange: T[12] || (T[12] = (S) => m("topK", 1, 10))
              }, null, 40, f_)
            ]),
            c("label", p_, [
              c("span", h_, h(y(n)("recall.pullExcludeRecent")), 1),
              c("input", {
                type: "number",
                min: "0",
                max: "500",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.pull.excludeRecentLines,
                onChange: T[13] || (T[13] = (S) => m("excludeRecentLines", 0, 500))
              }, null, 40, m_)
            ]),
            c("label", g_, [
              c("span", v_, h(y(n)("recall.pullContextLines")), 1),
              c("input", {
                type: "number",
                min: "0",
                max: "3",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.pull.contextLines,
                onChange: T[14] || (T[14] = (S) => m("contextLines", 0, 3))
              }, null, 40, b_)
            ]),
            c("label", y_, [
              c("span", w_, h(y(n)("recall.pullMaxTotalHits")), 1),
              c("input", {
                type: "number",
                min: "1",
                max: "50",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.pull.maxTotalHits,
                onChange: T[15] || (T[15] = (S) => m("maxTotalHits", 1, 50))
              }, null, 40, k_)
            ]),
            c("label", __, [
              c("span", x_, h(y(n)("recall.pullMaxTotalChars")), 1),
              c("input", {
                type: "number",
                min: "200",
                max: "40000",
                step: "200",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.pull.maxTotalChars,
                onChange: T[16] || (T[16] = (S) => m("maxTotalChars", 200, 4e4))
              }, null, 40, S_)
            ])
          ]),
          c("label", T_, [
            c("input", {
              type: "checkbox",
              checked: e.recallUi.settings.pull.allowCustomFilePath,
              onChange: k
            }, null, 40, C_),
            c("span", null, h(y(n)("recall.pullAllowCustomPath")), 1)
          ])
        ])
      ])
    ]));
  }
}), A_ = { class: "ttpr-recall-trace-detail-pane" }, R_ = {
  key: 0,
  class: "ttpr-empty-state"
}, I_ = { class: "ttpr-dim" }, M_ = {
  key: 1,
  class: "ttpr-recall-trace-detail-scroll"
}, $_ = { class: "ttpr-recall-detail-head" }, L_ = { class: "ttpr-recall-trace-badges" }, P_ = { class: "ttpr-recall-trace-time ttpr-mono" }, O_ = { class: "ttpr-recall-total-ms ttpr-mono" }, N_ = { class: "ttpr-recall-detail-block" }, D_ = { class: "ttpr-recall-block-title" }, F_ = { class: "ttpr-recall-meta-dl" }, U_ = { class: "ttpr-mono" }, B_ = ["title"], H_ = ["title"], z_ = ["title"], K_ = { class: "ttpr-recall-detail-block" }, V_ = { class: "ttpr-recall-block-title-row" }, W_ = { class: "ttpr-recall-block-title" }, q_ = { class: "ttpr-recall-cache-stat ttpr-mono" }, j_ = {
  class: "ttpr-recall-timing-bar",
  "aria-hidden": "true"
}, G_ = ["title"], Y_ = { class: "ttpr-recall-timing-legend ttpr-mono" }, X_ = { class: "ttpr-recall-timing-item is-total" }, Q_ = {
  key: 0,
  class: "ttpr-recall-detail-block"
}, J_ = { class: "ttpr-recall-block-title" }, Z_ = { class: "ttpr-recall-query-list" }, ex = { class: "ttpr-pill ttpr-pill-accent ttpr-mono" }, tx = { class: "ttpr-recall-query-text" }, nx = {
  key: 1,
  class: "ttpr-recall-detail-block"
}, sx = { class: "ttpr-recall-block-title" }, rx = { class: "ttpr-recall-reason-list" }, lx = {
  key: 2,
  class: "ttpr-recall-detail-block"
}, ax = { class: "ttpr-recall-block-title" }, ix = { class: "ttpr-recall-hit-list" }, ox = {
  key: 3,
  class: "ttpr-recall-detail-block"
}, cx = { class: "ttpr-recall-block-title-row" }, ux = { class: "ttpr-recall-block-title" }, dx = {
  key: 0,
  class: "ttpr-recall-preview-pre ttpr-mono"
}, fx = /* @__PURE__ */ ct({
  __name: "RecallTraceDetail",
  props: {
    trace: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ ne(!1);
    Jt(
      () => t.trace?.id,
      () => {
        s.value = !1;
      }
    );
    const r = fe(() => {
      const a = t.trace?.timings;
      if (!a) return [];
      const i = a.readMs + a.embeddingMs + a.bm25Ms + a.rerankMs, o = Math.max(1, i, a.totalMs);
      return [
        { key: "read", label: n("recall.timingRead"), ms: a.readMs, pct: a.readMs / o * 100 },
        {
          key: "embedding",
          label: n("recall.timingEmbedding"),
          ms: a.embeddingMs,
          pct: a.embeddingMs / o * 100
        },
        { key: "bm25", label: n("recall.timingBm25"), ms: a.bm25Ms, pct: a.bm25Ms / o * 100 },
        {
          key: "rerank",
          label: n("recall.timingRerank"),
          ms: a.rerankMs,
          pct: a.rerankMs / o * 100
        }
      ];
    });
    function l(a) {
      const i = new Date(a);
      return Number.isNaN(i.getTime()) ? "—" : i.toLocaleTimeString([], { hour12: !1 });
    }
    return (a, i) => (C(), A("section", A_, [
      e.trace ? (C(), A("div", M_, [
        c("header", $_, [
          c("div", L_, [
            c("span", {
              class: pe(["ttpr-pill ttpr-recall-kind-badge", `is-${e.trace.kind}`])
            }, h(y(n)(`recall.kind.${e.trace.kind}`)), 3),
            c("span", {
              class: pe(["ttpr-pill ttpr-recall-status-badge", `is-${e.trace.status}`])
            }, h(y(n)(`recall.status.${e.trace.status}`)), 3),
            c("span", P_, h(l(e.trace.at)), 1)
          ]),
          c("span", O_, [
            ce(ve, {
              name: "clock",
              size: 13
            }),
            c("span", null, h(Math.round(e.trace.timings.totalMs)) + " ms", 1)
          ])
        ]),
        c("div", N_, [
          c("div", D_, h(y(n)("recall.traceMeta")), 1),
          c("dl", F_, [
            e.trace.generationType ? (C(), A(te, { key: 0 }, [
              c("dt", null, h(y(n)("recall.traceGenType")), 1),
              c("dd", U_, h(e.trace.generationType), 1)
            ], 64)) : Q("", !0),
            e.trace.messageIndex !== void 0 ? (C(), A(te, { key: 1 }, [
              c("dt", null, h(y(n)("recall.traceFloor")), 1),
              c("dd", null, h(y(n)("versions.floor", { n: e.trace.messageIndex })), 1)
            ], 64)) : Q("", !0),
            e.trace.runId ? (C(), A(te, { key: 2 }, [
              c("dt", null, h(y(n)("recall.traceRunId")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.runId
              }, h(e.trace.runId), 9, B_)
            ], 64)) : Q("", !0),
            e.trace.sourceRunId ? (C(), A(te, { key: 3 }, [
              c("dt", null, h(y(n)("recall.traceSourceRunId")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.sourceRunId
              }, h(e.trace.sourceRunId), 9, H_)
            ], 64)) : Q("", !0),
            e.trace.filePath ? (C(), A(te, { key: 4 }, [
              c("dt", null, h(y(n)("recall.traceFilePath")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.filePath
              }, h(e.trace.filePath), 9, z_)
            ], 64)) : Q("", !0),
            e.trace.macroExpanded !== void 0 ? (C(), A(te, { key: 5 }, [
              c("dt", null, h(y(n)("recall.traceMacroExpanded")), 1),
              c("dd", null, h(e.trace.macroExpanded ? y(n)("recall.traceYes") : y(n)("recall.traceNo")), 1)
            ], 64)) : Q("", !0),
            e.trace.windowRange ? (C(), A(te, { key: 6 }, [
              c("dt", null, h(y(n)("recall.traceWindowRange")), 1),
              c("dd", null, h(y(n)("recall.traceWindowValue", {
                from: e.trace.windowRange.from,
                to: e.trace.windowRange.to,
                returned: e.trace.windowRange.returnedLines,
                total: e.trace.windowRange.totalLines
              })), 1)
            ], 64)) : Q("", !0)
          ])
        ]),
        c("div", K_, [
          c("div", V_, [
            c("span", W_, h(y(n)("recall.traceTimings")), 1),
            c("span", q_, h(y(n)("recall.traceCacheStats", {
              hits: e.trace.cacheHits,
              embedded: e.trace.embeddedCount
            })), 1)
          ]),
          c("div", j_, [
            (C(!0), A(te, null, Me(r.value, (o) => (C(), A("div", {
              key: o.key,
              class: pe(["ttpr-recall-timing-seg", `is-${o.key}`]),
              style: kt({ width: `${o.pct}%` }),
              title: `${o.label}: ${Math.round(o.ms)} ms`
            }, null, 14, G_))), 128))
          ]),
          c("div", Y_, [
            (C(!0), A(te, null, Me(r.value, (o) => (C(), A("span", {
              key: o.key,
              class: "ttpr-recall-timing-item"
            }, [
              c("span", {
                class: pe(["ttpr-recall-timing-dot", `is-${o.key}`])
              }, null, 2),
              c("span", null, h(o.label) + " " + h(Math.round(o.ms)) + "ms", 1)
            ]))), 128)),
            c("span", X_, h(y(n)("recall.timingTotal")) + " " + h(Math.round(e.trace.timings.totalMs)) + "ms ", 1)
          ])
        ]),
        e.trace.queries.length > 0 ? (C(), A("div", Q_, [
          c("div", J_, h(y(n)("recall.traceQueries")), 1),
          c("ol", Z_, [
            (C(!0), A(te, null, Me(e.trace.queries, (o, u) => (C(), A("li", {
              key: u,
              class: "ttpr-recall-query-item"
            }, [
              c("span", ex, "Q" + h(u + 1), 1),
              c("span", tx, h(o), 1)
            ]))), 128))
          ])
        ])) : Q("", !0),
        e.trace.reasons.length > 0 ? (C(), A("div", nx, [
          c("div", sx, h(y(n)("recall.traceReasons")), 1),
          c("ul", rx, [
            (C(!0), A(te, null, Me(e.trace.reasons, (o, u) => (C(), A("li", {
              key: u,
              class: "ttpr-recall-reason-item"
            }, [
              ce(ve, {
                name: "alert",
                size: 13
              }),
              c("span", null, h(o), 1)
            ]))), 128))
          ])
        ])) : Q("", !0),
        e.trace.hits.length > 0 ? (C(), A("div", lx, [
          c("div", ax, h(y(n)("recall.traceHits", { n: e.trace.hits.length })), 1),
          c("div", ix, [
            (C(!0), A(te, null, Me(e.trace.hits, (o) => (C(), Bt(ef, {
              key: `${o.lineNo}-${o.ordinal}`,
              hit: o
            }, null, 8, ["hit"]))), 128))
          ])
        ])) : Q("", !0),
        e.trace.renderedPreview ? (C(), A("div", ox, [
          c("div", cx, [
            c("span", ux, h(y(n)("recall.tracePreview")), 1),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: i[0] || (i[0] = (o) => s.value = !s.value)
            }, h(s.value ? y(n)("recall.tracePreviewCollapse") : y(n)("recall.tracePreviewExpand")), 1)
          ]),
          s.value ? (C(), A("pre", dx, h(e.trace.renderedPreview), 1)) : Q("", !0)
        ])) : Q("", !0)
      ])) : (C(), A("div", R_, [
        ce(ve, {
          name: "activity",
          size: 26,
          class: "ttpr-empty-icon"
        }),
        c("p", I_, h(y(n)("recall.tracesSelectHint")), 1)
      ]))
    ]));
  }
}), px = { class: "ttpr-recall-trace-list-pane" }, hx = { class: "ttpr-recall-trace-toolbar" }, mx = {
  class: "ttpr-recall-filter-chips",
  role: "tablist"
}, gx = ["data-filter", "onClick"], vx = { class: "ttpr-chip-count" }, bx = ["disabled"], yx = { class: "ttpr-recall-trace-scroll" }, wx = {
  key: 0,
  class: "ttpr-empty-small"
}, kx = ["onClick"], _x = { class: "ttpr-recall-trace-row-top" }, xx = { class: "ttpr-recall-trace-badges" }, Sx = { class: "ttpr-recall-trace-time ttpr-mono" }, Tx = { class: "ttpr-recall-trace-preview" }, Cx = { class: "ttpr-recall-trace-row-foot ttpr-mono" }, Ex = /* @__PURE__ */ ct({
  __name: "RecallTraceList",
  props: {
    traces: {},
    selectedId: {},
    filter: {}
  },
  emits: ["select", "update:filter", "clear"],
  setup(e, { emit: t }) {
    const n = e, s = t, { t: r } = vt(), l = ["all", "window", "push", "pull", "sandbox"], a = fe(() => {
      const f = {
        all: n.traces.length,
        window: 0,
        push: 0,
        pull: 0,
        sandbox: 0
      };
      for (const p of n.traces)
        f[p.kind] += 1;
      return f;
    }), i = fe(() => (n.filter === "all" ? [...n.traces] : n.traces.filter((p) => p.kind === n.filter)).sort((p, x) => x.at - p.at));
    function o(f) {
      const p = new Date(f);
      if (Number.isNaN(p.getTime())) return "--:--:--";
      const x = String(p.getHours()).padStart(2, "0"), b = String(p.getMinutes()).padStart(2, "0"), g = String(p.getSeconds()).padStart(2, "0");
      return `${x}:${b}:${g}`;
    }
    function u(f) {
      if (f.queries.length > 0) {
        const p = f.queries[0].replace(/\s+/g, " ").trim(), x = f.queries.length > 1 ? ` (+${f.queries.length - 1})` : "";
        return `${p.slice(0, 72)}${p.length > 72 ? "…" : ""}${x}`;
      }
      return f.windowRange ? `${f.windowRange.from}–${f.windowRange.to} (${f.windowRange.returnedLines}/${f.windowRange.totalLines})` : f.reasons.length > 0 ? f.reasons[0] : "—";
    }
    function d(f) {
      return r(f === "all" ? "recall.filterAll" : `recall.kind.${f}`);
    }
    return (f, p) => (C(), A("aside", px, [
      c("div", hx, [
        c("div", mx, [
          (C(), A(te, null, Me(l, (x) => c("button", {
            key: x,
            type: "button",
            class: pe(["ttpr-chip-btn ttpr-recall-filter-chip", { "is-active": e.filter === x }]),
            "data-filter": x,
            onClick: (b) => s("update:filter", x)
          }, [
            c("span", null, h(d(x)), 1),
            c("span", vx, h(a.value[x]), 1)
          ], 10, gx)), 64))
        ]),
        c("button", {
          type: "button",
          class: "ttpr-chip-btn ttpr-recall-clear-traces-btn",
          disabled: e.traces.length === 0,
          onClick: p[0] || (p[0] = (x) => s("clear"))
        }, [
          ce(ve, {
            name: "trash",
            size: 12
          }),
          c("span", null, h(y(r)("recall.tracesClear")), 1)
        ], 8, bx)
      ]),
      c("div", yx, [
        i.value.length === 0 ? (C(), A("div", wx, h(y(r)("recall.tracesEmpty")), 1)) : Q("", !0),
        (C(!0), A(te, null, Me(i.value, (x) => (C(), A("button", {
          key: x.id,
          type: "button",
          class: pe(["ttpr-recall-trace-row", { "is-selected": x.id === e.selectedId }]),
          onClick: (b) => s("select", x.id)
        }, [
          c("div", _x, [
            c("div", xx, [
              c("span", {
                class: pe(["ttpr-pill ttpr-recall-kind-badge", `is-${x.kind}`])
              }, h(y(r)(`recall.kind.${x.kind}`)), 3),
              c("span", {
                class: pe(["ttpr-pill ttpr-recall-status-badge", `is-${x.status}`])
              }, h(y(r)(`recall.status.${x.status}`)), 3)
            ]),
            c("span", Sx, h(o(x.at)), 1)
          ]),
          c("div", Tx, h(u(x)), 1),
          c("div", Cx, [
            c("span", null, h(x.kind === "window" && x.windowRange ? `${x.windowRange.returnedLines} lines` : y(r)("recall.traceHitsCount", { n: x.hits.length })), 1),
            c("span", null, h(Math.round(x.timings.totalMs)) + " ms", 1)
          ])
        ], 10, kx))), 128))
      ])
    ]));
  }
}), Ax = {
  key: 0,
  class: "ttpr-recall-console"
}, Rx = { class: "ttpr-recall-topbar" }, Ix = { class: "ttpr-recall-topbar-info" }, Mx = { class: "ttpr-recall-heading" }, $x = { class: "ttpr-recall-subheading" }, Lx = ["aria-label"], Px = ["aria-selected"], Ox = ["aria-selected"], Nx = {
  key: 0,
  class: "ttpr-chip-count"
}, Dx = ["aria-selected"], Fx = { class: "ttpr-recall-content" }, Ux = {
  key: 1,
  class: "ttpr-recall-traces-split"
}, Bx = /* @__PURE__ */ ct({
  __name: "RecallConsole",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, n = Zr(tl, null), s = fe(() => t.recallUi ?? n), { t: r } = vt(), l = /* @__PURE__ */ ne("settings"), a = /* @__PURE__ */ ne("all"), i = /* @__PURE__ */ ne(null), o = fe(() => {
      const p = s.value;
      if (!p) return [];
      const x = p.traces.value;
      return (a.value === "all" ? [...x] : x.filter((g) => g.kind === a.value)).sort((g, E) => E.at - g.at);
    }), u = fe(() => {
      const p = o.value;
      if (p.length === 0) return null;
      if (i.value) {
        const x = p.find((b) => b.id === i.value);
        if (x) return x;
      }
      return p[0];
    });
    function d(p) {
      i.value = p;
    }
    function f() {
      s.value?.clearTraces(), i.value = null;
    }
    return el(() => {
      const p = s.value;
      p && p.indexStats.value === null && !p.indexStatsLoading.value && p.refreshIndexStats();
    }), (p, x) => s.value ? (C(), A("div", Ax, [
      c("div", Rx, [
        c("div", Ix, [
          c("h2", Mx, h(y(r)("recall.title")), 1),
          c("span", $x, h(y(r)("recall.subtitle")), 1)
        ]),
        c("nav", {
          class: "ttpr-recall-tabs",
          role: "tablist",
          "aria-label": y(r)("recall.title")
        }, [
          c("button", {
            type: "button",
            role: "tab",
            class: pe(["ttpr-recall-tab-btn", { "is-active": l.value === "settings" }]),
            "aria-selected": l.value === "settings",
            "data-recall-tab": "settings",
            onClick: x[0] || (x[0] = (b) => l.value = "settings")
          }, [
            ce(ve, {
              name: "sliders",
              size: 13
            }),
            c("span", null, h(y(r)("recall.tabSettings")), 1)
          ], 10, Px),
          c("button", {
            type: "button",
            role: "tab",
            class: pe(["ttpr-recall-tab-btn", { "is-active": l.value === "traces" }]),
            "aria-selected": l.value === "traces",
            "data-recall-tab": "traces",
            onClick: x[1] || (x[1] = (b) => l.value = "traces")
          }, [
            ce(ve, {
              name: "activity",
              size: 13
            }),
            c("span", null, h(y(r)("recall.tabTraces")), 1),
            s.value.traces.value.length > 0 ? (C(), A("span", Nx, h(s.value.traces.value.length), 1)) : Q("", !0)
          ], 10, Ox),
          c("button", {
            type: "button",
            role: "tab",
            class: pe(["ttpr-recall-tab-btn", { "is-active": l.value === "sandbox" }]),
            "aria-selected": l.value === "sandbox",
            "data-recall-tab": "sandbox",
            onClick: x[2] || (x[2] = (b) => l.value = "sandbox")
          }, [
            ce(ve, {
              name: "search",
              size: 13
            }),
            c("span", null, h(y(r)("recall.tabSandbox")), 1)
          ], 10, Dx)
        ], 8, Lx)
      ]),
      c("div", Fx, [
        l.value === "settings" ? (C(), Bt(E_, {
          key: 0,
          "recall-ui": s.value
        }, null, 8, ["recall-ui"])) : l.value === "traces" ? (C(), A("div", Ux, [
          ce(Ex, {
            traces: s.value.traces.value,
            "selected-id": u.value?.id ?? null,
            filter: a.value,
            onSelect: d,
            "onUpdate:filter": x[3] || (x[3] = (b) => a.value = b),
            onClear: f
          }, null, 8, ["traces", "selected-id", "filter"]),
          ce(fx, { trace: u.value }, null, 8, ["trace"])
        ])) : (C(), Bt(Hw, {
          key: 2,
          "recall-ui": s.value
        }, null, 8, ["recall-ui"]))
      ])
    ])) : Q("", !0);
  }
}), Hx = { class: "ttpr-pane ttpr-versions-pane" }, zx = { class: "ttpr-pane-header" }, Kx = { class: "ttpr-pane-title" }, Vx = { class: "ttpr-pane-count" }, Wx = { class: "ttpr-pane-scroll" }, qx = {
  key: 0,
  class: "ttpr-inline-hint"
}, jx = {
  key: 1,
  class: "ttpr-inline-hint ttpr-parent-hint"
}, Gx = ["disabled"], Yx = {
  key: 2,
  class: "ttpr-inline-hint is-warning ttpr-parent-hint"
}, Xx = ["onClick", "onKeydown"], Qx = { class: "ttpr-version-top" }, Jx = { class: "ttpr-floor-label" }, Zx = { class: "ttpr-version-badges" }, eS = {
  key: 0,
  class: "ttpr-pill ttpr-pill-accent"
}, tS = {
  key: 1,
  class: "ttpr-pill ttpr-pill-base"
}, nS = {
  key: 2,
  class: "ttpr-pill ttpr-pill-target"
}, sS = {
  key: 0,
  class: "ttpr-version-snippet"
}, rS = { class: "ttpr-version-foot" }, lS = ["title", "disabled", "onClick"], aS = {
  key: 1,
  class: "ttpr-swipes-wrap"
}, iS = ["onClick"], oS = {
  key: 0,
  class: "ttpr-swipe-list"
}, cS = ["onClick", "onKeydown"], uS = { class: "ttpr-swipe-row" }, dS = { class: "ttpr-mono" }, fS = {
  key: 0,
  class: "ttpr-pill"
}, pS = { class: "ttpr-dim ttpr-mono" }, hS = { class: "ttpr-swipe-row" }, mS = ["disabled", "onClick"], gS = { class: "ttpr-load-more" }, vS = ["disabled"], bS = {
  key: 1,
  class: "ttpr-dim ttpr-center-note"
}, yS = /* @__PURE__ */ ct({
  __name: "VersionList",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ ne(/* @__PURE__ */ new Set()), r = /* @__PURE__ */ ne(null);
    function l(g) {
      return g.activeVersion?.runId ?? g.swipes[0]?.runId ?? String(g.messageIndex);
    }
    function a(g) {
      return s.value.has(l(g));
    }
    function i(g) {
      const E = l(g), _ = new Set(s.value);
      _.has(E) ? _.delete(E) : _.add(E), s.value = _;
    }
    Jt(
      () => t.controller.chatEpoch?.value,
      () => {
        s.value = /* @__PURE__ */ new Set(), r.value = null;
      }
    );
    function o(g) {
      return g ? t.controller.viewMode.value === "diff" ? t.controller.compareTargetId.value === g.id || t.controller.compareBaseId.value === g.id : t.controller.selectedVersionId.value === g.id : !1;
    }
    function u(g) {
      return t.controller.viewMode.value !== "diff" ? null : t.controller.compareTargetId.value === g.id ? "target" : t.controller.compareBaseId.value === g.id ? "base" : null;
    }
    function d(g) {
      return Ur(g, t.controller.floors.value) !== null;
    }
    function f(g) {
      t.controller.mobileTab.value = t.controller.viewMode.value === "diff" ? "content" : "files", t.controller.selectVersion(g.id);
    }
    async function p(g) {
      if (r.value !== g.id) {
        if (d(g)) {
          t.controller.mobileTab.value = "content", await t.controller.compareWithParent(g.id);
          return;
        }
        if (typeof t.controller.loadParentVersion == "function") {
          r.value = g.id;
          try {
            const E = await t.controller.loadParentVersion(g.id);
            E.kind === "found" ? (t.controller.mobileTab.value = "content", await t.controller.compareWithParent(g.id)) : E.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : E.kind === "unavailable" ? t.controller.showToast(n("versions.parentUnavailable")) : E.kind === "root" && t.controller.showToast(n("versions.noParent"));
          } finally {
            r.value === g.id && (r.value = null);
          }
          return;
        }
        t.controller.mobileTab.value = "content", await t.controller.compareWithParent(g.id);
      }
    }
    async function x() {
      const g = t.controller.selectedVersionId.value ?? "__selected__";
      if (!r.value) {
        r.value = g;
        try {
          const E = await t.controller.loadParentVersion();
          E.kind === "found" ? t.controller.viewMode.value === "diff" && await t.controller.compareWithParent() : E.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : E.kind === "unavailable" && t.controller.showToast(n("versions.parentUnavailable"));
        } finally {
          r.value === g && (r.value = null);
        }
      }
    }
    function b(g) {
      return g.activeVersion ?? g.swipes[0] ?? null;
    }
    return (g, E) => (C(), A("aside", Hx, [
      c("div", zx, [
        c("span", Kx, [
          ce(ve, {
            name: "layers",
            size: 13
          }),
          c("span", null, h(y(n)("versions.title")), 1)
        ]),
        c("span", Vx, h(e.controller.floors.value.length), 1)
      ]),
      c("div", Wx, [
        e.controller.hasColdSwipesAny.value ? (C(), A("div", qx, h(y(n)("versions.coldSwipeHint")), 1)) : Q("", !0),
        e.controller.selectedVersion.value && e.controller.parentResolution?.value.kind === "not_loaded" ? (C(), A("div", jx, [
          c("span", null, h(y(n)("versions.parentNotLoaded")), 1),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn ttpr-load-parent-btn",
            disabled: r.value !== null || e.controller.loadingEarlier.value,
            onClick: x
          }, h(r.value !== null ? y(n)("versions.loadingEarlier") : y(n)("versions.loadParent")), 9, Gx)
        ])) : e.controller.selectedVersion.value && e.controller.parentResolution?.value.kind === "unavailable" ? (C(), A("div", Yx, h(y(n)("versions.parentUnavailable")), 1)) : Q("", !0),
        (C(!0), A(te, null, Me(e.controller.floors.value, (_) => (C(), A("div", {
          key: l(_),
          class: "ttpr-floor-group"
        }, [
          b(_) ? (C(), A("div", {
            key: 0,
            class: pe(["ttpr-version-row", {
              "is-selected": o(b(_)),
              "is-compare-base": u(b(_)) === "base",
              "is-compare-target": u(b(_)) === "target"
            }]),
            role: "button",
            tabindex: "0",
            onClick: (k) => f(b(_)),
            onKeydown: [
              Dn(Nt((k) => f(b(_)), ["self", "prevent"]), ["enter"]),
              Dn(Nt((k) => f(b(_)), ["self", "prevent"]), ["space"])
            ]
          }, [
            c("div", Qx, [
              c("span", Jx, h(y(n)("versions.floor", { n: _.messageIndex })), 1),
              c("div", Zx, [
                b(_).id === e.controller.latestStableVersionId.value ? (C(), A("span", eS, h(y(n)("versions.latest")), 1)) : Q("", !0),
                u(b(_)) === "base" ? (C(), A("span", tS, " BASE ")) : u(b(_)) === "target" ? (C(), A("span", nS, " NEW ")) : Q("", !0)
              ])
            ]),
            _.previewSnippet ? (C(), A("div", sS, h(_.previewSnippet), 1)) : Q("", !0),
            c("div", rS, [
              c("span", {
                class: pe(["ttpr-change-tag", { "has-changes": b(_).changeCount > 0 }])
              }, h(b(_).changeCount > 0 ? y(n)("versions.changes", { n: b(_).changeCount }) : y(n)("versions.noChanges")), 3),
              b(_).baseStateId ? (C(), A("button", {
                key: 0,
                type: "button",
                class: "ttpr-compare-quick",
                title: y(n)("versions.compareParent"),
                disabled: r.value === b(_).id,
                onClick: Nt((k) => p(b(_)), ["stop"]),
                onKeydown: E[0] || (E[0] = Dn(Nt(() => {
                }, ["stop"]), ["enter"]))
              }, [
                ce(ve, {
                  name: "diff",
                  size: 12
                }),
                c("span", null, h(y(n)("reader.modeDiff")), 1)
              ], 40, lS)) : Q("", !0)
            ])
          ], 42, Xx)) : Q("", !0),
          _.swipes.length > 1 ? (C(), A("div", aS, [
            c("button", {
              type: "button",
              class: "ttpr-swipe-toggle",
              onClick: (k) => i(_)
            }, [
              ce(ve, {
                name: a(_) ? "chevron-down" : "chevron-right",
                size: 12
              }, null, 8, ["name"]),
              c("span", null, h(a(_) ? y(n)("versions.hideSwipes") : y(n)("versions.moreSwipes", { n: _.swipes.length })), 1)
            ], 8, iS),
            a(_) ? (C(), A("div", oS, [
              (C(!0), A(te, null, Me(_.swipes, (k) => (C(), A("div", {
                key: k.id,
                class: pe(["ttpr-swipe-item", {
                  "is-selected": o(k),
                  "is-compare-base": u(k) === "base",
                  "is-compare-target": u(k) === "target"
                }]),
                role: "button",
                tabindex: "0",
                onClick: (m) => f(k),
                onKeydown: [
                  Dn(Nt((m) => f(k), ["self", "prevent"]), ["enter"]),
                  Dn(Nt((m) => f(k), ["self", "prevent"]), ["space"])
                ]
              }, [
                c("div", uS, [
                  c("span", dS, h(y(n)("versions.swipe", { n: k.swipeIndex })), 1),
                  k.isActiveSwipe ? (C(), A("span", fS, h(y(n)("versions.activeSwipe")), 1)) : Q("", !0),
                  c("span", pS, h(y(zi)(k.stateId, 6)), 1)
                ]),
                c("div", hS, [
                  c("span", {
                    class: pe(["ttpr-change-tag", { "has-changes": k.changeCount > 0 }])
                  }, h(k.changeCount > 0 ? y(n)("versions.changes", { n: k.changeCount }) : y(n)("versions.noChanges")), 3),
                  k.baseStateId ? (C(), A("button", {
                    key: 0,
                    type: "button",
                    class: "ttpr-compare-quick",
                    disabled: r.value === k.id,
                    onClick: Nt((m) => p(k), ["stop"]),
                    onKeydown: E[1] || (E[1] = Dn(Nt(() => {
                    }, ["stop"]), ["enter"]))
                  }, [
                    ce(ve, {
                      name: "diff",
                      size: 11
                    }),
                    c("span", null, h(y(n)("reader.modeDiff")), 1)
                  ], 40, mS)) : Q("", !0)
                ])
              ], 42, cS))), 128))
            ])) : Q("", !0)
          ])) : Q("", !0)
        ]))), 128)),
        c("div", gS, [
          e.controller.hasMoreHistory.value ? (C(), A("button", {
            key: 0,
            type: "button",
            class: "ttpr-btn ttpr-btn-block",
            disabled: e.controller.loadingEarlier.value,
            onClick: E[2] || (E[2] = (_) => e.controller.loadEarlierFloors())
          }, h(e.controller.loadingEarlier.value ? y(n)("versions.loadingEarlier") : y(n)("versions.loadEarlier")), 9, vS)) : e.controller.floors.value.length > 0 ? (C(), A("div", bS, h(y(n)("versions.allLoaded")), 1)) : Q("", !0)
        ])
      ])
    ]));
  }
}), wS = ["aria-label"], kS = { class: "ttpr-header" }, _S = { class: "ttpr-header-left" }, xS = ["title"], SS = {
  class: "ttpr-brand-mark",
  "aria-hidden": "true"
}, TS = { class: "ttpr-breadcrumb" }, CS = { class: "ttpr-brand-name" }, ES = { class: "ttpr-crumb-file" }, AS = { class: "ttpr-crumb-floor" }, RS = ["title"], IS = ["title"], MS = { class: "ttpr-mono" }, $S = {
  key: 0,
  class: "ttpr-popover ttpr-meta-popover"
}, LS = { class: "ttpr-popover-title" }, PS = { class: "ttpr-meta-dl" }, OS = { class: "ttpr-mono" }, NS = { class: "ttpr-mono" }, DS = { class: "ttpr-mono" }, FS = { class: "ttpr-header-center" }, US = { class: "ttpr-segmented" }, BS = { class: "ttpr-header-right" }, HS = ["title"], zS = { class: "ttpr-appearance-label" }, KS = ["title", "disabled"], VS = ["title"], WS = {
  key: 0,
  class: "ttpr-banner is-running"
}, qS = {
  key: 1,
  class: "ttpr-banner is-new"
}, jS = { class: "ttpr-banner-actions" }, GS = {
  key: 2,
  class: "ttpr-banner is-error",
  role: "alert"
}, YS = { class: "ttpr-banner-actions" }, XS = ["disabled"], QS = {
  key: 3,
  class: "ttpr-mobile-tabs"
}, JS = { class: "ttpr-body" }, ZS = {
  key: 1,
  class: "ttpr-empty-state"
}, eT = {
  key: 2,
  class: "ttpr-empty-state"
}, tT = {
  key: 3,
  class: "ttpr-empty-state"
}, nT = {
  key: 4,
  class: "ttpr-empty-state ttpr-error-text"
}, sT = {
  key: 5,
  class: "ttpr-empty-state"
}, rT = { class: "ttpr-empty-title" }, lT = { class: "ttpr-dim ttpr-empty-sub" }, aT = {
  key: 0,
  class: "ttpr-dim ttpr-small-text"
}, iT = ["disabled"], oT = ["data-mobile-tab"], cT = { class: "ttpr-content-pane" }, uT = { class: "ttpr-footer" }, dT = { class: "ttpr-dim" }, fT = {
  key: 0,
  class: "ttpr-toast"
}, pT = /* @__PURE__ */ ct({
  __name: "ReaderModal",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = Zr(tl, null), r = /* @__PURE__ */ ne("reader"), l = /* @__PURE__ */ ne(!1), a = /* @__PURE__ */ ne(!1), i = /* @__PURE__ */ ne(!1), o = /* @__PURE__ */ ne(!1), u = /* @__PURE__ */ ne(null), d = /* @__PURE__ */ ne(null), f = /* @__PURE__ */ ne(null);
    let p = null;
    const x = fe(() => t.controller.selectedVersion.value), b = fe(
      () => Qr.find((se) => se.id === t.settings.state.theme) ?? Qr[0]
    ), g = fe(
      () => n(`appearance.theme.${b.value.id}`)
    ), E = fe(() => {
      const se = t.controller.selectedFilePath.value;
      return se ? se.startsWith("persist/") ? se.slice(8) : se : "";
    }), _ = fe(() => t.controller.floors.value.length === 0 ? null : t.controller.refreshError?.value || t.controller.globalError.value || null), k = fe(
      () => i.value ? null : _.value
    );
    Jt(
      [_, () => t.controller.loading.value],
      ([se, K]) => {
        (K || se !== null) && (i.value = !1);
      }
    ), Jt(
      () => t.controller.floors.value.length,
      (se) => {
        se > 0 && (o.value = !1);
      }
    );
    function m(se) {
      const K = [
        "button:not([disabled])",
        "[href]",
        "input:not([disabled])",
        "select:not([disabled])",
        "textarea:not([disabled])",
        '[tabindex]:not([tabindex="-1"])'
      ].join(",");
      return Array.from(se.querySelectorAll(K)).filter(
        (be) => !be.hasAttribute("hidden") && be.getAttribute("aria-hidden") !== "true"
      );
    }
    function w() {
      const se = u.value;
      se && (se.contains(document.activeElement) || se.focus({ preventScroll: !0 }));
    }
    Jt(
      () => t.controller.isOpen.value,
      (se, K) => {
        if (se) {
          const be = document.activeElement;
          be instanceof HTMLElement && (!u.value || !u.value.contains(be)) && (p = be);
        } else
          l.value = !1, a.value = !1, o.value = !1, K && (r.value = "reader");
      }
    ), Jt(
      () => t.controller.isOpen.value,
      (se) => {
        if (se)
          w();
        else {
          const K = p;
          p = null, K && K.isConnected && K.focus({ preventScroll: !0 });
        }
      },
      { flush: "post" }
    );
    function T(se) {
      r.value = "reader", t.controller.setViewMode(se);
    }
    function S() {
      s && (r.value = "recall", a.value = !1);
    }
    function M() {
      if (r.value === "recall" && s) {
        s.refreshIndexStats();
        return;
      }
      t.controller.refresh({ force: !0 });
    }
    function I() {
      s && (r.value = "recall", a.value = !1, t.controller.isOpen.value || t.controller.open());
    }
    function D() {
      t.settings.update({ focusMode: !t.settings.state.focusMode });
    }
    function G() {
      l.value = !l.value, l.value && (a.value = !1);
    }
    function z() {
      a.value = !a.value, a.value && (l.value = !1);
    }
    async function oe() {
      o.value = !0, await t.controller.loadEarlierFloors();
    }
    function le(se) {
      if (t.controller.isOpen.value) {
        if (se.key === "Escape") {
          se.preventDefault(), se.stopPropagation(), se.stopImmediatePropagation?.(), l.value ? l.value = !1 : a.value ? a.value = !1 : t.controller.close();
          return;
        }
        if (se.key === "Tab" && u.value) {
          const K = m(u.value);
          if (K.length === 0) {
            se.preventDefault(), u.value.focus({ preventScroll: !0 });
            return;
          }
          const be = K[0], J = K[K.length - 1], me = document.activeElement;
          se.shiftKey ? (!me || me === be || me === u.value || !u.value.contains(me)) && (se.preventDefault(), J.focus({ preventScroll: !0 })) : (!me || me === J || !u.value.contains(me)) && (se.preventDefault(), be.focus({ preventScroll: !0 }));
        }
      }
    }
    function he(se) {
      const K = se.target;
      l.value && d.value && K && !d.value.contains(K) && (l.value = !1), a.value && f.value && K && !f.value.contains(K) && (a.value = !1);
    }
    return el(() => {
      if (window.addEventListener("keydown", le, !0), window.addEventListener("ttpr:open-recall-console", I), document.addEventListener("pointerdown", he), t.controller.isOpen.value) {
        const se = document.activeElement;
        se instanceof HTMLElement && (!u.value || !u.value.contains(se)) && (p = se), w();
      }
    }), ia(() => {
      window.removeEventListener("keydown", le, !0), window.removeEventListener("ttpr:open-recall-console", I), document.removeEventListener("pointerdown", he), p = null;
    }), (se, K) => e.controller.isOpen.value ? (C(), A("div", {
      key: 0,
      class: "ttpr-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": y(n)("app.title"),
      onClick: K[13] || (K[13] = Nt((be) => e.controller.close(), ["self"]))
    }, [
      c("div", {
        ref_key: "modalEl",
        ref: u,
        class: "ttpr-modal",
        tabindex: "-1"
      }, [
        c("header", kS, [
          c("div", _S, [
            r.value === "reader" && e.controller.floors.value.length > 0 ? (C(), A("button", {
              key: 0,
              type: "button",
              class: pe(["ttpr-ghost-icon-btn ttpr-focus-toggle", { "is-active": e.settings.state.focusMode }]),
              title: e.settings.state.focusMode ? y(n)("appearance.focusExit") : y(n)("appearance.focusEnter"),
              onClick: D
            }, [
              ce(ve, {
                name: "panel-left",
                size: 16
              })
            ], 10, xS)) : Q("", !0),
            c("span", SS, [
              ce(ve, {
                name: r.value === "recall" ? "sparkles" : "book",
                size: 16
              }, null, 8, ["name"])
            ]),
            c("div", TS, [
              c("span", CS, h(y(n)("app.title")), 1),
              r.value === "recall" ? (C(), A(te, { key: 0 }, [
                K[14] || (K[14] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                c("span", ES, h(y(n)("recall.navTab")), 1)
              ], 64)) : x.value ? (C(), A(te, { key: 1 }, [
                K[16] || (K[16] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                c("span", AS, h(y(n)("versions.floor", { n: x.value.messageIndex })), 1),
                E.value ? (C(), A(te, { key: 0 }, [
                  K[15] || (K[15] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                  c("span", {
                    class: "ttpr-crumb-file",
                    title: e.controller.selectedFilePath.value ?? ""
                  }, h(E.value), 9, RS)
                ], 64)) : Q("", !0)
              ], 64)) : Q("", !0)
            ]),
            r.value === "reader" && x.value ? (C(), A("div", {
              key: 1,
              ref_key: "metaWrapEl",
              ref: f,
              class: "ttpr-popover-anchor"
            }, [
              c("button", {
                type: "button",
                class: pe(["ttpr-meta-trigger", { "is-active": a.value }]),
                title: y(n)("appearance.metaDetails"),
                onClick: z
              }, [
                ce(ve, {
                  name: "info",
                  size: 13
                }),
                c("span", MS, h(y(zi)(x.value.stateId, 7)), 1)
              ], 10, IS),
              a.value ? (C(), A("div", $S, [
                c("div", LS, h(y(n)("appearance.metaDetails")), 1),
                c("dl", PS, [
                  c("dt", null, h(y(n)("versions.floor", { n: x.value.messageIndex })), 1),
                  c("dd", null, h(y(n)("versions.swipe", { n: x.value.swipeIndex })), 1),
                  c("dt", null, h(y(n)("meta.stateId")), 1),
                  c("dd", OS, h(x.value.stateId), 1),
                  c("dt", null, h(y(n)("meta.baseId")), 1),
                  c("dd", NS, h(x.value.baseStateId ?? y(n)("meta.rootState")), 1),
                  c("dt", null, h(y(n)("meta.runId")), 1),
                  c("dd", DS, h(x.value.runId), 1),
                  c("dt", null, h(y(n)("meta.changeCount")), 1),
                  c("dd", null, h(x.value.changeCount), 1)
                ])
              ])) : Q("", !0)
            ], 512)) : Q("", !0)
          ]),
          c("div", FS, [
            c("div", US, [
              c("button", {
                type: "button",
                class: pe(["ttpr-seg-btn", { "is-active": r.value === "reader" && e.controller.viewMode.value === "rendered" }]),
                onClick: K[0] || (K[0] = (be) => T("rendered"))
              }, [
                ce(ve, {
                  name: "eye",
                  size: 13
                }),
                c("span", null, h(y(n)("reader.modeRendered")), 1)
              ], 2),
              c("button", {
                type: "button",
                class: pe(["ttpr-seg-btn", { "is-active": r.value === "reader" && e.controller.viewMode.value === "raw" }]),
                onClick: K[1] || (K[1] = (be) => T("raw"))
              }, [
                ce(ve, {
                  name: "code",
                  size: 13
                }),
                c("span", null, h(y(n)("reader.modeRaw")), 1)
              ], 2),
              c("button", {
                type: "button",
                class: pe(["ttpr-seg-btn", { "is-active": r.value === "reader" && e.controller.viewMode.value === "diff" }]),
                onClick: K[2] || (K[2] = (be) => T("diff"))
              }, [
                ce(ve, {
                  name: "diff",
                  size: 13
                }),
                c("span", null, h(y(n)("reader.modeDiff")), 1)
              ], 2),
              y(s) ? (C(), A("button", {
                key: 0,
                type: "button",
                class: pe(["ttpr-seg-btn ttpr-seg-recall-btn", { "is-active": r.value === "recall" }]),
                onClick: S
              }, [
                ce(ve, {
                  name: "sparkles",
                  size: 13
                }),
                c("span", null, h(y(n)("recall.navTab")), 1)
              ], 2)) : Q("", !0)
            ])
          ]),
          c("div", BS, [
            c("div", {
              ref_key: "appearanceWrapEl",
              ref: d,
              class: "ttpr-popover-anchor"
            }, [
              c("button", {
                type: "button",
                class: pe(["ttpr-appearance-btn", { "is-active": l.value }]),
                title: y(n)("appearance.title"),
                onClick: G
              }, [
                c("span", {
                  class: "ttpr-theme-dot",
                  style: kt({
                    background: b.value.swatches.canvas,
                    borderColor: b.value.swatches.accent
                  })
                }, null, 4),
                c("span", zS, h(g.value), 1),
                ce(ve, {
                  name: "chevron-down",
                  size: 12
                })
              ], 10, HS),
              l.value ? (C(), Bt(hg, {
                key: 0,
                settings: e.settings,
                onClose: K[3] || (K[3] = (be) => l.value = !1)
              }, null, 8, ["settings"])) : Q("", !0)
            ], 512),
            c("button", {
              type: "button",
              class: pe(["ttpr-ghost-icon-btn", {
                "is-spinning": r.value === "recall" && y(s) ? y(s).indexStatsLoading.value : e.controller.loading.value
              }]),
              title: y(n)("app.refresh"),
              disabled: r.value === "recall" && y(s) ? y(s).indexStatsLoading.value : e.controller.loading.value,
              onClick: M
            }, [
              ce(ve, {
                name: "refresh",
                size: 15
              })
            ], 10, KS),
            c("button", {
              type: "button",
              class: "ttpr-ghost-icon-btn",
              title: y(n)("app.close"),
              onClick: K[4] || (K[4] = (be) => e.controller.close())
            }, [
              ce(ve, {
                name: "close",
                size: 16
              })
            ], 8, VS)
          ])
        ]),
        e.controller.isAgentRunning.value ? (C(), A("div", WS, [
          K[17] || (K[17] = c("span", { class: "ttpr-pulse-dot" }, null, -1)),
          c("span", null, h(y(n)("app.runningBanner")), 1)
        ])) : Q("", !0),
        e.controller.hasNewVersionNotice.value ? (C(), A("div", qS, [
          c("span", null, h(y(n)("app.newVersionBanner")), 1),
          c("div", jS, [
            c("button", {
              type: "button",
              class: "ttpr-chip-btn is-accent",
              onClick: K[5] || (K[5] = (be) => e.controller.switchToLatestVersion())
            }, h(y(n)("app.switchToLatest")), 1),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: K[6] || (K[6] = (be) => e.controller.dismissNewVersionNotice())
            }, h(y(n)("app.dismiss")), 1)
          ])
        ])) : Q("", !0),
        k.value ? (C(), A("div", GS, [
          c("span", null, h(y(n)("app.refreshFailed", { message: k.value })), 1),
          c("div", YS, [
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              disabled: e.controller.loading.value,
              onClick: K[7] || (K[7] = (be) => e.controller.refresh({ force: !0 }))
            }, h(y(n)("app.refresh")), 9, XS),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: K[8] || (K[8] = (be) => i.value = !0)
            }, h(y(n)("app.dismiss")), 1)
          ])
        ])) : Q("", !0),
        r.value === "reader" && e.controller.floors.value.length > 0 ? (C(), A("nav", QS, [
          c("button", {
            type: "button",
            class: pe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "versions" }]),
            onClick: K[9] || (K[9] = (be) => e.controller.mobileTab.value = "versions")
          }, h(y(n)("mobile.tabVersions")) + " (" + h(e.controller.floors.value.length) + ") ", 3),
          c("button", {
            type: "button",
            class: pe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "files" }]),
            onClick: K[10] || (K[10] = (be) => e.controller.mobileTab.value = "files")
          }, h(y(n)("mobile.tabFiles")), 3),
          c("button", {
            type: "button",
            class: pe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "content" }]),
            onClick: K[11] || (K[11] = (be) => e.controller.mobileTab.value = "content")
          }, h(y(n)("mobile.tabContent")), 3)
        ])) : Q("", !0),
        c("div", JS, [
          r.value === "recall" && y(s) ? (C(), Bt(Bx, {
            key: 0,
            "recall-ui": y(s)
          }, null, 8, ["recall-ui"])) : e.controller.hostAvailable.value ? !e.controller.hasChat.value && !e.controller.loading.value ? (C(), A("div", eT, h(y(n)("app.noChat")), 1)) : e.controller.loading.value && e.controller.floors.value.length === 0 ? (C(), A("div", tT, h(y(n)("app.loading")), 1)) : e.controller.globalError.value && e.controller.floors.value.length === 0 ? (C(), A("div", nT, [
            c("p", null, h(e.controller.globalError.value), 1),
            c("button", {
              type: "button",
              class: "ttpr-btn",
              onClick: K[12] || (K[12] = (be) => e.controller.refresh({ force: !0 }))
            }, h(y(n)("app.refresh")), 1)
          ])) : e.controller.floors.value.length === 0 ? (C(), A("div", sT, [
            ce(ve, {
              name: "book",
              size: 28,
              class: "ttpr-empty-icon"
            }),
            c("p", rT, h(y(n)("app.emptyVersions")), 1),
            c("p", lT, h(y(n)("app.emptyVersionsHint")), 1),
            o.value && !e.controller.hasMoreHistory.value && !e.controller.loadingEarlier.value ? (C(), A("p", aT, h(y(n)("reader.loadEarlierEmpty")), 1)) : Q("", !0),
            e.controller.hasMoreHistory.value ? (C(), A("button", {
              key: 1,
              type: "button",
              class: "ttpr-btn ttpr-empty-load-btn",
              disabled: e.controller.loadingEarlier.value,
              onClick: oe
            }, h(e.controller.loadingEarlier.value ? y(n)("versions.loadingEarlier") : y(n)("versions.loadEarlier")), 9, iT)) : Q("", !0)
          ])) : (C(), A("div", {
            key: 6,
            class: pe(["ttpr-workspace", { "is-focus": e.settings.state.focusMode }]),
            "data-mobile-tab": e.controller.mobileTab.value
          }, [
            ce(yS, { controller: e.controller }, null, 8, ["controller"]),
            ce(Qb, { controller: e.controller }, null, 8, ["controller"]),
            c("main", cT, [
              e.controller.viewMode.value === "diff" ? (C(), Bt(Av, {
                key: 0,
                controller: e.controller
              }, null, 8, ["controller"])) : (C(), Bt(Iy, {
                key: 1,
                controller: e.controller,
                settings: e.settings
              }, null, 8, ["controller", "settings"]))
            ])
          ], 10, oT)) : (C(), A("div", ZS, h(y(n)("app.noHost")), 1))
        ]),
        c("footer", uT, [
          c("span", dT, h(y(n)("app.pruneHint")), 1),
          e.controller.toastMessage.value ? (C(), A("span", fT, h(e.controller.toastMessage.value), 1)) : Q("", !0)
        ])
      ], 512)
    ], 8, wS)) : Q("", !0);
  }
}), hT = ["data-ttpr-theme", "data-ttpr-font", "data-ttpr-width"], mT = /* @__PURE__ */ ct({
  __name: "App",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, n = fe(() => ({
      "--ttpr-reading-size": `${t.settings.state.fontSize}px`
    }));
    return (s, r) => (C(), A("div", {
      class: "ttpr-theme-scope",
      "data-ttpr-theme": e.settings.state.theme,
      "data-ttpr-font": e.settings.state.fontPairing,
      "data-ttpr-width": e.settings.state.readingWidth,
      style: kt(n.value)
    }, [
      ce(dm, {
        controller: e.controller,
        settings: e.settings,
        host: e.host
      }, null, 8, ["controller", "settings", "host"]),
      ce(pT, {
        controller: e.controller,
        settings: e.settings
      }, null, 8, ["controller", "settings"])
    ], 12, hT));
  }
}), gT = { class: "ttpr-settings-card inline-drawer" }, vT = { class: "inline-drawer-content ttpr-settings-body" }, bT = { class: "ttpr-setting-row" }, yT = { class: "ttpr-setting-field" }, wT = ["value"], kT = ["value"], _T = { class: "ttpr-setting-field" }, xT = ["value"], ST = { value: "theme" }, TT = { value: "editorial" }, CT = { value: "serif" }, ET = { value: "sans" }, AT = { value: "system" }, RT = { value: "host" }, IT = { class: "ttpr-setting-check" }, MT = ["checked"], $T = { class: "ttpr-setting-hint" }, LT = { class: "ttpr-setting-row" }, PT = { class: "ttpr-setting-field" }, OT = ["value"], NT = { value: "gfm" }, DT = { value: "legacy" }, FT = { class: "ttpr-setting-hint" }, UT = { class: "ttpr-setting-field" }, BT = ["value"], HT = { value: "unified" }, zT = { value: "split" }, KT = { class: "ttpr-setting-field" }, VT = ["value"], WT = {
  key: 0,
  class: "ttpr-recall-settings-section"
}, qT = { class: "ttpr-recall-panel-head" }, jT = { class: "ttpr-recall-panel-title" }, GT = { class: "ttpr-setting-check" }, YT = ["checked"], XT = { class: "ttpr-setting-hint ttpr-recall-panel-coverage" }, QT = { class: "ttpr-setting-row" }, JT = { class: "ttpr-setting-hint" }, ZT = { class: "ttpr-setting-hint ttpr-setting-storage-note" }, eC = /* @__PURE__ */ ct({
  __name: "ExtensionSettingsPanel",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = Zr(tl, null), r = /* @__PURE__ */ ne(!1), l = fe(() => {
      const g = s?.indexStats.value;
      return g ? n("recall.panelIndexSummary", {
        indexed: g.indexedUnique,
        total: g.uniqueEntries
      }) : n("recall.panelIndexEmpty");
    });
    function a(g) {
      if (!s) return;
      const E = g.target.checked;
      s.updateSettings({ enabled: E });
    }
    function i() {
      s && s.openConsole();
    }
    function o(g) {
      return n(`appearance.theme.${g}`);
    }
    function u(g) {
      const E = g.target.checked;
      t.settings.update({ showFloatingBubble: E });
    }
    function d(g) {
      const E = g.target.value;
      t.settings.update({ theme: E });
    }
    function f(g) {
      const E = g.target.value;
      t.settings.update({ fontPairing: E });
    }
    function p(g) {
      const E = g.target.value;
      t.settings.update({ markdownRenderer: E });
    }
    function x(g) {
      const E = g.target.value;
      t.controller.setDiffLayout(E);
    }
    function b(g) {
      const E = Number(g.target.value);
      Number.isFinite(E) && (t.settings.update({ defaultFloorLimit: E }), (t.controller.isOpen.value || t.controller.floors.value.length > 0) && t.controller.refresh({ resetWindow: !0 }));
    }
    return (g, E) => (C(), A("div", gT, [
      c("div", {
        class: "inline-drawer-toggle inline-drawer-header ttpr-settings-header",
        role: "button",
        tabindex: "0",
        onClick: E[0] || (E[0] = (_) => r.value = !r.value),
        onKeydown: E[1] || (E[1] = Dn(Nt((_) => r.value = !r.value, ["prevent"]), ["enter"]))
      }, [
        c("b", null, h(y(n)("settings.title")), 1),
        c("div", {
          class: pe(["inline-drawer-icon fa-solid interactable", r.value ? "fa-circle-chevron-up up" : "fa-circle-chevron-down down"])
        }, null, 2)
      ], 32),
      Tt(c("div", vT, [
        c("div", bT, [
          c("button", {
            type: "button",
            class: "menu_button ttpr-settings-open-btn",
            onClick: E[2] || (E[2] = (_) => e.controller.open())
          }, h(y(n)("settings.openReader")), 1)
        ]),
        c("div", yT, [
          c("label", null, h(y(n)("appearance.themes")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.theme,
            onChange: d
          }, [
            (C(!0), A(te, null, Me(y(Qr), (_) => (C(), A("option", {
              key: _.id,
              value: _.id
            }, h(o(_.id)), 9, kT))), 128))
          ], 40, wT)
        ]),
        c("div", _T, [
          c("label", null, h(y(n)("appearance.fontPairing")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.fontPairing,
            onChange: f
          }, [
            c("option", ST, h(y(n)("appearance.font.theme")), 1),
            c("option", TT, h(y(n)("appearance.font.editorial")), 1),
            c("option", CT, h(y(n)("appearance.font.serif")), 1),
            c("option", ET, h(y(n)("appearance.font.sans")), 1),
            c("option", AT, h(y(n)("appearance.font.system")), 1),
            c("option", RT, h(y(n)("appearance.font.host")), 1)
          ], 40, xT)
        ]),
        c("label", IT, [
          c("input", {
            type: "checkbox",
            checked: e.settings.state.showFloatingBubble,
            onChange: u
          }, null, 40, MT),
          c("span", null, h(y(n)("settings.showBubble")), 1)
        ]),
        c("div", $T, h(y(n)("settings.showBubbleHint")), 1),
        c("div", LT, [
          c("button", {
            type: "button",
            class: "menu_button ttpr-settings-secondary-btn",
            onClick: E[3] || (E[3] = (_) => e.settings.resetBubblePosition())
          }, h(y(n)("settings.resetBubblePos")), 1)
        ]),
        c("div", PT, [
          c("label", null, h(y(n)("settings.renderer")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.markdownRenderer,
            onChange: p
          }, [
            c("option", NT, h(y(n)("settings.rendererGfm")), 1),
            c("option", DT, h(y(n)("settings.rendererLegacy")), 1)
          ], 40, OT),
          c("div", FT, h(y(n)("settings.rendererHint")), 1)
        ]),
        c("div", UT, [
          c("label", null, h(y(n)("settings.defaultDiffLayout")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.defaultDiffLayout,
            onChange: x
          }, [
            c("option", HT, h(y(n)("diff.unified")), 1),
            c("option", zT, h(y(n)("diff.split")), 1)
          ], 40, BT)
        ]),
        c("div", KT, [
          c("label", null, h(y(n)("settings.defaultFloors")), 1),
          c("input", {
            type: "number",
            class: "text_pole",
            min: "5",
            max: "50",
            value: e.settings.state.defaultFloorLimit,
            onChange: b
          }, null, 40, VT)
        ]),
        y(s) ? (C(), A("div", WT, [
          c("div", qT, [
            c("strong", jT, h(y(n)("recall.panelTitle")), 1),
            c("span", {
              class: pe(["ttpr-recall-panel-badge", y(s).toolRegistered.value ? "is-ready" : "is-off"])
            }, h(y(s).toolRegistered.value ? y(n)("recall.panelToolReady") : y(n)("recall.panelToolOff")), 3)
          ]),
          c("label", GT, [
            c("input", {
              type: "checkbox",
              class: "ttpr-recall-master-toggle",
              checked: y(s).settings.enabled,
              onChange: a
            }, null, 40, YT),
            c("span", null, h(y(n)("recall.panelEnable")), 1)
          ]),
          c("div", XT, h(l.value), 1),
          c("div", QT, [
            c("button", {
              type: "button",
              class: "menu_button ttpr-settings-open-btn ttpr-settings-recall-btn",
              onClick: i
            }, h(y(n)("recall.openConsole")), 1)
          ]),
          c("div", JT, h(y(n)("recall.panelHint")), 1)
        ])) : Q("", !0),
        c("div", ZT, h(y(n)("settings.storageHint")), 1)
      ], 512), [
        [Mh, r.value]
      ])
    ]));
  }
});
/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */
function yc(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function tC(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
  if (n != null) {
    var s, r, l, a, i = [], o = !0, u = !1;
    try {
      if (l = (n = n.call(e)).next, t !== 0) for (; !(o = (s = l.call(n)).done) && (i.push(s.value), i.length !== t); o = !0) ;
    } catch (d) {
      u = !0, r = d;
    } finally {
      try {
        if (!o && n.return != null && (a = n.return(), Object(a) !== a)) return;
      } finally {
        if (u) throw r;
      }
    }
    return i;
  }
}
function nC() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function sC(e, t) {
  return tC(e, t) || rC(e, t) || nC();
}
function rC(e, t) {
  if (e) {
    if (typeof e == "string") return yc(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? yc(e, t) : void 0;
  }
}
const tf = Object.entries, lC = Object.keys, wc = Object.setPrototypeOf, aC = Object.isFrozen, nf = Object.getPrototypeOf, sf = Object.getOwnPropertyDescriptor;
let at = Object.freeze, Je = Object.seal, ns = Object.create, rf = typeof Reflect < "u" && Reflect, Yl = rf.apply, vi = rf.construct;
at || (at = function(t) {
  return t;
});
Je || (Je = function(t) {
  return t;
});
Yl || (Yl = function(t, n) {
  for (var s = arguments.length, r = new Array(s > 2 ? s - 2 : 0), l = 2; l < s; l++) r[l - 2] = arguments[l];
  return t.apply(n, r);
});
vi || (vi = function(t) {
  for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) s[r - 1] = arguments[r];
  return new t(...s);
});
const xt = qe(Array.prototype.forEach), iC = qe(Array.prototype.lastIndexOf), kc = qe(Array.prototype.pop), yr = qe(Array.prototype.push), _c = qe(Array.prototype.slice), oC = qe(Array.prototype.splice), qs = Array.isArray, Ba = ao(Set), Ha = qe(Set.prototype.add), wr = qe(Set.prototype.has), cC = qe(Set.prototype.delete), uC = ao(Map), xc = qe(Map.prototype.get), Sc = qe(Map.prototype.set), $n = qe(String.prototype.toLowerCase), za = qe(String.prototype.toString), dC = qe(String.prototype.match), kr = qe(String.prototype.replace), Ka = qe(String.prototype.indexOf), fC = qe(String.prototype.trim), pC = qe(Number.prototype.toString), hC = qe(Boolean.prototype.toString), Tc = typeof BigInt > "u" ? null : qe(BigInt.prototype.toString), Cc = typeof Symbol > "u" ? null : qe(Symbol.prototype.toString), wt = qe(Object.prototype.hasOwnProperty), _r = qe(Object.prototype.toString), mC = RegExp.prototype.test, st = function(t, n) {
  return t instanceof RegExp && (t.lastIndex = 0), Yl(mC, t, [n]);
}, hn = ao(TypeError);
function qe(e) {
  return function(t) {
    for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) s[r - 1] = arguments[r];
    return Yl(e, t, s);
  };
}
function ao(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++) n[s] = arguments[s];
    return vi(e, n);
  };
}
function Le(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : $n;
  if (wc && wc(e, null), !qs(t)) return e;
  let s = t.length;
  for (; s--; ) {
    let r = t[s];
    if (typeof r == "string") {
      const l = n(r);
      l !== r && (aC(t) || (t[s] = l), r = l);
    }
    e[r] = !0;
  }
  return e;
}
function gC(e) {
  for (let t = 0; t < e.length; t++) wt(e, t) || (e[t] = null);
  return e;
}
function Xl(e) {
  const t = ns(null);
  for (const s of tf(e)) {
    var n = sC(s, 2);
    const r = n[0], l = n[1];
    wt(e, r) && (qs(l) ? t[r] = gC(l) : l && typeof l == "object" && l.constructor === Object ? t[r] = Xl(l) : t[r] = l);
  }
  return t;
}
function Rr(e) {
  const t = ns(null), n = lC(e);
  let s = n.length;
  for (; s--; ) t[n[s]] = e[n[s]];
  return t;
}
function vC(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return pC(e);
    case "boolean":
      return hC(e);
    case "bigint":
      return Tc ? Tc(e) : "0";
    case "symbol":
      return Cc ? Cc(e) : "Symbol()";
    case "undefined":
      return _r(e);
    case "function":
    case "object": {
      if (e === null) return _r(e);
      const t = e, n = Yt(t, "toString");
      if (typeof n == "function") {
        const s = n(t);
        return typeof s == "string" ? s : _r(s);
      }
      return _r(e);
    }
    default:
      return _r(e);
  }
}
function Yt(e, t) {
  for (; e !== null; ) {
    const s = sf(e, t);
    if (s) {
      if (s.get) return qe(s.get);
      if (typeof s.value == "function") return qe(s.value);
    }
    e = nf(e);
  }
  function n() {
    return null;
  }
  return n;
}
function bC(e, t) {
  for (; e !== null; ) {
    const n = sf(e, t);
    if (n) return n.get ? qe(n.get) : null;
    e = nf(e);
  }
  return null;
}
function yC(e) {
  if (!e) return !1;
  try {
    return st(e, ""), !0;
  } catch {
    return !1;
  }
}
const Ec = at([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), Va = at([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Wa = at([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), wC = at([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), qa = at([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), kC = at([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), Ac = at(["#text"]), Rc = at([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), ja = at([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), Ic = at([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), Cl = at([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), _C = Je(/{{[\w\W]*|^[\w\W]*}}/g), xC = Je(/<%[\w\W]*|^[\w\W]*%>/g), SC = Je(/\${[\w\W]*/g), Mc = Je(/{{|}}|\${|<%|%>/), TC = Je(/[^\t\n\f\r ]/), $c = Je(/\u0000/g), CC = Je(/^data-[\-\w.\u00B7-\uFFFF]+$/), EC = Je(/^aria-[\-\w]+$/), Lc = Je(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), AC = Je(/^(?:\w+script|data):/i), RC = Je(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), IC = Je(/^html$/i), MC = Je(/^[a-z][.\w]*(-[.\w]+)+$/i), Ga = Je(/<[/\w!]/g), $C = Je(/<[/\w]/g), LC = Je(/<[/\w]|^-?>|--!?>|<!-$/g), PC = Je(/<\/no(script|embed|frames)/i), Pc = Je(/\/>/i), OC = Je(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), NC = Je(/^[\r\n\t ]+/), Ve = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, DC = at(Le({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), FC = at(Le({}, ["textarea", "title"])), UC = at(Le({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), BC = function() {
  return typeof window > "u" ? null : window;
}, HC = function(t, n) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let s = null;
  const r = "data-tt-policy-suffix";
  n && n.hasAttribute(r) && (s = n.getAttribute(r));
  const l = "dompurify" + (s ? "#" + s : "");
  try {
    return t.createPolicy(l, {
      createHTML(a) {
        return a;
      },
      createScriptURL(a) {
        return a;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + l + " could not be created."), null;
  }
}, Oc = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, Jn = function(t, n, s, r) {
  return wt(t, n) && qs(t[n]) ? Le(r.base ? Rr(r.base) : {}, t[n], r.transform) : s;
}, Ya = function(t, n, s) {
  const r = wt(t, n) ? t[n] : void 0;
  return r && typeof r == "object" ? Xl(r) : s;
};
function lf() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : BC();
  const t = (ae) => lf(ae);
  if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== Ve.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const s = n, r = s.currentScript, l = e.HTMLTemplateElement, a = e.Node, i = e.Element, o = e.NodeFilter, u = e.DOMParser, d = e.MutationObserver, f = e.trustedTypes, p = i.prototype, x = Yt(p, "remove"), b = Yt(p, "removeChild"), g = Yt(p, "removeAttributeNode"), E = Yt(p, "nextSibling"), _ = Yt(p, "childNodes"), k = Yt(p, "parentNode"), m = Yt(p, "shadowRoot"), w = Yt(p, "attributes"), T = a && a.prototype ? Yt(a.prototype, "nodeType") : null, S = a && a.prototype ? Yt(a.prototype, "nodeName") : null, M = a && a.prototype ? Yt(a.prototype, "ownerDocument") : null, I = function(v) {
    return T ? T(v) : v.nodeType;
  }, D = function(v) {
    return S ? S(v) : v.nodeName;
  }, G = bC(p, "namespaceURI"), z = function(v) {
    return G ? G(v) : v.namespaceURI;
  }, oe = function(v) {
    return I(v) === Ve.element ? w(v) : null;
  };
  if (typeof l == "function") {
    const ae = n.createElement("template");
    ae.content && ae.content.ownerDocument && (n = ae.content.ownerDocument);
  }
  let le, he = "", se, K = !1, be = 0;
  const J = function() {
    if (be > 0) throw hn('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, me = function(v) {
    J(), be++;
    try {
      return le.createHTML(v);
    } finally {
      be--;
    }
  }, _e = function(v) {
    return le && Ls ? me(v) : v;
  }, ft = function(v) {
    J(), be++;
    try {
      return le.createScriptURL(v);
    } finally {
      be--;
    }
  }, Ae = function() {
    return K || (se = HC(f, r), K = !0), se;
  }, $e = n, Ye = $e.implementation, ze = $e.createNodeIterator, Xe = $e.createDocumentFragment, rt = $e.getElementsByTagName, pt = s.importNode;
  let Ie = Oc();
  t.isSupported = typeof tf == "function" && typeof k == "function" && Ye && Ye.createHTMLDocument !== void 0;
  const Wt = _C, R = xC, $ = SC, L = CC, U = EC, O = AC, F = RC, H = MC;
  let Y = Lc, W = null;
  const V = Le({}, [
    ...Ec,
    ...Va,
    ...Wa,
    ...qa,
    ...Ac
  ]);
  let Z = null;
  const ee = Le({}, [
    ...Rc,
    ...ja,
    ...Ic,
    ...Cl
  ]);
  let ie = null, ge = null, Te = null;
  const Ce = Object.seal(ns(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let Re = !0, Ue = !0, Qe = !1, ht = !0, Be = !1, Ze = !0, $t = !1, nt = !1, ot = null, Lt = null, bt = !1, qt = !1, $s = !1, Ls = !1, rl = !0, ll = !1;
  const al = "user-content-";
  let rr = !0, as = !1, Zt = null, Tn = null, Yn = !1, an = null;
  const il = Le({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let ol = null;
  const cl = Le({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let ul = null;
  const is = Le({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), os = "http://www.w3.org/1998/Math/MathML", Xn = "http://www.w3.org/2000/svg", Rt = "http://www.w3.org/1999/xhtml";
  let on = Rt, Cn = !1, lr = null;
  const ma = Le({}, [
    os,
    Xn,
    Rt
  ], za), dl = at(Le({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let ar = null;
  const ga = at(Le({}, ["annotation-xml"]));
  let ir = null;
  const fl = at(ns(null)), pl = Le({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Qn = null;
  const va = ["application/xhtml+xml", "text/html"], ba = "text/html";
  let N = null, j = null, X = null;
  const re = n.createElement("form"), ue = function(v) {
    return v instanceof RegExp || v instanceof Function;
  }, ye = function() {
    let v = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!v || typeof v != "object") && (v = {}), v = Xl(v), Qn = va.indexOf(v.PARSER_MEDIA_TYPE) === -1 ? ba : v.PARSER_MEDIA_TYPE, N = Qn === "application/xhtml+xml" ? za : $n, W = Jn(v, "ALLOWED_TAGS", V, { transform: N }), Z = Jn(v, "ALLOWED_ATTR", ee, { transform: N }), lr = Jn(v, "ALLOWED_NAMESPACES", ma, { transform: za }), ul = Jn(v, "ADD_URI_SAFE_ATTR", is, {
      transform: N,
      base: is
    }), ol = Jn(v, "ADD_DATA_URI_TAGS", cl, {
      transform: N,
      base: cl
    }), an = Jn(v, "FORBID_CONTENTS", il, { transform: N }), ge = Jn(v, "FORBID_TAGS", ns(null), { transform: N }), Te = Jn(v, "FORBID_ATTR", ns(null), { transform: N }), Yn = wt(v, "USE_PROFILES") ? v.USE_PROFILES && typeof v.USE_PROFILES == "object" ? Xl(v.USE_PROFILES) : v.USE_PROFILES : !1, Re = v.ALLOW_ARIA_ATTR !== !1, Ue = v.ALLOW_DATA_ATTR !== !1, Qe = v.ALLOW_UNKNOWN_PROTOCOLS || !1, ht = v.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Be = v.SAFE_FOR_TEMPLATES || !1, Ze = v.SAFE_FOR_XML !== !1, $t = v.WHOLE_DOCUMENT || !1, qt = v.RETURN_DOM || !1, $s = v.RETURN_DOM_FRAGMENT || !1, Ls = v.RETURN_TRUSTED_TYPE || !1, bt = v.FORCE_BODY || !1, rl = v.SANITIZE_DOM !== !1, ll = v.SANITIZE_NAMED_PROPS || !1, rr = v.KEEP_CONTENT !== !1, as = v.IN_PLACE || !1, Y = yC(v.ALLOWED_URI_REGEXP) ? v.ALLOWED_URI_REGEXP : Lc, on = typeof v.NAMESPACE == "string" ? v.NAMESPACE : Rt, ar = Ya(v, "MATHML_TEXT_INTEGRATION_POINTS", dl), ir = Ya(v, "HTML_INTEGRATION_POINTS", ga);
    const P = Ya(v, "CUSTOM_ELEMENT_HANDLING", fl);
    if (ie = ns(null), wt(P, "tagNameCheck") && ue(P.tagNameCheck) && (ie.tagNameCheck = P.tagNameCheck), wt(P, "attributeNameCheck") && ue(P.attributeNameCheck) && (ie.attributeNameCheck = P.attributeNameCheck), wt(P, "allowCustomizedBuiltInElements") && typeof P.allowCustomizedBuiltInElements == "boolean" && (ie.allowCustomizedBuiltInElements = P.allowCustomizedBuiltInElements), Je(ie), Be && (Ue = !1), $s && (qt = !0), Yn && ((wt(v, "ALLOWED_TAGS") || wt(v, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), W = Le({}, Ac), Z = ns(null), Yn.html === !0 && (Le(W, Ec), Le(Z, Rc)), Yn.svg === !0 && (Le(W, Va), Le(Z, ja), Le(Z, Cl)), Yn.svgFilters === !0 && (Le(W, Wa), Le(Z, ja), Le(Z, Cl)), Yn.mathMl === !0 && (Le(W, qa), Le(Z, Ic), Le(Z, Cl))), Ce.tagCheck = null, Ce.attributeCheck = null, wt(v, "ADD_TAGS") && (typeof v.ADD_TAGS == "function" ? Ce.tagCheck = v.ADD_TAGS : qs(v.ADD_TAGS) && (W === V && (W = Rr(W)), Le(W, v.ADD_TAGS, N))), wt(v, "ADD_ATTR") && (typeof v.ADD_ATTR == "function" ? Ce.attributeCheck = v.ADD_ATTR : qs(v.ADD_ATTR) && (Z === ee && (Z = Rr(Z)), Le(Z, v.ADD_ATTR, N))), wt(v, "ADD_FORBID_CONTENTS") && qs(v.ADD_FORBID_CONTENTS) && (an === il && (an = Rr(an)), Le(an, v.ADD_FORBID_CONTENTS, N)), rr && (W["#text"] = !0), $t && Le(W, [
      "html",
      "head",
      "body"
    ]), W.table && (W.tbody = !0, delete ge.tbody), v.TRUSTED_TYPES_POLICY) {
      if (typeof v.TRUSTED_TYPES_POLICY.createHTML != "function") throw hn('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof v.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw hn('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const B = le;
      le = v.TRUSTED_TYPES_POLICY;
      try {
        he = me("");
      } catch (q) {
        throw le = B, q;
      }
    } else v.TRUSTED_TYPES_POLICY === null ? (le = void 0, he = "") : (le === void 0 && (le = Ae()), le && typeof he == "string" && (he = me("")));
    j = at(v);
  }, xe = Le({}, [
    ...Va,
    ...Wa,
    ...wC
  ]), Se = Le({}, [...qa, ...kC]), et = function(v, P, B) {
    return P === Rt ? v === "svg" : P === os ? v === "svg" && (B === "annotation-xml" || ar[B]) : !!xe[v];
  }, jt = function(v, P, B) {
    return P === Rt ? v === "math" : P === Xn ? v === "math" && ir[B] : !!Se[v];
  }, mt = function(v, P, B) {
    return P === Xn && !ir[B] || P === os && !ar[B] ? !1 : !Se[v] && (pl[v] || !xe[v]);
  }, ut = function(v) {
    const P = z(v), B = $n(D(v)), q = k(v);
    let de = on, we = "template";
    return q && I(q) === Ve.element && (de = z(q), we = $n(D(q))), lr[P] ? P === Xn ? et(B, de, we) : P === os ? jt(B, de, we) : P === Rt ? mt(B, de, we) : Qn === "application/xhtml+xml" : !1;
  }, tt = function(v) {
    yr(t.removed, { element: v }), po(v);
    try {
      k(v).removeChild(v);
    } catch {
      if (x(v), !k(v)) throw hn("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, cn = function(v, P, B) {
    try {
      g(v, P);
    } catch {
      try {
        v.removeAttribute(B);
      } catch {
      }
    }
  }, Ps = function(v) {
    Gt(v);
    const P = _(v);
    P && xt(_c(P), (B) => {
      try {
        b(v, B);
      } catch {
      }
    }), I(v) === Ve.element && or(v, !1);
  }, En = function(v, P, B) {
    if (!B) try {
      B = P.getAttributeNode(v);
    } catch {
      B = null;
    }
    if (yr(t.removed, {
      attribute: B || null,
      from: P
    }), B) cn(P, B, v);
    else try {
      P.removeAttribute(v);
    } catch {
    }
    if (v === "is")
      if (qt || $s) try {
        tt(P);
      } catch {
      }
      else try {
        P.setAttribute(v, "");
      } catch {
      }
  }, or = function(v, P) {
    const B = w(v);
    if (B)
      for (let q = B.length - 1; q >= 0; --q) {
        const de = B[q], we = de && de.name;
        typeof we == "string" && !(P && Z[N(we)]) && cn(v, de, we);
      }
  }, cs = function(v, P) {
    let B = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const q = [v];
    for (; q.length > 0; ) {
      const de = q.pop();
      if (P(de) === !1) continue;
      if (B && I(de) === Ve.element) {
        const ke = m(de);
        Os(ke) && q.push(ke);
      }
      const we = _(de);
      if (we) for (let ke = we.length - 1; ke >= 0; --ke) q.push(we[ke]);
    }
  }, Gt = function(v) {
    cs(v, (P) => {
      I(P) === Ve.element && or(P, !0);
    });
  }, An = function(v) {
    const P = [];
    return cs(v, (B) => {
      P.push(B);
    }, !0), P;
  }, hl = function(v) {
    let P = null;
    return d && xt(v, (B) => {
      I(B) === Ve.element && N(D(B)) === "selectedcontent" && (P = P || new d(() => {
      }), P.observe(B, { childList: !0 }));
    }), P;
  }, cr = function(v) {
    xt(v.takeRecords(), (P) => {
      xt(P.addedNodes, Gt), xt(P.removedNodes, Gt);
    }), v.disconnect();
  }, fo = function(v, P) {
    const B = Ba();
    xt(An(v), (q) => {
      I(q) === Ve.element && Ha(B, q);
    }), xt(P, (q) => {
      I(q) === Ve.element && !wr(B, q) && or(q, !0);
    });
  }, us = function(v, P) {
    let B = !1;
    return xt(t.removed, (q) => {
      q.element && (B = B || q.element === v, Gt(q.element));
    }), fo(v, P), B;
  }, Pt = function(v, P) {
    Ps(v), us(v, P);
  }, ur = 8, Af = function(v, P) {
    const B = Zt;
    let q = null;
    const de = () => (q || (q = Ba(), xt(P, (we) => {
      Ha(q, we);
    })), q);
    for (let we = 0; ; we++) {
      const ke = An(v), Ke = [v];
      let Rn = !1;
      if (xt(ke, (dn) => {
        I(dn) === Ve.documentFragment ? yr(Ke, dn) : !Rn && !wr(B, dn) && (Rn = wr(de(), dn));
      }), !Rn) return;
      if (we >= ur) throw hn("the tree kept changing during in-place sanitization; refusing to return it");
      xt(Ke, (dn, fn) => {
        Rf(dn, fn > 0, v, de());
      });
    }
  }, Rf = function(v, P, B, q) {
    const de = ml(v);
    let we;
    for (; we = de.nextNode(); )
      !wr(q, we) || wr(Zt, we) || (P && un(Ie.uponSanitizeShadowNode, we, null), ka(we, B));
  }, If = function(v) {
    if (!Zt) return;
    Ha(Zt, v);
    const P = xc(Tn, v);
    if (P !== void 0) {
      if (P >= ur) throw hn("the tree kept changing during in-place sanitization; refusing to return it");
      Sc(Tn, v, P + 1);
    }
  }, po = function(v) {
    Zt && (cC(Zt, v), xc(Tn, v) === void 0 && Sc(Tn, v, 0));
  }, ho = function(v, P) {
    return Ze ? v === "patchsrc" ? !0 : v === "for" && P !== "label" && P !== "output" : !1;
  }, Mf = function(v) {
    Ze && cs(v, (P) => {
      const B = I(P);
      if (B === Ve.processingInstruction || B === Ve.comment && st($C, P.data)) {
        try {
          x(P);
        } catch {
        }
        return !1;
      }
      if (B === Ve.element) {
        const q = P, de = N(D(P));
        try {
          q.hasAttribute && q.hasAttribute("patchsrc") && q.removeAttribute("patchsrc"), q.hasAttribute && q.hasAttribute("for") && ho("for", de) && q.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, mo = function(v) {
    let P = null, B = null;
    if (bt) v = "<remove></remove>" + v;
    else {
      const we = dC(v, NC);
      B = we && we[0];
    }
    Qn === "application/xhtml+xml" && on === Rt && (v = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + v + "</body></html>");
    const q = le ? me(v) : v;
    if (on === Rt) try {
      P = new u().parseFromString(q, Qn);
    } catch {
    }
    if (!P || !P.documentElement) {
      P = Ye.createDocument(on, "template", null);
      try {
        P.documentElement.innerHTML = Cn ? he : q;
      } catch {
      }
    }
    const de = P.body || P.documentElement;
    return v && B && de.insertBefore(n.createTextNode(B), de.childNodes[0] || null), on === Rt ? rt.call(P, $t ? "html" : "body")[0] : $t ? P.documentElement : de;
  }, ml = function(v) {
    let P = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const B = M ? M(v) : v.ownerDocument;
    return ze.call(B || v, v, (P ? 0 : o.SHOW_ELEMENT) | o.SHOW_COMMENT | o.SHOW_TEXT | o.SHOW_PROCESSING_INSTRUCTION | o.SHOW_CDATA_SECTION, null);
  }, gl = function(v) {
    return v = kr(v, Wt, " "), v = kr(v, R, " "), v = kr(v, $, " "), v;
  }, ya = function(v) {
    var P;
    wa(v);
    const B = (P = v.querySelectorAll) === null || P === void 0 ? void 0 : P.call(v, "template");
    B && xt(B, (q) => {
      Os(q.content) && ya(q.content);
    });
  }, $f = "table,tbody,thead,tfoot,tr,colgroup", Lf = Le({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), Pf = function(v) {
    var P;
    if (Qn === "application/xhtml+xml") return;
    const B = (P = v.querySelectorAll) === null || P === void 0 ? void 0 : P.call(v, $f);
    !B || B.length === 0 || xt(B, (q) => {
      xt(_c(_(q)), (de) => {
        const we = I(de);
        if (!(we === Ve.text ? st(TC, de.data) : we === Ve.element && !Lf[$n(D(de))])) return;
        let ke = q;
        for (; ke && $n(D(ke)) !== "table"; ) ke = ke === v ? null : k(ke);
        const Ke = ke && ke !== v ? k(ke) : null;
        if (Ke) try {
          Ke.insertBefore(de, ke);
        } catch {
        }
      });
    });
  }, wa = function(v) {
    Pf(v), v.normalize();
    const P = ml(v, !0);
    let B = null, q = P.nextNode();
    for (; q; ) {
      let de = q.data;
      if (st($c, de) && (de = kr(de, $c, ""), q.data = de), st(Mc, de) && (de = gl(de), q.data = de), de && I(q) === Ve.text) {
        if (B) {
          const we = B.data, ke = we[we.length - 1] + de[0];
          st(Mc, ke) && (B.data = gl(we + de[0]));
        }
        B = q;
      }
      q = P.nextNode();
    }
  }, vl = function(v) {
    const P = S ? S(v) : null;
    return typeof P != "string" || N(P) !== "form" ? !1 : typeof v.nodeName != "string" || typeof v.textContent != "string" || typeof v.removeChild != "function" || v.attributes !== w(v) || typeof v.removeAttribute != "function" || typeof v.removeAttributeNode != "function" || typeof v.getAttributeNode != "function" || typeof v.setAttribute != "function" || typeof v.namespaceURI != "string" || typeof v.insertBefore != "function" || typeof v.hasChildNodes != "function" || v.nodeType !== T(v) || v.childNodes !== _(v);
  }, go = function(v) {
    if (!T || typeof v != "object" || v === null) return null;
    try {
      const P = T(v);
      return typeof P == "number" ? P : null;
    } catch {
      return null;
    }
  }, Os = function(v) {
    return go(v) === Ve.documentFragment;
  }, dr = function(v) {
    return go(v) !== null;
  };
  function un(ae, v, P) {
    ae.length !== 0 && xt(ae, (B) => {
      B.call(t, v, P, j);
    });
  }
  const Of = function(v, P) {
    const B = !!UC[P], q = !!DC[P];
    return !B && !q && !FC[P] || z(v) !== Rt ? !1 : B ? v.hasChildNodes() : dr(v.firstElementChild) ? !0 : q && typeof v.textContent == "string" && st(Ga, v.textContent);
  }, Nf = function(v, P, B, q) {
    return !!(Ze && B === Ve.element && !(P === "body" && k(v) === q) && v.hasChildNodes() && !dr(v.firstElementChild) && st(Ga, v.textContent) && st(Ga, v.innerHTML) || Ze && B === Ve.element && Of(v, P) || B === Ve.processingInstruction || Ze && B === Ve.comment && st(LC, v.data));
  }, bl = function(v, P) {
    if (v instanceof RegExp) return st(v, P);
    if (v instanceof Function) {
      for (var B = arguments.length, q = new Array(B > 2 ? B - 2 : 0), de = 2; de < B; de++) q[de - 2] = arguments[de];
      return !!v(P, ...q);
    }
    return !1;
  }, Df = function(v, P, B) {
    if (!ge[P] && yo(P) && bl(ie.tagNameCheck, P)) return !1;
    if (rr && !an[P] && !an[$n(P)]) {
      const q = k(v), de = _(v);
      if (de && q && v !== B) {
        const we = de.length;
        for (let ke = we - 1; ke >= 0; --ke) q.insertBefore(de[ke], E(v));
      }
    }
    return tt(v), !0;
  }, vo = function(v, P, B, q) {
    return v.length === 0 ? P : P === B || P === q ? Rr(P) : P;
  }, fr = function(v, P) {
    return v === P || k(v) !== null ? !1 : (as && Gt(v), po(v), !0);
  }, Ff = function(v, P) {
    if (If(v), un(Ie.beforeSanitizeElements, v, null), fr(v, P)) return !0;
    if (vl(v))
      return tt(v), !0;
    const B = N(D(v)), q = I(v);
    if (W = vo(Ie.uponSanitizeElement, W, V, ot), un(Ie.uponSanitizeElement, v, {
      tagName: B,
      allowedTags: W
    }), fr(v, P)) return !0;
    if (Nf(v, B, q, P))
      return tt(v), !0;
    if ((ge[B] || !(Ce.tagCheck instanceof Function && Ce.tagCheck(B)) && !W[B]) && Df(v, B, P)) return !0;
    if (q === Ve.element && !ut(v) || (B === "noscript" || B === "noembed" || B === "noframes") && st(PC, v.innerHTML))
      return tt(v), !0;
    if (Be && q === Ve.text) {
      const de = v.textContent, we = gl(de);
      de !== we && (yr(t.removed, { element: v.cloneNode() }), v.textContent = we);
    }
    return un(Ie.afterSanitizeElements, v, null), fr(v, P);
  }, bo = function(v, P, B) {
    if (Te[P] || ho(P, v) || rl && (P === "id" || P === "name") && (B in n || B in re)) return !1;
    const q = Z[P] || Ce.attributeCheck instanceof Function && Ce.attributeCheck(P, v);
    if (Ue && st(L, P) || Re && st(U, P)) return !0;
    if (!q) return yo(v) && bl(ie.tagNameCheck, v) && bl(ie.attributeNameCheck, P, v) || P === "is" && ie.allowCustomizedBuiltInElements && bl(ie.tagNameCheck, B);
    if (ul[P]) return !0;
    const de = kr(B, F, "");
    return st(Y, de) || (P === "src" || P === "xlink:href" || P === "href") && v !== "script" && Ka(B, "data:") === 0 && ol[v] || Qe && !st(O, de) ? !0 : !B;
  }, Uf = Le({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), yo = function(v) {
    return !Uf[$n(v)] && st(H, v);
  }, Bf = function(v, P, B, q) {
    if (le && typeof f == "object" && typeof f.getAttributeType == "function" && !B) switch (f.getAttributeType(v, P)) {
      case "TrustedHTML":
        return me(q);
      case "TrustedScriptURL":
        return ft(q);
    }
    return q;
  }, Hf = function(v, P, B, q) {
    try {
      return B ? v.setAttributeNS(B, P, q) : v.setAttribute(P, q), vl(v) ? (tt(v), !1) : !0;
    } catch {
      return En(P, v), !1;
    }
  }, wo = function(v, P) {
    return Ze && st(OC, P) ? !0 : $n(v) === "attributename" && Ka(P, "href") !== -1;
  }, zf = function(v, P) {
    if (un(Ie.beforeSanitizeAttributes, v, null), fr(v, P)) return;
    const B = oe(v);
    if (!B || vl(v)) return;
    Z = vo(Ie.uponSanitizeAttribute, Z, ee, Lt);
    const q = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Z,
      forceKeepAttr: void 0
    };
    let de = B.length;
    const we = N(D(v));
    for (; de--; ) {
      const ke = B[de];
      if (!ke) continue;
      const Ke = ke.name, Rn = ke.namespaceURI, dn = ke.value, fn = N(Ke), ds = dn;
      let dt = Ke === "value" ? ds : fC(ds), yt = !1;
      if (q.attrName = fn, q.attrValue = dt, q.keepAttr = !0, q.forceKeepAttr = void 0, un(Ie.uponSanitizeAttribute, v, q), dt = q.attrValue, ll && (fn === "id" || fn === "name") && Ka(dt, al) !== 0 && (En(Ke, v, ke), dt = al + dt, yt = !0), wo(Ke, dt)) {
        En(Ke, v, ke);
        continue;
      }
      if (!q.forceKeepAttr) {
        if (!q.keepAttr) {
          En(Ke, v, ke);
          continue;
        }
        if (!ht && st(Pc, dt)) {
          En(Ke, v, ke);
          continue;
        }
        if (Be && (dt = gl(dt)), !bo(we, fn, dt)) {
          En(Ke, v, ke);
          continue;
        }
        dt = Bf(we, fn, Rn, dt), dt !== ds && Hf(v, Ke, Rn, dt) && yt && kc(t.removed);
      }
    }
    un(Ie.afterSanitizeAttributes, v, null), fr(v, P);
  }, ka = function(v, P) {
    Ff(v, P), zf(v, P), Os(v.content) && _a(v.content);
  }, _a = function(v) {
    let P = null;
    const B = ml(v);
    for (un(Ie.beforeSanitizeShadowDOM, v, null); P = B.nextNode(); )
      if (un(Ie.uponSanitizeShadowNode, P, null), ka(P, v), I(P) === Ve.element) {
        const q = m(P);
        Os(q) && (xa(q), _a(q));
      }
    Be && wa(v), un(Ie.afterSanitizeShadowDOM, v, null);
  }, xa = function(v) {
    const P = [{
      node: v,
      shadow: null
    }];
    for (; P.length > 0; ) {
      const B = P.pop();
      if (B.shadow) {
        _a(B.shadow);
        continue;
      }
      const q = B.node, de = I(q) === Ve.element, we = _(q);
      if (we) for (let ke = we.length - 1; ke >= 0; --ke) P.push({
        node: we[ke],
        shadow: null
      });
      if (de) {
        const ke = S ? S(q) : null;
        if (typeof ke == "string" && N(ke) === "template") {
          const Ke = q.content;
          Os(Ke) && P.push({
            node: Ke,
            shadow: null
          });
        }
      }
      if (de) {
        const ke = m(q);
        Os(ke) && P.push({
          node: null,
          shadow: ke
        }, {
          node: ke,
          shadow: null
        });
      }
    }
  }, Kf = function(v) {
    let P = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, B = null, q = null, de = null, we = null;
    if (Cn = !v, Cn && (v = "<!-->"), typeof v != "string" && !dr(v) && (v = vC(v), typeof v != "string"))
      throw hn("dirty is not a string, aborting");
    if (!t.isSupported) return v;
    nt ? (W = ot, Z = Lt) : ye(P), X = j, t.removed = [];
    const ke = as && typeof v != "string" && dr(v);
    let Ke = [];
    const Rn = Zt, dn = Tn;
    if (ke) {
      Mf(v), Ke = An(v);
      const yt = D(v);
      if (typeof yt == "string") {
        const pr = N(yt);
        if (!W[pr] || ge[pr])
          throw Pt(v, Ke), hn("root node is forbidden and cannot be sanitized in-place");
      }
      if (vl(v))
        throw Pt(v, Ke), hn("root node is clobbered and cannot be sanitized in-place");
      Zt = Ba(), Tn = uC();
    } else if (dr(v)) {
      B = mo("<!---->");
      const yt = B.ownerDocument;
      q = yt.importNode(v, !0);
      const pr = q.nodeType === Ve.element && z(q) === Rt;
      pr && yt.body && q.nodeName === "BODY" ? (yt.documentElement.replaceChild(q, yt.body), B = q) : pr && q.nodeName === "HTML" ? (yt.replaceChild(q, yt.documentElement), B = q) : B.appendChild(q), xa(B);
    } else {
      if (!qt && !Be && !$t && v.indexOf("<") === -1) return _e(v);
      if (B = mo(v), !B) return qt ? null : Ls ? he : "";
    }
    B && bt && tt(B.firstChild);
    const fn = ke ? v : B;
    let ds = null;
    try {
      ke && (ds = hl(Ke), xa(v));
      const yt = ml(fn);
      for (; de = yt.nextNode(); ) ka(de, fn);
      ke && Af(v, Ke);
    } catch (yt) {
      throw ke && Pt(v, Ke), yt;
    } finally {
      ds && cr(ds), Zt = Rn, Tn = dn;
    }
    if (ke) {
      if (us(v, Ke)) throw hn("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Be && ya(v), v;
    }
    if (qt) {
      if (Be && ya(B), $s)
        for (we = Xe.call(B.ownerDocument); B.firstChild; ) we.appendChild(B.firstChild);
      else we = B;
      return (Z.shadowroot || Z.shadowrootmode) && (we = pt.call(s, we, !0)), we;
    }
    Be && wa(B);
    let dt = $t ? B.outerHTML : B.innerHTML;
    return $t && W["!doctype"] && B.ownerDocument && B.ownerDocument.doctype && B.ownerDocument.doctype.name && st(IC, B.ownerDocument.doctype.name) && (dt = "<!DOCTYPE " + B.ownerDocument.doctype.name + `>
` + dt), _e(dt);
  };
  return t.sanitize = function(ae) {
    let v = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const P = X, B = W, q = Z, de = t.removed;
    X = null;
    try {
      return Kf(ae, v);
    } finally {
      X = P, P && (nt || ye(P), W = B, Z = q, t.removed = de);
    }
  }, t.setConfig = function() {
    let ae = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    ye(ae), nt = !0, ot = W, Lt = Z;
  }, t.clearConfig = function() {
    j = null, nt = !1, ot = null, Lt = null, le = se, he = "";
  }, t.isValidAttribute = function(ae, v, P) {
    j || ye({});
    const B = N(ae), q = N(v);
    return typeof P == "string" && (wo(v, P) || !ht && st(Pc, P)) ? !1 : bo(B, q, P);
  }, t.addHook = function(ae, v) {
    typeof v == "function" && wt(Ie, ae) && yr(Ie[ae], v);
  }, t.removeHook = function(ae, v) {
    if (wt(Ie, ae)) {
      if (v !== void 0) {
        const P = iC(Ie[ae], v);
        return P === -1 ? void 0 : oC(Ie[ae], P, 1)[0];
      }
      return kc(Ie[ae]);
    }
  }, t.removeHooks = function(ae) {
    wt(Ie, ae) && (Ie[ae] = []);
  }, t.removeAllHooks = function() {
    Ie = Oc();
  }, t;
}
var Nc = lf();
const zC = 24e3;
async function KC() {
  const e = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
  e && await e;
}
function VC() {
  return window.__TAURITAVERN__?.api ?? null;
}
function Xa() {
  try {
    return window.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}
function WC(e) {
  const t = String(e ?? "");
  return e?.status === 404 || /\b404\b|Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(t);
}
function Dc(e) {
  const t = String(e ?? "");
  return /is a directory|EISDIR/i.test(t);
}
const Fc = {
  USE_PROFILES: { html: !0 },
  FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form", "input", "textarea", "button", "meta", "link", "base"],
  FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus", "onblur", "srcdoc"],
  ADD_ATTR: ["data-ttpr-href", "data-ttpr-heading-id", "data-ttpr-fragment", "target", "rel"]
};
function Qa(e) {
  return e ? typeof window < "u" && window.DOMPurify?.sanitize ? window.DOMPurify.sanitize(e, Fc) : typeof Nc?.sanitize == "function" ? Nc.sanitize(e, Fc) : af(e) : "";
}
function af(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function qC(e) {
  const t = () => VC();
  function n() {
    const m = t();
    return !!(m?.agent?.readWorkspaceFile && m?.chat?.current?.handle);
  }
  async function s() {
    const m = t();
    if (!m?.chat?.current)
      return { chatRef: null, stableChatId: null, handle: null };
    let w = null, T = null;
    try {
      w = m.chat.current.ref?.() ?? null;
    } catch {
      w = null;
    }
    try {
      T = m.chat.current.handle?.() ?? (w && m.chat.open ? m.chat.open(w) : null);
    } catch {
      T = null;
    }
    if (!T)
      return { chatRef: w, stableChatId: null, handle: null };
    let S = null;
    try {
      S = await T.stableId();
    } catch {
      S = null;
    }
    return { chatRef: w, stableChatId: S, handle: T };
  }
  async function r(m, w) {
    return await m.history.tail({ limit: w });
  }
  async function l(m, w, T) {
    return await m.history.before(w, { limit: T });
  }
  async function a(m, w) {
    const T = t();
    if (!T?.agent?.readWorkspaceFile)
      throw new Error("api.agent.readWorkspaceFile is unavailable");
    try {
      return await T.agent.readWorkspaceFile({ runId: m, path: w });
    } catch (S) {
      if (WC(S))
        return null;
      throw S;
    }
  }
  async function i(m) {
    const T = ((await t()?.agent?.readEvents?.(m))?.events ?? []).filter((I) => Number.isSafeInteger(I.seq) && I.seq >= 0);
    let S = null, M = null;
    for (const { seq: I } of T)
      (S === null || I < S) && (S = I), (M === null || I > M) && (M = I);
    return { events: T, minSeq: S, maxSeq: M };
  }
  async function o(m, w = 16) {
    const T = [];
    let S = 0;
    const M = Number.isSafeInteger(w) ? w : 16;
    for (let I = 0; I < M; I++) {
      const { events: D, maxSeq: G } = await i({ runId: m, afterSeq: S, limit: 500 });
      if (G === null || G <= S || (T.push(...D.filter((z) => z.seq > S)), D.length < 500)) break;
      S = G;
    }
    return T;
  }
  async function u(m) {
    const w = t();
    return w?.agent?.listRuns ? (await w.agent.listRuns({
      chatRef: m.chatRef,
      stableChatId: m.stableChatId,
      statuses: m.statuses,
      limit: m.limit ?? 50
    }))?.runs ?? [] : [];
  }
  function d(m, w, T) {
    const S = t();
    if (!S?.agent?.subscribe)
      return null;
    try {
      return S.agent.subscribe(m, w, {
        ...T,
        onError: () => {
        }
      });
    } catch {
      return null;
    }
  }
  function f(m) {
    const w = Xa();
    if (typeof w?.messageFormatting == "function") {
      const T = w.messageFormatting(m, w.name2 || "Character", !1, !1, !1);
      if (T)
        return Qa(T);
    }
    return Qa(`<pre>${af(m)}</pre>`);
  }
  function p(m, w) {
    if (!w || m.length > zC)
      return null;
    const T = typeof window < "u" ? window.hljs : void 0;
    if (!T?.highlight || !T?.getLanguage)
      return null;
    const S = w.trim().toLowerCase();
    if (!S || !T.getLanguage(S))
      return null;
    try {
      return T.highlight(m, { language: S, ignoreIllegals: !0 }).value;
    } catch {
      return null;
    }
  }
  function x(m) {
    const w = Xa(), T = w?.eventSource, S = w?.eventTypes ?? {};
    if (!T?.on)
      return () => {
      };
    const M = [], I = (D, G) => {
      if (!D || !G) return;
      const z = () => G();
      T.on?.(D, z), M.push([D, z]);
    };
    return I(S.CHAT_CHANGED ?? "chat_id_changed", m.onChatChanged), I(S.GENERATION_STARTED ?? "generation_started", m.onGenerationStarted), I(S.GENERATION_ENDED ?? "generation_ended", m.onGenerationEnded), I(S.GENERATION_STOPPED ?? "generation_stopped", m.onGenerationEnded), I(S.MESSAGE_RECEIVED ?? "message_received", m.onMessageUpdated), I(S.MESSAGE_SWIPED ?? "message_swiped", m.onMessageUpdated), I(S.MESSAGE_DELETED ?? "message_deleted", m.onMessageUpdated), I(S.MESSAGE_UPDATED ?? "message_updated", m.onMessageUpdated), () => {
      for (const [D, G] of M)
        T.off?.(D, G), T.removeListener?.(D, G);
    };
  }
  function b(m) {
    const w = Xa(), T = w?.eventSource, S = w?.eventTypes ?? {};
    if (!T?.on)
      return () => {
      };
    const M = [], I = (D, G) => {
      if (!D || !G) return;
      const z = async (...oe) => {
        try {
          await G(...oe);
        } catch (le) {
          console.warn(`[Persist Reader] Recall event handler failed (${D}):`, le);
        }
      };
      T.on?.(D, z), M.push([D, z]);
    };
    return I(S.GENERATION_STARTED ?? "generation_started", m.onGenerationStarted), I(S.GENERATION_AFTER_COMMANDS ?? "generation_after_commands", m.onGenerationAfterCommands), I(S.GENERATE_AFTER_DATA ?? "generate_after_data", m.onGenerateAfterData), I(S.GENERATION_ENDED ?? "generation_ended", m.onGenerationEnded), I(S.GENERATION_STOPPED ?? "generation_stopped", m.onGenerationStopped), I(S.CHAT_CHANGED ?? "chat_id_changed", m.onChatChanged), I(S.MESSAGE_RECEIVED ?? "message_received", m.onMessageReceived), I(S.MESSAGE_SWIPED ?? "message_swiped", m.onMessageSwiped), I(S.MESSAGE_DELETED ?? "message_deleted", m.onMessageDeleted), I(S.MESSAGE_UPDATED ?? "message_updated", m.onMessageUpdated), () => {
      for (const [D, G] of M)
        T.off?.(D, G), T.removeListener?.(D, G);
    };
  }
  function g() {
    const m = t();
    try {
      const w = m?.layout?.snapshot?.();
      if (w?.viewport?.width && w?.viewport?.height)
        return { width: w.viewport.width, height: w.viewport.height };
    } catch {
    }
    return typeof window < "u" ? { width: window.innerWidth, height: window.innerHeight } : { width: 1280, height: 800 };
  }
  async function E(m) {
    const w = t();
    if (w?.layout?.subscribe)
      try {
        const S = await w.layout.subscribe((M) => {
          M?.viewport?.width && M?.viewport?.height && m({ width: M.viewport.width, height: M.viewport.height });
        });
        return () => {
          S();
        };
      } catch {
      }
    const T = () => m(g());
    return window.addEventListener("resize", T), m(g()), () => {
      window.removeEventListener("resize", T);
    };
  }
  function _() {
    return t()?.extension?.store ?? null;
  }
  function k() {
    return t()?.agent?.tools ?? null;
  }
  return {
    isAvailable: n,
    getCurrentChatKey: s,
    readHistoryTail: r,
    readHistoryBefore: l,
    readWorkspaceFile: a,
    readRunEvents: i,
    readAllRunEvents: o,
    listRuns: u,
    subscribeRun: d,
    formatLegacyMarkdown: f,
    sanitizeHtml: Qa,
    highlightCode: p,
    subscribeHostEvents: x,
    subscribeRecallEvents: b,
    getViewport: g,
    subscribeViewport: E,
    getExtensionStore: _,
    getAgentTools: k
  };
}
const of = {
  enabled: !1,
  pathMode: "auto",
  manualPath: "persist/memory/summaries.md",
  credentialStorage: "extension-store",
  window: { enabled: !0, from: 31, to: 60 },
  push: {
    enabled: !1,
    queryMode: "combined",
    userMaxChars: 500,
    tailLines: 3,
    excludeRecentLines: 60,
    timeoutMs: 4e3,
    topK: 5,
    contextLines: 0,
    maxChars: 1e3
  },
  pull: {
    enabled: !0,
    topK: 4,
    excludeRecentLines: 0,
    contextLines: 1,
    maxTotalHits: 12,
    maxTotalChars: 3e3,
    allowCustomFilePath: !1
  },
  embedding: {
    endpoint: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    model: "qwen3.7-text-embedding-flash",
    dimensions: 1024,
    batchSize: 10,
    useProxy: !0
  },
  rerank: {
    enabled: !1,
    endpoint: "https://api.siliconflow.cn/v1",
    model: "BAAI/bge-reranker-v2-m3",
    useProxy: !0,
    threshold: null,
    concurrency: 2
  }
};
function Fn(e) {
  return e && typeof e == "object" ? e : {};
}
function It(e, t, n) {
  return Math.max(t, Math.min(n, Math.trunc(e)));
}
function xr(e, t) {
  const n = Fn(t), s = { ...e };
  for (const r of Object.keys(e)) {
    const l = n[r];
    typeof l == "boolean" && typeof e[r] == "boolean" && (s[r] = l), typeof l == "number" && Number.isFinite(l) && typeof e[r] == "number" && (s[r] = l);
  }
  return s;
}
function Uc(e, t) {
  return typeof e == "string" && e.trim() ? e.trim() : t;
}
function As(e) {
  const t = Fn(e), n = of, s = xr(n.window, t.window);
  s.from = It(s.from, 1, 500), s.to = It(s.to, s.from, 500);
  const r = xr(n.push, t.push), l = Fn(t.push).queryMode;
  (l === "tail" || l === "user") && (r.queryMode = l), r.userMaxChars = It(r.userMaxChars, 50, 4e3), r.tailLines = It(r.tailLines, 1, 50), r.timeoutMs = It(r.timeoutMs, 500, 6e4), r.maxChars = It(r.maxChars, 100, 2e4);
  const a = xr(n.pull, t.pull);
  a.maxTotalHits = It(a.maxTotalHits, 1, 50), a.maxTotalChars = It(a.maxTotalChars, 200, 4e4), r.topK = It(r.topK, 1, 20), a.topK = It(a.topK, 1, 10);
  for (const d of [r, a])
    d.excludeRecentLines = It(d.excludeRecentLines, 0, 500), d.contextLines = It(d.contextLines, 0, 3);
  const i = xr(n.embedding, t.embedding), o = xr(n.rerank, t.rerank);
  for (const [d, f] of [[i, Fn(t.embedding)], [o, Fn(t.rerank)]])
    d.endpoint = Uc(f.endpoint, d.endpoint), d.model = Uc(f.model, d.model);
  i.dimensions = Fn(t.embedding).dimensions === null ? null : It(i.dimensions ?? 1024, 1, 65536), i.batchSize = It(i.batchSize, 1, 128);
  const u = Fn(t.rerank).threshold;
  return o.threshold = typeof u == "number" && Number.isFinite(u) ? Math.min(1, Math.max(0, u)) : null, o.concurrency = o.concurrency === 3 ? 3 : 2, {
    schemaVersion: 1,
    enabled: t.enabled === !0,
    pathMode: t.pathMode === "manual" ? "manual" : "auto",
    manualPath: typeof t.manualPath == "string" ? t.manualPath : n.manualPath,
    credentialStorage: t.credentialStorage === "session" ? "session" : "extension-store",
    window: s,
    push: r,
    pull: a,
    embedding: i,
    rerank: o
  };
}
function cf(e, t) {
  const n = Fn(t), s = { ...e, ...n };
  for (const r of ["window", "push", "pull", "embedding", "rerank"])
    s[r] = { ...e[r], ...Fn(n[r]) };
  return As(s);
}
class Ne extends Error {
  constructor(t) {
    super(t), this.code = t;
  }
}
function Vs(e, t) {
  return e instanceof Ne ? e.code : t;
}
function Qt({ signal: e, deadline: t }) {
  if (performance.now() >= t || Number.isNaN(t)) throw new Ne("timeout");
  if (e.aborted) throw new Ne("cancelled");
}
async function Gn(e, t) {
  Qt(e);
  const n = new AbortController();
  let s, r;
  const l = new Promise((a, i) => {
    const o = (u) => {
      i(new Ne(u)), n.abort();
    };
    r = () => o("cancelled"), e.signal.addEventListener("abort", r, { once: !0 }), Number.isFinite(e.deadline) && (s = setTimeout(() => o("timeout"), Math.ceil(e.deadline - performance.now())));
  });
  try {
    const a = await Promise.race([l, t(n.signal)]);
    return Qt(e), a;
  } finally {
    clearTimeout(s), e.signal.removeEventListener("abort", r), n.abort();
  }
}
async function uf(e, t, n) {
  let s = 0;
  async function r() {
    for (; s < e; ) await n(s++);
  }
  await Promise.all(Array.from({ length: Math.min(e, t) }, r));
}
const df = new TextEncoder(), jC = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
function mn(e, t) {
  return e >>> t | e << 32 - t;
}
function ff(e) {
  const t = new Uint32Array([
    1779033703,
    3144134277,
    1013904242,
    2773480762,
    1359893119,
    2600822924,
    528734635,
    1541459225
  ]), n = new Uint8Array(Math.ceil((e.length + 9) / 64) * 64);
  n.set(e), n[e.length] = 128;
  const s = new DataView(n.buffer);
  s.setBigUint64(n.length - 8, BigInt(e.length) * 8n);
  const r = new Uint32Array(64);
  for (let l = 0; l < n.length; l += 64) {
    for (let g = 0; g < 16; g++) r[g] = s.getUint32(l + g * 4);
    for (let g = 16; g < 64; g++) {
      const E = r[g - 15], _ = r[g - 2], k = mn(E, 7) ^ mn(E, 18) ^ E >>> 3, m = mn(_, 17) ^ mn(_, 19) ^ _ >>> 10;
      r[g] = r[g - 16] + k + r[g - 7] + m;
    }
    let [a, i, o, u, d, f, p, x] = t;
    for (let g = 0; g < 64; g++) {
      const E = mn(d, 6) ^ mn(d, 11) ^ mn(d, 25), _ = mn(a, 2) ^ mn(a, 13) ^ mn(a, 22), k = x + E + (d & f ^ ~d & p) + jC[g] + r[g], m = _ + (a & i ^ a & o ^ i & o);
      x = p, p = f, f = d, d = u + k >>> 0, u = o, o = i, i = a, a = k + m >>> 0;
    }
    const b = [a, i, o, u, d, f, p, x];
    for (let g = 0; g < 8; g++) t[g] += b[g];
  }
  return Array.from(t, (l) => l.toString(16).padStart(8, "0")).join("");
}
function pa(e) {
  return ff(df.encode(e));
}
function* GC(e) {
  const t = Array.from(e);
  let n = 0;
  for (; n < t.length; ) {
    let s = Math.min(n + 200, t.length);
    if (s < t.length) {
      for (; s > n && !/[\p{P}\s]/u.test(t[s - 1]); ) s--;
      s === n && (s = n + 200);
    }
    const r = t.slice(n, s).join("").trim();
    r && (yield r), n = s;
  }
}
function Bc(e, t) {
  const n = [], s = [];
  return e.replace(/^\uFEFF/, "").replace(/\r\n?/g, `
`).split(`
`).forEach((l, a) => {
    const i = l.trim();
    if (!i) return;
    const o = s.length + 1, u = a + 1;
    s.push({ lineNo: u, ordinal: o, text: i });
    let d = 0;
    for (const f of GC(i)) {
      const p = df.encode(f);
      n.push({
        lineNo: u,
        ordinal: o,
        chunkIndex: d++,
        text: f,
        lineText: i,
        hash: ff(p),
        byteLength: p.length
      });
    }
  }), {
    source: t.source,
    path: t.path,
    pathSource: t.pathSource,
    sha256: t.sha256 || pa(e),
    entries: n,
    logicalLines: s
  };
}
function sl(e, t) {
  return e.trim().replace(/\/+$/, "").replace(/(?:\/(?:embeddings|rerank))+$/i, "").replace(/(?:\/v1)+$/i, "") + (t === "embedding" ? "/v1/embeddings" : "/v1/rerank");
}
function io(e) {
  return pa(JSON.stringify([
    sl(e.endpoint, "embedding"),
    e.model.trim(),
    e.dimensions ?? "auto"
  ])).slice(0, 16);
}
function YC(e, t, n) {
  const s = e?.data;
  if (!Array.isArray(s) || s.length !== t) throw new Ne("invalid-embedding-count");
  const r = [];
  for (const l of s) {
    const a = l?.index;
    if (!Number.isInteger(a) || a < 0 || a >= t || r[a])
      throw new Ne("invalid-embedding-index");
    const i = l.embedding;
    if (!Array.isArray(i) || !i.length) throw new Ne("invalid-embedding");
    if (n ??= i.length, i.length !== n) throw new Ne("dimension-mismatch-rebuild");
    let o = 0;
    for (const d of i) {
      if (!Number.isFinite(d)) throw new Ne("invalid-embedding");
      o = Math.max(o, Math.abs(d));
    }
    if (!o) throw new Ne("zero-embedding");
    const u = Math.sqrt(i.reduce((d, f) => d + (f / o) ** 2, 0));
    r[a] = Float32Array.from(i, (d) => d / o / u);
  }
  return r;
}
function Hc(e) {
  const t = e;
  return t?.status === 429 || t?.statusCode === 429 || t?.code === "429" || e instanceof Error && /\b429\b|rate.limit/i.test(e.message);
}
async function XC(e, t, n) {
  const s = {
    endpoint: sl(t.endpoint, "embedding"),
    useProxy: t.useProxy,
    body: { model: t.model.trim(), input: e, ...t.dimensions === null ? {} : { dimensions: t.dimensions } },
    ...n.ephemeralApiKey ? { ephemeralApiKey: n.ephemeralApiKey } : {}
  };
  for (let r = 0; ; r++)
    try {
      const l = await Gn(n, (a) => n.requestModel("embedding", s, a));
      if (Hc(l)) throw l;
      return YC(l, e.length, t.dimensions);
    } catch (l) {
      if (!Hc(l)) throw l;
      const a = 100 * 2 ** r;
      if (r >= 2 || performance.now() + a >= n.deadline) throw new Ne("embedding-rate-limit");
      await Gn(n, (i) => new Promise((o) => {
        const u = setTimeout(o, a);
        i.addEventListener("abort", () => clearTimeout(u), { once: !0 });
      }));
    }
}
async function oo(e, t, n) {
  const s = Math.max(1, Math.trunc(t.batchSize || 10)), r = [];
  let l = t.dimensions;
  return await Gn(n, (a) => uf(Math.ceil(e.length / s), 2, async (i) => {
    Qt({ ...n, signal: a });
    const o = i * s, u = await XC(e.slice(o, o + s), t, { ...n, signal: a });
    if (l ??= u[0].length, u[0].length !== l) throw new Ne("dimension-mismatch-rebuild");
    u.forEach((d, f) => {
      r[o + f] = d;
    });
  })), r;
}
function _s(e) {
  return typeof e != "string" || !/^persist[\\/]/.test(e.trim()) || e.includes(":") || e.split(/[\\/]/).some((t) => /^\.{1,2}$/.test(t.trim())) ? null : Vt(e);
}
function QC(e, t) {
  if (!e || e.stateMismatch) return null;
  const n = /* @__PURE__ */ new Set();
  for (const o of e.files) {
    if (o.deletedInTarget || o.source === "manual") continue;
    const u = _s(o.path);
    u && n.add(u);
  }
  if (t.explicitFilePath != null) {
    const o = _s(t.explicitFilePath);
    return t.allowCustomFilePath && o && n.has(o) ? { path: o, pathSource: "tool-arg" } : null;
  }
  if (t.mode === "manual") {
    const o = _s(t.manualPath ?? "");
    return o && n.has(o) ? { path: o, pathSource: "manual" } : null;
  }
  const s = "persist/memory/summaries.md", r = "persist/summaries.md";
  if (n.has(s)) return { path: s, pathSource: "auto-memory" };
  if (n.has(r)) return { path: r, pathSource: "auto-root" };
  const l = _s(t.preferredPath ?? ""), a = [...n].filter((o) => o.endsWith("/summaries.md")), i = l && a.includes(l) ? l : a.sort((o, u) => o.split("/").length - u.split("/").length || (o < u ? -1 : 1))[0];
  return i ? { path: i, pathSource: "auto-manifest" } : null;
}
function ha(e) {
  return e.replace(/\{{2,}/g, (t) => "｛".repeat(t.length)).replace(/\}{2,}/g, (t) => "｝".repeat(t.length));
}
function JC(e, t = []) {
  const [n, s] = t.length ? t : [e.defaultFrom, e.defaultTo];
  function r(p) {
    return typeof p == "number" ? p : typeof p == "string" && /^\d+$/.test(p.trim()) ? Number(p) : 0;
  }
  const l = r(n), a = r(s), i = (p) => ({ text: "", range: void 0, reason: p });
  if (!e.windowEnabled) return i("window-disabled");
  if (t.length && t.length !== 2 || !Number.isInteger(l) || !Number.isInteger(a) || l < 1 || a < l || a > 500) return i("invalid-range");
  const o = e.tailLines, u = Math.max(0, o.length - a), d = Math.max(0, o.length - l + 1), f = o.slice(u, d);
  return {
    text: ha(f.join(`
`)),
    range: { from: l, to: a, returnedLines: f.length },
    reason: void 0
  };
}
const ZC = /* @__PURE__ */ new Set(["的", "了", "着", "啊", "吗", "呢"]);
let zc;
function Kc(e) {
  const t = e.normalize("NFKC").toLowerCase(), n = [], s = (r) => {
    !ZC.has(r) && /[\p{L}\p{N}]/u.test(r) && n.push("w:" + r);
  };
  if (typeof Intl.Segmenter == "function") {
    zc ??= new Intl.Segmenter("zh-CN", { granularity: "word" });
    for (const r of zc.segment(t))
      r.isWordLike && s(r.segment);
  } else
    for (const [r] of t.matchAll(/\p{Script=Han}|[\p{L}\p{N}]+?(?=\p{Script=Han}|[^\p{L}\p{N}]|$)/gu)) s(r);
  for (const [r] of t.matchAll(/\p{Script=Han}{2,}/gu)) {
    const l = Array.from(r);
    for (let a = 1; a < l.length; a++) n.push("g:" + l[a - 1] + l[a]);
  }
  return n;
}
function eE(e) {
  const t = /* @__PURE__ */ new Map();
  let n = 0;
  const s = e.map((l) => {
    const a = Kc(l.text), i = /* @__PURE__ */ new Map();
    for (const o of a) i.set(o, (i.get(o) ?? 0) + 1);
    for (const o of i.keys()) t.set(o, (t.get(o) ?? 0) + 1);
    return n += a.length, { entry: l, counts: i, length: a.length };
  }), r = n / s.length || 1;
  return (l, { k1: a = 1.2, b: i = 0.75 } = {}) => {
    const o = /* @__PURE__ */ new Map();
    for (const d of new Set(Kc(l))) {
      const f = t.get(d);
      if (!f) continue;
      const p = Math.log1p((s.length - f + 0.5) / (f + 0.5));
      o.set(d, p * (d.startsWith("g:") ? 0.5 : 1));
    }
    const u = [];
    for (const d of s) {
      let f = 0;
      const p = a * (1 - i + i * d.length / r);
      for (const [x, b] of o) {
        const g = d.counts.get(x);
        g && (f += b * g * (a + 1) / (g + p));
      }
      f > 0 && u.push({ entry: d.entry, score: f });
    }
    return u.sort((d, f) => f.score - d.score);
  };
}
function Vc(e, t, n = 0) {
  const s = /* @__PURE__ */ new Map();
  function r(l, a) {
    l.slice(0, 40).forEach(({ entry: i, score: o }, u) => {
      const d = i.ordinal + ":" + i.chunkIndex, f = s.get(d) ?? { entry: i, score: { queryIndex: n, rrf: 0, finalRank: 0 } }, p = u + 1;
      a === "vector" ? (f.score.cosine = o, f.score.vectorRank = p) : (f.score.bm25 = o, f.score.bm25Rank = p), f.score.rrf += 1 / (60 + p), s.set(d, f);
    });
  }
  return r(e, "vector"), r(t, "bm25"), [...s.values()].sort((l, a) => a.score.rrf - l.score.rrf).slice(0, 16);
}
function tE(e, t, n, s = null) {
  const r = t.length - n.excludeRecentLines, l = /* @__PURE__ */ new Map(), a = e.map((d, f) => {
    const p = d.filter(({ entry: b, score: g }) => b.ordinal <= r && (s === null || g.rerank === void 0 || g.rerank >= s));
    p.sort((b, g) => (g.score.rerank ?? -1 / 0) - (b.score.rerank ?? -1 / 0) || g.score.rrf - b.score.rrf);
    const x = /* @__PURE__ */ new Set();
    for (const { entry: b, score: g } of p) {
      const { lineNo: E, ordinal: _, lineText: k } = b;
      if (x.has(_)) continue;
      x.add(_);
      const m = l.get(_) ?? {
        lineNo: E,
        ordinal: _,
        text: k,
        matchedQueries: [],
        scores: [],
        contextBefore: [],
        contextAfter: []
      };
      m.matchedQueries.push(f), m.scores.push({ ...g, queryIndex: f, finalRank: x.size }), l.set(_, m);
    }
    return [...x];
  }), i = /* @__PURE__ */ new Set(), o = [];
  let u = n.maxTotalChars;
  for (let d = 0; d < n.topK; d++)
    for (const f of a) {
      if (o.length >= n.maxTotalHits || u <= (o.length ? 1 : 0)) break;
      for (; f.length && i.has(f[0]); ) f.shift();
      const p = f.shift();
      if (p === void 0) continue;
      const x = l.get(p);
      o.length && u--;
      const b = Array.from(x.text).slice(0, u);
      x.text = b.join(""), u -= b.length, o.push(x), i.add(p);
    }
  for (let d = 1; d <= n.contextLines && u > 1; d++)
    for (const f of o)
      for (const p of [f.ordinal - d, f.ordinal + d]) {
        if (p < 1 || p > r || i.has(p) || u <= 1) continue;
        const x = Array.from(t[p - 1].text), b = p < f.ordinal, g = b ? x.slice(1 - u) : x.slice(0, u - 1);
        b ? f.contextBefore.unshift(g.join("")) : f.contextAfter.push(g.join("")), u -= g.length + 1, i.add(p);
      }
  return o;
}
const Fs = "recall-index-v1", Ol = /^recall-v1-([a-f0-9]{12})-([a-z0-9]{16})$/;
function bi(e) {
  return "recall-v1-" + pa(e).slice(0, 12) + "-";
}
function El(e, t) {
  const n = bi(e) + t;
  if (!Ol.test(n)) throw new Ne("invalid-vector-table");
  return n;
}
function Al() {
  let e = Promise.resolve();
  return function(n) {
    const s = e.then(n);
    return e = s.then(() => {
    }, () => {
    }), s;
  };
}
function nE(e) {
  const t = /* @__PURE__ */ new Map(), n = Al(), s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  async function l(g, E) {
    const _ = await e.tryGetJson({ table: g, key: E });
    return _.found ? _.value : void 0;
  }
  async function a() {
    return await l(Fs, "epoch") ?? 0;
  }
  async function i() {
    return await l(Fs, "catalog") ?? {};
  }
  async function o(g, E) {
    if (g !== await a()) throw new Ne("cache-cleared");
    Qt(E);
  }
  async function u(g, E) {
    const _ = E?.shards ?? [], k = s.get(g), m = k && k.shards.every((T, S) => _[S] === T);
    if (m && k.shards.length === _.length) return k.vectors;
    const w = new Map(m ? k.vectors : void 0);
    for (const T of _.slice(m ? k.shards.length : 0)) {
      if (!/^[a-z0-9-]+$/.test(T)) throw new Ne("invalid-shard");
      const S = "shard-" + T, [M, I] = await Promise.all([
        l(g, S + ".json"),
        e.getBlob({ table: g, key: S + ".bin" })
      ]);
      if (!M || !I || M.dimensions !== E?.actualDimensions || I.size !== M.hashes.length * M.dimensions * 4) throw new Ne("invalid-shard");
      const D = new Float32Array(await I.arrayBuffer());
      M.hashes.forEach((G, z) => {
        w.set(G, D.subarray(z * M.dimensions, (z + 1) * M.dimensions));
      });
    }
    if (w.size !== (E?.count ?? 0)) throw new Ne("invalid-manifest");
    return s.set(g, { shards: _, vectors: w }), w;
  }
  async function d(g, E) {
    const _ = El(g, E), k = await l(_, "manifest"), m = await u(_, k);
    return { actualDimensions: k?.actualDimensions ?? null, vectors: new Map(m) };
  }
  function f(g, E, _, k, m) {
    const w = El(g, E), T = t.get(w) ?? Al();
    return t.set(w, T), T(async () => {
      await o(_, m);
      const S = await l(w, "manifest"), M = await u(w, S), I = [...k].filter(([K]) => !M.has(K));
      if (!I.length) return 0;
      const D = S?.actualDimensions ?? I[0][1].length;
      if (!D || I.some(([, K]) => K.length !== D))
        throw new Ne("dimension-mismatch-rebuild");
      const G = I.map(([K]) => K), z = (S?.shards.length ?? 0) + "-" + pa(G.join(":")).slice(0, 16), oe = "shard-" + z, le = new Float32Array(D * I.length);
      I.forEach(([, K], be) => le.set(K, be * D));
      const he = {
        count: M.size + I.length,
        actualDimensions: D,
        estimatedBytes: (S?.estimatedBytes ?? 0) + le.byteLength
      }, se = [...S?.shards ?? [], z];
      return await o(_, m), await e.setBlob({ table: w, key: oe + ".bin", data: new Uint8Array(le.buffer, le.byteOffset, le.byteLength) }), await e.setJson({ table: w, key: oe + ".json", value: { hashes: G, dimensions: D } }), await n(async () => {
        const K = await i();
        await o(_, m), await e.setJson({ table: w, key: "manifest", value: { ...he, shards: se } });
        for (const [be, J] of I) M.set(be, J);
        s.set(w, { shards: se, vectors: M }), await e.setJson({ table: Fs, key: "catalog", value: { ...K, [w]: he } });
      }), I.length;
    });
  }
  async function p(g, E) {
    const _ = El(g, E), k = bi(g), m = await n(async () => {
      const [M, I] = await Promise.all([i(), e.listTables()]), D = { ...M };
      let G = !1;
      for (const z of /* @__PURE__ */ new Set([_, ...I, ...Object.keys(M)])) {
        if (!z.startsWith(k) || !Ol.test(z)) continue;
        const oe = await l(z, "manifest");
        if (!oe) {
          D[z] && (delete D[z], G = !0);
          continue;
        }
        const { count: le, actualDimensions: he, estimatedBytes: se } = oe, K = M[z];
        (K?.count !== le || K.actualDimensions !== he || K.estimatedBytes !== se) && (D[z] = { count: le, actualDimensions: he, estimatedBytes: se }, G = !0);
      }
      return G && await e.setJson({ table: Fs, key: "catalog", value: D }), D;
    });
    let w = 0, T = 0, S = 0;
    for (const [M, I] of Object.entries(m))
      !Ol.test(M) || !M.startsWith(k) || (S += I.estimatedBytes, M !== _ && (w++, T += I.count));
    return { oldModelBuckets: w, oldModelEntries: T, estimatedBytes: S };
  }
  const x = Al();
  function b(g, E, _) {
    return x(async () => {
      if (g !== "all" && !E) throw new Ne("missing-chat");
      if (g === "old-models" && !_) throw new Ne("missing-model");
      await n(async () => {
        await e.setJson({ table: Fs, key: "epoch", value: await a() + 1 });
      });
      const k = /* @__PURE__ */ new Set([...await e.listTables(), ...t.keys(), ...Object.keys(await i())]);
      for (const m of k) {
        if (!Ol.test(m) || g !== "all" && !m.startsWith(bi(E)) || g === "old-models" && m === El(E, _)) continue;
        const w = t.get(m) ?? Al();
        t.set(m, w), await w(async () => {
          await e.deleteTable({ table: m }), s.delete(m), await n(async () => {
            const T = { ...await i() };
            delete T[m], await e.setJson({ table: Fs, key: "catalog", value: T });
          });
        });
      }
    });
  }
  return { epoch: a, read: d, commit: f, stats: p, clearCache: b, flights: r };
}
const Wc = /* @__PURE__ */ new WeakMap();
function pf(e) {
  const t = Wc.get(e) ?? nE(e);
  return Wc.set(e, t), t;
}
let sE = 0;
function hf(e, t) {
  const n = Date.now();
  return {
    id: n.toString(36) + "-" + (++sE).toString(36),
    at: n,
    kind: e,
    stableChatId: t,
    status: "empty",
    queries: [],
    hits: [],
    reasons: [],
    cacheHits: 0,
    embeddedCount: 0,
    timings: { readMs: 0, embeddingMs: 0, bm25Ms: 0, rerankMs: 0, totalMs: 0 }
  };
}
function Ot(e) {
  return typeof e != "string" ? "" : e.replace(/authorization\s*[:=][^\r\n]*/gi, "[redacted]").replace(/(?:bearer\s+|(?:api[_-]?key|secret|token)["']?\s*[:=]\s*["']?)[^\s,;"']+/gi, "[redacted]").replace(/\bsk-[\w-]+/gi, "[redacted]");
}
function rE(e) {
  const { queryIndex: t, cosine: n, vectorRank: s, bm25: r, bm25Rank: l, rrf: a, rerank: i, rerankFallback: o, finalRank: u } = e;
  return { queryIndex: t, cosine: n, vectorRank: s, bm25: r, bm25Rank: l, rrf: a, rerank: i, rerankFallback: o, finalRank: u };
}
function lE(e) {
  return {
    lineNo: e.lineNo,
    ordinal: e.ordinal,
    text: Ot(e.text),
    matchedQueries: e.matchedQueries.filter(Number.isInteger),
    scores: e.scores.map(rE),
    contextBefore: e.contextBefore.map(Ot),
    contextAfter: e.contextAfter.map(Ot)
  };
}
function yi(e) {
  const { readMs: t, embeddingMs: n, bm25Ms: s, rerankMs: r, totalMs: l } = e.timings, a = e.windowRange;
  return {
    id: Ot(e.id),
    at: e.at,
    kind: e.kind,
    status: e.status,
    stableChatId: Ot(e.stableChatId),
    generationId: e.generationId && Ot(e.generationId),
    generationType: e.generationType,
    runId: e.runId && Ot(e.runId),
    sourceRunId: e.sourceRunId && Ot(e.sourceRunId),
    stateId: e.stateId && Ot(e.stateId),
    messageIndex: e.messageIndex,
    filePath: e.filePath && Ot(e.filePath),
    macroExpanded: e.macroExpanded,
    windowRange: a && { from: a.from, to: a.to, totalLines: a.totalLines, returnedLines: a.returnedLines },
    timings: { readMs: t, embeddingMs: n, bm25Ms: s, rerankMs: r, totalMs: l },
    cacheHits: e.cacheHits,
    embeddedCount: e.embeddedCount,
    hits: e.hits.map(lE),
    queries: e.queries.map(Ot),
    renderedPreview: e.renderedPreview && Ot(e.renderedPreview).slice(0, 500),
    reasons: e.reasons.filter((i) => typeof i == "string" && /^[a-z0-9-]{1,80}$/.test(i)).map(Ot)
  };
}
function aE() {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  function s() {
    for (const u of n)
      try {
        u();
      } catch {
      }
  }
  function r(u) {
    const d = t.get(u.stableChatId) ?? { entries: [], next: 0 };
    d.entries[d.next] = yi(u), d.next = (d.next + 1) % 100, t.set(u.stableChatId, d), s();
  }
  function l(u) {
    const d = [];
    for (const [f, { entries: p, next: x }] of t)
      if (!(u !== void 0 && f !== u))
        for (let b = 1; b <= p.length; b++)
          d.push(yi(p[(x - b + 100) % 100]));
    return u === void 0 ? d.sort((f, p) => p.at - f.at) : d;
  }
  function a(u) {
    return n.add(u), () => {
      n.delete(u);
    };
  }
  function i(u) {
    u === void 0 ? t.clear() : t.delete(u), s();
  }
  function o() {
    n.clear(), t.clear();
  }
  return { record: r, getTraces: l, subscribeTraces: a, clearTraces: i, dispose: o };
}
function co(e) {
  return new Map(e.map((t) => [t.hash, t]));
}
async function qc(e, t, n, s) {
  const r = t?.stableChatId ?? "", l = io(s), a = co(n?.entries ?? []), [i, o] = e && r ? await Promise.all([
    e.read(r, l),
    e.stats(r, l)
  ]) : [null, { oldModelBuckets: 0, oldModelEntries: 0, estimatedBytes: 0 }];
  let u = 0;
  for (const d of a.keys()) i?.vectors.has(d) && u++;
  return {
    stableChatId: r,
    modelFingerprint: l,
    actualDimensions: i?.actualDimensions ?? null,
    resolvedPath: n?.path ?? null,
    pathSource: n?.pathSource ?? null,
    baseMessageIndex: t?.messageIndex ?? null,
    baseStateId: t?.stateId ?? null,
    totalLogicalLines: n?.logicalLines.length ?? 0,
    uniqueEntries: a.size,
    indexedUnique: u,
    pendingUnique: a.size - u,
    otherBranchEntries: (i?.vectors.size ?? 0) - u,
    ...o
  };
}
async function mf(e, t, n, s) {
  const r = io(s), l = await e?.read(n, r);
  return {
    store: e,
    epoch: t,
    chatId: n,
    fingerprint: r,
    vectors: l?.vectors ?? /* @__PURE__ */ new Map(),
    dimensions: l?.actualDimensions ?? s.dimensions
  };
}
async function iE(e, t, n, s) {
  const { store: r, epoch: l, chatId: a, fingerprint: i } = e, o = r?.flights ?? /* @__PURE__ */ new Map(), u = [], d = /* @__PURE__ */ new Map(), f = (p) => [l, i, p].join(":");
  for (const p of t) {
    const x = o.get(f(p.hash));
    x ? d.set(p.hash, x) : u.push(p);
  }
  if (u.length) {
    const p = oo(u.map((x) => x.text), n, s);
    u.forEach(({ hash: x }, b) => {
      const g = p.then((E) => E[b]);
      o.set(f(x), g), d.set(x, g);
    });
  }
  try {
    const p = await Gn(s, () => Promise.all(d.values()));
    if (e.dimensions ??= p[0].length, p.some((b) => b.length !== e.dimensions)) throw new Ne("dimension-mismatch-rebuild");
    const x = new Map([...d.keys()].map((b, g) => [b, p[g]]));
    r && await r.commit(a, i, l, x, s);
    for (const [b, g] of x) e.vectors.set(b, g);
    return u.length;
  } finally {
    for (const { hash: p } of u) o.delete(f(p));
  }
}
async function gf(e, t, n, s, r = 1 / 0, l) {
  const a = co(t), i = [...a.values()].filter((p) => !e.vectors.has(p.hash)), o = a.size - i.length, u = Math.min(r, Math.ceil(i.length / n.batchSize));
  let d = 0, f = o;
  for (let p = 0; p < u; p++) {
    Qt(s);
    const x = p * n.batchSize, b = i.slice(x, x + n.batchSize), g = { totalUnique: a.size, cachedUnique: o, currentBatch: p + 1, totalBatches: u };
    l?.({ ...g, phase: "embedding", completedUnique: f, newlyEmbedded: d }), d += await iE(e, b, n, s), f += b.length, l?.({ ...g, phase: "saving", completedUnique: f, newlyEmbedded: d });
  }
  return d;
}
async function vf(e, t, n, s) {
  if (!t.length) return [];
  const r = await Gn(s, (i) => s.requestModel("rerank", {
    endpoint: sl(n.endpoint, "rerank"),
    useProxy: n.useProxy,
    body: { model: n.model.trim(), query: e, documents: t, top_n: t.length, return_documents: !1 },
    ...s.ephemeralApiKey ? { ephemeralApiKey: s.ephemeralApiKey } : {}
  }, i)), l = r?.results ?? r?.data;
  if (!Array.isArray(l) || l.length !== t.length) throw new Ne("invalid-rerank-count");
  const a = [];
  for (const i of l) {
    const o = i?.index, u = i?.relevance_score ?? i?.score;
    if (!Number.isInteger(o) || o < 0 || o >= t.length || a[o] !== void 0 || !Number.isFinite(u)) throw new Ne("invalid-rerank-result");
    a[o] = u;
  }
  return a;
}
async function jc(e) {
  try {
    const t = e.getStore(), n = t ? pf(t) : null;
    return { store: n, epoch: await n?.epoch() ?? 0 };
  } catch {
    return null;
  }
}
function oE(e, t, n) {
  const s = [];
  for (const r of t) {
    const l = n.vectors.get(r.hash);
    if (!l) continue;
    let a = 0;
    for (let i = 0; i < e.length; i++) a += e[i] * l[i];
    s.push({ entry: r, score: Math.max(-1, Math.min(1, a)) });
  }
  return s.sort((r, l) => l.score - r.score);
}
function cE(e) {
  function t() {
    const s = e.getStore();
    return s ? pf(s) : null;
  }
  async function n(s, r, l, a) {
    const i = a?.started ?? performance.now(), o = s.mode === "push", u = Math.max(0, r.deadline - i), d = o ? Math.min(r.deadline, i + l.push.timeoutMs) : Math.min(r.deadline - Math.min(100, u / 10), i + 41900), { source: f } = r, p = hf(s.mode, f.stableChatId);
    p.runId = f.runId, f.kind === "committed" && (p.stateId = f.stateId, p.messageIndex = f.messageIndex), a && (p.generationId = a.frame.id, p.generationType = a.frame.type);
    const x = s.queries.map((G) => G.trim()).filter(Boolean);
    p.queries = x;
    const b = /* @__PURE__ */ new Set();
    let g = a?.document ?? null, E = [];
    const _ = s.mode === "sandbox" ? s.rerankOverride : void 0, k = { ...l.rerank };
    _?.enabled !== void 0 && (k.enabled = _.enabled), _?.threshold !== void 0 && (k.threshold = _.threshold);
    let m;
    const w = s.mode === "sandbox" || l.enabled && (o ? l.push.enabled : l.pull.enabled), T = s.filePath === void 0 ? void 0 : _s(s.filePath), S = s.filePath !== void 0 && (!T || s.mode !== "sandbox" && !l.pull.allowCustomFilePath);
    async function M(G) {
      const z = { ...r, signal: G, deadline: d }, oe = a?.snapshot ?? jc(e);
      if (g ??= await e.loadDocument(z, T ?? void 0), Qt(z), p.timings.readMs = performance.now() - i, !g) {
        b.add("no-document");
        return;
      }
      p.filePath = g.path;
      const le = g.logicalLines.length - s.excludeRecentLines, he = g.entries.filter((Ae) => Ae.ordinal <= le);
      if (!he.length) return;
      const se = performance.now(), K = eE(he), be = x.map((Ae) => K(Ae));
      E = be.map((Ae, $e) => Vc([], Ae, $e)), p.timings.bm25Ms = performance.now() - se, Qt(z);
      const J = performance.now(), me = { requestModel: e.requestModel, signal: G, deadline: d };
      try {
        const Ae = await oe;
        if (Qt(z), !Ae) b.add("store-unavailable");
        else if (await e.hasCredential("embedding")) {
          const $e = await mf(Ae.store, Ae.epoch, f.stableChatId, l.embedding);
          for (const ze of co(he).keys()) $e.vectors.has(ze) && p.cacheHits++;
          const Ye = await oo(x, l.embedding, me);
          if ($e.dimensions ??= Ye[0].length, Ye[0].length !== $e.dimensions) throw new Ne("dimension-mismatch-rebuild");
          try {
            const ze = Math.min(75, (d - performance.now()) / 5);
            await Gn({ signal: G, deadline: d - ze }, (Xe) => gf(
              $e,
              he,
              l.embedding,
              { ...me, signal: Xe, deadline: d - ze },
              o ? 1 : 1 / 0,
              (rt) => {
                p.embeddedCount = rt.newlyEmbedded;
              }
            ));
          } catch (ze) {
            b.add(Vs(ze, "index-incomplete"));
          }
          Qt(z), E = be.map((ze, Xe) => Vc(oE(Ye[Xe], he, $e), ze, Xe));
        } else b.add("embedding-unconfigured");
      } catch (Ae) {
        b.add(Vs(Ae, "embedding-failed"));
      }
      if (p.timings.embeddingMs = performance.now() - J, Qt(z), !k.enabled || !E.some((Ae) => Ae.length)) return;
      const _e = performance.now(), ft = await e.hasCredential("rerank").catch(() => !1);
      await uf(x.length, k.concurrency, async (Ae) => {
        const $e = E[Ae];
        if ($e.length)
          try {
            if (!ft) throw new Ne("rerank-unconfigured");
            const Ye = await vf(x[Ae], $e.map((ze) => ze.entry.text), k, me);
            $e.forEach((ze, Xe) => {
              ze.score.rerank = Ye[Xe];
            });
          } catch (Ye) {
            b.add(Vs(Ye, "rerank-failed"));
            for (const ze of $e) ze.score.rerankFallback = !0;
          }
      }), p.timings.rerankMs = performance.now() - _e;
    }
    if (!w || !x.length || S)
      m = "skipped", b.add(w ? S ? "invalid-file-path" : "empty-query" : "disabled");
    else
      try {
        await Gn({ signal: r.signal, deadline: d }, M);
      } catch (G) {
        const z = Vs(G, "search-failed");
        z === "timeout" ? m = o ? "timeout" : "partial" : m = z === "cancelled" ? "cancelled" : "error", b.add(z);
      }
    if (g && m !== "cancelled") {
      if (k.enabled)
        for (const G of E)
          for (const z of G) z.score.rerank === void 0 && (z.score.rerankFallback = !0);
      p.hits = tE(E, g.logicalLines, s, k.enabled ? k.threshold : null);
    }
    const I = ha(p.hits.flatMap((G) => [...G.contextBefore, G.text, ...G.contextAfter]).join(`
`));
    p.renderedPreview = I, p.reasons = [...b];
    const D = b.size > 0 && !b.has("no-document") && m !== "skipped";
    return p.status = m ?? (D ? "partial" : p.hits.length ? "ok" : "empty"), p.timings.totalMs = performance.now() - i, { hits: p.hits, partial: D, reasons: p.reasons, traceId: p.id, trace: yi(p), renderedText: I };
  }
  return { getStore: t, search: n, snapshot: () => jc(e) };
}
function uE(e, t, n) {
  const s = [];
  return n.queryMode !== "tail" && s.push(Array.from(e.trim()).slice(0, n.userMaxChars).join("")), n.queryMode !== "user" && n.tailLines > 0 && s.push(...t.slice(-n.tailLines)), s.map((r) => r.trim()).filter(Boolean).join(`
`) || null;
}
function dE(e, t) {
  const n = "host" in e ? e.host : e;
  let s = As("host" in e ? e.initialSettings ?? e.settings : t);
  const r = cE(n), l = aE();
  let a = 0, i = new AbortController(), o = !1, u = 0;
  function d(g) {
    return g ? AbortSignal.any([g, i.signal]) : i.signal;
  }
  function f(g, E, _ = 1 / 0) {
    return { id: "recall-" + ++u, source: g, signal: E, deadline: _, cacheEpoch: 0, configRevision: a };
  }
  async function p(g) {
    const E = s;
    if (!E.enabled || !g.eligible || g.agentResume || g.dryRun || !E.window.enabled && !E.push.enabled) return null;
    const _ = d(g.signal), k = performance.now(), m = k + E.push.timeoutMs, w = await Gn({ signal: _, deadline: m }, async (G) => {
      const z = await n.resolveBase({ ...g, signal: G });
      if (!z || z.stableChatId !== g.stableChatId) return null;
      const oe = f(z, G, m), le = E.push.enabled ? r.snapshot() : void 0;
      Qt(oe);
      const he = await n.loadDocument(oe);
      return he && { document: he, source: z, task: oe, snapshot: le };
    }).catch(() => null);
    if (!w || _.aborted) return null;
    const { document: T, source: S, task: M } = w, I = T.logicalLines.slice(-500).map((G) => G.text), D = {
      schemaVersion: 1,
      generationId: g.id,
      stableChatId: g.stableChatId,
      sourceRunId: S.runId,
      sourceStateId: S.stateId,
      sourcePath: T.path,
      sourceFileSha256: T.sha256,
      tailLines: Object.freeze(I),
      totalLines: T.logicalLines.length,
      defaultFrom: E.window.from,
      defaultTo: E.window.to,
      windowEnabled: E.window.enabled,
      pushEnabled: E.push.enabled,
      pushText: ""
    };
    if (E.push.enabled) {
      const G = E.push, z = uE(g.latestUserMessage, I, G), oe = await r.search({
        mode: "push",
        queries: z ? [z] : [],
        topK: G.topK,
        excludeRecentLines: G.excludeRecentLines,
        contextLines: G.contextLines,
        maxTotalHits: G.topK,
        maxTotalChars: G.maxChars
      }, { ...M, signal: _ }, E, { document: T, frame: g, started: k, snapshot: w.snapshot });
      if (_.aborted) return null;
      D.pushText = oe.renderedText, D.pushTraceId = oe.traceId, l.record(oe.trace);
    }
    return Object.freeze(D);
  }
  return {
    getSettings: () => As(s),
    updateSettings(g) {
      o || (s = As(g), a++, i.abort(), i = new AbortController());
    },
    getConfigRevision: () => a,
    prewarm: p,
    rebuild: async (g, E, _) => {
      const k = s.embedding, m = f(g, d(E));
      let w = {
        phase: "scanning",
        totalUnique: 0,
        completedUnique: 0,
        cachedUnique: 0,
        newlyEmbedded: 0,
        currentBatch: 0,
        totalBatches: 0
      };
      const T = (S) => {
        w = S, _({ ...S });
      };
      T(w);
      try {
        return await Gn(m, async (S) => {
          const M = r.getStore();
          if (!M) throw new Ne("store-unavailable");
          m.cacheEpoch = await M.epoch();
          const I = await n.loadDocument({ ...m, signal: S });
          if (!I) throw new Ne("no-document");
          const D = await mf(M, m.cacheEpoch, g.stableChatId, k);
          if (I.entries.some((z) => !D.vectors.has(z.hash)) && !await n.hasCredential("embedding"))
            throw new Ne("embedding-unconfigured");
          await gf(D, I.entries, k, { ...m, signal: S, requestModel: n.requestModel }, 1 / 0, T);
          const G = await qc(M, g, I, k);
          return Qt({ ...m, signal: S }), T({
            ...w,
            phase: "done",
            totalUnique: G.uniqueEntries,
            completedUnique: G.indexedUnique,
            cachedUnique: G.indexedUnique - w.newlyEmbedded
          }), G;
        });
      } catch (S) {
        const M = Vs(S, "rebuild-failed");
        throw T({ ...w, phase: M === "cancelled" ? "cancelled" : "error", message: M }), new Ne(M);
      }
    },
    testModel: async (g, E = {}, _) => {
      const k = performance.now(), m = cf(s, { [g]: E }), w = sl(m[g].endpoint, g), T = {
        signal: d(_),
        deadline: k + 41900,
        requestModel: n.requestModel,
        ephemeralApiKey: E.ephemeralApiKey
      };
      try {
        const S = g === "embedding" ? { dimensions: (await oo(["连接测试"], m.embedding, T))[0].length } : { sampleScores: await vf("记忆", ["记忆召回", "天气预报"], m.rerank, T) };
        return { ok: !0, service: g, resolvedUrl: w, latencyMs: performance.now() - k, ...S };
      } catch (S) {
        return {
          ok: !1,
          service: g,
          resolvedUrl: w,
          latencyMs: performance.now() - k,
          errorMessage: Vs(S, "model-request-failed")
        };
      }
    },
    async search(g, E) {
      const _ = await r.search(g, { ...E, signal: d(E.signal) }, s);
      return o || l.record(_.trace), _;
    },
    async inspectIndex(g) {
      const E = s.embedding, _ = g ? await n.loadDocument(f(g, i.signal)) : null;
      return qc(r.getStore(), g, _, E);
    },
    async clearCache(g, E) {
      const _ = r.getStore();
      if (!_) throw new Ne("store-unavailable");
      const k = g === "all" ? void 0 : E ?? (await n.resolveCurrentChatBase())?.stableChatId;
      await _.clearCache(g, k, io(s.embedding));
    },
    getTraces: l.getTraces,
    subscribeTraces: l.subscribeTraces,
    clearTraces: l.clearTraces,
    recordWindowExpansion(g, E) {
      if (o) return;
      const _ = hf("window", g.stableChatId);
      _.generationId = g.generationId, _.sourceRunId = g.sourceRunId, _.stateId = g.sourceStateId, _.filePath = g.sourcePath, _.windowRange = { ...E, totalLines: g.totalLines }, _.macroExpanded = !0, _.status = E.returnedLines ? "ok" : "empty", l.record(_);
    },
    dispose() {
      o = !0, i.abort(), l.dispose();
    }
  };
}
function fE(e) {
  if (e?.status === 404) return !0;
  const n = String(e ?? "");
  return /\b404\b|Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(n);
}
const Ja = "tt-persist-reader", Za = "recall-secrets-v1", Gc = ["embedding", "rerank"];
function Us(e) {
  const t = e.trim();
  if (!t) return "";
  if (t.length < 8)
    return "****";
  const n = t.match(/^[A-Za-z]{2,4}-/);
  return n && t.length >= 10 ? `${n[0]}***${t.slice(-4)}` : `***${t.slice(-4)}`;
}
function pE(e) {
  if (!e || typeof e != "object") return null;
  const t = e.apiKey;
  if (typeof t != "string") return null;
  const n = t.trim();
  return n.length > 0 ? n : null;
}
function hE(e, t = "extension-store") {
  let n = t;
  const s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  async function l(_) {
    if (r.has(_))
      return r.get(_) ?? null;
    const k = e();
    if (!k?.tryGetJson)
      return null;
    try {
      const m = await k.tryGetJson({
        namespace: Ja,
        table: Za,
        key: _
      }), w = m?.found ? pE(m.value) : null;
      return r.set(_, w), w;
    } catch {
      return null;
    }
  }
  async function a(_) {
    r.set(_, null);
    const k = e();
    if (k?.deleteJson)
      try {
        await k.deleteJson({
          namespace: Ja,
          table: Za,
          key: _
        });
      } catch (m) {
        fE(m);
      }
  }
  async function i(_, k) {
    const m = e();
    if (!m?.setJson)
      return !1;
    try {
      return await m.setJson({
        namespace: Ja,
        table: Za,
        key: _,
        value: { apiKey: k }
      }), r.set(_, k), !0;
    } catch {
      return !1;
    }
  }
  function o() {
    return n;
  }
  function u(_) {
    n = _;
  }
  async function d(_) {
    if (_ === n) return;
    const k = n;
    if (n = _, k === "extension-store" && _ === "session") {
      for (const m of Gc) {
        const w = await l(m);
        w && !s.has(m) && s.set(m, w), await a(m);
      }
      return;
    }
    if (k === "session" && _ === "extension-store")
      for (const m of Gc) {
        const w = s.get(m);
        w && await i(m, w) && s.delete(m);
      }
  }
  async function f(_) {
    if (n === "session")
      return s.get(_) ?? null;
    const k = await l(_);
    return k || (s.get(_) ?? null);
  }
  async function p(_) {
    return !!await f(_);
  }
  async function x(_) {
    if (n === "session") {
      const w = s.get(_);
      return w ? {
        configured: !0,
        storage: "session",
        maskedPreview: Us(w)
      } : { configured: !1, storage: "none" };
    }
    const k = await l(_);
    if (k)
      return {
        configured: !0,
        storage: "extension-store",
        maskedPreview: Us(k)
      };
    const m = s.get(_);
    return m ? {
      configured: !0,
      storage: "session",
      maskedPreview: Us(m)
    } : { configured: !1, storage: "none" };
  }
  async function b(_, k) {
    const m = typeof k == "string" ? k.trim() : "";
    return m ? n === "session" ? (s.set(_, m), await a(_), {
      configured: !0,
      storage: "session",
      maskedPreview: Us(m)
    }) : await i(_, m) ? (s.delete(_), {
      configured: !0,
      storage: "extension-store",
      maskedPreview: Us(m)
    }) : (s.set(_, m), {
      configured: !0,
      storage: "session",
      maskedPreview: Us(m)
    }) : await g(_);
  }
  async function g(_) {
    return s.delete(_), await a(_), { configured: !1, storage: "none" };
  }
  function E() {
    s.clear(), r.clear();
  }
  return {
    getStorageMode: o,
    initStorageMode: u,
    switchStorageMode: d,
    getApiKey: f,
    has: p,
    save: b,
    clear: g,
    getStatus: x,
    dispose: E
  };
}
function mE() {
  try {
    return typeof window < "u" ? window.SillyTavern?.getContext?.() ?? null : null;
  } catch {
    return null;
  }
}
const Yc = Symbol.for("tt-persist-reader.recall.bridge.v1"), bf = {
  ok: !1,
  filePath: null,
  hits: [],
  partial: !1,
  reasons: ["extension_inactive"],
  renderedText: ""
};
function gE() {
  let e = null;
  return {
    version: 1,
    getFrozenExtra: () => e,
    setFrozenExtra: (t) => {
      e = t ? uo(t) : null;
    },
    recordWindowExpansion: () => {
    },
    onGenerateInterceptor: () => {
    },
    executeSearchTool: async () => ({ ...bf }),
    registeredProviders: /* @__PURE__ */ new WeakSet(),
    registeredNewMacros: /* @__PURE__ */ new WeakSet(),
    registeredLegacyMacros: /* @__PURE__ */ new WeakSet(),
    registeredToolsApis: /* @__PURE__ */ new WeakSet(),
    toolRegisteredState: /* @__PURE__ */ new WeakMap()
  };
}
function sr() {
  const e = globalThis, t = e[Yc];
  if (t && t.version === 1)
    return t;
  const n = gE();
  return e[Yc] = n, n;
}
function vE() {
  const e = sr();
  e.setFrozenExtra(null), e.recordWindowExpansion = () => {
  }, e.onGenerateInterceptor = () => {
  }, e.executeSearchTool = async () => ({ ...bf });
}
function uo(e) {
  const t = {
    schemaVersion: 1,
    generationId: String(e.generationId),
    stableChatId: String(e.stableChatId),
    sourceRunId: String(e.sourceRunId),
    sourceStateId: String(e.sourceStateId),
    sourcePath: String(e.sourcePath),
    sourceFileSha256: String(e.sourceFileSha256),
    tailLines: Array.isArray(e.tailLines) ? e.tailLines.map((n) => String(n)) : [],
    totalLines: Number.isFinite(e.totalLines) ? Number(e.totalLines) : 0,
    defaultFrom: Number.isFinite(e.defaultFrom) ? Number(e.defaultFrom) : 1,
    defaultTo: Number.isFinite(e.defaultTo) ? Number(e.defaultTo) : 1,
    pushText: typeof e.pushText == "string" ? e.pushText : "",
    windowEnabled: !!e.windowEnabled,
    pushEnabled: !!e.pushEnabled
  };
  return typeof e.pushTraceId == "string" && e.pushTraceId && (t.pushTraceId = e.pushTraceId), t;
}
function yf(e) {
  if (!e || typeof e != "object") return null;
  const t = e.extra;
  if (!t || typeof t != "object") return null;
  const n = t.ttPersistReaderRecall;
  if (!n || typeof n != "object") return null;
  const s = n;
  return s.schemaVersion !== 1 ? null : s;
}
function bE(e) {
  if (!e || typeof e != "object") return [];
  const t = e.unnamedArgs ?? e.args ?? e.list;
  if (!Array.isArray(t)) return [];
  const n = t.map(
    (s) => s == null ? "" : String(s).trim()
  );
  for (; n.length > 0 && n[n.length - 1] === ""; )
    n.pop();
  return n;
}
function Xc(e, t) {
  const n = yf(e);
  if (!n || !n.windowEnabled)
    return "";
  try {
    const s = JC(n, t), r = s.range ?? (typeof s.from == "number" && typeof s.to == "number" && typeof s.returnedLines == "number" && !s.reason ? {
      from: s.from,
      to: s.to,
      returnedLines: s.returnedLines
    } : void 0);
    if (r)
      try {
        sr().recordWindowExpansion(n, r);
      } catch {
      }
    return ha(s.text);
  } catch {
    return "";
  }
}
function Qc(e) {
  const t = yf(e);
  if (!t || !t.pushEnabled || !t.pushText)
    return "";
  try {
    return ha(t.pushText);
  } catch {
    return "";
  }
}
function yE(e) {
  if (!e) return "unknown";
  const t = typeof e.macros?.register == "function", n = typeof e.registerMacro == "function", s = e.powerUserSettings?.experimental_macro_engine;
  return s === !0 ? t ? "new" : "unknown" : s === !1 ? n ? "legacy" : t ? "new" : "unknown" : t ? "new" : n ? "legacy" : "unknown";
}
function wE(e) {
  const t = sr();
  t.recordWindowExpansion = e.recordWindowExpansion;
  const n = (e.getContext ?? mE)(), s = yE(n);
  if (!n)
    return { mode: "unknown", registered: !1 };
  const r = n.macros?.envBuilder?.registerProvider;
  if (typeof r == "function" && !t.registeredProviders.has(r))
    try {
      r.call(n.macros.envBuilder, (l) => {
        if (!l || typeof l != "object") return;
        (!l.extra || typeof l.extra != "object") && (l.extra = {});
        const a = t.getFrozenExtra();
        l.extra.ttPersistReaderRecall = a ? uo(a) : null;
      }), t.registeredProviders.add(r);
    } catch (l) {
      console.warn("[Persist Reader] Failed to register macro env provider:", l);
    }
  if (s === "new") {
    const l = n.macros?.register;
    if (typeof l != "function")
      return { mode: "unknown", registered: !1 };
    if (!t.registeredNewMacros.has(l))
      try {
        l.call(n.macros, "persist_summaries", {
          description: "Render a chronological window of recent summary lines from persist/summaries.md.",
          unnamedArgs: [
            { name: "from", type: "string", optional: !0 },
            { name: "to", type: "string", optional: !0 }
          ],
          strictArgs: !1,
          handler: (a) => Xc(a?.env, bE(a))
        }), l.call(n.macros, "persist_recall", {
          description: "Render semantic push-recalled summary lines from persist/summaries.md.",
          unnamedArgs: [],
          strictArgs: !1,
          handler: (a) => Qc(a?.env)
        }), t.registeredNewMacros.add(l);
      } catch (a) {
        return console.warn("[Persist Reader] Failed to register native recall macros:", a), { mode: s, registered: !1 };
      }
    return { mode: "new", registered: !0 };
  }
  if (s === "legacy") {
    const l = n.registerMacro;
    if (typeof l != "function")
      return { mode: "unknown", registered: !1 };
    if (!t.registeredLegacyMacros.has(l))
      try {
        l.call(
          n,
          "persist_summaries",
          (a, i) => Xc(i, []),
          "Render the configured window of recent summary lines from persist/summaries.md."
        ), l.call(
          n,
          "persist_recall",
          (a, i) => Qc(i),
          "Render semantic push-recalled summary lines from persist/summaries.md."
        ), t.registeredLegacyMacros.add(l);
      } catch (a) {
        return console.warn("[Persist Reader] Failed to register legacy recall macros:", a), { mode: s, registered: !1 };
      }
    return { mode: "legacy", registered: !0 };
  }
  return { mode: "unknown", registered: !1 };
}
const Ql = 40, wi = 20, kE = 3, _E = 16;
function xE(e = "Operation aborted") {
  const t = new Error(e);
  return t.name = "AbortError", t;
}
function Mt(e) {
  if (e?.aborted)
    throw xE();
}
function wf(e) {
  if (!e || e.is_user === !0 || e.is_system === !0)
    return null;
  const t = e.extra?.tauritavern?.agent;
  if (!t || typeof t != "object")
    return null;
  const n = typeof t.runId == "string" ? t.runId.trim() : "", s = typeof t.persistStateId == "string" ? t.persistStateId.trim() : "";
  if (!n || !s || typeof t.persistStateStatus == "string" && t.persistStateStatus.length > 0 && t.persistStateStatus !== "committed")
    return null;
  const r = typeof e.swipe_id == "number" && Number.isInteger(e.swipe_id) && e.swipe_id >= 0 ? e.swipe_id : 0;
  return { runId: n, stateId: s, swipeIndex: r };
}
function SE(e, t, n, s) {
  return !e || s || e.type !== "regenerate" && e.type !== "swipe" || e.originalLastIndex === null || e.originalLastRunId === null || e.originalLastStateId === null ? !1 : t === e.originalLastIndex && n.runId === e.originalLastRunId && n.stateId === e.originalLastStateId;
}
async function Jc(e, t, n, s) {
  let r = await e.readHistoryTail(t, Ql), l = !1;
  for (let a = 0; a < wi; a++) {
    if (s?.signal.aborted)
      return null;
    for (let o = r.messages.length - 1; o >= 0; o--) {
      const u = r.startIndex + o, d = wf(r.messages[o]);
      if (d) {
        if (SE(s, u, d, l)) {
          l = !0;
          continue;
        }
        return {
          kind: "committed",
          stableChatId: n,
          runId: d.runId,
          stateId: d.stateId,
          messageIndex: u,
          swipeIndex: d.swipeIndex
        };
      }
    }
    if (!r.hasMoreBefore || a + 1 >= wi)
      break;
    const i = await e.readHistoryBefore(t, r, Ql);
    if (i.startIndex >= r.startIndex)
      break;
    r = i;
  }
  return null;
}
function TE(e) {
  const t = e.lastIndexOf("/");
  return t >= 0 ? e.slice(t + 1) : e;
}
function CE(e, t, n, s) {
  const r = [];
  for (const [a, i] of n.files) {
    const o = s.has(a);
    r.push({
      path: a,
      name: TE(a),
      changeKind: o ? "modified" : "unchanged",
      sha256: i.sha256,
      bytes: i.bytes,
      deletedInTarget: !1,
      source: o ? "events" : "snapshot"
    });
  }
  r.sort((a, i) => a.path.localeCompare(i.path));
  const l = [...new Set(r.map((a) => a.source))];
  return {
    versionId: `running:${e.runId}:${e.invocationId}`,
    runId: e.runId,
    stateId: `running:${e.runId}`,
    baseStateId: t,
    source: "snapshot",
    issues: [],
    stateMismatch: !1,
    files: r,
    byPath: new Map(r.map((a) => [a.path, a])),
    sourcesUsed: l,
    mayBeIncomplete: !1
  };
}
async function EE(e, t, n) {
  const s = [];
  let r = 0;
  for (let l = 0; l < _E; l++) {
    Mt(n);
    const a = await e.readRunEvents({ runId: t, afterSeq: r, limit: 500 });
    Mt(n);
    const i = a.events.filter((o) => o.seq > r);
    if (i.length === 0 || a.maxSeq === null || a.maxSeq <= r || (s.push(...i), a.events.length < 500))
      break;
    r = a.maxSeq;
  }
  return s.sort((l, a) => l.seq - a.seq), s;
}
function Zc(e, t, n, s) {
  if (e.stateMismatch)
    return null;
  if (s) {
    if (!n)
      return null;
    const a = _s(s);
    if (!a)
      return null;
    const i = e.byPath.get(a);
    return !i || i.source === "manual" || i.deletedInTarget ? null : { path: a, pathSource: "tool-arg" };
  }
  const r = QC(e, {
    mode: t.pathMode,
    manualPath: t.manualPath
  });
  if (!r)
    return null;
  const l = e.byPath.get(r.path);
  return !l || l.source === "manual" || l.deletedInTarget ? null : r;
}
function AE(e) {
  const { host: t, getSettings: n } = e;
  async function s(o) {
    if (o.signal.aborted || typeof t.getCurrentChatKey != "function") return null;
    const { stableChatId: u, handle: d } = await t.getCurrentChatKey();
    return o.signal.aborted || !d || !u || o.stableChatId && u !== o.stableChatId ? null : await Jc(t, d, u, o);
  }
  async function r() {
    if (typeof t.getCurrentChatKey != "function") return null;
    const { stableChatId: o, handle: u } = await t.getCurrentChatKey();
    return !u || !o ? null : await Jc(t, u, o, null);
  }
  async function l(o, u, d) {
    if (Mt(u.signal), typeof t.getCurrentChatKey != "function") return null;
    const { stableChatId: f, handle: p } = await t.getCurrentChatKey();
    if (Mt(u.signal), !p || !f || f !== o.stableChatId)
      return null;
    let x = await t.readHistoryTail(p, Ql);
    Mt(u.signal);
    let b = Fr(x.messages, x.startIndex), g = x.startIndex <= o.messageIndex ? 1 : 0;
    for (let T = 1; T < wi && !(!x.hasMoreBefore || g >= kE); T++) {
      const S = await t.readHistoryBefore(p, x, Ql);
      if (Mt(u.signal), S.startIndex >= x.startIndex) break;
      x = S, b = fi(
        b,
        Fr(x.messages, x.startIndex)
      ), x.startIndex <= o.messageIndex && (g += 1);
    }
    let E = null;
    for (const T of b) {
      if (T.messageIndex !== o.messageIndex) continue;
      const S = T.swipes.find(
        (M) => M.swipeIndex === o.swipeIndex && M.runId === o.runId && M.stateId === o.stateId
      );
      if (S) {
        E = S;
        break;
      }
    }
    E || (E = {
      id: Rd(o.messageIndex, o.swipeIndex, o.runId, o.stateId),
      messageIndex: o.messageIndex,
      swipeIndex: o.swipeIndex,
      isActiveSwipe: !0,
      runId: o.runId,
      stateId: o.stateId,
      baseStateId: null,
      changeCount: 0,
      status: "committed",
      characterName: "Assistant",
      previewSnippet: ""
    }), Mt(u.signal);
    const _ = await Wd(
      E,
      b,
      {
        readRunEvents: (T) => t.readRunEvents(T),
        readWorkspaceFile: (T, S) => t.readWorkspaceFile(T, S)
      },
      []
    );
    Mt(u.signal);
    const k = n(), m = Zc(_, k, !0, d);
    if (!m)
      return null;
    Mt(u.signal);
    const w = await t.readWorkspaceFile(o.runId, m.path);
    return Mt(u.signal), w ? Bc(w.text, {
      source: o,
      path: m.path,
      pathSource: m.pathSource,
      sha256: w.sha256
    }) : null;
  }
  async function a(o, u, d) {
    Mt(u.signal);
    const f = await t.readWorkspaceFile(o.runId, "input/persist_snapshot.json");
    Mt(u.signal);
    let p = null, x = { files: /* @__PURE__ */ new Map(), directories: /* @__PURE__ */ new Set() };
    if (f) {
      const S = to(f.text);
      S.ok && (p = S.snapshot.baseStateId, x = {
        files: new Map(
          S.snapshot.files.map((M) => [
            M.path,
            { sha256: M.sha256, bytes: M.bytes }
          ])
        ),
        directories: new Set(S.snapshot.directories)
      });
    }
    let b = [];
    try {
      b = await EE(t, o.runId, u.signal);
    } catch (S) {
      if (u.signal.aborted)
        throw S;
      b = [];
    }
    const g = [], E = /* @__PURE__ */ new Set();
    for (const S of b) {
      const M = S.payload;
      if (!(!M || typeof M != "object")) {
        if (S.type === "workspace_file_written" || S.type === "workspace_patch_applied") {
          const I = Vt(String(M.path ?? ""));
          I && (g.push({ kind: "modified", path: I }), E.add(I));
        } else if (S.type === "workspace_file_deleted") {
          const I = Vt(String(M.path ?? ""));
          I && (g.push({ kind: "deleted", path: I }), E.delete(I));
        } else if (S.type === "persistent_changes_committed") {
          const I = no(M.changes);
          if (I)
            for (const D of I)
              g.push(D), D.kind === "deleted" || D.kind === "directory_deleted" ? E.delete(D.path) : (D.kind === "added" || D.kind === "modified") && E.add(D.path);
        }
      }
    }
    const _ = Vd(x, g);
    if (_.files.size === 0)
      return null;
    const k = CE(o, p, _, E), m = n(), w = Zc(
      k,
      m,
      m.pull.allowCustomFilePath,
      d
    );
    if (!w)
      return null;
    Mt(u.signal);
    const T = await t.readWorkspaceFile(o.runId, w.path);
    return Mt(u.signal), T ? Bc(T.text, {
      source: o,
      path: w.path,
      pathSource: w.pathSource,
      sha256: T.sha256
    }) : null;
  }
  async function i(o, u) {
    return o.source.kind === "running" ? await a(o.source, o, u) : await l(o.source, o, u);
  }
  return {
    resolveBase: s,
    resolveCurrentChatBase: r,
    loadDocument: i
  };
}
function RE() {
  try {
    return typeof window < "u" ? window.SillyTavern?.getContext?.() ?? null : null;
  } catch {
    return null;
  }
}
const IE = "ttPersistReaderRecallInterceptor", eu = /* @__PURE__ */ new Set(["normal", "regenerate", "swipe"]), tu = 2e3;
let nu = 0;
function ME() {
  return nu += 1, `gen_${Date.now()}_${nu}`;
}
function $E(e) {
  if (e == null || e === "")
    return "normal";
  if (typeof e != "string")
    return "unknown";
  const t = e.trim().toLowerCase();
  return !t || t === "normal" ? "normal" : t === "regenerate" ? "regenerate" : t === "swipe" ? "swipe" : t === "continue" ? "continue" : t === "quiet" ? "quiet" : t === "impersonate" ? "impersonate" : "unknown";
}
function LE(e, t) {
  const n = e.replace(/\r\n?/g, `
`).trim();
  if (!n || t <= 0) return "";
  if (n.length <= t) return n;
  const s = Array.from(n);
  return s.length <= t ? n : s.slice(0, t).join("").trimEnd();
}
function su(e, t) {
  if (!Array.isArray(e) || e.length === 0) return "";
  for (let n = e.length - 1; n >= 0; n--) {
    const s = e[n];
    if (!s || s.is_user !== !0 || s.is_system === !0 || typeof s.mes != "string") continue;
    const r = s.mes.trim();
    if (r)
      return LE(r, t);
  }
  return "";
}
function PE(e) {
  if (!Array.isArray(e) || e.length === 0)
    return {
      originalLastIndex: null,
      originalLastRunId: null,
      originalLastStateId: null
    };
  const t = e.length - 1, n = e[t];
  if (!n || n.is_user === !0 || n.is_system === !0)
    return {
      originalLastIndex: null,
      originalLastRunId: null,
      originalLastStateId: null
    };
  const s = wf(n);
  return {
    originalLastIndex: t,
    originalLastRunId: s?.runId ?? null,
    originalLastStateId: s?.stateId ?? null
  };
}
async function OE(e) {
  const t = e.getExtensionStore?.();
  if (!t?.tryGetJson)
    return !1;
  try {
    const n = await t.tryGetJson({
      namespace: "agent-system",
      key: "settings"
    });
    return !n?.found || !n.value || typeof n.value != "object" ? !1 : n.value.agentModeEnabled === !0;
  } catch {
    return !1;
  }
}
function NE() {
  if (typeof window > "u") return;
  const e = sr();
  window[IE] = (t, n, s, r) => e.onGenerateInterceptor(t, n, s, r);
}
function DE(e) {
  const { host: t, runtime: n, onChatChanged: s, onMessagesMutated: r } = e, l = e.getContext ?? RE, a = sr();
  let i = null, o = !1;
  function u(g) {
    (!g || i === g) && a.setFrozenExtra(null);
  }
  function d() {
    i && (i.controller.abort(), i = null), a.setFrozenExtra(null);
  }
  function f(g, E, _) {
    d();
    const k = l(), m = $E(g), w = !!_ || !!E?.dryRun, T = !!E?.agentResume, S = PE(k?.chat), M = new AbortController(), I = n.getSettings(), D = Math.max(I.push.userMaxChars || 400, tu), G = su(k?.chat, D), z = {
      id: ME(),
      stableChatId: "",
      type: m,
      dryRun: w,
      agentResume: T,
      eligible: !1,
      signal: M.signal,
      startedAt: Date.now(),
      originalLastIndex: S.originalLastIndex,
      originalLastRunId: S.originalLastRunId,
      originalLastStateId: S.originalLastStateId,
      latestUserMessage: G
    }, oe = I.enabled && !w && !T && eu.has(m) && !k?.groupId, le = (async () => {
      if (!oe || o || M.signal.aborted) {
        z.eligible = !1;
        return;
      }
      const [se, K] = await Promise.all([
        OE(t),
        typeof t.getCurrentChatKey == "function" ? t.getCurrentChatKey().catch(() => ({ chatRef: null, stableChatId: null, handle: null })) : Promise.resolve({ chatRef: null, stableChatId: null, handle: null })
      ]);
      if (o || M.signal.aborted) {
        z.eligible = !1;
        return;
      }
      const J = !!l()?.groupId || K.chatRef?.kind === "group", me = K.stableChatId ?? "";
      z.stableChatId = me;
      const _e = n.getSettings();
      z.eligible = !!(_e.enabled && se && !J && me.length > 0 && !z.dryRun && !z.agentResume && eu.has(z.type));
    })().catch(() => {
      z.eligible = !1;
    }), he = {
      frame: z,
      controller: M,
      readyPromise: le,
      prewarmPromise: null
    };
    return i = he, he;
  }
  function p(g) {
    if (g.prewarmPromise)
      return g.prewarmPromise;
    const E = (async () => {
      if (await g.readyPromise, o || g.controller.signal.aborted || i !== g)
        return null;
      if (!g.frame.eligible)
        return u(g), null;
      const _ = await n.prewarm(g.frame);
      return o || g.controller.signal.aborted || i !== g ? null : (a.setFrozenExtra(_ ? uo(_) : null), _);
    })().catch(() => (u(g), null));
    return g.prewarmPromise = E, E;
  }
  a.onGenerateInterceptor = async (g, E, _, k) => {
    if (o) return;
    const m = l(), w = Array.isArray(m?.chat) ? m.chat : Array.isArray(g) ? g : [], T = n.getSettings(), S = Math.max(T.push.userMaxChars || 400, tu), M = su(w, S);
    let I = i;
    if (I || (I = f(k, void 0, !1)), I.frame.latestUserMessage = M, I.frame.dryRun || I.frame.agentResume) {
      u(I);
      return;
    }
    await p(I);
  }, NE();
  const x = t.subscribeRecallEvents?.({
    onGenerationStarted: async (g, E, _) => {
      if (o) return;
      await f(g, E, _).readyPromise;
    },
    onGenerationAfterCommands: () => {
    },
    onGenerateAfterData: async (g, E) => {
      if (o) return;
      const _ = i;
      if (!_) {
        E && a.setFrozenExtra(null);
        return;
      }
      if (_.frame.dryRun) {
        u(_);
        return;
      }
      if (_.prewarmPromise) {
        await _.prewarmPromise;
        return;
      }
      E || await p(_);
    },
    onGenerationEnded: () => {
      o || (i = null, a.setFrozenExtra(null));
    },
    onGenerationStopped: () => {
      o || d();
    },
    onChatChanged: () => {
      o || (d(), s?.());
    },
    onMessageReceived: () => {
      o || r?.();
    },
    onMessageSwiped: () => {
      o || r?.();
    },
    onMessageDeleted: () => {
      o || r?.();
    },
    onMessageUpdated: () => {
      o || r?.();
    }
  }) ?? (() => {
  });
  function b() {
    o || (o = !0, d(), x(), a.onGenerateInterceptor = () => {
    });
  }
  return {
    dispose: b
  };
}
const ru = "tt-persist-reader", lu = "recall-config-v1", au = "settings", FE = 120;
function iu(e) {
  return {
    schemaVersion: 1,
    enabled: e.enabled,
    pathMode: e.pathMode,
    manualPath: e.manualPath,
    credentialStorage: e.credentialStorage,
    window: { ...e.window },
    push: { ...e.push },
    pull: { ...e.pull },
    embedding: { ...e.embedding },
    rerank: { ...e.rerank }
  };
}
function ou(e, t) {
  e.schemaVersion = t.schemaVersion, e.enabled = t.enabled, e.pathMode = t.pathMode, e.manualPath = t.manualPath, e.credentialStorage = t.credentialStorage, Object.assign(e.window, t.window), Object.assign(e.push, t.push), Object.assign(e.pull, t.pull), Object.assign(e.embedding, t.embedding), Object.assign(e.rerank, t.rerank);
}
function UE(e) {
  const t = /* @__PURE__ */ ra(iu(of));
  let n = null, s = 0, r = 0, l = null, a = !1, i = [];
  function o() {
    return As(iu(t));
  }
  function u(k) {
    if (i.length === 0) return;
    const m = [];
    for (const w of i)
      w.targetRev <= k ? w.resolve() : m.push(w);
    i = m;
  }
  function d(k) {
    return r >= k ? Promise.resolve() : new Promise((m) => {
      i.push({ targetRev: k, resolve: m });
    });
  }
  async function f(k) {
    const m = e();
    if (m?.setJson)
      try {
        await m.setJson({
          namespace: ru,
          table: lu,
          key: au,
          value: k
        });
      } catch (w) {
        console.warn("[Persist Reader] Failed to persist recall settings to api.extension.store.", w);
      }
  }
  function p() {
    return l ? (a = !0, l) : (l = (async () => {
      try {
        for (; ; ) {
          n !== null && (clearTimeout(n), n = null), a = !1;
          const m = s;
          if (m <= r) {
            u(r);
            break;
          }
          const w = o();
          if (await f(w), r = Math.max(r, m), u(r), !(a && s > r))
            break;
        }
      } finally {
        l = null, a && s > r && p();
      }
    })(), l);
  }
  function x(k) {
    const m = d(k);
    return n !== null && clearTimeout(n), n = setTimeout(() => {
      n = null, p();
    }, FE), m;
  }
  async function b() {
    const k = s, m = e();
    if (m?.tryGetJson)
      try {
        const w = await m.tryGetJson({
          namespace: ru,
          table: lu,
          key: au
        });
        if (s !== k)
          return o();
        if (w?.found && w.value && typeof w.value == "object") {
          const T = As(w.value);
          ou(t, T);
        }
      } catch (w) {
        console.warn("[Persist Reader] Failed to load recall settings from api.extension.store.", w);
      }
    return o();
  }
  async function g(k) {
    const m = cf(o(), k), w = As(m);
    return ou(t, w), s += 1, await x(s), o();
  }
  async function E() {
    n !== null && (clearTimeout(n), n = null);
    const k = s;
    if (k > r) {
      const m = d(k);
      p(), await m;
      return;
    }
    l && await l;
  }
  async function _() {
    await E(), n !== null && (clearTimeout(n), n = null);
  }
  return {
    state: t,
    getSnapshot: o,
    load: b,
    update: g,
    flush: E,
    dispose: _
  };
}
const gn = "tt-persist-reader";
function ms(e) {
  if (e?.status === 404) return !0;
  const n = String(e ?? "");
  return /\b404\b|os error 2|ENOENT|cannot find the file|找不到指定的文件|not[\s_-]?found|missing|does not exist|no such|blob.*empty|key.*not.*found/i.test(n);
}
function BE(e) {
  if (e == null) return null;
  if (typeof Blob < "u" && e instanceof Blob)
    return e;
  if (e instanceof Uint8Array) {
    const t = new Uint8Array(e.byteLength);
    return t.set(e), new Blob([t]);
  }
  return e instanceof ArrayBuffer ? new Blob([e]) : null;
}
const cu = /* @__PURE__ */ new WeakMap();
function HE(e) {
  const t = cu.get(e);
  if (t)
    return t;
  const n = {
    async tryGetJson({ table: s, key: r }) {
      const l = await e.tryGetJson({
        namespace: gn,
        table: s,
        key: r
      });
      return l && typeof l == "object" && l.found ? { found: !0, value: l.value } : { found: !1 };
    },
    async setJson({ table: s, key: r, value: l }) {
      await e.setJson({
        namespace: gn,
        table: s,
        key: r,
        value: l
      });
    },
    async deleteJson({ table: s, key: r }) {
      if (e.deleteJson)
        try {
          await e.deleteJson({
            namespace: gn,
            table: s,
            key: r
          });
        } catch (l) {
          if (!ms(l))
            throw l;
        }
    },
    async listKeys({ table: s }) {
      if (!e.listKeys) return [];
      try {
        const r = await e.listKeys({
          namespace: gn,
          table: s
        });
        return Array.isArray(r) ? r.map(String) : [];
      } catch (r) {
        if (ms(r))
          return [];
        throw r;
      }
    },
    async getBlob({ table: s, key: r }) {
      if (!e.getBlob) return null;
      try {
        const l = await e.getBlob({
          namespace: gn,
          table: s,
          key: r
        });
        return BE(l);
      } catch (l) {
        if (ms(l))
          return null;
        throw l;
      }
    },
    async setBlob({ table: s, key: r, data: l }) {
      if (!e.setBlob)
        throw new Error("Extension store does not support setBlob");
      await e.setBlob({
        namespace: gn,
        table: s,
        key: r,
        data: l
      });
    },
    async deleteBlob({ table: s, key: r }) {
      if (e.deleteBlob)
        try {
          await e.deleteBlob({
            namespace: gn,
            table: s,
            key: r
          });
        } catch (l) {
          if (!ms(l))
            throw l;
        }
    },
    async listBlobKeys({ table: s }) {
      if (!e.listBlobKeys) return [];
      try {
        const r = await e.listBlobKeys({
          namespace: gn,
          table: s
        });
        return Array.isArray(r) ? r.map(String) : [];
      } catch (r) {
        if (ms(r))
          return [];
        throw r;
      }
    },
    async listTables() {
      if (!e.listTables) return [];
      try {
        const s = await e.listTables({
          namespace: gn
        });
        return Array.isArray(s) ? s.map(String) : [];
      } catch (s) {
        if (ms(s))
          return [];
        throw s;
      }
    },
    async deleteTable({ table: s }) {
      if (e.deleteTable)
        try {
          await e.deleteTable({
            namespace: gn,
            table: s
          });
        } catch (r) {
          if (!ms(r))
            throw r;
        }
    }
  };
  return cu.set(e, n), n;
}
const kf = "tt-persist-reader", _f = "search_summaries", xf = `extension/${kf}:${_f}`, Sf = 42e3, zE = /* @__PURE__ */ new Set([
  "queries",
  "topK",
  "excludeRecentLines",
  "contextLines",
  "filePath"
]), KE = {
  type: "object",
  additionalProperties: !1,
  required: ["queries"],
  properties: {
    queries: {
      type: "array",
      minItems: 1,
      maxItems: 6,
      items: {
        type: "string",
        minLength: 1
      },
      description: "One to six concise search queries describing past plot points, characters, promises, or events to recall from summaries.md."
    },
    topK: {
      type: "integer",
      minimum: 1,
      maximum: 10,
      description: "Maximum number of hits to return per query (1-10)."
    },
    excludeRecentLines: {
      type: "integer",
      minimum: 0,
      description: "Number of most recent logical summary lines to exclude from search results."
    },
    contextLines: {
      type: "integer",
      minimum: 0,
      maximum: 3,
      description: "Number of neighboring summary lines to include before and after each hit (0-3)."
    },
    filePath: {
      type: "string",
      minLength: 1,
      description: "Optional persist/ summary file path override (only honored when custom file paths are enabled in settings)."
    }
  }
};
let uu = 0;
function VE() {
  return uu += 1, `pull_${Date.now()}_${uu}`;
}
function Zn(e) {
  return {
    ok: !1,
    filePath: null,
    hits: [],
    partial: !1,
    reasons: [e],
    renderedText: ""
  };
}
function WE(e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    return { ok: !1, reason: "invalid_arguments" };
  const t = e;
  for (const i of Object.keys(t))
    if (!zE.has(i))
      return { ok: !1, reason: "unexpected_argument" };
  if (!Array.isArray(t.queries) || t.queries.length < 1 || t.queries.length > 6)
    return { ok: !1, reason: "invalid_queries" };
  const n = [];
  for (const i of t.queries) {
    if (typeof i != "string")
      return { ok: !1, reason: "invalid_queries" };
    const o = i.trim();
    if (!o)
      return { ok: !1, reason: "invalid_queries" };
    n.push(o);
  }
  let s;
  if (t.topK !== void 0) {
    if (typeof t.topK != "number" || !Number.isInteger(t.topK) || t.topK < 1 || t.topK > 10)
      return { ok: !1, reason: "invalid_top_k" };
    s = t.topK;
  }
  let r;
  if (t.excludeRecentLines !== void 0) {
    if (typeof t.excludeRecentLines != "number" || !Number.isInteger(t.excludeRecentLines) || t.excludeRecentLines < 0)
      return { ok: !1, reason: "invalid_exclude_recent_lines" };
    r = t.excludeRecentLines;
  }
  let l;
  if (t.contextLines !== void 0) {
    if (typeof t.contextLines != "number" || !Number.isInteger(t.contextLines) || t.contextLines < 0 || t.contextLines > 3)
      return { ok: !1, reason: "invalid_context_lines" };
    l = t.contextLines;
  }
  let a;
  if (t.filePath !== void 0) {
    if (typeof t.filePath != "string" || !t.filePath.trim())
      return { ok: !1, reason: "invalid_file_path" };
    const i = _s(t.filePath);
    if (!i)
      return { ok: !1, reason: "invalid_file_path" };
    a = i;
  }
  return {
    ok: !0,
    value: {
      queries: n,
      topK: s,
      excludeRecentLines: r,
      contextLines: l,
      filePath: a
    }
  };
}
function qE(e, t = Sf) {
  return async (n, s) => {
    if (!s || typeof s != "object" || s.target?.kind !== "chat")
      return Zn("unsupported_context");
    const r = typeof s.runId == "string" ? s.runId.trim() : "";
    if (!r)
      return Zn("missing_run_id");
    const l = e.getSettings();
    if (!l.enabled || !l.pull.enabled)
      return Zn("pull_disabled");
    const a = WE(n);
    if (!a.ok)
      return Zn(a.reason);
    if (s.signal?.aborted)
      return Zn("cancelled");
    const i = typeof s.target?.stableChatId == "string" && s.target.stableChatId.trim() ? s.target.stableChatId.trim() : typeof s.stableChatId == "string" && s.stableChatId.trim() ? s.stableChatId.trim() : "", o = typeof s.invocationId == "string" && s.invocationId.trim() ? s.invocationId.trim() : "root", u = new AbortController();
    let d = !1;
    const f = () => {
      u.abort(new Error("cancelled"));
    };
    s.signal && s.signal.addEventListener("abort", f, { once: !0 });
    const p = setTimeout(() => {
      d = !0, u.abort(new Error("timeout"));
    }, t);
    try {
      const x = {
        kind: "running",
        stableChatId: i,
        runId: r,
        invocationId: o
      }, b = {
        id: VE(),
        source: x,
        signal: u.signal,
        deadline: performance.now() + t,
        configRevision: e.getConfigRevision(),
        cacheEpoch: 0
      }, g = {
        mode: "pull",
        queries: a.value.queries,
        topK: a.value.topK ?? l.pull.topK,
        excludeRecentLines: a.value.excludeRecentLines ?? l.pull.excludeRecentLines,
        contextLines: a.value.contextLines ?? l.pull.contextLines,
        maxTotalHits: l.pull.maxTotalHits,
        maxTotalChars: l.pull.maxTotalChars,
        filePath: a.value.filePath
      }, E = await e.search(g, b);
      return {
        ok: E.trace.status === "ok" || E.trace.status === "empty" || E.trace.status === "partial",
        filePath: E.trace.filePath ?? null,
        hits: E.hits.map((k) => ({
          lineNo: k.lineNo,
          ordinal: k.ordinal,
          text: k.text,
          matchedQueries: [...k.matchedQueries],
          contextBefore: [...k.contextBefore],
          contextAfter: [...k.contextAfter]
        })),
        partial: !!E.partial,
        reasons: [...E.reasons],
        renderedText: typeof E.renderedText == "string" ? E.renderedText : ""
      };
    } catch {
      return s.signal?.aborted ? Zn("cancelled") : d || u.signal.aborted ? Zn("timeout") : Zn("search_failed");
    } finally {
      clearTimeout(p), s.signal && s.signal.removeEventListener("abort", f);
    }
  };
}
async function jE(e) {
  if (typeof e.list != "function") return !1;
  try {
    const t = await e.list({ context: "chat" });
    return (Array.isArray(t) ? t : Array.isArray(t?.tools) ? t.tools : []).some((s) => s?.id === xf);
  } catch {
    return !1;
  }
}
async function GE(e) {
  const { toolsApi: t, runtime: n, deadlineMs: s = Sf } = e, r = sr();
  if (r.executeSearchTool = qE(n, s), !t || typeof t.register != "function")
    return { registered: !1 };
  const l = n.getSettings(), a = !!(l.enabled && l.pull.enabled);
  if (r.registeredToolsApis.has(t))
    return await ki(t, a), { registered: r.toolRegisteredState.get(t) ?? !0 };
  try {
    return await t.register(
      {
        extensionId: kf,
        name: _f,
        description: "Search past summary entries in the current chat persist/summaries.md workspace file using hybrid semantic and keyword retrieval.",
        inputSchema: KE,
        contexts: ["chat"],
        enabled: a,
        returnsImages: !1
      },
      (i, o) => r.executeSearchTool(i, o)
    ), r.registeredToolsApis.add(t), r.toolRegisteredState.set(t, !0), { registered: !0 };
  } catch (i) {
    return await jE(t) ? (r.registeredToolsApis.add(t), r.toolRegisteredState.set(t, !0), await ki(t, a), { registered: !0 }) : (console.warn("[Persist Reader] Failed to register search_summaries tool:", i), { registered: !1 });
  }
}
async function ki(e, t) {
  if (!e || typeof e.setEnabled != "function")
    return !1;
  try {
    return await e.setEnabled(xf, t), !0;
  } catch (n) {
    return console.warn("[Persist Reader] Failed to toggle search_summaries tool state:", n), !1;
  }
}
const du = 240, Tf = 512;
class xs extends Error {
  status;
  constructor(t, n) {
    super(t), this.name = "RecallTransportError", this.status = n;
  }
}
function js(e, t = []) {
  let n = String(e ?? "");
  for (const s of t) {
    const r = typeof s == "string" ? s.trim() : "";
    r.length >= 4 && (n = n.split(r).join("[REDACTED]"));
  }
  return n = n.replace(/authorization\s*:\s*[^\r\n,;]+/gi, "Authorization: [REDACTED]").replace(/\bbearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/\b(api[_-]?key|token|secret)\s*[:=]\s*["']?[^\s"'&,;]+["']?/gi, "$1=[REDACTED]").replace(/\bsk-[A-Za-z0-9_-]{6,}\b/g, "sk-[REDACTED]").replace(/(https?:\/\/)([^/\s@]+)@/gi, "$1[REDACTED]@").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim(), n.length > du && (n = `${n.slice(0, du - 1)}…`), n;
}
function ei(e = "Request aborted") {
  const t = new Error(e);
  return t.name = "AbortError", t;
}
function fu(e, t) {
  return t?.aborted ? !0 : !e || typeof e != "object" ? !1 : e.name === "AbortError";
}
function YE(e) {
  const t = e.trim();
  if (!t) return "";
  try {
    const n = JSON.parse(t);
    if (n && typeof n == "object") {
      const s = n.error;
      if (s && typeof s == "object" && typeof s.message == "string")
        return s.message;
      if (typeof s == "string") return s;
      if (typeof n.message == "string") return n.message;
      if (typeof n.detail == "string") return n.detail;
    }
  } catch {
  }
  return t.slice(0, Tf);
}
function XE(e, t) {
  return t ? `/proxy/${encodeURIComponent(e)}` : e;
}
function QE(e) {
  const t = e.trim();
  if (!t)
    throw new xs("Model endpoint is not configured");
  let n;
  try {
    n = new URL(t);
  } catch {
    throw new xs("Model endpoint URL is invalid");
  }
  if (n.protocol !== "http:" && n.protocol !== "https:")
    throw new xs("Model endpoint must use http or https");
  return n.toString();
}
function JE(e) {
  const { credentials: t } = e;
  async function n(s, r, l) {
    if (l.aborted)
      throw ei();
    const a = sl(r.endpoint, s), i = QE(a), o = XE(i, r.useProxy), u = typeof r.ephemeralApiKey == "string" ? r.ephemeralApiKey.trim() : "", d = u ? null : await t.getApiKey(s), f = u || d || "", p = [f, u, d], x = {
      "Content-Type": "application/json"
    };
    f && (x.Authorization = `Bearer ${f}`);
    const b = e.fetchImpl ?? globalThis.fetch;
    if (typeof b != "function")
      throw new xs("Fetch API is unavailable");
    let g;
    try {
      g = await b(o, {
        method: "POST",
        headers: x,
        body: JSON.stringify(r.body),
        credentials: "omit",
        signal: l
      });
    } catch (E) {
      if (fu(E, l))
        throw ei();
      const _ = E instanceof Error ? E.message : String(E ?? "Network error"), k = js(_, p) || "Network request failed";
      throw new xs(k);
    }
    if (!g.ok) {
      let E = "";
      try {
        E = (await g.text()).slice(0, Tf);
      } catch {
        E = "";
      }
      const _ = js(YE(E), p), k = js(g.statusText || "", p), m = _ || k || "Request failed";
      throw new xs(`HTTP ${g.status}: ${m}`, g.status);
    }
    try {
      return await g.json();
    } catch (E) {
      throw fu(E, l) ? ei() : new xs("Invalid JSON response from model endpoint", g.status);
    }
  }
  return {
    requestModel: n
  };
}
const ZE = "ttpr:open-recall-console", pu = 3e4, e2 = 2e4;
function ti() {
  return {
    phase: "idle",
    totalUnique: 0,
    completedUnique: 0,
    cachedUnique: 0,
    newlyEmbedded: 0,
    currentBatch: 0,
    totalBatches: 0
  };
}
let hu = 0;
function t2() {
  return hu += 1, `sandbox_${Date.now()}_${hu}`;
}
function n2(e) {
  const { host: t, readerController: n, runtimeFactory: s = dE, fetchImpl: r } = e, l = () => t.getExtensionStore?.() ?? null, a = () => t.getAgentTools?.() ?? null, i = UE(l), o = hE(l, i.state.credentialStorage), u = JE({ credentials: o, fetchImpl: r }), d = AE({
    host: t,
    getSettings: () => i.getSnapshot()
  }), f = {
    resolveBase: (L) => d.resolveBase(L),
    resolveCurrentChatBase: () => d.resolveCurrentChatBase(),
    loadDocument: (L, U) => d.loadDocument(L, U),
    getStore: () => {
      const L = l();
      return L ? HE(L) : null;
    },
    requestModel: (L, U, O) => u.requestModel(L, U, O),
    hasCredential: (L) => o.has(L)
  }, p = s(f, i.getSnapshot()), x = /* @__PURE__ */ ne({ configured: !1, storage: "none" }), b = /* @__PURE__ */ ne({ configured: !1, storage: "none" }), g = /* @__PURE__ */ ne(null), E = /* @__PURE__ */ ne(!1), _ = /* @__PURE__ */ ne(ti()), k = /* @__PURE__ */ Ln([]), m = /* @__PURE__ */ ne(!1), w = /* @__PURE__ */ Ln(null), T = /* @__PURE__ */ ne(null), S = /* @__PURE__ */ ne(!1), M = /* @__PURE__ */ ne("unknown");
  let I = !1, D = 0, G = null, z = null, oe = null;
  function le() {
    I || (k.value = [...p.getTraces()]);
  }
  const he = p.subscribeTraces(le);
  async function se() {
    const [L, U] = await Promise.all([
      o.getStatus("embedding"),
      o.getStatus("rerank")
    ]);
    I || (x.value = L, b.value = U);
  }
  async function K() {
    if (I) return;
    const L = ++D;
    E.value = !0;
    try {
      const U = await f.resolveCurrentChatBase();
      if (I || L !== D) return;
      const O = await p.inspectIndex(U);
      if (I || L !== D) return;
      g.value = O;
    } catch {
      !I && L === D && (g.value = null);
    } finally {
      !I && L === D && (E.value = !1);
    }
  }
  async function be() {
    if (I) return;
    const L = wE({
      recordWindowExpansion: (O, F) => {
        p.recordWindowExpansion(O, F);
      }
    });
    M.value = L.mode;
    const U = await GE({
      toolsApi: a(),
      runtime: p
    });
    I || (S.value = U.registered);
  }
  async function J() {
    if (I) return;
    const L = await i.load();
    I || (p.updateSettings(L), o.initStorageMode(L.credentialStorage), await se(), !I && (await be(), !I && (oe?.dispose(), oe = DE({
      host: t,
      runtime: p,
      onChatChanged: () => {
        D += 1, g.value = null, w.value = null, T.value = null, le();
      }
    }), le())));
  }
  async function me(L) {
    if (I) return;
    const U = i.getSnapshot(), O = await i.update(L);
    if (I) return;
    p.updateSettings(O), O.credentialStorage !== U.credentialStorage && (await o.switchStorageMode(O.credentialStorage), await se());
    const F = U.enabled && U.pull.enabled, H = O.enabled && O.pull.enabled;
    F !== H && (S.value ? await ki(a(), H) : await be()), (O.pathMode !== U.pathMode || O.manualPath !== U.manualPath || O.embedding.endpoint !== U.embedding.endpoint || O.embedding.model !== U.embedding.model || O.embedding.dimensions !== U.embedding.dimensions) && g.value !== null && K();
  }
  async function _e(L, U) {
    if (I) return;
    const O = await o.save(L, U);
    I || (L === "embedding" ? x.value = O : b.value = O);
  }
  async function ft(L) {
    if (I) return;
    const U = await o.clear(L);
    I || (L === "embedding" ? x.value = U : b.value = U);
  }
  async function Ae(L, U) {
    const O = performance.now(), F = new AbortController(), H = setTimeout(() => F.abort(), e2);
    try {
      return await p.testModel(L, U, F.signal);
    } catch (Y) {
      const W = js(
        Y instanceof Error ? Y.message : String(Y ?? "Connection test failed"),
        [U?.ephemeralApiKey]
      );
      return {
        ok: !1,
        service: L,
        latencyMs: Math.max(0, Math.round(performance.now() - O)),
        resolvedUrl: "",
        errorMessage: W || "Connection test failed"
      };
    } finally {
      clearTimeout(H);
    }
  }
  function $e() {
    G?.abort();
  }
  async function Ye() {
    if (I) return;
    G?.abort();
    const L = new AbortController();
    G = L, _.value = {
      ...ti(),
      phase: "scanning"
    };
    try {
      const U = await f.resolveCurrentChatBase();
      if (I || L.signal.aborted) {
        I || (_.value = { ..._.value, phase: "cancelled" });
        return;
      }
      if (!U) {
        _.value = {
          ...ti(),
          phase: "error",
          message: "No committed persist state found in the current chat."
        };
        return;
      }
      const O = await p.rebuild(U, L.signal, (F) => {
        !I && G === L && (_.value = { ...F });
      });
      !I && G === L && (g.value = O, _.value.phase !== "done" && _.value.phase !== "cancelled" && (_.value = { ..._.value, phase: "done" }));
    } catch (U) {
      if (I || G !== L) return;
      if (L.signal.aborted)
        _.value = { ..._.value, phase: "cancelled" };
      else {
        const O = js(
          U instanceof Error ? U.message : String(U ?? "Rebuild failed")
        );
        _.value = {
          ..._.value,
          phase: "error",
          message: O || "Rebuild failed"
        };
      }
    } finally {
      G === L && (G = null);
    }
  }
  async function ze(L) {
    if (I) return;
    L !== "old-models" && $e();
    let U;
    L === "current-chat" && (U = g.value?.stableChatId || void 0, !U && typeof t.getCurrentChatKey == "function" && (U = (await t.getCurrentChatKey().catch(() => ({ stableChatId: null }))).stableChatId ?? void 0)), await p.clearCache(L, U), I || await K();
  }
  function Xe() {
    z?.abort();
  }
  async function rt(L) {
    if (I) return null;
    z?.abort();
    const U = new AbortController();
    z = U, m.value = !0, T.value = null;
    const O = setTimeout(() => U.abort(), pu);
    try {
      const F = L.queries.map((ee) => typeof ee == "string" ? ee.trim() : "").filter((ee) => ee.length > 0).slice(0, 6);
      if (F.length === 0)
        return w.value = null, T.value = "Please provide at least one search query.", null;
      const H = await f.resolveCurrentChatBase();
      if (I || z !== U) return null;
      if (!H)
        return w.value = null, T.value = "No committed persist state found in the current chat.", null;
      const Y = i.getSnapshot(), W = {
        id: t2(),
        source: H,
        signal: U.signal,
        deadline: performance.now() + pu,
        configRevision: p.getConfigRevision(),
        cacheEpoch: 0
      }, V = {
        mode: "sandbox",
        queries: F,
        topK: Math.max(1, Math.min(10, Math.round(L.topK || Y.pull.topK))),
        excludeRecentLines: Math.max(0, Math.round(L.excludeRecentLines ?? Y.pull.excludeRecentLines)),
        contextLines: Math.max(0, Math.min(3, Math.round(L.contextLines ?? Y.pull.contextLines))),
        maxTotalHits: Y.pull.maxTotalHits,
        maxTotalChars: Y.pull.maxTotalChars,
        filePath: L.filePath?.trim() || void 0,
        rerankOverride: L.rerankEnabled !== void 0 || L.rerankThreshold !== void 0 ? {
          enabled: L.rerankEnabled,
          threshold: L.rerankThreshold
        } : void 0
      }, Z = await p.search(V, W);
      return I || z !== U ? null : (w.value = Z, Z);
    } catch (F) {
      return I || z !== U || (U.signal.aborted ? T.value = "Search cancelled." : T.value = js(F instanceof Error ? F.message : String(F ?? "Search failed")) || "Search failed."), null;
    } finally {
      clearTimeout(O), z === U && (z = null, I || (m.value = !1));
    }
  }
  function pt() {
    p.clearTraces(), le();
  }
  async function Ie() {
    if (I) return;
    const L = n.open();
    typeof window < "u" && window.dispatchEvent(new CustomEvent(ZE)), await L, K();
  }
  async function Wt() {
    await i.flush();
  }
  function R() {
    I || (I = !0, D += 1, G?.abort(), G = null, z?.abort(), z = null, he(), oe?.dispose(), oe = null, vE(), p.dispose(), o.dispose(), i.dispose());
  }
  return {
    ui: {
      settings: i.state,
      embeddingCredential: x,
      rerankCredential: b,
      indexStats: g,
      indexStatsLoading: E,
      rebuildProgress: _,
      traces: k,
      sandboxRunning: m,
      sandboxResult: w,
      sandboxError: T,
      toolRegistered: S,
      macroEngineMode: M,
      updateSettings: me,
      saveCredential: _e,
      clearCredential: ft,
      testModel: Ae,
      refreshIndexStats: K,
      startRebuild: Ye,
      cancelRebuild: $e,
      clearVectorCache: ze,
      runSandboxSearch: rt,
      cancelSandboxSearch: Xe,
      clearTraces: pt,
      openConsole: Ie
    },
    runtime: p,
    initialize: J,
    ensureHostBindings: be,
    flush: Wt,
    dispose: R
  };
}
class s2 {
  counters = { history: 0, selection: 0, running: 0 };
  chatEpoch = 0;
  disposed = !1;
  get active() {
    return !this.disposed;
  }
  begin(t) {
    const n = ++this.counters[t], s = this.chatEpoch;
    return () => !this.disposed && s === this.chatEpoch && n === this.counters[t];
  }
  changeChat() {
    return ++this.chatEpoch;
  }
  dispose() {
    this.disposed = !0;
  }
}
class Sr {
  maxEntries;
  map = /* @__PURE__ */ new Map();
  constructor(t) {
    this.maxEntries = Math.max(1, t);
  }
  get(t) {
    if (!this.map.has(t))
      return;
    const n = this.map.get(t);
    return this.map.delete(t), this.map.set(t, n), n;
  }
  has(t) {
    return this.map.has(t);
  }
  set(t, n) {
    for (this.map.has(t) && this.map.delete(t), this.map.set(t, n); this.map.size > this.maxEntries; ) {
      const s = this.map.keys().next().value;
      if (s === void 0) break;
      this.map.delete(s);
    }
  }
  delete(t) {
    return this.map.delete(t);
  }
  deleteWhere(t) {
    for (const [n, s] of this.map)
      t(n, s) && this.map.delete(n);
  }
  clear() {
    this.map.clear();
  }
  get size() {
    return this.map.size;
  }
}
const r2 = [
  "created",
  "initializing_workspace",
  "assembling_context",
  "calling_model",
  "compacting_context",
  "dispatching_tool",
  "applying_workspace_patch",
  "awaiting_host_commit",
  "finishing",
  "cancelling"
];
function mu() {
  return {
    runStates: /* @__PURE__ */ new Map(),
    pendingCommits: /* @__PURE__ */ new Map(),
    events: new Sr(80),
    files: new Sr(120),
    hashes: new Sr(120),
    manifests: new Sr(40),
    snapshots: new Sr(16),
    snapshotInflight: /* @__PURE__ */ new Map(),
    artifacts: /* @__PURE__ */ new Map(),
    manualPaths: /* @__PURE__ */ new Map(),
    renderedChunks: /* @__PURE__ */ new WeakMap()
  };
}
function gs(e) {
  return { status: e, basePresence: "unknown", targetPresence: "unknown", baseFile: null, targetFile: null, result: null };
}
function Rl(e) {
  return e instanceof Error ? e.message : String(e);
}
const ni = 24, l2 = 5;
function a2(e, t) {
  return t ? `stable:${t}` : e ? e.kind === "group" ? `group:${e.chatId}` : `char:${e.characterId}:${e.fileName}` : "none";
}
function i2(e, t) {
  const n = /* @__PURE__ */ ne(0), s = /* @__PURE__ */ ne(!1), r = /* @__PURE__ */ ne(e.isAvailable()), l = /* @__PURE__ */ ne(!1), a = /* @__PURE__ */ ne(!1), i = /* @__PURE__ */ ne(!1), o = /* @__PURE__ */ ne(!1), u = /* @__PURE__ */ ne(!1), d = /* @__PURE__ */ ne(!1), f = /* @__PURE__ */ ne(null), p = /* @__PURE__ */ ne(null), x = /* @__PURE__ */ ne(null), b = /* @__PURE__ */ ne("rendered"), g = /* @__PURE__ */ ne(t.state.defaultDiffLayout), E = /* @__PURE__ */ ne("content"), _ = /* @__PURE__ */ ne(t.state.showChangedFilesOnly), k = /* @__PURE__ */ ne(t.state.showToc && e.getViewport().width > 1060), m = /* @__PURE__ */ Ln([]), w = /* @__PURE__ */ ne(null), T = /* @__PURE__ */ ne(null), S = /* @__PURE__ */ ne(null), M = /* @__PURE__ */ ne(null), I = /* @__PURE__ */ Ln(null), D = /* @__PURE__ */ Ln(null), G = /* @__PURE__ */ Ln(null), z = /* @__PURE__ */ Ln(null), oe = /* @__PURE__ */ ne(!1), le = /* @__PURE__ */ ne(null), he = /* @__PURE__ */ Ln({ path: "", status: "idle" }), se = /* @__PURE__ */ Ln(gs("idle")), K = new s2(), { t: be } = Bi();
  let J = mu(), me = 0, _e = /* @__PURE__ */ new Set(), ft = "", Ae = null, $e = null, Ye = null, ze = null, Xe = 0, rt = null, pt = null;
  const Ie = fe(() => Hi(m.value)), Wt = fe(() => {
    const N = [];
    for (const j of m.value)
      for (const X of j.swipes)
        N.push(X);
    return N;
  }), R = fe(() => hs(m.value, w.value)), $ = fe(() => {
    const N = R.value;
    return N ? Ur(N, m.value, Ie.value) : null;
  }), L = fe(() => hs(m.value, S.value)), U = fe(() => hs(m.value, M.value)), O = fe(() => m.value.some((N) => N.hasColdSwipes)), F = fe(() => {
    if (b.value === "diff" && D.value && G.value) {
      const j = /* @__PURE__ */ new Map(), X = [];
      for (const re of D.value.files)
        !re.deletedInTarget && !j.has(re.path) && (j.set(re.path, re), X.push(re));
      for (const re of G.value.files)
        !re.deletedInTarget && !j.has(re.path) && (j.set(re.path, re), X.push(re));
      return hc(X, z.value ?? void 0, _.value);
    }
    const N = I.value;
    return N ? hc(N.files, void 0, _.value) : [];
  });
  function H(N) {
    K.active && (x.value = N, rt !== null && clearTimeout(rt), rt = setTimeout(() => {
      x.value = null, rt = null;
    }, 3200));
  }
  const Y = /* @__PURE__ */ ne("unknown"), W = fe(() => Y.value), V = fe(() => Z(R.value));
  function Z(N) {
    if (!N) return { kind: "unavailable" };
    if (!N.baseStateId) return { kind: "root" };
    const j = Ur(N, m.value, Ie.value);
    return j ? { kind: "found", version: j } : { kind: o.value ? "not_loaded" : "unavailable" };
  }
  function ee() {
    Xe++;
    const N = Ye;
    if (Ye = null, ze = null, N)
      try {
        Promise.resolve(N()).catch(() => {
        });
      } catch {
      }
  }
  function ie() {
    D.value = null, G.value = null, z.value = null, se.value = gs("idle");
  }
  function ge() {
    K.begin("selection"), oe.value = !1, w.value = null, S.value = null, M.value = null, I.value = null, ie(), le.value = null, he.value = { path: "", status: "idle" }, Y.value = "unknown", d.value = !1;
  }
  function Te() {
    n.value = K.changeChat(), ee(), rt !== null && clearTimeout(rt), pt !== null && clearTimeout(pt), x.value = null, ft = "", Ae = null, J = mu(), $e = null, me = 0, _e = /* @__PURE__ */ new Set(), u.value = !1, i.value = a.value = l.value = o.value = !1, m.value = [], T.value = null, ge(), p.value = f.value = null;
  }
  function Ce(N) {
    return J.artifacts.get(N) ?? { workspace: "unknown", snapshot: "unknown" };
  }
  function Re(N, j) {
    const X = { ...Ce(N), ...j };
    J.artifacts.set(N, X), R.value?.runId === N && (Y.value = X.workspace);
  }
  function Ue(N) {
    const j = encodeURIComponent(N) + ":";
    J.events.deleteWhere((X) => X.startsWith(j)), J.files.deleteWhere((X) => X.startsWith(j)), J.manifests.clear(), J.artifacts.delete(N), J.snapshots.delete(N), J.snapshotInflight.delete(N);
  }
  function Qe(N) {
    const j = /* @__PURE__ */ new Set();
    for (const { runId: X, stateId: re } of N) {
      if (j.has(X)) continue;
      j.add(X);
      const ue = J.runStates.get(X);
      ue && ue !== re && Ue(X), (J.pendingCommits.get(X) === re || ue !== re) && J.pendingCommits.delete(X), J.runStates.set(X, re);
    }
  }
  async function ht(N, j) {
    if (!j()) return null;
    const X = Ce(N);
    if (X.snapshot === "missing" || X.snapshot === "invalid") return null;
    const re = J.snapshots.get(N);
    if (re) return re;
    const ue = J.snapshotInflight, ye = ue.get(N) ?? e.readWorkspaceFile(N, "input/persist_snapshot.json");
    ue.set(N, ye);
    try {
      const xe = await ye;
      if (!j()) return null;
      if (!xe)
        return Re(N, { snapshot: "missing", workspace: "suspected_slim" }), null;
      const Se = to(xe.text);
      return Se.ok ? (Re(N, { snapshot: "available", workspace: "available" }), J.snapshots.set(N, Se.snapshot), Se.snapshot) : (Re(N, { snapshot: "invalid" }), null);
    } finally {
      ue.get(N) === ye && ue.delete(N);
    }
  }
  async function Be(N, j) {
    const X = J.manifests.get(N.id);
    if (X) return X;
    const re = await Wd(N, m.value, {
      readRunEvents: async (ue) => {
        if (!j()) return { events: [], minSeq: null, maxSeq: null };
        const ye = encodeURIComponent(ue.runId) + ":" + ue.beforeSeq, xe = J.events.get(ye);
        if (xe) return xe;
        const Se = await e.readRunEvents(ue);
        return j() && J.events.set(ye, Se), Se;
      },
      getCachedManifest: (ue) => j() ? J.manifests.get(ue) : void 0,
      readWorkspaceFile: e.readWorkspaceFile,
      readSnapshot: (ue) => ht(ue, j)
    }, [...J.manualPaths.get(es(N)) ?? []]);
    return j() && J.manifests.set(N.id, Tr(re)), re;
  }
  async function Ze(N, j, X, re, ue) {
    const ye = j.byPath.get(X);
    if (ye?.deletedInTarget) return null;
    const xe = es(N) + ":" + X, Se = J.pendingCommits.get(N.runId);
    if (j.stateMismatch || Se && Se !== N.stateId) {
      const ut = ye?.sha256;
      return ut ? J.hashes.get(JSON.stringify([ut, X])) ?? "unavailable" : "unavailable";
    }
    const et = J.files.get(xe);
    if (et) return et;
    const jt = Ce(N.runId).workspace;
    if (!ue && (jt === "suspected_slim" || jt === "unavailable" || ye?.source === "events"))
      return "unavailable";
    const mt = await e.readWorkspaceFile(N.runId, X);
    if (!re()) return null;
    if (mt)
      Re(N.runId, { workspace: "available" }), J.files.set(xe, mt), mt.sha256 && J.hashes.set(JSON.stringify([mt.sha256, X]), mt);
    else if (ye && ye.source !== "events")
      return Re(N.runId, { workspace: "unavailable" }), "unavailable";
    return mt;
  }
  function $t(N, j) {
    const X = Tr(Qd(N, j.text));
    he.value = { path: N, status: "ready", file: j, document: X };
  }
  async function nt(N, j, X, re, ue = !1) {
    if (le.value = X, j.byPath.get(X)?.deletedInTarget) {
      he.value = { path: X, status: "deleted" };
      return;
    }
    he.value = { path: X, status: "loading" };
    try {
      const ye = await Ze(N, j, X, re, ue);
      if (!re()) return;
      ye === "unavailable" ? he.value = { path: X, status: "unavailable" } : ye ? $t(X, ye) : he.value = { path: X, status: "missing" };
    } catch (ye) {
      if (!re()) return;
      he.value = { path: X, status: Dc(ye) ? "directory" : "error", errorMessage: Rl(ye) };
    }
  }
  async function ot(N, j = !1, X = !1) {
    const re = L.value, ue = U.value, ye = le.value, xe = D.value, Se = G.value;
    if (!re || !ue || !xe || !Se || re.id === ue.id) {
      se.value = gs("need_pair");
      return;
    }
    if (!ye) {
      se.value = gs("idle");
      return;
    }
    const et = jl(xe, ye), jt = jl(Se, ye), mt = { ...gs("loading"), basePresence: et, targetPresence: jt };
    if (et === "unknown" || jt === "unknown") {
      se.value = { ...mt, status: "unavailable" };
      return;
    }
    se.value = mt;
    try {
      const [ut, tt] = await Promise.all([
        et === "present" ? Ze(re, xe, ye, N, j) : null,
        jt === "present" ? Ze(ue, Se, ye, N, j) : null
      ]);
      if (!N()) return;
      if (ut === "unavailable" || tt === "unavailable") {
        se.value = { ...mt, status: "unavailable" };
        return;
      }
      if (!ut && !tt) {
        se.value = { ...mt, status: "both_missing" };
        return;
      }
      let cn;
      ut ? tt ? cn = (ut.sha256 && tt.sha256 ? ut.sha256 === tt.sha256 : ut.text === tt.text) ? "unchanged" : "modified" : cn = "deleted" : cn = "added", z.value = new Map(z.value).set(ye, cn);
      const Ps = Cg(ut?.text ?? "", tt?.text ?? "", { force: X });
      et !== jt && (Ps.identical = !1), se.value = { ...mt, status: "ready", baseFile: ut, targetFile: tt, result: Ps };
    } catch (ut) {
      N() && (se.value = { ...mt, status: "error", errorMessage: Rl(ut) });
    }
  }
  async function Lt(N, j = !1) {
    const X = L.value, re = U.value;
    if (ie(), !X || !re || X.id === re.id) {
      se.value = gs("need_pair");
      return;
    }
    oe.value = !0;
    try {
      const [ue, ye] = await Promise.all([Be(X, N), Be(re, N)]);
      if (!N()) return;
      D.value = ue, G.value = ye, I.value = ye;
      const xe = gb(ue, ye);
      if (z.value = new Map(xe.map((Se) => [Se.path, Se.status])), !le.value || !z.value.has(le.value)) {
        const Se = xe.find((et) => et.status !== "unchanged");
        le.value = Se?.path ?? xe[0]?.path ?? null;
      }
      await ot(N, j);
    } finally {
      N() && (oe.value = !1);
    }
  }
  function bt() {
    return oe.value = !1, K.begin("selection");
  }
  async function qt(N) {
    const j = hs(m.value, N);
    if (!j || !K.active) return;
    const X = bt();
    if (w.value = j.id, Y.value = Ce(j.runId).workspace, I.value = null, he.value = { path: "", status: "idle" }, j.id === T.value && (d.value = !1), b.value === "diff") {
      M.value = j.id, S.value === j.id && (S.value = $.value?.id ?? null), await Lt(X);
      return;
    }
    oe.value = !0;
    try {
      const re = await Be(j, X);
      if (!X()) return;
      I.value = re;
      const ue = vb(re.files, le.value);
      le.value = ue, ue ? await nt(j, re, ue, X) : re.stateMismatch && (he.value = { path: "", status: "unavailable" });
    } finally {
      X() && (oe.value = !1);
    }
  }
  async function $s(N) {
    const j = Vt(N), X = R.value;
    if (!j || !X || !K.active) return;
    const re = bt();
    if (le.value = j, E.value = "content", b.value === "diff") {
      !D.value || !G.value ? await Lt(re, !0) : await ot(re, !0);
      return;
    }
    const ue = I.value ?? await Be(X, re);
    re() && (I.value = ue, await nt(X, ue, j, re, !0));
  }
  async function Ls(N) {
    if (!K.active || b.value === N) return;
    const j = b.value;
    if (b.value = N, N === "diff") {
      const X = w.value;
      (M.value !== X || !S.value || S.value === X) && (S.value = $.value?.id ?? null), M.value = X, await Lt(bt());
    } else j === "diff" && w.value && (ie(), await qt(w.value));
  }
  function rl(N) {
    g.value = N, t.update({ defaultDiffLayout: N });
  }
  function ll(N) {
    _.value = N, t.update({ showChangedFilesOnly: N });
  }
  function al() {
    k.value = !k.value, t.update({ showToc: k.value });
  }
  async function rr(N = w.value) {
    const j = hs(m.value, N);
    if (!j || !K.active) return;
    const X = bt(), re = await dl(j, X);
    if (X()) {
      if (re.kind !== "found") {
        const ue = re.kind === "root" ? "versions.noParent" : re.kind === "not_loaded" ? "versions.parentNotLoaded" : "versions.parentUnavailable";
        H(be(ue));
        return;
      }
      await as(re.version.id, j.id);
    }
  }
  async function as(N, j) {
    if (!K.active) return;
    const X = bt();
    S.value = N, M.value = j, j && (w.value = j, I.value = null, Y.value = R.value ? Ce(R.value.runId).workspace : "unknown"), b.value = "diff", await Lt(X);
  }
  async function Zt() {
    await as(M.value, S.value);
  }
  async function Tn() {
    await Ls("rendered");
  }
  async function Yn() {
    K.active && await ot(bt(), !0, !0);
  }
  async function an(N, j) {
    if (!N) return { kind: "invalid" };
    const X = R.value;
    if (!X || !K.active) return { kind: "cancelled" };
    const re = bt();
    try {
      let ue = I.value ?? await Be(X, re);
      if (!re()) return { kind: "cancelled" };
      if (ue.files.some((Se) => !Se.deletedInTarget && Se.path.startsWith(N + "/")))
        return { kind: "directory" };
      const ye = await Ze(X, ue, N, re, !0);
      if (!re()) return { kind: "cancelled" };
      if (ye === "unavailable") return { kind: "unavailable" };
      if (!ye) return { kind: "missing" };
      const xe = ue.byPath.get(N);
      if (!xe || xe.source === "events") {
        const Se = es(X), et = J.manualPaths.get(Se) ?? /* @__PURE__ */ new Set();
        if (et.add(N), J.manualPaths.set(Se, et), J.manifests.delete(X.id), ue = await Be(X, re), !re()) return { kind: "cancelled" };
      }
      if (I.value = ue, le.value = N, E.value = "content", b.value === "diff") {
        if (await Lt(re, !0), !re()) return { kind: "cancelled" };
      } else
        $t(N, ye);
      return j === void 0 ? { kind: "opened", path: N } : { kind: "opened", path: N, fragment: j };
    } catch (ue) {
      return re() ? Dc(ue) ? { kind: "directory" } : { kind: "error", message: Rl(ue) } : { kind: "cancelled" };
    }
  }
  function il(N) {
    return an(ub(N));
  }
  function ol(N, j) {
    return an(Vt(N), j);
  }
  function cl(N) {
    const j = he.value;
    if (j.status !== "ready" || !j.document || !j.file) return "";
    const X = j.document.chunks[N];
    if (!X) return "";
    const ue = (j.document.isMarkdown ? t.state.markdownRenderer : "plain") + ":" + N, ye = J.renderedChunks.get(j.document) ?? /* @__PURE__ */ new Map(), xe = ye.get(ue);
    if (xe !== void 0) return xe;
    let Se = "";
    if (!j.document.isMarkdown)
      Se = Zd(
        X.text,
        j.document.language,
        e.sanitizeHtml,
        e.highlightCode
      );
    else if (t.state.markdownRenderer === "legacy")
      Se = e.formatLegacyMarkdown(X.text);
    else {
      const et = {
        currentFilePath: j.path,
        headingIds: X.headingIds,
        sanitizeHtml: e.sanitizeHtml,
        highlightCode: e.highlightCode
      };
      Se = Eb.renderPreparedChunk?.(X, et) ?? lo(X.text, et);
    }
    return ye.set(ue, Se), J.renderedChunks.set(j.document, ye), Se;
  }
  async function ul(N, j) {
    if (ze === N) return;
    ee();
    const X = await e.readRunEvents({ runId: N, beforeSeq: Number.MAX_SAFE_INTEGER, limit: 1 });
    if (!j()) return;
    const re = Xe;
    ze = N;
    const ue = e.subscribeRun(N, (ye) => {
      if (!(!K.active || re !== Xe || ze !== N)) {
        if (ye.type === "persistent_changes_committed") {
          const xe = ye.payload?.stateId;
          if (typeof xe != "string" || !xe || xe === J.runStates.get(N)) return;
          J.pendingCommits.set(N, xe), Ue(N);
          const Se = b.value === "diff" && L.value?.runId === N;
          (R.value?.runId === N || Se) && (bt(), I.value = null, he.value = { path: le.value ?? "", status: "unavailable" }, ie(), b.value === "diff" && (se.value = gs("unavailable"))), is();
          return;
        }
        ["run_completed", "persistent_state_metadata_updated", "run_failed", "run_cancelled", "run_partial_success"].includes(ye.type) && (ee(), Ue(N), is());
      }
    }, { afterSeq: X.maxSeq ?? 0 });
    if (re !== Xe) {
      ue?.();
      return;
    }
    Ye = ue, ue || ee();
  }
  function is() {
    K.active && (pt !== null && clearTimeout(pt), pt = setTimeout(() => {
      pt = null, s.value ? Cn({ jumpToLatest: !1 }) : Xn();
    }, 350));
  }
  async function os(N, j, X) {
    const re = await e.listRuns({
      chatRef: N ?? void 0,
      stableChatId: j ?? void 0,
      statuses: r2,
      limit: 5
    });
    X() && (_e = new Set(re.map((ue) => ue.runId)), u.value = re.length > 0, re[0] ? await ul(re[0].runId, X) : ee());
  }
  async function Xn() {
    if (!K.active || !e.isAvailable()) return;
    const N = K.begin("running");
    try {
      const { chatRef: j, stableChatId: X } = await e.getCurrentChatKey();
      if (!N()) return;
      if (!j && !X) {
        u.value = !1, ee();
        return;
      }
      await os(j, X, N);
    } catch {
    }
  }
  function Rt(N) {
    const j = m.value.length ? f : p;
    j.value = Rl(N);
  }
  function on(N, j) {
    if (!N) return null;
    const X = es(N);
    return j.find((re) => re.id === N.id) ?? j.find((re) => es(re) === X) ?? null;
  }
  async function Cn(N = {}) {
    if (!K.active) return;
    let j = K.begin("history");
    if (i.value = !1, r.value = e.isAvailable(), !r.value) {
      Te();
      return;
    }
    a.value = !0, p.value = f.value = null;
    try {
      const { chatRef: X, stableChatId: re, handle: ue } = await e.getCurrentChatKey();
      if (!j()) return;
      if (!ue) {
        Te();
        return;
      }
      const ye = a2(X, re);
      if (ft && ye !== ft && (Te(), j = K.begin("history"), a.value = !0), ft = ye, l.value = !0, await os(X, re, K.begin("running")).catch(() => {
      }), !j()) return;
      let xe = await e.readHistoryTail(ue, ni);
      if (!j()) return;
      let Se = Fr(xe.messages, xe.startIndex), et = 1;
      const jt = N.resetWindow ? 1 : me, mt = [R.value, L.value, U.value], ut = N.resetWindow || N.jumpToLatest ? void 0 : Math.min(...mt.map((Pt) => Pt?.messageIndex ?? 1 / 0));
      for (; xe.hasMoreBefore && (et < jt || ut !== void 0 && xe.startIndex > ut || et < l2 && Se.length < t.state.defaultFloorLimit); ) {
        const Pt = await e.readHistoryBefore(ue, xe, ni);
        if (!j()) return;
        if (Pt.startIndex >= xe.startIndex) break;
        xe = Pt, Se = fi(Se, Fr(xe.messages, xe.startIndex)), et++;
      }
      const tt = hs(m.value, T.value), cn = R.value, Ps = L.value, En = U.value, or = b.value !== "diff" && tt && tt.id === cn?.id, cs = Wt.value, Gt = Se.flatMap((Pt) => Pt.swipes);
      Qe(Gt), N.force && (J.events.clear(), J.files.clear(), J.artifacts.clear(), J.snapshots.clear(), J.snapshotInflight.clear()), (N.force || cs.length !== Gt.length || Gt.some((Pt, ur) => Pt.id !== cs[ur].id || Pt.baseStateId !== cs[ur].baseStateId)) && J.manifests.clear(), Ae = ue, $e = xe, me = et, o.value = xe.hasMoreBefore, m.value = Tr(Se);
      const An = Jo(Se, _e);
      if (T.value = An?.id ?? null, !An) {
        ge();
        return;
      }
      const hl = tt && es(An) !== es(tt), cr = on(cn, Gt), us = N.jumpToLatest || !cr || _e.has(cr.runId) || or && hl ? An : cr;
      hl && (d.value = us.id !== An.id), S.value = on(Ps, Gt)?.id ?? null, M.value = on(En, Gt)?.id ?? null, (b.value === "diff" || us.id !== w.value || !I.value || !J.manifests.has(us.id)) && await qt(us.id);
    } catch (X) {
      j() && Rt(X);
    } finally {
      j() && (a.value = !1);
    }
  }
  async function lr(N, j) {
    const X = Ae;
    if (!K.active || a.value || !X || !$e?.hasMoreBefore) return null;
    const re = K.begin("history");
    i.value = !0, p.value = f.value = null;
    try {
      let ue = $e, ye = m.value, xe = 0;
      for (; ue.hasMoreBefore && xe < 3; ) {
        const Se = await e.readHistoryBefore(X, ue, ni);
        if (!re() || j && !j()) return null;
        if (Se.startIndex >= ue.startIndex || (ue = Se, xe++, ye = fi(ye, Fr(ue.messages, ue.startIndex)), N ? Ur(N, ye) : ye.length - m.value.length >= 5)) break;
      }
      return $e = ue, me += xe, o.value = ue.hasMoreBefore, m.value = Tr(ye), Qe(Wt.value), J.manifests.clear(), T.value = Jo(ye, _e)?.id ?? null, re;
    } catch (ue) {
      return re() && (!j || j()) && Rt(ue), null;
    } finally {
      re() && (i.value = !1);
    }
  }
  async function ma() {
    if (i.value) return;
    const N = await lr();
    if (!N || !N()) return;
    const j = w.value ?? T.value;
    j && await qt(j);
  }
  async function dl(N, j) {
    const X = Z(N);
    if (X.kind !== "not_loaded") return X;
    const re = await lr(N, j);
    if (!j()) return { kind: "unavailable" };
    if (re?.() && R.value?.id === N.id) {
      const ue = await Be(N, j);
      if (!j()) return { kind: "unavailable" };
      I.value = ue;
    }
    return Z(N);
  }
  async function ar(N = w.value) {
    const j = hs(m.value, N);
    if (!j || !K.active) return { kind: "unavailable" };
    const X = Z(j);
    return X.kind !== "not_loaded" ? X : dl(j, bt());
  }
  async function ga() {
    d.value = !1, b.value === "diff" && (b.value = "rendered"), T.value ? await qt(T.value) : await Cn({ jumpToLatest: !0 });
  }
  function ir() {
    d.value = !1;
  }
  async function fl() {
    K.active && (s.value = !0, await Cn());
  }
  function pl() {
    s.value = !1;
  }
  async function Qn() {
    s.value ? pl() : await fl();
  }
  const va = e.subscribeHostEvents({
    onChatChanged: () => {
      K.active && (Te(), s.value ? Cn({ jumpToLatest: !0 }) : Xn());
    },
    onGenerationStarted: () => {
      Xn();
    },
    onGenerationEnded: () => {
      is();
    },
    onMessageUpdated: () => {
      is();
    }
  });
  function ba() {
    K.active && (K.dispose(), s.value = !1, va(), Te());
  }
  return {
    chatEpoch: n,
    isOpen: s,
    hostAvailable: r,
    hasChat: l,
    loading: a,
    loadingEarlier: i,
    hasMoreHistory: o,
    isAgentRunning: u,
    hasNewVersionNotice: d,
    globalError: p,
    refreshError: f,
    workspaceAvailability: W,
    parentResolution: V,
    loadParentVersion: ar,
    toastMessage: x,
    viewMode: b,
    diffLayout: g,
    mobileTab: E,
    onlyChangedFiles: _,
    showToc: k,
    floors: m,
    allVersions: Wt,
    selectedVersionId: w,
    selectedVersion: R,
    selectedParentVersion: $,
    latestStableVersionId: T,
    hasColdSwipesAny: O,
    compareBaseId: S,
    compareTargetId: M,
    compareBaseVersion: L,
    compareTargetVersion: U,
    currentManifest: I,
    manifestLoading: oe,
    fileTree: F,
    selectedFilePath: le,
    activeFile: he,
    diffState: se,
    open: fl,
    close: pl,
    toggle: Qn,
    refresh: Cn,
    loadEarlierFloors: ma,
    selectVersion: qt,
    selectFile: $s,
    setViewMode: Ls,
    setDiffLayout: rl,
    setOnlyChangedFiles: ll,
    toggleToc: al,
    compareWithParent: rr,
    setComparePair: as,
    swapCompareVersions: Zt,
    exitCompareMode: Tn,
    forceComputeDiff: Yn,
    openManualPath: il,
    navigateInternalLink: ol,
    switchToLatestVersion: ga,
    dismissNewVersionNotice: ir,
    renderChunkHtml: cl,
    showToast: H,
    dispose: ba
  };
}
const gu = "tt-persist-reader-root", vu = "tt-persist-reader-settings-root", bu = "tt-persist-reader-wand-item", o2 = 50;
let Ss = null, _i = null, Xt = null, kn = null, Bn = null, Hr = null, Gs = null, Ys = null, Xs = null, Rs = null, zr = null, Kr = !1, zs = null, Ks = 0, Vr = null, Wr = null;
function c2() {
  return document.readyState !== "loading" ? Promise.resolve() : new Promise((e) => {
    document.addEventListener("DOMContentLoaded", () => e(), { once: !0 });
  });
}
function u2(e, t) {
  const n = document.getElementById("extensionsMenu");
  if (!n) return !1;
  if (Bn && Bn.isConnected && Bn.parentElement === n)
    return !0;
  Bn?.remove(), document.getElementById(bu)?.remove();
  const s = document.createElement("div");
  s.id = bu, s.className = "list-group-item flex-container flexGap5 interactable", s.setAttribute("role", "button"), s.setAttribute("tabindex", "0");
  const r = document.createElement("div");
  r.className = "fa-fw fa-solid fa-book-open extensionsMenuExtensionButton";
  const l = document.createElement("span");
  l.textContent = t.t("app.menuLabel"), s.append(r, l);
  const a = () => {
    const i = document.getElementById("extensionsMenuButton");
    n.style.display !== "none" && i && getComputedStyle(n).display !== "none" && i.click(), e.open();
  };
  return s.addEventListener("click", a), s.addEventListener("keydown", (i) => {
    (i.key === "Enter" || i.key === " ") && (i.preventDefault(), a());
  }), n.appendChild(s), Bn = s, !0;
}
function d2(e, t, n, s) {
  const r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
  if (!r) return !1;
  if (Xt && kn && kn.isConnected && kn.parentElement === r)
    return !0;
  if (Xt) {
    try {
      Xt.unmount();
    } catch {
    }
    Xt = null;
  }
  kn?.remove(), kn = null, document.getElementById(vu)?.remove();
  const l = document.createElement("div");
  return l.id = vu, l.className = "extension_container", r.appendChild(l), kn = l, Xt = Ed(eC, {
    controller: e,
    settings: t
  }), Xt.provide(Ui, n), s && Xt.provide(tl, s), Xt.mount(l), !0;
}
function f2() {
  const e = !Bn || !Bn.isConnected, t = !Xt || !kn || !kn.isConnected;
  return e || t;
}
function xi() {
  !Kr || !Ys || !Rs || !zr || (u2(Ys, zr), d2(Ys, Rs, zr, Xs?.ui ?? null));
}
function p2() {
  if (Hr?.disconnect(), Hr = null, typeof MutationObserver > "u" || !document.body) return;
  const e = new MutationObserver(() => {
    f2() && Gs === null && (Gs = setTimeout(() => {
      Gs = null, xi();
    }, o2));
  });
  e.observe(document.body, { childList: !0, subtree: !0 }), Hr = e;
}
function Cf() {
  Vr && (window.removeEventListener("pagehide", Vr), Vr = null), Wr && (window.removeEventListener("pageshow", Wr), Wr = null);
}
function yu() {
  if (Ks += 1, Kr = !1, zs = null, Cf(), Gs !== null && (clearTimeout(Gs), Gs = null), Hr?.disconnect(), Hr = null, Bn?.remove(), Bn = null, Xt) {
    try {
      Xt.unmount();
    } catch {
    }
    Xt = null;
  }
  if (kn?.remove(), kn = null, Ss) {
    try {
      Ss.unmount();
    } catch {
    }
    Ss = null;
  }
  if (_i?.remove(), _i = null, Xs?.dispose(), Xs = null, Ys?.dispose(), Ys = null, Rs) {
    const e = Rs;
    Rs = null, e.dispose();
  }
  zr = null, delete window.__TT_PERSIST_READER__;
}
async function Ef() {
  if (Kr) return;
  if (zs) return zs;
  const e = Ks, n = (async () => {
    try {
      if (await c2(), e !== Ks || (await KC(), e !== Ks)) return;
      const s = qC(), r = xm(() => s.getExtensionStore());
      if (await r.load(), e !== Ks) return;
      const l = Bi(), a = i2(s, r), i = n2({
        host: s,
        readerController: a
      });
      Ys = a, Xs = i, Rs = r, zr = l, document.getElementById(gu)?.remove();
      const o = document.createElement("div");
      o.id = gu, document.body.appendChild(o), _i = o, Ss = Ed(mT, {
        controller: a,
        settings: r,
        host: s
      }), Ss.provide(Ui, l), Ss.provide(tl, i.ui), Ss.mount(o), Kr = !0, xi(), p2(), window.__TT_PERSIST_READER__ = {
        open: () => a.open(),
        openRecall: () => i.ui.openConsole(),
        close: () => a.close(),
        toggle: () => a.toggle()
      }, Cf(), Vr = (u) => {
        Rs?.flush(), Xs?.flush(), u.persisted || yu();
      }, Wr = (u) => {
        u.persisted && (Kr ? (xi(), Xs?.ensureHostBindings()) : Ef());
      }, window.addEventListener("pagehide", Vr), window.addEventListener("pageshow", Wr);
      try {
        await i.initialize();
      } catch (u) {
        console.warn("[Persist Reader] Failed to initialize recall subsystem:", u);
      }
    } catch (s) {
      console.error("[Persist Reader] Failed to initialize extension:", s), e === Ks && yu();
    } finally {
      zs === n && (zs = null);
    }
  })();
  return zs = n, n;
}
Ef();
export {
  Ef as bootstrap,
  yu as dispose
};
//# sourceMappingURL=index.js.map
