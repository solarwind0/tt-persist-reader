/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function oo(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ot = {}, Ar = [], Or = () => {
}, td = () => !1, Ta = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ca = (e) => e.startsWith("onUpdate:"), rn = Object.assign, nd = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, wp = Object.prototype.hasOwnProperty, Je = (e, t) => wp.call(e, t), Ke = Array.isArray, gr = (e) => qr(e) === "[object Map]", ys = (e) => qr(e) === "[object Set]", nc = (e) => qr(e) === "[object Date]", xp = (e) => qr(e) === "[object RegExp]", et = (e) => typeof e == "function", mt = (e) => typeof e == "string", On = (e) => typeof e == "symbol", ct = (e) => e !== null && typeof e == "object", rd = (e) => (ct(e) || et(e)) && et(e.then) && et(e.catch), sd = Object.prototype.toString, qr = (e) => sd.call(e), kp = (e) => qr(e).slice(8, -1), ld = (e) => qr(e) === "[object Object]", co = (e) => mt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, el = /* @__PURE__ */ oo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), _p = 1e4, Ea = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((r) => {
    const s = t[r];
    return s !== void 0 ? s : (++n > _p && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r));
  });
}, Sp = /-\w/g, Wt = /* @__PURE__ */ Ea((e) => e.replace(Sp, (t) => t.slice(1).toUpperCase())), Tp = /\B([A-Z])/g, br = /* @__PURE__ */ Ea(
  (e) => e.replace(Tp, "-$1").toLowerCase()
), Ra = /* @__PURE__ */ Ea((e) => e.charAt(0).toUpperCase() + e.slice(1)), Za = /* @__PURE__ */ Ea((e) => e ? `on${Ra(e)}` : ""), $n = (e, t) => !Object.is(e, t), fs = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, ad = (e, t, n, r = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, uo = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let rc;
const Ia = () => rc || (rc = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function $t(e) {
  if (Ke(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n], s = mt(r) ? Ip(r) : $t(r);
      if (s)
        for (const l in s)
          t[l] = s[l];
    }
    return t;
  } else if (mt(e) || ct(e))
    return e;
}
const Cp = /;(?![^(]*\))/g, Ep = /:([^]+)/, Rp = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Ip(e) {
  const t = {};
  return e.replace(Rp, (n) => n.startsWith("/*") ? "" : n).split(Cp).forEach((n) => {
    if (n) {
      const r = n.split(Ep);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function Ee(e) {
  let t = "";
  if (mt(e))
    t = e;
  else if (Ke(e))
    for (let n = 0; n < e.length; n++) {
      const r = Ee(e[n]);
      r && (t += r + " ");
    }
  else if (ct(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Mp = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Ap = /* @__PURE__ */ oo(Mp);
function id(e) {
  return !!e || e === "";
}
function Lp(e, t, n) {
  if (e.length !== t.length) return !1;
  let r = !0;
  for (let s = 0; r && s < e.length; s++)
    r = ks(e[s], t[s], n);
  return r;
}
function sc(e, t, n) {
  if (e.size !== t.size) return !1;
  const r = Array.from(t), s = new Uint8Array(r.length);
  for (const l of e) {
    let a = -1;
    for (let i = 0; i < r.length; i++)
      if (!s[i] && ks(l, r[i], n)) {
        a = i;
        break;
      }
    if (a < 0) return !1;
    s[a] = 1;
  }
  return !0;
}
function $p(e, t, n) {
  let r = gr(e), s = gr(t);
  if (r || s || (r = ys(e), s = ys(t), r || s))
    return r && s ? sc(e, t, n) : !1;
  const l = Object.keys(e).length, a = Object.keys(t).length;
  if (l !== a)
    return !1;
  for (const i in e) {
    const o = Je(e, i), u = Je(t, i);
    if (o && !u || !o && u || !ks(e[i], t[i], n))
      return !1;
  }
  return ac(e) === ac(t);
}
function lc(e, t, n, r) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, l] = n;
  if (s.has(e) || l.has(t))
    return s.get(e) === t && l.get(t) === e;
  s.set(e, t), l.set(t, e);
  const a = r(e, t, n);
  return s.delete(e), l.delete(t), a;
}
function ks(e, t, n) {
  if (e === t) return !0;
  let r = nc(e), s = nc(t);
  return r || s ? r && s ? e.getTime() === t.getTime() : !1 : (r = On(e), s = On(t), r || s ? e === t : (r = Ke(e), s = Ke(t), r || s ? r && s ? lc(e, t, n, Lp) : !1 : (r = ct(e), s = ct(t), r || s ? !r || !s ? !1 : lc(e, t, n, $p) : String(e) === String(t))));
}
function od(e, t) {
  return e.findIndex((n) => ks(n, t));
}
function ac(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? qr(e) : String(e);
}
const cd = (e) => !!(e && e.__v_isRef === !0), h = (e) => mt(e) ? e : e == null ? "" : Ke(e) || ct(e) && (e.toString === sd || !et(e.toString)) ? cd(e) ? h(e.value) : JSON.stringify(e, ud, 2) : String(e), ud = (e, t) => cd(t) ? ud(e, t.value) : gr(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [r, s], l) => (n[ei(r, l) + " =>"] = s, n),
    {}
  )
} : ys(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ei(n))
} : On(t) ? ei(t) : ct(t) && !Ke(t) && !ld(t) ? String(t) : t, ei = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    On(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let bt;
class dd {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && bt && (bt.active ? (this.parent = bt, this.index = (bt.scopes || (bt.scopes = [])).push(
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
        const r = this.scopes.slice();
        for (t = 0, n = r.length; t < n; t++)
          r[t].pause();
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
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].resume();
      }
      const r = this.effects.slice();
      for (t = 0, n = r.length; t < n; t++)
        r[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = bt;
      try {
        return bt = this, t();
      } finally {
        bt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = bt, bt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (bt === this)
        bt = this.prevScope;
      else {
        let t = bt;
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
      let n, r;
      for (n = 0, r = this.effects.length; n < r; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, r = this.cleanups.length; n < r; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const s = this.scopes.slice();
        for (n = 0, r = s.length; n < r; n++)
          s[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function fd() {
  return bt;
}
function Pp(e, t = !1) {
  bt && (bt.active ? bt.cleanups.push(e) : e());
}
let lt;
const ti = /* @__PURE__ */ new WeakSet();
class pd {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, bt && (bt.active ? bt.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ti.has(this) && (ti.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || md(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ic(this), gd(this);
    const t = lt, n = bn;
    lt = this, bn = !0;
    try {
      return this.fn();
    } finally {
      vd(this), lt = t, bn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ho(t);
      this.deps = this.depsTail = void 0, ic(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ti.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ui(this) && this.run();
  }
  get dirty() {
    return Ui(this);
  }
}
let hd = 0, tl, nl;
function md(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = nl, nl = e;
    return;
  }
  e.next = tl, tl = e;
}
function fo() {
  hd++;
}
function po() {
  if (--hd > 0)
    return;
  if (nl) {
    let t = nl;
    for (nl = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; tl; ) {
    let t = tl;
    for (tl = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (r) {
          e || (e = r);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function gd(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function vd(e) {
  let t, n = e.depsTail, r = n;
  for (; r; ) {
    const s = r.prevDep;
    r.version === -1 ? (r === n && (n = s), ho(r), Op(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = s;
  }
  e.deps = t, e.depsTail = n;
}
function Ui(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (bd(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function bd(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === gl) || (e.globalVersion = gl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ui(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = lt, r = bn;
  lt = e, bn = !0;
  try {
    gd(e);
    const s = e.fn(e._value);
    (t.version === 0 || $n(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    lt = n, bn = r, vd(e), e.flags &= -3;
  }
}
function ho(e, t = !1) {
  const { dep: n, prevSub: r, nextSub: s } = e;
  if (r && (r.nextSub = s, e.prevSub = void 0), s && (s.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let l = n.computed.deps; l; l = l.nextDep)
      ho(l, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Op(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let bn = !0;
const yd = [];
function tr() {
  yd.push(bn), bn = !1;
}
function nr() {
  const e = yd.pop();
  bn = e === void 0 ? !0 : e;
}
function ic(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = lt;
    lt = void 0;
    try {
      t();
    } finally {
      lt = n;
    }
  }
}
let gl = 0;
class Dp {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class mo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!lt || !bn || lt === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== lt)
      n = this.activeLink = new Dp(lt, this), lt.deps ? (n.prevDep = lt.depsTail, lt.depsTail.nextDep = n, lt.depsTail = n) : lt.deps = lt.depsTail = n, wd(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = lt.depsTail, n.nextDep = void 0, lt.depsTail.nextDep = n, lt.depsTail = n, lt.deps === n && (lt.deps = r);
    }
    return n;
  }
  trigger(t) {
    this.version++, gl++, this.notify(t);
  }
  notify(t) {
    fo();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      po();
    }
  }
}
function wd(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let r = t.deps; r; r = r.nextDep)
        wd(r);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Bi = /* @__PURE__ */ new WeakMap(), Dr = /* @__PURE__ */ Symbol(
  ""
), Hi = /* @__PURE__ */ Symbol(
  ""
), ws = /* @__PURE__ */ Symbol(
  ""
);
function Tt(e, t, n) {
  if (bn && lt) {
    let r = Bi.get(e);
    r || Bi.set(e, r = /* @__PURE__ */ new Map());
    let s = r.get(n);
    s || (r.set(n, s = new mo()), s.map = r, s.key = n), s.track();
  }
}
function Yn(e, t, n, r, s, l) {
  const a = Bi.get(e);
  if (!a) {
    gl++;
    return;
  }
  const i = (o) => {
    o && o.trigger();
  };
  if (fo(), t === "clear")
    a.forEach(i);
  else {
    const o = Ke(e), u = o && co(n);
    if (o && n === "length") {
      const d = Number(r);
      a.forEach((v, m) => {
        (m === "length" || m === ws || !On(m) && m >= d) && i(v);
      });
    } else
      switch ((n !== void 0 || a.has(void 0)) && i(a.get(n)), u && i(a.get(ws)), t) {
        case "add":
          o ? u && i(a.get("length")) : (i(a.get(Dr)), gr(e) && i(a.get(Hi)));
          break;
        case "delete":
          o || (i(a.get(Dr)), gr(e) && i(a.get(Hi)));
          break;
        case "set":
          gr(e) && i(a.get(Dr));
          break;
      }
  }
  po();
}
function Zr(e) {
  const t = /* @__PURE__ */ Xe(e);
  return t === e || (Tt(t, "iterate", ws), /* @__PURE__ */ nn(e)) ? t : /* @__PURE__ */ yn(e) ? /* @__PURE__ */ er(e) ? t.map((n) => vr(sn(n))) : t.map(vr) : t.map(sn);
}
function Ma(e) {
  return Tt(e = /* @__PURE__ */ Xe(e), "iterate", ws), e;
}
const Np = (e) => vr(sn(e));
function Wn(e) {
  return /* @__PURE__ */ yn(e) ? /* @__PURE__ */ er(e) ? Np : vr : sn;
}
const Fp = {
  __proto__: null,
  [Symbol.iterator]() {
    return ni(this, Symbol.iterator, Wn(this));
  },
  concat(...e) {
    return Zr(this).concat(
      ...e.map((t) => Ke(t) ? Zr(t) : t)
    );
  },
  entries() {
    const e = Wn(this);
    return ni(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return Bn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Bn(
      this,
      "filter",
      e,
      t,
      (n) => n.map(Wn(this)),
      arguments
    );
  },
  find(e, t) {
    return Bn(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => Wn(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return Bn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Bn(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => Wn(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Bn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Bn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ri(this, "includes", e);
  },
  indexOf(...e) {
    return ri(this, "indexOf", e);
  },
  join(e) {
    return Zr(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ri(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Bn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ns(this, "pop");
  },
  push(...e) {
    return Ns(this, "push", e);
  },
  reduce(e, ...t) {
    return cc(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return cc(this, "reduceRight", e, t);
  },
  shift() {
    return Ns(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Bn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ns(this, "splice", e);
  },
  toReversed() {
    return Zr(this).toReversed();
  },
  toSorted(e) {
    return Zr(this).toSorted(e);
  },
  toSpliced(...e) {
    return Zr(this).toSpliced(...e);
  },
  unshift(...e) {
    return Ns(this, "unshift", e);
  },
  values() {
    return ni(this, "values", Wn(this));
  }
};
function ni(e, t, n) {
  const r = Ma(e), s = r[t], l = s.call(r);
  if (r !== e && !/* @__PURE__ */ nn(e)) {
    if (l[Symbol.toStringTag] === "Array Iterator") {
      const a = Object.create(Object.getPrototypeOf(l));
      return a.next = () => oc(l.next(), n), s !== xd[t] && Object.defineProperties(a, {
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
    l._next = l.next, l.next = () => oc(l._next(), n);
  }
  return l;
}
function oc(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const xd = Array.prototype;
function Bn(e, t, n, r, s, l) {
  const a = Ma(e), i = a !== e && !/* @__PURE__ */ nn(e), o = a[t];
  if (o !== xd[t]) {
    const v = o.apply(e, l);
    return i ? sn(v) : v;
  }
  let u = n;
  if (a !== e)
    if (i) {
      const v = Wn(e);
      u = function(m, x) {
        return n.call(this, v(m), x, e);
      };
    } else n.length > 2 && (u = function(v, m) {
      return n.call(this, v, m, e);
    });
  const d = o.call(a, u, r);
  return i && s ? s(d) : d;
}
function cc(e, t, n, r) {
  const s = Ma(e), l = s !== e && !/* @__PURE__ */ nn(e);
  let a = n, i = !1;
  if (s !== e)
    if (l) {
      const u = Wn(e);
      i = r.length === 0, a = function(d, v, m) {
        return i && (i = !1, d = u(d)), n.call(this, d, u(v), m, e);
      };
    } else n.length > 3 && (a = function(u, d, v) {
      return n.call(this, u, d, v, e);
    });
  const o = s[t](a, ...r);
  return i ? Wn(e)(o) : o;
}
function ri(e, t, n) {
  const r = /* @__PURE__ */ Xe(e);
  Tt(r, "iterate", ws);
  const s = r[t](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ bo(n[0]) ? (n[0] = /* @__PURE__ */ Xe(n[0]), r[t](...n)) : s;
}
function Ns(e, t, n = []) {
  tr(), fo();
  const r = (/* @__PURE__ */ Xe(e))[t].apply(e, n);
  return po(), nr(), r;
}
const Up = /* @__PURE__ */ oo("__proto__,__v_isRef,__isVue"), kd = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(On)
);
function Bp(e) {
  On(e) || (e = String(e));
  const t = /* @__PURE__ */ Xe(this);
  return Tt(t, "has", e), t.hasOwnProperty(e);
}
class _d {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, r) {
    if (n === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, l = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return l;
    if (n === "__v_raw")
      return r === (s ? l ? Qp : Ed : l ? Cd : Td).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
    const a = Ke(t);
    if (!s) {
      let o;
      if (a && (o = Fp[n]))
        return o;
      if (n === "hasOwnProperty")
        return Bp;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Pt(t) ? t : r
    );
    if ((On(n) ? kd.has(n) : Up(n)) || (s || Tt(t, "get", n), l))
      return i;
    if (/* @__PURE__ */ Pt(i)) {
      const o = a && co(n) ? i : i.value;
      return s && ct(o) ? /* @__PURE__ */ Ki(o) : o;
    }
    return ct(i) ? s ? /* @__PURE__ */ Ki(i) : /* @__PURE__ */ _l(i) : i;
  }
}
class Sd extends _d {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, r, s) {
    let l = t[n];
    const a = Ke(t) && co(n);
    if (!this._isShallow) {
      const u = /* @__PURE__ */ yn(l);
      if (!/* @__PURE__ */ nn(r) && !/* @__PURE__ */ yn(r) && (l = /* @__PURE__ */ Xe(l), r = /* @__PURE__ */ Xe(r)), !a && /* @__PURE__ */ Pt(l) && !/* @__PURE__ */ Pt(r))
        return u || (l.value = r), !0;
    }
    const i = a ? Number(n) < t.length : Je(t, n), o = Reflect.set(
      t,
      n,
      r,
      /* @__PURE__ */ Pt(t) ? t : s
    );
    return t === /* @__PURE__ */ Xe(s) && o && (i ? $n(r, l) && Yn(t, "set", n, r) : Yn(t, "add", n, r)), o;
  }
  deleteProperty(t, n) {
    const r = Je(t, n);
    t[n];
    const s = Reflect.deleteProperty(t, n);
    return s && r && Yn(t, "delete", n, void 0), s;
  }
  has(t, n) {
    const r = Reflect.has(t, n);
    return (!On(n) || !kd.has(n)) && Tt(t, "has", n), r;
  }
  ownKeys(t) {
    return Tt(
      t,
      "iterate",
      Ke(t) ? "length" : Dr
    ), Reflect.ownKeys(t);
  }
}
class Hp extends _d {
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
const zp = /* @__PURE__ */ new Sd(), Kp = /* @__PURE__ */ new Hp(), qp = /* @__PURE__ */ new Sd(!0);
const zi = (e) => e, Ul = (e) => Reflect.getPrototypeOf(e);
function Wp(e, t, n) {
  return function(...r) {
    const s = this.__v_raw, l = /* @__PURE__ */ Xe(s), a = gr(l), i = e === "entries" || e === Symbol.iterator && a, o = e === "keys" && a, u = s[e](...r), d = n ? zi : t ? vr : sn;
    return !t && Tt(
      l,
      "iterate",
      o ? Hi : Dr
    ), rn(
      // inheriting all iterator properties
      Object.create(u),
      {
        // iterator protocol
        next() {
          const { value: v, done: m } = u.next();
          return m ? { value: v, done: m } : {
            value: i ? [d(v[0]), d(v[1])] : d(v),
            done: m
          };
        }
      }
    );
  };
}
function Bl(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Vp(e, t) {
  const n = {
    get(s) {
      const l = this.__v_raw, a = /* @__PURE__ */ Xe(l), i = /* @__PURE__ */ Xe(s);
      e || ($n(s, i) && Tt(a, "get", s), Tt(a, "get", i));
      const { has: o } = Ul(a), u = t ? zi : e ? vr : sn;
      if (o.call(a, s))
        return u(l.get(s));
      if (o.call(a, i))
        return u(l.get(i));
      l !== a && l.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && Tt(/* @__PURE__ */ Xe(s), "iterate", Dr), s.size;
    },
    has(s) {
      const l = this.__v_raw, a = /* @__PURE__ */ Xe(l), i = /* @__PURE__ */ Xe(s);
      return e || ($n(s, i) && Tt(a, "has", s), Tt(a, "has", i)), s === i ? l.has(s) : l.has(s) || l.has(i);
    },
    forEach(s, l) {
      const a = this, i = a.__v_raw, o = /* @__PURE__ */ Xe(i), u = t ? zi : e ? vr : sn;
      return !e && Tt(o, "iterate", Dr), i.forEach((d, v) => s.call(l, u(d), u(v), a));
    }
  };
  return rn(
    n,
    e ? {
      add: Bl("add"),
      set: Bl("set"),
      delete: Bl("delete"),
      clear: Bl("clear")
    } : {
      add(s) {
        const l = /* @__PURE__ */ Xe(this), a = Ul(l), i = /* @__PURE__ */ Xe(s), o = !t && !/* @__PURE__ */ nn(s) && !/* @__PURE__ */ yn(s) ? i : s;
        return a.has.call(l, o) || $n(s, o) && a.has.call(l, s) || $n(i, o) && a.has.call(l, i) || (l.add(o), Yn(l, "add", o, o)), this;
      },
      set(s, l) {
        !t && !/* @__PURE__ */ nn(l) && !/* @__PURE__ */ yn(l) && (l = /* @__PURE__ */ Xe(l));
        const a = /* @__PURE__ */ Xe(this), { has: i, get: o } = Ul(a);
        let u = i.call(a, s);
        u || (s = /* @__PURE__ */ Xe(s), u = i.call(a, s));
        const d = o.call(a, s);
        return a.set(s, l), u ? $n(l, d) && Yn(a, "set", s, l) : Yn(a, "add", s, l), this;
      },
      delete(s) {
        const l = /* @__PURE__ */ Xe(this), { has: a, get: i } = Ul(l);
        let o = a.call(l, s);
        o || (s = /* @__PURE__ */ Xe(s), o = a.call(l, s)), i && i.call(l, s);
        const u = l.delete(s);
        return o && Yn(l, "delete", s, void 0), u;
      },
      clear() {
        const s = /* @__PURE__ */ Xe(this), l = s.size !== 0, a = s.clear();
        return l && Yn(
          s,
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
  ].forEach((s) => {
    n[s] = Wp(s, e, t);
  }), n;
}
function go(e, t) {
  const n = Vp(e, t);
  return (r, s, l) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_isShallow" ? t : s === "__v_raw" ? r : Reflect.get(
    Je(n, s) && s in r ? n : r,
    s,
    l
  );
}
const jp = {
  get: /* @__PURE__ */ go(!1, !1)
}, Gp = {
  get: /* @__PURE__ */ go(!1, !0)
}, Yp = {
  get: /* @__PURE__ */ go(!0, !1)
};
const Td = /* @__PURE__ */ new WeakMap(), Cd = /* @__PURE__ */ new WeakMap(), Ed = /* @__PURE__ */ new WeakMap(), Qp = /* @__PURE__ */ new WeakMap();
function Xp(e) {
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
function _l(e) {
  return /* @__PURE__ */ yn(e) ? e : vo(
    e,
    !1,
    zp,
    jp,
    Td
  );
}
// @__NO_SIDE_EFFECTS__
function Jp(e) {
  return vo(
    e,
    !1,
    qp,
    Gp,
    Cd
  );
}
// @__NO_SIDE_EFFECTS__
function Ki(e) {
  return vo(
    e,
    !0,
    Kp,
    Yp,
    Ed
  );
}
function vo(e, t, n, r, s) {
  if (!ct(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const l = s.get(e);
  if (l)
    return l;
  const a = Xp(kp(e));
  if (a === 0)
    return e;
  const i = new Proxy(
    e,
    a === 2 ? r : n
  );
  return s.set(e, i), i;
}
// @__NO_SIDE_EFFECTS__
function er(e) {
  return /* @__PURE__ */ yn(e) ? /* @__PURE__ */ er(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function yn(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function nn(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function bo(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Xe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ Xe(t) : e;
}
function Gs(e) {
  return !Je(e, "__v_skip") && Object.isExtensible(e) && ad(e, "__v_skip", !0), e;
}
const sn = (e) => ct(e) ? /* @__PURE__ */ _l(e) : e, vr = (e) => ct(e) ? /* @__PURE__ */ Ki(e) : e;
// @__NO_SIDE_EFFECTS__
function Pt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ce(e) {
  return Rd(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Kn(e) {
  return Rd(e, !0);
}
function Rd(e, t) {
  return /* @__PURE__ */ Pt(e) ? e : new Zp(e, t);
}
class Zp {
  constructor(t, n) {
    this.dep = new mo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ Xe(t), this._value = n ? t : sn(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ nn(t) || /* @__PURE__ */ yn(t);
    t = r ? t : /* @__PURE__ */ Xe(t), $n(t, n) && (this._rawValue = t, this._value = r ? t : sn(t), this.dep.trigger());
  }
}
function f(e) {
  return /* @__PURE__ */ Pt(e) ? e.value : e;
}
const eh = {
  get: (e, t, n) => t === "__v_raw" ? e : f(Reflect.get(e, t, n)),
  set: (e, t, n, r) => {
    const s = e[t];
    return /* @__PURE__ */ Pt(s) && !/* @__PURE__ */ Pt(n) ? (s.value = n, !0) : Reflect.set(e, t, n, r);
  }
};
function Id(e) {
  return /* @__PURE__ */ er(e) ? e : new Proxy(e, eh);
}
class th {
  constructor(t, n, r) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new mo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = gl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    lt !== this)
      return md(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return bd(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function nh(e, t, n = !1) {
  let r, s;
  return et(e) ? r = e : (r = e.get, s = e.set), new th(r, s, n);
}
const Hl = {}, aa = /* @__PURE__ */ new WeakMap();
let Ir;
function rh(e, t = !1, n = Ir) {
  if (n) {
    let r = aa.get(n);
    r || aa.set(n, r = []), r.push(e);
  }
}
function sh(e, t, n = ot) {
  const { immediate: r, deep: s, once: l, scheduler: a, augmentJob: i, call: o, onStop: u } = n, d = (k) => s ? k : /* @__PURE__ */ nn(k) || s === !1 || s === 0 ? Rn(k, 1) : Rn(k);
  let v, m, x, y, C = !1, L = !1;
  if (/* @__PURE__ */ Pt(e) ? (m = () => e.value, C = /* @__PURE__ */ nn(e)) : /* @__PURE__ */ er(e) ? (m = () => d(e), C = !0) : Ke(e) ? (L = !0, C = e.some((k) => /* @__PURE__ */ er(k) || /* @__PURE__ */ nn(k)), m = () => e.map((k) => {
    if (/* @__PURE__ */ Pt(k))
      return k.value;
    if (/* @__PURE__ */ er(k))
      return d(k);
    if (et(k))
      return o ? o(k, 2) : k();
  })) : et(e) ? t ? m = o ? () => o(e, 2) : e : m = () => {
    if (x) {
      tr();
      try {
        x();
      } finally {
        nr();
      }
    }
    const k = Ir;
    Ir = v;
    try {
      return o ? o(e, 3, [y]) : e(y);
    } finally {
      Ir = k;
    }
  } : m = Or, t && s) {
    const k = m, A = s === !0 ? 1 / 0 : s;
    m = () => Rn(k(), L ? A + 1 : A);
  }
  const g = fd(), b = () => {
    v.stop(), g && g.active && nd(g.effects, v);
  };
  let p = !1;
  if (l && t) {
    const k = t;
    t = (...A) => {
      p = !0;
      try {
        return k(...A);
      } finally {
        b();
      }
    };
  }
  let _ = L ? new Array(e.length).fill(Hl) : Hl;
  const S = (k) => {
    if (!(p || !(v.flags & 1) || !v.dirty && !k))
      if (t) {
        const A = v.run();
        if (k || s || C || (L ? A.some((E, I) => $n(E, _[I])) : $n(A, _))) {
          const E = Ir;
          tr();
          try {
            x && x(), Ir = v;
            const I = [
              A,
              // pass undefined as the old value when it's changed for the first time
              _ === Hl ? void 0 : L && _[0] === Hl ? [] : _,
              y
            ];
            _ = A, o ? o(t, 3, I) : (
              // @ts-expect-error
              t(...I)
            );
          } finally {
            Ir = E, nr();
          }
        }
      } else
        v.run();
  };
  return i && i(S), v = new pd(m), v.scheduler = a ? () => a(S, !1) : S, y = (k) => rh(k, !1, v), x = v.onStop = () => {
    const k = aa.get(v);
    if (k) {
      if (o)
        o(k, 4);
      else
        for (const A of k) A();
      aa.delete(v);
    }
  }, u && (v.onStop = () => {
    x(), u();
  }), t ? r ? S(!0) : _ = v.run() : a ? a(S.bind(null, !0), !0) : v.run(), b.pause = v.pause.bind(v), b.resume = v.resume.bind(v), b.stop = b, b;
}
function Rn(e, t = 1 / 0, n) {
  if (t <= 0 || !ct(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Pt(e))
    Rn(e.value, t, n);
  else if (Ke(e))
    if (/* @__PURE__ */ er(e) && !/* @__PURE__ */ yn(e) && !/* @__PURE__ */ nn(e)) {
      const r = /* @__PURE__ */ Xe(e);
      Tt(r, "iterate", ws);
      for (let s = 0; s < r.length; s++) {
        const l = r[s];
        Rn(/* @__PURE__ */ Pt(l) ? l : sn(l), t, n);
      }
    } else
      for (let r = 0; r < e.length; r++)
        Rn(e[r], t, n);
  else if (ys(e) || gr(e))
    e.forEach((r) => {
      Rn(r, t, n);
    });
  else if (ld(e)) {
    for (const s in e)
      Rn(e[s], t, n);
    const r = /* @__PURE__ */ Xe(e);
    for (const s of Object.getOwnPropertySymbols(r))
      Object.prototype.propertyIsEnumerable.call(r, s) && Rn(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Sl(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (s) {
    Aa(s, t, n);
  }
}
function Dn(e, t, n, r) {
  if (et(e)) {
    const s = Sl(e, t, n, r);
    return s && rd(s) && s.catch((l) => {
      Aa(l, t, n, void 0, !0);
    }), s;
  }
  if (Ke(e)) {
    const s = [];
    for (let l = 0; l < e.length; l++)
      s.push(Dn(e[l], t, n, r));
    return s;
  }
}
function Aa(e, t, n, r = !0, s = !1) {
  const l = t ? t.vnode : null, { errorHandler: a, throwUnhandledErrorInProduction: i } = t && t.appContext.config || ot;
  if (t) {
    let o = t.parent;
    const u = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const v = o.ec;
      if (v && !o.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!s || o.scope.active)) {
        for (let m = 0; m < v.length; m++)
          if (v[m](e, u, d) === !1)
            return;
      }
      o = o.parent;
    }
    if (a) {
      tr(), Sl(a, null, 10, [
        e,
        u,
        d
      ]), nr();
      return;
    }
  }
  lh(e, n, l, r, i);
}
function lh(e, t, n, r = !0, s = !1) {
  if (s)
    throw e;
  console.error(e);
}
const Ht = [];
let gn = -1;
const In = [];
let pr = null, ls = 0;
const Md = /* @__PURE__ */ Promise.resolve();
let ia = null;
function as(e) {
  const t = ia || Md;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function ah(e) {
  let t = gn + 1, n = Ht.length;
  for (; t < n; ) {
    const r = t + n >>> 1, s = Ht[r], l = vl(s);
    l < e || l === e && s.flags & 2 ? t = r + 1 : n = r;
  }
  return t;
}
function yo(e) {
  if (!(e.flags & 1)) {
    const t = vl(e), n = Ht[Ht.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= vl(n) ? Ht.push(e) : Ht.splice(ah(t), 0, e), e.flags |= 1, Ad();
  }
}
function Ad() {
  ia || (ia = Md.then(Pd));
}
function ih(e) {
  if (!Ke(e))
    pr && e.id === -1 ? pr.splice(ls + 1, 0, e) : e.flags & 1 || (In.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      In.push(e[t]);
  Ad();
}
function Ld(e, t, n, r = gn + 1) {
  for (; r < Ht.length; r++) {
    const s = Ht[r];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid || t !== void 0 && !(s.id >= t))
        continue;
      Ht.splice(r, 1), r = e ? r - 1 : gn, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function $d(e, t, n = 0) {
  if (In.length) {
    let r = In, s = 0;
    if (t) {
      r = [];
      for (let a = 0; a < In.length; a++) {
        const i = In[a];
        (i.i !== void 0 ? !i.i || i.i.uid < n : t.has(i)) ? In[s++] = i : r.push(i);
      }
    }
    const l = [...new Set(r)].sort((a, i) => vl(a) - vl(i));
    if (In.length = s, pr) {
      for (let a = 0; a < l.length; a++)
        pr.push(l[a]);
      return;
    }
    for (pr = l, ls = 0; ls < pr.length; ls++) {
      const a = pr[ls];
      a.flags & 4 && (a.flags &= -2), a.flags & 8 || a(), a.flags &= -2;
    }
    pr = null, ls = 0;
  }
}
let si = !1;
function oh(e, t) {
  if (si) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(In);
  e(), si = !0;
  try {
    Ld(void 0, t), $d(void 0, n, t);
  } finally {
    si = !1;
  }
}
const vl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Pd(e) {
  try {
    for (gn = 0; gn < Ht.length; gn++) {
      const t = Ht[gn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Sl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; gn < Ht.length; gn++) {
      const t = Ht[gn];
      t && (t.flags &= -2);
    }
    gn = -1, Ht.length = 0, $d(), ia = null, (Ht.length || In.length) && Pd();
  }
}
let en = null, Od = null;
function oa(e) {
  const t = en;
  return en = e, Od = e && e.type.__scopeId || null, t;
}
function ch(e, t = en, n) {
  if (!t || e._n)
    return e;
  const r = (...s) => {
    r._d && gc(-1);
    const l = oa(t), a = Fr.length;
    let i;
    try {
      i = e(...s);
    } finally {
      for (let o = Fr.length; o > a; o--) Qd();
      oa(l), r._d && gc(1);
    }
    return i;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function Lt(e, t) {
  if (en === null)
    return e;
  const n = Na(en), r = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [l, a, i, o = ot] = t[s];
    l && (et(l) && (l = {
      mounted: l,
      updated: l
    }), l.deep && Rn(a), r.push({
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
function Sr(e, t, n, r) {
  let s = e;
  if (r === "beforeMount")
    e._mount = e;
  else if (r === "beforeUpdate") {
    const i = t && t._mount;
    i && (i._latest = e, e._mount = i);
  } else if (r === "mounted") {
    const i = e._latest;
    e._mount = e._latest = void 0, i && (s = i, i._mount = void 0);
  }
  const l = s.dirs, a = t && t.dirs;
  for (let i = 0; i < l.length; i++) {
    let o = l[i];
    a ? o.oldValue = a[i].value : r === "mounted" && o.oldValue !== void 0 && (o = rn({}, o, { oldValue: void 0 }));
    let u = o.dir[r];
    u && (tr(), Dn(u, n, 8, [
      e.el,
      o,
      s,
      t
    ]), nr());
  }
}
function uh(e, t) {
  if (jt) {
    let n = jt.provides;
    const r = jt.parent && jt.parent.provides;
    r === n && (n = jt.provides = Object.create(r)), n[e] = t;
  }
}
function yr(e, t, n = !1) {
  const r = ef();
  if (r || hs) {
    let s = hs ? hs._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && et(t) ? t.call(r && r.proxy) : t;
  }
}
const dh = /* @__PURE__ */ Symbol.for("v-scx"), fh = () => yr(dh);
function Kt(e, t, n) {
  return ph(e, t, n);
}
function ph(e, t, n = ot) {
  const { immediate: r, deep: s, flush: l, once: a } = n, i = rn({}, n), o = t && r || !t && l !== "post";
  let u;
  if (wl) {
    if (l === "sync") {
      const y = fh();
      u = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!o) {
      const y = () => {
      };
      return y.stop = Or, y.resume = Or, y.pause = Or, y;
    }
  }
  let d = jt, v;
  if (d && fd() !== d.scope)
    if (d.scope.active) {
      const y = d.scope.run(() => new dd());
      y.run(
        () => Pp(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              d = null, v && (v.i = null);
            })
          )
        )
      ), i.onStop = () => y.stop();
    } else
      d = null;
  i.call = (y, C, L) => Dn(y, d, C, L);
  let m = !1;
  l === "post" ? i.scheduler = (y) => {
    y.i = d, wt(y, d && d.suspense);
  } : l !== "sync" && (m = !0, i.scheduler = (y, C) => {
    C ? y() : yo(y);
  }), i.augmentJob = (y) => {
    v = y, t && (y.flags |= 4), m && (y.flags |= 2, d && (y.id = d.uid, y.i = d));
  };
  const x = sh(e, t, i);
  return wl && (u ? u.push(x) : o && x()), x;
}
const hh = /* @__PURE__ */ Symbol("_vte"), La = (e) => e.__isTeleport, li = /* @__PURE__ */ Symbol("_leaveCb");
function mh(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== dn) {
        t = n;
        break;
      }
  }
  return t;
}
function Dd(e) {
  if (!Nd(e))
    return La(e.type) && e.children ? mh(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && et(n.default))
      return n.default();
  }
}
function ps(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    ps(
      La(n.type) && Dd(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const r = n.isHydrating ? n.pendingBranch : n.activeBranch;
      r && ps(r, t.clone(r));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === pe && Ke(e.children)) {
    const n = Ud(e.children, !1);
    n && ps(n, t);
  }
}
function qi(e) {
  if (e.component)
    return qi(e.component.subTree);
  if (e.type === pe) {
    const t = Ke(e.children) && Ud(e.children, !1);
    return t ? qi(t) : void 0;
  }
  if (e.type !== dn)
    return e;
}
// @__NO_SIDE_EFFECTS__
function xt(e, t) {
  return et(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    rn({ name: e.name }, t, { setup: e })
  ) : e;
}
function gh(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function uc(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const ca = /* @__PURE__ */ new WeakMap();
function rl(e, t, n, r, s = !1) {
  if (Ke(e)) {
    e.forEach(
      (C, L) => rl(
        C,
        t && (Ke(t) ? t[L] : t),
        n,
        r,
        s
      )
    );
    return;
  }
  if (Nr(r) && !s) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && rl(e, t, n, r.component.subTree);
    return;
  }
  const l = r.shapeFlag & 4 ? Na(r.component) : r.el, a = s ? null : l, { i, r: o } = e, u = t && t.r, d = i.refs === ot ? i.refs = {} : i.refs, v = i.setupState, m = /* @__PURE__ */ Xe(v), x = v === ot ? td : (C) => uc(d, C) ? !1 : Je(m, C), y = (C, L) => !(L && uc(d, L));
  if (u != null && u !== o) {
    if (dc(t), mt(u))
      d[u] = null, x(u) && (v[u] = null);
    else if (/* @__PURE__ */ Pt(u)) {
      const C = t;
      y(u, C.k) && (u.value = null), C.k && (d[C.k] = null);
    }
  }
  if (et(o))
    Sl(o, i, 12, [a, d]);
  else {
    const C = mt(o), L = /* @__PURE__ */ Pt(o);
    if (C || L) {
      const g = () => {
        if (e.f) {
          const b = C ? x(o) ? v[o] : d[o] : y() || !e.k ? o.value : d[e.k];
          if (s)
            Ke(b) && nd(b, l);
          else if (Ke(b))
            b.includes(l) || b.push(l);
          else if (C)
            d[o] = [l], x(o) && (v[o] = d[o]);
          else {
            const p = [l];
            y(o, e.k) && (o.value = p), e.k && (d[e.k] = p);
          }
        } else C ? (d[o] = a, x(o) && (v[o] = a)) : L && (y(o, e.k) && (o.value = a), e.k && (d[e.k] = a));
      };
      if (a) {
        const b = () => {
          g(), ca.delete(e);
        };
        b.id = -1, ca.set(e, b), wt(b, n);
      } else
        dc(e), g();
    }
  }
}
function dc(e) {
  const t = ca.get(e);
  t && (t.flags |= 8, ca.delete(e));
}
Ia().requestIdleCallback;
Ia().cancelIdleCallback;
const Nr = (e) => !!e.type.__asyncLoader, Nd = (e) => e.type.__isKeepAlive, vh = {
  name: "KeepAlive",
  // Marker for special handling inside the renderer. We are not using a ===
  // check directly on KeepAlive in the renderer, because importing it directly
  // would prevent it from being tree-shaken.
  __isKeepAlive: !0,
  props: {
    include: [String, RegExp, Array],
    exclude: [String, RegExp, Array],
    max: [String, Number]
  },
  setup(e, { slots: t }) {
    const n = ef(), r = n.ctx;
    if (!r.renderer)
      return () => {
        const b = t.default && t.default();
        return b && b.length === 1 ? b[0] : b;
      };
    const s = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
    let a = null;
    const i = n.suspense, {
      renderer: {
        p: o,
        m: u,
        um: d,
        o: { createElement: v }
      }
    } = r, m = v("div");
    r.activate = (b, p, _, S, k) => {
      const A = b.component;
      u(b, p, _, 0, i), o(
        A.vnode,
        b,
        p,
        _,
        A,
        i,
        S,
        b.slotScopeIds,
        k
      ), wt(() => {
        A.isDeactivated = !1, A.a && fs(A.a);
        const E = b.props && b.props.onVnodeMounted;
        E && cn(E, A.parent, b);
      }, i);
    }, r.deactivate = (b) => {
      const p = s.get(
        b.key == null ? b.type : b.key
      );
      if (!p || p.component !== b.component)
        return !1;
      const _ = b.component;
      return ua(_.m), ua(_.a), u(b, m, null, 1, i), wt(() => {
        _.da && fs(_.da);
        const S = b.props && b.props.onVnodeUnmounted;
        S && cn(S, _.parent, b), _.isDeactivated = !0;
      }, i), !0;
    };
    function x(b) {
      zl(b), d(b, n, i, !0);
    }
    function y(b) {
      s.forEach((p, _) => {
        const S = ji(
          Nr(p) ? p.type.__asyncResolved || {} : p.type
        );
        S && !b(S) && C(_);
      });
    }
    function C(b) {
      const p = s.get(b);
      p && (!a || !is(p, a)) ? x(p) : a && (a.key == null ? a.type : a.key) === b && (zl(a), p && zl(p)), s.delete(b), l.delete(b);
    }
    Kt(
      () => [e.include, e.exclude],
      ([b, p]) => {
        b && y((_) => Ys(b, _)), p && y((_) => !Ys(p, _));
      },
      // prune post-render after `current` has been updated
      { flush: "post", deep: !0 }
    );
    let L = null;
    const g = () => {
      if (L != null)
        if (da(n.subTree.type)) {
          const b = () => {
            const p = Kl(n.subTree);
            p.component && s.set(L, p);
          };
          n.subTree.suspense.pendingBranch ? wt(b, n.subTree.suspense) : b();
        } else
          s.set(L, Kl(n.subTree));
    };
    return _s(g), wh(g), xh(() => {
      s.forEach((b) => {
        const { subTree: p, suspense: _ } = n, S = Kl(p);
        if (b.type === S.type && b.key === S.key) {
          zl(S);
          const k = S.component.da;
          k && wt(k, _);
          return;
        }
        x(b);
      });
    }), () => {
      if (L = null, !t.default)
        return a = null;
      const b = t.default(), p = b[0];
      if (b.length > 1)
        return a = null, b;
      if (!Da(p) || !(p.shapeFlag & 4) && !(p.shapeFlag & 128))
        return a = null, p;
      let _ = Kl(p);
      if (_.type === dn)
        return a = null, _;
      const S = _.type, k = ji(
        Nr(_) ? _.type.__asyncResolved || {} : S
      ), { include: A, exclude: E, max: I } = e;
      if (A && (!k || !Ys(A, k)) || E && k && Ys(E, k))
        return _.shapeFlag &= -257, a = _, p;
      const z = _.key == null ? S : _.key, K = s.get(z);
      return _.el && (_ = Hr(_), p.shapeFlag & 128 && (p.ssContent = _)), L = z, K ? (_.el = K.el, _.component = K.component, _.transition && ps(_, _.transition), _.shapeFlag |= 512, l.delete(z), l.add(z)) : (l.add(z), I && l.size > parseInt(I, 10) && C(l.values().next().value)), _.shapeFlag |= 256, a = _, da(p.type) ? p : _;
    };
  }
}, bh = vh;
function Ys(e, t) {
  return Ke(e) ? e.some((n) => Ys(n, t)) : mt(e) ? e.split(",").includes(t) : xp(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function zl(e) {
  e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function Kl(e) {
  return e.shapeFlag & 128 ? e.ssContent : e;
}
function yh(e, t, n = jt, r = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), l = t.__weh || (t.__weh = (...a) => {
      tr();
      const i = ko(n), o = Dn(t, n, e, a);
      return i(), nr(), o;
    });
    return r ? s.unshift(l) : s.push(l), l;
  }
}
const $a = (e) => (t, n = jt) => {
  (!wl || e === "sp") && yh(e, (...r) => t(...r), n);
}, _s = $a("m"), wh = $a("u"), xh = $a(
  "bum"
), Ss = $a("um"), kh = "components";
function _h(e, t) {
  return Th(kh, e, !0, t) || e;
}
const Sh = /* @__PURE__ */ Symbol.for("v-ndc");
function Th(e, t, n = !0, r = !1) {
  const s = en || jt;
  if (s) {
    const l = s.type;
    {
      const i = ji(
        l,
        !1
      );
      if (i && (i === t || i === Wt(t) || i === Ra(Wt(t))))
        return l;
    }
    const a = (
      // local registration
      // check instance[type] first which is resolved for options API
      fc(s[e] || l[e], t) || // global registration
      fc(s.appContext[e], t)
    );
    return !a && r ? l : a;
  }
}
function fc(e, t) {
  return e && (e[t] || e[Wt(t)] || e[Ra(Wt(t))]);
}
function je(e, t, n, r) {
  let s;
  const l = n, a = Ke(e);
  if (a || mt(e)) {
    const i = a && /* @__PURE__ */ er(e);
    let o = !1, u = !1;
    i && (o = !/* @__PURE__ */ nn(e), u = /* @__PURE__ */ yn(e), e = Ma(e)), s = new Array(e.length);
    for (let d = 0, v = e.length; d < v; d++)
      s[d] = t(
        o ? u ? vr(sn(e[d])) : sn(e[d]) : e[d],
        d,
        void 0,
        l
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      s = [];
    else {
      s = new Array(e);
      for (let i = 0; i < e; i++)
        s[i] = t(i + 1, i, void 0, l);
    }
  else if (ct(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (i, o) => t(i, o, void 0, l)
      );
    else {
      const i = Object.keys(e);
      s = new Array(i.length);
      for (let o = 0, u = i.length; o < u; o++) {
        const d = i[o];
        s[o] = t(e[d], d, o, l);
      }
    }
  else
    s = [];
  return s;
}
const Wi = (e) => e ? tf(e) ? Na(e) : Wi(e.parent) : null, sl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ rn(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Wi(e.parent),
    $root: (e) => Wi(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      yo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = as.bind(e.proxy)),
    $watch: (e) => Or
  })
), ai = (e, t) => e !== ot && !e.__isScriptSetup && Je(e, t), Ch = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: s, props: l, accessCache: a, type: i, appContext: o } = e;
    if (t[0] !== "$") {
      const m = a[t];
      if (m !== void 0)
        switch (m) {
          case 1:
            return r[t];
          case 2:
            return s[t];
          case 4:
            return n[t];
          case 3:
            return l[t];
        }
      else {
        if (ai(r, t))
          return a[t] = 1, r[t];
        if (Je(l, t))
          return a[t] = 3, l[t];
        if (n !== ot && Je(n, t))
          return a[t] = 4, n[t];
        a[t] = 0;
      }
    }
    const u = sl[t];
    let d, v;
    if (u)
      return t === "$attrs" && Tt(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = i.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== ot && Je(n, t))
      return a[t] = 4, n[t];
    if (
      // global properties
      v = o.config.globalProperties, Je(v, t)
    )
      return v[t];
  },
  set({ _: e }, t, n) {
    const { data: r, setupState: s, ctx: l } = e;
    return ai(s, t) ? (s[t] = n, !0) : Je(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (l[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: s, props: l, type: a }
  }, i) {
    let o;
    return !!(n[i] || ai(t, i) || Je(l, i) || Je(r, i) || Je(sl, i) || Je(s.config.globalProperties, i) || (o = a.__cssModules) && o[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Je(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Fd() {
  return {
    app: null,
    config: {
      isNativeTag: td,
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
let Eh = 0;
function Rh(e, t) {
  return function(r, s = null) {
    et(r) || (r = rn({}, r)), s != null && !ct(s) && (s = null);
    const l = Fd(), a = /* @__PURE__ */ new WeakSet(), i = [];
    let o = !1;
    const u = l.app = {
      _uid: Eh++,
      _component: r,
      _props: s,
      _container: null,
      _context: l,
      _instance: null,
      version: lm,
      get config() {
        return l.config;
      },
      set config(d) {
      },
      use(d, ...v) {
        return a.has(d) || (d && et(d.install) ? (a.add(d), d.install(u, ...v)) : et(d) && (a.add(d), d(u, ...v))), u;
      },
      mixin(d) {
        return u;
      },
      component(d, v) {
        return v ? (l.components[d] = v, u) : l.components[d];
      },
      directive(d, v) {
        return v ? (l.directives[d] = v, u) : l.directives[d];
      },
      mount(d, v, m) {
        if (!o) {
          const x = u._ceVNode || me(r, s);
          return x.appContext = l, m === !0 ? m = "svg" : m === !1 && (m = void 0), e(x, d, m), o = !0, u._container = d, d.__vue_app__ = u, Na(x.component);
        }
      },
      onUnmount(d) {
        i.push(d);
      },
      unmount() {
        o && (Dn(
          i,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(d, v) {
        return l.provides[d] = v, u;
      },
      runWithContext(d) {
        const v = hs;
        hs = u;
        try {
          return d();
        } finally {
          hs = v;
        }
      }
    };
    return u;
  };
}
let hs = null;
const Ih = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Wt(t)}Modifiers`] || e[`${br(t)}Modifiers`];
function Mh(e, t, ...n) {
  if (e.isUnmounted) return;
  const r = e.vnode.props || ot;
  let s = n;
  const l = t.startsWith("update:"), a = l && Ih(r, t.slice(7));
  a && (a.trim && (s = n.map((d) => mt(d) ? d.trim() : d)), a.number && (s = s.map(uo)));
  let i, o = r[i = Za(t)] || // also try camelCase event handler (#2249)
  r[i = Za(Wt(t))];
  !o && l && (o = r[i = Za(br(t))]), o && Dn(
    o,
    e,
    6,
    s
  );
  const u = r[i + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[i])
      return;
    e.emitted[i] = !0, Dn(
      u,
      e,
      6,
      s
    );
  }
}
function Ah(e, t, n = !1) {
  const r = t.emitsCache, s = r.get(e);
  if (s !== void 0)
    return s;
  const l = e.emits;
  let a = {};
  return l ? (Ke(l) ? l.forEach((i) => a[i] = null) : rn(a, l), ct(e) && r.set(e, a), a) : (ct(e) && r.set(e, null), null);
}
function Pa(e, t) {
  return !e || !Ta(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), Je(e, t[0].toLowerCase() + t.slice(1)) || Je(e, br(t)) || Je(e, t));
}
function pc(e) {
  const {
    type: t,
    vnode: n,
    proxy: r,
    withProxy: s,
    propsOptions: [l],
    slots: a,
    attrs: i,
    emit: o,
    render: u,
    renderCache: d,
    props: v,
    data: m,
    setupState: x,
    ctx: y,
    inheritAttrs: C
  } = e, L = oa(e);
  let g, b;
  try {
    if (n.shapeFlag & 4) {
      const _ = s || r, S = _;
      g = Mn(
        u.call(
          S,
          _,
          d,
          v,
          x,
          m,
          y
        )
      ), b = i;
    } else {
      const _ = t;
      g = Mn(
        _.length > 1 ? _(
          v,
          { attrs: i, slots: a, emit: o }
        ) : _(
          v,
          null
        )
      ), b = t.props ? i : Lh(i);
    }
  } catch (_) {
    Fr.length = 0, Aa(_, e, 1), g = me(dn);
  }
  let p = g;
  if (b && C !== !1) {
    const _ = Object.keys(b), { shapeFlag: S } = p;
    _.length && S & 7 && (l && _.some(Ca) && (b = $h(
      b,
      l
    )), p = Hr(p, b, !1, !0));
  }
  if (n.dirs && (p = Hr(p, null, !1, !0), p.dirs = p.dirs ? p.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const _ = La(p.type) && Dd(p) || p;
    ps(_, n.transition);
  }
  return g = p, oa(L), g;
}
function Ud(e, t = !0) {
  let n;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (Da(s)) {
      if (s.type !== dn || s.children === "v-if") {
        if (n)
          return;
        n = s;
      }
    } else
      return;
  }
  return n;
}
const Lh = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Ta(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, $h = (e, t) => {
  const n = {};
  for (const r in e)
    (!Ca(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
  return n;
};
function Ph(e, t, n) {
  const { props: r, children: s, component: l } = e, { props: a, children: i, patchFlag: o } = t, u = l.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && o >= 0) {
    if (o & 1024)
      return !0;
    if (o & 16)
      return r ? hc(r, a, u) : !!a;
    if (o & 8) {
      const d = t.dynamicProps;
      for (let v = 0; v < d.length; v++) {
        const m = d[v];
        if (Bd(a, r, m) && !Pa(u, m))
          return !0;
      }
    }
  } else
    return (s || i) && (!i || !i.$stable) ? !0 : r === a ? !1 : r ? a ? hc(r, a, u) : !0 : !!a;
  return !1;
}
function hc(e, t, n) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < r.length; s++) {
    const l = r[s];
    if (!Je(e, l) || Bd(t, e, l) && !Pa(n, l))
      return !0;
  }
  return !1;
}
function Bd(e, t, n) {
  const r = e[n], s = t[n];
  return n === "style" && ct(r) && ct(s) ? !ks(r, s) : r !== s;
}
function Oh({ vnode: e, parent: t, suspense: n }, r) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.suspense.vnode.el = s.el = r, e = s), s === e)
      (e = t.vnode).el = r, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = r);
}
const Hd = {}, zd = () => Object.create(Hd), Kd = (e) => Object.getPrototypeOf(e) === Hd;
function Dh(e, t, n, r = !1) {
  const s = {}, l = zd();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), qd(e, t, s, l);
  for (const a in e.propsOptions[0])
    a in s || (s[a] = void 0);
  n ? e.props = r ? s : /* @__PURE__ */ Jp(s) : e.type.props ? e.props = s : e.props = l, e.attrs = l;
}
function Nh(e, t, n, r) {
  const {
    props: s,
    attrs: l,
    vnode: { patchFlag: a }
  } = e, i = /* @__PURE__ */ Xe(s), [o] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || a > 0) && !(a & 16)
  ) {
    if (a & 8) {
      const d = e.vnode.dynamicProps;
      for (let v = 0; v < d.length; v++) {
        let m = d[v];
        if (Pa(e.emitsOptions, m))
          continue;
        const x = t[m];
        if (o)
          if (Je(l, m))
            x !== l[m] && (l[m] = x, u = !0);
          else {
            const y = Wt(m);
            s[y] = Vi(
              o,
              i,
              y,
              x,
              e,
              !1
            );
          }
        else
          x !== l[m] && (l[m] = x, u = !0);
      }
    }
  } else {
    qd(e, t, s, l) && (u = !0);
    let d;
    for (const v in i)
      (!t || // for camelCase
      !Je(t, v) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = br(v)) === v || !Je(t, d))) && (o ? n && // for camelCase
      (n[v] !== void 0 || // for kebab-case
      n[d] !== void 0) && (s[v] = Vi(
        o,
        i,
        v,
        void 0,
        e,
        !0
      )) : delete s[v]);
    if (l !== i)
      for (const v in l)
        (!t || !Je(t, v)) && (delete l[v], u = !0);
  }
  u && Yn(e.attrs, "set", "");
}
function qd(e, t, n, r) {
  const [s, l] = e.propsOptions;
  let a = !1, i;
  if (t)
    for (let o in t) {
      if (el(o))
        continue;
      const u = t[o];
      let d;
      s && Je(s, d = Wt(o)) ? !l || !l.includes(d) ? n[d] = u : (i || (i = {}))[d] = u : Pa(e.emitsOptions, o) || (!(o in r) || u !== r[o]) && (r[o] = u, a = !0);
    }
  if (l) {
    const o = /* @__PURE__ */ Xe(n), u = i || ot;
    for (let d = 0; d < l.length; d++) {
      const v = l[d];
      n[v] = Vi(
        s,
        o,
        v,
        u[v],
        e,
        !Je(u, v)
      );
    }
  }
  return a;
}
function Vi(e, t, n, r, s, l) {
  const a = e[n];
  if (a != null) {
    const i = Je(a, "default");
    if (i && r === void 0) {
      const o = a.default;
      if (a.type !== Function && !a.skipFactory && et(o)) {
        const { propsDefaults: u } = s;
        if (n in u)
          r = u[n];
        else {
          const d = ko(s);
          r = u[n] = o.call(
            null,
            t
          ), d();
        }
      } else
        r = o;
      s.ce && s.ce._setProp(n, r);
    }
    a[
      0
      /* shouldCast */
    ] && (l && !i ? r = !1 : a[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === br(n)) && (r = !0));
  }
  return r;
}
function Fh(e, t, n = !1) {
  const r = t.propsCache, s = r.get(e);
  if (s)
    return s;
  const l = e.props, a = {}, i = [];
  if (!l)
    return ct(e) && r.set(e, Ar), Ar;
  if (Ke(l))
    for (let u = 0; u < l.length; u++) {
      const d = Wt(l[u]);
      mc(d) && (a[d] = ot);
    }
  else if (l)
    for (const u in l) {
      const d = Wt(u);
      if (mc(d)) {
        const v = l[u], m = a[d] = Ke(v) || et(v) ? { type: v } : rn({}, v), x = m.type;
        let y = !1, C = !0;
        if (Ke(x))
          for (let L = 0; L < x.length; ++L) {
            const g = x[L], b = et(g) && g.name;
            if (b === "Boolean") {
              y = !0;
              break;
            } else b === "String" && (C = !1);
          }
        else
          y = et(x) && x.name === "Boolean";
        m[
          0
          /* shouldCast */
        ] = y, m[
          1
          /* shouldCastTrue */
        ] = C, (y || Je(m, "default")) && i.push(d);
      }
    }
  const o = [a, i];
  return ct(e) && r.set(e, o), o;
}
function mc(e) {
  return e[0] !== "$" && !el(e);
}
const wo = (e) => e === "_" || e === "_ctx" || e === "$stable", xo = (e) => Ke(e) ? e.map(Mn) : [Mn(e)], Uh = (e, t, n) => {
  if (t._n)
    return t;
  const r = ch((...s) => xo(t(...s)), n);
  return r._c = !1, r;
}, Wd = (e, t, n) => {
  const r = e._ctx;
  for (const s in e) {
    if (wo(s)) continue;
    const l = e[s];
    if (et(l))
      t[s] = Uh(s, l, r);
    else if (l != null) {
      const a = xo(l);
      t[s] = () => a;
    }
  }
}, Vd = (e, t) => {
  const n = xo(t);
  e.slots.default = () => n;
}, jd = (e, t, n) => {
  for (const r in t)
    (n || !wo(r)) && (e[r] = t[r]);
}, Bh = (e, t, n) => {
  const r = e.slots = zd();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (jd(r, t, n), n && ad(r, "_", s, !0)) : Wd(t, r);
  } else t && Vd(e, t);
}, Hh = (e, t, n) => {
  const { vnode: r, slots: s } = e;
  let l = !0, a = ot;
  if (r.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? l = !1 : jd(s, t, n) : (l = !t.$stable, Wd(t, s)), a = t;
  } else t && (Vd(e, t), a = { default: 1 });
  if (l)
    for (const i in s)
      !wo(i) && a[i] == null && delete s[i];
}, wt = jh;
function zh(e) {
  return Kh(e);
}
function Kh(e, t) {
  const n = Ia();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: s,
    patchProp: l,
    createElement: a,
    createText: i,
    createComment: o,
    setText: u,
    setElementText: d,
    parentNode: v,
    nextSibling: m,
    setScopeId: x = Or,
    insertStaticContent: y
  } = e, C = (M, P, Y, te = null, B = null, q = null, J = void 0, ue = null, D = !!P.dynamicChildren) => {
    if (M === P)
      return;
    M && !is(M, P) && (te = He(M), O(M, B, q, !0), M = null), P.patchFlag === -2 && (D = !1, P.dynamicChildren = null), P.dynamicChildren && M && M.dynamicChildren && M.dynamicChildren.hasOnce && (P.dynamicChildren === Ar && (P.dynamicChildren = []), P.dynamicChildren.hasOnce = !0);
    const { type: H, ref: Q, shapeFlag: fe } = P;
    switch (H) {
      case Oa:
        L(M, P, Y, te);
        break;
      case dn:
        g(M, P, Y, te);
        break;
      case ea:
        M == null && b(P, Y, te, J);
        break;
      case pe:
        j(
          M,
          P,
          Y,
          te,
          B,
          q,
          J,
          ue,
          D
        );
        break;
      default:
        fe & 1 ? S(
          M,
          P,
          Y,
          te,
          B,
          q,
          J,
          ue,
          D
        ) : fe & 6 ? $(
          M,
          P,
          Y,
          te,
          B,
          q,
          J,
          ue,
          D
        ) : (fe & 64 || fe & 128) && H.process(
          M,
          P,
          Y,
          te,
          B,
          q,
          J,
          ue,
          D,
          xe
        );
    }
    Q != null && B ? rl(Q, M && M.ref, q, P || M, !P) : Q == null && M && M.ref != null && rl(M.ref, null, q, M, !0);
  }, L = (M, P, Y, te) => {
    if (M == null)
      r(
        P.el = i(P.children),
        Y,
        te
      );
    else {
      const B = P.el = M.el;
      P.children !== M.children && u(B, P.children);
    }
  }, g = (M, P, Y, te) => {
    M == null ? r(
      P.el = o(P.children || ""),
      Y,
      te
    ) : P.el = M.el;
  }, b = (M, P, Y, te) => {
    [M.el, M.anchor] = y(
      M.children,
      P,
      Y,
      te,
      M.el,
      M.anchor
    );
  }, p = ({ el: M, anchor: P }, Y, te) => {
    let B;
    for (; M && M !== P; )
      B = m(M), r(M, Y, te), M = B;
    r(P, Y, te);
  }, _ = ({ el: M, anchor: P }) => {
    let Y;
    for (; M && M !== P; )
      Y = m(M), s(M), M = Y;
    s(P);
  }, S = (M, P, Y, te, B, q, J, ue, D) => {
    if (P.type === "svg" ? J = "svg" : P.type === "math" && (J = "mathml"), M == null)
      k(
        P,
        Y,
        te,
        B,
        q,
        J,
        ue,
        D
      );
    else {
      const H = M.el && M.el._isVueCE ? M.el : null;
      try {
        H && H._beginPatch(), I(
          M,
          P,
          B,
          q,
          J,
          ue,
          D
        );
      } finally {
        H && H._endPatch();
      }
    }
  }, k = (M, P, Y, te, B, q, J, ue) => {
    let D, H;
    const { props: Q, shapeFlag: fe, transition: ve, dirs: Se } = M;
    if (D = M.el = a(
      M.type,
      q,
      Q && Q.is,
      Q
    ), fe & 8 ? d(D, M.children) : fe & 16 && E(
      M.children,
      D,
      null,
      te,
      B,
      ii(M, q),
      J,
      ue
    ), Se && Sr(M, null, te, "created"), A(D, M, M.scopeId, J, te), Q) {
      for (const De in Q)
        De !== "value" && !el(De) && l(D, De, null, Q[De], q, te);
      "value" in Q && l(D, "value", null, Q.value, q), (H = Q.onVnodeBeforeMount) && cn(H, te, M);
    }
    Se && Sr(M, null, te, "beforeMount");
    const $e = qh(B, ve);
    $e ? ve.beforeEnter(D) : ve && !ve.persisted && (D[Vh] = !0), r(D, P, Y), ((H = Q && Q.onVnodeMounted) || $e || Se) && wt(() => {
      try {
        H && cn(H, te, M), $e && ve.enter(D), Se && Sr(M, null, te, "mounted");
      } finally {
      }
    }, B);
  }, A = (M, P, Y, te, B) => {
    if (Y && x(M, Y), te)
      for (let q = 0; q < te.length; q++)
        x(M, te[q]);
    if (B) {
      let q = B.subTree;
      if (P === q || da(q.type) && (q.ssContent === P || q.ssFallback === P)) {
        const J = B.vnode;
        A(
          M,
          J,
          J.scopeId,
          J.slotScopeIds,
          B.parent
        );
      }
    }
  }, E = (M, P, Y, te, B, q, J, ue, D = 0) => {
    for (let H = D; H < M.length; H++) {
      const Q = M[H] = ue ? Vn(M[H]) : Mn(M[H]);
      C(
        null,
        Q,
        P,
        Y,
        te,
        B,
        q,
        J,
        ue
      );
    }
  }, I = (M, P, Y, te, B, q, J) => {
    const ue = P.el = M.el;
    let { patchFlag: D, dynamicChildren: H, dirs: Q } = P;
    D |= M.patchFlag & 16;
    const fe = M.props || ot, ve = P.props || ot;
    let Se;
    if (Y && Tr(Y, !1), (Se = ve.onVnodeBeforeUpdate) && cn(Se, Y, P, M), Q && Sr(P, M, Y, "beforeUpdate"), Y && Tr(Y, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    H && (!M.dynamicChildren || M.dynamicChildren.length !== H.length) && (D = 0, J = !1, H = null), (fe.innerHTML && ve.innerHTML == null || fe.textContent && ve.textContent == null) && d(ue, ""), H ? z(
      M.dynamicChildren,
      H,
      ue,
      Y,
      te,
      ii(P, B),
      q
    ) : J || re(
      M,
      P,
      ue,
      null,
      Y,
      te,
      ii(P, B),
      q,
      !1
    ), D > 0) {
      if (D & 16)
        K(ue, fe, ve, Y, B);
      else if (D & 2 && fe.class !== ve.class && l(ue, "class", null, ve.class, B), D & 4 && l(ue, "style", fe.style, ve.style, B), D & 8) {
        const $e = P.dynamicProps;
        for (let De = 0; De < $e.length; De++) {
          const We = $e[De], Ge = fe[We], Ve = ve[We];
          (Ve !== Ge || We === "value") && l(ue, We, Ge, Ve, B, Y);
        }
      }
      D & 1 && M.children !== P.children && d(ue, P.children);
    } else !J && H == null && K(ue, fe, ve, Y, B);
    ((Se = ve.onVnodeUpdated) || Q) && wt(() => {
      Se && cn(Se, Y, P, M), Q && Sr(P, M, Y, "updated");
    }, te);
  }, z = (M, P, Y, te, B, q, J) => {
    for (let ue = 0; ue < P.length; ue++) {
      const D = M[ue], H = P[ue], Q = D.el || ll(D), fe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        Q && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (D.type === pe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !is(D, H) || // - In the case of a component, it could contain anything.
        D.shapeFlag & 198) ? v(Q) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          Y
        )
      );
      C(
        D,
        H,
        fe,
        null,
        te,
        B,
        q,
        J,
        !0
      );
    }
  }, K = (M, P, Y, te, B) => {
    if (P !== Y) {
      if (P !== ot)
        for (const q in P)
          !el(q) && !(q in Y) && l(
            M,
            q,
            P[q],
            null,
            B,
            te
          );
      for (const q in Y) {
        if (el(q)) continue;
        const J = Y[q], ue = P[q];
        J !== ue && q !== "value" && l(M, q, ue, J, B, te);
      }
      "value" in Y && l(M, "value", P.value, Y.value, B);
    }
  }, j = (M, P, Y, te, B, q, J, ue, D) => {
    const H = P.el = M ? M.el : i(""), Q = P.anchor = M ? M.anchor : i("");
    let { patchFlag: fe, dynamicChildren: ve, slotScopeIds: Se } = P;
    Se && (ue = ue ? ue.concat(Se) : Se), M == null ? (r(H, Y, te), r(Q, Y, te), E(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      P.children || [],
      Y,
      Q,
      B,
      q,
      J,
      ue,
      D
    )) : fe > 0 && fe & 64 && ve && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    M.dynamicChildren && M.dynamicChildren.length === ve.length ? (z(
      M.dynamicChildren,
      ve,
      Y,
      B,
      q,
      J,
      ue
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (P.key != null || B && P === B.subTree) && Gd(
      M,
      P,
      !0
      /* shallow */
    )) : re(
      M,
      P,
      Y,
      Q,
      B,
      q,
      J,
      ue,
      D
    );
  }, $ = (M, P, Y, te, B, q, J, ue, D) => {
    P.slotScopeIds = ue, M == null ? P.shapeFlag & 512 ? B.ctx.activate(
      P,
      Y,
      te,
      J,
      D
    ) : U(
      P,
      Y,
      te,
      B,
      q,
      J,
      D
    ) : Z(M, P, D);
  }, U = (M, P, Y, te, B, q, J) => {
    const ue = M.component = Zh(
      M,
      te,
      B
    );
    if (Nd(M) && (ue.ctx.renderer = xe), em(ue, !1, J), ue.asyncDep) {
      if (B && B.registerDep(
        ue,
        ne,
        J,
        q
      ), !M.el) {
        const D = ue.subTree = me(dn);
        g(null, D, P, Y), M.placeholder = D.el;
      }
    } else
      ne(
        ue,
        M,
        P,
        Y,
        B,
        q,
        J
      );
  }, Z = (M, P, Y) => {
    const te = P.component = M.component;
    if (Ph(M, P, Y))
      if (te.asyncDep && !te.asyncResolved) {
        P.el = M.el, P.placeholder = M.placeholder, ge(te, P, Y);
        return;
      } else
        te.next = P, te.update();
    else
      P.el = M.el, P.placeholder = M.placeholder, te.vnode = P;
  }, ne = (M, P, Y, te, B, q, J) => {
    const ue = () => {
      if (M.isMounted) {
        let { next: fe, bu: ve, u: Se, parent: $e, vnode: De } = M;
        {
          const he = Yd(M);
          if (he) {
            fe && (fe.el = De.el, ge(M, fe, J)), he.asyncDep.then(() => {
              const we = () => {
                M.job.flags & 8 || (B && B.pendingBranch ? wt(we, B) : H());
              };
              we.flags = 48, wt(we, B);
            });
            return;
          }
        }
        let We = fe, Ge;
        Tr(M, !1), fe ? (fe.el = De.el, ge(M, fe, J)) : fe = De, ve && fs(ve), (Ge = fe.props && fe.props.onVnodeBeforeUpdate) && cn(Ge, $e, fe, De), Tr(M, !0);
        const Ve = pc(M), le = M.subTree;
        M.subTree = Ve, C(
          le,
          Ve,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          v(
            le.el || ll(le)
          ),
          // anchor may have changed if it's in a fragment
          He(le),
          M,
          B,
          q
        ), fe.el = Ve.el, We === null && Oh(M, Ve.el), Se && wt(Se, B), (Ge = fe.props && fe.props.onVnodeUpdated) && wt(
          () => cn(Ge, $e, fe, De),
          B
        );
      } else {
        let fe;
        const { el: ve, props: Se } = P, { bm: $e, m: De, parent: We, root: Ge, type: Ve } = M, le = Nr(P);
        Tr(M, !1), $e && fs($e), !le && (fe = Se && Se.onVnodeBeforeMount) && cn(fe, We, P), Tr(M, !0);
        {
          Ge.ce && Ge.ce._hasShadowRoot() && Ge.ce._injectChildStyle(
            Ve,
            M.parent ? M.parent.type : void 0
          );
          const he = M.subTree = pc(M);
          C(
            null,
            he,
            Y,
            te,
            M,
            B,
            q
          ), P.el = he.el;
        }
        if (De && wt(De, B), !le && (fe = Se && Se.onVnodeMounted)) {
          const he = P;
          wt(
            () => cn(fe, We, he),
            B
          );
        }
        (P.shapeFlag & 256 || We && Nr(We.vnode) && We.vnode.shapeFlag & 256) && M.a && wt(M.a, B), M.isMounted = !0, P = Y = te = null;
      }
    };
    M.scope.on();
    const D = M.effect = new pd(ue);
    M.scope.off();
    const H = M.update = D.run.bind(D), Q = M.job = D.runIfDirty.bind(D);
    Q.i = M, Q.id = M.uid, D.scheduler = () => yo(Q), Tr(M, !0), H();
  }, ge = (M, P, Y) => {
    P.component = M;
    const te = M.vnode.props;
    M.vnode = P, M.next = null, Nh(M, P.props, te, Y), Hh(M, P.children, Y), tr(), Ld(M), nr();
  }, re = (M, P, Y, te, B, q, J, ue, D = !1) => {
    const H = M && M.children, Q = M ? M.shapeFlag : 0, fe = P.children, { patchFlag: ve, shapeFlag: Se } = P;
    if (ve > 0) {
      if (ve & 128) {
        G(
          H,
          fe,
          Y,
          te,
          B,
          q,
          J,
          ue,
          D
        );
        return;
      } else if (ve & 256) {
        de(
          H,
          fe,
          Y,
          te,
          B,
          q,
          J,
          ue,
          D
        );
        return;
      }
    }
    Se & 8 ? (Q & 16 && Ue(H, B, q), fe !== H && d(Y, fe)) : Q & 16 ? Se & 16 ? G(
      H,
      fe,
      Y,
      te,
      B,
      q,
      J,
      ue,
      D
    ) : Ue(H, B, q, !0) : (Q & 8 && d(Y, ""), Se & 16 && E(
      fe,
      Y,
      te,
      B,
      q,
      J,
      ue,
      D
    ));
  }, de = (M, P, Y, te, B, q, J, ue, D) => {
    M = M || Ar, P = P || Ar;
    const H = M.length, Q = P.length, fe = Math.min(H, Q);
    let ve;
    for (ve = 0; ve < fe; ve++) {
      const Se = P[ve] = D ? Vn(P[ve]) : Mn(P[ve]);
      C(
        M[ve],
        Se,
        Y,
        null,
        B,
        q,
        J,
        ue,
        D
      );
    }
    H > Q ? Ue(
      M,
      B,
      q,
      !0,
      !1,
      fe
    ) : E(
      P,
      Y,
      te,
      B,
      q,
      J,
      ue,
      D,
      fe
    );
  }, G = (M, P, Y, te, B, q, J, ue, D) => {
    let H = 0;
    const Q = P.length;
    let fe = M.length - 1, ve = Q - 1;
    for (; H <= fe && H <= ve; ) {
      const Se = M[H], $e = P[H] = D ? Vn(P[H]) : Mn(P[H]);
      if (is(Se, $e))
        C(
          Se,
          $e,
          Y,
          null,
          B,
          q,
          J,
          ue,
          D
        );
      else
        break;
      H++;
    }
    for (; H <= fe && H <= ve; ) {
      const Se = M[fe], $e = P[ve] = D ? Vn(P[ve]) : Mn(P[ve]);
      if (is(Se, $e))
        C(
          Se,
          $e,
          Y,
          null,
          B,
          q,
          J,
          ue,
          D
        );
      else
        break;
      fe--, ve--;
    }
    if (H > fe) {
      if (H <= ve) {
        const Se = ve + 1, $e = Se < Q ? P[Se].el : te;
        for (; H <= ve; )
          C(
            null,
            P[H] = D ? Vn(P[H]) : Mn(P[H]),
            Y,
            $e,
            B,
            q,
            J,
            ue,
            D
          ), H++;
      }
    } else if (H > ve)
      for (; H <= fe; )
        O(M[H], B, q, !0), H++;
    else {
      const Se = H, $e = H, De = /* @__PURE__ */ new Map();
      for (H = $e; H <= ve; H++) {
        const Ne = P[H] = D ? Vn(P[H]) : Mn(P[H]);
        Ne.key != null && De.set(Ne.key, H);
      }
      let We, Ge = 0;
      const Ve = ve - $e + 1;
      let le = !1, he = 0;
      const we = new Array(Ve);
      for (H = 0; H < Ve; H++) we[H] = 0;
      for (H = Se; H <= fe; H++) {
        const Ne = M[H];
        if (Ge >= Ve) {
          O(Ne, B, q, !0);
          continue;
        }
        let Be;
        if (Ne.key != null)
          Be = De.get(Ne.key);
        else
          for (We = $e; We <= ve; We++)
            if (we[We - $e] === 0 && is(Ne, P[We])) {
              Be = We;
              break;
            }
        Be === void 0 ? O(Ne, B, q, !0) : (we[Be - $e] = H + 1, Be >= he ? he = Be : le = !0, C(
          Ne,
          P[Be],
          Y,
          null,
          B,
          q,
          J,
          ue,
          D
        ), Ge++);
      }
      const Me = le ? Wh(we) : Ar;
      for (We = Me.length - 1, H = Ve - 1; H >= 0; H--) {
        const Ne = $e + H, Be = P[Ne], pt = P[Ne + 1], kt = Ne + 1 < Q ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          pt.el || ll(pt)
        ) : te;
        we[H] === 0 ? C(
          null,
          Be,
          Y,
          kt,
          B,
          q,
          J,
          ue,
          D
        ) : le && (We < 0 || H !== Me[We] ? W(Be, Y, kt, 2) : We--);
      }
    }
  }, W = (M, P, Y, te, B = null) => {
    const { el: q, type: J, transition: ue, children: D, shapeFlag: H } = M;
    if (H & 6) {
      W(M.component.subTree, P, Y, te);
      return;
    }
    if (H & 128) {
      M.suspense.move(P, Y, te);
      return;
    }
    if (H & 64) {
      J.move(M, P, Y, xe);
      return;
    }
    if (J === pe) {
      r(q, P, Y);
      for (let fe = 0; fe < D.length; fe++)
        W(D[fe], P, Y, te);
      r(M.anchor, P, Y);
      return;
    }
    if (J === ea) {
      p(M, P, Y);
      return;
    }
    if (te !== 2 && H & 1 && ue)
      if (te === 0)
        ue.persisted && !q[li] ? r(q, P, Y) : (ue.beforeEnter(q), r(q, P, Y), wt(() => ue.enter(q), B));
      else {
        const { leave: fe, delayLeave: ve, afterLeave: Se } = ue, $e = () => {
          M.ctx.isUnmounted ? s(q) : r(q, P, Y);
        }, De = () => {
          const We = q._isLeaving || !!q[li];
          q._isLeaving && q[li](
            !0
            /* cancelled */
          ), ue.persisted && !We ? $e() : fe(q, () => {
            $e(), Se && Se();
          });
        };
        ve ? ve(q, $e, De) : De();
      }
    else
      r(q, P, Y);
  }, O = (M, P, Y, te = !1, B = !1) => {
    const {
      type: q,
      props: J,
      ref: ue,
      children: D,
      dynamicChildren: H,
      shapeFlag: Q,
      patchFlag: fe,
      dirs: ve,
      cacheIndex: Se,
      memo: $e
    } = M;
    if ((fe === -2 || H && H.hasOnce) && (B = !1), ue != null && (tr(), rl(ue, null, Y, M, !0), nr()), Se != null && (!M.ctx || M.ctx === P) && (P.renderCache[Se] = void 0), Q & 256 && P.ctx.deactivate(M))
      return;
    const De = Q & 1 && ve, We = !Nr(M);
    let Ge;
    if (We && (Ge = J && J.onVnodeBeforeUnmount) && cn(Ge, P, M), Q & 6)
      Ae(M.component, Y, te);
    else {
      if (Q & 128) {
        M.suspense.unmount(Y, te);
        return;
      }
      De && Sr(M, null, P, "beforeUnmount"), Q & 64 ? M.type.remove(
        M,
        P,
        Y,
        xe,
        te
      ) : H && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !H.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (q !== pe || fe > 0 && fe & 64) ? Ue(
        H,
        P,
        Y,
        !1,
        !0
      ) : (q === pe && fe & 384 || !B && Q & 16) && Ue(D, P, Y), te && ee(M);
    }
    const Ve = $e != null && Se == null;
    (We && (Ge = J && J.onVnodeUnmounted) || De || Ve) && wt(() => {
      Ge && cn(Ge, P, M), De && Sr(M, null, P, "unmounted"), Ve && (M.el = null);
    }, Y);
  }, ee = (M) => {
    const { type: P, el: Y, anchor: te, transition: B } = M, q = P === pe;
    if (q && !B) {
      Re(Y, te);
      return;
    }
    if (P === ea) {
      _(M), B && !B.persisted && B.afterLeave && B.afterLeave();
      return;
    }
    const J = q ? qi(M) : M, ue = () => {
      q ? v(Y) && Re(Y, te) : s(Y), B && !B.persisted && B.afterLeave && B.afterLeave();
    };
    if (J && J.shapeFlag & 1 && B && !B.persisted) {
      const { leave: D, delayLeave: H } = B, Q = J.el, fe = () => D(Q, ue);
      H ? H(Q, ue, fe) : fe();
    } else
      ue();
  }, Re = (M, P) => {
    let Y;
    for (; M !== P; )
      Y = m(M), s(M), M = Y;
    s(P);
  }, Ae = (M, P, Y) => {
    const { bum: te, scope: B, job: q, subTree: J, um: ue, m: D, a: H } = M;
    ua(D), ua(H), te && fs(te), B.stop(), q ? (q.flags |= 8, O(J, M, P, Y)) : J && (J.transition = M.vnode.transition, O(J, M, P, Y)), ue && wt(ue, P);
    const Q = () => {
      M.isUnmounted = !0;
    };
    Q.flags = 16, wt(Q, P);
  }, Ue = (M, P, Y, te = !1, B = !1, q = 0) => {
    for (let J = q; J < M.length; J++)
      O(M[J], P, Y, te, B);
  }, He = (M) => {
    if (M.shapeFlag & 6)
      return He(M.component.subTree);
    if (M.shapeFlag & 128)
      return M.suspense.next();
    const P = m(M.anchor || M.el), Y = P && P[hh];
    return Y ? m(Y) : P;
  }, qe = (M, P, Y) => {
    const te = M && P._vnode ? void 0 : M && M.component ? M.component.uid : Jh();
    oh(() => {
      M == null ? P._vnode && O(P._vnode, null, null, !0) : C(
        P._vnode || null,
        M,
        P,
        null,
        null,
        null,
        Y
      ), P._vnode = M;
    }, te);
  }, xe = {
    p: C,
    um: O,
    m: W,
    r: ee,
    mt: U,
    mc: E,
    pc: re,
    pbc: z,
    n: He,
    o: e
  };
  return {
    render: qe,
    hydrate: void 0,
    createApp: Rh(qe)
  };
}
function ii({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Tr({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function qh(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Gd(e, t, n = !1) {
  const r = e.children, s = t.children;
  if (Ke(r) && Ke(s))
    for (let l = 0; l < r.length; l++) {
      const a = r[l];
      let i = s[l];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = s[l] = Vn(s[l]), i.el = a.el), !n && i.patchFlag !== -2 && Gd(a, i)), i.type === Oa && (i.patchFlag === -1 && (i = s[l] = Vn(i)), i.el = a.el), i.type === dn && !i.el && (i.el = a.el);
    }
}
function Wh(e) {
  const t = e.slice(), n = [0];
  let r, s, l, a, i;
  const o = e.length;
  for (r = 0; r < o; r++) {
    const u = e[r];
    if (u !== 0) {
      if (s = n[n.length - 1], e[s] < u) {
        t[r] = s, n.push(r);
        continue;
      }
      for (l = 0, a = n.length - 1; l < a; )
        i = l + a >> 1, e[n[i]] < u ? l = i + 1 : a = i;
      u < e[n[l]] && (l > 0 && (t[r] = n[l - 1]), n[l] = r);
    }
  }
  for (l = n.length, a = n[l - 1]; l-- > 0; )
    n[l] = a, a = t[a];
  return n;
}
function Yd(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Yd(t);
}
function ua(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function ll(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return ll(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? ll(n.activeBranch) : null;
}
const da = (e) => e.__isSuspense, Vh = /* @__PURE__ */ Symbol("_deferredEnter");
function jh(e, t) {
  t && t.pendingBranch ? Ke(e) ? t.effects.push(...e) : t.effects.push(e) : ih(e);
}
const pe = /* @__PURE__ */ Symbol.for("v-fgt"), Oa = /* @__PURE__ */ Symbol.for("v-txt"), dn = /* @__PURE__ */ Symbol.for("v-cmt"), ea = /* @__PURE__ */ Symbol.for("v-stc"), Fr = [];
let tn = null;
function T(e = !1) {
  Fr.push(tn = e ? null : []);
}
function Qd() {
  Fr.pop(), tn = Fr[Fr.length - 1] || null;
}
let bl = 1;
function gc(e, t = !1) {
  bl += e, e < 0 && tn && t && (tn.hasOnce = !0);
}
function Xd(e) {
  return e.dynamicChildren = bl > 0 ? tn || Ar : null, Qd(), bl > 0 && tn && tn.push(e), e;
}
function R(e, t, n, r, s, l) {
  return Xd(
    c(
      e,
      t,
      n,
      r,
      s,
      l,
      !0
    )
  );
}
function Gt(e, t, n, r, s) {
  return Xd(
    me(
      e,
      t,
      n,
      r,
      s,
      !0
    )
  );
}
function Da(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function is(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Jd = ({ key: e }) => e ?? null, ta = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? mt(e) || /* @__PURE__ */ Pt(e) || et(e) ? { i: en, r: e, k: t, f: !!n } : e : null);
function c(e, t = null, n = null, r = 0, s = null, l = e === pe ? 0 : 1, a = !1, i = !1) {
  const o = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Jd(t),
    ref: t && ta(t),
    scopeId: Od,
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
    patchFlag: r,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: en
  };
  return i ? (fa(o, n), l & 128 && e.normalize(o)) : n && (o.shapeFlag |= mt(n) ? 8 : 16), bl > 0 && // avoid a block node from tracking itself
  !a && // has current parent block
  tn && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (o.patchFlag > 0 || l & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  o.patchFlag !== 32 && tn.push(o), o;
}
const me = Gh;
function Gh(e, t = null, n = null, r = 0, s = null, l = !1) {
  if ((!e || e === Sh) && (e = dn), Da(e)) {
    const i = Hr(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && fa(i, n), bl > 0 && !l && tn && (i.shapeFlag & 6 ? tn[tn.indexOf(e)] = i : tn.push(i)), i.patchFlag = -2, i;
  }
  if (sm(e) && (e = e.__vccOpts), t) {
    t = Yh(t);
    let { class: i, style: o } = t;
    i && !mt(i) && (t.class = Ee(i)), ct(o) && (/* @__PURE__ */ bo(o) && !Ke(o) && (o = rn({}, o)), t.style = $t(o));
  }
  const a = mt(e) ? 1 : da(e) ? 128 : La(e) ? 64 : ct(e) ? 4 : et(e) ? 2 : 0;
  return c(
    e,
    t,
    n,
    r,
    s,
    a,
    l,
    !0
  );
}
function Yh(e) {
  return e ? /* @__PURE__ */ bo(e) ? rn({}, e) : Kd(e) ? rn({}, e[rf] || e) : e : null;
}
function Hr(e, t, n = !1, r = !1) {
  const { props: s, ref: l, patchFlag: a, children: i, transition: o } = e, u = t ? Qh(s || {}, t) : s, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Jd(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && l ? Ke(l) ? l.concat(ta(t)) : [l, ta(t)] : ta(t)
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
    patchFlag: t && e.type !== pe ? a === -1 ? 16 : a | 16 : a,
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
    ssContent: e.ssContent && Hr(e.ssContent),
    ssFallback: e.ssFallback && Hr(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return o && r && ps(
    d,
    o.clone(d)
  ), d;
}
function Xn(e = " ", t = 0) {
  return me(Oa, null, e, t);
}
function Qs(e, t) {
  const n = me(ea, null, e);
  return n.staticCount = t, n;
}
function se(e = "", t = !1) {
  return t ? (T(), Gt(dn, null, e)) : me(dn, null, e);
}
function Mn(e) {
  return e == null || typeof e == "boolean" ? me(dn) : Ke(e) ? me(
    pe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Da(e) ? Vn(e) : me(Oa, null, String(e));
}
function Vn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Hr(e);
}
function fa(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (Ke(t))
    n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), fa(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = t._;
      !s && !Kd(t) ? t._ctx = en : s === 3 && en && (en.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (et(t)) {
    if (r & 65) {
      fa(e, { default: t });
      return;
    }
    t = { default: t, _ctx: en }, n = 32;
  } else
    t = String(t), r & 64 ? (n = 16, t = [Xn(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Qh(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const s in r)
      if (s === "class")
        t.class !== r.class && (t.class = Ee([t.class, r.class]));
      else if (s === "style")
        t.style = $t([t.style, r.style]);
      else if (Ta(s)) {
        const l = t[s], a = r[s];
        a && l !== a && !(Ke(l) && l.includes(a)) ? t[s] = l ? [].concat(l, a) : a : a == null && l == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Ca(s) && (t[s] = a);
      } else s !== "" && (t[s] = r[s]);
  }
  return t;
}
function cn(e, t, n, r = null) {
  Dn(e, t, 7, [
    n,
    r
  ]);
}
const Xh = /* @__PURE__ */ Fd();
let Zd = 0;
function Jh() {
  return Zd;
}
function Zh(e, t, n) {
  const r = e.type, s = (t ? t.appContext : e.appContext) || Xh, l = {
    uid: Zd++,
    vnode: e,
    type: r,
    parent: t,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new dd(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(s.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Fh(r, s),
    emitsOptions: Ah(r, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ot,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: ot,
    data: ot,
    props: ot,
    attrs: ot,
    slots: ot,
    refs: ot,
    setupState: ot,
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
  return l.ctx = { _: l }, l.root = t ? t.root : l, l.emit = Mh.bind(null, l), e.ce && e.ce(l), l;
}
let jt = null;
const ef = () => jt || en;
let pa, yl;
{
  const e = Ia(), t = (n, r) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(r), (l) => {
      s.length > 1 ? s.forEach((a) => a(l)) : s[0](l);
    };
  };
  pa = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => jt = n
  ), yl = t(
    "__VUE_SSR_SETTERS__",
    (n) => wl = n
  );
}
const ko = (e) => {
  const t = jt;
  return pa(e), e.scope.on(), () => {
    e.scope.off(), pa(t);
  };
}, vc = () => {
  jt && jt.scope.off(), pa(null);
};
function tf(e) {
  return e.vnode.shapeFlag & 4;
}
let wl = !1;
function em(e, t = !1, n = !1) {
  t && yl(t);
  const { props: r, children: s } = e.vnode, l = tf(e);
  Dh(e, r, l, t), Bh(e, s, n || t);
  const a = l ? tm(e, t) : void 0;
  return t && yl(!1), a;
}
function tm(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ch);
  const { setup: r } = n;
  if (r) {
    tr();
    const s = e.setupContext = r.length > 1 ? rm(e) : null, l = ko(e), a = Sl(
      r,
      e,
      0,
      [
        e.props,
        s
      ]
    ), i = rd(a);
    if (nr(), l(), (i || e.sp) && !Nr(e) && gh(e), i) {
      if (a.then(vc, vc), t)
        return a.then((o) => {
          yl(!0);
          try {
            bc(e, o, t);
          } finally {
            yl(!1);
          }
        }).catch((o) => {
          Aa(o, e, 0, void 0, !0), e.ssrRender = (u, d) => d("<!---->");
        });
      e.asyncDep = a;
    } else
      bc(e, a);
  } else
    nf(e);
}
function bc(e, t, n) {
  et(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ct(t) && (e.setupState = Id(t)), nf(e);
}
function nf(e, t, n) {
  const r = e.type;
  e.render || (e.render = r.render || Or);
}
const rf = /* @__PURE__ */ Symbol(), nm = {
  get(e, t) {
    return Tt(e, "get", ""), t === rf ? e : e[t];
  }
};
function rm(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, nm),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Na(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Id(Gs(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in sl)
        return sl[n](e);
    },
    has(t, n) {
      return n in t || n in sl;
    }
  })) : e.proxy;
}
function ji(e, t = !0) {
  return et(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function sm(e) {
  return et(e) && "__vccOpts" in e;
}
const ye = (e, t) => /* @__PURE__ */ nh(e, t, wl), lm = "3.5.47";
/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Gi;
const yc = typeof window < "u" && window.trustedTypes;
if (yc)
  try {
    Gi = /* @__PURE__ */ yc.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const sf = Gi ? (e) => Gi.createHTML(e) : (e) => e, am = "http://www.w3.org/2000/svg", im = "http://www.w3.org/1998/Math/MathML", qn = typeof document < "u" ? document : null, wc = qn && /* @__PURE__ */ qn.createElement("template"), om = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, r) => {
    const s = t === "svg" ? qn.createElementNS(am, e) : t === "mathml" ? qn.createElementNS(im, e) : n ? qn.createElement(e, { is: n }) : qn.createElement(e);
    return e === "select" && r && r.multiple != null && s.setAttribute("multiple", r.multiple), s;
  },
  createText: (e) => qn.createTextNode(e),
  createComment: (e) => qn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => qn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, r, s, l) {
    const a = n ? n.previousSibling : t.lastChild;
    if (s && (s === l || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), n), !(s === l || !(s = s.nextSibling)); )
        ;
    else {
      wc.innerHTML = sf(
        r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e
      );
      const i = wc.content;
      if (r === "svg" || r === "mathml") {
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
}, cm = /* @__PURE__ */ Symbol("_vtc");
function um(e, t, n) {
  const r = e[cm];
  r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ha = /* @__PURE__ */ Symbol("_vod"), lf = /* @__PURE__ */ Symbol("_vsh"), dm = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[ha] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Fs(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: r }) {
    !t != !n && (r ? t ? (r.beforeEnter(e), Fs(e, !0), r.enter(e)) : r.leave(e, () => {
      Fs(e, !1);
    }) : Fs(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Fs(e, t);
  }
};
function Fs(e, t) {
  e.style.display = t ? e[ha] : "none", e[lf] = !t;
}
const fm = /* @__PURE__ */ Symbol(""), pm = /(?:^|;)\s*display\s*:/;
function hm(e, t, n) {
  const r = e.style, s = mt(n);
  let l = !1;
  if (n && !s) {
    if (t)
      if (mt(t))
        for (const a of t.split(";")) {
          const i = a.slice(0, a.indexOf(":")).trim();
          n[i] == null && Xs(r, i, "");
        }
      else
        for (const a in t)
          n[a] == null && Xs(r, a, "");
    for (const a in n) {
      a === "display" && (l = !0);
      const i = n[a];
      i != null ? gm(
        e,
        a,
        !mt(t) && t ? t[a] : void 0,
        i
      ) || Xs(r, a, i) : Xs(r, a, "");
    }
  } else if (s) {
    if (t !== n) {
      const a = r[fm];
      a && (n += ";" + a), r.cssText = n, l = pm.test(n);
    }
  } else t && e.removeAttribute("style");
  ha in e && ((!s || t !== n) && (e[ha] = l ? r.display : ""), e[lf] && (r.display = "none"));
}
const ql = /\s*!important$/;
function Xs(e, t, n) {
  if (Ke(n))
    n.forEach((r) => Xs(e, t, r));
  else if (n == null && (n = ""), t.startsWith("--"))
    ql.test(n) ? e.setProperty(t, n.replace(ql, ""), "important") : e.setProperty(t, n);
  else {
    const r = mm(e, t);
    ql.test(n) ? e.setProperty(
      br(r),
      n.replace(ql, ""),
      "important"
    ) : e[r] = n;
  }
}
const xc = ["Webkit", "Moz", "ms"], oi = {};
function mm(e, t) {
  const n = oi[t];
  if (n)
    return n;
  let r = Wt(t);
  if (r !== "filter" && r in e)
    return oi[t] = r;
  r = Ra(r);
  for (let s = 0; s < xc.length; s++) {
    const l = xc[s] + r;
    if (l in e)
      return oi[t] = l;
  }
  return t;
}
function gm(e, t, n, r) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && mt(r) && n === r;
}
const kc = "http://www.w3.org/1999/xlink";
function _c(e, t, n, r, s, l = Ap(t)) {
  r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(kc, t.slice(6, t.length)) : e.setAttributeNS(kc, t, n) : n == null || l && !id(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    l ? "" : On(n) ? String(n) : n
  );
}
function Sc(e, t, n, r, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? sf(n) : n);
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
    i === "boolean" ? n = id(n) : n == null && i === "string" ? (n = "", a = !0) : i === "number" && (n = 0, a = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  a && e.removeAttribute(s || t);
}
function Mr(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function vm(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
const Tc = /* @__PURE__ */ Symbol("_vei");
function bm(e, t, n, r, s = null) {
  const l = e[Tc] || (e[Tc] = {}), a = l[t];
  if (r && a)
    a.value = r;
  else {
    const [i, o] = xm(t);
    if (r) {
      const u = l[t] = Sm(
        r,
        s
      );
      Mr(e, i, u, o);
    } else a && (vm(e, i, a, o), l[t] = void 0);
  }
}
const ym = /(Once|Passive|Capture)$/, wm = /^on:?(?:Once|Passive|Capture)$/;
function xm(e) {
  let t, n;
  for (; (n = e.match(ym)) && !wm.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : br(e.slice(2)), t];
}
let ci = 0;
const km = /* @__PURE__ */ Promise.resolve(), _m = () => ci || (km.then(() => ci = 0), ci = Date.now());
function Sm(e, t) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    const s = n.value;
    if (Ke(s)) {
      const l = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        l.call(r), r._stopped = !0;
      };
      const a = s.slice(), i = [r];
      for (let o = 0; o < a.length && !r._stopped; o++) {
        const u = a[o];
        u && Dn(
          u,
          t,
          5,
          i
        );
      }
    } else
      Dn(
        s,
        t,
        5,
        [r]
      );
  };
  return n.value = e, n.attached = _m(), n;
}
const Cc = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Tm = (e, t, n, r, s, l) => {
  const a = s === "svg";
  t === "class" ? um(e, r, a) : t === "style" ? hm(e, n, r) : Ta(t) ? Ca(t) || bm(e, t, n, r, l) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Cm(e, t, r, a)) ? (Sc(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && _c(e, t, r, a, l, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Em(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !mt(r))) ? Sc(e, Wt(t), r, l, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), _c(e, t, r, a));
};
function Cm(e, t, n, r) {
  if (r)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Cc(t) && et(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return Cc(t) && mt(n) ? !1 : t in e;
}
function Em(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const r = Wt(t);
  return Array.isArray(n) ? n.some((s) => Wt(s) === r) : Object.keys(n).some((s) => Wt(s) === r);
}
const ma = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ke(t) ? (n) => fs(t, n) : t;
};
function Rm(e) {
  e.target.composing = !0;
}
function Ec(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Lr = /* @__PURE__ */ Symbol("_assign"), Wl = /* @__PURE__ */ Symbol("_initialValue");
function ui(e, t, n) {
  return t && (e = e.trim()), n && (e = uo(e)), e;
}
const Vt = {
  created(e, { modifiers: { lazy: t, trim: n, number: r } }, s) {
    e.parentNode && (e.type === "text" ? e[Wl] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Wl] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Lr] = ma(s);
    const l = r || s.props && s.props.type === "number";
    Mr(e, t ? "change" : "input", (a) => {
      a.target.composing || e[Lr](ui(e.value, n, l));
    }), (n || l) && Mr(e, "change", () => {
      e.value = ui(e.value, n, l);
    }), t || (Mr(e, "compositionstart", Rm), Mr(e, "compositionend", Ec), Mr(e, "change", Ec));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
    const s = t ?? "", l = e[Wl];
    delete e[Wl], l !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== l ? e[Lr](ui(e.value, n, r)) : e.value = s;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: s, number: l } }, a) {
    if (e[Lr] = ma(a), e.composing) return;
    const i = (l || e.type === "number") && !/^0\d/.test(e.value) ? uo(e.value) : e.value, o = t ?? "";
    if (i === o)
      return;
    const u = e.getRootNode();
    (u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (r && t === n || s && e.value.trim() === o) || (e.value = o);
  }
}, Im = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Lr] = ma(n), Mr(e, "change", () => {
      const r = e._modelValue, s = Mm(e), l = e.checked, a = e[Lr];
      if (Ke(r)) {
        const i = od(r, s), o = i !== -1;
        if (l && !o)
          a(r.concat(s));
        else if (!l && o) {
          const u = [...r];
          u.splice(i, 1), a(u);
        }
      } else if (ys(r)) {
        const i = new Set(r);
        l ? i.add(s) : i.delete(s), a(i);
      } else
        a(af(e, l));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Rc,
  beforeUpdate(e, t, n) {
    e[Lr] = ma(n), Rc(e, t, n);
  }
};
function Rc(e, { value: t, oldValue: n }, r) {
  e._modelValue = t;
  let s;
  if (Ke(t))
    s = od(t, r.props.value) > -1;
  else if (ys(t))
    s = t.has(r.props.value);
  else {
    if (t === n) return;
    s = ks(t, af(e, !0));
  }
  e.checked !== s && (e.checked = s);
}
function Mm(e) {
  return "_value" in e ? e._value : e.value;
}
function af(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Am = ["ctrl", "shift", "alt", "meta"], Lm = {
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
  exact: (e, t) => Am.some((n) => e[`${n}Key`] && !t.includes(n))
}, Zt = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), r = t.join(".");
  return n[r] || (n[r] = ((s, ...l) => {
    for (let a = 0; a < t.length; a++) {
      const i = Lm[t[a]];
      if (i && i(s, t)) return;
    }
    return e(s, ...l);
  }));
}, $m = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, jn = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), r = t.join("."), s = n[r];
  if (s) return s;
  const l = t.some((a) => a === "left" || a === "right");
  return n[r] = ((a) => {
    if (!("key" in a))
      return l ? e(a) : void 0;
    const i = br(a.key);
    if (t.some(
      (o) => o === i || $m[o] === i
    ))
      return e(a);
  });
}, Pm = /* @__PURE__ */ rn({ patchProp: Tm }, om);
let Ic;
function Om() {
  return Ic || (Ic = zh(Pm));
}
const of = ((...e) => {
  const t = Om().createApp(...e), { mount: n } = t;
  return t.mount = (r) => {
    const s = Nm(r);
    if (!s) return;
    const l = t._component;
    !et(l) && !l.render && !l.template && (l.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const a = n(s, !1, Dm(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), a;
  }, t;
});
function Dm(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Nm(e) {
  return mt(e) ? document.querySelector(e) : e;
}
const cf = {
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
  "recall.settingsSaveError": "Failed to save settings: {message}",
  "recall.settingsRetrySave": "Retry Save",
  "recall.settingsRetryingSave": "Retrying…",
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
  "recall.credBusyHint": "Updating or migrating credential storage, please wait…",
  "recall.credErrorBanner": "Credential storage error: {message}",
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
  "recall.pushBudgetHint": "Tip: Max chars budgets both matched hits and neighbor lines (~200 chars per summary line); raise this budget when increasing topK or context lines.",
  "recall.pullSection": "Pull Tool search_summaries",
  "recall.pullEnable": "Enable Agent search tool",
  "recall.pullProfileHint": "Reminder: also enable extension/tt-persist-reader:search_summaries in your Agent Profile tool list so the model can invoke it.",
  "recall.pullTopK": "Default topK per query",
  "recall.pullExcludeRecent": "Default exclude recent",
  "recall.pullContextLines": "Default context lines",
  "recall.pullMaxTotalHits": "Max total hits",
  "recall.pullMaxTotalChars": "Max total chars",
  "recall.pullBudgetHint": "Tip: Max total chars budgets both matched hits and neighbor lines (~200 chars per summary line); raise this budget when increasing topK, max hits, or context lines.",
  "recall.pullAllowCustomPath": "Allow custom persist/ filePath tool argument",
  "recall.embeddingTitle": "Embedding Model",
  "recall.rerankTitle": "Rerank Model",
  "recall.rerankEnable": "Enable Rerank refinement (uses RRF fusion when off)",
  "recall.endpointLabel": "Endpoint URL",
  "recall.endpointHint": "Enter a base URL (e.g. .../v1) or full endpoint path; normalized automatically.",
  "recall.modelLabel": "Model ID",
  "recall.dimensionsLabel": "Dimensions (optional)",
  "recall.dimensionsPlaceholder": "Leave blank for default",
  "recall.dimensionsHint": "Leave blank to use the model’s native dimension automatically; only set for dynamic-dimension (MRL) models like qwen3.7-text-embedding-flash (256/512/768/1024).",
  "recall.dimensionsGuardrailWarn": "Warning: {model} supports dimensions {allowed}; {current} may be rejected by the provider.",
  "recall.queryInstructionLabel": "Query Instruction (optional)",
  "recall.queryInstructionPresetBtn": "Use novel recall preset",
  "recall.queryInstructionPlaceholder": "Leave blank to send raw queries; recommended for instruction-aware models like Qwen3 / BGE",
  "recall.queryInstructionHint": "Applied only to search queries as Instruct: ...\\nQuery: ...; document vectors are untouched, so editing this never requires rebuilding existing vectors.",
  "recall.queryInstructionCount": "{count} / {max} chars",
  "recall.queryInstructionOverLimit": "Exceeds {max} character limit; will be truncated by Unicode code points on save.",
  "recall.batchSizeLabel": "Batch size",
  "recall.batchSizeGuardrailWarn": "Warning: {model} max batch size is {max} (currently {current}); runtime will safely cap batches.",
  "recall.thresholdLabel": "Score threshold (optional)",
  "recall.thresholdPlaceholder": "Leave blank for none, e.g. 0.35",
  "recall.concurrencyLabel": "Concurrency",
  "recall.useProxy": "Route via TauriTavern /proxy/ (avoids browser CORS)",
  "recall.apiKeyLabel": "API Key",
  "recall.apiKeyConfigured": "Configured ({preview})",
  "recall.apiKeyConfiguredNoPreview": "Configured",
  "recall.apiKeyUnconfigured": "Not configured",
  "recall.apiKeyStatusError": "Credential error",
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
  "recall.testWithInstruction": "Tested with instruction",
  "recall.testErrorCode": "Code: {code}",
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
  "recall.indexForceRebuild": "Force Full Rebuild",
  "recall.indexForceRebuildHint": 'Incremental rebuild only embeds uncached entries; "Force Full Rebuild" discards and re-indexes the current model bucket (e.g. after auto-dimension changes).',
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
  "recall.tracesClearCurrentChat": "Clear Current Chat",
  "recall.tracesClearAll": "Clear All Traces",
  "recall.traceScopeCurrentChat": "Current Chat",
  "recall.traceScopeAllChats": "All Chats",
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
  "recall.traceWindowLinesCount": "{n} lines",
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
  "recall.reason.http-401": "Authentication failed (HTTP 401) — check your API key",
  "recall.reason.http-404": "Endpoint or model not found (HTTP 404) — verify URL and model ID",
  "recall.reason.http-429": "Rate limited or quota exceeded (HTTP 429) — retry later",
  "recall.reason.network-error": "Network error — verify endpoint, connectivity, or /proxy/ setting",
  "recall.reason.index-incomplete": "Vector index is incomplete; unindexed entries fell back to BM25",
  "recall.reason.events-truncated": "Running event stream was truncated; recall results may be partial",
  "recall.reason.late-prewarm": "Ran late prewarm fallback using refreshed latest user message",
  "recall.reason.dimension-mismatch-rebuild": "Vector dimension mismatch detected — run Force Full Rebuild to refresh bucket",
  "recall.reason.no-document": "No readable summary document found for the current chat",
  "recall.reason.timeout": "Recall timed out; returned partial results or skipped",
  "recall.reason.cancelled": "Recall cancelled",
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
  "recall.sandboxQueryLimitWarn": "Entered {total} non-empty queries, exceeding the maximum of {max}; the extra {dropped} will be ignored.",
  "recall.sandboxTopK": "Top K",
  "recall.sandboxExcludeRecent": "Exclude recent",
  "recall.sandboxContextLines": "Context lines",
  "recall.sandboxFilePath": "File path override (optional)",
  "recall.sandboxFilePathPlaceholder": "Leave empty for auto/default",
  "recall.sandboxRerankToggle": "Enable Rerank for this run (override)",
  "recall.sandboxRerankThreshold": "Temp rerank threshold",
  "recall.sandboxMaxTotalHitsHint": "Active effective max total hits: {maxHits} (higher of Pull cap {pullMaxHits} and topK, up to {limitMax}).",
  "recall.sandboxAppliedTitle": "Executed Parameters Snapshot",
  "recall.sandboxAppliedTopK": "topK {n}",
  "recall.sandboxAppliedExclude": "Exclude {n}",
  "recall.sandboxAppliedContext": "Context ±{n}",
  "recall.sandboxAppliedMaxHits": "Max hits {n}",
  "recall.sandboxAppliedRerankOn": "Rerank: On",
  "recall.sandboxAppliedRerankOnThreshold": "Rerank: On (threshold {threshold})",
  "recall.sandboxAppliedRerankOff": "Rerank: Off",
  "recall.sandboxAppliedFilePath": "Path: {path}",
  "recall.sandboxRun": "Run Search",
  "recall.sandboxRunning": "Searching…",
  "recall.sandboxCancel": "Cancel",
  "recall.sandboxEmptyQuery": "Enter at least one non-empty query.",
  "recall.sandboxNoHits": "No matching summary entries found.",
  "recall.sandboxRenderedTitle": "Timeline Output Sent to Model (renderedText)",
  "recall.sandboxRenderedHint": "This chronological renderedText is the sole summary text sent to the model (no duplicate hit-text JSON is injected).",
  "recall.sandboxCopyOutput": "Copy Output"
}, Fm = {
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
  "recall.settingsSaveError": "设置保存失败：{message}",
  "recall.settingsRetrySave": "重试保存",
  "recall.settingsRetryingSave": "正在重试…",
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
  "recall.credBusyHint": "正在更新或迁移密钥存储，请稍候…",
  "recall.credErrorBanner": "密钥存储错误：{message}",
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
  "recall.pushBudgetHint": "提示：注入最大字数同时计入命中条目与上下文邻行（每条摘要约 200 字）；若调高 topK 或上下文邻行，请同步调大字数预算。",
  "recall.pullSection": "按需检索工具 search_summaries",
  "recall.pullEnable": "启用 Agent 检索工具",
  "recall.pullProfileHint": "提示：需同时在 TauriTavern 的 Agent Profile 工具列表中启用 extension/tt-persist-reader:search_summaries，模型方可主动调用。",
  "recall.pullTopK": "默认每查条数 (topK)",
  "recall.pullExcludeRecent": "默认排除末尾行数",
  "recall.pullContextLines": "默认上下文邻行",
  "recall.pullMaxTotalHits": "合并总命中上限",
  "recall.pullMaxTotalChars": "返回最大字数",
  "recall.pullBudgetHint": "提示：返回最大字数同时计入命中条目与上下文邻行（每条摘要约 200 字）；若调高 topK、命中上限或上下文邻行，请同步调大字数预算。",
  "recall.pullAllowCustomPath": "允许工具参数指定自定义 persist/ 文件路径",
  "recall.embeddingTitle": "Embedding 向量模型",
  "recall.rerankTitle": "Rerank 重排模型",
  "recall.rerankEnable": "启用 Rerank 精排（关闭则使用 RRF 融合排序）",
  "recall.endpointLabel": "接口地址 (Endpoint URL)",
  "recall.endpointHint": "支持填写基础路径（如 .../v1）或完整接口路径，请求时将自动规范化。",
  "recall.modelLabel": "模型 ID",
  "recall.dimensionsLabel": "向量维度（可选）",
  "recall.dimensionsPlaceholder": "留空使用模型默认",
  "recall.dimensionsHint": "留空将自动使用模型原生维度；仅支持动态维度（MRL）的模型（如 qwen3.7-text-embedding-flash 的 256/512/768/1024）需手动指定。",
  "recall.dimensionsGuardrailWarn": "提示：{model} 常见支持维度为 {allowed}，当前值 {current} 可能被接口拒绝。",
  "recall.queryInstructionLabel": "查询任务指令（可选）",
  "recall.queryInstructionPresetBtn": "填入小说摘要推荐指令",
  "recall.queryInstructionPlaceholder": "留空直接发送原查询；适配 Qwen3 / BGE 等指令型 Embedding 模型",
  "recall.queryInstructionHint": "仅在检索查询时自动拼装为 Instruct: ...\\nQuery: ...，不影响已存文档向量，随时修改均无需重建向量索引。",
  "recall.queryInstructionCount": "{count} / {max} 字符",
  "recall.queryInstructionOverLimit": "超出 {max} 字符上限，保存时将按 Unicode 码点自动截断。",
  "recall.batchSizeLabel": "批处理大小 (batchSize)",
  "recall.batchSizeGuardrailWarn": "提示：{model} 单批上限为 {max}（当前 {current}）；运行时会自动按上限安全分批。",
  "recall.thresholdLabel": "重排阈值（可选）",
  "recall.thresholdPlaceholder": "留空不过滤，如 0.35",
  "recall.concurrencyLabel": "并发请求数",
  "recall.useProxy": "通过 TauriTavern /proxy/ 转发（避免浏览器跨域 CORS）",
  "recall.apiKeyLabel": "API Key",
  "recall.apiKeyConfigured": "已配置 ({preview})",
  "recall.apiKeyConfiguredNoPreview": "已配置",
  "recall.apiKeyUnconfigured": "未配置",
  "recall.apiKeyStatusError": "读取/存储异常",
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
  "recall.testWithInstruction": "已验证查询指令",
  "recall.testErrorCode": "错误码：{code}",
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
  "recall.indexForceRebuild": "强制全量重建",
  "recall.indexForceRebuildHint": "增量重建仅嵌入未缓存条目；“强制全量重建”会丢弃当前聊天当前模型桶的旧向量并重新索引（如默认维度变化后）。",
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
  "recall.tracesClearCurrentChat": "清空当前聊天",
  "recall.tracesClearAll": "清空全部日志",
  "recall.traceScopeCurrentChat": "当前聊天",
  "recall.traceScopeAllChats": "全部聊天",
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
  "recall.traceWindowLinesCount": "{n} 行",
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
  "recall.reason.http-401": "认证失败 (HTTP 401)，请检查 API Key 是否有效",
  "recall.reason.http-404": "接口路径或模型不存在 (HTTP 404)，请检查接口地址与模型 ID",
  "recall.reason.http-429": "请求频率超限或配额不足 (HTTP 429)，请稍后重试",
  "recall.reason.network-error": "网络请求失败，请检查接口地址、网络连接或 /proxy/ 转发设置",
  "recall.reason.index-incomplete": "向量索引未完整覆盖当前摘要，未索引条目已降级使用 BM25",
  "recall.reason.events-truncated": "运行中事件流读取被截断，本次检索结果可能不完整",
  "recall.reason.late-prewarm": "生成后置阶段执行了延迟预热（使用最新用户消息补检）",
  "recall.reason.dimension-mismatch-rebuild": "检测到向量维度不匹配，请执行强制全量重建以刷新当前模型桶",
  "recall.reason.no-document": "当前聊天未找到可读取的摘要文件",
  "recall.reason.timeout": "检索超时，已按预算返回部分结果或跳过",
  "recall.reason.cancelled": "检索已取消",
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
  "recall.sandboxQueryLimitWarn": "已输入 {total} 条非空查询，超出单次最多 {max} 条上限；超出部分的 {dropped} 条将被忽略。",
  "recall.sandboxTopK": "每查 topK",
  "recall.sandboxExcludeRecent": "排除末尾行数",
  "recall.sandboxContextLines": "上下文邻行",
  "recall.sandboxFilePath": "指定文件路径（可选）",
  "recall.sandboxFilePathPlaceholder": "留空按默认路径探测",
  "recall.sandboxRerankToggle": "本次启用 Rerank（临时覆盖）",
  "recall.sandboxRerankThreshold": "临时重排阈值",
  "recall.sandboxMaxTotalHitsHint": "当前生效总命中上限：{maxHits} 条（取按需工具上限 {pullMaxHits} 与本次 topK 的较大值，最高 {limitMax} 条）。",
  "recall.sandboxAppliedTitle": "本次结果执行参数快照",
  "recall.sandboxAppliedTopK": "topK {n}",
  "recall.sandboxAppliedExclude": "排除末尾 {n}",
  "recall.sandboxAppliedContext": "邻行 ±{n}",
  "recall.sandboxAppliedMaxHits": "总命中上限 {n}",
  "recall.sandboxAppliedRerankOn": "重排：开启",
  "recall.sandboxAppliedRerankOnThreshold": "重排：开启（阈值 {threshold}）",
  "recall.sandboxAppliedRerankOff": "重排：关闭",
  "recall.sandboxAppliedFilePath": "路径：{path}",
  "recall.sandboxRun": "开始试搜",
  "recall.sandboxRunning": "检索中…",
  "recall.sandboxCancel": "取消检索",
  "recall.sandboxEmptyQuery": "请至少输入一条非空查询。",
  "recall.sandboxNoHits": "未命中符合条件的摘要条目。",
  "recall.sandboxRenderedTitle": "模型实际收到的时间线输出 (renderedText)",
  "recall.sandboxRenderedHint": "以下按时间线合并的 renderedText 即为模型实际收到的唯一摘要正文，不会重复注入冗余的命中 JSON 副本。",
  "recall.sandboxCopyOutput": "复制输出"
}, Um = {
  "zh-Hans": Fm,
  en: cf
}, _o = Symbol("tt-persist-reader-i18n");
function Bm(e) {
  return (typeof navigator < "u" ? navigator.language : "en").toLowerCase().startsWith("zh") ? "zh-Hans" : "en";
}
function So(e) {
  const t = Bm(), n = Um[t];
  function r(s, l) {
    let a = n[s] ?? cf[s] ?? s;
    if (l)
      for (const [i, o] of Object.entries(l))
        a = a.replaceAll(`{${i}}`, String(o));
    return a;
  }
  return { locale: t, t: r };
}
function Ct() {
  const e = yr(_o);
  return e || So();
}
const Hm = ["title", "aria-label"], zm = {
  key: 0,
  class: "ttpr-bubble-dot is-running",
  "aria-hidden": "true"
}, Km = {
  key: 1,
  class: "ttpr-bubble-dot is-new",
  "aria-hidden": "true"
}, Vl = 46, es = 14, qm = 6, Wm = /* @__PURE__ */ xt({
  __name: "FloatingBubble",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, { t: n } = Ct(), r = /* @__PURE__ */ ce(t.host.getViewport()), s = /* @__PURE__ */ ce(!1), l = /* @__PURE__ */ ce(null);
    let a = null, i = { x: 0, y: 0, originX: 0, originY: 0 }, o = !1, u = !1, d = null, v = !1, m = null;
    function x(A, E) {
      const I = Math.max(es, r.value.width - Vl - es), z = Math.max(es, r.value.height - Vl - es);
      return {
        x: Math.min(Math.max(es, Math.round(A)), I),
        y: Math.min(Math.max(es, Math.round(E)), z)
      };
    }
    const y = ye(() => {
      if (l.value)
        return x(l.value.x, l.value.y);
      const A = t.settings.state.bubbleX, E = t.settings.state.bubbleY;
      return A !== null && E !== null ? x(A, E) : x(r.value.width - Vl - 18, r.value.height - Vl - 110);
    }), C = ye(() => ({
      left: `${y.value.x}px`,
      top: `${y.value.y}px`
    }));
    function L() {
      u = !1, d !== null && (clearTimeout(d), d = null);
    }
    function g() {
      L(), u = !0, d = setTimeout(() => {
        u = !1, d = null;
      }, 350);
    }
    function b(A) {
      if (a !== null || A.button !== 0 && A.pointerType === "mouse") return;
      a = A.pointerId;
      const E = A.currentTarget;
      try {
        E?.setPointerCapture?.(A.pointerId);
      } catch {
      }
      const I = y.value;
      i = { x: A.clientX, y: A.clientY, originX: I.x, originY: I.y }, o = !1, s.value = !0;
    }
    function p(A) {
      if (!s.value || A.pointerId !== a) return;
      const E = A.clientX - i.x, I = A.clientY - i.y;
      !o && Math.hypot(E, I) >= qm && (o = !0), o && (l.value = x(i.originX + E, i.originY + I));
    }
    function _(A) {
      if (!s.value || A.pointerId !== a) return;
      const E = A.currentTarget;
      try {
        E?.releasePointerCapture?.(A.pointerId);
      } catch {
      }
      const I = o, z = l.value;
      if (a = null, s.value = !1, l.value = null, o = !1, I && z) {
        g();
        const K = x(z.x, z.y);
        t.settings.update({ bubbleX: K.x, bubbleY: K.y });
      }
    }
    function S(A) {
      a !== null && A.pointerId !== a || a === null && !s.value || (o && g(), a = null, s.value = !1, l.value = null, o = !1);
    }
    function k() {
      if (u) {
        L();
        return;
      }
      t.controller.toggle();
    }
    return _s(async () => {
      const A = await t.host.subscribeViewport((E) => {
        v || (r.value = E);
      });
      if (v) {
        A();
        return;
      }
      m = A;
    }), Ss(() => {
      v = !0, m?.(), m = null, L();
    }), (A, E) => e.settings.state.showFloatingBubble ? (T(), R("button", {
      key: 0,
      type: "button",
      class: Ee(["ttpr-bubble", {
        "is-dragging": s.value,
        "is-open": e.controller.isOpen.value,
        "is-running": e.controller.isAgentRunning.value
      }]),
      style: $t(C.value),
      title: f(n)("app.bubbleTitle"),
      "aria-label": f(n)("app.bubbleTitle"),
      onPointerdown: b,
      onPointermove: p,
      onPointerup: _,
      onPointercancel: S,
      onLostpointercapture: S,
      onClick: k
    }, [
      E[0] || (E[0] = Qs('<span class="ttpr-bubble-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path><path d="M8 7h8"></path><path d="M8 11h6"></path></svg></span>', 1)),
      e.controller.isAgentRunning.value ? (T(), R("span", zm)) : e.controller.hasNewVersionNotice.value ? (T(), R("span", Km)) : se("", !0)
    ], 46, Hm)) : se("", !0);
  }
});
function fr(e) {
  return [e.runId, e.stateId].map(encodeURIComponent).join(":");
}
function Vm(e, t, n, r) {
  return [e, t, fr({ runId: n, stateId: r })].join(":");
}
function Mc(e) {
  return !(!e || typeof e != "object" || typeof e.runId != "string" || !e.runId.trim() || typeof e.persistStateId != "string" || !e.persistStateId.trim() || typeof e.persistStateStatus == "string" && e.persistStateStatus.length > 0 && e.persistStateStatus !== "committed");
}
function Ac(e, t = 72) {
  if (typeof e != "string") return "";
  const n = e.replace(/\s+/g, " ").trim();
  return n.length <= t ? n : `${n.slice(0, t - 1)}…`;
}
function jm(e) {
  const t = e.swipe_info;
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t)) {
    const r = [];
    for (let s = 0; s < t.length; s++) {
      const l = t[s];
      l && typeof l == "object" && r.push([s, l]);
    }
    return r;
  }
  const n = [];
  for (const [r, s] of Object.entries(t)) {
    const l = Number(r);
    Number.isInteger(l) && l >= 0 && s && typeof s == "object" && n.push([l, s]);
  }
  return n.sort((r, s) => r[0] - s[0]), n;
}
function Gm(e, t) {
  return !!(e.extra?.tt_swipe_cold === !0 || Array.isArray(e.swipes) && (e.swipes.some((n) => n === null) || e.swipes.length > 1 && t < e.swipes.length));
}
function Ym(e, t) {
  if (!e || e.is_user === !0 || e.is_system === !0)
    return null;
  const n = typeof e.swipe_id == "number" && Number.isInteger(e.swipe_id) && e.swipe_id >= 0 ? e.swipe_id : 0, r = typeof e.name == "string" && e.name.trim() ? e.name.trim() : "Assistant", s = jm(e), l = new Map(s), a = e.extra?.tauritavern?.agent;
  l.has(n) || l.set(n, {});
  const i = [];
  for (const [u, d] of l) {
    const v = u === n;
    let m = d.extra?.tauritavern?.agent;
    if (v && a) {
      if (Mc(a)) m = a;
      else if (a.runId === m?.runId && a.persistStateStatus) continue;
    }
    if (!Mc(m)) continue;
    const x = Array.isArray(e.swipes) ? e.swipes[u] : void 0;
    i.push({
      id: Vm(t, u, m.runId, m.persistStateId),
      messageIndex: t,
      swipeIndex: u,
      isActiveSwipe: u === n,
      runId: m.runId,
      stateId: m.persistStateId,
      baseStateId: typeof m.persistBaseStateId == "string" && m.persistBaseStateId.trim() ? m.persistBaseStateId.trim() : null,
      changeCount: typeof m.persistChangeCount == "number" ? m.persistChangeCount : 0,
      status: m.persistStateStatus ?? "committed",
      characterName: r,
      previewSnippet: Ac(x ?? (u === n ? e.mes : "")),
      timestamp: d.gen_finished ?? d.send_date ?? e.send_date
    });
  }
  i.sort((u, d) => u.swipeIndex - d.swipeIndex);
  const o = i.find((u) => u.isActiveSwipe) ?? null;
  return {
    messageIndex: t,
    activeSwipeIndex: n,
    characterName: r,
    swipes: i,
    activeVersion: o,
    hasColdSwipes: Gm(e, s.length),
    hasAnyPersist: i.length > 0,
    previewSnippet: o?.previewSnippet || Ac(e.mes)
  };
}
function al(e, t, n) {
  const r = [];
  for (let s = e.length - 1; s >= 0; s--) {
    const l = Ym(e[s], t + s);
    l && l.hasAnyPersist && r.push(l);
  }
  return r;
}
function Yi(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    n.set(r.messageIndex, r);
  for (const r of t)
    n.set(r.messageIndex, r);
  return [...n.values()].sort((r, s) => s.messageIndex - r.messageIndex);
}
function To(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e].sort((r, s) => r.messageIndex - s.messageIndex);
  for (const r of n)
    for (const s of r.swipes) {
      const l = t.get(s.stateId) ?? [];
      l.push(s), t.set(s.stateId, l);
    }
  return t;
}
function Cr(e, t) {
  if (!t) return null;
  for (const n of e)
    for (const r of n.swipes)
      if (r.id === t) return r;
  return null;
}
function il(e, t, n = To(t)) {
  if (!e.baseStateId) return null;
  const r = n.get(e.baseStateId) ?? [];
  for (let s = r.length - 1; s >= 0; s--) {
    const l = r[s];
    if (l.id !== e.id && (l.messageIndex < e.messageIndex || l.messageIndex === e.messageIndex && l.swipeIndex < e.swipeIndex))
      return l;
  }
  return null;
}
function Lc(e, t) {
  for (const n of e) {
    const r = n.activeVersion;
    if (r && (!t || !t.has(r.runId)))
      return r;
    for (let s = n.swipes.length - 1; s >= 0; s--) {
      const l = n.swipes[s];
      if (!t || !t.has(l.runId))
        return l;
    }
  }
  return null;
}
function Co(e, t = 8) {
  if (!e) return "—";
  const n = e.startsWith("run_") ? e.slice(4) : e;
  return n.length <= t ? n : n.slice(0, t);
}
const xl = [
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
], Qm = new Set(xl.map((e) => e.id)), Xm = /* @__PURE__ */ new Set(["theme", "editorial", "serif", "sans", "system", "host"]), Jm = /* @__PURE__ */ new Set(["narrow", "comfortable", "wide"]), vn = {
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
}, $c = "tt-persist-reader", Pc = "settings", uf = "tt-persist-reader:settings", Zm = 150;
function eg(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(5, Math.min(50, Math.round(t))) : vn.defaultFloorLimit;
}
function tg(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(13, Math.min(22, Math.round(t))) : vn.fontSize;
}
function Oc(e) {
  if (!e || typeof e != "object")
    return { ...vn };
  const t = e;
  return {
    showFloatingBubble: typeof t.showFloatingBubble == "boolean" ? t.showFloatingBubble : vn.showFloatingBubble,
    bubbleX: typeof t.bubbleX == "number" && Number.isFinite(t.bubbleX) ? t.bubbleX : null,
    bubbleY: typeof t.bubbleY == "number" && Number.isFinite(t.bubbleY) ? t.bubbleY : null,
    theme: typeof t.theme == "string" && Qm.has(t.theme) ? t.theme : vn.theme,
    fontPairing: typeof t.fontPairing == "string" && Xm.has(t.fontPairing) ? t.fontPairing : vn.fontPairing,
    fontSize: tg(t.fontSize),
    readingWidth: typeof t.readingWidth == "string" && Jm.has(t.readingWidth) ? t.readingWidth : vn.readingWidth,
    focusMode: typeof t.focusMode == "boolean" ? t.focusMode : vn.focusMode,
    markdownRenderer: t.markdownRenderer === "legacy" ? "legacy" : "gfm",
    defaultDiffLayout: t.defaultDiffLayout === "split" ? "split" : "unified",
    defaultFloorLimit: eg(t.defaultFloorLimit),
    showChangedFilesOnly: typeof t.showChangedFilesOnly == "boolean" ? t.showChangedFilesOnly : vn.showChangedFilesOnly,
    showToc: typeof t.showToc == "boolean" ? t.showToc : vn.showToc
  };
}
function di(e) {
  if (!e || typeof e != "object")
    return { hasMeta: !1, updatedAt: 0, rev: 0 };
  const t = e, n = typeof t._updatedAt == "number" && Number.isFinite(t._updatedAt) && t._updatedAt > 0 ? t._updatedAt : 0, r = typeof t._rev == "number" && Number.isFinite(t._rev) && t._rev > 0 ? t._rev : 0;
  return {
    hasMeta: n > 0 || r > 0,
    updatedAt: n,
    rev: r
  };
}
function ng(e, t) {
  return t.hasMeta ? e.hasMeta ? t.updatedAt !== e.updatedAt ? t.updatedAt > e.updatedAt : t.rev > e.rev : !0 : !1;
}
function rg() {
  if (typeof localStorage > "u") return null;
  try {
    const e = localStorage.getItem(uf);
    if (!e) return null;
    const t = JSON.parse(e);
    return t && typeof t == "object" ? t : null;
  } catch {
    return null;
  }
}
function fi(e) {
  if (!(typeof localStorage > "u"))
    try {
      localStorage.setItem(uf, JSON.stringify(e));
    } catch {
    }
}
function sg(e) {
  const t = /* @__PURE__ */ _l({ ...vn });
  let n = null, r = 0, s = 0, l = 0, a = null, i = !1, o = [];
  function u(S, k) {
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
      _updatedAt: k,
      _rev: S
    };
  }
  function d() {
    const S = Date.now();
    return s = S > s ? S : s + 1, r += 1, { rev: r, updatedAt: s };
  }
  function v(S) {
    if (o.length === 0) return;
    const k = [];
    for (const A of o)
      A.targetRev <= S ? A.resolve() : k.push(A);
    o = k;
  }
  function m(S) {
    return l >= S ? Promise.resolve() : new Promise((k) => {
      o.push({ targetRev: S, resolve: k });
    });
  }
  async function x(S) {
    const k = e();
    if (k?.setJson)
      try {
        await k.setJson({
          namespace: $c,
          key: Pc,
          value: S
        }), fi(S);
        return;
      } catch (A) {
        console.warn("[Persist Reader] Failed to persist to api.extension.store, using local fallback.", A);
      }
    fi(S);
  }
  function y() {
    return a ? (i = !0, a) : (a = (async () => {
      try {
        for (; ; ) {
          n !== null && (clearTimeout(n), n = null), i = !1;
          const k = r;
          if (k <= l) {
            v(l);
            break;
          }
          const A = u(k, s);
          if (await x(A), l = Math.max(l, k), v(l), !(i && r > l))
            break;
        }
      } finally {
        a = null, i && r > l && y();
      }
    })(), a);
  }
  function C(S) {
    const k = m(S);
    return n !== null && clearTimeout(n), n = setTimeout(() => {
      n = null, y();
    }, Zm), k;
  }
  async function L() {
    const S = r;
    let k = null;
    const A = e();
    if (A?.tryGetJson)
      try {
        const z = await A.tryGetJson({ namespace: $c, key: Pc });
        z?.found && z.value && typeof z.value == "object" && (k = z.value);
      } catch (z) {
        console.warn("[Persist Reader] Failed to read from api.extension.store.", z);
      }
    const E = rg();
    if (r !== S)
      return;
    let I = null;
    if (k && E) {
      const z = di(k), K = di(E);
      I = ng(z, K) ? E : k;
    } else
      I = k ?? E;
    if (I) {
      const z = di(I);
      Object.assign(t, Oc(I)), s = Math.max(s, z.updatedAt), r = Math.max(r, z.rev), l = r;
    }
  }
  async function g(S) {
    const k = Oc({ ...t, ...S });
    Object.assign(t, k);
    const { rev: A } = d();
    await C(A);
  }
  async function b() {
    await g({ bubbleX: null, bubbleY: null });
  }
  async function p() {
    n !== null && (clearTimeout(n), n = null);
    const S = r;
    if (S > l) {
      fi(u(S, s));
      const k = m(S);
      y(), await k;
      return;
    }
    a && await a;
  }
  async function _() {
    await p(), n !== null && (clearTimeout(n), n = null);
  }
  return {
    state: t,
    load: L,
    update: g,
    resetBubblePosition: b,
    flush: p,
    dispose: _
  };
}
const df = [
  {
    match: "qwen3.7-text-embedding-flash",
    label: "qwen3.7-text-embedding-flash",
    allowedDimensions: [256, 512, 768, 1024],
    maxBatchSize: 20
  },
  {
    match: "text-embedding-v4",
    label: "text-embedding-v4",
    allowedDimensions: [64, 128, 256, 512, 768, 1024, 1536, 2048],
    maxBatchSize: 10
  },
  {
    match: "text-embedding-v3",
    label: "text-embedding-v3",
    allowedDimensions: [64, 128, 256, 512, 768, 1024],
    maxBatchSize: 10
  }
], F = {
  windowFrom: { min: 1, max: 500 },
  windowTo: { min: 1, max: 500 },
  pushUserMaxChars: { min: 50, max: 4e3 },
  pushTailLines: { min: 1, max: 50 },
  pushTimeoutMs: { min: 500, max: 6e4 },
  pushMaxChars: { min: 100, max: 2e4 },
  pushTopK: { min: 1, max: 20 },
  pullTopK: { min: 1, max: 10 },
  sandboxTopK: { min: 1, max: 20 },
  excludeRecentLines: { min: 0, max: 500 },
  contextLines: { min: 0, max: 3 },
  maxTotalHits: { min: 1, max: 50 },
  pullMaxTotalChars: { min: 200, max: 4e4 },
  embeddingDimensions: { min: 1, max: 65536 },
  embeddingBatchSize: { min: 1, max: 128 },
  queryInstructionMaxCodePoints: 500,
  queryTotalMaxCodePoints: 2400,
  rerankThreshold: { min: 0, max: 1 }
}, Tl = Symbol("tt-persist-reader-recall-ui"), lg = ["width", "height"], ag = {
  key: 3,
  d: "m9 18 6-6-6-6"
}, ig = {
  key: 4,
  d: "m6 9 6 6 6-6"
}, og = {
  key: 5,
  d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"
}, cg = {
  key: 6,
  d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"
}, ug = {
  key: 13,
  d: "M20 6 9 17l-5-5"
}, dg = {
  key: 15,
  d: "m18 15-6-6-6 6"
}, fg = {
  key: 16,
  d: "m6 9 6 6 6-6"
}, pg = {
  key: 24,
  d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
}, hg = {
  key: 28,
  d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
}, mg = {
  key: 30,
  points: "6 3 20 12 6 21 6 3"
}, gg = {
  key: 31,
  width: "14",
  height: "14",
  x: "5",
  y: "5",
  rx: "2"
}, Te = /* @__PURE__ */ xt({
  __name: "Icon",
  props: {
    name: {},
    size: { default: 15 }
  },
  setup(e) {
    return (t, n) => (T(), R("svg", {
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
      e.name === "book" ? (T(), R(pe, { key: 0 }, [
        n[0] || (n[0] = c("path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" }, null, -1)),
        n[1] || (n[1] = c("path", { d: "M8 7h8" }, null, -1)),
        n[2] || (n[2] = c("path", { d: "M8 11h5" }, null, -1))
      ], 64)) : e.name === "refresh" ? (T(), R(pe, { key: 1 }, [
        n[3] || (n[3] = c("path", { d: "M21 12a9 9 0 1 1-2.64-6.36" }, null, -1)),
        n[4] || (n[4] = c("path", { d: "M21 3v6h-6" }, null, -1))
      ], 64)) : e.name === "close" ? (T(), R(pe, { key: 2 }, [
        n[5] || (n[5] = c("path", { d: "M18 6 6 18" }, null, -1)),
        n[6] || (n[6] = c("path", { d: "m6 6 12 12" }, null, -1))
      ], 64)) : e.name === "chevron-right" ? (T(), R("path", ag)) : e.name === "chevron-down" ? (T(), R("path", ig)) : e.name === "folder" ? (T(), R("path", og)) : e.name === "folder-open" ? (T(), R("path", cg)) : e.name === "file-text" ? (T(), R(pe, { key: 7 }, [
        n[7] || (n[7] = Qs('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path>', 5))
      ], 64)) : e.name === "file-code" ? (T(), R(pe, { key: 8 }, [
        n[8] || (n[8] = c("path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }, null, -1)),
        n[9] || (n[9] = c("path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }, null, -1)),
        n[10] || (n[10] = c("path", { d: "m10 13-2 2 2 2" }, null, -1)),
        n[11] || (n[11] = c("path", { d: "m14 17 2-2-2-2" }, null, -1))
      ], 64)) : e.name === "diff" ? (T(), R(pe, { key: 9 }, [
        n[12] || (n[12] = c("path", { d: "M12 3v14" }, null, -1)),
        n[13] || (n[13] = c("path", { d: "M5 10h14" }, null, -1)),
        n[14] || (n[14] = c("path", { d: "M5 21h14" }, null, -1))
      ], 64)) : e.name === "code" ? (T(), R(pe, { key: 10 }, [
        n[15] || (n[15] = c("path", { d: "m16 18 6-6-6-6" }, null, -1)),
        n[16] || (n[16] = c("path", { d: "m8 6-6 6 6 6" }, null, -1))
      ], 64)) : e.name === "eye" ? (T(), R(pe, { key: 11 }, [
        n[17] || (n[17] = c("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }, null, -1)),
        n[18] || (n[18] = c("circle", {
          cx: "12",
          cy: "12",
          r: "3"
        }, null, -1))
      ], 64)) : e.name === "copy" ? (T(), R(pe, { key: 12 }, [
        n[19] || (n[19] = c("rect", {
          width: "14",
          height: "14",
          x: "8",
          y: "8",
          rx: "2",
          ry: "2"
        }, null, -1)),
        n[20] || (n[20] = c("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }, null, -1))
      ], 64)) : e.name === "check" ? (T(), R("path", ug)) : e.name === "toc" ? (T(), R(pe, { key: 14 }, [
        n[21] || (n[21] = Qs('<path d="M3 5h1"></path><path d="M3 12h1"></path><path d="M3 19h1"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h9"></path>', 6))
      ], 64)) : e.name === "arrow-up" ? (T(), R("path", dg)) : e.name === "arrow-down" ? (T(), R("path", fg)) : e.name === "palette" ? (T(), R(pe, { key: 17 }, [
        n[22] || (n[22] = Qs('<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"></path>', 5))
      ], 64)) : e.name === "panel-left" ? (T(), R(pe, { key: 18 }, [
        n[23] || (n[23] = c("rect", {
          width: "18",
          height: "18",
          x: "3",
          y: "3",
          rx: "2"
        }, null, -1)),
        n[24] || (n[24] = c("path", { d: "M9 3v18" }, null, -1))
      ], 64)) : e.name === "swap" ? (T(), R(pe, { key: 19 }, [
        n[25] || (n[25] = c("path", { d: "m16 3 4 4-4 4" }, null, -1)),
        n[26] || (n[26] = c("path", { d: "M20 7H4" }, null, -1)),
        n[27] || (n[27] = c("path", { d: "m8 21-4-4 4-4" }, null, -1)),
        n[28] || (n[28] = c("path", { d: "M4 17h16" }, null, -1))
      ], 64)) : e.name === "info" ? (T(), R(pe, { key: 20 }, [
        n[29] || (n[29] = c("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }, null, -1)),
        n[30] || (n[30] = c("path", { d: "M12 16v-4" }, null, -1)),
        n[31] || (n[31] = c("path", { d: "M12 8h.01" }, null, -1))
      ], 64)) : e.name === "layers" ? (T(), R(pe, { key: 21 }, [
        n[32] || (n[32] = c("path", { d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" }, null, -1)),
        n[33] || (n[33] = c("path", { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" }, null, -1)),
        n[34] || (n[34] = c("path", { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" }, null, -1))
      ], 64)) : e.name === "sparkles" ? (T(), R(pe, { key: 22 }, [
        n[35] || (n[35] = c("path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }, null, -1)),
        n[36] || (n[36] = c("path", { d: "M20 3v4" }, null, -1)),
        n[37] || (n[37] = c("path", { d: "M22 5h-4" }, null, -1))
      ], 64)) : e.name === "sliders" ? (T(), R(pe, { key: 23 }, [
        n[38] || (n[38] = Qs('<line x1="21" x2="14" y1="4" y2="4"></line><line x1="10" x2="3" y1="4" y2="4"></line><line x1="21" x2="12" y1="12" y2="12"></line><line x1="8" x2="3" y1="12" y2="12"></line><line x1="21" x2="16" y1="20" y2="20"></line><line x1="12" x2="3" y1="20" y2="20"></line><line x1="14" x2="14" y1="2" y2="6"></line><line x1="8" x2="8" y1="10" y2="14"></line><line x1="16" x2="16" y1="18" y2="22"></line>', 9))
      ], 64)) : e.name === "activity" ? (T(), R("path", pg)) : e.name === "search" ? (T(), R(pe, { key: 25 }, [
        n[39] || (n[39] = c("circle", {
          cx: "11",
          cy: "11",
          r: "8"
        }, null, -1)),
        n[40] || (n[40] = c("path", { d: "m21 21-4.3-4.3" }, null, -1))
      ], 64)) : e.name === "database" ? (T(), R(pe, { key: 26 }, [
        n[41] || (n[41] = c("ellipse", {
          cx: "12",
          cy: "5",
          rx: "9",
          ry: "3"
        }, null, -1)),
        n[42] || (n[42] = c("path", { d: "M3 5v14a9 3 0 0 0 18 0V5" }, null, -1)),
        n[43] || (n[43] = c("path", { d: "M3 12a9 3 0 0 0 18 0" }, null, -1))
      ], 64)) : e.name === "key" ? (T(), R(pe, { key: 27 }, [
        n[44] || (n[44] = c("path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" }, null, -1)),
        n[45] || (n[45] = c("path", { d: "m21 2-9.6 9.6" }, null, -1)),
        n[46] || (n[46] = c("circle", {
          cx: "7.5",
          cy: "15.5",
          r: "5.5"
        }, null, -1))
      ], 64)) : e.name === "shield" ? (T(), R("path", hg)) : e.name === "trash" ? (T(), R(pe, { key: 29 }, [
        n[47] || (n[47] = c("path", { d: "M3 6h18" }, null, -1)),
        n[48] || (n[48] = c("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }, null, -1)),
        n[49] || (n[49] = c("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }, null, -1))
      ], 64)) : e.name === "play" ? (T(), R("polygon", mg)) : e.name === "stop" ? (T(), R("rect", gg)) : e.name === "alert" ? (T(), R(pe, { key: 32 }, [
        n[50] || (n[50] = c("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }, null, -1)),
        n[51] || (n[51] = c("path", { d: "M12 9v4" }, null, -1)),
        n[52] || (n[52] = c("path", { d: "M12 17h.01" }, null, -1))
      ], 64)) : e.name === "clock" ? (T(), R(pe, { key: 33 }, [
        n[53] || (n[53] = c("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }, null, -1)),
        n[54] || (n[54] = c("polyline", { points: "12 6 12 12 16 14" }, null, -1))
      ], 64)) : e.name === "terminal" ? (T(), R(pe, { key: 34 }, [
        n[55] || (n[55] = c("polyline", { points: "4 17 10 11 4 5" }, null, -1)),
        n[56] || (n[56] = c("line", {
          x1: "12",
          x2: "20",
          y1: "19",
          y2: "19"
        }, null, -1))
      ], 64)) : e.name === "plug" ? (T(), R(pe, { key: 35 }, [
        n[57] || (n[57] = c("path", { d: "M12 22v-5" }, null, -1)),
        n[58] || (n[58] = c("path", { d: "M9 8V2" }, null, -1)),
        n[59] || (n[59] = c("path", { d: "M15 8V2" }, null, -1)),
        n[60] || (n[60] = c("path", { d: "M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" }, null, -1))
      ], 64)) : se("", !0)
    ], 8, lg));
  }
}), vg = ["aria-label"], bg = { class: "ttpr-popover-head" }, yg = { class: "ttpr-popover-title" }, wg = ["aria-label"], xg = { class: "ttpr-popover-section" }, kg = { class: "ttpr-popover-label" }, _g = { class: "ttpr-theme-grid" }, Sg = ["onClick"], Tg = { class: "ttpr-swatch-lines" }, Cg = { class: "ttpr-theme-text" }, Eg = { class: "ttpr-theme-name" }, Rg = { class: "ttpr-theme-desc" }, Ig = { class: "ttpr-popover-section" }, Mg = { class: "ttpr-popover-label-row" }, Ag = { class: "ttpr-popover-label" }, Lg = { class: "ttpr-popover-subhint" }, $g = { class: "ttpr-pill-group is-wrap" }, Pg = ["onClick"], Og = { class: "ttpr-popover-row" }, Dg = { class: "ttpr-popover-half" }, Ng = { class: "ttpr-popover-label" }, Fg = { class: "ttpr-stepper" }, Ug = ["disabled"], Bg = { class: "ttpr-step-val" }, Hg = ["disabled"], zg = { class: "ttpr-popover-half" }, Kg = { class: "ttpr-popover-label" }, qg = { class: "ttpr-pill-group" }, Wg = ["onClick"], Vg = { class: "ttpr-popover-section ttpr-popover-footer-sec" }, jg = { class: "ttpr-popover-label" }, Gg = { class: "ttpr-pill-group" }, Yg = /* @__PURE__ */ xt({
  __name: "AppearancePopover",
  props: {
    settings: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, r = t, { t: s } = Ct(), l = ["theme", "editorial", "serif", "sans", "system", "host"], a = ["narrow", "comfortable", "wide"], i = ye(() => {
      const g = n.settings.state.fontPairing;
      if (g !== "theme")
        return s(`appearance.fontHint.${g}`);
      const b = n.settings.state.theme;
      return s(b === "parchment" ? "appearance.fontHint.serif" : b === "notion" || b === "obsidian" ? "appearance.fontHint.sans" : "appearance.fontHint.editorial");
    });
    function o(g) {
      return s(`appearance.theme.${g}`);
    }
    function u(g) {
      return s(`appearance.theme.${g}.desc`);
    }
    function d(g) {
      return s(`appearance.font.${g}`);
    }
    function v(g) {
      return s(`appearance.width.${g}`);
    }
    function m(g) {
      n.settings.update({ theme: g });
    }
    function x(g) {
      n.settings.update({ fontPairing: g });
    }
    function y(g) {
      n.settings.update({ readingWidth: g });
    }
    function C(g) {
      n.settings.update({ fontSize: n.settings.state.fontSize + g });
    }
    function L(g) {
      n.settings.update({ markdownRenderer: g });
    }
    return (g, b) => (T(), R("div", {
      class: "ttpr-popover ttpr-appearance-popover",
      role: "dialog",
      "aria-label": f(s)("appearance.title")
    }, [
      c("div", bg, [
        c("span", yg, h(f(s)("appearance.title")), 1),
        c("button", {
          type: "button",
          class: "ttpr-ghost-icon-btn",
          "aria-label": f(s)("app.close"),
          onClick: b[0] || (b[0] = (p) => r("close"))
        }, [
          me(Te, {
            name: "close",
            size: 14
          })
        ], 8, wg)
      ]),
      c("div", xg, [
        c("div", kg, h(f(s)("appearance.themes")), 1),
        c("div", _g, [
          (T(!0), R(pe, null, je(f(xl), (p) => (T(), R("button", {
            key: p.id,
            type: "button",
            class: Ee(["ttpr-theme-option", { "is-active": e.settings.state.theme === p.id }]),
            onClick: (_) => m(p.id)
          }, [
            c("span", {
              class: "ttpr-swatch",
              style: $t({ background: p.swatches.canvas, borderColor: p.swatches.ink + "24" }),
              "aria-hidden": "true"
            }, [
              c("span", {
                class: "ttpr-swatch-rail",
                style: $t({ background: p.swatches.sidebar })
              }, null, 4),
              c("span", Tg, [
                c("span", {
                  class: "ttpr-swatch-bar is-title",
                  style: $t({ background: p.swatches.ink })
                }, null, 4),
                c("span", {
                  class: "ttpr-swatch-bar",
                  style: $t({ background: p.swatches.ink + "55" })
                }, null, 4),
                c("span", {
                  class: "ttpr-swatch-accent",
                  style: $t({ background: p.swatches.accent })
                }, null, 4)
              ])
            ], 4),
            c("span", Cg, [
              c("span", Eg, h(o(p.id)), 1),
              c("span", Rg, h(u(p.id)), 1)
            ]),
            e.settings.state.theme === p.id ? (T(), Gt(Te, {
              key: 0,
              name: "check",
              size: 14,
              class: "ttpr-theme-check"
            })) : se("", !0)
          ], 10, Sg))), 128))
        ])
      ]),
      c("div", Ig, [
        c("div", Mg, [
          c("span", Ag, h(f(s)("appearance.fontPairing")), 1),
          c("span", Lg, h(i.value), 1)
        ]),
        c("div", $g, [
          (T(), R(pe, null, je(l, (p) => c("button", {
            key: p,
            type: "button",
            class: Ee(["ttpr-pill-opt", { "is-active": e.settings.state.fontPairing === p }]),
            onClick: (_) => x(p)
          }, h(d(p)), 11, Pg)), 64))
        ])
      ]),
      c("div", Og, [
        c("div", Dg, [
          c("div", Ng, h(f(s)("appearance.fontSize")), 1),
          c("div", Fg, [
            c("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize <= 13,
              onClick: b[1] || (b[1] = (p) => C(-1))
            }, " A− ", 8, Ug),
            c("span", Bg, h(e.settings.state.fontSize) + "px", 1),
            c("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize >= 22,
              onClick: b[2] || (b[2] = (p) => C(1))
            }, " A+ ", 8, Hg)
          ])
        ]),
        c("div", zg, [
          c("div", Kg, h(f(s)("appearance.width")), 1),
          c("div", qg, [
            (T(), R(pe, null, je(a, (p) => c("button", {
              key: p,
              type: "button",
              class: Ee(["ttpr-pill-opt", { "is-active": e.settings.state.readingWidth === p }]),
              onClick: (_) => y(p)
            }, h(v(p)), 11, Wg)), 64))
          ])
        ])
      ]),
      c("div", Vg, [
        c("div", jg, h(f(s)("settings.renderer")), 1),
        c("div", Gg, [
          c("button", {
            type: "button",
            class: Ee(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "gfm" }]),
            onClick: b[3] || (b[3] = (p) => L("gfm"))
          }, h(f(s)("reader.rendererGfm")), 3),
          c("button", {
            type: "button",
            class: Ee(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "legacy" }]),
            onClick: b[4] || (b[4] = (p) => L("legacy"))
          }, h(f(s)("reader.rendererLegacy")), 3)
        ])
      ])
    ], 8, vg));
  }
});
class ff {
  diff(t, n, r = {}) {
    let s;
    typeof r == "function" ? (s = r, r = {}) : "callback" in r && (s = r.callback);
    const l = this.castInput(t, r), a = this.castInput(n, r), i = this.removeEmpty(this.tokenize(l, r)), o = this.removeEmpty(this.tokenize(a, r));
    return this.diffWithOptionsObj(i, o, r, s);
  }
  diffWithOptionsObj(t, n, r, s) {
    var l;
    const a = (b) => {
      if (b = this.postProcess(b, r), s) {
        setTimeout(function() {
          s(b);
        }, 0);
        return;
      } else
        return b;
    }, i = n.length, o = t.length;
    let u = 1, d = i + o;
    r.maxEditLength != null && (d = Math.min(d, r.maxEditLength));
    const v = (l = r.timeout) !== null && l !== void 0 ? l : 1 / 0, m = Date.now() + v, x = [{ oldPos: -1, lastComponent: void 0 }];
    let y = this.extractCommon(x[0], n, t, 0, r);
    if (x[0].oldPos + 1 >= o && y + 1 >= i)
      return a(this.buildValues(x[0].lastComponent, n, t));
    let C = -1 / 0, L = 1 / 0;
    const g = () => {
      for (let b = Math.max(C, -u); b <= Math.min(L, u); b += 2) {
        let p;
        const _ = x[b - 1], S = x[b + 1];
        _ && (x[b - 1] = void 0);
        let k = !1;
        if (S) {
          const E = S.oldPos - b;
          k = S && 0 <= E && E < i;
        }
        const A = _ && _.oldPos + 1 < o;
        if (!k && !A) {
          x[b] = void 0;
          continue;
        }
        if (!A || k && _.oldPos < S.oldPos ? p = this.addToPath(S, !0, !1, 0, r) : p = this.addToPath(_, !1, !0, 1, r), y = this.extractCommon(p, n, t, b, r), p.oldPos + 1 >= o && y + 1 >= i)
          return a(this.buildValues(p.lastComponent, n, t)) || !0;
        x[b] = p, p.oldPos + 1 >= o && (L = Math.min(L, b - 1)), y + 1 >= i && (C = Math.max(C, b + 1));
      }
      u++;
    };
    if (s)
      (function b() {
        setTimeout(function() {
          if (u > d || Date.now() > m)
            return s(void 0);
          g() || b();
        }, 0);
      })();
    else
      for (; u <= d && Date.now() <= m; ) {
        const b = g();
        if (b)
          return b;
      }
  }
  addToPath(t, n, r, s, l) {
    const a = t.lastComponent;
    return a && !l.oneChangePerToken && a.added === n && a.removed === r ? {
      oldPos: t.oldPos + s,
      lastComponent: { count: a.count + 1, added: n, removed: r, previousComponent: a.previousComponent }
    } : {
      oldPos: t.oldPos + s,
      lastComponent: { count: 1, added: n, removed: r, previousComponent: a }
    };
  }
  extractCommon(t, n, r, s, l) {
    const a = n.length, i = r.length;
    let o = t.oldPos, u = o - s, d = 0;
    for (; u + 1 < a && o + 1 < i && this.equals(r[o + 1], n[u + 1], l); )
      u++, o++, d++, l.oneChangePerToken && (t.lastComponent = { count: 1, previousComponent: t.lastComponent, added: !1, removed: !1 });
    return d && !l.oneChangePerToken && (t.lastComponent = { count: d, previousComponent: t.lastComponent, added: !1, removed: !1 }), t.oldPos = o, u;
  }
  equals(t, n, r) {
    return r.comparator ? r.comparator(t, n) : t === n || !!r.ignoreCase && t.toLowerCase() === n.toLowerCase();
  }
  removeEmpty(t) {
    const n = [];
    for (let r = 0; r < t.length; r++)
      t[r] && n.push(t[r]);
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
  buildValues(t, n, r) {
    const s = [];
    let l;
    for (; t; )
      s.push(t), l = t.previousComponent, delete t.previousComponent, t = l;
    s.reverse();
    const a = s.length;
    let i = 0, o = 0, u = 0;
    for (; i < a; i++) {
      const d = s[i];
      if (d.removed)
        d.value = this.join(r.slice(u, u + d.count)), u += d.count;
      else {
        if (!d.added && this.useLongestToken) {
          let v = n.slice(o, o + d.count);
          v = v.map(function(m, x) {
            const y = r[u + x];
            return y.length > m.length ? y : m;
          }), d.value = this.join(v);
        } else
          d.value = this.join(n.slice(o, o + d.count));
        o += d.count, d.added || (u += d.count);
      }
    }
    return s;
  }
}
const Dc = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
class Qg extends ff {
  tokenize(t) {
    const n = new RegExp(`(\\r?\\n)|[${Dc}]+|[^\\S\\n\\r]+|[^${Dc}]`, "ug");
    return t.match(n) || [];
  }
}
const Xg = new Qg();
function Jg(e, t, n) {
  return Xg.diff(e, t, n);
}
class Zg extends ff {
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
const ev = new Zg();
function tv(e, t, n) {
  return ev.diff(e, t, n);
}
const nv = 4, rv = 8e3, sv = 4e5, Nc = 40, Fc = 1500;
function Uc(e) {
  return e.replace(/\r\n?/g, `
`);
}
function Bc(e) {
  if (!e) return [];
  const t = e.split(`
`);
  return t.length > 1 && t[t.length - 1] === "" && t.pop(), t;
}
function lv(e) {
  let t = 0;
  for (; t < e.length; ) {
    if (e[t].kind !== "removed") {
      t++;
      continue;
    }
    const n = t;
    for (; t < e.length && e[t].kind === "removed"; ) t++;
    const r = t;
    for (; t < e.length && e[t].kind === "added"; ) t++;
    const s = r - n, l = t - r;
    if (s === 0 || l === 0 || s > Nc || l > Nc)
      continue;
    const a = Math.min(s, l);
    for (let i = 0; i < a; i++) {
      const o = e[n + i], u = e[r + i];
      if (o.text.length > Fc || u.text.length > Fc)
        continue;
      const d = Jg(o.text, u.text), v = [], m = [];
      for (const x of d)
        x.added ? m.push({ text: x.value, kind: "added" }) : x.removed ? v.push({ text: x.value, kind: "removed" }) : (v.push({ text: x.value, kind: "same" }), m.push({ text: x.value, kind: "same" }));
      o.inlineTokens = v, u.inlineTokens = m;
    }
  }
}
function av(e, t) {
  const n = [];
  let r = [], s = 0;
  const l = () => {
    r.length !== 0 && (lv(r), n.push({
      kind: "hunk",
      id: `hunk-${s++}`,
      rows: r
    }), r = []);
  };
  for (let a = 0; a < e.length; a++) {
    const i = e[a];
    if (i.kind === "added") {
      for (let y = 0; y < i.lines.length; y++)
        r.push({
          kind: "added",
          oldLine: null,
          newLine: i.newStart + y,
          text: i.lines[y]
        });
      continue;
    }
    if (i.kind === "removed") {
      for (let y = 0; y < i.lines.length; y++)
        r.push({
          kind: "removed",
          oldLine: i.oldStart + y,
          newLine: null,
          text: i.lines[y]
        });
      continue;
    }
    const o = a > 0, u = a < e.length - 1, d = i.lines.length, v = o ? Math.min(t, d) : 0, m = u ? Math.min(t, d - v) : 0, x = d - v - m;
    if (x <= 2) {
      for (let y = 0; y < d; y++)
        r.push({
          kind: "context",
          oldLine: i.oldStart + y,
          newLine: i.newStart + y,
          text: i.lines[y]
        });
      continue;
    }
    for (let y = 0; y < v; y++)
      r.push({
        kind: "context",
        oldLine: i.oldStart + y,
        newLine: i.newStart + y,
        text: i.lines[y]
      });
    l(), n.push({
      kind: "collapsed",
      id: `fold-${s++}`,
      hiddenCount: x,
      oldStart: i.oldStart + v,
      newStart: i.newStart + v,
      lines: i.lines.slice(v, d - m)
    });
    for (let y = d - m; y < d; y++)
      r.push({
        kind: "context",
        oldLine: i.oldStart + y,
        newLine: i.newStart + y,
        text: i.lines[y]
      });
  }
  return l(), n;
}
function iv(e, t, n) {
  const r = n?.contextLines ?? nv, s = n?.maxMiddleLines ?? rv, l = n?.maxMiddleChars ?? sv, a = n?.force ?? !1, i = Uc(e), o = Uc(t), u = i.endsWith(`
`), d = o.endsWith(`
`), v = Bc(i), m = Bc(o), x = v.length > 0 && m.length > 0 && u !== d;
  let y = 0;
  const C = Math.min(v.length, m.length);
  for (; y < C && v[y] === m[y]; )
    y++;
  if (y === v.length && y === m.length) {
    const K = !x && e !== t;
    return {
      identical: !x && !K,
      tooLarge: !1,
      oldEndsWithNewline: u,
      newEndsWithNewline: d,
      trailingNewlineChanged: x,
      lineEndingOnlyChanged: K,
      middleLines: 0,
      middleChars: 0,
      skippedCommonLines: y,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  }
  let L = 0;
  for (; L < v.length - y && L < m.length - y && v[v.length - 1 - L] === m[m.length - 1 - L]; )
    L++;
  const g = v.slice(y, v.length - L), b = m.slice(y, m.length - L), p = g.length + b.length;
  let _ = 0;
  for (const K of g) _ += K.length + 1;
  for (const K of b) _ += K.length + 1;
  if (!a && (p > s || _ > l))
    return {
      identical: !1,
      tooLarge: !0,
      oldEndsWithNewline: u,
      newEndsWithNewline: d,
      trailingNewlineChanged: x,
      lineEndingOnlyChanged: !1,
      middleLines: p,
      middleChars: _,
      skippedCommonLines: y + L,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  const S = [];
  let k = 1, A = 1;
  y > 0 && (S.push({
    kind: "same",
    lines: v.slice(0, y),
    oldStart: k,
    newStart: A
  }), k += y, A += y);
  let E = 0, I = 0;
  if (g.length === 0 && b.length > 0)
    S.push({
      kind: "added",
      lines: b,
      oldStart: k,
      newStart: A
    }), E += b.length, A += b.length;
  else if (b.length === 0 && g.length > 0)
    S.push({
      kind: "removed",
      lines: g,
      oldStart: k,
      newStart: A
    }), I += g.length, k += g.length;
  else if (g.length > 0 && b.length > 0) {
    const K = tv(g, b);
    for (const j of K) {
      const $ = j.value;
      j.added ? (S.push({ kind: "added", lines: $, oldStart: k, newStart: A }), E += $.length, A += $.length) : j.removed ? (S.push({ kind: "removed", lines: $, oldStart: k, newStart: A }), I += $.length, k += $.length) : (S.push({ kind: "same", lines: $, oldStart: k, newStart: A }), k += $.length, A += $.length);
    }
  }
  L > 0 && S.push({
    kind: "same",
    lines: v.slice(v.length - L),
    oldStart: k,
    newStart: A
  });
  const z = av(S, r);
  return {
    identical: !1,
    tooLarge: !1,
    oldEndsWithNewline: u,
    newEndsWithNewline: d,
    trailingNewlineChanged: x,
    lineEndingOnlyChanged: !1,
    middleLines: p,
    middleChars: _,
    skippedCommonLines: y + L,
    addedCount: E,
    removedCount: I,
    segments: z
  };
}
function ov(e) {
  return e.lines.map((t, n) => ({
    kind: "context",
    oldLine: e.oldStart + n,
    newLine: e.newStart + n,
    text: t
  }));
}
function cv(e) {
  const t = [];
  let n = 0;
  for (; n < e.length; ) {
    const r = e[n];
    if (r.kind === "context") {
      t.push({ left: r, right: r }), n++;
      continue;
    }
    if (r.kind === "removed") {
      const s = [];
      for (; n < e.length && e[n].kind === "removed"; )
        s.push(e[n]), n++;
      const l = [];
      for (; n < e.length && e[n].kind === "added"; )
        l.push(e[n]), n++;
      const a = Math.max(s.length, l.length);
      for (let i = 0; i < a; i++)
        t.push({
          left: s[i] ?? null,
          right: l[i] ?? null
        });
      continue;
    }
    t.push({ left: null, right: r }), n++;
  }
  return t;
}
const uv = { class: "ttpr-diff-shell" }, dv = { class: "ttpr-diff-bar" }, fv = { class: "ttpr-diff-selectors" }, pv = { class: "ttpr-diff-select-wrap" }, hv = { class: "ttpr-dim" }, mv = ["value"], gv = ["value"], vv = ["title"], bv = { class: "ttpr-diff-select-wrap" }, yv = { class: "ttpr-dim" }, wv = ["value"], xv = ["value"], kv = { class: "ttpr-diff-actions" }, _v = {
  key: 0,
  class: "ttpr-diff-stat-group"
}, Sv = { class: "ttpr-stat-add" }, Tv = { class: "ttpr-stat-del" }, Cv = { class: "ttpr-segmented" }, Ev = {
  key: 0,
  class: "ttpr-diff-file-bar"
}, Rv = { class: "ttpr-mono" }, Iv = { class: "ttpr-diff-file-right" }, Mv = {
  key: 0,
  class: "ttpr-dim ttpr-small-text"
}, Av = { class: "ttpr-diff-scroll" }, Lv = {
  key: 0,
  class: "ttpr-empty-state"
}, $v = {
  key: 1,
  class: "ttpr-empty-state"
}, Pv = {
  key: 2,
  class: "ttpr-empty-state"
}, Ov = {
  key: 3,
  class: "ttpr-empty-state"
}, Dv = {
  key: 4,
  class: "ttpr-empty-state"
}, Nv = {
  key: 5,
  class: "ttpr-empty-state ttpr-error-text"
}, Fv = {
  key: 0,
  class: "ttpr-inline-banner is-warning"
}, Uv = {
  key: 1,
  class: "ttpr-inline-banner is-added"
}, Bv = {
  key: 2,
  class: "ttpr-inline-banner is-deleted"
}, Hv = {
  key: 3,
  class: "ttpr-inline-banner is-info"
}, zv = {
  key: 4,
  class: "ttpr-inline-banner is-info"
}, Kv = {
  key: 5,
  class: "ttpr-empty-state"
}, qv = {
  key: 7,
  class: "ttpr-empty-state"
}, Wv = {
  key: 8,
  class: "ttpr-diff-table ttpr-diff-unified"
}, Vv = {
  key: 0,
  class: "ttpr-diff-fold"
}, jv = ["onClick"], Gv = {
  key: 1,
  class: "ttpr-diff-hunk"
}, Yv = { class: "ttpr-ln" }, Qv = { class: "ttpr-ln" }, Xv = { class: "ttpr-sign" }, Jv = { class: "ttpr-code-line" }, Zv = {
  key: 9,
  class: "ttpr-diff-table ttpr-diff-split"
}, eb = {
  key: 0,
  class: "ttpr-diff-fold"
}, tb = ["onClick"], nb = {
  key: 1,
  class: "ttpr-diff-hunk"
}, rb = { class: "ttpr-ln" }, sb = { class: "ttpr-sign" }, lb = { class: "ttpr-code-line" }, ab = { class: "ttpr-ln" }, ib = { class: "ttpr-sign" }, ob = { class: "ttpr-code-line" }, Hc = 860, cb = /* @__PURE__ */ xt({
  __name: "DiffViewer",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = Ct(), r = /* @__PURE__ */ ce(/* @__PURE__ */ new Set()), s = /* @__PURE__ */ ce(
      typeof window < "u" ? window.innerWidth <= Hc : !1
    ), l = ye(() => t.controller.diffState.value), a = ye(() => l.value.result), i = ye(
      () => s.value ? "unified" : t.controller.diffLayout.value
    ), o = ye(
      () => l.value.basePresence === "unknown" || l.value.targetPresence === "unknown"
    ), u = ye(() => o.value ? !1 : l.value.basePresence === "absent" && l.value.targetPresence === "present" ? !0 : !l.value.baseFile && !!l.value.targetFile), d = ye(() => o.value ? !1 : l.value.basePresence === "present" && l.value.targetPresence === "absent" ? !0 : !!l.value.baseFile && !l.value.targetFile), v = ye(() => {
      const k = a.value;
      return k?.trailingNewlineChanged ? k.newEndsWithNewline && !k.oldEndsWithNewline ? n("diff.trailingNewlineAdded") : !k.newEndsWithNewline && k.oldEndsWithNewline ? n("diff.trailingNewlineRemoved") : null : null;
    }), m = ye(() => l.value.status !== "ready" || !a.value || a.value.tooLarge ? !1 : !a.value.identical || a.value.addedCount > 0 || a.value.removedCount > 0), x = ye(() => {
      const k = a.value;
      if (!k || k.tooLarge) return [];
      const A = r.value, E = i.value === "split";
      return k.segments.map((I) => {
        if (I.kind === "collapsed" && !A.has(I.id))
          return {
            kind: "collapsed",
            id: I.id,
            hiddenCount: I.hiddenCount
          };
        const z = I.kind === "hunk" ? I.rows : ov(I);
        return {
          kind: "rows",
          id: I.id,
          rows: z,
          splitRows: E ? cv(z) : []
        };
      });
    });
    Kt(
      () => `${t.controller.compareBaseId.value}::${t.controller.compareTargetId.value}::${t.controller.selectedFilePath.value}`,
      () => {
        r.value = /* @__PURE__ */ new Set();
      }
    );
    function y() {
      s.value = window.innerWidth <= Hc;
    }
    _s(() => {
      typeof window < "u" && (y(), window.addEventListener("resize", y));
    }), Ss(() => {
      typeof window < "u" && window.removeEventListener("resize", y);
    });
    function C(k) {
      const A = n("versions.floor", { n: k.messageIndex }), E = n("versions.swipe", { n: k.swipeIndex });
      return `${A} · ${E} (${Co(k.stateId, 6)})`;
    }
    function L(k) {
      const A = k.target.value || null;
      t.controller.setComparePair(A, t.controller.compareTargetId.value);
    }
    function g(k) {
      const A = k.target.value || null;
      t.controller.setComparePair(t.controller.compareBaseId.value, A);
    }
    function b(k) {
      const A = new Set(r.value);
      A.add(k), r.value = A;
    }
    function p() {
      if (!a.value) return;
      const k = new Set(r.value);
      for (const A of a.value.segments)
        A.kind === "collapsed" && k.add(A.id);
      r.value = k;
    }
    const _ = ye(() => a.value ? a.value.segments.some(
      (k) => k.kind === "collapsed" && !r.value.has(k.id)
    ) : !1);
    function S(k) {
      return k === "added" ? "+" : k === "removed" ? "-" : " ";
    }
    return (k, A) => (T(), R("section", uv, [
      c("div", dv, [
        c("div", fv, [
          c("label", pv, [
            c("span", hv, h(f(n)("diff.baseLabel")), 1),
            c("select", {
              class: "ttpr-select",
              value: e.controller.compareBaseId.value ?? "",
              onChange: L
            }, [
              A[5] || (A[5] = c("option", { value: "" }, "—", -1)),
              (T(!0), R(pe, null, je(e.controller.allVersions.value, (E) => (T(), R("option", {
                key: `base-${E.id}`,
                value: E.id
              }, h(C(E)), 9, gv))), 128))
            ], 40, mv)
          ]),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn",
            title: f(n)("diff.swap"),
            onClick: A[0] || (A[0] = (E) => e.controller.swapCompareVersions())
          }, [
            me(Te, {
              name: "swap",
              size: 12
            }),
            c("span", null, h(f(n)("diff.swap")), 1)
          ], 8, vv),
          c("label", bv, [
            c("span", yv, h(f(n)("diff.targetLabel")), 1),
            c("select", {
              class: "ttpr-select",
              value: e.controller.compareTargetId.value ?? "",
              onChange: g
            }, [
              A[6] || (A[6] = c("option", { value: "" }, "—", -1)),
              (T(!0), R(pe, null, je(e.controller.allVersions.value, (E) => (T(), R("option", {
                key: `target-${E.id}`,
                value: E.id
              }, h(C(E)), 9, xv))), 128))
            ], 40, wv)
          ])
        ]),
        c("div", kv, [
          m.value && a.value ? (T(), R("span", _v, [
            c("span", Sv, h(f(n)("diff.addedLines", { n: a.value.addedCount })), 1),
            c("span", Tv, h(f(n)("diff.removedLines", { n: a.value.removedCount })), 1)
          ])) : se("", !0),
          c("div", Cv, [
            c("button", {
              type: "button",
              class: Ee(["ttpr-seg-btn", { "is-active": i.value === "unified" }]),
              onClick: A[1] || (A[1] = (E) => e.controller.setDiffLayout("unified"))
            }, h(f(n)("diff.unified")), 3),
            s.value ? se("", !0) : (T(), R("button", {
              key: 0,
              type: "button",
              class: Ee(["ttpr-seg-btn ttpr-split-toggle", { "is-active": i.value === "split" }]),
              onClick: A[2] || (A[2] = (E) => e.controller.setDiffLayout("split"))
            }, h(f(n)("diff.split")), 3))
          ]),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn",
            onClick: A[3] || (A[3] = (E) => e.controller.exitCompareMode())
          }, h(f(n)("diff.backToRead")), 1)
        ])
      ]),
      e.controller.selectedFilePath.value ? (T(), R("div", Ev, [
        c("span", Rv, h(e.controller.selectedFilePath.value), 1),
        c("div", Iv, [
          a.value && a.value.skippedCommonLines > 50 && !a.value.identical ? (T(), R("span", Mv, h(f(n)("diff.fastPathHint", { n: a.value.skippedCommonLines })), 1)) : se("", !0),
          _.value ? (T(), R("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: p
          }, h(f(n)("diff.expandAllHidden")), 1)) : se("", !0)
        ])
      ])) : se("", !0),
      c("div", Av, [
        l.value.status === "idle" ? (T(), R("div", Lv, h(f(n)("diff.selectFile")), 1)) : l.value.status === "need_pair" ? (T(), R("div", $v, h(f(n)("diff.selectTwoVersions")), 1)) : l.value.status === "loading" ? (T(), R("div", Pv, h(f(n)("app.loading")), 1)) : l.value.status === "unavailable" ? (T(), R("div", Ov, h(f(n)("diff.contentUnavailable")), 1)) : l.value.status === "both_missing" ? (T(), R("div", Dv, h(f(n)("diff.bothMissing")), 1)) : l.value.status === "error" ? (T(), R("div", Nv, h(f(n)("reader.readError", { message: l.value.errorMessage ?? "" })), 1)) : l.value.status === "ready" && a.value ? (T(), R(pe, { key: 6 }, [
          o.value ? (T(), R("div", Fv, h(f(n)("diff.unknownPresence")), 1)) : u.value ? (T(), R("div", Uv, h(f(n)("diff.fileAddedOnly")), 1)) : d.value ? (T(), R("div", Bv, h(f(n)("diff.fileDeletedOnly")), 1)) : se("", !0),
          a.value.lineEndingOnlyChanged ? (T(), R("div", Hv, h(f(n)("diff.lineEndingOnly")), 1)) : se("", !0),
          v.value ? (T(), R("div", zv, h(v.value), 1)) : se("", !0),
          a.value.tooLarge ? (T(), R("div", Kv, [
            c("p", null, h(f(n)("diff.tooLargeNotice", {
              lines: a.value.middleLines,
              kb: Math.max(1, Math.round(a.value.middleChars / 1024))
            })), 1),
            c("button", {
              type: "button",
              class: "ttpr-btn",
              onClick: A[4] || (A[4] = (E) => e.controller.forceComputeDiff())
            }, h(f(n)("diff.diffForce")), 1)
          ])) : (u.value || d.value || o.value && (!l.value.baseFile || !l.value.targetFile) || a.value.lineEndingOnlyChanged || v.value) && x.value.length === 0 ? (T(), R(pe, { key: 6 }, [], 64)) : a.value.identical ? (T(), R("div", qv, h(f(n)("diff.identical")), 1)) : i.value === "unified" ? (T(), R("div", Wv, [
            (T(!0), R(pe, null, je(x.value, (E) => (T(), R(pe, {
              key: E.id
            }, [
              E.kind === "collapsed" ? (T(), R("div", Vv, [
                c("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (I) => b(E.id)
                }, h(f(n)("diff.expandHidden", { n: E.hiddenCount })), 9, jv)
              ])) : (T(), R("div", Gv, [
                (T(!0), R(pe, null, je(E.rows, (I, z) => (T(), R("div", {
                  key: `${E.id}-${z}`,
                  class: Ee(["ttpr-diff-row", `is-${I.kind}`])
                }, [
                  c("span", Yv, h(I.oldLine ?? ""), 1),
                  c("span", Qv, h(I.newLine ?? ""), 1),
                  c("span", Xv, h(S(I.kind)), 1),
                  c("span", Jv, [
                    I.inlineTokens ? (T(!0), R(pe, { key: 0 }, je(I.inlineTokens, (K, j) => (T(), R("span", {
                      key: j,
                      class: Ee(K.kind !== "same" ? `ttpr-tok-${K.kind}` : "")
                    }, h(K.text), 3))), 128)) : (T(), R(pe, { key: 1 }, [
                      Xn(h(I.text), 1)
                    ], 64))
                  ])
                ], 2))), 128))
              ]))
            ], 64))), 128))
          ])) : (T(), R("div", Zv, [
            (T(!0), R(pe, null, je(x.value, (E) => (T(), R(pe, {
              key: E.id
            }, [
              E.kind === "collapsed" ? (T(), R("div", eb, [
                c("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (I) => b(E.id)
                }, h(f(n)("diff.expandHidden", { n: E.hiddenCount })), 9, tb)
              ])) : (T(), R("div", nb, [
                (T(!0), R(pe, null, je(E.splitRows, (I, z) => (T(), R("div", {
                  key: `${E.id}-sp-${z}`,
                  class: "ttpr-split-row"
                }, [
                  c("div", {
                    class: Ee(["ttpr-split-cell", I.left ? `is-${I.left.kind}` : "is-empty"])
                  }, [
                    c("span", rb, h(I.left?.oldLine ?? ""), 1),
                    c("span", sb, h(I.left ? S(I.left.kind) : ""), 1),
                    c("span", lb, [
                      I.left?.inlineTokens ? (T(!0), R(pe, { key: 0 }, je(I.left.inlineTokens, (K, j) => (T(), R("span", {
                        key: j,
                        class: Ee(K.kind !== "same" ? `ttpr-tok-${K.kind}` : "")
                      }, h(K.text), 3))), 128)) : (T(), R(pe, { key: 1 }, [
                        Xn(h(I.left?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2),
                  c("div", {
                    class: Ee(["ttpr-split-cell", I.right ? `is-${I.right.kind}` : "is-empty"])
                  }, [
                    c("span", ab, h(I.right?.newLine ?? ""), 1),
                    c("span", ib, h(I.right ? S(I.right.kind) : ""), 1),
                    c("span", ob, [
                      I.right?.inlineTokens ? (T(!0), R(pe, { key: 0 }, je(I.right.inlineTokens, (K, j) => (T(), R("span", {
                        key: j,
                        class: Ee(K.kind !== "same" ? `ttpr-tok-${K.kind}` : "")
                      }, h(K.text), 3))), 128)) : (T(), R(pe, { key: 1 }, [
                        Xn(h(I.right?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2)
                ]))), 128))
              ]))
            ], 64))), 128))
          ]))
        ], 64)) : se("", !0)
      ])
    ]));
  }
});
function Eo() {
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
var Wr = Eo();
function pf(e) {
  Wr = e;
}
var ol = { exec: () => null };
function Ze(e, t = "") {
  let n = typeof e == "string" ? e : e.source;
  const r = {
    replace: (s, l) => {
      let a = typeof l == "string" ? l : l.source;
      return a = a.replace(qt.caret, "$1"), n = n.replace(s, a), r;
    },
    getRegex: () => new RegExp(n, t)
  };
  return r;
}
var qt = {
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
}, ub = /^(?:[ \t]*(?:\n|$))+/, db = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, fb = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, Cl = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, pb = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Ro = /(?:[*+-]|\d{1,9}[.)])/, hf = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, mf = Ze(hf).replace(/bull/g, Ro).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), hb = Ze(hf).replace(/bull/g, Ro).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Io = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, mb = /^[^\n]+/, Mo = /(?!\s*\])(?:\\.|[^\[\]\\])+/, gb = Ze(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Mo).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), vb = Ze(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Ro).getRegex(), Fa = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Ao = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, bb = Ze(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", Ao).replace("tag", Fa).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), gf = Ze(Io).replace("hr", Cl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Fa).getRegex(), yb = Ze(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", gf).getRegex(), Lo = {
  blockquote: yb,
  code: db,
  def: gb,
  fences: fb,
  heading: pb,
  hr: Cl,
  html: bb,
  lheading: mf,
  list: vb,
  newline: ub,
  paragraph: gf,
  table: ol,
  text: mb
}, zc = Ze(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", Cl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Fa).getRegex(), wb = {
  ...Lo,
  lheading: hb,
  table: zc,
  paragraph: Ze(Io).replace("hr", Cl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", zc).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Fa).getRegex()
}, xb = {
  ...Lo,
  html: Ze(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", Ao).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: ol,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: Ze(Io).replace("hr", Cl).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", mf).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, kb = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, _b = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, vf = /^( {2,}|\\)\n(?!\s*$)/, Sb = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, Ua = /[\p{P}\p{S}]/u, $o = /[\s\p{P}\p{S}]/u, bf = /[^\s\p{P}\p{S}]/u, Tb = Ze(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, $o).getRegex(), yf = /(?!~)[\p{P}\p{S}]/u, Cb = /(?!~)[\s\p{P}\p{S}]/u, Eb = /(?:[^\s\p{P}\p{S}]|~)/u, Rb = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, wf = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Ib = Ze(wf, "u").replace(/punct/g, Ua).getRegex(), Mb = Ze(wf, "u").replace(/punct/g, yf).getRegex(), xf = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", Ab = Ze(xf, "gu").replace(/notPunctSpace/g, bf).replace(/punctSpace/g, $o).replace(/punct/g, Ua).getRegex(), Lb = Ze(xf, "gu").replace(/notPunctSpace/g, Eb).replace(/punctSpace/g, Cb).replace(/punct/g, yf).getRegex(), $b = Ze(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, bf).replace(/punctSpace/g, $o).replace(/punct/g, Ua).getRegex(), Pb = Ze(/\\(punct)/, "gu").replace(/punct/g, Ua).getRegex(), Ob = Ze(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), Db = Ze(Ao).replace("(?:-->|$)", "-->").getRegex(), Nb = Ze(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", Db).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), ga = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, Fb = Ze(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", ga).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), kf = Ze(/^!?\[(label)\]\[(ref)\]/).replace("label", ga).replace("ref", Mo).getRegex(), _f = Ze(/^!?\[(ref)\](?:\[\])?/).replace("ref", Mo).getRegex(), Ub = Ze("reflink|nolink(?!\\()", "g").replace("reflink", kf).replace("nolink", _f).getRegex(), Po = {
  _backpedal: ol,
  // only used for GFM url
  anyPunctuation: Pb,
  autolink: Ob,
  blockSkip: Rb,
  br: vf,
  code: _b,
  del: ol,
  emStrongLDelim: Ib,
  emStrongRDelimAst: Ab,
  emStrongRDelimUnd: $b,
  escape: kb,
  link: Fb,
  nolink: _f,
  punctuation: Tb,
  reflink: kf,
  reflinkSearch: Ub,
  tag: Nb,
  text: Sb,
  url: ol
}, Bb = {
  ...Po,
  link: Ze(/^!?\[(label)\]\((.*?)\)/).replace("label", ga).getRegex(),
  reflink: Ze(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", ga).getRegex()
}, Qi = {
  ...Po,
  emStrongRDelimAst: Lb,
  emStrongLDelim: Mb,
  url: Ze(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, Hb = {
  ...Qi,
  br: Ze(vf).replace("{2,}", "*").getRegex(),
  text: Ze(Qi.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, jl = {
  normal: Lo,
  gfm: wb,
  pedantic: xb
}, Us = {
  normal: Po,
  gfm: Qi,
  breaks: Hb,
  pedantic: Bb
}, zb = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, Kc = (e) => zb[e];
function Cn(e, t) {
  if (t) {
    if (qt.escapeTest.test(e))
      return e.replace(qt.escapeReplace, Kc);
  } else if (qt.escapeTestNoEncode.test(e))
    return e.replace(qt.escapeReplaceNoEncode, Kc);
  return e;
}
function qc(e) {
  try {
    e = encodeURI(e).replace(qt.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function Wc(e, t) {
  const n = e.replace(qt.findPipe, (l, a, i) => {
    let o = !1, u = a;
    for (; --u >= 0 && i[u] === "\\"; ) o = !o;
    return o ? "|" : " |";
  }), r = n.split(qt.splitPipe);
  let s = 0;
  if (r[0].trim() || r.shift(), r.length > 0 && !r.at(-1)?.trim() && r.pop(), t)
    if (r.length > t)
      r.splice(t);
    else
      for (; r.length < t; ) r.push("");
  for (; s < r.length; s++)
    r[s] = r[s].trim().replace(qt.slashPipe, "|");
  return r;
}
function Bs(e, t, n) {
  const r = e.length;
  if (r === 0)
    return "";
  let s = 0;
  for (; s < r && e.charAt(r - s - 1) === t; )
    s++;
  return e.slice(0, r - s);
}
function Kb(e, t) {
  if (e.indexOf(t[1]) === -1)
    return -1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    if (e[r] === "\\")
      r++;
    else if (e[r] === t[0])
      n++;
    else if (e[r] === t[1] && (n--, n < 0))
      return r;
  return n > 0 ? -2 : -1;
}
function Vc(e, t, n, r, s) {
  const l = t.href, a = t.title || null, i = e[1].replace(s.other.outputLinkReplace, "$1");
  r.state.inLink = !0;
  const o = {
    type: e[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: l,
    title: a,
    text: i,
    tokens: r.inlineTokens(i)
  };
  return r.state.inLink = !1, o;
}
function qb(e, t, n) {
  const r = e.match(n.other.indentCodeCompensation);
  if (r === null)
    return t;
  const s = r[1];
  return t.split(`
`).map((l) => {
    const a = l.match(n.other.beginningSpace);
    if (a === null)
      return l;
    const [i] = a;
    return i.length >= s.length ? l.slice(s.length) : l;
  }).join(`
`);
}
var va = class {
  options;
  rules;
  // set by the lexer
  lexer;
  // set by the lexer
  constructor(e) {
    this.options = e || Wr;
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
        text: this.options.pedantic ? n : Bs(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], r = qb(n, t[3] || "", this.rules);
      return {
        type: "code",
        raw: n,
        lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
        text: r
      };
    }
  }
  heading(e) {
    const t = this.rules.block.heading.exec(e);
    if (t) {
      let n = t[2].trim();
      if (this.rules.other.endingHash.test(n)) {
        const r = Bs(n, "#");
        (this.options.pedantic || !r || this.rules.other.endingSpaceChar.test(r)) && (n = r.trim());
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
        raw: Bs(t[0], `
`)
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = Bs(t[0], `
`).split(`
`), r = "", s = "";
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
        r = r ? `${r}
${u}` : u, s = s ? `${s}
${d}` : d;
        const v = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(d, l, !0), this.lexer.state.top = v, n.length === 0)
          break;
        const m = l.at(-1);
        if (m?.type === "code")
          break;
        if (m?.type === "blockquote") {
          const x = m, y = x.raw + `
` + n.join(`
`), C = this.blockquote(y);
          l[l.length - 1] = C, r = r.substring(0, r.length - x.raw.length) + C.raw, s = s.substring(0, s.length - x.text.length) + C.text;
          break;
        } else if (m?.type === "list") {
          const x = m, y = x.raw + `
` + n.join(`
`), C = this.list(y);
          l[l.length - 1] = C, r = r.substring(0, r.length - m.raw.length) + C.raw, s = s.substring(0, s.length - x.raw.length) + C.raw, n = y.substring(l.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: r,
        tokens: l,
        text: s
      };
    }
  }
  list(e) {
    let t = this.rules.block.list.exec(e);
    if (t) {
      let n = t[1].trim();
      const r = n.length > 1, s = {
        type: "list",
        raw: "",
        ordered: r,
        start: r ? +n.slice(0, -1) : "",
        loose: !1,
        items: []
      };
      n = r ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = r ? n : "[*+-]");
      const l = this.rules.other.listItemRegex(n);
      let a = !1;
      for (; e; ) {
        let o = !1, u = "", d = "";
        if (!(t = l.exec(e)) || this.rules.block.hr.test(e))
          break;
        u = t[0], e = e.substring(u.length);
        let v = t[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (g) => " ".repeat(3 * g.length)), m = e.split(`
`, 1)[0], x = !v.trim(), y = 0;
        if (this.options.pedantic ? (y = 2, d = v.trimStart()) : x ? y = t[1].length + 1 : (y = t[2].search(this.rules.other.nonSpaceChar), y = y > 4 ? 1 : y, d = v.slice(y), y += t[1].length), x && this.rules.other.blankLine.test(m) && (u += m + `
`, e = e.substring(m.length + 1), o = !0), !o) {
          const g = this.rules.other.nextBulletRegex(y), b = this.rules.other.hrRegex(y), p = this.rules.other.fencesBeginRegex(y), _ = this.rules.other.headingBeginRegex(y), S = this.rules.other.htmlBeginRegex(y);
          for (; e; ) {
            const k = e.split(`
`, 1)[0];
            let A;
            if (m = k, this.options.pedantic ? (m = m.replace(this.rules.other.listReplaceNesting, "  "), A = m) : A = m.replace(this.rules.other.tabCharGlobal, "    "), p.test(m) || _.test(m) || S.test(m) || g.test(m) || b.test(m))
              break;
            if (A.search(this.rules.other.nonSpaceChar) >= y || !m.trim())
              d += `
` + A.slice(y);
            else {
              if (x || v.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || p.test(v) || _.test(v) || b.test(v))
                break;
              d += `
` + m;
            }
            !x && !m.trim() && (x = !0), u += k + `
`, e = e.substring(k.length + 1), v = A.slice(y);
          }
        }
        s.loose || (a ? s.loose = !0 : this.rules.other.doubleBlankLine.test(u) && (a = !0));
        let C = null, L;
        this.options.gfm && (C = this.rules.other.listIsTask.exec(d), C && (L = C[0] !== "[ ] ", d = d.replace(this.rules.other.listReplaceTask, ""))), s.items.push({
          type: "list_item",
          raw: u,
          task: !!C,
          checked: L,
          loose: !1,
          text: d,
          tokens: []
        }), s.raw += u;
      }
      const i = s.items.at(-1);
      if (i)
        i.raw = i.raw.trimEnd(), i.text = i.text.trimEnd();
      else
        return;
      s.raw = s.raw.trimEnd();
      for (let o = 0; o < s.items.length; o++)
        if (this.lexer.state.top = !1, s.items[o].tokens = this.lexer.blockTokens(s.items[o].text, []), !s.loose) {
          const u = s.items[o].tokens.filter((v) => v.type === "space"), d = u.length > 0 && u.some((v) => this.rules.other.anyLine.test(v.raw));
          s.loose = d;
        }
      if (s.loose)
        for (let o = 0; o < s.items.length; o++)
          s.items[o].loose = !0;
      return s;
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
      const n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), r = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", s = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
      return {
        type: "def",
        tag: n,
        raw: t[0],
        href: r,
        title: s
      };
    }
  }
  table(e) {
    const t = this.rules.block.table.exec(e);
    if (!t || !this.rules.other.tableDelimiter.test(t[2]))
      return;
    const n = Wc(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), s = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], l = {
      type: "table",
      raw: t[0],
      header: [],
      align: [],
      rows: []
    };
    if (n.length === r.length) {
      for (const a of r)
        this.rules.other.tableAlignRight.test(a) ? l.align.push("right") : this.rules.other.tableAlignCenter.test(a) ? l.align.push("center") : this.rules.other.tableAlignLeft.test(a) ? l.align.push("left") : l.align.push(null);
      for (let a = 0; a < n.length; a++)
        l.header.push({
          text: n[a],
          tokens: this.lexer.inline(n[a]),
          header: !0,
          align: l.align[a]
        });
      for (const a of s)
        l.rows.push(Wc(a, l.header.length).map((i, o) => ({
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
        const l = Bs(n.slice(0, -1), "\\");
        if ((n.length - l.length) % 2 === 0)
          return;
      } else {
        const l = Kb(t[2], "()");
        if (l === -2)
          return;
        if (l > -1) {
          const i = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + l;
          t[2] = t[2].substring(0, l), t[0] = t[0].substring(0, i).trim(), t[3] = "";
        }
      }
      let r = t[2], s = "";
      if (this.options.pedantic) {
        const l = this.rules.other.pedanticHrefTitle.exec(r);
        l && (r = l[1], s = l[3]);
      } else
        s = t[3] ? t[3].slice(1, -1) : "";
      return r = r.trim(), this.rules.other.startAngleBracket.test(r) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? r = r.slice(1) : r = r.slice(1, -1)), Vc(t, {
        href: r && r.replace(this.rules.inline.anyPunctuation, "$1"),
        title: s && s.replace(this.rules.inline.anyPunctuation, "$1")
      }, t[0], this.lexer, this.rules);
    }
  }
  reflink(e, t) {
    let n;
    if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
      const r = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "), s = t[r.toLowerCase()];
      if (!s) {
        const l = n[0].charAt(0);
        return {
          type: "text",
          raw: l,
          text: l
        };
      }
      return Vc(n, s, n[0], this.lexer, this.rules);
    }
  }
  emStrong(e, t, n = "") {
    let r = this.rules.inline.emStrongLDelim.exec(e);
    if (!r || r[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
    if (!(r[1] || r[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      const l = [...r[0]].length - 1;
      let a, i, o = l, u = 0;
      const d = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (d.lastIndex = 0, t = t.slice(-1 * e.length + l); (r = d.exec(t)) != null; ) {
        if (a = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !a) continue;
        if (i = [...a].length, r[3] || r[4]) {
          o += i;
          continue;
        } else if ((r[5] || r[6]) && l % 3 && !((l + i) % 3)) {
          u += i;
          continue;
        }
        if (o -= i, o > 0) continue;
        i = Math.min(i, i + o + u);
        const v = [...r[0]][0].length, m = e.slice(0, l + r.index + v + i);
        if (Math.min(l, i) % 2) {
          const y = m.slice(1, -1);
          return {
            type: "em",
            raw: m,
            text: y,
            tokens: this.lexer.inlineTokens(y)
          };
        }
        const x = m.slice(2, -2);
        return {
          type: "strong",
          raw: m,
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
      const r = this.rules.other.nonSpaceChar.test(n), s = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
      return r && s && (n = n.substring(1, n.length - 1)), {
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
      let n, r;
      return t[2] === "@" ? (n = t[1], r = "mailto:" + n) : (n = t[1], r = n), {
        type: "link",
        raw: t[0],
        text: n,
        href: r,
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
      let n, r;
      if (t[2] === "@")
        n = t[0], r = "mailto:" + n;
      else {
        let s;
        do
          s = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
        while (s !== t[0]);
        n = t[0], t[1] === "www." ? r = "http://" + t[0] : r = t[0];
      }
      return {
        type: "link",
        raw: t[0],
        text: n,
        href: r,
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
}, Jn = class Xi {
  tokens;
  options;
  state;
  tokenizer;
  inlineQueue;
  constructor(t) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || Wr, this.options.tokenizer = this.options.tokenizer || new va(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: qt,
      block: jl.normal,
      inline: Us.normal
    };
    this.options.pedantic ? (n.block = jl.pedantic, n.inline = Us.pedantic) : this.options.gfm && (n.block = jl.gfm, this.options.breaks ? n.inline = Us.breaks : n.inline = Us.gfm), this.tokenizer.rules = n;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: jl,
      inline: Us
    };
  }
  /**
   * Static Lex Method
   */
  static lex(t, n) {
    return new Xi(n).lex(t);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(t, n) {
    return new Xi(n).inlineTokens(t);
  }
  /**
   * Preprocessing
   */
  lex(t) {
    t = t.replace(qt.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let n = 0; n < this.inlineQueue.length; n++) {
      const r = this.inlineQueue[n];
      this.inlineTokens(r.src, r.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, n = [], r = !1) {
    for (this.options.pedantic && (t = t.replace(qt.tabCharGlobal, "    ").replace(qt.spaceLine, "")); t; ) {
      let s;
      if (this.options.extensions?.block?.some((a) => (s = a.call({ lexer: this }, t, n)) ? (t = t.substring(s.raw.length), n.push(s), !0) : !1))
        continue;
      if (s = this.tokenizer.space(t)) {
        t = t.substring(s.raw.length);
        const a = n.at(-1);
        s.raw.length === 1 && a !== void 0 ? a.raw += `
` : n.push(s);
        continue;
      }
      if (s = this.tokenizer.code(t)) {
        t = t.substring(s.raw.length);
        const a = n.at(-1);
        a?.type === "paragraph" || a?.type === "text" ? (a.raw += `
` + s.raw, a.text += `
` + s.text, this.inlineQueue.at(-1).src = a.text) : n.push(s);
        continue;
      }
      if (s = this.tokenizer.fences(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.heading(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.hr(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.blockquote(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.list(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.html(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.def(t)) {
        t = t.substring(s.raw.length);
        const a = n.at(-1);
        a?.type === "paragraph" || a?.type === "text" ? (a.raw += `
` + s.raw, a.text += `
` + s.raw, this.inlineQueue.at(-1).src = a.text) : this.tokens.links[s.tag] || (this.tokens.links[s.tag] = {
          href: s.href,
          title: s.title
        });
        continue;
      }
      if (s = this.tokenizer.table(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.lheading(t)) {
        t = t.substring(s.raw.length), n.push(s);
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
      if (this.state.top && (s = this.tokenizer.paragraph(l))) {
        const a = n.at(-1);
        r && a?.type === "paragraph" ? (a.raw += `
` + s.raw, a.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : n.push(s), r = l.length !== t.length, t = t.substring(s.raw.length);
        continue;
      }
      if (s = this.tokenizer.text(t)) {
        t = t.substring(s.raw.length);
        const a = n.at(-1);
        a?.type === "text" ? (a.raw += `
` + s.raw, a.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : n.push(s);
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
    let r = t, s = null;
    if (this.tokens.links) {
      const i = Object.keys(this.tokens.links);
      if (i.length > 0)
        for (; (s = this.tokenizer.rules.inline.reflinkSearch.exec(r)) != null; )
          i.includes(s[0].slice(s[0].lastIndexOf("[") + 1, -1)) && (r = r.slice(0, s.index) + "[" + "a".repeat(s[0].length - 2) + "]" + r.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (s = this.tokenizer.rules.inline.anyPunctuation.exec(r)) != null; )
      r = r.slice(0, s.index) + "++" + r.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    for (; (s = this.tokenizer.rules.inline.blockSkip.exec(r)) != null; )
      r = r.slice(0, s.index) + "[" + "a".repeat(s[0].length - 2) + "]" + r.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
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
      if (i = this.tokenizer.emStrong(t, r, a)) {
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
        let v;
        this.options.extensions.startInline.forEach((m) => {
          v = m.call({ lexer: this }, d), typeof v == "number" && v >= 0 && (u = Math.min(u, v));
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
}, ba = class {
  options;
  parser;
  // set by the parser
  constructor(e) {
    this.options = e || Wr;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    const r = (t || "").match(qt.notSpaceStart)?.[0], s = e.replace(qt.endingNewline, "") + `
`;
    return r ? '<pre><code class="language-' + Cn(r) + '">' + (n ? s : Cn(s, !0)) + `</code></pre>
` : "<pre><code>" + (n ? s : Cn(s, !0)) + `</code></pre>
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
    let r = "";
    for (let a = 0; a < e.items.length; a++) {
      const i = e.items[a];
      r += this.listitem(i);
    }
    const s = t ? "ol" : "ul", l = t && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + s + l + `>
` + r + "</" + s + `>
`;
  }
  listitem(e) {
    let t = "";
    if (e.task) {
      const n = this.checkbox({ checked: !!e.checked });
      e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + Cn(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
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
    for (let s = 0; s < e.header.length; s++)
      n += this.tablecell(e.header[s]);
    t += this.tablerow({ text: n });
    let r = "";
    for (let s = 0; s < e.rows.length; s++) {
      const l = e.rows[s];
      n = "";
      for (let a = 0; a < l.length; a++)
        n += this.tablecell(l[a]);
      r += this.tablerow({ text: n });
    }
    return r && (r = `<tbody>${r}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + r + `</table>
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
    return `<code>${Cn(e, !0)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: t, tokens: n }) {
    const r = this.parser.parseInline(n), s = qc(e);
    if (s === null)
      return r;
    e = s;
    let l = '<a href="' + e + '"';
    return t && (l += ' title="' + Cn(t) + '"'), l += ">" + r + "</a>", l;
  }
  image({ href: e, title: t, text: n, tokens: r }) {
    r && (n = this.parser.parseInline(r, this.parser.textRenderer));
    const s = qc(e);
    if (s === null)
      return Cn(n);
    e = s;
    let l = `<img src="${e}" alt="${n}"`;
    return t && (l += ` title="${Cn(t)}"`), l += ">", l;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : Cn(e.text);
  }
}, Oo = class {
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
}, Zn = class Ji {
  options;
  renderer;
  textRenderer;
  constructor(t) {
    this.options = t || Wr, this.options.renderer = this.options.renderer || new ba(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Oo();
  }
  /**
   * Static Parse Method
   */
  static parse(t, n) {
    return new Ji(n).parse(t);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(t, n) {
    return new Ji(n).parseInline(t);
  }
  /**
   * Parse Loop
   */
  parse(t, n = !0) {
    let r = "";
    for (let s = 0; s < t.length; s++) {
      const l = t[s];
      if (this.options.extensions?.renderers?.[l.type]) {
        const i = l, o = this.options.extensions.renderers[i.type].call({ parser: this }, i);
        if (o !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(i.type)) {
          r += o || "";
          continue;
        }
      }
      const a = l;
      switch (a.type) {
        case "space": {
          r += this.renderer.space(a);
          continue;
        }
        case "hr": {
          r += this.renderer.hr(a);
          continue;
        }
        case "heading": {
          r += this.renderer.heading(a);
          continue;
        }
        case "code": {
          r += this.renderer.code(a);
          continue;
        }
        case "table": {
          r += this.renderer.table(a);
          continue;
        }
        case "blockquote": {
          r += this.renderer.blockquote(a);
          continue;
        }
        case "list": {
          r += this.renderer.list(a);
          continue;
        }
        case "html": {
          r += this.renderer.html(a);
          continue;
        }
        case "paragraph": {
          r += this.renderer.paragraph(a);
          continue;
        }
        case "text": {
          let i = a, o = this.renderer.text(i);
          for (; s + 1 < t.length && t[s + 1].type === "text"; )
            i = t[++s], o += `
` + this.renderer.text(i);
          n ? r += this.renderer.paragraph({
            type: "paragraph",
            raw: o,
            text: o,
            tokens: [{ type: "text", raw: o, text: o, escaped: !0 }]
          }) : r += o;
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
    return r;
  }
  /**
   * Parse Inline Tokens
   */
  parseInline(t, n = this.renderer) {
    let r = "";
    for (let s = 0; s < t.length; s++) {
      const l = t[s];
      if (this.options.extensions?.renderers?.[l.type]) {
        const i = this.options.extensions.renderers[l.type].call({ parser: this }, l);
        if (i !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(l.type)) {
          r += i || "";
          continue;
        }
      }
      const a = l;
      switch (a.type) {
        case "escape": {
          r += n.text(a);
          break;
        }
        case "html": {
          r += n.html(a);
          break;
        }
        case "link": {
          r += n.link(a);
          break;
        }
        case "image": {
          r += n.image(a);
          break;
        }
        case "strong": {
          r += n.strong(a);
          break;
        }
        case "em": {
          r += n.em(a);
          break;
        }
        case "codespan": {
          r += n.codespan(a);
          break;
        }
        case "br": {
          r += n.br(a);
          break;
        }
        case "del": {
          r += n.del(a);
          break;
        }
        case "text": {
          r += n.text(a);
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
    return r;
  }
}, na = class {
  options;
  block;
  constructor(e) {
    this.options = e || Wr;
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
    return this.block ? Jn.lex : Jn.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? Zn.parse : Zn.parseInline;
  }
}, Do = class {
  defaults = Eo();
  options = this.setOptions;
  parse = this.parseMarkdown(!0);
  parseInline = this.parseMarkdown(!1);
  Parser = Zn;
  Renderer = ba;
  TextRenderer = Oo;
  Lexer = Jn;
  Tokenizer = va;
  Hooks = na;
  constructor(...e) {
    this.use(...e);
  }
  /**
   * Run callback for every token
   */
  walkTokens(e, t) {
    let n = [];
    for (const r of e)
      switch (n = n.concat(t.call(this, r)), r.type) {
        case "table": {
          const s = r;
          for (const l of s.header)
            n = n.concat(this.walkTokens(l.tokens, t));
          for (const l of s.rows)
            for (const a of l)
              n = n.concat(this.walkTokens(a.tokens, t));
          break;
        }
        case "list": {
          const s = r;
          n = n.concat(this.walkTokens(s.items, t));
          break;
        }
        default: {
          const s = r;
          this.defaults.extensions?.childTokens?.[s.type] ? this.defaults.extensions.childTokens[s.type].forEach((l) => {
            const a = s[l].flat(1 / 0);
            n = n.concat(this.walkTokens(a, t));
          }) : s.tokens && (n = n.concat(this.walkTokens(s.tokens, t)));
        }
      }
    return n;
  }
  use(...e) {
    const t = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return e.forEach((n) => {
      const r = { ...n };
      if (r.async = this.defaults.async || r.async || !1, n.extensions && (n.extensions.forEach((s) => {
        if (!s.name)
          throw new Error("extension name required");
        if ("renderer" in s) {
          const l = t.renderers[s.name];
          l ? t.renderers[s.name] = function(...a) {
            let i = s.renderer.apply(this, a);
            return i === !1 && (i = l.apply(this, a)), i;
          } : t.renderers[s.name] = s.renderer;
        }
        if ("tokenizer" in s) {
          if (!s.level || s.level !== "block" && s.level !== "inline")
            throw new Error("extension level must be 'block' or 'inline'");
          const l = t[s.level];
          l ? l.unshift(s.tokenizer) : t[s.level] = [s.tokenizer], s.start && (s.level === "block" ? t.startBlock ? t.startBlock.push(s.start) : t.startBlock = [s.start] : s.level === "inline" && (t.startInline ? t.startInline.push(s.start) : t.startInline = [s.start]));
        }
        "childTokens" in s && s.childTokens && (t.childTokens[s.name] = s.childTokens);
      }), r.extensions = t), n.renderer) {
        const s = this.defaults.renderer || new ba(this.defaults);
        for (const l in n.renderer) {
          if (!(l in s))
            throw new Error(`renderer '${l}' does not exist`);
          if (["options", "parser"].includes(l))
            continue;
          const a = l, i = n.renderer[a], o = s[a];
          s[a] = (...u) => {
            let d = i.apply(s, u);
            return d === !1 && (d = o.apply(s, u)), d || "";
          };
        }
        r.renderer = s;
      }
      if (n.tokenizer) {
        const s = this.defaults.tokenizer || new va(this.defaults);
        for (const l in n.tokenizer) {
          if (!(l in s))
            throw new Error(`tokenizer '${l}' does not exist`);
          if (["options", "rules", "lexer"].includes(l))
            continue;
          const a = l, i = n.tokenizer[a], o = s[a];
          s[a] = (...u) => {
            let d = i.apply(s, u);
            return d === !1 && (d = o.apply(s, u)), d;
          };
        }
        r.tokenizer = s;
      }
      if (n.hooks) {
        const s = this.defaults.hooks || new na();
        for (const l in n.hooks) {
          if (!(l in s))
            throw new Error(`hook '${l}' does not exist`);
          if (["options", "block"].includes(l))
            continue;
          const a = l, i = n.hooks[a], o = s[a];
          na.passThroughHooks.has(l) ? s[a] = (u) => {
            if (this.defaults.async)
              return Promise.resolve(i.call(s, u)).then((v) => o.call(s, v));
            const d = i.call(s, u);
            return o.call(s, d);
          } : s[a] = (...u) => {
            let d = i.apply(s, u);
            return d === !1 && (d = o.apply(s, u)), d;
          };
        }
        r.hooks = s;
      }
      if (n.walkTokens) {
        const s = this.defaults.walkTokens, l = n.walkTokens;
        r.walkTokens = function(a) {
          let i = [];
          return i.push(l.call(this, a)), s && (i = i.concat(s.call(this, a))), i;
        };
      }
      this.defaults = { ...this.defaults, ...r };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t) {
    return Jn.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return Zn.parse(e, t ?? this.defaults);
  }
  parseMarkdown(e) {
    return (n, r) => {
      const s = { ...r }, l = { ...this.defaults, ...s }, a = this.onError(!!l.silent, !!l.async);
      if (this.defaults.async === !0 && s.async === !1)
        return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof n > "u" || n === null)
        return a(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string")
        return a(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      l.hooks && (l.hooks.options = l, l.hooks.block = e);
      const i = l.hooks ? l.hooks.provideLexer() : e ? Jn.lex : Jn.lexInline, o = l.hooks ? l.hooks.provideParser() : e ? Zn.parse : Zn.parseInline;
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
        const r = "<p>An error occurred:</p><pre>" + Cn(n.message + "", !0) + "</pre>";
        return t ? Promise.resolve(r) : r;
      }
      if (t)
        return Promise.reject(n);
      throw n;
    };
  }
}, zr = new Do();
function nt(e, t) {
  return zr.parse(e, t);
}
nt.options = nt.setOptions = function(e) {
  return zr.setOptions(e), nt.defaults = zr.defaults, pf(nt.defaults), nt;
};
nt.getDefaults = Eo;
nt.defaults = Wr;
nt.use = function(...e) {
  return zr.use(...e), nt.defaults = zr.defaults, pf(nt.defaults), nt;
};
nt.walkTokens = function(e, t) {
  return zr.walkTokens(e, t);
};
nt.parseInline = zr.parseInline;
nt.Parser = Zn;
nt.parser = Zn.parse;
nt.Renderer = ba;
nt.TextRenderer = Oo;
nt.Lexer = Jn;
nt.lexer = Jn.lex;
nt.Tokenizer = va;
nt.Hooks = na;
nt.parse = nt;
nt.options;
nt.setOptions;
nt.use;
nt.walkTokens;
nt.parseInline;
Zn.parse;
Jn.lex;
function No(e) {
  return typeof e != "string" || /[\u0000-\u001f\u007f-\u009f]/.test(e) ? "" : e.trim().replaceAll("\\", "/").replace(/\/+/g, "/").replace(/^(?:\.\/|\/)+/, "");
}
function ln(e) {
  const t = No(e);
  return t.startsWith("persist/") ? t.split("/").some((r) => !r || r === "." || r === "..") ? null : t : null;
}
function Sf(e) {
  return ln(No(e).replace(/\/$/, ""));
}
function Wb(e) {
  const t = No(e);
  return !t || t === "persist" || /^[a-z]:\//i.test(t) ? null : ln(t.startsWith("persist/") ? t : "persist/" + t);
}
function xs(e) {
  return typeof e == "string" && !!e.trim();
}
function Fo(e) {
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0;
}
function* Zi(e) {
  for (let t = e.lastIndexOf("/"); t > 7; t = e.lastIndexOf("/", t - 1))
    yield e.slice(0, t);
}
function Uo(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return { ok: !1, reason: "invalid_json" };
  }
  if (!t || !Array.isArray(t.files) || t.baseStateId !== null && !xs(t.baseStateId) || t.directories !== void 0 && !Array.isArray(t.directories))
    return { ok: !1, reason: "invalid_snapshot" };
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
  for (const s of t.directories ?? []) {
    const l = Sf(s);
    if (!l) return { ok: !1, reason: "invalid_directory" };
    r.add(l);
  }
  for (const s of t.files) {
    const l = ln(s?.path);
    if (!l || !xs(s.sha256) || !Fo(s.bytes))
      return { ok: !1, reason: "invalid_file" };
    if (n.has(l) || r.has(l)) return { ok: !1, reason: "duplicate_path" };
    n.set(l, { path: l, sha256: s.sha256.trim(), bytes: s.bytes });
  }
  for (const s of [...n.keys(), ...r])
    for (const l of Zi(s))
      if (n.has(l)) return { ok: !1, reason: "file_as_directory" };
  return { ok: !0, snapshot: { baseStateId: t.baseStateId, files: [...n.values()], directories: [...r] } };
}
function Vb(e) {
  if (!xs(e)) return null;
  const t = e.trim().toLowerCase().replaceAll("-", "_");
  return ["added", "add", "created"].includes(t) ? "added" : ["modified", "modify", "updated"].includes(t) ? "modified" : ["deleted", "delete", "removed"].includes(t) ? "deleted" : t === "directory_added" || t === "directoryadded" ? "directory_added" : t === "directory_deleted" || t === "directorydeleted" ? "directory_deleted" : null;
}
function Bo(e) {
  if (!Array.isArray(e)) return null;
  const t = [];
  for (const n of e) {
    const r = Vb(n?.kind ?? n?.type);
    if (!r) return null;
    const s = r.startsWith("directory_") ? Sf(n.path) : ln(n.path);
    if (!s) return null;
    const l = { kind: r, path: s };
    xs(n.sha256) && (l.sha256 = n.sha256.trim()), Fo(n.bytes) && (l.bytes = n.bytes), t.push(l);
  }
  return t;
}
function jc(e, t) {
  let n = null, r = null;
  for (const s of e) {
    if (s.type !== "persistent_changes_committed" || !Fo(s.seq)) continue;
    const { stateId: l, baseStateId: a, changes: i } = s.payload ?? {};
    if (!xs(l) || a != null && !xs(a)) continue;
    const o = Bo(i);
    if (!o) continue;
    const u = { seq: s.seq, stateId: l, baseStateId: a ?? null, changes: o };
    (!r || s.seq > r.seq) && (r = u), l === t && (!n || s.seq > n.seq) && (n = u);
  }
  return { target: n, latest: r };
}
function Tf(e, t) {
  const n = new Map(e.files), r = new Set(e.directories);
  for (const l of [...n.keys(), ...r])
    for (const a of Zi(l)) r.add(a);
  function s(l) {
    if (!r.delete(l)) return;
    const a = l + "/";
    for (const i of n.keys()) i.startsWith(a) && n.delete(i);
    for (const i of r) i.startsWith(a) && r.delete(i);
  }
  for (const { path: l, kind: a, sha256: i, bytes: o } of t)
    if (a === "directory_deleted")
      s(l);
    else if (a === "deleted")
      n.delete(l);
    else {
      for (const u of Zi(l))
        n.delete(u), r.add(u);
      a === "directory_added" ? (n.delete(l), r.add(l)) : (s(l), n.set(l, { sha256: i, bytes: o }));
    }
  return { files: n, directories: r };
}
const jb = /* @__PURE__ */ new Set([
  "workspace.read_file",
  "builtin:workspace.read_file",
  "workspace.write_file",
  "builtin:workspace.write_file",
  "workspace.apply_patch",
  "builtin:workspace.apply_patch",
  "workspace.commit",
  "builtin:workspace.commit"
]);
function Ho(e, t) {
  let n = e.lastIndexOf("/");
  for (; n > 7; )
    t.add(e.slice(0, n)), n = e.lastIndexOf("/", n - 1);
}
function Gb(e) {
  const t = /* @__PURE__ */ new Set();
  for (const { payload: r, type: s } of e)
    if (r) {
      if (s === "workspace_file_written" || s === "workspace_patch_applied") {
        const l = ln(String(r.path ?? ""));
        l && t.add(l);
      } else if (s === "tool_call_completed" && jb.has(String(r.name ?? r.toolId)) && Array.isArray(r.resourceRefs))
        for (const l of r.resourceRefs) {
          const a = ln(l);
          a && t.add(a);
        }
    }
  const n = /* @__PURE__ */ new Set();
  for (const r of t) Ho(r, n);
  return [...t].filter((r) => !n.has(r)).map((r) => ({ kind: "added", path: r }));
}
function Yb(e = "Operation aborted") {
  const t = new Error(e);
  return t.name = "AbortError", t;
}
function An(e) {
  if (e?.aborted)
    throw Yb();
}
async function Qb(e, t, n, r) {
  An(r);
  const s = [], { runId: l, stateId: a } = e;
  try {
    if (t.readRunEvents) {
      let C = Number.MAX_SAFE_INTEGER;
      for (let L = 0; L < 4; L++) {
        An(r);
        const g = await t.readRunEvents({ runId: l, beforeSeq: C, limit: 500 });
        if (An(r), s.push(...g.events), jc(g.events, a).target || g.events.length < 500) break;
        if (g.minSeq === null || g.minSeq >= C || L === 3) {
          n.add("history_truncated");
          break;
        }
        C = g.minSeq;
      }
    } else t.getRunEvents && (s.push(...await t.getRunEvents(l)), An(r));
  } catch (C) {
    if (r?.aborted || C instanceof Error && C.name === "AbortError")
      throw C;
    n.add("missing_events");
  }
  const { target: i, latest: o } = jc(s, a), u = s.filter((C) => C.type === "persistent_changes_committed").sort((C, L) => L.seq - C.seq), d = u[0], v = d?.payload?.stateId ?? o?.stateId, m = typeof v == "string" && v !== a;
  let x = i;
  const y = u.find((C) => C.payload?.stateId === a);
  if (y && y.seq !== i?.seq)
    x = null, n.add("invalid_commit");
  else if (x && y?.payload?.baseStateId === void 0)
    n.add("legacy_metadata"), x.baseStateId = e.baseStateId;
  else if (!x && d && !o && d.payload?.stateId === void 0) {
    const C = Bo(d.payload?.changes);
    C && (n.add("legacy_metadata"), x = { seq: d.seq, stateId: a, baseStateId: e.baseStateId, changes: C });
  }
  return !x && !m && n.add(d ? "invalid_commit" : "missing_events"), { commit: x, mismatch: m, changes: x?.changes ?? (m ? [] : Gb(s)) };
}
async function Xb(e, t) {
  if (t.readSnapshot) return t.readSnapshot(e);
  const n = await t.readWorkspaceFile(e, "input/persist_snapshot.json");
  if (!n) return null;
  const r = Uo(n.text);
  return r.ok ? r.snapshot : null;
}
function ra(e) {
  return e.slice(e.lastIndexOf("/") + 1);
}
async function Cf(e, t, n, r = [], s) {
  An(s);
  const l = To(t), a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), o = [];
  let u = { files: /* @__PURE__ */ new Map(), directories: /* @__PURE__ */ new Set() }, d = e, v = !1;
  for (; ; ) {
    if (An(s), a.has(d.id)) {
      i.add("cycle");
      break;
    }
    if (a.add(d.id), d !== e) {
      const A = n.getCachedManifest?.(d.id);
      if (A && !A.mayBeIncomplete && A.stateId === d.stateId) {
        for (const E of A.files)
          !E.deletedInTarget && E.source !== "manual" && u.files.set(E.path, E);
        v = !0;
        break;
      }
    }
    const _ = await Qb(d, n, i, s);
    An(s), o.push(_);
    const S = _.commit ? _.commit.baseStateId : d.baseStateId;
    if (S === null) {
      v = !0;
      break;
    }
    const k = il({ ...d, baseStateId: S }, t, l);
    if (!k) {
      const A = S !== d.stateId && l.get(S)?.some((E) => a.has(E.id));
      i.add(A ? "cycle" : "missing_ancestor");
      break;
    }
    d = k;
  }
  An(s);
  const m = o[0];
  m.mismatch && i.add("state_mismatch");
  let x = v && o.every((_) => _.commit) ? "replay" : "partial";
  if (x === "partial" && m.commit && !i.has("cycle") && m.commit.baseStateId !== null) {
    An(s);
    const _ = await Xb(e.runId, n).catch(() => null);
    An(s), _ && _.baseStateId === m.commit.baseStateId && (u = { files: new Map(_.files.map((S) => [S.path, S])), directories: new Set(_.directories) }, x = "snapshot");
  }
  const y = /* @__PURE__ */ new Set(), C = [];
  if (x !== "snapshot")
    for (let _ = o.length - 1; _ >= 0; _--) {
      const S = o[_];
      for (const k of S.changes)
        S.commit ? y.delete(k.path) : y.add(k.path), C.push(k);
    }
  const L = Tf(u, x === "snapshot" ? m.changes : C), g = /* @__PURE__ */ new Map();
  if (m.commit)
    for (const { path: _, kind: S } of m.changes)
      (S === "added" || S === "modified" || S === "deleted") && g.set(_, S);
  const b = [];
  for (const [_, { sha256: S, bytes: k }] of L.files) {
    const A = x === "snapshot" && !g.has(_) ? "snapshot" : "replay";
    b.push({
      path: _,
      name: ra(_),
      sha256: S,
      bytes: k,
      deletedInTarget: !1,
      changeKind: g.get(_) ?? "unchanged",
      source: y.has(_) ? "events" : A
    });
  }
  for (const [_, S] of g) {
    if (S !== "deleted" || L.files.has(_) || L.directories.has(_)) continue;
    const k = /* @__PURE__ */ new Set();
    Ho(_, k), ![...k].some((A) => L.files.has(A)) && b.push({ path: _, name: ra(_), changeKind: S, deletedInTarget: !0, source: "replay" });
  }
  for (const _ of new Set(r)) {
    const S = ln(_);
    if (!S || L.directories.has(S)) continue;
    const k = b.find((A) => A.path === S);
    k?.source === "events" && (k.source = "manual"), !k && b.push({ path: S, name: ra(S), changeKind: "unchanged", deletedInTarget: !1, source: "manual" });
  }
  b.sort((_, S) => _.path.localeCompare(S.path));
  const p = new Set(b.map((_) => _.source));
  return m.commit && p.add("replay"), x === "snapshot" && p.add("snapshot"), {
    versionId: e.id,
    runId: e.runId,
    stateId: e.stateId,
    baseStateId: m.commit ? m.commit.baseStateId : e.baseStateId,
    source: x,
    issues: [...i],
    stateMismatch: m.mismatch,
    mayBeIncomplete: x === "partial",
    files: b,
    byPath: new Map(b.map((_) => [_.path, _])),
    sourcesUsed: [...p]
  };
}
function ya(e, t) {
  const n = e.byPath.get(t);
  return n?.deletedInTarget ? "absent" : n?.source === "events" ? "unknown" : n ? "present" : e.mayBeIncomplete ? "unknown" : "absent";
}
function Jb(e, t, n) {
  const r = /* @__PURE__ */ new Set();
  for (const s of [...e.files, ...t.files])
    s.deletedInTarget || r.add(s.path);
  return [...r].sort((s, l) => s.localeCompare(l)).map((s) => {
    const l = ya(e, s), a = ya(t, s), i = l === "present", o = a === "present";
    let u = "unknown";
    if (l === "absent" && o && (u = "added"), a === "absent" && i && (u = "deleted"), i && o) {
      const d = e.byPath.get(s)?.sha256, v = t.byPath.get(s)?.sha256;
      d && v && (u = d === v ? "unchanged" : "modified");
    }
    return { path: s, name: ra(s), status: u, inBase: i, inTarget: o, basePresence: l, targetPresence: a };
  });
}
function Zb(e, t, n = !1) {
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  for (const u of e)
    Ho(u.path, s);
  const l = e.filter((u) => {
    if (s.has(u.path)) return !1;
    const d = u.changeKind;
    return n ? d !== "unchanged" : !0;
  });
  function a(u, d, v) {
    let m = u.get(v);
    return (!m || m.kind !== "directory") && (m = {
      path: d,
      name: v,
      kind: "directory",
      children: [],
      changedDescendants: 0
    }, u.set(v, m)), m;
  }
  const i = /* @__PURE__ */ new WeakMap();
  for (const u of l) {
    const v = (u.path.startsWith("persist/") ? u.path.slice(8) : u.path).split("/");
    let m = r, x = "persist";
    for (let y = 0; y < v.length; y++) {
      const C = v[y];
      if (x = `${x}/${C}`, y === v.length - 1) {
        const g = u.changeKind;
        m.set(C, {
          path: u.path,
          name: C,
          kind: "file",
          children: [],
          entry: u,
          diffKind: g,
          changedDescendants: g !== "unchanged" ? 1 : 0
        });
      } else {
        const g = a(m, x, C);
        let b = i.get(g);
        b || (b = /* @__PURE__ */ new Map(), i.set(g, b)), m = b;
      }
    }
  }
  function o(u) {
    const d = [...u.values()];
    for (const v of d)
      if (v.kind === "directory") {
        const m = i.get(v);
        v.children = m ? o(m) : [], v.changedDescendants = v.children.reduce((x, y) => x + y.changedDescendants, 0);
      }
    return d.sort((v, m) => v.kind !== m.kind ? v.kind === "directory" ? -1 : 1 : v.name.localeCompare(m.name)), d;
  }
  return o(r);
}
function ey(e, t) {
  const n = e.filter((s) => !s.deletedInTarget);
  if (t && n.some((s) => s.path === t))
    return t;
  for (const s of ["persist/index.md", "persist/state.md", "persist/summaries.md"])
    if (n.some((l) => l.path === s))
      return s;
  const r = n.find((s) => s.path.toLowerCase().endsWith(".md"));
  return r ? r.path : n[0]?.path ?? e[0]?.path ?? null;
}
const Ef = 400, Rf = 28e3, $r = 220, ty = 140, ny = 24e3, ry = 14e3, sy = new TextEncoder(), ly = {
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
function zo(e) {
  const t = e.toLowerCase();
  return t.endsWith(".md") || t.endsWith(".markdown") || t.endsWith(".mdx");
}
function If(e) {
  const t = e.lastIndexOf(".");
  if (t < 0) return "plaintext";
  const n = e.slice(t + 1).toLowerCase();
  return ly[n] ?? "plaintext";
}
function pi(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function Mf(e) {
  const n = (e.startsWith("\uFEFF") ? e.slice(1) : e).replace(/\r\n?/g, `
`), r = n.match(/^---[ \t]*\n/);
  if (!r)
    return { frontmatter: null, body: n };
  const s = n.slice(r[0].length), l = s.match(/^---[ \t]*(?:\n|$)/m);
  if (!l || l.index === void 0)
    return { frontmatter: null, body: n };
  const a = s.slice(0, l.index).trim(), i = s.slice(l.index + l[0].length);
  return {
    frontmatter: a || null,
    body: i
  };
}
function Af(e, t) {
  const n = (t ?? "").trim();
  if (!n || /[\u0000-\u001f]/.test(n))
    return { kind: "blocked", target: n };
  if (n.startsWith("#"))
    return { kind: "anchor", target: pi(n.slice(1)) };
  if (n.startsWith("//") || n.startsWith("\\\\"))
    return { kind: "blocked", target: n };
  if (/^https?:\/\//i.test(n))
    return { kind: "external", target: n };
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n))
    return { kind: "blocked", target: n };
  const r = n.indexOf("#"), s = r >= 0 ? n.slice(0, r) : n, l = r >= 0 ? n.slice(r + 1) : "", a = l ? pi(l) : void 0, i = s.indexOf("?"), o = i >= 0 ? s.slice(0, i) : s;
  if (!o)
    return { kind: "blocked", target: n };
  const u = pi(o);
  if (u.startsWith("//") || u.startsWith("\\\\"))
    return { kind: "blocked", target: n };
  const d = e.replaceAll("\\", "/"), v = d.includes("/") ? d.slice(0, d.lastIndexOf("/")) : "persist", x = (u.startsWith("/") ? u.slice(1) : u.startsWith("persist/") ? u : `${v}/${u}`).replaceAll("\\", "/").split("/"), y = [];
  for (const L of x)
    if (!(!L || L === "."))
      if (L === "..") {
        if (y.length <= 1)
          return { kind: "blocked", target: n };
        y.pop();
      } else
        y.push(L);
  const C = ln(y.join("/"));
  return C ? a ? { kind: "internal", target: C, fragment: a } : { kind: "internal", target: C } : { kind: "blocked", target: n };
}
function ay(e, t) {
  const n = e.toLowerCase().replace(/[`*_~[\]()<>!]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-").slice(0, 48) || "section";
  let r = `ttpr-h-${n}`;
  if (!t.has(r))
    return t.add(r), r;
  let s = 2;
  for (; t.has(`ttpr-h-${n}-${s}`); )
    s++;
  return r = `ttpr-h-${n}-${s}`, t.add(r), r;
}
function Js(e, t) {
  if (!e || e.length === 0)
    return t.replace(/\s+/g, " ").trim();
  let n = "";
  for (const s of e)
    switch (s.type) {
      case "text": {
        const l = s;
        l.tokens && l.tokens.length > 0 ? n += Js(l.tokens, l.text) : n += l.text;
        break;
      }
      case "escape":
      case "codespan": {
        n += s.text;
        break;
      }
      case "strong":
      case "em":
      case "del":
      case "link": {
        const l = s;
        l.tokens && l.tokens.length > 0 ? n += Js(l.tokens, l.text) : n += l.text;
        break;
      }
      case "image": {
        const l = s;
        l.tokens && l.tokens.length > 0 ? n += Js(l.tokens, l.text) : n += l.text;
        break;
      }
      case "br": {
        n += " ";
        break;
      }
      case "html": {
        n += s.text.replace(/<[^>]*>/g, "");
        break;
      }
      default: {
        "tokens" in s && Array.isArray(s.tokens) ? n += Js(s.tokens, "") : "text" in s && typeof s.text == "string" && (n += s.text);
        break;
      }
    }
  return n.replace(/\s+/g, " ").trim() || t.replace(/\s+/g, " ").trim();
}
function Hn(e, t = 0, n = e.length) {
  let r = 0;
  for (let s = t; s < n; s++)
    e.charCodeAt(s) === 10 && r++;
  return r;
}
function iy(e, t) {
  const n = t.indexOf(`
`), r = (n >= 0 ? t.slice(0, n) : t).trim();
  if (!r) return e.parentStartLine;
  const s = e.parentRaw.indexOf(r, e.searchOffset);
  return s < 0 ? e.parentStartLine : (e.searchOffset = s + r.length, e.parentStartLine + Hn(e.parentRaw, 0, s));
}
function wa(e, t, n) {
  if (e.type === "heading") {
    const r = e;
    if (r.depth > 4) return;
    const s = Js(r.tokens, r.text), l = ay(s, t.usedIds);
    if (t.chunkHeadingIds.push(l), s) {
      const a = n ? t.parentStartLine : iy(t, r.raw ?? r.text);
      t.toc.push({
        id: l,
        level: r.depth,
        text: s,
        line: a,
        chunkIndex: t.chunkIndex
      });
    }
    return;
  }
  if (e.type === "blockquote") {
    const r = e;
    for (const s of r.tokens)
      wa(s, t, !1);
    return;
  }
  if (e.type === "list") {
    const r = e;
    for (const s of r.items)
      for (const l of s.tokens)
        wa(l, t, !1);
  }
}
function oy(e, t) {
  if (!e)
    return [{ index: 0, startLine: 1, endLine: 1, text: "" }];
  const n = e.split(`
`);
  if (!t || n.length <= $r)
    return [
      {
        index: 0,
        startLine: 1,
        endLine: n.length,
        text: e
      }
    ];
  const r = [];
  for (let s = 0; s < n.length; s += $r) {
    const l = Math.min(n.length, s + $r);
    r.push({
      index: r.length,
      startLine: s + 1,
      endLine: l,
      text: n.slice(s, l).join(`
`)
    });
  }
  return r;
}
function Lf(e, t) {
  const n = zo(e), r = n ? "markdown" : If(e), s = t.replace(/\r\n?/g, `
`), l = sy.encode(t).length, a = t.length, i = t.length === 0 ? 0 : Hn(s) + 1, o = i > Ef || a > Rf, { frontmatter: u, body: d } = n ? Mf(t) : { frontmatter: null, body: s }, v = oy(s, o);
  if (!n) {
    const K = d.split(`
`), j = [];
    if (!o || K.length <= $r)
      j.push({
        index: 0,
        startLine: 1,
        endLine: K.length,
        text: d,
        headingIds: []
      });
    else
      for (let $ = 0; $ < K.length; $ += $r) {
        const U = Math.min(K.length, $ + $r);
        j.push({
          index: j.length,
          startLine: $ + 1,
          endLine: U,
          text: K.slice($, U).join(`
`),
          headingIds: []
        });
      }
    return {
      isMarkdown: !1,
      language: r,
      frontmatter: null,
      rawText: t,
      bodyText: d,
      totalLines: i,
      totalChars: a,
      totalBytes: l,
      isLarge: o,
      chunks: j,
      rawChunks: v,
      toc: []
    };
  }
  const x = new Do({ gfm: !0, breaks: !0 }).lexer(d), y = x.links, C = /* @__PURE__ */ new Set(), L = [], g = [], b = d.length === 0 ? 1 : Hn(d) + 1;
  if (!o) {
    const K = [];
    let j = 0, $ = 1;
    for (const U of x) {
      const Z = U.raw ?? "";
      let ne = $;
      if (Z)
        if (d.startsWith(Z, j))
          j += Z.length, $ += Hn(Z);
        else {
          const ge = d.indexOf(Z, j);
          ge >= j && ($ += Hn(d, j, ge), ne = $, j = ge + Z.length), $ += Hn(Z);
        }
      wa(
        U,
        {
          chunkIndex: 0,
          usedIds: C,
          toc: L,
          chunkHeadingIds: K,
          parentRaw: Z,
          parentStartLine: ne,
          searchOffset: 0
        },
        !0
      );
    }
    return g.push({
      index: 0,
      startLine: 1,
      endLine: b,
      text: d,
      headingIds: K,
      tokens: [...x],
      links: y
    }), {
      isMarkdown: !0,
      language: r,
      frontmatter: u,
      rawText: t,
      bodyText: d,
      totalLines: i,
      totalChars: a,
      totalBytes: l,
      isLarge: !1,
      chunks: g,
      rawChunks: v,
      toc: L,
      links: y
    };
  }
  let p = [], _ = [], S = 1, k = 1, A = 0, E = 0, I = 1;
  const z = () => {
    if (p.length === 0) return;
    let K = "";
    for (const j of p)
      K += j.raw ?? "";
    g.push({
      index: g.length,
      startLine: S,
      endLine: Math.max(S, k),
      text: K,
      headingIds: _,
      tokens: p,
      links: y
    }), p = [], _ = [], A = 0;
  };
  for (const K of x) {
    const j = K.raw ?? "";
    let $ = I, U = 0;
    if (j)
      if (U = Hn(j), d.startsWith(j, E))
        E += j.length, I += U;
      else {
        const ne = d.indexOf(j, E);
        ne >= E && (I += Hn(d, E, ne), $ = I, E = ne + j.length), I += U;
      }
    const Z = j.endsWith(`
`) ? Math.max($, I - 1) : I;
    if (p.length > 0) {
      const ne = Math.max(1, $ - S);
      (K.type === "heading" && (ne >= ty || A >= ry) || K.type !== "space" && (ne >= $r || A >= ny)) && z();
    }
    p.length === 0 ? (S = $, k = Z) : Z > k && (k = Z), p.push(K), A += j.length, wa(
      K,
      {
        chunkIndex: g.length,
        usedIds: C,
        toc: L,
        chunkHeadingIds: _,
        parentRaw: j,
        parentStartLine: $,
        searchOffset: 0
      },
      !0
    );
  }
  return z(), g.length === 0 && g.push({
    index: 0,
    startLine: 1,
    endLine: b,
    text: d,
    headingIds: [],
    tokens: [],
    links: y
  }), {
    isMarkdown: !0,
    language: r,
    frontmatter: u,
    rawText: t,
    bodyText: d,
    totalLines: i,
    totalChars: a,
    totalBytes: l,
    isLarge: !0,
    chunks: g,
    rawChunks: v,
    toc: L,
    links: y
  };
}
function mn(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function Gc(e) {
  return e ? '<span class="ttpr-task-box is-checked" aria-hidden="true">☑</span>' : '<span class="ttpr-task-box" aria-hidden="true">☐</span>';
}
function $f(e, t) {
  let n = 0;
  const r = new Do({
    gfm: !0,
    breaks: !0
  });
  return r.use({
    renderer: {
      heading({ tokens: s, depth: l }) {
        const a = this.parser.parseInline(s), i = l <= 4 ? t[n++] : void 0, o = i ? ` id="${mn(i)}" data-ttpr-heading-id="${mn(i)}"` : "";
        return `<h${l}${o}>${a}</h${l}>
`;
      },
      link({ href: s, title: l, tokens: a }) {
        const i = this.parser.parseInline(a), o = Af(e.currentFilePath, s ?? ""), u = l ? ` title="${mn(l)}"` : "";
        if (o.kind === "internal") {
          const d = o.fragment ? ` data-ttpr-fragment="${mn(o.fragment)}"` : "";
          return `<a href="#ttpr-nav" class="ttpr-internal-link" data-ttpr-href="${mn(o.target)}"${d}${u}>${i}</a>`;
        }
        return o.kind === "anchor" ? `<a href="#${mn(o.target)}" class="ttpr-anchor-link"${u}>${i}</a>` : o.kind === "external" ? `<a href="${mn(o.target)}" target="_blank" rel="noopener noreferrer"${u}>${i}</a>` : `<span class="ttpr-blocked-link"${u}>${i}</span>`;
      },
      checkbox({ checked: s }) {
        return Gc(!!s);
      },
      listitem(s) {
        if (!s.task)
          return `<li>${this.parser.parse(s.tokens, !!s.loose)}</li>
`;
        const l = Gc(!!s.checked);
        let a = "";
        if (s.loose) {
          const i = s.tokens[0];
          if (i && i.type === "paragraph") {
            const o = i;
            a += `<p>${l} ${this.parser.parseInline(o.tokens)}</p>
`, s.tokens.length > 1 && (a += this.parser.parse(s.tokens.slice(1), !0));
          } else if (i && i.type === "text") {
            let o = 0, u = "";
            for (; o < s.tokens.length && s.tokens[o].type === "text"; ) {
              const d = this.text(s.tokens[o]);
              u = o === 0 ? d : `${u}
${d}`, o++;
            }
            a += `<p>${l} ${u}</p>
`, o < s.tokens.length && (a += this.parser.parse(s.tokens.slice(o), !0));
          } else
            a += `${l} ${this.parser.parse(s.tokens, !0)}`;
        } else
          a += `${l} ${this.parser.parse(s.tokens, !1)}`;
        return `<li class="ttpr-task-item">${a}</li>
`;
      },
      code({ text: s, lang: l }) {
        const a = (l ?? "").trim().split(/\s+/)[0] ?? "", i = e.highlightCode?.(s, a), o = a ? ` class="language-${mn(a)} hljs"` : ' class="hljs"', u = i ?? mn(s);
        return `<pre class="ttpr-code-block"><code${o}>${u}</code></pre>
`;
      },
      table(s) {
        const l = s.header.map((i, o) => `<th${s.align[o] ? ` style="text-align:${s.align[o]}"` : ""}>${this.parser.parseInline(i.tokens)}</th>`).join(""), a = s.rows.map((i) => `<tr>${i.map((u, d) => `<td${s.align[d] ? ` style="text-align:${s.align[d]}"` : ""}>${this.parser.parseInline(u.tokens)}</td>`).join("")}</tr>`).join(`
`);
        return `<div class="ttpr-table-wrap"><table><thead><tr>${l}</tr></thead><tbody>${a}</tbody></table></div>
`;
      }
    }
  }), r;
}
function cy(e, t) {
  const n = t.headingIds ?? e.headingIds;
  if (e.tokens) {
    const s = $f(t, n).parser([...e.tokens]);
    return t.sanitizeHtml(typeof s == "string" ? s : "");
  }
  return Ko(e.text, {
    ...t,
    headingIds: n,
    links: t.links ?? e.links
  });
}
function Ko(e, t) {
  const n = t.headingIds ?? [], r = $f(t, n);
  if (t.links && Object.keys(t.links).length > 0) {
    const l = new r.Lexer(r.defaults);
    Object.assign(l.tokens.links, t.links);
    const a = l.lex(e), i = r.parser(a);
    return t.sanitizeHtml(typeof i == "string" ? i : "");
  }
  const s = r.parse(e, { async: !1 });
  return t.sanitizeHtml(typeof s == "string" ? s : "");
}
function Pf(e, t, n, r) {
  const l = r?.(e, t) ?? mn(e), a = t ? ` class="language-${mn(t)} hljs"` : ' class="hljs"';
  return n(`<pre class="ttpr-code-block ttpr-plain-file"><code${a}>${l}</code></pre>`);
}
const uy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LARGE_DOC_CHAR_THRESHOLD: Rf,
  LARGE_DOC_LINE_THRESHOLD: Ef,
  detectLanguageFromPath: If,
  extractFrontmatter: Mf,
  isMarkdownPath: zo,
  prepareDocument: Lf,
  renderGfmChunk: Ko,
  renderPlainCodeChunk: Pf,
  renderPreparedChunk: cy,
  resolvePersistLink: Af
}, Symbol.toStringTag, { value: "Module" })), dy = { class: "ttpr-tree-item-wrap" }, fy = ["title"], py = {
  class: "ttpr-tree-caret",
  "aria-hidden": "true"
}, hy = { class: "ttpr-tree-name" }, my = {
  key: 0,
  class: "ttpr-dir-count"
}, gy = ["title"], vy = {
  key: 0,
  class: "ttpr-tree-children"
}, by = /* @__PURE__ */ xt({
  __name: "FileTreeNode",
  props: {
    node: {},
    depth: {},
    selectedPath: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, r = t, { t: s } = Ct(), l = /* @__PURE__ */ ce(!0), a = ye(() => n.node.diffKind), i = ye(
      () => zo(n.node.name) ? "file-text" : "file-code"
    );
    function o(d) {
      return d === "added" ? s("files.badgeAdded") : d === "modified" ? s("files.badgeModified") : d === "deleted" ? s("files.badgeDeleted") : d === "unknown" ? s("files.badgeUnknown") : "";
    }
    function u() {
      n.node.kind === "directory" ? l.value = !l.value : r("select", n.node.path);
    }
    return (d, v) => {
      const m = _h("FileTreeNode", !0);
      return T(), R("div", dy, [
        c("button", {
          type: "button",
          class: Ee(["ttpr-tree-row", {
            "is-dir": e.node.kind === "directory",
            "is-file": e.node.kind === "file",
            "is-selected": e.node.kind === "file" && e.node.path === e.selectedPath,
            "is-deleted": e.node.kind === "file" && a.value === "deleted"
          }]),
          style: $t({ paddingLeft: `${8 + e.depth * 15}px` }),
          title: e.node.path,
          onClick: u
        }, [
          c("span", py, [
            e.node.kind === "directory" ? (T(), Gt(Te, {
              key: 0,
              name: l.value ? "chevron-down" : "chevron-right",
              size: 12
            }, null, 8, ["name"])) : se("", !0)
          ]),
          me(Te, {
            class: "ttpr-tree-icon",
            name: e.node.kind === "directory" ? l.value ? "folder-open" : "folder" : i.value,
            size: 14
          }, null, 8, ["name"]),
          c("span", hy, h(e.node.name), 1),
          e.node.kind === "directory" && e.node.changedDescendants > 0 ? (T(), R("span", my, h(e.node.changedDescendants), 1)) : e.node.kind === "file" && a.value && a.value !== "unchanged" ? (T(), R("span", {
            key: 1,
            class: Ee(["ttpr-file-badge", `is-${a.value}`]),
            title: a.value === "unknown" ? f(s)("diff.unknownPresence") : void 0
          }, h(o(a.value)), 11, gy)) : se("", !0)
        ], 14, fy),
        e.node.kind === "directory" && l.value && e.node.children.length > 0 ? (T(), R("div", vy, [
          (T(!0), R(pe, null, je(e.node.children, (x) => (T(), Gt(m, {
            key: `${x.kind}:${x.path}`,
            node: x,
            depth: e.depth + 1,
            "selected-path": e.selectedPath,
            onSelect: v[0] || (v[0] = (y) => r("select", y))
          }, null, 8, ["node", "depth", "selected-path"]))), 128))
        ])) : se("", !0)
      ]);
    };
  }
}), yy = { class: "ttpr-pane ttpr-files-pane" }, wy = { class: "ttpr-pane-header" }, xy = { class: "ttpr-pane-title" }, ky = { class: "ttpr-filter-toggle" }, _y = ["checked"], Sy = { class: "ttpr-pane-scroll" }, Ty = {
  key: 0,
  class: "ttpr-empty-small"
}, Cy = {
  key: 0,
  class: "ttpr-inline-hint is-warning ttpr-workspace-notice"
}, Ey = {
  key: 1,
  class: "ttpr-inline-hint"
}, Ry = {
  key: 2,
  class: "ttpr-tree-root"
}, Iy = {
  key: 3,
  class: "ttpr-empty-small"
}, My = { class: "ttpr-manual-row" }, Ay = ["placeholder"], Ly = {
  type: "submit",
  class: "ttpr-chip-btn"
}, $y = {
  key: 0,
  class: "ttpr-error-text"
}, Py = /* @__PURE__ */ xt({
  __name: "FileTree",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = Ct(), r = /* @__PURE__ */ ce(""), s = /* @__PURE__ */ ce(null), l = ye(() => {
      const i = t.controller.workspaceAvailability?.value;
      return i === "unavailable" ? n("files.workspaceUnavailable") : i === "suspected_slim" ? n("files.workspaceSuspectedSlim") : null;
    });
    async function a() {
      s.value = null;
      const i = r.value.trim();
      if (!i) return;
      const o = await t.controller.openManualPath(i);
      if (o.kind === "opened") {
        r.value = "";
        return;
      }
      if (o.kind !== "cancelled") {
        if (o.kind === "invalid") {
          s.value = n("files.manualInvalid");
          return;
        }
        o.kind === "missing" ? t.controller.showToast(n("reader.fileNotFound", { path: i })) : o.kind === "directory" ? t.controller.showToast(n("reader.directoryError", { path: i })) : o.kind === "unavailable" ? t.controller.showToast(n("reader.fileUnavailable", { path: i })) : o.kind === "error" && t.controller.showToast(n("reader.readError", { message: o.message }));
      }
    }
    return (i, o) => (T(), R("aside", yy, [
      c("div", wy, [
        c("span", xy, [
          me(Te, {
            name: "folder",
            size: 13
          }),
          c("span", null, h(f(n)("files.title")), 1)
        ]),
        c("label", ky, [
          c("input", {
            type: "checkbox",
            checked: e.controller.onlyChangedFiles.value,
            onChange: o[0] || (o[0] = (u) => e.controller.setOnlyChangedFiles(u.target.checked))
          }, null, 40, _y),
          c("span", null, h(e.controller.viewMode.value === "diff" ? f(n)("files.diffOnly") : f(n)("files.changedOnly")), 1)
        ])
      ]),
      c("div", Sy, [
        e.controller.manifestLoading.value ? (T(), R("div", Ty, h(f(n)("app.loading")), 1)) : (T(), R(pe, { key: 1 }, [
          l.value ? (T(), R("div", Cy, h(l.value), 1)) : se("", !0),
          e.controller.currentManifest.value?.mayBeIncomplete && e.controller.viewMode.value !== "diff" ? (T(), R("div", Ey, h(f(n)("files.manifestIncomplete")), 1)) : se("", !0),
          e.controller.fileTree.value.length > 0 ? (T(), R("div", Ry, [
            (T(!0), R(pe, null, je(e.controller.fileTree.value, (u) => (T(), Gt(by, {
              key: `${u.kind}:${u.path}`,
              node: u,
              depth: 0,
              "selected-path": e.controller.selectedFilePath.value,
              onSelect: o[1] || (o[1] = (d) => e.controller.selectFile(d))
            }, null, 8, ["node", "selected-path"]))), 128))
          ])) : (T(), R("div", Iy, h(e.controller.onlyChangedFiles.value ? f(n)("files.emptyFiltered") : f(n)("files.empty")), 1))
        ], 64))
      ]),
      c("form", {
        class: "ttpr-manual-form",
        onSubmit: Zt(a, ["prevent"])
      }, [
        c("div", My, [
          Lt(c("input", {
            "onUpdate:modelValue": o[2] || (o[2] = (u) => r.value = u),
            type: "text",
            class: "ttpr-input",
            placeholder: f(n)("files.manualPlaceholder"),
            autocomplete: "off",
            spellcheck: "false",
            onInput: o[3] || (o[3] = (u) => s.value = null)
          }, null, 40, Ay), [
            [Vt, r.value]
          ]),
          c("button", Ly, h(f(n)("files.manualOpen")), 1)
        ]),
        s.value ? (T(), R("div", $y, h(s.value), 1)) : se("", !0)
      ], 32)
    ]));
  }
}), Oy = { class: "ttpr-reader-shell" }, Dy = {
  key: 0,
  class: "ttpr-reader-toolbar"
}, Ny = { class: "ttpr-reader-path-group" }, Fy = ["title"], Uy = {
  key: 0,
  class: "ttpr-dim ttpr-stats-pill"
}, By = { class: "ttpr-reader-tools" }, Hy = { class: "ttpr-chip-count" }, zy = {
  key: 1,
  class: "ttpr-large-notice"
}, Ky = ["disabled"], qy = { class: "ttpr-reader-body-wrap" }, Wy = {
  key: 0,
  class: "ttpr-empty-state"
}, Vy = {
  key: 1,
  class: "ttpr-empty-state"
}, jy = {
  key: 2,
  class: "ttpr-empty-state"
}, Gy = ["disabled"], Yy = {
  key: 3,
  class: "ttpr-empty-state"
}, Qy = {
  key: 4,
  class: "ttpr-empty-state"
}, Xy = {
  key: 5,
  class: "ttpr-empty-state"
}, Jy = {
  key: 6,
  class: "ttpr-empty-state ttpr-error-text"
}, Zy = {
  key: 7,
  class: "ttpr-reading-column"
}, ew = {
  key: 0,
  class: "ttpr-frontmatter"
}, tw = {
  key: 0,
  class: "ttpr-frontmatter-body"
}, nw = {
  key: 1,
  class: "ttpr-raw-doc"
}, rw = {
  key: 0,
  class: "ttpr-chunk-line-tag"
}, sw = { class: "ttpr-raw-pre" }, lw = ["innerHTML"], aw = ["disabled"], iw = {
  key: 0,
  class: "ttpr-toc-pane"
}, ow = { class: "ttpr-toc-header" }, cw = ["aria-label"], uw = { class: "ttpr-toc-list" }, dw = ["title", "onClick"], Yc = 3, fw = 3, hi = 420, Qc = 1060, pw = /* @__PURE__ */ xt({
  __name: "MarkdownReader",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = Ct(), r = /* @__PURE__ */ ce(null), s = /* @__PURE__ */ ce(null), l = /* @__PURE__ */ ce(Yc), a = /* @__PURE__ */ ce(!1), i = /* @__PURE__ */ ce(!1), o = /* @__PURE__ */ ce(!1), u = /* @__PURE__ */ ce(!1), d = /* @__PURE__ */ ce(!1), v = /* @__PURE__ */ ce(
      typeof window < "u" ? window.innerWidth <= Qc : !1
    );
    let m = null, x = null, y = null, C = null, L = 0, g = !1;
    const b = ye(() => t.controller.activeFile.value), p = ye(() => b.value.document ?? null), _ = ye(() => t.controller.viewMode.value === "raw"), S = ye(() => t.settings.state.markdownRenderer === "legacy"), k = ye(() => p.value ? _.value ? p.value.rawChunks ?? p.value.chunks : p.value.chunks : []), A = ye(() => k.value.length), E = ye(() => {
      const B = Math.min(l.value, k.value.length);
      return k.value.slice(0, B);
    }), I = ye(() => Math.max(0, A.value - E.value.length)), z = ye(
      () => b.value.status === "ready" && !!p.value?.isMarkdown && !_.value && !S.value && (p.value?.toc.length ?? 0) > 0
    ), K = ye(
      () => v.value ? d.value : t.controller.showToc.value
    ), j = ye(() => (t.settings.state.markdownRenderer, _.value || !p.value ? [] : E.value.map((B) => ({
      index: B.index,
      startLine: B.startLine,
      endLine: B.endLine,
      html: t.controller.renderChunkHtml(B.index)
    })))), $ = ye(() => {
      const B = p.value?.totalBytes ?? p.value?.totalChars ?? 0;
      return Math.max(1, Math.round(B / 1024));
    });
    function U() {
      const B = window.innerWidth <= Qc;
      B !== v.value && (v.value = B, B || (d.value = !1));
    }
    function Z() {
      v.value ? d.value = !d.value : t.controller.toggleToc();
    }
    function ne() {
      y !== null && (cancelAnimationFrame(y), y = null), o.value = !1;
    }
    function ge() {
      C !== null && (cancelAnimationFrame(C), C = null);
    }
    function re() {
      i.value = !1, x !== null && (clearTimeout(x), x = null);
    }
    function de() {
      L += 1, ne(), ge(), re(), a.value = !1, d.value = !1, l.value = Yc, r.value && (r.value.scrollTop = 0);
    }
    Kt(
      () => `${t.controller.selectedVersionId.value ?? ""}::${b.value.path}::${b.value.file?.sha256 ?? ""}::${t.controller.viewMode.value}`,
      () => {
        de();
      }
    );
    function G() {
      const B = r.value, q = s.value;
      if (!B || !q) return !1;
      const J = B.getBoundingClientRect(), ue = q.getBoundingClientRect();
      return J.height <= 0 && J.width <= 0 ? !1 : ue.top <= J.bottom + hi && ue.bottom >= J.top - hi;
    }
    function W() {
      if (g || I.value <= 0 || o.value) return;
      ge();
      const B = L;
      as(() => {
        g || B !== L || I.value <= 0 || o.value || (C = requestAnimationFrame(() => {
          C = null, !(g || B !== L || I.value <= 0 || o.value) && G() && O();
        }));
      });
    }
    function O() {
      I.value <= 0 || (l.value = Math.min(A.value, l.value + fw), W());
    }
    function ee(B, q) {
      ne(), ge();
      const J = Math.min(A.value, B + 1);
      if (l.value >= J) {
        q?.();
        return;
      }
      if (J - l.value <= 6) {
        l.value = J, as(() => q?.());
        return;
      }
      const D = L;
      o.value = !0;
      const H = () => {
        if (g || D !== L) {
          y = null, o.value = !1;
          return;
        }
        l.value = Math.min(J, l.value + 4), l.value < J ? y = requestAnimationFrame(H) : (y = null, o.value = !1, as(() => {
          !g && D === L && q?.();
        }));
      };
      y = requestAnimationFrame(H);
    }
    function Re() {
      A.value <= 0 || ee(A.value - 1);
    }
    function Ae() {
      r.value && (typeof r.value.scrollTo == "function" ? r.value.scrollTo({ top: 0, behavior: "smooth" }) : r.value.scrollTop = 0);
    }
    function Ue() {
      A.value <= 0 || ee(A.value - 1, () => {
        r.value && (typeof r.value.scrollTo == "function" ? r.value.scrollTo({ top: r.value.scrollHeight, behavior: "smooth" }) : r.value.scrollTop = r.value.scrollHeight);
      });
    }
    function He(B) {
      try {
        return decodeURIComponent(B);
      } catch {
        return B;
      }
    }
    function qe(B) {
      return B.toLowerCase().replace(/[`*_~[\]()<>!]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
    }
    function xe(B) {
      const q = p.value?.toc;
      if (!q || q.length === 0) return;
      const J = B.replace(/^#/, "");
      if (!J) return;
      const ue = He(J), D = /* @__PURE__ */ new Set([
        J.toLowerCase(),
        ue.toLowerCase(),
        qe(J),
        qe(ue)
      ]);
      return q.find((H) => {
        const Q = H.id.toLowerCase(), fe = Q.startsWith("ttpr-h-") ? Q.slice(7) : Q, ve = H.text.toLowerCase(), Se = qe(H.text);
        return D.has(Q) || D.has(fe) || D.has(ve) || D.has(Se);
      });
    }
    function ze(B) {
      v.value && (d.value = !1), ee(B.chunkIndex, () => {
        const q = r.value;
        if (!q) return;
        const J = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(B.id) : B.id, ue = q.querySelector(`[data-ttpr-heading-id="${J}"]`) ?? q.querySelector(`#${J}`);
        ue && ue.scrollIntoView?.({ behavior: "smooth", block: "start" });
      });
    }
    async function M() {
      const B = p.value?.rawText ?? b.value.file?.text;
      if (B === void 0) return;
      let q = !1;
      try {
        navigator.clipboard?.writeText && (await navigator.clipboard.writeText(B), q = !0);
      } catch {
        q = !1;
      }
      if (!q) {
        const J = document.createElement("textarea");
        J.value = B, J.style.position = "fixed", J.style.opacity = "0", document.body.appendChild(J);
        try {
          J.select(), q = !!(typeof document.execCommand == "function" && document.execCommand("copy"));
        } catch {
          q = !1;
        } finally {
          J.remove();
        }
      }
      q ? (i.value = !0, x !== null && clearTimeout(x), x = setTimeout(() => {
        i.value = !1, x = null;
      }, 1600)) : (re(), t.controller.showToast(n("reader.copyFailed")));
    }
    async function P() {
      if (!u.value) {
        u.value = !0;
        try {
          const B = await t.controller.loadParentVersion();
          B.kind === "found" ? await t.controller.compareWithParent() : B.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : B.kind === "unavailable" && t.controller.showToast(n("versions.parentUnavailable"));
        } finally {
          u.value = !1;
        }
      }
    }
    async function Y(B) {
      const J = B.target?.closest("a");
      if (!J) return;
      const ue = J.getAttribute("data-ttpr-href");
      if (ue) {
        B.preventDefault();
        const H = J.getAttribute("data-ttpr-fragment") ?? void 0, Q = await t.controller.navigateInternalLink(ue, H);
        if (Q.kind === "opened") {
          const fe = Q.fragment ?? H;
          if (fe && (await as(), b.value.path === Q.path && b.value.status === "ready" && !S.value)) {
            const ve = xe(fe);
            ve && ze(ve);
          }
          return;
        }
        if (Q.kind === "cancelled") return;
        Q.kind === "missing" ? t.controller.showToast(n("reader.linkNotFound", { path: ue })) : Q.kind === "directory" ? t.controller.showToast(n("reader.directoryError", { path: ue })) : Q.kind === "unavailable" ? t.controller.showToast(n("reader.linkUnconfirmed", { path: ue })) : Q.kind === "invalid" ? t.controller.showToast(n("reader.externalLinkBlocked", { href: ue })) : Q.kind === "error" && t.controller.showToast(n("reader.readError", { message: Q.message }));
        return;
      }
      const D = J.getAttribute("href") ?? "";
      if (D.startsWith("#") && D.length > 1) {
        B.preventDefault();
        const H = D.slice(1);
        if (!S.value) {
          const ve = xe(H);
          ve && ze(ve);
          return;
        }
        const Q = He(H), fe = r.value;
        if (fe) {
          const ve = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(Q) : Q, Se = fe.querySelector(`#${ve}`);
          if (Se) {
            Se.scrollIntoView?.({ behavior: "smooth", block: "start" });
            return;
          }
        }
        t.controller.showToast(n("reader.legacyTocUnavailable"));
      }
    }
    function te() {
      m?.disconnect(), m = null, !(typeof IntersectionObserver > "u" || !r.value || !s.value) && (m = new IntersectionObserver(
        (B) => {
          B.some((q) => q.isIntersecting) && O();
        },
        {
          root: r.value,
          rootMargin: `${hi}px 0px`
        }
      ), m.observe(s.value));
    }
    return Kt(
      [r, s, () => I.value > 0],
      () => {
        as(() => te());
      },
      { flush: "post" }
    ), _s(() => {
      typeof window < "u" && (U(), window.addEventListener("resize", U)), te();
    }), Ss(() => {
      g = !0, typeof window < "u" && window.removeEventListener("resize", U), m?.disconnect(), m = null, ne(), ge(), re();
    }), (B, q) => (T(), R("section", Oy, [
      b.value.path ? (T(), R("div", Dy, [
        c("div", Ny, [
          c("span", {
            class: "ttpr-mono ttpr-reader-path",
            title: b.value.path
          }, h(b.value.path), 9, Fy),
          p.value ? (T(), R("span", Uy, h(f(n)("reader.linesStats", { lines: p.value.totalLines, chars: p.value.totalChars })), 1)) : se("", !0)
        ]),
        c("div", By, [
          p.value?.isLarge ? (T(), R("button", {
            key: 0,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: Ae
          }, [
            me(Te, {
              name: "arrow-up",
              size: 12
            }),
            c("span", null, h(f(n)("reader.jumpTop")), 1)
          ])) : se("", !0),
          p.value?.isLarge ? (T(), R("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn is-accent",
            onClick: Ue
          }, [
            me(Te, {
              name: "arrow-down",
              size: 12
            }),
            c("span", null, h(f(n)("reader.jumpBottom")), 1)
          ])) : se("", !0),
          z.value ? (T(), R("button", {
            key: 2,
            type: "button",
            class: Ee(["ttpr-chip-btn ttpr-toc-toggle-btn", { "is-active": K.value }]),
            onClick: Z
          }, [
            me(Te, {
              name: "toc",
              size: 12
            }),
            c("span", null, h(f(n)("reader.toc")), 1),
            c("span", Hy, h(p.value.toc.length), 1)
          ], 2)) : se("", !0),
          b.value.status === "ready" ? (T(), R("button", {
            key: 3,
            type: "button",
            class: "ttpr-chip-btn ttpr-copy-btn",
            onClick: M
          }, [
            me(Te, {
              name: i.value ? "check" : "copy",
              size: 12
            }, null, 8, ["name"]),
            c("span", null, h(i.value ? f(n)("reader.copied") : f(n)("reader.copy")), 1)
          ])) : se("", !0)
        ])
      ])) : se("", !0),
      b.value.status === "ready" && p.value?.isLarge ? (T(), R("div", zy, [
        c("span", null, h(f(n)("reader.largeFileNotice", { lines: p.value.totalLines, kb: $.value })) + " · " + h(f(n)("reader.chunkProgress", {
          loaded: E.value.length,
          total: A.value,
          lines: p.value.totalLines
        })), 1),
        I.value > 0 ? (T(), R("button", {
          key: 0,
          type: "button",
          class: "ttpr-chip-btn",
          disabled: o.value,
          onClick: Re
        }, h(f(n)("reader.loadAllChunks")), 9, Ky)) : se("", !0)
      ])) : se("", !0),
      c("div", qy, [
        c("div", {
          ref_key: "scrollEl",
          ref: r,
          class: "ttpr-reader-scroll"
        }, [
          b.value.status === "idle" ? (T(), R("div", Wy, [
            me(Te, {
              name: "file-text",
              size: 26,
              class: "ttpr-empty-icon"
            }),
            c("span", null, h(f(n)("reader.selectFile")), 1)
          ])) : b.value.status === "loading" ? (T(), R("div", Vy, h(f(n)("app.loading")), 1)) : b.value.status === "deleted" ? (T(), R("div", jy, [
            c("p", null, h(f(n)("reader.fileDeletedInVersion", { path: b.value.path })), 1),
            e.controller.selectedParentVersion.value ? (T(), R("button", {
              key: 0,
              type: "button",
              class: "ttpr-btn",
              onClick: q[0] || (q[0] = (J) => e.controller.compareWithParent())
            }, h(f(n)("versions.compareParent")), 1)) : e.controller.parentResolution?.value.kind === "not_loaded" ? (T(), R("button", {
              key: 1,
              type: "button",
              class: "ttpr-btn",
              disabled: u.value,
              onClick: P
            }, h(u.value ? f(n)("versions.loadingEarlier") : f(n)("versions.loadParent")), 9, Gy)) : se("", !0)
          ])) : b.value.status === "missing" ? (T(), R("div", Yy, h(f(n)("reader.fileNotFound", { path: b.value.path })), 1)) : b.value.status === "unavailable" ? (T(), R("div", Qy, h(f(n)("reader.fileUnavailable", { path: b.value.path })), 1)) : b.value.status === "directory" ? (T(), R("div", Xy, h(f(n)("reader.directoryError", { path: b.value.path })), 1)) : b.value.status === "error" ? (T(), R("div", Jy, h(f(n)("reader.readError", { message: b.value.errorMessage ?? "" })), 1)) : b.value.status === "ready" && p.value ? (T(), R("div", Zy, [
            p.value.frontmatter && !_.value ? (T(), R("div", ew, [
              c("button", {
                type: "button",
                class: "ttpr-frontmatter-toggle",
                onClick: q[1] || (q[1] = (J) => a.value = !a.value)
              }, [
                me(Te, {
                  name: a.value ? "chevron-down" : "chevron-right",
                  size: 13
                }, null, 8, ["name"]),
                c("span", null, h(f(n)("reader.frontmatter")), 1)
              ]),
              a.value ? (T(), R("pre", tw, h(p.value.frontmatter), 1)) : se("", !0)
            ])) : se("", !0),
            _.value ? (T(), R("div", nw, [
              (T(!0), R(pe, null, je(E.value, (J) => (T(), R("div", {
                key: `raw-${J.index}`,
                class: "ttpr-chunk-block ttpr-raw-chunk"
              }, [
                A.value > 1 ? (T(), R("div", rw, " L" + h(J.startLine) + "–" + h(J.endLine), 1)) : se("", !0),
                c("pre", sw, h(J.text), 1)
              ]))), 128))
            ])) : (T(), R("article", {
              key: 2,
              class: "ttpr-markdown-body",
              onClick: Y
            }, [
              (T(!0), R(pe, null, je(j.value, (J) => (T(), R("section", {
                key: `md-${J.index}`,
                class: "ttpr-chunk-block",
                innerHTML: J.html
              }, null, 8, lw))), 128))
            ])),
            I.value > 0 ? (T(), R("div", {
              key: 3,
              ref_key: "sentinelEl",
              ref: s,
              class: "ttpr-chunk-footer"
            }, [
              c("button", {
                type: "button",
                class: "ttpr-btn",
                onClick: O
              }, h(f(n)("reader.loadMoreChunks", { n: I.value })), 1),
              c("button", {
                type: "button",
                class: "ttpr-btn ttpr-btn-ghost",
                disabled: o.value,
                onClick: Re
              }, h(f(n)("reader.loadAllChunks")), 9, aw)
            ], 512)) : se("", !0)
          ])) : se("", !0)
        ], 512),
        z.value && K.value ? (T(), R("aside", iw, [
          c("div", ow, [
            c("span", null, h(f(n)("reader.toc")), 1),
            v.value ? (T(), R("button", {
              key: 0,
              type: "button",
              class: "ttpr-ghost-icon-btn ttpr-toc-close-btn",
              "aria-label": f(n)("app.close"),
              onClick: q[2] || (q[2] = (J) => d.value = !1)
            }, [
              me(Te, {
                name: "close",
                size: 13
              })
            ], 8, cw)) : se("", !0)
          ]),
          c("nav", uw, [
            (T(!0), R(pe, null, je(p.value.toc, (J) => (T(), R("button", {
              key: J.id,
              type: "button",
              class: Ee(["ttpr-toc-item", `is-level-${J.level}`]),
              title: J.text,
              onClick: (ue) => ze(J)
            }, h(J.text), 11, dw))), 128))
          ])
        ])) : se("", !0)
      ])
    ]));
  }
}), Ba = Symbol(
  "tt-persist-reader-recall-draft-registry"
), hw = { class: "ttpr-recall-hit-head" }, mw = { class: "ttpr-recall-hit-loc" }, gw = { class: "ttpr-pill ttpr-mono ttpr-recall-hit-line" }, vw = { class: "ttpr-pill ttpr-mono ttpr-recall-hit-ord" }, bw = ["aria-expanded"], yw = {
  key: 0,
  class: "ttpr-recall-score-rows"
}, ww = { class: "ttpr-recall-score-q ttpr-mono" }, xw = {
  key: 0,
  class: "ttpr-recall-score-pill is-vec ttpr-mono"
}, kw = {
  key: 1,
  class: "ttpr-recall-score-pill is-bm25 ttpr-mono"
}, _w = { class: "ttpr-recall-score-pill is-rrf ttpr-mono" }, Sw = {
  key: 2,
  class: "ttpr-recall-score-pill is-rerank ttpr-mono"
}, Tw = {
  key: 3,
  class: "ttpr-recall-score-pill is-fallback"
}, Cw = {
  key: 2,
  class: "ttpr-recall-hit-body"
}, Ew = {
  key: 0,
  class: "ttpr-recall-hit-ctx"
}, Rw = { class: "ttpr-recall-hit-ctx-label" }, Iw = { class: "ttpr-recall-hit-text" }, Mw = {
  key: 1,
  class: "ttpr-recall-hit-ctx"
}, Aw = { class: "ttpr-recall-hit-ctx-label" }, Of = /* @__PURE__ */ xt({
  __name: "RecallHitCard",
  props: {
    hit: {},
    defaultExpanded: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, { t: n } = Ct(), r = /* @__PURE__ */ ce(t.defaultExpanded);
    function s() {
      r.value = !r.value;
    }
    function l(a, i = 3) {
      return Number.isFinite(a) ? a.toFixed(i) : "—";
    }
    return (a, i) => (T(), R("article", {
      class: Ee(["ttpr-recall-hit", { "is-expanded": r.value }])
    }, [
      c("div", hw, [
        c("div", mw, [
          c("span", gw, "L" + h(e.hit.lineNo), 1),
          c("span", vw, "#" + h(e.hit.ordinal), 1),
          (T(!0), R(pe, null, je(e.hit.matchedQueries, (o) => (T(), R("span", {
            key: o,
            class: "ttpr-pill ttpr-pill-accent ttpr-mono ttpr-recall-q-tag"
          }, " Q" + h(o + 1), 1))), 128))
        ]),
        c("button", {
          type: "button",
          class: "ttpr-chip-btn ttpr-recall-hit-toggle",
          "aria-expanded": r.value,
          onClick: s
        }, [
          me(Te, {
            name: r.value ? "chevron-down" : "chevron-right",
            size: 12
          }, null, 8, ["name"]),
          c("span", null, h(r.value ? f(n)("recall.hitCollapse") : f(n)("recall.hitExpand")), 1)
        ], 8, bw)
      ]),
      e.hit.scores.length > 0 ? (T(), R("div", yw, [
        (T(!0), R(pe, null, je(e.hit.scores, (o, u) => (T(), R("div", {
          key: `${o.queryIndex}-${u}`,
          class: "ttpr-recall-score-row"
        }, [
          c("span", ww, "Q" + h(o.queryIndex + 1), 1),
          o.cosine !== void 0 ? (T(), R("span", xw, [
            Xn(" vec " + h(l(o.cosine, 3)), 1),
            o.vectorRank !== void 0 ? (T(), R(pe, { key: 0 }, [
              Xn(" (#" + h(o.vectorRank) + ")", 1)
            ], 64)) : se("", !0)
          ])) : se("", !0),
          o.bm25 !== void 0 ? (T(), R("span", kw, [
            Xn(" bm25 " + h(l(o.bm25, 2)), 1),
            o.bm25Rank !== void 0 ? (T(), R(pe, { key: 0 }, [
              Xn(" (#" + h(o.bm25Rank) + ")", 1)
            ], 64)) : se("", !0)
          ])) : se("", !0),
          c("span", _w, " rrf " + h(l(o.rrf, 4)), 1),
          o.rerank !== void 0 ? (T(), R("span", Sw, " rerank " + h(l(o.rerank, 3)), 1)) : se("", !0),
          o.rerankFallback ? (T(), R("span", Tw, h(f(n)("recall.hitFallback")), 1)) : se("", !0)
        ]))), 128))
      ])) : se("", !0),
      r.value ? se("", !0) : (T(), R("button", {
        key: 1,
        type: "button",
        class: "ttpr-recall-hit-collapsed-hint",
        onClick: s
      }, h(f(n)("recall.hitHiddenHint")), 1)),
      r.value ? (T(), R("div", Cw, [
        e.hit.contextBefore.length > 0 ? (T(), R("div", Ew, [
          c("div", Rw, h(f(n)("recall.hitContextBefore")), 1),
          (T(!0), R(pe, null, je(e.hit.contextBefore, (o, u) => (T(), R("p", {
            key: `b-${u}`,
            class: "ttpr-recall-hit-ctx-line"
          }, h(o), 1))), 128))
        ])) : se("", !0),
        c("p", Iw, h(e.hit.text), 1),
        e.hit.contextAfter.length > 0 ? (T(), R("div", Mw, [
          c("div", Aw, h(f(n)("recall.hitContextAfter")), 1),
          (T(!0), R(pe, null, je(e.hit.contextAfter, (o, u) => (T(), R("p", {
            key: `a-${u}`,
            class: "ttpr-recall-hit-ctx-line"
          }, h(o), 1))), 128))
        ])) : se("", !0)
      ])) : se("", !0)
    ], 2));
  }
}), Df = {
  "http-401": "recall.reason.http-401",
  "http-404": "recall.reason.http-404",
  "http-429": "recall.reason.http-429",
  "network-error": "recall.reason.network-error",
  "index-incomplete": "recall.reason.index-incomplete",
  "events-truncated": "recall.reason.events-truncated",
  "late-prewarm": "recall.reason.late-prewarm",
  "dimension-mismatch-rebuild": "recall.reason.dimension-mismatch-rebuild",
  "no-document": "recall.reason.no-document",
  timeout: "recall.reason.timeout",
  cancelled: "recall.reason.cancelled"
};
function Ha(e, t) {
  const n = e.trim(), r = Df[n];
  return r ? t(r) : e;
}
const Lw = { class: "ttpr-recall-sandbox-scroll" }, $w = { class: "ttpr-recall-sandbox-inner" }, Pw = { class: "ttpr-recall-card" }, Ow = { class: "ttpr-recall-card-head" }, Dw = { class: "ttpr-recall-card-title-wrap" }, Nw = { class: "ttpr-recall-card-title" }, Fw = { class: "ttpr-recall-card-desc" }, Uw = { class: "ttpr-recall-field" }, Bw = { class: "ttpr-recall-field-label" }, Hw = ["placeholder", "onKeydown"], zw = {
  key: 0,
  class: "ttpr-recall-guardrail-warn ttpr-sandbox-query-limit-warn",
  role: "alert"
}, Kw = { class: "ttpr-recall-num-grid ttpr-recall-sandbox-overrides" }, qw = { class: "ttpr-recall-field" }, Ww = { class: "ttpr-recall-field-label" }, Vw = ["min", "max"], jw = { class: "ttpr-recall-field" }, Gw = { class: "ttpr-recall-field-label" }, Yw = ["min", "max"], Qw = { class: "ttpr-recall-field" }, Xw = { class: "ttpr-recall-field-label" }, Jw = ["min", "max"], Zw = { class: "ttpr-recall-field" }, ex = { class: "ttpr-recall-field-label" }, tx = ["min", "max", "placeholder"], nx = { class: "ttpr-recall-field is-span2" }, rx = { class: "ttpr-recall-field-label" }, sx = ["placeholder"], lx = { class: "ttpr-recall-check" }, ax = { class: "ttpr-recall-field-hint ttpr-sandbox-max-hits-hint" }, ix = {
  key: 0,
  class: "ttpr-error-text",
  role: "alert"
}, ox = { class: "ttpr-recall-card-actions" }, cx = ["disabled"], ux = {
  key: 0,
  class: "ttpr-recall-card ttpr-recall-error-card",
  role: "alert"
}, dx = { class: "ttpr-recall-card" }, fx = {
  key: 0,
  class: "ttpr-sandbox-applied-params"
}, px = { class: "ttpr-sandbox-applied-title" }, hx = { class: "ttpr-sandbox-applied-pills ttpr-mono" }, mx = { class: "ttpr-pill" }, gx = { class: "ttpr-pill" }, vx = { class: "ttpr-pill" }, bx = { class: "ttpr-pill ttpr-pill-accent" }, yx = { class: "ttpr-pill" }, wx = {
  key: 0,
  class: "ttpr-pill"
}, xx = { class: "ttpr-recall-block-title-row" }, kx = { class: "ttpr-recall-block-title" }, _x = { class: "ttpr-recall-cache-stat ttpr-mono" }, Sx = {
  class: "ttpr-recall-timing-bar",
  "aria-hidden": "true"
}, Tx = { class: "ttpr-recall-timing-legend ttpr-mono" }, Cx = { class: "ttpr-recall-timing-item is-total" }, Ex = {
  key: 1,
  class: "ttpr-recall-reason-list"
}, Rx = { class: "ttpr-recall-card" }, Ix = { class: "ttpr-recall-block-title" }, Mx = {
  key: 0,
  class: "ttpr-recall-empty-inline"
}, Ax = {
  key: 1,
  class: "ttpr-recall-hit-list"
}, Lx = { class: "ttpr-recall-card" }, $x = { class: "ttpr-recall-block-title-row" }, Px = { class: "ttpr-recall-block-title" }, Ox = ["disabled"], Dx = { class: "ttpr-recall-field-hint ttpr-sandbox-rendered-hint" }, Nx = { class: "ttpr-recall-preview-pre ttpr-mono" }, mi = 6, Fx = /* @__PURE__ */ xt({
  __name: "RecallSandbox",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = Ct(), r = /* @__PURE__ */ ce(null), s = /* @__PURE__ */ ce(null), l = /* @__PURE__ */ ce(null), a = /* @__PURE__ */ ce(null), i = /* @__PURE__ */ ce(""), o = /* @__PURE__ */ ce(
      g(
        t.recallUi.settings.pull.topK,
        F.sandboxTopK.min,
        F.sandboxTopK.max,
        5
      )
    ), u = /* @__PURE__ */ ce(
      g(
        t.recallUi.settings.pull.excludeRecentLines,
        F.excludeRecentLines.min,
        F.excludeRecentLines.max,
        0
      )
    ), d = /* @__PURE__ */ ce(
      g(
        t.recallUi.settings.pull.contextLines,
        F.contextLines.min,
        F.contextLines.max,
        0
      )
    ), v = /* @__PURE__ */ ce(""), m = /* @__PURE__ */ ce(t.recallUi.settings.rerank.enabled), x = /* @__PURE__ */ ce(
      t.recallUi.settings.rerank.threshold === null ? "" : String(
        b(
          t.recallUi.settings.rerank.threshold,
          F.rerankThreshold.min,
          F.rerankThreshold.max
        )
      )
    ), y = /* @__PURE__ */ ce(null), C = /* @__PURE__ */ ce(!1), L = /* @__PURE__ */ ce(null);
    function g(G, W, O, ee) {
      if (G == null) return ee;
      const Re = String(G).trim();
      if (!Re) return ee;
      const Ae = Number(Re);
      return Number.isFinite(Ae) ? Math.max(W, Math.min(O, Math.floor(Ae))) : ee;
    }
    function b(G, W, O) {
      return Math.max(W, Math.min(O, G));
    }
    function p(G) {
      if (G == null) return null;
      const W = String(G).trim();
      if (!W) return null;
      const O = Number(W);
      return Number.isFinite(O) ? b(O, F.rerankThreshold.min, F.rerankThreshold.max) : null;
    }
    const _ = ye(
      () => i.value.split(/\r?\n/).map((G) => G.trim()).filter((G) => G.length > 0)
    ), S = ye(() => _.value.slice(0, mi)), k = ye(
      () => Math.max(0, _.value.length - mi)
    ), A = ye(
      () => g(
        o.value,
        F.sandboxTopK.min,
        F.sandboxTopK.max,
        t.recallUi.settings.pull.topK
      )
    ), E = ye(() => {
      const G = g(
        t.recallUi.settings.pull.maxTotalHits,
        F.maxTotalHits.min,
        F.maxTotalHits.max,
        12
      );
      return Math.max(
        F.maxTotalHits.min,
        Math.min(F.maxTotalHits.max, Math.max(G, A.value))
      );
    }), I = ye(() => t.recallUi.sandboxResult.value);
    Kt(I, (G) => {
      G || (L.value = null);
    });
    const z = ye(() => {
      const G = I.value;
      if (!G) return null;
      if (G.appliedParams)
        return {
          traceId: G.traceId,
          topK: G.appliedParams.topK,
          excludeRecentLines: G.appliedParams.excludeRecentLines,
          contextLines: G.appliedParams.contextLines,
          maxTotalHits: G.appliedParams.maxTotalHits,
          rerankEnabled: G.appliedParams.rerankEnabled,
          rerankThreshold: G.appliedParams.rerankThreshold,
          filePath: G.appliedParams.filePath
        };
      const W = L.value;
      return W && (!W.traceId || W.traceId === G.traceId) ? W : null;
    }), K = ye(() => {
      const G = z.value;
      return G ? G.rerankEnabled ? G.rerankThreshold !== null ? n("recall.sandboxAppliedRerankOnThreshold", { threshold: G.rerankThreshold }) : n("recall.sandboxAppliedRerankOn") : n("recall.sandboxAppliedRerankOff") : "";
    }), j = ye(() => {
      const G = I.value?.trace.timings;
      if (!G) return [];
      const W = G.readMs + G.embeddingMs + G.bm25Ms + G.rerankMs, O = Math.max(1, W, G.totalMs);
      return [
        { key: "read", label: n("recall.timingRead"), ms: G.readMs, pct: G.readMs / O * 100 },
        {
          key: "embedding",
          label: n("recall.timingEmbedding"),
          ms: G.embeddingMs,
          pct: G.embeddingMs / O * 100
        },
        { key: "bm25", label: n("recall.timingBm25"), ms: G.bm25Ms, pct: G.bm25Ms / O * 100 },
        {
          key: "rerank",
          label: n("recall.timingRerank"),
          ms: G.rerankMs,
          pct: G.rerankMs / O * 100
        }
      ];
    });
    function $(G) {
      const W = G.target, O = g(
        t.recallUi.settings.pull.topK,
        F.sandboxTopK.min,
        F.sandboxTopK.max,
        5
      ), ee = g(
        W.value,
        F.sandboxTopK.min,
        F.sandboxTopK.max,
        O
      );
      o.value = ee, W.value = String(ee);
    }
    function U(G) {
      const W = G.target, O = g(
        t.recallUi.settings.pull.excludeRecentLines,
        F.excludeRecentLines.min,
        F.excludeRecentLines.max,
        0
      ), ee = g(
        W.value,
        F.excludeRecentLines.min,
        F.excludeRecentLines.max,
        O
      );
      u.value = ee, W.value = String(ee);
    }
    function Z(G) {
      const W = G.target, O = g(
        t.recallUi.settings.pull.contextLines,
        F.contextLines.min,
        F.contextLines.max,
        0
      ), ee = g(
        W.value,
        F.contextLines.min,
        F.contextLines.max,
        O
      );
      d.value = ee, W.value = String(ee);
    }
    function ne(G) {
      const W = G.target, O = p(W.value), ee = O === null ? "" : String(O);
      x.value = ee, W.value = ee;
    }
    function ge() {
      const G = g(
        r.value ? r.value.value : o.value,
        F.sandboxTopK.min,
        F.sandboxTopK.max,
        g(
          t.recallUi.settings.pull.topK,
          F.sandboxTopK.min,
          F.sandboxTopK.max,
          5
        )
      );
      o.value = G, r.value && (r.value.value = String(G));
      const W = g(
        s.value ? s.value.value : u.value,
        F.excludeRecentLines.min,
        F.excludeRecentLines.max,
        g(
          t.recallUi.settings.pull.excludeRecentLines,
          F.excludeRecentLines.min,
          F.excludeRecentLines.max,
          0
        )
      );
      u.value = W, s.value && (s.value.value = String(W));
      const O = g(
        l.value ? l.value.value : d.value,
        F.contextLines.min,
        F.contextLines.max,
        g(
          t.recallUi.settings.pull.contextLines,
          F.contextLines.min,
          F.contextLines.max,
          0
        )
      );
      d.value = O, l.value && (l.value.value = String(O));
      const ee = p(
        a.value ? a.value.value : x.value
      ), Re = ee === null ? "" : String(ee);
      x.value = Re, a.value && (a.value.value = Re);
      const Ae = v.value.trim();
      return { safeTopK: G, safeExclude: W, safeCtx: O, safeThreshold: ee, trimmedPath: Ae };
    }
    async function re() {
      if (t.recallUi.sandboxRunning.value) return;
      const G = S.value;
      if (G.length === 0) {
        y.value = n("recall.sandboxEmptyQuery");
        return;
      }
      y.value = null, C.value = !1;
      const { safeTopK: W, safeExclude: O, safeCtx: ee, safeThreshold: Re, trimmedPath: Ae } = ge(), Ue = Math.max(
        F.maxTotalHits.min,
        Math.min(
          F.maxTotalHits.max,
          Math.max(t.recallUi.settings.pull.maxTotalHits, W)
        )
      ), He = {
        topK: W,
        excludeRecentLines: O,
        contextLines: ee,
        maxTotalHits: Ue,
        rerankEnabled: m.value,
        rerankThreshold: Re,
        ...Ae ? { filePath: Ae } : {}
      }, xe = await t.recallUi.runSandboxSearch({
        queries: G,
        topK: W,
        excludeRecentLines: O,
        contextLines: ee,
        rerankEnabled: m.value,
        rerankThreshold: Re,
        ...Ae ? { filePath: Ae } : {}
      }) ?? t.recallUi.sandboxResult.value;
      xe && (L.value = {
        ...He,
        traceId: xe.traceId
      });
    }
    async function de() {
      const G = I.value?.renderedText;
      if (G)
        try {
          await navigator.clipboard.writeText(G), C.value = !0, setTimeout(() => {
            C.value = !1;
          }, 1800);
        } catch {
          C.value = !1;
        }
    }
    return (G, W) => (T(), R("div", Lw, [
      c("div", $w, [
        c("section", Pw, [
          c("div", Ow, [
            c("div", Dw, [
              me(Te, {
                name: "search",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", Nw, h(f(n)("recall.sandboxTitle")), 1)
            ]),
            c("span", {
              class: Ee(["ttpr-pill ttpr-mono ttpr-sandbox-query-count", { "is-over": k.value > 0 }])
            }, h(f(n)("recall.sandboxQueryCount", { n: _.value.length })), 3)
          ]),
          c("p", Fw, h(f(n)("recall.sandboxDesc")), 1),
          c("label", Uw, [
            c("span", Bw, h(f(n)("recall.sandboxQueriesLabel")), 1),
            Lt(c("textarea", {
              "onUpdate:modelValue": W[0] || (W[0] = (O) => i.value = O),
              rows: "4",
              class: "ttpr-input ttpr-recall-textarea",
              placeholder: f(n)("recall.sandboxQueriesPlaceholder"),
              onKeydown: jn(Zt(re, ["ctrl", "prevent"]), ["enter"])
            }, null, 40, Hw), [
              [Vt, i.value]
            ]),
            k.value > 0 ? (T(), R("span", zw, [
              me(Te, {
                name: "alert",
                size: 12
              }),
              c("span", null, h(f(n)("recall.sandboxQueryLimitWarn", {
                total: _.value.length,
                max: mi,
                dropped: k.value
              })), 1)
            ])) : se("", !0)
          ]),
          c("div", Kw, [
            c("label", qw, [
              c("span", Ww, h(f(n)("recall.sandboxTopK")), 1),
              Lt(c("input", {
                ref_key: "topKInputRef",
                ref: r,
                "onUpdate:modelValue": W[1] || (W[1] = (O) => o.value = O),
                type: "number",
                min: f(F).sandboxTopK.min,
                max: f(F).sandboxTopK.max,
                class: "ttpr-input ttpr-mono ttpr-sandbox-topk",
                onChange: $
              }, null, 40, Vw), [
                [
                  Vt,
                  o.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", jw, [
              c("span", Gw, h(f(n)("recall.sandboxExcludeRecent")), 1),
              Lt(c("input", {
                ref_key: "excludeInputRef",
                ref: s,
                "onUpdate:modelValue": W[2] || (W[2] = (O) => u.value = O),
                type: "number",
                min: f(F).excludeRecentLines.min,
                max: f(F).excludeRecentLines.max,
                class: "ttpr-input ttpr-mono ttpr-sandbox-exclude",
                onChange: U
              }, null, 40, Yw), [
                [
                  Vt,
                  u.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", Qw, [
              c("span", Xw, h(f(n)("recall.sandboxContextLines")), 1),
              Lt(c("input", {
                ref_key: "contextInputRef",
                ref: l,
                "onUpdate:modelValue": W[3] || (W[3] = (O) => d.value = O),
                type: "number",
                min: f(F).contextLines.min,
                max: f(F).contextLines.max,
                class: "ttpr-input ttpr-mono ttpr-sandbox-context",
                onChange: Z
              }, null, 40, Jw), [
                [
                  Vt,
                  d.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", Zw, [
              c("span", ex, h(f(n)("recall.sandboxRerankThreshold")), 1),
              Lt(c("input", {
                ref_key: "thresholdInputRef",
                ref: a,
                "onUpdate:modelValue": W[4] || (W[4] = (O) => x.value = O),
                type: "number",
                step: "0.05",
                min: f(F).rerankThreshold.min,
                max: f(F).rerankThreshold.max,
                class: "ttpr-input ttpr-mono ttpr-sandbox-threshold",
                placeholder: f(n)("recall.thresholdPlaceholder"),
                onChange: ne
              }, null, 40, tx), [
                [Vt, x.value]
              ])
            ]),
            c("label", nx, [
              c("span", rx, h(f(n)("recall.sandboxFilePath")), 1),
              Lt(c("input", {
                "onUpdate:modelValue": W[5] || (W[5] = (O) => v.value = O),
                type: "text",
                class: "ttpr-input ttpr-mono ttpr-sandbox-filepath",
                placeholder: f(n)("recall.sandboxFilePathPlaceholder"),
                autocomplete: "off",
                spellcheck: "false"
              }, null, 8, sx), [
                [Vt, v.value]
              ])
            ])
          ]),
          c("label", lx, [
            Lt(c("input", {
              "onUpdate:modelValue": W[6] || (W[6] = (O) => m.value = O),
              type: "checkbox",
              class: "ttpr-sandbox-rerank-toggle"
            }, null, 512), [
              [Im, m.value]
            ]),
            c("span", null, h(f(n)("recall.sandboxRerankToggle")), 1)
          ]),
          c("div", ax, [
            me(Te, {
              name: "info",
              size: 12
            }),
            c("span", null, h(f(n)("recall.sandboxMaxTotalHitsHint", {
              maxHits: E.value,
              pullMaxHits: e.recallUi.settings.pull.maxTotalHits,
              limitMax: f(F).maxTotalHits.max
            })), 1)
          ]),
          y.value ? (T(), R("div", ix, h(y.value), 1)) : se("", !0),
          c("div", ox, [
            c("button", {
              type: "button",
              class: "ttpr-btn ttpr-recall-btn-primary ttpr-sandbox-run-btn",
              disabled: e.recallUi.sandboxRunning.value,
              onClick: re
            }, [
              me(Te, {
                name: "play",
                size: 12
              }),
              c("span", null, h(e.recallUi.sandboxRunning.value ? f(n)("recall.sandboxRunning") : f(n)("recall.sandboxRun")), 1)
            ], 8, cx),
            e.recallUi.sandboxRunning.value ? (T(), R("button", {
              key: 0,
              type: "button",
              class: "ttpr-btn ttpr-recall-btn-warn ttpr-sandbox-cancel-btn",
              onClick: W[7] || (W[7] = (O) => e.recallUi.cancelSandboxSearch())
            }, [
              me(Te, {
                name: "stop",
                size: 12
              }),
              c("span", null, h(f(n)("recall.sandboxCancel")), 1)
            ])) : se("", !0)
          ])
        ]),
        e.recallUi.sandboxError.value ? (T(), R("div", ux, [
          me(Te, {
            name: "alert",
            size: 15
          }),
          c("span", null, h(e.recallUi.sandboxError.value), 1)
        ])) : se("", !0),
        I.value ? (T(), R(pe, { key: 1 }, [
          c("section", dx, [
            z.value ? (T(), R("div", fx, [
              c("span", px, h(f(n)("recall.sandboxAppliedTitle")), 1),
              c("div", hx, [
                c("span", mx, h(f(n)("recall.sandboxAppliedTopK", { n: z.value.topK })), 1),
                c("span", gx, h(f(n)("recall.sandboxAppliedExclude", { n: z.value.excludeRecentLines })), 1),
                c("span", vx, h(f(n)("recall.sandboxAppliedContext", { n: z.value.contextLines })), 1),
                c("span", bx, h(f(n)("recall.sandboxAppliedMaxHits", { n: z.value.maxTotalHits })), 1),
                c("span", yx, h(K.value), 1),
                z.value.filePath ? (T(), R("span", wx, h(f(n)("recall.sandboxAppliedFilePath", { path: z.value.filePath })), 1)) : se("", !0)
              ])
            ])) : se("", !0),
            c("div", xx, [
              c("span", kx, h(f(n)("recall.traceTimings")), 1),
              c("span", _x, h(f(n)("recall.traceCacheStats", {
                hits: I.value.trace.cacheHits,
                embedded: I.value.trace.embeddedCount
              })), 1)
            ]),
            c("div", Sx, [
              (T(!0), R(pe, null, je(j.value, (O) => (T(), R("div", {
                key: O.key,
                class: Ee(["ttpr-recall-timing-seg", `is-${O.key}`]),
                style: $t({ width: `${O.pct}%` })
              }, null, 6))), 128))
            ]),
            c("div", Tx, [
              (T(!0), R(pe, null, je(j.value, (O) => (T(), R("span", {
                key: O.key,
                class: "ttpr-recall-timing-item"
              }, [
                c("span", {
                  class: Ee(["ttpr-recall-timing-dot", `is-${O.key}`])
                }, null, 2),
                c("span", null, h(O.label) + " " + h(Math.round(O.ms)) + "ms", 1)
              ]))), 128)),
              c("span", Cx, h(f(n)("recall.timingTotal")) + " " + h(Math.round(I.value.trace.timings.totalMs)) + "ms ", 1)
            ]),
            I.value.reasons.length > 0 ? (T(), R("ul", Ex, [
              (T(!0), R(pe, null, je(I.value.reasons, (O, ee) => (T(), R("li", {
                key: ee,
                class: "ttpr-recall-reason-item"
              }, [
                me(Te, {
                  name: "alert",
                  size: 13
                }),
                c("span", null, h(f(Ha)(O, f(n))), 1)
              ]))), 128))
            ])) : se("", !0)
          ]),
          c("section", Rx, [
            c("div", Ix, h(f(n)("recall.traceHits", { n: I.value.hits.length })), 1),
            I.value.hits.length === 0 ? (T(), R("div", Mx, h(f(n)("recall.sandboxNoHits")), 1)) : (T(), R("div", Ax, [
              (T(!0), R(pe, null, je(I.value.hits, (O) => (T(), Gt(Of, {
                key: `${I.value.traceId}-${O.lineNo}-${O.ordinal}`,
                hit: O
              }, null, 8, ["hit"]))), 128))
            ]))
          ]),
          c("section", Lx, [
            c("div", $x, [
              c("span", Px, h(f(n)("recall.sandboxRenderedTitle")), 1),
              c("button", {
                type: "button",
                class: "ttpr-chip-btn",
                disabled: !I.value.renderedText,
                onClick: de
              }, [
                me(Te, {
                  name: C.value ? "check" : "copy",
                  size: 12
                }, null, 8, ["name"]),
                c("span", null, h(C.value ? f(n)("reader.copied") : f(n)("recall.sandboxCopyOutput")), 1)
              ], 8, Ox)
            ]),
            c("div", Dx, h(f(n)("recall.sandboxRenderedHint")), 1),
            c("pre", Nx, h(I.value.renderedText), 1)
          ])
        ], 64)) : se("", !0)
      ])
    ]));
  }
}), Ux = ["data-service"], Bx = { class: "ttpr-recall-card-head" }, Hx = { class: "ttpr-recall-card-title-wrap" }, zx = { class: "ttpr-recall-card-title" }, Kx = {
  key: 0,
  class: "ttpr-recall-check ttpr-recall-rerank-toggle"
}, qx = ["checked"], Wx = { class: "ttpr-recall-form-grid" }, Vx = { class: "ttpr-recall-field is-full" }, jx = { class: "ttpr-recall-field-label" }, Gx = ["data-model-field", "placeholder"], Yx = { class: "ttpr-recall-field-hint" }, Qx = { class: "ttpr-recall-field is-full" }, Xx = { class: "ttpr-recall-field-label" }, Jx = ["data-model-field", "placeholder"], Zx = { class: "ttpr-recall-field" }, e1 = { class: "ttpr-recall-field-label" }, t1 = ["min", "max", "placeholder"], n1 = { class: "ttpr-recall-field-hint" }, r1 = {
  key: 0,
  class: "ttpr-recall-guardrail-warn ttpr-recall-dim-warn",
  role: "note"
}, s1 = { class: "ttpr-recall-field" }, l1 = { class: "ttpr-recall-field-label" }, a1 = ["min", "max"], i1 = {
  key: 0,
  class: "ttpr-recall-guardrail-warn ttpr-recall-batch-warn",
  role: "note"
}, o1 = { class: "ttpr-recall-field is-full" }, c1 = { class: "ttpr-recall-label-row" }, u1 = ["for"], d1 = { class: "ttpr-recall-label-tools" }, f1 = ["id", "placeholder"], p1 = {
  key: 0,
  class: "ttpr-recall-guardrail-warn ttpr-recall-instruction-over-warn",
  role: "note"
}, h1 = { class: "ttpr-recall-field-hint" }, m1 = { class: "ttpr-recall-field" }, g1 = { class: "ttpr-recall-field-label" }, v1 = ["min", "max", "placeholder"], b1 = { class: "ttpr-recall-field" }, y1 = { class: "ttpr-recall-field-label" }, w1 = ["value"], x1 = { class: "ttpr-recall-check" }, k1 = ["checked"], _1 = { class: "ttpr-recall-key-box" }, S1 = { class: "ttpr-recall-field-label" }, T1 = { class: "ttpr-recall-key-row" }, C1 = ["placeholder", "disabled", "onKeydown"], E1 = ["disabled"], R1 = ["disabled"], I1 = {
  key: 0,
  class: "ttpr-recall-cred-error",
  role: "alert"
}, M1 = { class: "ttpr-recall-card-actions" }, A1 = ["disabled"], L1 = { class: "ttpr-recall-test-head" }, $1 = {
  key: 0,
  class: "ttpr-pill ttpr-mono ttpr-recall-test-error-code"
}, P1 = {
  key: 1,
  class: "ttpr-mono"
}, O1 = {
  key: 2,
  class: "ttpr-pill ttpr-pill-accent ttpr-recall-test-instruction-badge"
}, D1 = {
  key: 3,
  class: "ttpr-mono"
}, N1 = {
  key: 0,
  class: "ttpr-recall-test-url ttpr-mono"
}, F1 = {
  key: 1,
  class: "ttpr-recall-test-err"
}, U1 = "Given a story scene or clue query, retrieve relevant past plot summaries, character relationships, and foreshadowing", Xc = /* @__PURE__ */ xt({
  __name: "ModelConnectionForm",
  props: {
    service: {},
    recallUi: {}
  },
  setup(e, { expose: t }) {
    const n = e, { t: r } = Ct(), s = yr(Ba, null), l = ye(() => n.service === "embedding"), a = ye(() => `ttpr-recall-query-instruction-${n.service}`), i = ye(
      () => l.value ? n.recallUi.embeddingCredential.value : n.recallUi.rerankCredential.value
    ), o = ye(
      () => l.value ? "https://dashscope.aliyuncs.com/compatible-mode/v1" : "https://api.siliconflow.cn/v1"
    ), u = ye(
      () => l.value ? "qwen3.7-text-embedding-flash" : "BAAI/bge-reranker-v2-m3"
    ), d = /* @__PURE__ */ ce(
      l.value ? n.recallUi.settings.embedding.endpoint : n.recallUi.settings.rerank.endpoint
    ), v = /* @__PURE__ */ ce(
      l.value ? n.recallUi.settings.embedding.model : n.recallUi.settings.rerank.model
    ), m = /* @__PURE__ */ ce(
      n.recallUi.settings.embedding.dimensions === null ? "" : String(n.recallUi.settings.embedding.dimensions)
    ), x = /* @__PURE__ */ ce(n.recallUi.settings.embedding.batchSize), y = /* @__PURE__ */ ce(
      n.recallUi.settings.embedding.queryInstruction ?? ""
    ), C = /* @__PURE__ */ ce(
      n.recallUi.settings.rerank.threshold === null ? "" : String(n.recallUi.settings.rerank.threshold)
    ), L = /* @__PURE__ */ ce(n.recallUi.settings.rerank.concurrency), g = /* @__PURE__ */ ce(
      l.value ? n.recallUi.settings.embedding.useProxy : n.recallUi.settings.rerank.useProxy
    ), b = /* @__PURE__ */ ce(n.recallUi.settings.rerank.enabled);
    Kt(
      () => n.recallUi.settings.embedding,
      (D) => {
        l.value && (d.value = D.endpoint, v.value = D.model, m.value = D.dimensions === null ? "" : String(D.dimensions), x.value = D.batchSize, g.value = D.useProxy, y.value = D.queryInstruction ?? "");
      },
      { deep: !0 }
    ), Kt(
      () => n.recallUi.settings.rerank,
      (D) => {
        l.value || (d.value = D.endpoint, v.value = D.model, C.value = D.threshold === null ? "" : String(D.threshold), L.value = D.concurrency, g.value = D.useProxy, b.value = D.enabled);
      },
      { deep: !0 }
    );
    const p = /* @__PURE__ */ ce(null), _ = /* @__PURE__ */ ce(!1), S = /* @__PURE__ */ ce(!1), k = /* @__PURE__ */ ce(null), A = /* @__PURE__ */ ce(!1), E = /* @__PURE__ */ ce(!1), I = /* @__PURE__ */ ce(null);
    let z = !1;
    Kt(
      [
        d,
        v,
        m,
        x,
        y,
        C,
        L,
        g,
        b,
        () => i.value.configured,
        () => i.value.maskedPreview,
        () => i.value.storage
      ],
      () => {
        z || (I.value = null);
      },
      { flush: "sync" }
    );
    const K = ye(() => {
      const D = I.value;
      if (!D || D.ok) return null;
      if (D.errorCode && Df[D.errorCode.trim()]) {
        const H = Ha(D.errorCode, r);
        return D.errorMessage && D.errorMessage.trim() && D.errorMessage.trim() !== D.errorCode.trim() ? `${H} (${D.errorMessage})` : H;
      }
      return D.errorMessage ?? null;
    }), j = ye(() => S.value || n.recallUi.credentialBusy.value), $ = ye(() => !!i.value.error), U = ye(() => $.value ? "is-error" : i.value.configured ? "is-configured" : "is-unconfigured"), Z = ye(() => $.value ? r("recall.apiKeyStatusError") : i.value.configured ? i.value.maskedPreview ? r("recall.apiKeyConfigured", { preview: i.value.maskedPreview }) : r("recall.apiKeyConfiguredNoPreview") : r("recall.apiKeyUnconfigured"));
    function ne(D) {
      return Array.from(D).length;
    }
    function ge(D, H) {
      const Q = Array.from(D);
      return Q.length <= H ? D : Q.slice(0, H).join("");
    }
    function re(D) {
      if (D == null) return null;
      const H = String(D).trim();
      if (!H) return null;
      const Q = Number(H);
      return !Number.isFinite(Q) || Q <= 0 ? null : Math.floor(Q);
    }
    function de(D) {
      if (D == null) return null;
      const H = String(D).trim();
      if (!H) return null;
      const Q = Number(H);
      return Number.isFinite(Q) ? Math.max(
        F.rerankThreshold.min,
        Math.min(F.rerankThreshold.max, Q)
      ) : null;
    }
    function G() {
      const D = x.value;
      if (D === "" || D === null || D === void 0)
        return n.recallUi.settings.embedding.batchSize;
      const H = Number(D);
      return Number.isFinite(H) ? Math.max(
        F.embeddingBatchSize.min,
        Math.min(F.embeddingBatchSize.max, Math.floor(H))
      ) : n.recallUi.settings.embedding.batchSize;
    }
    const W = ye(() => ne(y.value)), O = ye(
      () => W.value > F.queryInstructionMaxCodePoints
    ), ee = ye(() => {
      if (!l.value) return null;
      const D = v.value.trim().toLowerCase();
      return D ? df.find((H) => D.includes(H.match)) ?? null : null;
    }), Re = ye(() => {
      const D = ee.value;
      if (!D) return null;
      const H = re(m.value);
      return H === null || D.allowedDimensions.includes(H) ? null : r("recall.dimensionsGuardrailWarn", {
        model: D.label,
        allowed: D.allowedDimensions.join("/"),
        current: H
      });
    }), Ae = ye(() => {
      const D = ee.value;
      if (!D) return null;
      const H = re(x.value);
      return H === null || H <= D.maxBatchSize ? null : r("recall.batchSizeGuardrailWarn", {
        model: D.label,
        max: D.maxBatchSize,
        current: H
      });
    });
    function Ue(D) {
      const H = D?.onlyIfDirty ?? !1;
      if (l.value) {
        const Ve = n.recallUi.settings.embedding, le = d.value.trim(), he = v.value.trim(), we = re(m.value), Me = we === null ? null : Math.max(
          F.embeddingDimensions.min,
          Math.min(F.embeddingDimensions.max, we)
        ), Ne = G(), Be = ge(
          y.value.trim(),
          F.queryInstructionMaxCodePoints
        ), pt = g.value;
        d.value = le, v.value = he, m.value = Me === null ? "" : String(Me), x.value = Ne, y.value = Be;
        const kt = le !== Ve.endpoint || he !== Ve.model || Me !== Ve.dimensions || Ne !== Ve.batchSize || pt !== Ve.useProxy || Be !== (Ve.queryInstruction ?? "");
        return H && !kt ? void 0 : n.recallUi.updateSettings({
          embedding: {
            ...Ve,
            endpoint: le,
            model: he,
            dimensions: Me,
            batchSize: Ne,
            useProxy: pt,
            queryInstruction: Be
          }
        });
      }
      const Q = n.recallUi.settings.rerank, fe = b.value, ve = d.value.trim(), Se = v.value.trim(), $e = de(C.value), De = L.value === 3 ? 3 : 2, We = g.value;
      d.value = ve, v.value = Se, C.value = $e === null ? "" : String($e), L.value = De;
      const Ge = fe !== Q.enabled || ve !== Q.endpoint || Se !== Q.model || $e !== Q.threshold || De !== Q.concurrency || We !== Q.useProxy;
      if (!(H && !Ge))
        return n.recallUi.updateSettings({
          rerank: {
            ...Q,
            enabled: fe,
            endpoint: ve,
            model: Se,
            threshold: $e,
            concurrency: De,
            useProxy: We
          }
        });
    }
    function He() {
      return Ue({ onlyIfDirty: !0 });
    }
    const qe = s?.register(He);
    Ss(() => {
      qe?.();
    }), t({ flushDrafts: He });
    function xe() {
      Ue();
    }
    function ze() {
      y.value = U1, Ue();
    }
    function M(D) {
      b.value = D.target.checked, Ue();
    }
    function P(D) {
      g.value = D.target.checked, Ue();
    }
    function Y(D) {
      const H = Number(D.target.value);
      L.value = H === 3 ? 3 : 2, Ue();
    }
    function te() {
      _.value = !!p.value?.value.trim(), k.value = null, I.value = null;
    }
    async function B() {
      const D = p.value, H = D?.value.trim() ?? "";
      if (!(!H || j.value)) {
        D && (D.value = ""), _.value = !1, S.value = !0, k.value = null, A.value = !1, I.value = null;
        try {
          await n.recallUi.saveCredential(n.service, H), !i.value.error && !n.recallUi.credentialError.value && (k.value = r("recall.apiKeySavedHint"));
        } catch (Q) {
          A.value = !0, k.value = Q instanceof Error ? Q.message : String(Q);
        } finally {
          S.value = !1;
        }
      }
    }
    async function q() {
      if (!j.value) {
        p.value && (p.value.value = ""), _.value = !1, S.value = !0, k.value = null, A.value = !1, I.value = null;
        try {
          await n.recallUi.clearCredential(n.service), !i.value.error && !n.recallUi.credentialError.value && (k.value = r("recall.apiKeyClearedHint"));
        } catch (D) {
          A.value = !0, k.value = D instanceof Error ? D.message : String(D);
        } finally {
          S.value = !1;
        }
      }
    }
    async function J() {
      if (E.value) return;
      E.value = !0, I.value = null;
      const D = Date.now(), H = p.value?.value.trim() || void 0;
      try {
        z = !0;
        try {
          const De = s ? s.flushAll() : He();
          De && await De;
        } finally {
          z = !1;
        }
        const Q = re(m.value), fe = Q === null ? null : Math.max(
          F.embeddingDimensions.min,
          Math.min(F.embeddingDimensions.max, Q)
        ), ve = G(), Se = ge(
          y.value.trim(),
          F.queryInstructionMaxCodePoints
        ), $e = {
          endpoint: d.value.trim(),
          model: v.value.trim(),
          ...l.value ? {
            dimensions: fe,
            batchSize: ve,
            queryInstruction: Se
          } : {},
          useProxy: g.value,
          ...H ? { ephemeralApiKey: H } : {}
        };
        I.value = await n.recallUi.testModel(n.service, $e);
      } catch (Q) {
        I.value = {
          ok: !1,
          service: n.service,
          latencyMs: Math.max(0, Date.now() - D),
          resolvedUrl: "",
          errorMessage: Q instanceof Error ? Q.message : String(Q)
        };
      } finally {
        E.value = !1;
      }
    }
    function ue(D) {
      return D.map((H) => Number.isFinite(H) ? H.toFixed(3) : "—").join(", ");
    }
    return (D, H) => (T(), R("section", {
      class: "ttpr-recall-card ttpr-recall-model-card",
      "data-service": e.service
    }, [
      c("div", Bx, [
        c("div", Hx, [
          me(Te, {
            name: "plug",
            size: 15,
            class: "ttpr-recall-card-icon"
          }),
          c("h3", zx, h(l.value ? f(r)("recall.embeddingTitle") : f(r)("recall.rerankTitle")), 1)
        ]),
        c("span", {
          class: Ee(["ttpr-pill ttpr-recall-cred-pill", U.value])
        }, [
          me(Te, {
            name: $.value ? "alert" : "key",
            size: 11
          }, null, 8, ["name"]),
          c("span", null, h(Z.value), 1)
        ], 2)
      ]),
      l.value ? se("", !0) : (T(), R("label", Kx, [
        c("input", {
          type: "checkbox",
          checked: b.value,
          onChange: M
        }, null, 40, qx),
        c("span", null, h(f(r)("recall.rerankEnable")), 1)
      ])),
      c("div", Wx, [
        c("label", Vx, [
          c("span", jx, h(f(r)("recall.endpointLabel")), 1),
          Lt(c("input", {
            "onUpdate:modelValue": H[0] || (H[0] = (Q) => d.value = Q),
            type: "text",
            "data-model-field": `${e.service}-endpoint`,
            class: "ttpr-input ttpr-mono",
            placeholder: o.value,
            autocomplete: "off",
            spellcheck: "false",
            onChange: xe
          }, null, 40, Gx), [
            [Vt, d.value]
          ]),
          c("span", Yx, h(f(r)("recall.endpointHint")), 1)
        ]),
        c("label", Qx, [
          c("span", Xx, h(f(r)("recall.modelLabel")), 1),
          Lt(c("input", {
            "onUpdate:modelValue": H[1] || (H[1] = (Q) => v.value = Q),
            type: "text",
            "data-model-field": `${e.service}-model`,
            class: "ttpr-input ttpr-mono",
            placeholder: u.value,
            autocomplete: "off",
            spellcheck: "false",
            onChange: xe
          }, null, 40, Jx), [
            [Vt, v.value]
          ])
        ]),
        l.value ? (T(), R(pe, { key: 0 }, [
          c("label", Zx, [
            c("span", e1, h(f(r)("recall.dimensionsLabel")), 1),
            Lt(c("input", {
              "onUpdate:modelValue": H[2] || (H[2] = (Q) => m.value = Q),
              type: "number",
              min: f(F).embeddingDimensions.min,
              max: f(F).embeddingDimensions.max,
              "data-embedding-field": "dimensions",
              class: "ttpr-input ttpr-mono",
              placeholder: f(r)("recall.dimensionsPlaceholder"),
              onChange: xe
            }, null, 40, t1), [
              [Vt, m.value]
            ]),
            c("span", n1, h(f(r)("recall.dimensionsHint")), 1),
            Re.value ? (T(), R("span", r1, [
              me(Te, {
                name: "alert",
                size: 12
              }),
              c("span", null, h(Re.value), 1)
            ])) : se("", !0)
          ]),
          c("label", s1, [
            c("span", l1, h(f(r)("recall.batchSizeLabel")), 1),
            Lt(c("input", {
              "onUpdate:modelValue": H[3] || (H[3] = (Q) => x.value = Q),
              type: "number",
              min: f(F).embeddingBatchSize.min,
              max: f(F).embeddingBatchSize.max,
              "data-embedding-field": "batchSize",
              class: "ttpr-input ttpr-mono",
              onChange: xe
            }, null, 40, a1), [
              [
                Vt,
                x.value,
                void 0,
                { number: !0 }
              ]
            ]),
            Ae.value ? (T(), R("span", i1, [
              me(Te, {
                name: "alert",
                size: 12
              }),
              c("span", null, h(Ae.value), 1)
            ])) : se("", !0)
          ]),
          c("div", o1, [
            c("div", c1, [
              c("label", {
                for: a.value,
                class: "ttpr-recall-field-label"
              }, h(f(r)("recall.queryInstructionLabel")), 9, u1),
              c("div", d1, [
                c("span", {
                  class: Ee(["ttpr-recall-char-count ttpr-mono", { "is-over": O.value }])
                }, h(f(r)("recall.queryInstructionCount", {
                  count: W.value,
                  max: f(F).queryInstructionMaxCodePoints
                })), 3),
                c("button", {
                  type: "button",
                  class: "ttpr-chip-btn ttpr-recall-preset-btn",
                  onClick: ze
                }, h(f(r)("recall.queryInstructionPresetBtn")), 1)
              ])
            ]),
            Lt(c("textarea", {
              id: a.value,
              "onUpdate:modelValue": H[4] || (H[4] = (Q) => y.value = Q),
              rows: "2",
              "data-embedding-field": "queryInstruction",
              class: "ttpr-input ttpr-recall-instruction-textarea",
              placeholder: f(r)("recall.queryInstructionPlaceholder"),
              spellcheck: "false",
              onChange: xe
            }, null, 40, f1), [
              [Vt, y.value]
            ]),
            O.value ? (T(), R("span", p1, [
              me(Te, {
                name: "alert",
                size: 12
              }),
              c("span", null, h(f(r)("recall.queryInstructionOverLimit", {
                max: f(F).queryInstructionMaxCodePoints
              })), 1)
            ])) : se("", !0),
            c("span", h1, h(f(r)("recall.queryInstructionHint")), 1)
          ])
        ], 64)) : (T(), R(pe, { key: 1 }, [
          c("label", m1, [
            c("span", g1, h(f(r)("recall.thresholdLabel")), 1),
            Lt(c("input", {
              "onUpdate:modelValue": H[5] || (H[5] = (Q) => C.value = Q),
              type: "number",
              step: "0.05",
              min: f(F).rerankThreshold.min,
              max: f(F).rerankThreshold.max,
              "data-rerank-field": "threshold",
              class: "ttpr-input ttpr-mono",
              placeholder: f(r)("recall.thresholdPlaceholder"),
              onChange: xe
            }, null, 40, v1), [
              [Vt, C.value]
            ])
          ]),
          c("label", b1, [
            c("span", y1, h(f(r)("recall.concurrencyLabel")), 1),
            c("select", {
              class: "ttpr-select ttpr-mono",
              value: L.value,
              onChange: Y
            }, [...H[6] || (H[6] = [
              c("option", { value: 2 }, "2", -1),
              c("option", { value: 3 }, "3", -1)
            ])], 40, w1)
          ])
        ], 64))
      ]),
      c("label", x1, [
        c("input", {
          type: "checkbox",
          checked: g.value,
          onChange: P
        }, null, 40, k1),
        c("span", null, h(f(r)("recall.useProxy")), 1)
      ]),
      c("div", _1, [
        c("div", S1, h(f(r)("recall.apiKeyLabel")), 1),
        c("div", T1, [
          c("input", {
            ref_key: "keyInputRef",
            ref: p,
            type: "password",
            class: "ttpr-input ttpr-mono ttpr-recall-key-input",
            placeholder: f(r)("recall.apiKeyPlaceholder"),
            disabled: j.value,
            autocomplete: "off",
            spellcheck: "false",
            onInput: te,
            onKeydown: jn(Zt(B, ["prevent"]), ["enter"])
          }, null, 40, C1),
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-recall-save-key-btn",
            disabled: !_.value || j.value,
            onClick: B
          }, h(j.value ? f(r)("recall.apiKeySaving") : f(r)("recall.apiKeySave")), 9, E1),
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-btn-ghost ttpr-recall-clear-key-btn",
            disabled: !i.value.configured || j.value,
            onClick: q
          }, h(f(r)("recall.apiKeyClear")), 9, R1)
        ]),
        i.value.error ? (T(), R("div", I1, [
          me(Te, {
            name: "alert",
            size: 13
          }),
          c("span", null, h(i.value.error), 1)
        ])) : se("", !0),
        k.value ? (T(), R("div", {
          key: 1,
          class: Ee(["ttpr-recall-key-notice", { "is-error": A.value }])
        }, h(k.value), 3)) : se("", !0)
      ]),
      c("div", M1, [
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-test-btn",
          disabled: E.value,
          onClick: J
        }, [
          me(Te, {
            name: "plug",
            size: 13
          }),
          c("span", null, h(E.value ? f(r)("recall.testing") : f(r)("recall.testConnection")), 1)
        ], 8, A1)
      ]),
      I.value ? (T(), R("div", {
        key: 1,
        class: Ee(["ttpr-recall-test-result", I.value.ok ? "is-ok" : "is-err"]),
        role: "status"
      }, [
        c("div", L1, [
          c("strong", null, h(I.value.ok ? f(r)("recall.testOk", { ms: Math.round(I.value.latencyMs) }) : f(r)("recall.testFailed", { ms: Math.round(I.value.latencyMs) })), 1),
          !I.value.ok && I.value.errorCode ? (T(), R("span", $1, h(f(r)("recall.testErrorCode", { code: I.value.errorCode })), 1)) : se("", !0),
          I.value.ok && I.value.dimensions !== void 0 ? (T(), R("span", P1, h(f(r)("recall.testDimensions", { dim: I.value.dimensions })), 1)) : se("", !0),
          I.value.testedWithInstruction ? (T(), R("span", O1, h(f(r)("recall.testWithInstruction")), 1)) : se("", !0),
          I.value.ok && I.value.sampleScores && I.value.sampleScores.length > 0 ? (T(), R("span", D1, h(f(r)("recall.testScores", { scores: ue(I.value.sampleScores) })), 1)) : se("", !0)
        ]),
        I.value.resolvedUrl ? (T(), R("div", N1, h(f(r)("recall.testResolvedUrl", { url: I.value.resolvedUrl })), 1)) : se("", !0),
        !I.value.ok && K.value ? (T(), R("div", F1, h(K.value), 1)) : se("", !0)
      ], 2)) : se("", !0)
    ], 8, Ux));
  }
}), B1 = { class: "ttpr-recall-card ttpr-recall-index-card" }, H1 = { class: "ttpr-recall-card-head" }, z1 = { class: "ttpr-recall-card-title-wrap" }, K1 = { class: "ttpr-recall-card-title" }, q1 = ["disabled"], W1 = {
  key: 0,
  class: "ttpr-recall-empty-inline"
}, V1 = {
  key: 1,
  class: "ttpr-recall-empty-inline"
}, j1 = { class: "ttpr-recall-index-meta" }, G1 = { class: "ttpr-recall-meta-item" }, Y1 = { class: "ttpr-recall-meta-label" }, Q1 = { class: "ttpr-recall-meta-val ttpr-mono" }, X1 = {
  key: 0,
  class: "ttpr-pill"
}, J1 = { class: "ttpr-recall-meta-item" }, Z1 = { class: "ttpr-recall-meta-label" }, ek = { class: "ttpr-recall-meta-val" }, tk = { class: "ttpr-recall-meta-item" }, nk = { class: "ttpr-recall-meta-label" }, rk = { class: "ttpr-recall-meta-val ttpr-mono" }, sk = { class: "ttpr-recall-meta-item" }, lk = { class: "ttpr-recall-meta-label" }, ak = { class: "ttpr-recall-meta-val ttpr-mono" }, ik = { class: "ttpr-recall-coverage" }, ok = { class: "ttpr-recall-coverage-head" }, ck = { class: "ttpr-mono" }, uk = ["aria-valuenow"], dk = { class: "ttpr-recall-stat-grid" }, fk = { class: "ttpr-recall-stat-box" }, pk = { class: "ttpr-recall-stat-label" }, hk = { class: "ttpr-recall-stat-num ttpr-mono" }, mk = { class: "ttpr-recall-stat-box" }, gk = { class: "ttpr-recall-stat-label" }, vk = { class: "ttpr-recall-stat-num ttpr-mono" }, bk = { class: "ttpr-recall-stat-label" }, yk = { class: "ttpr-recall-stat-num ttpr-mono" }, wk = { class: "ttpr-recall-stat-box" }, xk = { class: "ttpr-recall-stat-label" }, kk = { class: "ttpr-recall-stat-num ttpr-mono" }, _k = { class: "ttpr-recall-stat-label" }, Sk = { class: "ttpr-recall-stat-num ttpr-mono" }, Tk = { class: "ttpr-recall-stat-box" }, Ck = { class: "ttpr-recall-stat-label" }, Ek = { class: "ttpr-recall-stat-num ttpr-mono" }, Rk = { class: "ttpr-recall-rebuild-head" }, Ik = {
  key: 0,
  class: "ttpr-mono"
}, Mk = {
  key: 0,
  class: "ttpr-recall-progress-track"
}, Ak = {
  key: 1,
  class: "ttpr-recall-rebuild-msg"
}, Lk = { class: "ttpr-recall-index-actions" }, $k = ["disabled"], Pk = ["disabled"], Ok = ["disabled"], Dk = ["disabled"], Nk = ["disabled"], Fk = { class: "ttpr-recall-field-hint ttpr-recall-force-rebuild-hint" }, Uk = {
  key: 4,
  class: "ttpr-recall-confirm-bar",
  role: "alert"
}, Bk = { class: "ttpr-recall-confirm-text" }, Hk = { class: "ttpr-recall-confirm-actions" }, zk = ["disabled"], Kk = ["disabled"], qk = /* @__PURE__ */ xt({
  __name: "RecallIndexPanel",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = Ct(), r = yr(Ba, null), s = /* @__PURE__ */ ce(!1), l = /* @__PURE__ */ ce(!1), a = ye(() => t.recallUi.indexStats.value), i = ye(() => t.recallUi.rebuildProgress.value), o = ye(
      () => i.value.phase === "scanning" || i.value.phase === "embedding" || i.value.phase === "saving"
    ), u = ye(() => {
      const L = a.value;
      return !L || L.uniqueEntries <= 0 ? 0 : Math.min(100, Math.round(L.indexedUnique / L.uniqueEntries * 100));
    }), d = ye(() => {
      const L = i.value;
      return L.phase === "done" ? 100 : L.totalUnique <= 0 ? 0 : Math.min(100, Math.round(L.completedUnique / L.totalUnique * 100));
    }), v = ye(() => {
      const L = i.value;
      return L.phase === "embedding" ? n("recall.rebuildPhase.embedding", {
        current: L.currentBatch,
        total: Math.max(1, L.totalBatches)
      }) : L.phase === "done" ? n("recall.rebuildPhase.done", {
        cached: L.cachedUnique,
        added: L.newlyEmbedded
      }) : n(`recall.rebuildPhase.${L.phase}`);
    }), m = ye(() => {
      const L = a.value?.pathSource;
      return L ? n(`recall.pathSource.${L}`) : null;
    });
    function x(L) {
      return !Number.isFinite(L) || L <= 0 ? "0 B" : L < 1024 ? `${Math.round(L)} B` : L < 1024 * 1024 ? `${(L / 1024).toFixed(1)} KB` : `${(L / (1024 * 1024)).toFixed(2)} MB`;
    }
    async function y(L = !1) {
      if (o.value || l.value) return;
      const g = r?.flushAll();
      g && await g, L ? await t.recallUi.startRebuild({ force: !0 }) : await t.recallUi.startRebuild();
    }
    async function C(L) {
      if (!(l.value || o.value)) {
        l.value = !0;
        try {
          await t.recallUi.clearVectorCache(L), L === "all" && (s.value = !1);
        } finally {
          l.value = !1;
        }
      }
    }
    return (L, g) => (T(), R("section", B1, [
      c("div", H1, [
        c("div", z1, [
          me(Te, {
            name: "database",
            size: 15,
            class: "ttpr-recall-card-icon"
          }),
          c("h3", K1, h(f(n)("recall.indexTitle")), 1)
        ]),
        c("button", {
          type: "button",
          class: "ttpr-chip-btn ttpr-recall-refresh-stats-btn",
          disabled: e.recallUi.indexStatsLoading.value,
          onClick: g[0] || (g[0] = (b) => e.recallUi.refreshIndexStats())
        }, [
          me(Te, {
            name: "refresh",
            size: 12
          }),
          c("span", null, h(f(n)("recall.indexRefresh")), 1)
        ], 8, q1)
      ]),
      e.recallUi.indexStatsLoading.value && !a.value ? (T(), R("div", W1, h(f(n)("recall.indexLoading")), 1)) : a.value ? (T(), R(pe, { key: 2 }, [
        c("div", j1, [
          c("div", G1, [
            c("span", Y1, h(f(n)("recall.indexPath")), 1),
            c("span", Q1, [
              Xn(h(a.value.resolvedPath ?? "—") + " ", 1),
              m.value ? (T(), R("span", X1, h(m.value), 1)) : se("", !0)
            ])
          ]),
          c("div", J1, [
            c("span", Z1, h(f(n)("recall.indexBaseFloor")), 1),
            c("span", ek, h(a.value.baseMessageIndex !== null ? f(n)("versions.floor", { n: a.value.baseMessageIndex }) : "—"), 1)
          ]),
          c("div", tk, [
            c("span", nk, h(f(n)("recall.indexModel")), 1),
            c("span", rk, h(a.value.modelFingerprint || "—"), 1)
          ]),
          c("div", sk, [
            c("span", lk, h(f(n)("recall.indexDimensions")), 1),
            c("span", ak, h(a.value.actualDimensions !== null ? `${a.value.actualDimensions}d` : "—"), 1)
          ])
        ]),
        c("div", ik, [
          c("div", ok, [
            c("span", null, h(f(n)("recall.indexCoverage")), 1),
            c("span", ck, h(a.value.indexedUnique) + " / " + h(a.value.uniqueEntries) + " (" + h(u.value) + "%) ", 1)
          ]),
          c("div", {
            class: "ttpr-recall-progress-track",
            role: "progressbar",
            "aria-valuenow": u.value,
            "aria-valuemin": "0",
            "aria-valuemax": "100"
          }, [
            c("div", {
              class: "ttpr-recall-progress-fill",
              style: $t({ width: `${u.value}%` })
            }, null, 4)
          ], 8, uk)
        ]),
        c("div", dk, [
          c("div", fk, [
            c("span", pk, h(f(n)("recall.indexLines")), 1),
            c("strong", hk, h(a.value.totalLogicalLines), 1)
          ]),
          c("div", mk, [
            c("span", gk, h(f(n)("recall.indexUnique")), 1),
            c("strong", vk, h(a.value.uniqueEntries), 1)
          ]),
          c("div", {
            class: Ee(["ttpr-recall-stat-box", { "is-warn": a.value.pendingUnique > 0 }])
          }, [
            c("span", bk, h(f(n)("recall.indexPending")), 1),
            c("strong", yk, h(a.value.pendingUnique), 1)
          ], 2),
          c("div", wk, [
            c("span", xk, h(f(n)("recall.indexOtherBranch")), 1),
            c("strong", kk, h(a.value.otherBranchEntries), 1)
          ]),
          c("div", {
            class: Ee(["ttpr-recall-stat-box ttpr-recall-old-model-box", { "is-warn": a.value.oldModelEntries > 0 || a.value.oldModelBuckets > 0 }])
          }, [
            c("span", _k, h(f(n)("recall.indexOldModel")), 1),
            c("strong", Sk, h(f(n)("recall.indexOldModelDetail", {
              entries: a.value.oldModelEntries,
              buckets: a.value.oldModelBuckets
            })), 1)
          ], 2),
          c("div", Tk, [
            c("span", Ck, h(f(n)("recall.indexSize")), 1),
            c("strong", Ek, h(x(a.value.estimatedBytes)), 1)
          ])
        ])
      ], 64)) : (T(), R("div", V1, h(f(n)("recall.indexNoStats")), 1)),
      i.value.phase !== "idle" ? (T(), R("div", {
        key: 3,
        class: Ee(["ttpr-recall-rebuild-box", `is-${i.value.phase}`]),
        role: "status"
      }, [
        c("div", Rk, [
          c("span", null, h(v.value), 1),
          i.value.totalUnique > 0 ? (T(), R("span", Ik, h(f(n)("recall.rebuildProgressCount", {
            completed: i.value.completedUnique,
            total: i.value.totalUnique
          })), 1)) : se("", !0)
        ]),
        o.value || i.value.phase === "done" ? (T(), R("div", Mk, [
          c("div", {
            class: "ttpr-recall-progress-fill",
            style: $t({ width: `${d.value}%` })
          }, null, 4)
        ])) : se("", !0),
        i.value.message ? (T(), R("div", Ak, h(i.value.message), 1)) : se("", !0)
      ], 2)) : se("", !0),
      c("div", Lk, [
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-primary ttpr-recall-rebuild-btn",
          disabled: o.value || l.value,
          onClick: g[1] || (g[1] = (b) => y(!1))
        }, [
          me(Te, {
            name: "play",
            size: 12
          }),
          c("span", null, h(f(n)("recall.indexRebuild")), 1)
        ], 8, $k),
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-warn ttpr-recall-force-rebuild-btn",
          disabled: o.value || l.value,
          onClick: g[2] || (g[2] = (b) => y(!0))
        }, [
          me(Te, {
            name: "refresh",
            size: 12
          }),
          c("span", null, h(f(n)("recall.indexForceRebuild")), 1)
        ], 8, Pk),
        o.value ? (T(), R("button", {
          key: 0,
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-warn ttpr-recall-cancel-rebuild-btn",
          onClick: g[3] || (g[3] = (b) => e.recallUi.cancelRebuild())
        }, [
          me(Te, {
            name: "stop",
            size: 12
          }),
          c("span", null, h(f(n)("recall.indexCancel")), 1)
        ])) : se("", !0),
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-clear-old-btn",
          disabled: o.value || l.value,
          onClick: g[4] || (g[4] = (b) => C("old-models"))
        }, [
          me(Te, {
            name: "trash",
            size: 12
          }),
          c("span", null, h(f(n)("recall.indexClearOld")), 1)
        ], 8, Ok),
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-clear-chat-btn",
          disabled: o.value || l.value,
          onClick: g[5] || (g[5] = (b) => C("current-chat"))
        }, [
          me(Te, {
            name: "trash",
            size: 12
          }),
          c("span", null, h(f(n)("recall.indexClearChat")), 1)
        ], 8, Dk),
        s.value ? se("", !0) : (T(), R("button", {
          key: 1,
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-danger ttpr-recall-clear-all-btn",
          disabled: o.value || l.value,
          onClick: g[6] || (g[6] = (b) => s.value = !0)
        }, [
          me(Te, {
            name: "trash",
            size: 12
          }),
          c("span", null, h(f(n)("recall.indexClearAll")), 1)
        ], 8, Nk))
      ]),
      c("div", Fk, h(f(n)("recall.indexForceRebuildHint")), 1),
      s.value ? (T(), R("div", Uk, [
        c("div", Bk, [
          me(Te, {
            name: "alert",
            size: 14
          }),
          c("span", null, h(f(n)("recall.indexConfirmClearAll")), 1)
        ]),
        c("div", Hk, [
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-recall-btn-danger ttpr-recall-confirm-clear-all-btn",
            disabled: l.value,
            onClick: g[7] || (g[7] = (b) => C("all"))
          }, h(f(n)("recall.indexConfirmYes")), 9, zk),
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-btn-ghost",
            disabled: l.value,
            onClick: g[8] || (g[8] = (b) => s.value = !1)
          }, h(f(n)("recall.indexConfirmNo")), 9, Kk)
        ])
      ])) : se("", !0)
    ]));
  }
}), Wk = { class: "ttpr-recall-settings-inner" }, Vk = { class: "ttpr-recall-card ttpr-recall-master-card" }, jk = { class: "ttpr-recall-master-row" }, Gk = { class: "ttpr-recall-check ttpr-recall-master-check" }, Yk = ["checked"], Qk = { class: "ttpr-recall-master-title" }, Xk = { class: "ttpr-recall-status-pills" }, Jk = { class: "ttpr-pill" }, Zk = { class: "ttpr-recall-card-desc" }, e0 = {
  key: 0,
  class: "ttpr-inline-hint is-warning ttpr-recall-notice"
}, t0 = { class: "ttpr-recall-models-grid" }, n0 = { class: "ttpr-recall-card" }, r0 = { class: "ttpr-recall-card-head" }, s0 = { class: "ttpr-recall-card-title-wrap" }, l0 = { class: "ttpr-recall-card-title" }, a0 = { class: "ttpr-recall-two-col" }, i0 = { class: "ttpr-recall-subsection" }, o0 = { class: "ttpr-recall-field-label" }, c0 = { class: "ttpr-pill-group" }, u0 = {
  key: 0,
  class: "ttpr-recall-detected-box"
}, d0 = {
  key: 0,
  class: "ttpr-mono"
}, f0 = {
  key: 1,
  class: "ttpr-dim"
}, p0 = {
  key: 1,
  class: "ttpr-recall-field"
}, h0 = { class: "ttpr-recall-field-label" }, m0 = ["placeholder"], g0 = { class: "ttpr-recall-subsection" }, v0 = { class: "ttpr-recall-field-label" }, b0 = { class: "ttpr-pill-group" }, y0 = ["disabled"], w0 = ["disabled"], x0 = {
  key: 0,
  class: "ttpr-recall-field-hint ttpr-recall-cred-busy-hint",
  role: "status"
}, k0 = {
  key: 1,
  class: "ttpr-recall-cred-error ttpr-recall-storage-cred-error",
  role: "alert"
}, _0 = { class: "ttpr-recall-field-hint" }, S0 = { class: "ttpr-recall-card" }, T0 = { class: "ttpr-recall-card-head" }, C0 = { class: "ttpr-recall-card-title-wrap" }, E0 = { class: "ttpr-recall-card-title" }, R0 = { class: "ttpr-recall-check" }, I0 = ["checked"], M0 = { class: "ttpr-recall-card-desc" }, A0 = { class: "ttpr-recall-num-grid" }, L0 = { class: "ttpr-recall-field" }, $0 = { class: "ttpr-recall-field-label" }, P0 = ["min", "max", "value"], O0 = { class: "ttpr-recall-field" }, D0 = { class: "ttpr-recall-field-label" }, N0 = ["min", "max", "value"], F0 = { class: "ttpr-recall-card" }, U0 = { class: "ttpr-recall-card-head" }, B0 = { class: "ttpr-recall-card-title-wrap" }, H0 = { class: "ttpr-recall-card-title" }, z0 = { class: "ttpr-recall-check" }, K0 = ["checked"], q0 = { class: "ttpr-recall-card-desc" }, W0 = { class: "ttpr-recall-num-grid" }, V0 = { class: "ttpr-recall-field is-span2" }, j0 = { class: "ttpr-recall-field-label" }, G0 = ["value"], Y0 = { value: "combined" }, Q0 = { value: "tail" }, X0 = { value: "user" }, J0 = { class: "ttpr-recall-field" }, Z0 = { class: "ttpr-recall-field-label" }, e_ = ["min", "max", "value"], t_ = { class: "ttpr-recall-field" }, n_ = { class: "ttpr-recall-field-label" }, r_ = ["min", "max", "value"], s_ = { class: "ttpr-recall-field" }, l_ = { class: "ttpr-recall-field-label" }, a_ = ["min", "max", "value"], i_ = { class: "ttpr-recall-field" }, o_ = { class: "ttpr-recall-field-label" }, c_ = ["min", "max", "value"], u_ = { class: "ttpr-recall-field" }, d_ = { class: "ttpr-recall-field-label" }, f_ = ["min", "max", "value"], p_ = { class: "ttpr-recall-field" }, h_ = { class: "ttpr-recall-field-label" }, m_ = ["min", "max", "value"], g_ = { class: "ttpr-recall-field" }, v_ = { class: "ttpr-recall-field-label" }, b_ = ["min", "max", "value"], y_ = { class: "ttpr-recall-field-hint" }, w_ = { class: "ttpr-recall-card" }, x_ = { class: "ttpr-recall-card-head" }, k_ = { class: "ttpr-recall-card-title-wrap" }, __ = { class: "ttpr-recall-card-title" }, S_ = { class: "ttpr-recall-check" }, T_ = ["checked"], C_ = { class: "ttpr-inline-hint ttpr-recall-notice" }, E_ = { class: "ttpr-recall-num-grid" }, R_ = { class: "ttpr-recall-field" }, I_ = { class: "ttpr-recall-field-label" }, M_ = ["min", "max", "value"], A_ = { class: "ttpr-recall-field" }, L_ = { class: "ttpr-recall-field-label" }, $_ = ["min", "max", "value"], P_ = { class: "ttpr-recall-field" }, O_ = { class: "ttpr-recall-field-label" }, D_ = ["min", "max", "value"], N_ = { class: "ttpr-recall-field" }, F_ = { class: "ttpr-recall-field-label" }, U_ = ["min", "max", "value"], B_ = { class: "ttpr-recall-field" }, H_ = { class: "ttpr-recall-field-label" }, z_ = ["min", "max", "value"], K_ = { class: "ttpr-recall-field-hint" }, q_ = { class: "ttpr-recall-check" }, W_ = ["checked"], V_ = /* @__PURE__ */ xt({
  __name: "RecallSettings",
  props: {
    recallUi: {}
  },
  setup(e, { expose: t }) {
    const n = e, { t: r } = Ct(), s = yr(Ba, null), l = /* @__PURE__ */ ce(null), a = /* @__PURE__ */ ce(null), i = /* @__PURE__ */ ce(n.recallUi.settings.manualPath);
    Kt(
      () => n.recallUi.settings.manualPath,
      (W) => {
        i.value = W;
      }
    );
    const o = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ _l({});
    function d(W) {
      const O = (o.get(W) ?? 0) + 1;
      return o.set(W, O), O;
    }
    function v(W) {
      return o.get(W) ?? 0;
    }
    function m(W, O) {
      return W in u ? u[W] : O;
    }
    function x(W, O) {
      d(O), u[O] = W.target.value;
    }
    const y = ye(() => {
      const W = n.recallUi.macroEngineMode.value;
      return r(W === "new" ? "recall.panelMacroNew" : W === "legacy" ? "recall.panelMacroLegacy" : "recall.panelMacroUnknown");
    }), C = ye(() => {
      const W = n.recallUi.indexStats.value;
      if (!W?.resolvedPath) return null;
      const O = W.pathSource ? r(`recall.pathSource.${W.pathSource}`) : "—";
      return r("recall.detectedPathPreview", {
        path: W.resolvedPath,
        source: O
      });
    }), L = [
      ["from", F.windowFrom],
      ["to", F.windowTo]
    ], g = [
      ["tailLines", F.pushTailLines],
      ["userMaxChars", F.pushUserMaxChars],
      ["excludeRecentLines", F.excludeRecentLines],
      ["timeoutMs", F.pushTimeoutMs],
      ["topK", F.pushTopK],
      ["contextLines", F.contextLines],
      ["maxChars", F.pushMaxChars]
    ], b = [
      ["topK", F.pullTopK],
      ["excludeRecentLines", F.excludeRecentLines],
      ["contextLines", F.contextLines],
      ["maxTotalHits", F.maxTotalHits],
      ["maxTotalChars", F.pullMaxTotalChars]
    ];
    function p(W, O, ee) {
      const Re = W.trim();
      if (!Re) return null;
      const Ae = Number(Re);
      if (!Number.isFinite(Ae)) return null;
      let Ue = Math.floor(Ae);
      return Ue < O && (Ue = O), ee !== void 0 && Ue > ee && (Ue = ee), Ue;
    }
    function _(W, O, ee) {
      return p(W.target.value, O, ee);
    }
    async function S(W, O, ee, Re, Ae, Ue) {
      const He = W.target, qe = d(O), xe = _(W, ee, Re);
      if (xe === null) {
        delete u[O], He.value = String(Ae());
        return;
      }
      u[O] = String(xe), He.value = String(xe);
      try {
        await Ue(xe);
      } finally {
        v(O) === qe && (delete u[O], He.value = String(Ae()));
      }
    }
    function k() {
      const W = {}, O = [], Re = (a.value ? a.value.value : i.value).trim();
      Re !== n.recallUi.settings.manualPath && (i.value = Re, a.value && (a.value.value = Re), W.manualPath = Re);
      const Ae = l.value;
      if (Ae) {
        const Ue = { ...n.recallUi.settings.window };
        let He = !1;
        for (const [P, Y] of L) {
          const te = Ae.querySelector(`input[data-window-field="${P}"]`);
          if (!te) continue;
          const B = `window.${P}`, q = p(te.value, Y.min, Y.max);
          if (q === null)
            delete u[B], te.value = String(Ue[P]);
          else if (te.value = String(q), q !== Ue[P]) {
            Ue[P] = q, He = !0;
            const J = d(B);
            u[B] = String(q), O.push({
              key: B,
              version: J,
              input: te,
              readCurrent: () => n.recallUi.settings.window[P]
            });
          } else
            delete u[B];
        }
        He && (W.window = Ue);
        const qe = { ...n.recallUi.settings.push };
        let xe = !1;
        for (const [P, Y] of g) {
          const te = Ae.querySelector(`input[data-push-field="${P}"]`);
          if (!te) continue;
          const B = `push.${P}`, q = p(te.value, Y.min, Y.max);
          if (q === null)
            delete u[B], te.value = String(qe[P]);
          else if (te.value = String(q), q !== qe[P]) {
            qe[P] = q, xe = !0;
            const J = d(B);
            u[B] = String(q), O.push({
              key: B,
              version: J,
              input: te,
              readCurrent: () => n.recallUi.settings.push[P]
            });
          } else
            delete u[B];
        }
        xe && (W.push = qe);
        const ze = { ...n.recallUi.settings.pull };
        let M = !1;
        for (const [P, Y] of b) {
          const te = Ae.querySelector(`input[data-pull-field="${P}"]`);
          if (!te) continue;
          const B = `pull.${P}`, q = p(te.value, Y.min, Y.max);
          if (q === null)
            delete u[B], te.value = String(ze[P]);
          else if (te.value = String(q), q !== ze[P]) {
            ze[P] = q, M = !0;
            const J = d(B);
            u[B] = String(q), O.push({
              key: B,
              version: J,
              input: te,
              readCurrent: () => n.recallUi.settings.pull[P]
            });
          } else
            delete u[B];
        }
        M && (W.pull = ze);
      }
      if (Object.keys(W).length > 0)
        return n.recallUi.updateSettings(W).finally(() => {
          for (const Ue of O)
            v(Ue.key) === Ue.version && (delete u[Ue.key], Ue.input.value = String(Ue.readCurrent()));
        });
    }
    const A = s?.register(k);
    Ss(() => {
      A?.();
    }), t({ flushDrafts: k });
    function E(W) {
      const O = W.target.checked;
      n.recallUi.updateSettings({ enabled: O });
    }
    function I(W) {
      n.recallUi.updateSettings({ pathMode: W });
    }
    function z() {
      const W = i.value.trim();
      i.value = W, n.recallUi.updateSettings({ manualPath: W });
    }
    function K(W) {
      n.recallUi.credentialBusy.value || n.recallUi.updateSettings({ credentialStorage: W });
    }
    function j(W) {
      const O = W.target.checked;
      n.recallUi.updateSettings({
        window: { ...n.recallUi.settings.window, enabled: O }
      });
    }
    function $(W) {
      S(
        W,
        "window.from",
        F.windowFrom.min,
        F.windowFrom.max,
        () => n.recallUi.settings.window.from,
        (O) => n.recallUi.updateSettings({
          window: { ...n.recallUi.settings.window, from: O }
        })
      );
    }
    function U(W) {
      S(
        W,
        "window.to",
        F.windowTo.min,
        F.windowTo.max,
        () => n.recallUi.settings.window.to,
        (O) => n.recallUi.updateSettings({
          window: { ...n.recallUi.settings.window, to: O }
        })
      );
    }
    function Z(W) {
      const O = W.target.checked;
      n.recallUi.updateSettings({
        push: { ...n.recallUi.settings.push, enabled: O }
      });
    }
    function ne(W) {
      const O = W.target.value;
      n.recallUi.updateSettings({
        push: { ...n.recallUi.settings.push, queryMode: O }
      });
    }
    function ge(W, O, ee, Re) {
      S(
        W,
        `push.${O}`,
        ee,
        Re,
        () => n.recallUi.settings.push[O],
        (Ae) => n.recallUi.updateSettings({
          push: { ...n.recallUi.settings.push, [O]: Ae }
        })
      );
    }
    function re(W) {
      const O = W.target.checked;
      n.recallUi.updateSettings({
        pull: { ...n.recallUi.settings.pull, enabled: O }
      });
    }
    function de(W) {
      const O = W.target.checked;
      n.recallUi.updateSettings({
        pull: { ...n.recallUi.settings.pull, allowCustomFilePath: O }
      });
    }
    function G(W, O, ee, Re) {
      S(
        W,
        `pull.${O}`,
        ee,
        Re,
        () => n.recallUi.settings.pull[O],
        (Ae) => n.recallUi.updateSettings({
          pull: { ...n.recallUi.settings.pull, [O]: Ae }
        })
      );
    }
    return (W, O) => (T(), R("div", {
      ref_key: "settingsRootRef",
      ref: l,
      class: "ttpr-recall-settings-scroll"
    }, [
      c("div", Wk, [
        c("section", Vk, [
          c("div", jk, [
            c("label", Gk, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.enabled,
                onChange: E
              }, null, 40, Yk),
              c("span", Qk, h(f(r)("recall.masterEnable")), 1)
            ]),
            c("div", Xk, [
              c("span", {
                class: Ee(["ttpr-pill", e.recallUi.settings.enabled ? "ttpr-pill-target" : ""])
              }, h(e.recallUi.settings.enabled ? f(r)("recall.statusOn") : f(r)("recall.statusOff")), 3),
              c("span", {
                class: Ee(["ttpr-pill", e.recallUi.toolRegistered.value ? "ttpr-pill-accent" : ""])
              }, h(f(r)("recall.toolStatusBadge", {
                status: e.recallUi.toolRegistered.value ? f(r)("recall.panelToolReady") : f(r)("recall.panelToolOff")
              })), 3),
              c("span", Jk, h(f(r)("recall.macroEngineBadge", { mode: y.value })), 1)
            ])
          ]),
          c("p", Zk, h(f(r)("recall.masterDesc")), 1),
          e.recallUi.macroEngineMode.value === "legacy" ? (T(), R("div", e0, [
            me(Te, {
              name: "alert",
              size: 14
            }),
            c("span", null, h(f(r)("recall.legacyMacroNotice")), 1)
          ])) : se("", !0)
        ]),
        c("div", t0, [
          me(Xc, {
            service: "embedding",
            "recall-ui": e.recallUi
          }, null, 8, ["recall-ui"]),
          me(Xc, {
            service: "rerank",
            "recall-ui": e.recallUi
          }, null, 8, ["recall-ui"])
        ]),
        me(qk, { "recall-ui": e.recallUi }, null, 8, ["recall-ui"]),
        c("section", n0, [
          c("div", r0, [
            c("div", s0, [
              me(Te, {
                name: "shield",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", l0, h(f(r)("recall.sourceSection")), 1)
            ])
          ]),
          c("div", a0, [
            c("div", i0, [
              c("div", o0, h(f(r)("recall.pathMode")), 1),
              c("div", c0, [
                c("button", {
                  type: "button",
                  class: Ee(["ttpr-pill-opt", { "is-active": e.recallUi.settings.pathMode === "auto" }]),
                  onClick: O[0] || (O[0] = (ee) => I("auto"))
                }, h(f(r)("recall.pathAuto")), 3),
                c("button", {
                  type: "button",
                  class: Ee(["ttpr-pill-opt", { "is-active": e.recallUi.settings.pathMode === "manual" }]),
                  onClick: O[1] || (O[1] = (ee) => I("manual"))
                }, h(f(r)("recall.pathManual")), 3)
              ]),
              e.recallUi.settings.pathMode === "auto" ? (T(), R("div", u0, [
                C.value ? (T(), R("span", d0, h(C.value), 1)) : (T(), R("span", f0, h(f(r)("recall.detectedPathNone")), 1))
              ])) : (T(), R("label", p0, [
                c("span", h0, h(f(r)("recall.manualPathLabel")), 1),
                Lt(c("input", {
                  ref_key: "manualPathInputRef",
                  ref: a,
                  "onUpdate:modelValue": O[2] || (O[2] = (ee) => i.value = ee),
                  type: "text",
                  "data-recall-field": "manualPath",
                  class: "ttpr-input ttpr-mono",
                  placeholder: f(r)("recall.manualPathPlaceholder"),
                  autocomplete: "off",
                  spellcheck: "false",
                  onChange: z
                }, null, 40, m0), [
                  [Vt, i.value]
                ])
              ]))
            ]),
            c("div", g0, [
              c("div", v0, h(f(r)("recall.credStorageLabel")), 1),
              c("div", b0, [
                c("button", {
                  type: "button",
                  class: Ee(["ttpr-pill-opt ttpr-recall-cred-storage-btn", { "is-active": e.recallUi.settings.credentialStorage === "extension-store" }]),
                  "data-cred-storage": "extension-store",
                  disabled: e.recallUi.credentialBusy.value,
                  onClick: O[3] || (O[3] = (ee) => K("extension-store"))
                }, h(f(r)("recall.credStorageStore")), 11, y0),
                c("button", {
                  type: "button",
                  class: Ee(["ttpr-pill-opt ttpr-recall-cred-storage-btn", { "is-active": e.recallUi.settings.credentialStorage === "session" }]),
                  "data-cred-storage": "session",
                  disabled: e.recallUi.credentialBusy.value,
                  onClick: O[4] || (O[4] = (ee) => K("session"))
                }, h(f(r)("recall.credStorageSession")), 11, w0)
              ]),
              e.recallUi.credentialBusy.value ? (T(), R("div", x0, h(f(r)("recall.credBusyHint")), 1)) : se("", !0),
              e.recallUi.credentialError.value ? (T(), R("div", k0, [
                me(Te, {
                  name: "alert",
                  size: 13
                }),
                c("span", null, h(f(r)("recall.credErrorBanner", { message: e.recallUi.credentialError.value })), 1)
              ])) : se("", !0),
              c("div", _0, h(f(r)("recall.credStorageHint")), 1)
            ])
          ])
        ]),
        c("section", S0, [
          c("div", T0, [
            c("div", C0, [
              me(Te, {
                name: "layers",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", E0, h(f(r)("recall.windowSection")), 1)
            ]),
            c("label", R0, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.window.enabled,
                onChange: j
              }, null, 40, I0),
              c("span", null, h(f(r)("recall.windowEnable")), 1)
            ])
          ]),
          c("p", M0, h(f(r)("recall.windowDesc")), 1),
          c("div", A0, [
            c("label", L0, [
              c("span", $0, h(f(r)("recall.windowFrom")), 1),
              c("input", {
                type: "number",
                min: f(F).windowFrom.min,
                max: f(F).windowFrom.max,
                "data-window-field": "from",
                class: "ttpr-input ttpr-mono",
                value: m("window.from", e.recallUi.settings.window.from),
                onInput: O[5] || (O[5] = (ee) => x(ee, "window.from")),
                onChange: $
              }, null, 40, P0)
            ]),
            c("label", O0, [
              c("span", D0, h(f(r)("recall.windowTo")), 1),
              c("input", {
                type: "number",
                min: f(F).windowTo.min,
                max: f(F).windowTo.max,
                "data-window-field": "to",
                class: "ttpr-input ttpr-mono",
                value: m("window.to", e.recallUi.settings.window.to),
                onInput: O[6] || (O[6] = (ee) => x(ee, "window.to")),
                onChange: U
              }, null, 40, N0)
            ])
          ])
        ]),
        c("section", F0, [
          c("div", U0, [
            c("div", B0, [
              me(Te, {
                name: "sparkles",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", H0, h(f(r)("recall.pushSection")), 1)
            ]),
            c("label", z0, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.push.enabled,
                onChange: Z
              }, null, 40, K0),
              c("span", null, h(f(r)("recall.pushEnable")), 1)
            ])
          ]),
          c("p", q0, h(f(r)("recall.pushDesc")), 1),
          c("div", W0, [
            c("label", V0, [
              c("span", j0, h(f(r)("recall.pushQueryMode")), 1),
              c("select", {
                class: "ttpr-select",
                value: e.recallUi.settings.push.queryMode,
                onChange: ne
              }, [
                c("option", Y0, h(f(r)("recall.pushQueryMode.combined")), 1),
                c("option", Q0, h(f(r)("recall.pushQueryMode.tail")), 1),
                c("option", X0, h(f(r)("recall.pushQueryMode.user")), 1)
              ], 40, G0)
            ]),
            c("label", J0, [
              c("span", Z0, h(f(r)("recall.pushTailLines")), 1),
              c("input", {
                type: "number",
                min: f(F).pushTailLines.min,
                max: f(F).pushTailLines.max,
                "data-push-field": "tailLines",
                class: "ttpr-input ttpr-mono",
                value: m("push.tailLines", e.recallUi.settings.push.tailLines),
                onInput: O[7] || (O[7] = (ee) => x(ee, "push.tailLines")),
                onChange: O[8] || (O[8] = (ee) => ge(
                  ee,
                  "tailLines",
                  f(F).pushTailLines.min,
                  f(F).pushTailLines.max
                ))
              }, null, 40, e_)
            ]),
            c("label", t_, [
              c("span", n_, h(f(r)("recall.pushUserMaxChars")), 1),
              c("input", {
                type: "number",
                min: f(F).pushUserMaxChars.min,
                max: f(F).pushUserMaxChars.max,
                "data-push-field": "userMaxChars",
                class: "ttpr-input ttpr-mono",
                value: m("push.userMaxChars", e.recallUi.settings.push.userMaxChars),
                onInput: O[9] || (O[9] = (ee) => x(ee, "push.userMaxChars")),
                onChange: O[10] || (O[10] = (ee) => ge(
                  ee,
                  "userMaxChars",
                  f(F).pushUserMaxChars.min,
                  f(F).pushUserMaxChars.max
                ))
              }, null, 40, r_)
            ]),
            c("label", s_, [
              c("span", l_, h(f(r)("recall.pushExcludeRecent")), 1),
              c("input", {
                type: "number",
                min: f(F).excludeRecentLines.min,
                max: f(F).excludeRecentLines.max,
                "data-push-field": "excludeRecentLines",
                class: "ttpr-input ttpr-mono",
                value: m(
                  "push.excludeRecentLines",
                  e.recallUi.settings.push.excludeRecentLines
                ),
                onInput: O[11] || (O[11] = (ee) => x(ee, "push.excludeRecentLines")),
                onChange: O[12] || (O[12] = (ee) => ge(
                  ee,
                  "excludeRecentLines",
                  f(F).excludeRecentLines.min,
                  f(F).excludeRecentLines.max
                ))
              }, null, 40, a_)
            ]),
            c("label", i_, [
              c("span", o_, h(f(r)("recall.pushTimeoutMs")), 1),
              c("input", {
                type: "number",
                min: f(F).pushTimeoutMs.min,
                max: f(F).pushTimeoutMs.max,
                step: "100",
                "data-push-field": "timeoutMs",
                class: "ttpr-input ttpr-mono",
                value: m("push.timeoutMs", e.recallUi.settings.push.timeoutMs),
                onInput: O[13] || (O[13] = (ee) => x(ee, "push.timeoutMs")),
                onChange: O[14] || (O[14] = (ee) => ge(
                  ee,
                  "timeoutMs",
                  f(F).pushTimeoutMs.min,
                  f(F).pushTimeoutMs.max
                ))
              }, null, 40, c_)
            ]),
            c("label", u_, [
              c("span", d_, h(f(r)("recall.pushTopK")), 1),
              c("input", {
                type: "number",
                min: f(F).pushTopK.min,
                max: f(F).pushTopK.max,
                "data-push-field": "topK",
                class: "ttpr-input ttpr-mono",
                value: m("push.topK", e.recallUi.settings.push.topK),
                onInput: O[15] || (O[15] = (ee) => x(ee, "push.topK")),
                onChange: O[16] || (O[16] = (ee) => ge(
                  ee,
                  "topK",
                  f(F).pushTopK.min,
                  f(F).pushTopK.max
                ))
              }, null, 40, f_)
            ]),
            c("label", p_, [
              c("span", h_, h(f(r)("recall.pushContextLines")), 1),
              c("input", {
                type: "number",
                min: f(F).contextLines.min,
                max: f(F).contextLines.max,
                "data-push-field": "contextLines",
                class: "ttpr-input ttpr-mono",
                value: m("push.contextLines", e.recallUi.settings.push.contextLines),
                onInput: O[17] || (O[17] = (ee) => x(ee, "push.contextLines")),
                onChange: O[18] || (O[18] = (ee) => ge(
                  ee,
                  "contextLines",
                  f(F).contextLines.min,
                  f(F).contextLines.max
                ))
              }, null, 40, m_)
            ]),
            c("label", g_, [
              c("span", v_, h(f(r)("recall.pushMaxChars")), 1),
              c("input", {
                type: "number",
                min: f(F).pushMaxChars.min,
                max: f(F).pushMaxChars.max,
                step: "100",
                "data-push-field": "maxChars",
                class: "ttpr-input ttpr-mono",
                value: m("push.maxChars", e.recallUi.settings.push.maxChars),
                onInput: O[19] || (O[19] = (ee) => x(ee, "push.maxChars")),
                onChange: O[20] || (O[20] = (ee) => ge(
                  ee,
                  "maxChars",
                  f(F).pushMaxChars.min,
                  f(F).pushMaxChars.max
                ))
              }, null, 40, b_)
            ])
          ]),
          c("div", y_, h(f(r)("recall.pushBudgetHint")), 1)
        ]),
        c("section", w_, [
          c("div", x_, [
            c("div", k_, [
              me(Te, {
                name: "terminal",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", __, h(f(r)("recall.pullSection")), 1)
            ]),
            c("label", S_, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.pull.enabled,
                onChange: re
              }, null, 40, T_),
              c("span", null, h(f(r)("recall.pullEnable")), 1)
            ])
          ]),
          c("div", C_, [
            me(Te, {
              name: "info",
              size: 14
            }),
            c("span", null, h(f(r)("recall.pullProfileHint")), 1)
          ]),
          c("div", E_, [
            c("label", R_, [
              c("span", I_, h(f(r)("recall.pullTopK")), 1),
              c("input", {
                type: "number",
                min: f(F).pullTopK.min,
                max: f(F).pullTopK.max,
                "data-pull-field": "topK",
                class: "ttpr-input ttpr-mono",
                value: m("pull.topK", e.recallUi.settings.pull.topK),
                onInput: O[21] || (O[21] = (ee) => x(ee, "pull.topK")),
                onChange: O[22] || (O[22] = (ee) => G(
                  ee,
                  "topK",
                  f(F).pullTopK.min,
                  f(F).pullTopK.max
                ))
              }, null, 40, M_)
            ]),
            c("label", A_, [
              c("span", L_, h(f(r)("recall.pullExcludeRecent")), 1),
              c("input", {
                type: "number",
                min: f(F).excludeRecentLines.min,
                max: f(F).excludeRecentLines.max,
                "data-pull-field": "excludeRecentLines",
                class: "ttpr-input ttpr-mono",
                value: m(
                  "pull.excludeRecentLines",
                  e.recallUi.settings.pull.excludeRecentLines
                ),
                onInput: O[23] || (O[23] = (ee) => x(ee, "pull.excludeRecentLines")),
                onChange: O[24] || (O[24] = (ee) => G(
                  ee,
                  "excludeRecentLines",
                  f(F).excludeRecentLines.min,
                  f(F).excludeRecentLines.max
                ))
              }, null, 40, $_)
            ]),
            c("label", P_, [
              c("span", O_, h(f(r)("recall.pullContextLines")), 1),
              c("input", {
                type: "number",
                min: f(F).contextLines.min,
                max: f(F).contextLines.max,
                "data-pull-field": "contextLines",
                class: "ttpr-input ttpr-mono",
                value: m("pull.contextLines", e.recallUi.settings.pull.contextLines),
                onInput: O[25] || (O[25] = (ee) => x(ee, "pull.contextLines")),
                onChange: O[26] || (O[26] = (ee) => G(
                  ee,
                  "contextLines",
                  f(F).contextLines.min,
                  f(F).contextLines.max
                ))
              }, null, 40, D_)
            ]),
            c("label", N_, [
              c("span", F_, h(f(r)("recall.pullMaxTotalHits")), 1),
              c("input", {
                type: "number",
                min: f(F).maxTotalHits.min,
                max: f(F).maxTotalHits.max,
                "data-pull-field": "maxTotalHits",
                class: "ttpr-input ttpr-mono",
                value: m("pull.maxTotalHits", e.recallUi.settings.pull.maxTotalHits),
                onInput: O[27] || (O[27] = (ee) => x(ee, "pull.maxTotalHits")),
                onChange: O[28] || (O[28] = (ee) => G(
                  ee,
                  "maxTotalHits",
                  f(F).maxTotalHits.min,
                  f(F).maxTotalHits.max
                ))
              }, null, 40, U_)
            ]),
            c("label", B_, [
              c("span", H_, h(f(r)("recall.pullMaxTotalChars")), 1),
              c("input", {
                type: "number",
                min: f(F).pullMaxTotalChars.min,
                max: f(F).pullMaxTotalChars.max,
                step: "200",
                "data-pull-field": "maxTotalChars",
                class: "ttpr-input ttpr-mono",
                value: m("pull.maxTotalChars", e.recallUi.settings.pull.maxTotalChars),
                onInput: O[29] || (O[29] = (ee) => x(ee, "pull.maxTotalChars")),
                onChange: O[30] || (O[30] = (ee) => G(
                  ee,
                  "maxTotalChars",
                  f(F).pullMaxTotalChars.min,
                  f(F).pullMaxTotalChars.max
                ))
              }, null, 40, z_)
            ])
          ]),
          c("div", K_, h(f(r)("recall.pullBudgetHint")), 1),
          c("label", q_, [
            c("input", {
              type: "checkbox",
              checked: e.recallUi.settings.pull.allowCustomFilePath,
              onChange: de
            }, null, 40, W_),
            c("span", null, h(f(r)("recall.pullAllowCustomPath")), 1)
          ])
        ])
      ])
    ], 512));
  }
}), j_ = { class: "ttpr-recall-trace-detail-pane" }, G_ = {
  key: 0,
  class: "ttpr-empty-state"
}, Y_ = { class: "ttpr-dim" }, Q_ = {
  key: 1,
  class: "ttpr-recall-trace-detail-scroll"
}, X_ = { class: "ttpr-recall-detail-head" }, J_ = { class: "ttpr-recall-trace-badges" }, Z_ = { class: "ttpr-recall-trace-time ttpr-mono" }, eS = { class: "ttpr-recall-total-ms ttpr-mono" }, tS = { class: "ttpr-recall-detail-block" }, nS = { class: "ttpr-recall-block-title" }, rS = { class: "ttpr-recall-meta-dl" }, sS = { class: "ttpr-mono" }, lS = ["title"], aS = ["title"], iS = ["title"], oS = { class: "ttpr-recall-detail-block" }, cS = { class: "ttpr-recall-block-title-row" }, uS = { class: "ttpr-recall-block-title" }, dS = { class: "ttpr-recall-cache-stat ttpr-mono" }, fS = {
  class: "ttpr-recall-timing-bar",
  "aria-hidden": "true"
}, pS = ["title"], hS = { class: "ttpr-recall-timing-legend ttpr-mono" }, mS = { class: "ttpr-recall-timing-item is-total" }, gS = {
  key: 0,
  class: "ttpr-recall-detail-block"
}, vS = { class: "ttpr-recall-block-title" }, bS = { class: "ttpr-recall-query-list" }, yS = { class: "ttpr-pill ttpr-pill-accent ttpr-mono" }, wS = { class: "ttpr-recall-query-text" }, xS = {
  key: 1,
  class: "ttpr-recall-detail-block"
}, kS = { class: "ttpr-recall-block-title" }, _S = { class: "ttpr-recall-reason-list" }, SS = {
  key: 2,
  class: "ttpr-recall-detail-block"
}, TS = { class: "ttpr-recall-block-title" }, CS = { class: "ttpr-recall-hit-list" }, ES = {
  key: 3,
  class: "ttpr-recall-detail-block"
}, RS = { class: "ttpr-recall-block-title-row" }, IS = { class: "ttpr-recall-block-title" }, MS = {
  key: 0,
  class: "ttpr-recall-preview-pre ttpr-mono"
}, AS = /* @__PURE__ */ xt({
  __name: "RecallTraceDetail",
  props: {
    trace: {}
  },
  setup(e) {
    const t = e, { t: n } = Ct(), r = /* @__PURE__ */ ce(!1);
    Kt(
      () => t.trace?.id,
      () => {
        r.value = !1;
      }
    );
    const s = ye(() => {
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
    return (a, i) => (T(), R("section", j_, [
      e.trace ? (T(), R("div", Q_, [
        c("header", X_, [
          c("div", J_, [
            c("span", {
              class: Ee(["ttpr-pill ttpr-recall-kind-badge", `is-${e.trace.kind}`])
            }, h(f(n)(`recall.kind.${e.trace.kind}`)), 3),
            c("span", {
              class: Ee(["ttpr-pill ttpr-recall-status-badge", `is-${e.trace.status}`])
            }, h(f(n)(`recall.status.${e.trace.status}`)), 3),
            c("span", Z_, h(l(e.trace.at)), 1)
          ]),
          c("span", eS, [
            me(Te, {
              name: "clock",
              size: 13
            }),
            c("span", null, h(Math.round(e.trace.timings.totalMs)) + " ms", 1)
          ])
        ]),
        c("div", tS, [
          c("div", nS, h(f(n)("recall.traceMeta")), 1),
          c("dl", rS, [
            e.trace.generationType ? (T(), R(pe, { key: 0 }, [
              c("dt", null, h(f(n)("recall.traceGenType")), 1),
              c("dd", sS, h(e.trace.generationType), 1)
            ], 64)) : se("", !0),
            e.trace.messageIndex !== void 0 ? (T(), R(pe, { key: 1 }, [
              c("dt", null, h(f(n)("recall.traceFloor")), 1),
              c("dd", null, h(f(n)("versions.floor", { n: e.trace.messageIndex })), 1)
            ], 64)) : se("", !0),
            e.trace.runId ? (T(), R(pe, { key: 2 }, [
              c("dt", null, h(f(n)("recall.traceRunId")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.runId
              }, h(e.trace.runId), 9, lS)
            ], 64)) : se("", !0),
            e.trace.sourceRunId ? (T(), R(pe, { key: 3 }, [
              c("dt", null, h(f(n)("recall.traceSourceRunId")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.sourceRunId
              }, h(e.trace.sourceRunId), 9, aS)
            ], 64)) : se("", !0),
            e.trace.filePath ? (T(), R(pe, { key: 4 }, [
              c("dt", null, h(f(n)("recall.traceFilePath")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.filePath
              }, h(e.trace.filePath), 9, iS)
            ], 64)) : se("", !0),
            e.trace.macroExpanded !== void 0 ? (T(), R(pe, { key: 5 }, [
              c("dt", null, h(f(n)("recall.traceMacroExpanded")), 1),
              c("dd", null, h(e.trace.macroExpanded ? f(n)("recall.traceYes") : f(n)("recall.traceNo")), 1)
            ], 64)) : se("", !0),
            e.trace.windowRange ? (T(), R(pe, { key: 6 }, [
              c("dt", null, h(f(n)("recall.traceWindowRange")), 1),
              c("dd", null, h(f(n)("recall.traceWindowValue", {
                from: e.trace.windowRange.from,
                to: e.trace.windowRange.to,
                returned: e.trace.windowRange.returnedLines,
                total: e.trace.windowRange.totalLines
              })), 1)
            ], 64)) : se("", !0)
          ])
        ]),
        c("div", oS, [
          c("div", cS, [
            c("span", uS, h(f(n)("recall.traceTimings")), 1),
            c("span", dS, h(f(n)("recall.traceCacheStats", {
              hits: e.trace.cacheHits,
              embedded: e.trace.embeddedCount
            })), 1)
          ]),
          c("div", fS, [
            (T(!0), R(pe, null, je(s.value, (o) => (T(), R("div", {
              key: o.key,
              class: Ee(["ttpr-recall-timing-seg", `is-${o.key}`]),
              style: $t({ width: `${o.pct}%` }),
              title: `${o.label}: ${Math.round(o.ms)} ms`
            }, null, 14, pS))), 128))
          ]),
          c("div", hS, [
            (T(!0), R(pe, null, je(s.value, (o) => (T(), R("span", {
              key: o.key,
              class: "ttpr-recall-timing-item"
            }, [
              c("span", {
                class: Ee(["ttpr-recall-timing-dot", `is-${o.key}`])
              }, null, 2),
              c("span", null, h(o.label) + " " + h(Math.round(o.ms)) + "ms", 1)
            ]))), 128)),
            c("span", mS, h(f(n)("recall.timingTotal")) + " " + h(Math.round(e.trace.timings.totalMs)) + "ms ", 1)
          ])
        ]),
        e.trace.queries.length > 0 ? (T(), R("div", gS, [
          c("div", vS, h(f(n)("recall.traceQueries")), 1),
          c("ol", bS, [
            (T(!0), R(pe, null, je(e.trace.queries, (o, u) => (T(), R("li", {
              key: u,
              class: "ttpr-recall-query-item"
            }, [
              c("span", yS, "Q" + h(u + 1), 1),
              c("span", wS, h(o), 1)
            ]))), 128))
          ])
        ])) : se("", !0),
        e.trace.reasons.length > 0 ? (T(), R("div", xS, [
          c("div", kS, h(f(n)("recall.traceReasons")), 1),
          c("ul", _S, [
            (T(!0), R(pe, null, je(e.trace.reasons, (o, u) => (T(), R("li", {
              key: u,
              class: "ttpr-recall-reason-item"
            }, [
              me(Te, {
                name: "alert",
                size: 13
              }),
              c("span", null, h(f(Ha)(o, f(n))), 1)
            ]))), 128))
          ])
        ])) : se("", !0),
        e.trace.hits.length > 0 ? (T(), R("div", SS, [
          c("div", TS, h(f(n)("recall.traceHits", { n: e.trace.hits.length })), 1),
          c("div", CS, [
            (T(!0), R(pe, null, je(e.trace.hits, (o) => (T(), Gt(Of, {
              key: `${e.trace.id}-${o.lineNo}-${o.ordinal}`,
              hit: o
            }, null, 8, ["hit"]))), 128))
          ])
        ])) : se("", !0),
        e.trace.renderedPreview ? (T(), R("div", ES, [
          c("div", RS, [
            c("span", IS, h(f(n)("recall.tracePreview")), 1),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: i[0] || (i[0] = (o) => r.value = !r.value)
            }, h(r.value ? f(n)("recall.tracePreviewCollapse") : f(n)("recall.tracePreviewExpand")), 1)
          ]),
          r.value ? (T(), R("pre", MS, h(e.trace.renderedPreview), 1)) : se("", !0)
        ])) : se("", !0)
      ])) : (T(), R("div", G_, [
        me(Te, {
          name: "activity",
          size: 26,
          class: "ttpr-empty-icon"
        }),
        c("p", Y_, h(f(n)("recall.tracesSelectHint")), 1)
      ]))
    ]));
  }
}), LS = { class: "ttpr-recall-trace-list-pane" }, $S = { class: "ttpr-recall-trace-toolbar" }, PS = { class: "ttpr-recall-trace-scope-row" }, OS = {
  class: "ttpr-pill-group ttpr-recall-trace-scope-group",
  role: "group"
}, DS = ["aria-pressed"], NS = ["aria-pressed"], FS = ["disabled"], US = {
  class: "ttpr-recall-filter-chips",
  role: "tablist"
}, BS = ["data-filter", "onClick"], HS = { class: "ttpr-chip-count" }, zS = { class: "ttpr-recall-trace-scroll" }, KS = {
  key: 0,
  class: "ttpr-empty-small"
}, qS = ["onClick"], WS = { class: "ttpr-recall-trace-row-top" }, VS = { class: "ttpr-recall-trace-badges" }, jS = { class: "ttpr-recall-trace-time ttpr-mono" }, GS = { class: "ttpr-recall-trace-preview" }, YS = { class: "ttpr-recall-trace-row-foot ttpr-mono" }, QS = /* @__PURE__ */ xt({
  __name: "RecallTraceList",
  props: {
    traces: {},
    selectedId: {},
    filter: {},
    traceScope: { default: "current-chat" },
    currentChatId: { default: null }
  },
  emits: ["select", "update:filter", "update:trace-scope", "clear"],
  setup(e, { emit: t }) {
    const n = e, r = t, { t: s } = Ct(), l = ["all", "window", "push", "pull", "sandbox"], a = ye(() => {
      const m = {
        all: n.traces.length,
        window: 0,
        push: 0,
        pull: 0,
        sandbox: 0
      };
      for (const x of n.traces)
        m[x.kind] += 1;
      return m;
    }), i = ye(() => (n.filter === "all" ? [...n.traces] : n.traces.filter((x) => x.kind === n.filter)).sort((x, y) => y.at - x.at)), o = ye(
      () => n.traceScope === "current-chat" ? s("recall.tracesClearCurrentChat") : s("recall.tracesClearAll")
    );
    function u(m) {
      const x = new Date(m);
      if (Number.isNaN(x.getTime())) return "--:--:--";
      const y = String(x.getHours()).padStart(2, "0"), C = String(x.getMinutes()).padStart(2, "0"), L = String(x.getSeconds()).padStart(2, "0");
      return `${y}:${C}:${L}`;
    }
    function d(m) {
      if (m.queries.length > 0) {
        const x = m.queries[0].replace(/\s+/g, " ").trim(), y = m.queries.length > 1 ? ` (+${m.queries.length - 1})` : "";
        return `${x.slice(0, 72)}${x.length > 72 ? "…" : ""}${y}`;
      }
      return m.windowRange ? `${m.windowRange.from}–${m.windowRange.to} (${m.windowRange.returnedLines}/${m.windowRange.totalLines})` : m.reasons.length > 0 ? Ha(m.reasons[0], s) : "—";
    }
    function v(m) {
      return s(m === "all" ? "recall.filterAll" : `recall.kind.${m}`);
    }
    return (m, x) => (T(), R("aside", LS, [
      c("div", $S, [
        c("div", PS, [
          c("div", OS, [
            c("button", {
              type: "button",
              class: Ee(["ttpr-pill-opt ttpr-recall-trace-scope-btn", { "is-active": e.traceScope === "current-chat" }]),
              "data-trace-scope": "current-chat",
              "aria-pressed": e.traceScope === "current-chat",
              onClick: x[0] || (x[0] = (y) => r("update:trace-scope", "current-chat"))
            }, h(f(s)("recall.traceScopeCurrentChat")), 11, DS),
            c("button", {
              type: "button",
              class: Ee(["ttpr-pill-opt ttpr-recall-trace-scope-btn", { "is-active": e.traceScope === "all" }]),
              "data-trace-scope": "all",
              "aria-pressed": e.traceScope === "all",
              onClick: x[1] || (x[1] = (y) => r("update:trace-scope", "all"))
            }, h(f(s)("recall.traceScopeAllChats")), 11, NS)
          ]),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn ttpr-recall-clear-traces-btn",
            disabled: e.traces.length === 0,
            onClick: x[2] || (x[2] = (y) => r("clear"))
          }, [
            me(Te, {
              name: "trash",
              size: 12
            }),
            c("span", null, h(o.value), 1)
          ], 8, FS)
        ]),
        c("div", US, [
          (T(), R(pe, null, je(l, (y) => c("button", {
            key: y,
            type: "button",
            class: Ee(["ttpr-chip-btn ttpr-recall-filter-chip", { "is-active": e.filter === y }]),
            "data-filter": y,
            onClick: (C) => r("update:filter", y)
          }, [
            c("span", null, h(v(y)), 1),
            c("span", HS, h(a.value[y]), 1)
          ], 10, BS)), 64))
        ])
      ]),
      c("div", zS, [
        i.value.length === 0 ? (T(), R("div", KS, h(f(s)("recall.tracesEmpty")), 1)) : se("", !0),
        (T(!0), R(pe, null, je(i.value, (y) => (T(), R("button", {
          key: y.id,
          type: "button",
          class: Ee(["ttpr-recall-trace-row", { "is-selected": y.id === e.selectedId }]),
          onClick: (C) => r("select", y.id)
        }, [
          c("div", WS, [
            c("div", VS, [
              c("span", {
                class: Ee(["ttpr-pill ttpr-recall-kind-badge", `is-${y.kind}`])
              }, h(f(s)(`recall.kind.${y.kind}`)), 3),
              c("span", {
                class: Ee(["ttpr-pill ttpr-recall-status-badge", `is-${y.status}`])
              }, h(f(s)(`recall.status.${y.status}`)), 3)
            ]),
            c("span", jS, h(u(y.at)), 1)
          ]),
          c("div", GS, h(d(y)), 1),
          c("div", YS, [
            c("span", null, h(y.kind === "window" && y.windowRange ? f(s)("recall.traceWindowLinesCount", { n: y.windowRange.returnedLines }) : f(s)("recall.traceHitsCount", { n: y.hits.length })), 1),
            c("span", null, h(Math.round(y.timings.totalMs)) + " ms", 1)
          ])
        ], 10, qS))), 128))
      ])
    ]));
  }
}), XS = {
  key: 0,
  class: "ttpr-recall-console"
}, JS = { class: "ttpr-recall-topbar" }, ZS = { class: "ttpr-recall-topbar-info" }, eT = { class: "ttpr-recall-heading" }, tT = { class: "ttpr-recall-subheading" }, nT = ["aria-label"], rT = ["aria-selected"], sT = ["aria-selected"], lT = {
  key: 0,
  class: "ttpr-chip-count"
}, aT = ["aria-selected"], iT = {
  key: 0,
  class: "ttpr-banner is-error ttpr-recall-save-error-banner",
  role: "alert"
}, oT = { class: "ttpr-recall-banner-msg" }, cT = { class: "ttpr-banner-actions" }, uT = ["disabled"], dT = {
  key: 1,
  class: "ttpr-banner is-error ttpr-recall-cred-error-banner",
  role: "alert"
}, fT = { class: "ttpr-recall-banner-msg" }, pT = { class: "ttpr-recall-content" }, hT = {
  key: 1,
  class: "ttpr-recall-traces-split"
}, mT = /* @__PURE__ */ xt({
  __name: "RecallConsole",
  props: {
    recallUi: {}
  },
  setup(e, { expose: t }) {
    const n = e, r = yr(Tl, null), s = ye(() => n.recallUi ?? r), { t: l } = Ct(), a = /* @__PURE__ */ ce("settings"), i = /* @__PURE__ */ ce("all"), o = /* @__PURE__ */ ce(null), u = /* @__PURE__ */ ce(!1), d = /* @__PURE__ */ new Set();
    function v() {
      const p = [];
      for (const _ of Array.from(d)) {
        const S = _();
        S && typeof S.then == "function" && p.push(S);
      }
      return p.length > 0 ? Promise.allSettled(p).then(() => {
      }) : null;
    }
    uh(Ba, {
      register(p) {
        return d.add(p), () => {
          d.delete(p);
        };
      },
      flushAll: v
    }), t({ flushDrafts: v });
    const m = ye(() => {
      const p = s.value;
      if (!p) return [];
      const _ = p.traces.value;
      return (i.value === "all" ? [..._] : _.filter((k) => k.kind === i.value)).sort((k, A) => A.at - k.at);
    }), x = ye(() => {
      const p = m.value;
      if (p.length === 0) return null;
      if (o.value) {
        const _ = p.find((S) => S.id === o.value);
        if (_) return _;
      }
      return p[0];
    });
    function y(p) {
      a.value !== p && (v(), a.value = p);
    }
    function C(p) {
      o.value = p;
    }
    function L(p) {
      s.value?.setTraceScope(p), o.value = null;
    }
    function g() {
      const p = s.value;
      p && (p.clearTraces(p.traceScope.value), o.value = null);
    }
    async function b() {
      const p = s.value;
      if (!(!p || u.value)) {
        u.value = !0;
        try {
          await p.retrySaveSettings();
        } finally {
          u.value = !1;
        }
      }
    }
    return _s(() => {
      const p = s.value;
      p && p.indexStats.value === null && !p.indexStatsLoading.value && p.refreshIndexStats();
    }), (p, _) => s.value ? (T(), R("div", XS, [
      c("div", JS, [
        c("div", ZS, [
          c("h2", eT, h(f(l)("recall.title")), 1),
          c("span", tT, h(f(l)("recall.subtitle")), 1)
        ]),
        c("nav", {
          class: "ttpr-recall-tabs",
          role: "tablist",
          "aria-label": f(l)("recall.title")
        }, [
          c("button", {
            type: "button",
            role: "tab",
            class: Ee(["ttpr-recall-tab-btn", { "is-active": a.value === "settings" }]),
            "aria-selected": a.value === "settings",
            "data-recall-tab": "settings",
            onClick: _[0] || (_[0] = (S) => y("settings"))
          }, [
            me(Te, {
              name: "sliders",
              size: 13
            }),
            c("span", null, h(f(l)("recall.tabSettings")), 1)
          ], 10, rT),
          c("button", {
            type: "button",
            role: "tab",
            class: Ee(["ttpr-recall-tab-btn", { "is-active": a.value === "traces" }]),
            "aria-selected": a.value === "traces",
            "data-recall-tab": "traces",
            onClick: _[1] || (_[1] = (S) => y("traces"))
          }, [
            me(Te, {
              name: "activity",
              size: 13
            }),
            c("span", null, h(f(l)("recall.tabTraces")), 1),
            s.value.traces.value.length > 0 ? (T(), R("span", lT, h(s.value.traces.value.length), 1)) : se("", !0)
          ], 10, sT),
          c("button", {
            type: "button",
            role: "tab",
            class: Ee(["ttpr-recall-tab-btn", { "is-active": a.value === "sandbox" }]),
            "aria-selected": a.value === "sandbox",
            "data-recall-tab": "sandbox",
            onClick: _[2] || (_[2] = (S) => y("sandbox"))
          }, [
            me(Te, {
              name: "search",
              size: 13
            }),
            c("span", null, h(f(l)("recall.tabSandbox")), 1)
          ], 10, aT)
        ], 8, nT)
      ]),
      s.value.settingsSaveError.value ? (T(), R("div", iT, [
        c("span", oT, [
          me(Te, {
            name: "alert",
            size: 14
          }),
          c("span", null, h(f(l)("recall.settingsSaveError", { message: s.value.settingsSaveError.value })), 1)
        ]),
        c("div", cT, [
          c("button", {
            type: "button",
            class: "ttpr-chip-btn ttpr-recall-retry-save-btn",
            disabled: u.value,
            onClick: b
          }, [
            me(Te, {
              name: "refresh",
              size: 12
            }),
            c("span", null, h(u.value ? f(l)("recall.settingsRetryingSave") : f(l)("recall.settingsRetrySave")), 1)
          ], 8, uT)
        ])
      ])) : se("", !0),
      s.value.credentialError.value && a.value !== "settings" ? (T(), R("div", dT, [
        c("span", fT, [
          me(Te, {
            name: "alert",
            size: 14
          }),
          c("span", null, h(f(l)("recall.credErrorBanner", { message: s.value.credentialError.value })), 1)
        ])
      ])) : se("", !0),
      c("div", pT, [
        a.value === "settings" ? (T(), Gt(V_, {
          key: 0,
          "recall-ui": s.value
        }, null, 8, ["recall-ui"])) : a.value === "traces" ? (T(), R("div", hT, [
          me(QS, {
            traces: s.value.traces.value,
            "selected-id": x.value?.id ?? null,
            filter: i.value,
            "trace-scope": s.value.traceScope.value,
            "current-chat-id": s.value.currentChatId.value,
            onSelect: C,
            "onUpdate:filter": _[3] || (_[3] = (S) => i.value = S),
            "onUpdate:traceScope": L,
            onClear: g
          }, null, 8, ["traces", "selected-id", "filter", "trace-scope", "current-chat-id"]),
          me(AS, { trace: x.value }, null, 8, ["trace"])
        ])) : se("", !0),
        (T(), Gt(bh, null, [
          a.value === "sandbox" ? (T(), Gt(Fx, {
            key: 0,
            "recall-ui": s.value
          }, null, 8, ["recall-ui"])) : se("", !0)
        ], 1024))
      ])
    ])) : se("", !0);
  }
}), gT = { class: "ttpr-pane ttpr-versions-pane" }, vT = { class: "ttpr-pane-header" }, bT = { class: "ttpr-pane-title" }, yT = { class: "ttpr-pane-count" }, wT = { class: "ttpr-pane-scroll" }, xT = {
  key: 0,
  class: "ttpr-inline-hint"
}, kT = {
  key: 1,
  class: "ttpr-inline-hint ttpr-parent-hint"
}, _T = ["disabled"], ST = {
  key: 2,
  class: "ttpr-inline-hint is-warning ttpr-parent-hint"
}, TT = ["onClick", "onKeydown"], CT = { class: "ttpr-version-top" }, ET = { class: "ttpr-floor-label" }, RT = { class: "ttpr-version-badges" }, IT = {
  key: 0,
  class: "ttpr-pill ttpr-pill-accent"
}, MT = {
  key: 1,
  class: "ttpr-pill ttpr-pill-base"
}, AT = {
  key: 2,
  class: "ttpr-pill ttpr-pill-target"
}, LT = {
  key: 0,
  class: "ttpr-version-snippet"
}, $T = { class: "ttpr-version-foot" }, PT = ["title", "disabled", "onClick"], OT = {
  key: 1,
  class: "ttpr-swipes-wrap"
}, DT = ["onClick"], NT = {
  key: 0,
  class: "ttpr-swipe-list"
}, FT = ["onClick", "onKeydown"], UT = { class: "ttpr-swipe-row" }, BT = { class: "ttpr-mono" }, HT = {
  key: 0,
  class: "ttpr-pill"
}, zT = { class: "ttpr-dim ttpr-mono" }, KT = { class: "ttpr-swipe-row" }, qT = ["disabled", "onClick"], WT = { class: "ttpr-load-more" }, VT = ["disabled"], jT = {
  key: 1,
  class: "ttpr-dim ttpr-center-note"
}, GT = /* @__PURE__ */ xt({
  __name: "VersionList",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = Ct(), r = /* @__PURE__ */ ce(/* @__PURE__ */ new Set()), s = /* @__PURE__ */ ce(null);
    function l(C) {
      return C.activeVersion?.runId ?? C.swipes[0]?.runId ?? String(C.messageIndex);
    }
    function a(C) {
      return r.value.has(l(C));
    }
    function i(C) {
      const L = l(C), g = new Set(r.value);
      g.has(L) ? g.delete(L) : g.add(L), r.value = g;
    }
    Kt(
      () => t.controller.chatEpoch?.value,
      () => {
        r.value = /* @__PURE__ */ new Set(), s.value = null;
      }
    );
    function o(C) {
      return C ? t.controller.viewMode.value === "diff" ? t.controller.compareTargetId.value === C.id || t.controller.compareBaseId.value === C.id : t.controller.selectedVersionId.value === C.id : !1;
    }
    function u(C) {
      return t.controller.viewMode.value !== "diff" ? null : t.controller.compareTargetId.value === C.id ? "target" : t.controller.compareBaseId.value === C.id ? "base" : null;
    }
    function d(C) {
      return il(C, t.controller.floors.value) !== null;
    }
    function v(C) {
      t.controller.mobileTab.value = t.controller.viewMode.value === "diff" ? "content" : "files", t.controller.selectVersion(C.id);
    }
    async function m(C) {
      if (s.value !== C.id) {
        if (d(C)) {
          t.controller.mobileTab.value = "content", await t.controller.compareWithParent(C.id);
          return;
        }
        if (typeof t.controller.loadParentVersion == "function") {
          s.value = C.id;
          try {
            const L = await t.controller.loadParentVersion(C.id);
            L.kind === "found" ? (t.controller.mobileTab.value = "content", await t.controller.compareWithParent(C.id)) : L.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : L.kind === "unavailable" ? t.controller.showToast(n("versions.parentUnavailable")) : L.kind === "root" && t.controller.showToast(n("versions.noParent"));
          } finally {
            s.value === C.id && (s.value = null);
          }
          return;
        }
        t.controller.mobileTab.value = "content", await t.controller.compareWithParent(C.id);
      }
    }
    async function x() {
      const C = t.controller.selectedVersionId.value ?? "__selected__";
      if (!s.value) {
        s.value = C;
        try {
          const L = await t.controller.loadParentVersion();
          L.kind === "found" ? t.controller.viewMode.value === "diff" && await t.controller.compareWithParent() : L.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : L.kind === "unavailable" && t.controller.showToast(n("versions.parentUnavailable"));
        } finally {
          s.value === C && (s.value = null);
        }
      }
    }
    function y(C) {
      return C.activeVersion ?? C.swipes[0] ?? null;
    }
    return (C, L) => (T(), R("aside", gT, [
      c("div", vT, [
        c("span", bT, [
          me(Te, {
            name: "layers",
            size: 13
          }),
          c("span", null, h(f(n)("versions.title")), 1)
        ]),
        c("span", yT, h(e.controller.floors.value.length), 1)
      ]),
      c("div", wT, [
        e.controller.hasColdSwipesAny.value ? (T(), R("div", xT, h(f(n)("versions.coldSwipeHint")), 1)) : se("", !0),
        e.controller.selectedVersion.value && e.controller.parentResolution?.value.kind === "not_loaded" ? (T(), R("div", kT, [
          c("span", null, h(f(n)("versions.parentNotLoaded")), 1),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn ttpr-load-parent-btn",
            disabled: s.value !== null || e.controller.loadingEarlier.value,
            onClick: x
          }, h(s.value !== null ? f(n)("versions.loadingEarlier") : f(n)("versions.loadParent")), 9, _T)
        ])) : e.controller.selectedVersion.value && e.controller.parentResolution?.value.kind === "unavailable" ? (T(), R("div", ST, h(f(n)("versions.parentUnavailable")), 1)) : se("", !0),
        (T(!0), R(pe, null, je(e.controller.floors.value, (g) => (T(), R("div", {
          key: l(g),
          class: "ttpr-floor-group"
        }, [
          y(g) ? (T(), R("div", {
            key: 0,
            class: Ee(["ttpr-version-row", {
              "is-selected": o(y(g)),
              "is-compare-base": u(y(g)) === "base",
              "is-compare-target": u(y(g)) === "target"
            }]),
            role: "button",
            tabindex: "0",
            onClick: (b) => v(y(g)),
            onKeydown: [
              jn(Zt((b) => v(y(g)), ["self", "prevent"]), ["enter"]),
              jn(Zt((b) => v(y(g)), ["self", "prevent"]), ["space"])
            ]
          }, [
            c("div", CT, [
              c("span", ET, h(f(n)("versions.floor", { n: g.messageIndex })), 1),
              c("div", RT, [
                y(g).id === e.controller.latestStableVersionId.value ? (T(), R("span", IT, h(f(n)("versions.latest")), 1)) : se("", !0),
                u(y(g)) === "base" ? (T(), R("span", MT, " BASE ")) : u(y(g)) === "target" ? (T(), R("span", AT, " NEW ")) : se("", !0)
              ])
            ]),
            g.previewSnippet ? (T(), R("div", LT, h(g.previewSnippet), 1)) : se("", !0),
            c("div", $T, [
              c("span", {
                class: Ee(["ttpr-change-tag", { "has-changes": y(g).changeCount > 0 }])
              }, h(y(g).changeCount > 0 ? f(n)("versions.changes", { n: y(g).changeCount }) : f(n)("versions.noChanges")), 3),
              y(g).baseStateId ? (T(), R("button", {
                key: 0,
                type: "button",
                class: "ttpr-compare-quick",
                title: f(n)("versions.compareParent"),
                disabled: s.value === y(g).id,
                onClick: Zt((b) => m(y(g)), ["stop"]),
                onKeydown: L[0] || (L[0] = jn(Zt(() => {
                }, ["stop"]), ["enter"]))
              }, [
                me(Te, {
                  name: "diff",
                  size: 12
                }),
                c("span", null, h(f(n)("reader.modeDiff")), 1)
              ], 40, PT)) : se("", !0)
            ])
          ], 42, TT)) : se("", !0),
          g.swipes.length > 1 ? (T(), R("div", OT, [
            c("button", {
              type: "button",
              class: "ttpr-swipe-toggle",
              onClick: (b) => i(g)
            }, [
              me(Te, {
                name: a(g) ? "chevron-down" : "chevron-right",
                size: 12
              }, null, 8, ["name"]),
              c("span", null, h(a(g) ? f(n)("versions.hideSwipes") : f(n)("versions.moreSwipes", { n: g.swipes.length })), 1)
            ], 8, DT),
            a(g) ? (T(), R("div", NT, [
              (T(!0), R(pe, null, je(g.swipes, (b) => (T(), R("div", {
                key: b.id,
                class: Ee(["ttpr-swipe-item", {
                  "is-selected": o(b),
                  "is-compare-base": u(b) === "base",
                  "is-compare-target": u(b) === "target"
                }]),
                role: "button",
                tabindex: "0",
                onClick: (p) => v(b),
                onKeydown: [
                  jn(Zt((p) => v(b), ["self", "prevent"]), ["enter"]),
                  jn(Zt((p) => v(b), ["self", "prevent"]), ["space"])
                ]
              }, [
                c("div", UT, [
                  c("span", BT, h(f(n)("versions.swipe", { n: b.swipeIndex })), 1),
                  b.isActiveSwipe ? (T(), R("span", HT, h(f(n)("versions.activeSwipe")), 1)) : se("", !0),
                  c("span", zT, h(f(Co)(b.stateId, 6)), 1)
                ]),
                c("div", KT, [
                  c("span", {
                    class: Ee(["ttpr-change-tag", { "has-changes": b.changeCount > 0 }])
                  }, h(b.changeCount > 0 ? f(n)("versions.changes", { n: b.changeCount }) : f(n)("versions.noChanges")), 3),
                  b.baseStateId ? (T(), R("button", {
                    key: 0,
                    type: "button",
                    class: "ttpr-compare-quick",
                    disabled: s.value === b.id,
                    onClick: Zt((p) => m(b), ["stop"]),
                    onKeydown: L[1] || (L[1] = jn(Zt(() => {
                    }, ["stop"]), ["enter"]))
                  }, [
                    me(Te, {
                      name: "diff",
                      size: 11
                    }),
                    c("span", null, h(f(n)("reader.modeDiff")), 1)
                  ], 40, qT)) : se("", !0)
                ])
              ], 42, FT))), 128))
            ])) : se("", !0)
          ])) : se("", !0)
        ]))), 128)),
        c("div", WT, [
          e.controller.hasMoreHistory.value ? (T(), R("button", {
            key: 0,
            type: "button",
            class: "ttpr-btn ttpr-btn-block",
            disabled: e.controller.loadingEarlier.value,
            onClick: L[2] || (L[2] = (g) => e.controller.loadEarlierFloors())
          }, h(e.controller.loadingEarlier.value ? f(n)("versions.loadingEarlier") : f(n)("versions.loadEarlier")), 9, VT)) : e.controller.floors.value.length > 0 ? (T(), R("div", jT, h(f(n)("versions.allLoaded")), 1)) : se("", !0)
        ])
      ])
    ]));
  }
}), YT = ["aria-label"], QT = { class: "ttpr-header" }, XT = { class: "ttpr-header-left" }, JT = ["title"], ZT = {
  class: "ttpr-brand-mark",
  "aria-hidden": "true"
}, eC = { class: "ttpr-breadcrumb" }, tC = { class: "ttpr-brand-name" }, nC = { class: "ttpr-crumb-file" }, rC = { class: "ttpr-crumb-floor" }, sC = ["title"], lC = ["title"], aC = { class: "ttpr-mono" }, iC = {
  key: 0,
  class: "ttpr-popover ttpr-meta-popover"
}, oC = { class: "ttpr-popover-title" }, cC = { class: "ttpr-meta-dl" }, uC = { class: "ttpr-mono" }, dC = { class: "ttpr-mono" }, fC = { class: "ttpr-mono" }, pC = { class: "ttpr-header-center" }, hC = { class: "ttpr-segmented" }, mC = { class: "ttpr-header-right" }, gC = ["title"], vC = { class: "ttpr-appearance-label" }, bC = ["title", "disabled"], yC = ["title"], wC = {
  key: 0,
  class: "ttpr-banner is-running"
}, xC = {
  key: 1,
  class: "ttpr-banner is-new"
}, kC = { class: "ttpr-banner-actions" }, _C = {
  key: 2,
  class: "ttpr-banner is-error",
  role: "alert"
}, SC = { class: "ttpr-banner-actions" }, TC = ["disabled"], CC = {
  key: 3,
  class: "ttpr-mobile-tabs"
}, EC = { class: "ttpr-body" }, RC = {
  key: 1,
  class: "ttpr-empty-state"
}, IC = {
  key: 2,
  class: "ttpr-empty-state"
}, MC = {
  key: 3,
  class: "ttpr-empty-state"
}, AC = {
  key: 4,
  class: "ttpr-empty-state ttpr-error-text"
}, LC = {
  key: 5,
  class: "ttpr-empty-state"
}, $C = { class: "ttpr-empty-title" }, PC = { class: "ttpr-dim ttpr-empty-sub" }, OC = {
  key: 0,
  class: "ttpr-dim ttpr-small-text"
}, DC = ["disabled"], NC = ["data-mobile-tab"], FC = { class: "ttpr-content-pane" }, UC = { class: "ttpr-footer" }, BC = { class: "ttpr-dim" }, HC = {
  key: 0,
  class: "ttpr-toast"
}, zC = /* @__PURE__ */ xt({
  __name: "ReaderModal",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = Ct(), r = yr(Tl, null), s = /* @__PURE__ */ ce("reader"), l = /* @__PURE__ */ ce(!1), a = /* @__PURE__ */ ce(!1), i = /* @__PURE__ */ ce(!1), o = /* @__PURE__ */ ce(!1), u = /* @__PURE__ */ ce(null), d = /* @__PURE__ */ ce(null), v = /* @__PURE__ */ ce(null), m = /* @__PURE__ */ ce(null);
    let x = null;
    const y = ye(() => t.controller.selectedVersion.value), C = ye(
      () => xl.find((re) => re.id === t.settings.state.theme) ?? xl[0]
    ), L = ye(
      () => n(`appearance.theme.${C.value.id}`)
    ), g = ye(() => {
      const re = t.controller.selectedFilePath.value;
      return re ? re.startsWith("persist/") ? re.slice(8) : re : "";
    }), b = ye(() => t.controller.floors.value.length === 0 ? null : t.controller.refreshError?.value || t.controller.globalError.value || null), p = ye(
      () => i.value ? null : b.value
    );
    Kt(
      [b, () => t.controller.loading.value],
      ([re, de]) => {
        (de || re !== null) && (i.value = !1);
      }
    ), Kt(
      () => t.controller.floors.value.length,
      (re) => {
        re > 0 && (o.value = !1);
      }
    );
    function _(re) {
      const de = [
        "button:not([disabled])",
        "[href]",
        "input:not([disabled])",
        "select:not([disabled])",
        "textarea:not([disabled])",
        '[tabindex]:not([tabindex="-1"])'
      ].join(",");
      return Array.from(re.querySelectorAll(de)).filter(
        (G) => !G.hasAttribute("hidden") && G.getAttribute("aria-hidden") !== "true"
      );
    }
    function S() {
      const re = u.value;
      re && (re.contains(document.activeElement) || re.focus({ preventScroll: !0 }));
    }
    Kt(
      () => t.controller.isOpen.value,
      (re, de) => {
        if (re) {
          const G = document.activeElement;
          G instanceof HTMLElement && (!u.value || !u.value.contains(G)) && (x = G);
        } else
          l.value = !1, a.value = !1, o.value = !1, de && (k(), s.value = "reader");
      }
    ), Kt(
      () => t.controller.isOpen.value,
      (re) => {
        if (re)
          S();
        else {
          const de = x;
          x = null, de && de.isConnected && de.focus({ preventScroll: !0 });
        }
      },
      { flush: "post" }
    );
    function k() {
      s.value === "recall" && m.value?.flushDrafts();
    }
    function A() {
      k(), t.controller.close();
    }
    function E(re) {
      k(), s.value = "reader", t.controller.setViewMode(re);
    }
    function I() {
      r && (s.value = "recall", a.value = !1);
    }
    function z() {
      if (s.value === "recall" && r) {
        k(), r.refreshIndexStats();
        return;
      }
      t.controller.refresh({ force: !0 });
    }
    function K() {
      r && (s.value = "recall", a.value = !1, t.controller.isOpen.value || t.controller.open());
    }
    function j() {
      t.settings.update({ focusMode: !t.settings.state.focusMode });
    }
    function $() {
      l.value = !l.value, l.value && (a.value = !1);
    }
    function U() {
      a.value = !a.value, a.value && (l.value = !1);
    }
    async function Z() {
      o.value = !0, await t.controller.loadEarlierFloors();
    }
    function ne(re) {
      if (t.controller.isOpen.value) {
        if (re.key === "Escape") {
          re.preventDefault(), re.stopPropagation(), re.stopImmediatePropagation?.(), l.value ? l.value = !1 : a.value ? a.value = !1 : A();
          return;
        }
        if (re.key === "Tab" && u.value) {
          const de = _(u.value);
          if (de.length === 0) {
            re.preventDefault(), u.value.focus({ preventScroll: !0 });
            return;
          }
          const G = de[0], W = de[de.length - 1], O = document.activeElement;
          re.shiftKey ? (!O || O === G || O === u.value || !u.value.contains(O)) && (re.preventDefault(), W.focus({ preventScroll: !0 })) : (!O || O === W || !u.value.contains(O)) && (re.preventDefault(), G.focus({ preventScroll: !0 }));
        }
      }
    }
    function ge(re) {
      const de = re.target;
      l.value && d.value && de && !d.value.contains(de) && (l.value = !1), a.value && v.value && de && !v.value.contains(de) && (a.value = !1);
    }
    return _s(() => {
      if (window.addEventListener("keydown", ne, !0), window.addEventListener("ttpr:open-recall-console", K), document.addEventListener("pointerdown", ge), t.controller.isOpen.value) {
        const re = document.activeElement;
        re instanceof HTMLElement && (!u.value || !u.value.contains(re)) && (x = re), S();
      }
    }), Ss(() => {
      window.removeEventListener("keydown", ne, !0), window.removeEventListener("ttpr:open-recall-console", K), document.removeEventListener("pointerdown", ge), x = null;
    }), (re, de) => e.controller.isOpen.value ? (T(), R("div", {
      key: 0,
      class: "ttpr-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": f(n)("app.title"),
      onClick: Zt(A, ["self"])
    }, [
      c("div", {
        ref_key: "modalEl",
        ref: u,
        class: "ttpr-modal",
        tabindex: "-1"
      }, [
        c("header", QT, [
          c("div", XT, [
            s.value === "reader" && e.controller.floors.value.length > 0 ? (T(), R("button", {
              key: 0,
              type: "button",
              class: Ee(["ttpr-ghost-icon-btn ttpr-focus-toggle", { "is-active": e.settings.state.focusMode }]),
              title: e.settings.state.focusMode ? f(n)("appearance.focusExit") : f(n)("appearance.focusEnter"),
              onClick: j
            }, [
              me(Te, {
                name: "panel-left",
                size: 16
              })
            ], 10, JT)) : se("", !0),
            c("span", ZT, [
              me(Te, {
                name: s.value === "recall" ? "sparkles" : "book",
                size: 16
              }, null, 8, ["name"])
            ]),
            c("div", eC, [
              c("span", tC, h(f(n)("app.title")), 1),
              s.value === "recall" ? (T(), R(pe, { key: 0 }, [
                de[12] || (de[12] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                c("span", nC, h(f(n)("recall.navTab")), 1)
              ], 64)) : y.value ? (T(), R(pe, { key: 1 }, [
                de[14] || (de[14] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                c("span", rC, h(f(n)("versions.floor", { n: y.value.messageIndex })), 1),
                g.value ? (T(), R(pe, { key: 0 }, [
                  de[13] || (de[13] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                  c("span", {
                    class: "ttpr-crumb-file",
                    title: e.controller.selectedFilePath.value ?? ""
                  }, h(g.value), 9, sC)
                ], 64)) : se("", !0)
              ], 64)) : se("", !0)
            ]),
            s.value === "reader" && y.value ? (T(), R("div", {
              key: 1,
              ref_key: "metaWrapEl",
              ref: v,
              class: "ttpr-popover-anchor"
            }, [
              c("button", {
                type: "button",
                class: Ee(["ttpr-meta-trigger", { "is-active": a.value }]),
                title: f(n)("appearance.metaDetails"),
                onClick: U
              }, [
                me(Te, {
                  name: "info",
                  size: 13
                }),
                c("span", aC, h(f(Co)(y.value.stateId, 7)), 1)
              ], 10, lC),
              a.value ? (T(), R("div", iC, [
                c("div", oC, h(f(n)("appearance.metaDetails")), 1),
                c("dl", cC, [
                  c("dt", null, h(f(n)("versions.floor", { n: y.value.messageIndex })), 1),
                  c("dd", null, h(f(n)("versions.swipe", { n: y.value.swipeIndex })), 1),
                  c("dt", null, h(f(n)("meta.stateId")), 1),
                  c("dd", uC, h(y.value.stateId), 1),
                  c("dt", null, h(f(n)("meta.baseId")), 1),
                  c("dd", dC, h(y.value.baseStateId ?? f(n)("meta.rootState")), 1),
                  c("dt", null, h(f(n)("meta.runId")), 1),
                  c("dd", fC, h(y.value.runId), 1),
                  c("dt", null, h(f(n)("meta.changeCount")), 1),
                  c("dd", null, h(y.value.changeCount), 1)
                ])
              ])) : se("", !0)
            ], 512)) : se("", !0)
          ]),
          c("div", pC, [
            c("div", hC, [
              c("button", {
                type: "button",
                class: Ee(["ttpr-seg-btn", { "is-active": s.value === "reader" && e.controller.viewMode.value === "rendered" }]),
                onClick: de[0] || (de[0] = (G) => E("rendered"))
              }, [
                me(Te, {
                  name: "eye",
                  size: 13
                }),
                c("span", null, h(f(n)("reader.modeRendered")), 1)
              ], 2),
              c("button", {
                type: "button",
                class: Ee(["ttpr-seg-btn", { "is-active": s.value === "reader" && e.controller.viewMode.value === "raw" }]),
                onClick: de[1] || (de[1] = (G) => E("raw"))
              }, [
                me(Te, {
                  name: "code",
                  size: 13
                }),
                c("span", null, h(f(n)("reader.modeRaw")), 1)
              ], 2),
              c("button", {
                type: "button",
                class: Ee(["ttpr-seg-btn", { "is-active": s.value === "reader" && e.controller.viewMode.value === "diff" }]),
                onClick: de[2] || (de[2] = (G) => E("diff"))
              }, [
                me(Te, {
                  name: "diff",
                  size: 13
                }),
                c("span", null, h(f(n)("reader.modeDiff")), 1)
              ], 2),
              f(r) ? (T(), R("button", {
                key: 0,
                type: "button",
                class: Ee(["ttpr-seg-btn ttpr-seg-recall-btn", { "is-active": s.value === "recall" }]),
                onClick: I
              }, [
                me(Te, {
                  name: "sparkles",
                  size: 13
                }),
                c("span", null, h(f(n)("recall.navTab")), 1)
              ], 2)) : se("", !0)
            ])
          ]),
          c("div", mC, [
            c("div", {
              ref_key: "appearanceWrapEl",
              ref: d,
              class: "ttpr-popover-anchor"
            }, [
              c("button", {
                type: "button",
                class: Ee(["ttpr-appearance-btn", { "is-active": l.value }]),
                title: f(n)("appearance.title"),
                onClick: $
              }, [
                c("span", {
                  class: "ttpr-theme-dot",
                  style: $t({
                    background: C.value.swatches.canvas,
                    borderColor: C.value.swatches.accent
                  })
                }, null, 4),
                c("span", vC, h(L.value), 1),
                me(Te, {
                  name: "chevron-down",
                  size: 12
                })
              ], 10, gC),
              l.value ? (T(), Gt(Yg, {
                key: 0,
                settings: e.settings,
                onClose: de[3] || (de[3] = (G) => l.value = !1)
              }, null, 8, ["settings"])) : se("", !0)
            ], 512),
            c("button", {
              type: "button",
              class: Ee(["ttpr-ghost-icon-btn", {
                "is-spinning": s.value === "recall" && f(r) ? f(r).indexStatsLoading.value : e.controller.loading.value
              }]),
              title: f(n)("app.refresh"),
              disabled: s.value === "recall" && f(r) ? f(r).indexStatsLoading.value : e.controller.loading.value,
              onClick: z
            }, [
              me(Te, {
                name: "refresh",
                size: 15
              })
            ], 10, bC),
            c("button", {
              type: "button",
              class: "ttpr-ghost-icon-btn",
              title: f(n)("app.close"),
              onClick: A
            }, [
              me(Te, {
                name: "close",
                size: 16
              })
            ], 8, yC)
          ])
        ]),
        e.controller.isAgentRunning.value ? (T(), R("div", wC, [
          de[15] || (de[15] = c("span", { class: "ttpr-pulse-dot" }, null, -1)),
          c("span", null, h(f(n)("app.runningBanner")), 1)
        ])) : se("", !0),
        e.controller.hasNewVersionNotice.value ? (T(), R("div", xC, [
          c("span", null, h(f(n)("app.newVersionBanner")), 1),
          c("div", kC, [
            c("button", {
              type: "button",
              class: "ttpr-chip-btn is-accent",
              onClick: de[4] || (de[4] = (G) => e.controller.switchToLatestVersion())
            }, h(f(n)("app.switchToLatest")), 1),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: de[5] || (de[5] = (G) => e.controller.dismissNewVersionNotice())
            }, h(f(n)("app.dismiss")), 1)
          ])
        ])) : se("", !0),
        p.value ? (T(), R("div", _C, [
          c("span", null, h(f(n)("app.refreshFailed", { message: p.value })), 1),
          c("div", SC, [
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              disabled: e.controller.loading.value,
              onClick: de[6] || (de[6] = (G) => e.controller.refresh({ force: !0 }))
            }, h(f(n)("app.refresh")), 9, TC),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: de[7] || (de[7] = (G) => i.value = !0)
            }, h(f(n)("app.dismiss")), 1)
          ])
        ])) : se("", !0),
        s.value === "reader" && e.controller.floors.value.length > 0 ? (T(), R("nav", CC, [
          c("button", {
            type: "button",
            class: Ee(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "versions" }]),
            onClick: de[8] || (de[8] = (G) => e.controller.mobileTab.value = "versions")
          }, h(f(n)("mobile.tabVersions")) + " (" + h(e.controller.floors.value.length) + ") ", 3),
          c("button", {
            type: "button",
            class: Ee(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "files" }]),
            onClick: de[9] || (de[9] = (G) => e.controller.mobileTab.value = "files")
          }, h(f(n)("mobile.tabFiles")), 3),
          c("button", {
            type: "button",
            class: Ee(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "content" }]),
            onClick: de[10] || (de[10] = (G) => e.controller.mobileTab.value = "content")
          }, h(f(n)("mobile.tabContent")), 3)
        ])) : se("", !0),
        c("div", EC, [
          s.value === "recall" && f(r) ? (T(), Gt(mT, {
            key: 0,
            ref_key: "recallConsoleRef",
            ref: m,
            "recall-ui": f(r)
          }, null, 8, ["recall-ui"])) : e.controller.hostAvailable.value ? !e.controller.hasChat.value && !e.controller.loading.value ? (T(), R("div", IC, h(f(n)("app.noChat")), 1)) : e.controller.loading.value && e.controller.floors.value.length === 0 ? (T(), R("div", MC, h(f(n)("app.loading")), 1)) : e.controller.globalError.value && e.controller.floors.value.length === 0 ? (T(), R("div", AC, [
            c("p", null, h(e.controller.globalError.value), 1),
            c("button", {
              type: "button",
              class: "ttpr-btn",
              onClick: de[11] || (de[11] = (G) => e.controller.refresh({ force: !0 }))
            }, h(f(n)("app.refresh")), 1)
          ])) : e.controller.floors.value.length === 0 ? (T(), R("div", LC, [
            me(Te, {
              name: "book",
              size: 28,
              class: "ttpr-empty-icon"
            }),
            c("p", $C, h(f(n)("app.emptyVersions")), 1),
            c("p", PC, h(f(n)("app.emptyVersionsHint")), 1),
            o.value && !e.controller.hasMoreHistory.value && !e.controller.loadingEarlier.value ? (T(), R("p", OC, h(f(n)("reader.loadEarlierEmpty")), 1)) : se("", !0),
            e.controller.hasMoreHistory.value ? (T(), R("button", {
              key: 1,
              type: "button",
              class: "ttpr-btn ttpr-empty-load-btn",
              disabled: e.controller.loadingEarlier.value,
              onClick: Z
            }, h(e.controller.loadingEarlier.value ? f(n)("versions.loadingEarlier") : f(n)("versions.loadEarlier")), 9, DC)) : se("", !0)
          ])) : (T(), R("div", {
            key: 6,
            class: Ee(["ttpr-workspace", { "is-focus": e.settings.state.focusMode }]),
            "data-mobile-tab": e.controller.mobileTab.value
          }, [
            me(GT, { controller: e.controller }, null, 8, ["controller"]),
            me(Py, { controller: e.controller }, null, 8, ["controller"]),
            c("main", FC, [
              e.controller.viewMode.value === "diff" ? (T(), Gt(cb, {
                key: 0,
                controller: e.controller
              }, null, 8, ["controller"])) : (T(), Gt(pw, {
                key: 1,
                controller: e.controller,
                settings: e.settings
              }, null, 8, ["controller", "settings"]))
            ])
          ], 10, NC)) : (T(), R("div", RC, h(f(n)("app.noHost")), 1))
        ]),
        c("footer", UC, [
          c("span", BC, h(f(n)("app.pruneHint")), 1),
          e.controller.toastMessage.value ? (T(), R("span", HC, h(e.controller.toastMessage.value), 1)) : se("", !0)
        ])
      ], 512)
    ], 8, YT)) : se("", !0);
  }
}), KC = ["data-ttpr-theme", "data-ttpr-font", "data-ttpr-width"], qC = /* @__PURE__ */ xt({
  __name: "App",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, n = ye(() => ({
      "--ttpr-reading-size": `${t.settings.state.fontSize}px`
    }));
    return (r, s) => (T(), R("div", {
      class: "ttpr-theme-scope",
      "data-ttpr-theme": e.settings.state.theme,
      "data-ttpr-font": e.settings.state.fontPairing,
      "data-ttpr-width": e.settings.state.readingWidth,
      style: $t(n.value)
    }, [
      me(Wm, {
        controller: e.controller,
        settings: e.settings,
        host: e.host
      }, null, 8, ["controller", "settings", "host"]),
      me(zC, {
        controller: e.controller,
        settings: e.settings
      }, null, 8, ["controller", "settings"])
    ], 12, KC));
  }
}), WC = { class: "ttpr-settings-card inline-drawer" }, VC = { class: "inline-drawer-content ttpr-settings-body" }, jC = { class: "ttpr-setting-row" }, GC = { class: "ttpr-setting-field" }, YC = ["value"], QC = ["value"], XC = { class: "ttpr-setting-field" }, JC = ["value"], ZC = { value: "theme" }, eE = { value: "editorial" }, tE = { value: "serif" }, nE = { value: "sans" }, rE = { value: "system" }, sE = { value: "host" }, lE = { class: "ttpr-setting-check" }, aE = ["checked"], iE = { class: "ttpr-setting-hint" }, oE = { class: "ttpr-setting-row" }, cE = { class: "ttpr-setting-field" }, uE = ["value"], dE = { value: "gfm" }, fE = { value: "legacy" }, pE = { class: "ttpr-setting-hint" }, hE = { class: "ttpr-setting-field" }, mE = ["value"], gE = { value: "unified" }, vE = { value: "split" }, bE = { class: "ttpr-setting-field" }, yE = ["value"], wE = {
  key: 0,
  class: "ttpr-recall-settings-section"
}, xE = { class: "ttpr-recall-panel-head" }, kE = { class: "ttpr-recall-panel-title" }, _E = { class: "ttpr-setting-check" }, SE = ["checked"], TE = { class: "ttpr-setting-hint ttpr-recall-panel-coverage" }, CE = {
  key: 0,
  class: "ttpr-setting-hint ttpr-recall-panel-error",
  role: "alert"
}, EE = ["disabled"], RE = { class: "ttpr-setting-row" }, IE = { class: "ttpr-setting-hint" }, ME = { class: "ttpr-setting-hint ttpr-setting-storage-note" }, AE = /* @__PURE__ */ xt({
  __name: "ExtensionSettingsPanel",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = Ct(), r = yr(Tl, null), s = /* @__PURE__ */ ce(!1), l = /* @__PURE__ */ ce(!1), a = ye(() => {
      const g = r?.indexStats.value;
      return g ? n("recall.panelIndexSummary", {
        indexed: g.indexedUnique,
        total: g.uniqueEntries
      }) : n("recall.panelIndexEmpty");
    });
    function i(g) {
      if (!r) return;
      const b = g.target.checked;
      r.updateSettings({ enabled: b });
    }
    function o() {
      r && r.openConsole();
    }
    async function u() {
      if (!(!r || l.value)) {
        l.value = !0;
        try {
          await r.retrySaveSettings();
        } finally {
          l.value = !1;
        }
      }
    }
    function d(g) {
      return n(`appearance.theme.${g}`);
    }
    function v(g) {
      const b = g.target.checked;
      t.settings.update({ showFloatingBubble: b });
    }
    function m(g) {
      const b = g.target.value;
      t.settings.update({ theme: b });
    }
    function x(g) {
      const b = g.target.value;
      t.settings.update({ fontPairing: b });
    }
    function y(g) {
      const b = g.target.value;
      t.settings.update({ markdownRenderer: b });
    }
    function C(g) {
      const b = g.target.value;
      t.controller.setDiffLayout(b);
    }
    function L(g) {
      const b = Number(g.target.value);
      Number.isFinite(b) && (t.settings.update({ defaultFloorLimit: b }), (t.controller.isOpen.value || t.controller.floors.value.length > 0) && t.controller.refresh({ resetWindow: !0 }));
    }
    return (g, b) => (T(), R("div", WC, [
      c("div", {
        class: "inline-drawer-toggle inline-drawer-header ttpr-settings-header",
        role: "button",
        tabindex: "0",
        onClick: b[0] || (b[0] = (p) => s.value = !s.value),
        onKeydown: b[1] || (b[1] = jn(Zt((p) => s.value = !s.value, ["prevent"]), ["enter"]))
      }, [
        c("b", null, h(f(n)("settings.title")), 1),
        c("div", {
          class: Ee(["inline-drawer-icon fa-solid interactable", s.value ? "fa-circle-chevron-up up" : "fa-circle-chevron-down down"])
        }, null, 2)
      ], 32),
      Lt(c("div", VC, [
        c("div", jC, [
          c("button", {
            type: "button",
            class: "menu_button ttpr-settings-open-btn",
            onClick: b[2] || (b[2] = (p) => e.controller.open())
          }, h(f(n)("settings.openReader")), 1)
        ]),
        c("div", GC, [
          c("label", null, h(f(n)("appearance.themes")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.theme,
            onChange: m
          }, [
            (T(!0), R(pe, null, je(f(xl), (p) => (T(), R("option", {
              key: p.id,
              value: p.id
            }, h(d(p.id)), 9, QC))), 128))
          ], 40, YC)
        ]),
        c("div", XC, [
          c("label", null, h(f(n)("appearance.fontPairing")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.fontPairing,
            onChange: x
          }, [
            c("option", ZC, h(f(n)("appearance.font.theme")), 1),
            c("option", eE, h(f(n)("appearance.font.editorial")), 1),
            c("option", tE, h(f(n)("appearance.font.serif")), 1),
            c("option", nE, h(f(n)("appearance.font.sans")), 1),
            c("option", rE, h(f(n)("appearance.font.system")), 1),
            c("option", sE, h(f(n)("appearance.font.host")), 1)
          ], 40, JC)
        ]),
        c("label", lE, [
          c("input", {
            type: "checkbox",
            checked: e.settings.state.showFloatingBubble,
            onChange: v
          }, null, 40, aE),
          c("span", null, h(f(n)("settings.showBubble")), 1)
        ]),
        c("div", iE, h(f(n)("settings.showBubbleHint")), 1),
        c("div", oE, [
          c("button", {
            type: "button",
            class: "menu_button ttpr-settings-secondary-btn",
            onClick: b[3] || (b[3] = (p) => e.settings.resetBubblePosition())
          }, h(f(n)("settings.resetBubblePos")), 1)
        ]),
        c("div", cE, [
          c("label", null, h(f(n)("settings.renderer")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.markdownRenderer,
            onChange: y
          }, [
            c("option", dE, h(f(n)("settings.rendererGfm")), 1),
            c("option", fE, h(f(n)("settings.rendererLegacy")), 1)
          ], 40, uE),
          c("div", pE, h(f(n)("settings.rendererHint")), 1)
        ]),
        c("div", hE, [
          c("label", null, h(f(n)("settings.defaultDiffLayout")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.defaultDiffLayout,
            onChange: C
          }, [
            c("option", gE, h(f(n)("diff.unified")), 1),
            c("option", vE, h(f(n)("diff.split")), 1)
          ], 40, mE)
        ]),
        c("div", bE, [
          c("label", null, h(f(n)("settings.defaultFloors")), 1),
          c("input", {
            type: "number",
            class: "text_pole",
            min: "5",
            max: "50",
            value: e.settings.state.defaultFloorLimit,
            onChange: L
          }, null, 40, yE)
        ]),
        f(r) ? (T(), R("div", wE, [
          c("div", xE, [
            c("strong", kE, h(f(n)("recall.panelTitle")), 1),
            c("span", {
              class: Ee(["ttpr-recall-panel-badge", f(r).toolRegistered.value ? "is-ready" : "is-off"])
            }, h(f(r).toolRegistered.value ? f(n)("recall.panelToolReady") : f(n)("recall.panelToolOff")), 3)
          ]),
          c("label", _E, [
            c("input", {
              type: "checkbox",
              class: "ttpr-recall-master-toggle",
              checked: f(r).settings.enabled,
              onChange: i
            }, null, 40, SE),
            c("span", null, h(f(n)("recall.panelEnable")), 1)
          ]),
          c("div", TE, h(a.value), 1),
          f(r).settingsSaveError.value ? (T(), R("div", CE, [
            c("span", null, h(f(n)("recall.settingsSaveError", { message: f(r).settingsSaveError.value })), 1),
            c("button", {
              type: "button",
              class: "menu_button ttpr-recall-panel-retry-btn",
              disabled: l.value,
              onClick: u
            }, h(l.value ? f(n)("recall.settingsRetryingSave") : f(n)("recall.settingsRetrySave")), 9, EE)
          ])) : se("", !0),
          c("div", RE, [
            c("button", {
              type: "button",
              class: "menu_button ttpr-settings-open-btn ttpr-settings-recall-btn",
              onClick: o
            }, h(f(n)("recall.openConsole")), 1)
          ]),
          c("div", IE, h(f(n)("recall.panelHint")), 1)
        ])) : se("", !0),
        c("div", ME, h(f(n)("settings.storageHint")), 1)
      ], 512), [
        [dm, s.value]
      ])
    ]));
  }
});
/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */
function Jc(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function LE(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
  if (n != null) {
    var r, s, l, a, i = [], o = !0, u = !1;
    try {
      if (l = (n = n.call(e)).next, t !== 0) for (; !(o = (r = l.call(n)).done) && (i.push(r.value), i.length !== t); o = !0) ;
    } catch (d) {
      u = !0, s = d;
    } finally {
      try {
        if (!o && n.return != null && (a = n.return(), Object(a) !== a)) return;
      } finally {
        if (u) throw s;
      }
    }
    return i;
  }
}
function $E() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function PE(e, t) {
  return LE(e, t) || OE(e, t) || $E();
}
function OE(e, t) {
  if (e) {
    if (typeof e == "string") return Jc(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Jc(e, t) : void 0;
  }
}
const Nf = Object.entries, DE = Object.keys, Zc = Object.setPrototypeOf, NE = Object.isFrozen, Ff = Object.getPrototypeOf, Uf = Object.getOwnPropertyDescriptor;
let yt = Object.freeze, ft = Object.seal, hr = Object.create, Bf = typeof Reflect < "u" && Reflect, xa = Bf.apply, eo = Bf.construct;
yt || (yt = function(t) {
  return t;
});
ft || (ft = function(t) {
  return t;
});
xa || (xa = function(t, n) {
  for (var r = arguments.length, s = new Array(r > 2 ? r - 2 : 0), l = 2; l < r; l++) s[l - 2] = arguments[l];
  return t.apply(n, s);
});
eo || (eo = function(t) {
  for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), s = 1; s < n; s++) r[s - 1] = arguments[s];
  return new t(...r);
});
const Bt = at(Array.prototype.forEach), FE = at(Array.prototype.lastIndexOf), eu = at(Array.prototype.pop), Hs = at(Array.prototype.push), tu = at(Array.prototype.slice), UE = at(Array.prototype.splice), ms = Array.isArray, gi = qo(Set), vi = at(Set.prototype.add), zs = at(Set.prototype.has), BE = at(Set.prototype.delete), HE = qo(Map), nu = at(Map.prototype.get), ru = at(Map.prototype.set), zn = at(String.prototype.toLowerCase), bi = at(String.prototype.toString), zE = at(String.prototype.match), Ks = at(String.prototype.replace), yi = at(String.prototype.indexOf), KE = at(String.prototype.trim), qE = at(Number.prototype.toString), WE = at(Boolean.prototype.toString), su = typeof BigInt > "u" ? null : at(BigInt.prototype.toString), lu = typeof Symbol > "u" ? null : at(Symbol.prototype.toString), At = at(Object.prototype.hasOwnProperty), qs = at(Object.prototype.toString), VE = RegExp.prototype.test, ht = function(t, n) {
  return t instanceof RegExp && (t.lastIndex = 0), xa(VE, t, [n]);
}, _n = qo(TypeError);
function at(e) {
  return function(t) {
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), s = 1; s < n; s++) r[s - 1] = arguments[s];
    return xa(e, t, r);
  };
}
function qo(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return eo(e, n);
  };
}
function Ye(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : zn;
  if (Zc && Zc(e, null), !ms(t)) return e;
  let r = t.length;
  for (; r--; ) {
    let s = t[r];
    if (typeof s == "string") {
      const l = n(s);
      l !== s && (NE(t) || (t[r] = l), s = l);
    }
    e[s] = !0;
  }
  return e;
}
function jE(e) {
  for (let t = 0; t < e.length; t++) At(e, t) || (e[t] = null);
  return e;
}
function ka(e) {
  const t = hr(null);
  for (const r of Nf(e)) {
    var n = PE(r, 2);
    const s = n[0], l = n[1];
    At(e, s) && (ms(l) ? t[s] = jE(l) : l && typeof l == "object" && l.constructor === Object ? t[s] = ka(l) : t[s] = l);
  }
  return t;
}
function Zs(e) {
  const t = hr(null), n = DE(e);
  let r = n.length;
  for (; r--; ) t[n[r]] = e[n[r]];
  return t;
}
function GE(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return qE(e);
    case "boolean":
      return WE(e);
    case "bigint":
      return su ? su(e) : "0";
    case "symbol":
      return lu ? lu(e) : "Symbol()";
    case "undefined":
      return qs(e);
    case "function":
    case "object": {
      if (e === null) return qs(e);
      const t = e, n = on(t, "toString");
      if (typeof n == "function") {
        const r = n(t);
        return typeof r == "string" ? r : qs(r);
      }
      return qs(e);
    }
    default:
      return qs(e);
  }
}
function on(e, t) {
  for (; e !== null; ) {
    const r = Uf(e, t);
    if (r) {
      if (r.get) return at(r.get);
      if (typeof r.value == "function") return at(r.value);
    }
    e = Ff(e);
  }
  function n() {
    return null;
  }
  return n;
}
function YE(e, t) {
  for (; e !== null; ) {
    const n = Uf(e, t);
    if (n) return n.get ? at(n.get) : null;
    e = Ff(e);
  }
  return null;
}
function QE(e) {
  if (!e) return !1;
  try {
    return ht(e, ""), !0;
  } catch {
    return !1;
  }
}
const au = yt([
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
]), wi = yt([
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
]), xi = yt([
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
]), XE = yt([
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
]), ki = yt([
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
]), JE = yt([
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
]), iu = yt(["#text"]), ou = yt([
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
]), _i = yt([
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
]), cu = yt([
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
]), Gl = yt([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), ZE = ft(/{{[\w\W]*|^[\w\W]*}}/g), eR = ft(/<%[\w\W]*|^[\w\W]*%>/g), tR = ft(/\${[\w\W]*/g), uu = ft(/{{|}}|\${|<%|%>/), nR = ft(/[^\t\n\f\r ]/), du = ft(/\u0000/g), rR = ft(/^data-[\-\w.\u00B7-\uFFFF]+$/), sR = ft(/^aria-[\-\w]+$/), fu = ft(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), lR = ft(/^(?:\w+script|data):/i), aR = ft(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), iR = ft(/^html$/i), oR = ft(/^[a-z][.\w]*(-[.\w]+)+$/i), Si = ft(/<[/\w!]/g), cR = ft(/<[/\w]/g), uR = ft(/<[/\w]|^-?>|--!?>|<!-$/g), dR = ft(/<\/no(script|embed|frames)/i), pu = ft(/\/>/i), fR = ft(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), pR = ft(/^[\r\n\t ]+/), st = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, hR = yt(Ye({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), mR = yt(Ye({}, ["textarea", "title"])), gR = yt(Ye({}, [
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
])), vR = function() {
  return typeof window > "u" ? null : window;
}, bR = function(t, n) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let r = null;
  const s = "data-tt-policy-suffix";
  n && n.hasAttribute(s) && (r = n.getAttribute(s));
  const l = "dompurify" + (r ? "#" + r : "");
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
}, hu = function() {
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
}, cr = function(t, n, r, s) {
  return At(t, n) && ms(t[n]) ? Ye(s.base ? Zs(s.base) : {}, t[n], s.transform) : r;
}, Ti = function(t, n, r) {
  const s = At(t, n) ? t[n] : void 0;
  return s && typeof s == "object" ? ka(s) : r;
};
function Hf() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : vR();
  const t = (be) => Hf(be);
  if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== st.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const r = n, s = r.currentScript, l = e.HTMLTemplateElement, a = e.Node, i = e.Element, o = e.NodeFilter, u = e.DOMParser, d = e.MutationObserver, v = e.trustedTypes, m = i.prototype, x = on(m, "remove"), y = on(m, "removeChild"), C = on(m, "removeAttributeNode"), L = on(m, "nextSibling"), g = on(m, "childNodes"), b = on(m, "parentNode"), p = on(m, "shadowRoot"), _ = on(m, "attributes"), S = a && a.prototype ? on(a.prototype, "nodeType") : null, k = a && a.prototype ? on(a.prototype, "nodeName") : null, A = a && a.prototype ? on(a.prototype, "ownerDocument") : null, E = function(w) {
    return S ? S(w) : w.nodeType;
  }, I = function(w) {
    return k ? k(w) : w.nodeName;
  }, z = YE(m, "namespaceURI"), K = function(w) {
    return z ? z(w) : w.namespaceURI;
  }, j = function(w) {
    return E(w) === st.element ? _(w) : null;
  };
  if (typeof l == "function") {
    const be = n.createElement("template");
    be.content && be.content.ownerDocument && (n = be.content.ownerDocument);
  }
  let $, U = "", Z, ne = !1, ge = 0;
  const re = function() {
    if (ge > 0) throw _n('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, de = function(w) {
    re(), ge++;
    try {
      return $.createHTML(w);
    } finally {
      ge--;
    }
  }, G = function(w) {
    return $ && Dt ? de(w) : w;
  }, W = function(w) {
    re(), ge++;
    try {
      return $.createScriptURL(w);
    } finally {
      ge--;
    }
  }, O = function() {
    return ne || (Z = bR(v, s), ne = !0), Z;
  }, ee = n, Re = ee.implementation, Ae = ee.createNodeIterator, Ue = ee.createDocumentFragment, He = ee.getElementsByTagName, qe = r.importNode;
  let xe = hu();
  t.isSupported = typeof Nf == "function" && typeof b == "function" && Re && Re.createHTMLDocument !== void 0;
  const ze = ZE, M = eR, P = tR, Y = rR, te = sR, B = lR, q = aR, J = oR;
  let ue = fu, D = null;
  const H = Ye({}, [
    ...au,
    ...wi,
    ...xi,
    ...ki,
    ...iu
  ]);
  let Q = null;
  const fe = Ye({}, [
    ...ou,
    ..._i,
    ...cu,
    ...Gl
  ]);
  let ve = null, Se = null, $e = null;
  const De = Object.seal(hr(null, {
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
  let We = !0, Ge = !0, Ve = !1, le = !0, he = !1, we = !0, Me = !1, Ne = !1, Be = null, pt = null, kt = !1, Ot = !1, Et = !1, Dt = !1, wr = !0, Nt = !1;
  const Ft = "user-content-";
  let fn = !0, pn = !1, Ut = null, Yt = null, hn = !1, gt = null;
  const Vr = Ye({}, [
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
  let Rl = null;
  const Il = Ye({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let Ml = null;
  const Es = Ye({}, [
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
  ]), jr = "http://www.w3.org/1998/Math/MathML", Gr = "http://www.w3.org/2000/svg", Qt = "http://www.w3.org/1999/xhtml";
  let sr = Qt, lr = !1, Rs = null;
  const Is = Ye({}, [
    jr,
    Gr,
    Qt
  ], bi), Al = yt(Ye({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let xr = null;
  const kr = yt(Ye({}, ["annotation-xml"]));
  let Yr = null;
  const Ka = yt(hr(null)), Ll = Ye({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let ar = null;
  const qa = ["application/xhtml+xml", "text/html"], Wa = "text/html";
  let it = null, ir = null, Qr = null;
  const Va = n.createElement("form"), $l = function(w) {
    return w instanceof RegExp || w instanceof Function;
  }, V = function() {
    let w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!w || typeof w != "object") && (w = {}), w = ka(w), ar = qa.indexOf(w.PARSER_MEDIA_TYPE) === -1 ? Wa : w.PARSER_MEDIA_TYPE, it = ar === "application/xhtml+xml" ? bi : zn, D = cr(w, "ALLOWED_TAGS", H, { transform: it }), Q = cr(w, "ALLOWED_ATTR", fe, { transform: it }), Rs = cr(w, "ALLOWED_NAMESPACES", Is, { transform: bi }), Ml = cr(w, "ADD_URI_SAFE_ATTR", Es, {
      transform: it,
      base: Es
    }), Rl = cr(w, "ADD_DATA_URI_TAGS", Il, {
      transform: it,
      base: Il
    }), gt = cr(w, "FORBID_CONTENTS", Vr, { transform: it }), Se = cr(w, "FORBID_TAGS", hr(null), { transform: it }), $e = cr(w, "FORBID_ATTR", hr(null), { transform: it }), hn = At(w, "USE_PROFILES") ? w.USE_PROFILES && typeof w.USE_PROFILES == "object" ? ka(w.USE_PROFILES) : w.USE_PROFILES : !1, We = w.ALLOW_ARIA_ATTR !== !1, Ge = w.ALLOW_DATA_ATTR !== !1, Ve = w.ALLOW_UNKNOWN_PROTOCOLS || !1, le = w.ALLOW_SELF_CLOSE_IN_ATTR !== !1, he = w.SAFE_FOR_TEMPLATES || !1, we = w.SAFE_FOR_XML !== !1, Me = w.WHOLE_DOCUMENT || !1, Ot = w.RETURN_DOM || !1, Et = w.RETURN_DOM_FRAGMENT || !1, Dt = w.RETURN_TRUSTED_TYPE || !1, kt = w.FORCE_BODY || !1, wr = w.SANITIZE_DOM !== !1, Nt = w.SANITIZE_NAMED_PROPS || !1, fn = w.KEEP_CONTENT !== !1, pn = w.IN_PLACE || !1, ue = QE(w.ALLOWED_URI_REGEXP) ? w.ALLOWED_URI_REGEXP : fu, sr = typeof w.NAMESPACE == "string" ? w.NAMESPACE : Qt, xr = Ti(w, "MATHML_TEXT_INTEGRATION_POINTS", Al), Yr = Ti(w, "HTML_INTEGRATION_POINTS", kr);
    const N = Ti(w, "CUSTOM_ELEMENT_HANDLING", Ka);
    if (ve = hr(null), At(N, "tagNameCheck") && $l(N.tagNameCheck) && (ve.tagNameCheck = N.tagNameCheck), At(N, "attributeNameCheck") && $l(N.attributeNameCheck) && (ve.attributeNameCheck = N.attributeNameCheck), At(N, "allowCustomizedBuiltInElements") && typeof N.allowCustomizedBuiltInElements == "boolean" && (ve.allowCustomizedBuiltInElements = N.allowCustomizedBuiltInElements), ft(ve), he && (Ge = !1), Et && (Ot = !0), hn && ((At(w, "ALLOWED_TAGS") || At(w, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), D = Ye({}, iu), Q = hr(null), hn.html === !0 && (Ye(D, au), Ye(Q, ou)), hn.svg === !0 && (Ye(D, wi), Ye(Q, _i), Ye(Q, Gl)), hn.svgFilters === !0 && (Ye(D, xi), Ye(Q, _i), Ye(Q, Gl)), hn.mathMl === !0 && (Ye(D, ki), Ye(Q, cu), Ye(Q, Gl))), De.tagCheck = null, De.attributeCheck = null, At(w, "ADD_TAGS") && (typeof w.ADD_TAGS == "function" ? De.tagCheck = w.ADD_TAGS : ms(w.ADD_TAGS) && (D === H && (D = Zs(D)), Ye(D, w.ADD_TAGS, it))), At(w, "ADD_ATTR") && (typeof w.ADD_ATTR == "function" ? De.attributeCheck = w.ADD_ATTR : ms(w.ADD_ATTR) && (Q === fe && (Q = Zs(Q)), Ye(Q, w.ADD_ATTR, it))), At(w, "ADD_FORBID_CONTENTS") && ms(w.ADD_FORBID_CONTENTS) && (gt === Vr && (gt = Zs(gt)), Ye(gt, w.ADD_FORBID_CONTENTS, it)), fn && (D["#text"] = !0), Me && Ye(D, [
      "html",
      "head",
      "body"
    ]), D.table && (D.tbody = !0, delete Se.tbody), w.TRUSTED_TYPES_POLICY) {
      if (typeof w.TRUSTED_TYPES_POLICY.createHTML != "function") throw _n('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof w.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw _n('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const X = $;
      $ = w.TRUSTED_TYPES_POLICY;
      try {
        U = de("");
      } catch (ae) {
        throw $ = X, ae;
      }
    } else w.TRUSTED_TYPES_POLICY === null ? ($ = void 0, U = "") : ($ === void 0 && ($ = O()), $ && typeof U == "string" && (U = de("")));
    ir = yt(w);
  }, ie = Ye({}, [
    ...wi,
    ...xi,
    ...XE
  ]), oe = Ye({}, [...ki, ...JE]), ke = function(w, N, X) {
    return N === Qt ? w === "svg" : N === jr ? w === "svg" && (X === "annotation-xml" || xr[X]) : !!ie[w];
  }, _e = function(w, N, X) {
    return N === Qt ? w === "math" : N === Gr ? w === "math" && Yr[X] : !!oe[w];
  }, Le = function(w, N, X) {
    return N === Gr && !Yr[X] || N === jr && !xr[X] ? !1 : !oe[w] && (Ll[w] || !ie[w]);
  }, Oe = function(w) {
    const N = K(w), X = zn(I(w)), ae = b(w);
    let Ce = sr, Ie = "template";
    return ae && E(ae) === st.element && (Ce = K(ae), Ie = zn(I(ae))), Rs[N] ? N === Gr ? ke(X, Ce, Ie) : N === jr ? _e(X, Ce, Ie) : N === Qt ? Le(X, Ce, Ie) : ar === "application/xhtml+xml" : !1;
  }, Fe = function(w) {
    Hs(t.removed, { element: w }), an(w);
    try {
      b(w).removeChild(w);
    } catch {
      if (x(w), !b(w)) throw _n("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, ut = function(w, N, X) {
    try {
      C(w, N);
    } catch {
      try {
        w.removeAttribute(X);
      } catch {
      }
    }
  }, Rt = function(w) {
    Xt(w);
    const N = g(w);
    N && Bt(tu(N), (X) => {
      try {
        y(w, X);
      } catch {
      }
    }), E(w) === st.element && dt(w, !1);
  }, tt = function(w, N, X) {
    if (!X) try {
      X = N.getAttributeNode(w);
    } catch {
      X = null;
    }
    if (Hs(t.removed, {
      attribute: X || null,
      from: N
    }), X) ut(N, X, w);
    else try {
      N.removeAttribute(w);
    } catch {
    }
    if (w === "is")
      if (Ot || Et) try {
        Fe(N);
      } catch {
      }
      else try {
        N.setAttribute(w, "");
      } catch {
      }
  }, dt = function(w, N) {
    const X = _(w);
    if (X)
      for (let ae = X.length - 1; ae >= 0; --ae) {
        const Ce = X[ae], Ie = Ce && Ce.name;
        typeof Ie == "string" && !(N && Q[it(Ie)]) && ut(w, Ce, Ie);
      }
  }, St = function(w, N) {
    let X = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const ae = [w];
    for (; ae.length > 0; ) {
      const Ce = ae.pop();
      if (N(Ce) === !1) continue;
      if (X && E(Ce) === st.element) {
        const Pe = p(Ce);
        Jr(Pe) && ae.push(Pe);
      }
      const Ie = g(Ce);
      if (Ie) for (let Pe = Ie.length - 1; Pe >= 0; --Pe) ae.push(Ie[Pe]);
    }
  }, Xt = function(w) {
    St(w, (N) => {
      E(N) === st.element && dt(N, !0);
    });
  }, or = function(w) {
    const N = [];
    return St(w, (X) => {
      N.push(X);
    }, !0), N;
  }, Pl = function(w) {
    let N = null;
    return d && Bt(w, (X) => {
      E(X) === st.element && it(I(X)) === "selectedcontent" && (N = N || new d(() => {
      }), N.observe(X, { childList: !0 }));
    }), N;
  }, ja = function(w) {
    Bt(w.takeRecords(), (N) => {
      Bt(N.addedNodes, Xt), Bt(N.removedNodes, Xt);
    }), w.disconnect();
  }, Ms = function(w, N) {
    const X = gi();
    Bt(or(w), (ae) => {
      E(ae) === st.element && vi(X, ae);
    }), Bt(N, (ae) => {
      E(ae) === st.element && !zs(X, ae) && dt(ae, !0);
    });
  }, Nn = function(w, N) {
    let X = !1;
    return Bt(t.removed, (ae) => {
      ae.element && (X = X || ae.element === w, Xt(ae.element));
    }), Ms(w, N), X;
  }, Fn = function(w, N) {
    Rt(w), Nn(w, N);
  }, As = 8, Ls = function(w, N) {
    const X = Ut;
    let ae = null;
    const Ce = () => (ae || (ae = gi(), Bt(N, (Ie) => {
      vi(ae, Ie);
    })), ae);
    for (let Ie = 0; ; Ie++) {
      const Pe = or(w), rt = [w];
      let Un = !1;
      if (Bt(Pe, (xn) => {
        E(xn) === st.documentFragment ? Hs(rt, xn) : !Un && !zs(X, xn) && (Un = zs(Ce(), xn));
      }), !Un) return;
      if (Ie >= As) throw _n("the tree kept changing during in-place sanitization; refusing to return it");
      Bt(rt, (xn, kn) => {
        Yo(xn, kn > 0, w, Ce());
      });
    }
  }, Yo = function(w, N, X, ae) {
    const Ce = Ol(w);
    let Ie;
    for (; Ie = Ce.nextNode(); )
      !zs(ae, Ie) || zs(Ut, Ie) || (N && wn(xe.uponSanitizeShadowNode, Ie, null), Qa(Ie, X));
  }, Xr = function(w) {
    if (!Ut) return;
    vi(Ut, w);
    const N = nu(Yt, w);
    if (N !== void 0) {
      if (N >= As) throw _n("the tree kept changing during in-place sanitization; refusing to return it");
      ru(Yt, w, N + 1);
    }
  }, an = function(w) {
    Ut && (BE(Ut, w), nu(Yt, w) === void 0 && ru(Yt, w, 0));
  }, $s = function(w, N) {
    return we ? w === "patchsrc" ? !0 : w === "for" && N !== "label" && N !== "output" : !1;
  }, ip = function(w) {
    we && St(w, (N) => {
      const X = E(N);
      if (X === st.processingInstruction || X === st.comment && ht(cR, N.data)) {
        try {
          x(N);
        } catch {
        }
        return !1;
      }
      if (X === st.element) {
        const ae = N, Ce = it(I(N));
        try {
          ae.hasAttribute && ae.hasAttribute("patchsrc") && ae.removeAttribute("patchsrc"), ae.hasAttribute && ae.hasAttribute("for") && $s("for", Ce) && ae.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, Qo = function(w) {
    let N = null, X = null;
    if (kt) w = "<remove></remove>" + w;
    else {
      const Ie = zE(w, pR);
      X = Ie && Ie[0];
    }
    ar === "application/xhtml+xml" && sr === Qt && (w = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + w + "</body></html>");
    const ae = $ ? de(w) : w;
    if (sr === Qt) try {
      N = new u().parseFromString(ae, ar);
    } catch {
    }
    if (!N || !N.documentElement) {
      N = Re.createDocument(sr, "template", null);
      try {
        N.documentElement.innerHTML = lr ? U : ae;
      } catch {
      }
    }
    const Ce = N.body || N.documentElement;
    return w && X && Ce.insertBefore(n.createTextNode(X), Ce.childNodes[0] || null), sr === Qt ? He.call(N, Me ? "html" : "body")[0] : Me ? N.documentElement : Ce;
  }, Ol = function(w) {
    let N = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const X = A ? A(w) : w.ownerDocument;
    return Ae.call(X || w, w, (N ? 0 : o.SHOW_ELEMENT) | o.SHOW_COMMENT | o.SHOW_TEXT | o.SHOW_PROCESSING_INSTRUCTION | o.SHOW_CDATA_SECTION, null);
  }, Dl = function(w) {
    return w = Ks(w, ze, " "), w = Ks(w, M, " "), w = Ks(w, P, " "), w;
  }, Ga = function(w) {
    var N;
    Ya(w);
    const X = (N = w.querySelectorAll) === null || N === void 0 ? void 0 : N.call(w, "template");
    X && Bt(X, (ae) => {
      Jr(ae.content) && Ga(ae.content);
    });
  }, op = "table,tbody,thead,tfoot,tr,colgroup", cp = Ye({}, [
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
  ]), up = function(w) {
    var N;
    if (ar === "application/xhtml+xml") return;
    const X = (N = w.querySelectorAll) === null || N === void 0 ? void 0 : N.call(w, op);
    !X || X.length === 0 || Bt(X, (ae) => {
      Bt(tu(g(ae)), (Ce) => {
        const Ie = E(Ce);
        if (!(Ie === st.text ? ht(nR, Ce.data) : Ie === st.element && !cp[zn(I(Ce))])) return;
        let Pe = ae;
        for (; Pe && zn(I(Pe)) !== "table"; ) Pe = Pe === w ? null : b(Pe);
        const rt = Pe && Pe !== w ? b(Pe) : null;
        if (rt) try {
          rt.insertBefore(Ce, Pe);
        } catch {
        }
      });
    });
  }, Ya = function(w) {
    up(w), w.normalize();
    const N = Ol(w, !0);
    let X = null, ae = N.nextNode();
    for (; ae; ) {
      let Ce = ae.data;
      if (ht(du, Ce) && (Ce = Ks(Ce, du, ""), ae.data = Ce), ht(uu, Ce) && (Ce = Dl(Ce), ae.data = Ce), Ce && E(ae) === st.text) {
        if (X) {
          const Ie = X.data, Pe = Ie[Ie.length - 1] + Ce[0];
          ht(uu, Pe) && (X.data = Dl(Ie + Ce[0]));
        }
        X = ae;
      }
      ae = N.nextNode();
    }
  }, Nl = function(w) {
    const N = k ? k(w) : null;
    return typeof N != "string" || it(N) !== "form" ? !1 : typeof w.nodeName != "string" || typeof w.textContent != "string" || typeof w.removeChild != "function" || w.attributes !== _(w) || typeof w.removeAttribute != "function" || typeof w.removeAttributeNode != "function" || typeof w.getAttributeNode != "function" || typeof w.setAttribute != "function" || typeof w.namespaceURI != "string" || typeof w.insertBefore != "function" || typeof w.hasChildNodes != "function" || w.nodeType !== S(w) || w.childNodes !== g(w);
  }, Xo = function(w) {
    if (!S || typeof w != "object" || w === null) return null;
    try {
      const N = S(w);
      return typeof N == "number" ? N : null;
    } catch {
      return null;
    }
  }, Jr = function(w) {
    return Xo(w) === st.documentFragment;
  }, Ps = function(w) {
    return Xo(w) !== null;
  };
  function wn(be, w, N) {
    be.length !== 0 && Bt(be, (X) => {
      X.call(t, w, N, ir);
    });
  }
  const dp = function(w, N) {
    const X = !!gR[N], ae = !!hR[N];
    return !X && !ae && !mR[N] || K(w) !== Qt ? !1 : X ? w.hasChildNodes() : Ps(w.firstElementChild) ? !0 : ae && typeof w.textContent == "string" && ht(Si, w.textContent);
  }, fp = function(w, N, X, ae) {
    return !!(we && X === st.element && !(N === "body" && b(w) === ae) && w.hasChildNodes() && !Ps(w.firstElementChild) && ht(Si, w.textContent) && ht(Si, w.innerHTML) || we && X === st.element && dp(w, N) || X === st.processingInstruction || we && X === st.comment && ht(uR, w.data));
  }, Fl = function(w, N) {
    if (w instanceof RegExp) return ht(w, N);
    if (w instanceof Function) {
      for (var X = arguments.length, ae = new Array(X > 2 ? X - 2 : 0), Ce = 2; Ce < X; Ce++) ae[Ce - 2] = arguments[Ce];
      return !!w(N, ...ae);
    }
    return !1;
  }, pp = function(w, N, X) {
    if (!Se[N] && ec(N) && Fl(ve.tagNameCheck, N)) return !1;
    if (fn && !gt[N] && !gt[zn(N)]) {
      const ae = b(w), Ce = g(w);
      if (Ce && ae && w !== X) {
        const Ie = Ce.length;
        for (let Pe = Ie - 1; Pe >= 0; --Pe) ae.insertBefore(Ce[Pe], L(w));
      }
    }
    return Fe(w), !0;
  }, Jo = function(w, N, X, ae) {
    return w.length === 0 ? N : N === X || N === ae ? Zs(N) : N;
  }, Os = function(w, N) {
    return w === N || b(w) !== null ? !1 : (pn && Xt(w), an(w), !0);
  }, hp = function(w, N) {
    if (Xr(w), wn(xe.beforeSanitizeElements, w, null), Os(w, N)) return !0;
    if (Nl(w))
      return Fe(w), !0;
    const X = it(I(w)), ae = E(w);
    if (D = Jo(xe.uponSanitizeElement, D, H, Be), wn(xe.uponSanitizeElement, w, {
      tagName: X,
      allowedTags: D
    }), Os(w, N)) return !0;
    if (fp(w, X, ae, N))
      return Fe(w), !0;
    if ((Se[X] || !(De.tagCheck instanceof Function && De.tagCheck(X)) && !D[X]) && pp(w, X, N)) return !0;
    if (ae === st.element && !Oe(w) || (X === "noscript" || X === "noembed" || X === "noframes") && ht(dR, w.innerHTML))
      return Fe(w), !0;
    if (he && ae === st.text) {
      const Ce = w.textContent, Ie = Dl(Ce);
      Ce !== Ie && (Hs(t.removed, { element: w.cloneNode() }), w.textContent = Ie);
    }
    return wn(xe.afterSanitizeElements, w, null), Os(w, N);
  }, Zo = function(w, N, X) {
    if ($e[N] || $s(N, w) || wr && (N === "id" || N === "name") && (X in n || X in Va)) return !1;
    const ae = Q[N] || De.attributeCheck instanceof Function && De.attributeCheck(N, w);
    if (Ge && ht(Y, N) || We && ht(te, N)) return !0;
    if (!ae) return ec(w) && Fl(ve.tagNameCheck, w) && Fl(ve.attributeNameCheck, N, w) || N === "is" && ve.allowCustomizedBuiltInElements && Fl(ve.tagNameCheck, X);
    if (Ml[N]) return !0;
    const Ce = Ks(X, q, "");
    return ht(ue, Ce) || (N === "src" || N === "xlink:href" || N === "href") && w !== "script" && yi(X, "data:") === 0 && Rl[w] || Ve && !ht(B, Ce) ? !0 : !X;
  }, mp = Ye({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), ec = function(w) {
    return !mp[zn(w)] && ht(J, w);
  }, gp = function(w, N, X, ae) {
    if ($ && typeof v == "object" && typeof v.getAttributeType == "function" && !X) switch (v.getAttributeType(w, N)) {
      case "TrustedHTML":
        return de(ae);
      case "TrustedScriptURL":
        return W(ae);
    }
    return ae;
  }, vp = function(w, N, X, ae) {
    try {
      return X ? w.setAttributeNS(X, N, ae) : w.setAttribute(N, ae), Nl(w) ? (Fe(w), !1) : !0;
    } catch {
      return tt(N, w), !1;
    }
  }, tc = function(w, N) {
    return we && ht(fR, N) ? !0 : zn(w) === "attributename" && yi(N, "href") !== -1;
  }, bp = function(w, N) {
    if (wn(xe.beforeSanitizeAttributes, w, null), Os(w, N)) return;
    const X = j(w);
    if (!X || Nl(w)) return;
    Q = Jo(xe.uponSanitizeAttribute, Q, fe, pt);
    const ae = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Q,
      forceKeepAttr: void 0
    };
    let Ce = X.length;
    const Ie = it(I(w));
    for (; Ce--; ) {
      const Pe = X[Ce];
      if (!Pe) continue;
      const rt = Pe.name, Un = Pe.namespaceURI, xn = Pe.value, kn = it(rt), _r = xn;
      let _t = rt === "value" ? _r : KE(_r), It = !1;
      if (ae.attrName = kn, ae.attrValue = _t, ae.keepAttr = !0, ae.forceKeepAttr = void 0, wn(xe.uponSanitizeAttribute, w, ae), _t = ae.attrValue, Nt && (kn === "id" || kn === "name") && yi(_t, Ft) !== 0 && (tt(rt, w, Pe), _t = Ft + _t, It = !0), tc(rt, _t)) {
        tt(rt, w, Pe);
        continue;
      }
      if (!ae.forceKeepAttr) {
        if (!ae.keepAttr) {
          tt(rt, w, Pe);
          continue;
        }
        if (!le && ht(pu, _t)) {
          tt(rt, w, Pe);
          continue;
        }
        if (he && (_t = Dl(_t)), !Zo(Ie, kn, _t)) {
          tt(rt, w, Pe);
          continue;
        }
        _t = gp(Ie, kn, Un, _t), _t !== _r && vp(w, rt, Un, _t) && It && eu(t.removed);
      }
    }
    wn(xe.afterSanitizeAttributes, w, null), Os(w, N);
  }, Qa = function(w, N) {
    hp(w, N), bp(w, N), Jr(w.content) && Xa(w.content);
  }, Xa = function(w) {
    let N = null;
    const X = Ol(w);
    for (wn(xe.beforeSanitizeShadowDOM, w, null); N = X.nextNode(); )
      if (wn(xe.uponSanitizeShadowNode, N, null), Qa(N, w), E(N) === st.element) {
        const ae = p(N);
        Jr(ae) && (Ja(ae), Xa(ae));
      }
    he && Ya(w), wn(xe.afterSanitizeShadowDOM, w, null);
  }, Ja = function(w) {
    const N = [{
      node: w,
      shadow: null
    }];
    for (; N.length > 0; ) {
      const X = N.pop();
      if (X.shadow) {
        Xa(X.shadow);
        continue;
      }
      const ae = X.node, Ce = E(ae) === st.element, Ie = g(ae);
      if (Ie) for (let Pe = Ie.length - 1; Pe >= 0; --Pe) N.push({
        node: Ie[Pe],
        shadow: null
      });
      if (Ce) {
        const Pe = k ? k(ae) : null;
        if (typeof Pe == "string" && it(Pe) === "template") {
          const rt = ae.content;
          Jr(rt) && N.push({
            node: rt,
            shadow: null
          });
        }
      }
      if (Ce) {
        const Pe = p(ae);
        Jr(Pe) && N.push({
          node: null,
          shadow: Pe
        }, {
          node: Pe,
          shadow: null
        });
      }
    }
  }, yp = function(w) {
    let N = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, X = null, ae = null, Ce = null, Ie = null;
    if (lr = !w, lr && (w = "<!-->"), typeof w != "string" && !Ps(w) && (w = GE(w), typeof w != "string"))
      throw _n("dirty is not a string, aborting");
    if (!t.isSupported) return w;
    Ne ? (D = Be, Q = pt) : V(N), Qr = ir, t.removed = [];
    const Pe = pn && typeof w != "string" && Ps(w);
    let rt = [];
    const Un = Ut, xn = Yt;
    if (Pe) {
      ip(w), rt = or(w);
      const It = I(w);
      if (typeof It == "string") {
        const Ds = it(It);
        if (!D[Ds] || Se[Ds])
          throw Fn(w, rt), _n("root node is forbidden and cannot be sanitized in-place");
      }
      if (Nl(w))
        throw Fn(w, rt), _n("root node is clobbered and cannot be sanitized in-place");
      Ut = gi(), Yt = HE();
    } else if (Ps(w)) {
      X = Qo("<!---->");
      const It = X.ownerDocument;
      ae = It.importNode(w, !0);
      const Ds = ae.nodeType === st.element && K(ae) === Qt;
      Ds && It.body && ae.nodeName === "BODY" ? (It.documentElement.replaceChild(ae, It.body), X = ae) : Ds && ae.nodeName === "HTML" ? (It.replaceChild(ae, It.documentElement), X = ae) : X.appendChild(ae), Ja(X);
    } else {
      if (!Ot && !he && !Me && w.indexOf("<") === -1) return G(w);
      if (X = Qo(w), !X) return Ot ? null : Dt ? U : "";
    }
    X && kt && Fe(X.firstChild);
    const kn = Pe ? w : X;
    let _r = null;
    try {
      Pe && (_r = Pl(rt), Ja(w));
      const It = Ol(kn);
      for (; Ce = It.nextNode(); ) Qa(Ce, kn);
      Pe && Ls(w, rt);
    } catch (It) {
      throw Pe && Fn(w, rt), It;
    } finally {
      _r && ja(_r), Ut = Un, Yt = xn;
    }
    if (Pe) {
      if (Nn(w, rt)) throw _n("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return he && Ga(w), w;
    }
    if (Ot) {
      if (he && Ga(X), Et)
        for (Ie = Ue.call(X.ownerDocument); X.firstChild; ) Ie.appendChild(X.firstChild);
      else Ie = X;
      return (Q.shadowroot || Q.shadowrootmode) && (Ie = qe.call(r, Ie, !0)), Ie;
    }
    he && Ya(X);
    let _t = Me ? X.outerHTML : X.innerHTML;
    return Me && D["!doctype"] && X.ownerDocument && X.ownerDocument.doctype && X.ownerDocument.doctype.name && ht(iR, X.ownerDocument.doctype.name) && (_t = "<!DOCTYPE " + X.ownerDocument.doctype.name + `>
` + _t), G(_t);
  };
  return t.sanitize = function(be) {
    let w = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const N = Qr, X = D, ae = Q, Ce = t.removed;
    Qr = null;
    try {
      return yp(be, w);
    } finally {
      Qr = N, N && (Ne || V(N), D = X, Q = ae, t.removed = Ce);
    }
  }, t.setConfig = function() {
    let be = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    V(be), Ne = !0, Be = D, pt = Q;
  }, t.clearConfig = function() {
    ir = null, Ne = !1, Be = null, pt = null, $ = Z, U = "";
  }, t.isValidAttribute = function(be, w, N) {
    ir || V({});
    const X = it(be), ae = it(w);
    return typeof N == "string" && (tc(w, N) || !le && ht(pu, N)) ? !1 : Zo(X, ae, N);
  }, t.addHook = function(be, w) {
    typeof w == "function" && At(xe, be) && Hs(xe[be], w);
  }, t.removeHook = function(be, w) {
    if (At(xe, be)) {
      if (w !== void 0) {
        const N = FE(xe[be], w);
        return N === -1 ? void 0 : UE(xe[be], N, 1)[0];
      }
      return eu(xe[be]);
    }
  }, t.removeHooks = function(be) {
    At(xe, be) && (xe[be] = []);
  }, t.removeAllHooks = function() {
    xe = hu();
  }, t;
}
var mu = Hf();
const yR = 24e3;
async function wR() {
  const e = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
  e && await e;
}
function xR() {
  return window.__TAURITAVERN__?.api ?? null;
}
function Ci() {
  try {
    return window.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}
function kR(e) {
  const t = String(e ?? "");
  return e?.status === 404 || /\b404\b|Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(t);
}
function gu(e) {
  const t = String(e ?? "");
  return /is a directory|EISDIR/i.test(t);
}
const vu = {
  USE_PROFILES: { html: !0 },
  FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form", "input", "textarea", "button", "meta", "link", "base"],
  FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus", "onblur", "srcdoc"],
  ADD_ATTR: ["data-ttpr-href", "data-ttpr-heading-id", "data-ttpr-fragment", "target", "rel"]
};
function Ei(e) {
  return e ? typeof window < "u" && window.DOMPurify?.sanitize ? window.DOMPurify.sanitize(e, vu) : typeof mu?.sanitize == "function" ? mu.sanitize(e, vu) : zf(e) : "";
}
function zf(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function _R(e) {
  const t = () => xR();
  function n() {
    const p = t();
    return !!(p?.agent?.readWorkspaceFile && p?.chat?.current?.handle);
  }
  async function r() {
    const p = t();
    if (!p?.chat?.current)
      return { chatRef: null, stableChatId: null, handle: null };
    let _ = null, S = null;
    try {
      _ = p.chat.current.ref?.() ?? null;
    } catch {
      _ = null;
    }
    try {
      S = p.chat.current.handle?.() ?? (_ && p.chat.open ? p.chat.open(_) : null);
    } catch {
      S = null;
    }
    if (!S)
      return { chatRef: _, stableChatId: null, handle: null };
    let k = null;
    try {
      k = await S.stableId();
    } catch {
      k = null;
    }
    return { chatRef: _, stableChatId: k, handle: S };
  }
  async function s(p, _) {
    return await p.history.tail({ limit: _ });
  }
  async function l(p, _, S) {
    return await p.history.before(_, { limit: S });
  }
  async function a(p, _) {
    const S = t();
    if (!S?.agent?.readWorkspaceFile)
      throw new Error("api.agent.readWorkspaceFile is unavailable");
    try {
      return await S.agent.readWorkspaceFile({ runId: p, path: _ });
    } catch (k) {
      if (kR(k))
        return null;
      throw k;
    }
  }
  async function i(p) {
    const S = ((await t()?.agent?.readEvents?.(p))?.events ?? []).filter((E) => Number.isSafeInteger(E.seq) && E.seq >= 0);
    let k = null, A = null;
    for (const { seq: E } of S)
      (k === null || E < k) && (k = E), (A === null || E > A) && (A = E);
    return { events: S, minSeq: k, maxSeq: A };
  }
  async function o(p, _ = 16) {
    const S = [];
    let k = 0;
    const A = Number.isSafeInteger(_) ? _ : 16;
    for (let E = 0; E < A; E++) {
      const { events: I, maxSeq: z } = await i({ runId: p, afterSeq: k, limit: 500 });
      if (z === null || z <= k || (S.push(...I.filter((K) => K.seq > k)), I.length < 500)) break;
      k = z;
    }
    return S;
  }
  async function u(p) {
    const _ = t();
    return _?.agent?.listRuns ? (await _.agent.listRuns({
      chatRef: p.chatRef,
      stableChatId: p.stableChatId,
      statuses: p.statuses,
      limit: p.limit ?? 50
    }))?.runs ?? [] : [];
  }
  function d(p, _, S) {
    const k = t();
    if (!k?.agent?.subscribe)
      return null;
    try {
      return k.agent.subscribe(p, _, {
        ...S,
        onError: () => {
        }
      });
    } catch {
      return null;
    }
  }
  function v(p) {
    const _ = Ci();
    if (typeof _?.messageFormatting == "function") {
      const S = _.messageFormatting(p, _.name2 || "Character", !1, !1, !1);
      if (S)
        return Ei(S);
    }
    return Ei(`<pre>${zf(p)}</pre>`);
  }
  function m(p, _) {
    if (!_ || p.length > yR)
      return null;
    const S = typeof window < "u" ? window.hljs : void 0;
    if (!S?.highlight || !S?.getLanguage)
      return null;
    const k = _.trim().toLowerCase();
    if (!k || !S.getLanguage(k))
      return null;
    try {
      return S.highlight(p, { language: k, ignoreIllegals: !0 }).value;
    } catch {
      return null;
    }
  }
  function x(p) {
    const _ = Ci(), S = _?.eventSource, k = _?.eventTypes ?? {};
    if (!S?.on)
      return () => {
      };
    const A = [], E = (I, z) => {
      if (!I || !z) return;
      const K = () => z();
      S.on?.(I, K), A.push([I, K]);
    };
    return E(k.CHAT_CHANGED ?? "chat_id_changed", p.onChatChanged), E(k.GENERATION_STARTED ?? "generation_started", p.onGenerationStarted), E(k.GENERATION_ENDED ?? "generation_ended", p.onGenerationEnded), E(k.GENERATION_STOPPED ?? "generation_stopped", p.onGenerationEnded), E(k.MESSAGE_RECEIVED ?? "message_received", p.onMessageUpdated), E(k.MESSAGE_SWIPED ?? "message_swiped", p.onMessageUpdated), E(k.MESSAGE_DELETED ?? "message_deleted", p.onMessageUpdated), E(k.MESSAGE_UPDATED ?? "message_updated", p.onMessageUpdated), () => {
      for (const [I, z] of A)
        S.off?.(I, z), S.removeListener?.(I, z);
    };
  }
  function y(p) {
    const _ = Ci(), S = _?.eventSource, k = _?.eventTypes ?? {};
    if (!S?.on)
      return () => {
      };
    const A = [], E = (I, z) => {
      if (!I || !z) return;
      const K = async (...j) => {
        try {
          await z(...j);
        } catch ($) {
          console.warn(`[Persist Reader] Recall event handler failed (${I}):`, $);
        }
      };
      S.on?.(I, K), A.push([I, K]);
    };
    return E(k.GENERATION_STARTED ?? "generation_started", p.onGenerationStarted), E(k.GENERATION_AFTER_COMMANDS ?? "generation_after_commands", p.onGenerationAfterCommands), E(k.GENERATE_AFTER_DATA ?? "generate_after_data", p.onGenerateAfterData), E(k.GENERATION_ENDED ?? "generation_ended", p.onGenerationEnded), E(k.GENERATION_STOPPED ?? "generation_stopped", p.onGenerationStopped), E(k.CHAT_CHANGED ?? "chat_id_changed", p.onChatChanged), E(k.MESSAGE_RECEIVED ?? "message_received", p.onMessageReceived), E(k.MESSAGE_SWIPED ?? "message_swiped", p.onMessageSwiped), E(k.MESSAGE_DELETED ?? "message_deleted", p.onMessageDeleted), E(k.MESSAGE_UPDATED ?? "message_updated", p.onMessageUpdated), () => {
      for (const [I, z] of A)
        S.off?.(I, z), S.removeListener?.(I, z);
    };
  }
  function C() {
    const p = t();
    try {
      const _ = p?.layout?.snapshot?.();
      if (_?.viewport?.width && _?.viewport?.height)
        return { width: _.viewport.width, height: _.viewport.height };
    } catch {
    }
    return typeof window < "u" ? { width: window.innerWidth, height: window.innerHeight } : { width: 1280, height: 800 };
  }
  async function L(p) {
    const _ = t();
    if (_?.layout?.subscribe)
      try {
        const k = await _.layout.subscribe((A) => {
          A?.viewport?.width && A?.viewport?.height && p({ width: A.viewport.width, height: A.viewport.height });
        });
        return () => {
          k();
        };
      } catch {
      }
    const S = () => p(C());
    return window.addEventListener("resize", S), p(C()), () => {
      window.removeEventListener("resize", S);
    };
  }
  function g() {
    return t()?.extension?.store ?? null;
  }
  function b() {
    return t()?.agent?.tools ?? null;
  }
  return {
    isAvailable: n,
    getCurrentChatKey: r,
    readHistoryTail: s,
    readHistoryBefore: l,
    readWorkspaceFile: a,
    readRunEvents: i,
    readAllRunEvents: o,
    listRuns: u,
    subscribeRun: d,
    formatLegacyMarkdown: v,
    sanitizeHtml: Ei,
    highlightCode: m,
    subscribeHostEvents: x,
    subscribeRecallEvents: y,
    getViewport: C,
    subscribeViewport: L,
    getExtensionStore: g,
    getAgentTools: b
  };
}
const Wo = {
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
    useProxy: !0,
    queryInstruction: ""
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
function Gn(e) {
  return e && typeof e == "object" ? e : {};
}
function vt(e, { min: t, max: n }, r = t) {
  return Number.isFinite(e) ? Math.max(t, Math.min(n, Math.trunc(e))) : r;
}
function SR(e) {
  const t = e.trim().toLowerCase();
  return df.find((n) => t.includes(n.match));
}
function Kf(e) {
  const t = vt(e.batchSize, F.embeddingBatchSize, Wo.embedding.batchSize);
  return Math.min(t, SR(e.model)?.maxBatchSize ?? t);
}
function qf(e) {
  return typeof e == "string" ? Array.from(e.trim()).slice(0, F.queryInstructionMaxCodePoints).join("").trimEnd() : "";
}
function Wf(e) {
  const { min: t, max: n } = F.rerankThreshold;
  return typeof e == "number" && Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : null;
}
function Ws(e, t) {
  const n = Gn(t), r = { ...e };
  for (const s of Object.keys(e)) {
    const l = n[s];
    typeof l == "boolean" && typeof e[s] == "boolean" && (r[s] = l), typeof l == "number" && Number.isFinite(l) && typeof e[s] == "number" && (r[s] = l);
  }
  return r;
}
function bu(e, t) {
  return typeof e == "string" && e.trim() ? e.trim() : t;
}
function Ur(e) {
  const t = Gn(e), n = Wo, r = Ws(n.window, t.window);
  r.from = vt(r.from, F.windowFrom), r.to = Math.max(r.from, vt(r.to, F.windowTo));
  const s = Ws(n.push, t.push), l = Gn(t.push).queryMode;
  (l === "tail" || l === "user") && (s.queryMode = l), s.userMaxChars = vt(s.userMaxChars, F.pushUserMaxChars), s.tailLines = vt(s.tailLines, F.pushTailLines), s.timeoutMs = vt(s.timeoutMs, F.pushTimeoutMs), s.maxChars = vt(s.maxChars, F.pushMaxChars);
  const a = Ws(n.pull, t.pull);
  a.maxTotalHits = vt(a.maxTotalHits, F.maxTotalHits), a.maxTotalChars = vt(a.maxTotalChars, F.pullMaxTotalChars), s.topK = vt(s.topK, F.pushTopK), a.topK = vt(a.topK, F.pullTopK);
  for (const d of [s, a])
    d.excludeRecentLines = vt(d.excludeRecentLines, F.excludeRecentLines), d.contextLines = vt(d.contextLines, F.contextLines);
  const i = Ws(n.embedding, t.embedding), o = Ws(n.rerank, t.rerank);
  for (const [d, v] of [[i, Gn(t.embedding)], [o, Gn(t.rerank)]])
    d.endpoint = bu(v.endpoint, d.endpoint), d.model = bu(v.model, d.model);
  const u = Gn(t.embedding);
  return i.dimensions = u.dimensions === null ? null : vt(i.dimensions ?? 1024, F.embeddingDimensions), i.batchSize = vt(i.batchSize, F.embeddingBatchSize), i.queryInstruction = qf(u.queryInstruction), o.threshold = Wf(Gn(t.rerank).threshold), o.concurrency = o.concurrency === 3 ? 3 : 2, {
    schemaVersion: 1,
    enabled: t.enabled === !0,
    pathMode: t.pathMode === "manual" ? "manual" : "auto",
    manualPath: typeof t.manualPath == "string" ? t.manualPath : n.manualPath,
    credentialStorage: t.credentialStorage === "session" ? "session" : "extension-store",
    window: r,
    push: s,
    pull: a,
    embedding: i,
    rerank: o
  };
}
function to(e, t) {
  const n = Gn(t), r = { ...e, ...n };
  for (const s of ["window", "push", "pull", "embedding", "rerank"])
    r[s] = { ...e[s], ...Gn(n[s]) };
  return Ur(r);
}
class Qe extends Error {
  constructor(t) {
    super(t), this.code = t;
  }
}
function mr(e, t = "model-request-failed") {
  if (e instanceof Qe) return e.code;
  const n = e?.code;
  return typeof n == "string" && /^(?:http-\d{3}|network-error|timeout|aborted|proxy-blocked|invalid-endpoint|missing-credential|invalid-response)$/.test(n) ? n : t;
}
function zt({ signal: e, deadline: t }) {
  if (performance.now() >= t || Number.isNaN(t)) throw new Qe("timeout");
  if (e.aborted) throw new Qe("cancelled");
}
async function rr(e, t) {
  zt(e);
  const n = new AbortController();
  let r, s;
  const l = new Promise((a, i) => {
    const o = (u) => {
      i(new Qe(u)), n.abort();
    };
    s = () => o("cancelled"), e.signal.addEventListener("abort", s, { once: !0 }), Number.isFinite(e.deadline) && (r = setTimeout(() => o("timeout"), Math.ceil(e.deadline - performance.now())));
  });
  try {
    const a = await Promise.race([l, t(n.signal)]);
    return zt(e), a;
  } finally {
    clearTimeout(r), e.signal.removeEventListener("abort", s), n.abort();
  }
}
async function Vf(e, t, n) {
  let r = 0;
  async function s() {
    for (; r < e; ) await n(r++);
  }
  await Promise.all(Array.from({ length: Math.min(e, t) }, s));
}
function Vo(e, t = "") {
  const n = F.queryTotalMaxCodePoints - Array.from(t).length;
  return Array.from(e).slice(0, Math.max(0, n)).join("");
}
function TR(e, t, n) {
  const r = [];
  return n.queryMode !== "tail" && r.push(Array.from(e.trim()).slice(0, n.userMaxChars).join("")), n.queryMode !== "user" && n.tailLines > 0 && r.push(...t.slice(-n.tailLines)), Vo(r.map((s) => s.trim()).filter(Boolean).join(`
`)).trimEnd() || null;
}
const jf = new TextEncoder(), CR = new Uint32Array([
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
function Sn(e, t) {
  return e >>> t | e << 32 - t;
}
function Gf(e) {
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
  const r = new DataView(n.buffer);
  r.setBigUint64(n.length - 8, BigInt(e.length) * 8n);
  const s = new Uint32Array(64);
  for (let l = 0; l < n.length; l += 64) {
    for (let C = 0; C < 16; C++) s[C] = r.getUint32(l + C * 4);
    for (let C = 16; C < 64; C++) {
      const L = s[C - 15], g = s[C - 2], b = Sn(L, 7) ^ Sn(L, 18) ^ L >>> 3, p = Sn(g, 17) ^ Sn(g, 19) ^ g >>> 10;
      s[C] = s[C - 16] + b + s[C - 7] + p;
    }
    let [a, i, o, u, d, v, m, x] = t;
    for (let C = 0; C < 64; C++) {
      const L = Sn(d, 6) ^ Sn(d, 11) ^ Sn(d, 25), g = Sn(a, 2) ^ Sn(a, 13) ^ Sn(a, 22), b = x + L + (d & v ^ ~d & m) + CR[C] + s[C], p = g + (a & i ^ a & o ^ i & o);
      x = m, m = v, v = d, d = u + b >>> 0, u = o, o = i, i = a, a = b + p >>> 0;
    }
    const y = [a, i, o, u, d, v, m, x];
    for (let C = 0; C < 8; C++) t[C] += y[C];
  }
  return Array.from(t, (l) => l.toString(16).padStart(8, "0")).join("");
}
function Ts(e) {
  return Gf(jf.encode(e));
}
function* ER(e) {
  const t = Array.from(e);
  let n = 0, r = 0;
  for (; n < t.length; ) {
    let s = Math.min(n + 200, t.length);
    if (s < t.length) {
      for (; s > n && !/[\p{P}\s]/u.test(t[s - 1]); ) s--;
      s === n && (s = n + 200);
    }
    const l = t.slice(n, s).join(""), a = l.trim();
    if (a) {
      const i = r + l.indexOf(a);
      yield { text: a, charStart: i, charEnd: i + a.length };
    }
    r += l.length, n = s;
  }
}
function yu(e, t) {
  const n = [], r = [];
  return e.replace(/^\uFEFF/, "").replace(/\r\n?/g, `
`).split(`
`).forEach((l, a) => {
    const i = l.trim();
    if (!i) return;
    const o = r.length + 1, u = a + 1;
    r.push({ lineNo: u, ordinal: o, text: i });
    let d = 0;
    for (const v of ER(i)) {
      const m = jf.encode(v.text);
      n.push({
        lineNo: u,
        ordinal: o,
        chunkIndex: d++,
        ...v,
        lineText: i,
        hash: Gf(m),
        byteLength: m.length
      });
    }
  }), {
    source: t.source,
    path: t.path,
    pathSource: t.pathSource,
    sha256: t.sha256 || Ts(e),
    entries: n,
    logicalLines: r
  };
}
function El(e, t) {
  return e.trim().replace(/\/+$/, "").replace(/(?:\/(?:embeddings|rerank))+$/i, "").replace(/(?:\/v1)+$/i, "") + (t === "embedding" ? "/v1/embeddings" : "/v1/rerank");
}
function RR(e, t) {
  const n = qf(t), r = n ? "Instruct: " + n + `
Query: ` : "";
  return r + Vo(e, r);
}
function kl(e) {
  return Ts(JSON.stringify([
    El(e.endpoint, "embedding"),
    e.model.trim(),
    e.dimensions ?? "auto"
  ])).slice(0, 16);
}
function IR(e, t, n) {
  const r = e?.data;
  if (!Array.isArray(r) || r.length !== t) throw new Qe("invalid-embedding-count");
  const s = [];
  for (const l of r) {
    const a = l?.index;
    if (!Number.isInteger(a) || a < 0 || a >= t || s[a])
      throw new Qe("invalid-embedding-index");
    const i = l.embedding;
    if (!Array.isArray(i) || !i.length) throw new Qe("invalid-embedding");
    if (n ??= i.length, i.length !== n) throw new Qe("dimension-mismatch-rebuild");
    let o = 0;
    for (const d of i) {
      if (!Number.isFinite(d)) throw new Qe("invalid-embedding");
      o = Math.max(o, Math.abs(d));
    }
    if (!o) throw new Qe("zero-embedding");
    const u = Math.sqrt(i.reduce((d, v) => d + (v / o) ** 2, 0));
    s[a] = Float32Array.from(i, (d) => d / o / u);
  }
  return s;
}
function wu(e) {
  const t = e;
  return t?.status === 429 || t?.statusCode === 429 || t?.code === "429" || t?.code === "http-429" || e instanceof Error && /\b429\b|rate.limit/i.test(e.message);
}
async function MR(e, t, n) {
  const r = {
    endpoint: El(t.endpoint, "embedding"),
    useProxy: t.useProxy,
    body: { model: t.model.trim(), input: e, ...t.dimensions === null ? {} : { dimensions: t.dimensions } },
    ...n.ephemeralApiKey ? { ephemeralApiKey: n.ephemeralApiKey } : {}
  };
  for (let s = 0; ; s++)
    try {
      const l = await rr(n, (a) => n.requestModel("embedding", r, a));
      if (wu(l)) throw l;
      return IR(l, e.length, t.dimensions);
    } catch (l) {
      if (!wu(l)) throw l;
      const a = 100 * 2 ** s;
      if (s >= 2 || performance.now() + a >= n.deadline)
        throw new Qe(mr(l, "embedding-rate-limit"));
      await rr(n, (i) => new Promise((o) => {
        const u = setTimeout(o, a);
        i.addEventListener("abort", () => clearTimeout(u), { once: !0 });
      }));
    }
}
async function _a(e, t, n, r = "document") {
  const s = r === "query" ? e.map((o) => RR(o, t.queryInstruction)) : e, l = Kf(t), a = [];
  let i = t.dimensions;
  return await rr(n, (o) => Vf(Math.ceil(s.length / l), 2, async (u) => {
    zt({ ...n, signal: o });
    const d = u * l, v = await MR(s.slice(d, d + l), t, { ...n, signal: o });
    if (i ??= v[0].length, v[0].length !== i) throw new Qe("dimension-mismatch-rebuild");
    v.forEach((m, x) => {
      a[d + x] = m;
    });
  })), a;
}
function Pn(e) {
  return typeof e != "string" || !/^persist[\\/]/.test(e.trim()) || e.includes(":") || e.split(/[\\/]/).some((t) => /^\.{1,2}$/.test(t.trim())) ? null : ln(e);
}
function AR(e, t) {
  if (!e || e.stateMismatch) return null;
  const n = /* @__PURE__ */ new Set();
  for (const o of e.files) {
    if (o.deletedInTarget || o.source === "manual") continue;
    const u = Pn(o.path);
    u && n.add(u);
  }
  if (t.explicitFilePath != null) {
    const o = Pn(t.explicitFilePath);
    return t.allowCustomFilePath && o && n.has(o) ? { path: o, pathSource: "tool-arg" } : null;
  }
  if (t.mode === "manual") {
    const o = Pn(t.manualPath ?? "");
    return o && n.has(o) ? { path: o, pathSource: "manual" } : null;
  }
  const r = "persist/memory/summaries.md", s = "persist/summaries.md";
  if (n.has(r)) return { path: r, pathSource: "auto-memory" };
  if (n.has(s)) return { path: s, pathSource: "auto-root" };
  const l = Pn(t.preferredPath ?? ""), a = [...n].filter((o) => o.endsWith("/summaries.md")), i = l && a.includes(l) ? l : a.sort((o, u) => o.split("/").length - u.split("/").length || (o < u ? -1 : 1))[0];
  return i ? { path: i, pathSource: "auto-manifest" } : null;
}
function za(e) {
  return e.replace(/\{{2,}/g, (t) => "｛".repeat(t.length)).replace(/\}{2,}/g, (t) => "｝".repeat(t.length));
}
function LR(e, t = []) {
  const [n, r] = t.length ? t : [e.defaultFrom, e.defaultTo];
  function s(m) {
    return typeof m == "number" ? m : typeof m == "string" && /^\d+$/.test(m.trim()) ? Number(m) : 0;
  }
  const l = s(n), a = s(r), i = (m) => ({ text: "", range: void 0, reason: m });
  if (!e.windowEnabled) return i("window-disabled");
  if (t.length && t.length !== 2 || !Number.isInteger(l) || !Number.isInteger(a) || l < 1 || a < l || a > 500) return i("invalid-range");
  const o = e.tailLines, u = Math.max(0, o.length - a), d = Math.max(0, o.length - l + 1), v = o.slice(u, d);
  return {
    text: za(v.join(`
`)),
    range: { from: l, to: a, returnedLines: v.length },
    reason: void 0
  };
}
const $R = /* @__PURE__ */ new Set(["的", "了", "着", "啊", "吗", "呢"]);
let xu;
function ku(e) {
  const t = e.normalize("NFKC").toLowerCase(), n = [], r = (s) => {
    !$R.has(s) && /[\p{L}\p{N}]/u.test(s) && n.push("w:" + s);
  };
  if (typeof Intl.Segmenter == "function") {
    xu ??= new Intl.Segmenter("zh-CN", { granularity: "word" });
    for (const s of xu.segment(t))
      s.isWordLike && r(s.segment);
  } else
    for (const [s] of t.matchAll(/\p{Script=Han}|[\p{L}\p{N}]+?(?=\p{Script=Han}|[^\p{L}\p{N}]|$)/gu)) r(s);
  for (const [s] of t.matchAll(/\p{Script=Han}{2,}/gu)) {
    const l = Array.from(s);
    for (let a = 1; a < l.length; a++) n.push("g:" + l[a - 1] + l[a]);
  }
  return n;
}
function PR(e) {
  const t = /* @__PURE__ */ new Map();
  let n = 0;
  const r = e.map((l) => {
    const a = ku(l.text), i = /* @__PURE__ */ new Map();
    for (const o of a) i.set(o, (i.get(o) ?? 0) + 1);
    for (const o of i.keys()) t.set(o, (t.get(o) ?? 0) + 1);
    return n += a.length, { entry: l, counts: i, length: a.length };
  }), s = n / r.length || 1;
  return (l, { k1: a = 1.2, b: i = 0.75 } = {}) => {
    const o = /* @__PURE__ */ new Map();
    for (const d of new Set(ku(l))) {
      const v = t.get(d);
      if (!v) continue;
      const m = Math.log1p((r.length - v + 0.5) / (v + 0.5));
      o.set(d, m * (d.startsWith("g:") ? 0.5 : 1));
    }
    const u = [];
    for (const d of r) {
      let v = 0;
      const m = a * (1 - i + i * d.length / s);
      for (const [x, y] of o) {
        const C = d.counts.get(x);
        C && (v += y * C * (a + 1) / (C + m));
      }
      v > 0 && u.push({ entry: d.entry, score: v });
    }
    return u.sort((d, v) => v.score - d.score);
  };
}
function _u(e, t, n = 0, r = 5) {
  const s = Number.isFinite(r) ? Math.trunc(r) : 5, l = Math.min(60, Math.max(20, s * 3)), a = Math.max(40, l * 2), i = /* @__PURE__ */ new Map();
  function o(d, v) {
    const m = /* @__PURE__ */ new Set();
    for (const [x, { entry: y, score: C }] of d.entries()) {
      if (m.add(y.ordinal), m.size > a) break;
      const L = y.ordinal + ":" + y.chunkIndex, g = i.get(L) ?? { entry: y, score: { queryIndex: n, rrf: 0, finalRank: 0 } }, b = x + 1;
      v === "vector" ? (g.score.cosine = C, g.score.vectorRank = b) : (g.score.bm25 = C, g.score.bm25Rank = b), g.score.rrf += 1 / (60 + b), i.set(L, g);
    }
  }
  o(e, "vector"), o(t, "bm25");
  const u = /* @__PURE__ */ new Map();
  for (const d of i.values()) {
    const v = u.get(d.entry.ordinal);
    (!v || d.score.rrf > v.score.rrf) && u.set(d.entry.ordinal, d);
  }
  return [...u.values()].sort((d, v) => v.score.rrf - d.score.rrf).slice(0, l);
}
function OR({ lineText: e, charStart: t, charEnd: n }, r) {
  if (r <= 0) return "";
  if (r <= 2) return "…";
  const s = t !== void 0 && n !== void 0 ? (t + n) / 2 : 0, l = r - 2;
  let a = Math.floor(s - l / 2), i = a + l;
  return a <= 0 ? (a = 0, i = r - 1) : i >= e.length && (i = e.length, a = i - r + 1), /[\uDC00-\uDFFF]/.test(e.charAt(a)) && a++, /[\uDC00-\uDFFF]/.test(e.charAt(i)) && i--, (a ? "…" : "") + e.slice(a, i) + (i < e.length ? "…" : "");
}
function DR(e, t, n, r = null, s) {
  const l = t.length - n.excludeRecentLines, a = /* @__PURE__ */ new Map(), i = e.map((C, L) => {
    const g = C.filter(({ entry: p, score: _ }) => p.ordinal <= l && (r === null || _.rerank === void 0 || _.rerank >= r));
    g.sort((p, _) => (_.score.rerank ?? -1 / 0) - (p.score.rerank ?? -1 / 0) || _.score.rrf - p.score.rrf);
    const b = /* @__PURE__ */ new Map();
    for (const { entry: p, score: _ } of g) {
      const { lineNo: S, ordinal: k, lineText: A } = p;
      if (b.has(k)) continue;
      b.set(k, p);
      const E = a.get(k) ?? {
        lineNo: S,
        ordinal: k,
        text: A,
        matchedQueries: [],
        scores: [],
        contextBefore: [],
        contextAfter: []
      };
      E.matchedQueries.push(L), E.scores.push({ ..._, queryIndex: L, finalRank: b.size }), a.set(k, E);
    }
    return [...b.values()];
  }), o = /* @__PURE__ */ new Set(), u = [];
  function d(C) {
    s && (C.scores = C.scores.flatMap((L) => s[L.queryIndex].map((g) => ({ ...L, queryIndex: g }))).sort((L, g) => L.queryIndex - g.queryIndex), C.matchedQueries = C.scores.map((L) => L.queryIndex));
  }
  const v = Math.trunc(n.maxTotalChars), m = () => no(u, t).length <= v;
  for (let C = 0; C < n.topK; C++) {
    let L = !1;
    for (const g of i) {
      if (u.length >= n.maxTotalHits) break;
      for (; g.length; ) {
        const b = g.shift(), { ordinal: p } = b;
        if (o.has(p)) continue;
        const _ = a.get(p);
        if (u.push(_), !m()) {
          if (u.length === 1) {
            const S = no([{ ..._, text: "" }], t).length;
            return _.text = OR(b, v - S), d(_), _.text && m() ? u : [];
          }
          u.pop();
          continue;
        }
        d(_), o.add(p), L = !0;
        break;
      }
    }
    if (!L) break;
  }
  const x = u.map(() => !0), y = u.map(() => !0);
  for (let C = 1; C <= n.contextLines; C++)
    for (let L = 0; L < u.length; L++) {
      const g = u[L], b = [];
      x[L] && b.push({ ordinal: g.ordinal - C, before: !0 }), y[L] && b.push({ ordinal: g.ordinal + C, before: !1 });
      for (const { ordinal: p, before: _ } of b) {
        const S = () => {
          _ ? x[L] = !1 : y[L] = !1;
        };
        if (p < 1 || p > l || o.has(p)) {
          S();
          continue;
        }
        const k = t[p - 1];
        if (!k) {
          S();
          continue;
        }
        if (_ ? g.contextBefore.unshift(k.text) : g.contextAfter.push(k.text), !m()) {
          _ ? g.contextBefore.shift() : g.contextAfter.pop(), S();
          continue;
        }
        o.add(p);
      }
    }
  return u;
}
function no(e, t) {
  if (!e.length) return "";
  const n = /* @__PURE__ */ new Map();
  for (const a of e) {
    n.set(a.ordinal, {
      ordinal: a.ordinal,
      lineNo: a.lineNo,
      text: a.text,
      isHit: !0
    });
    const i = a.contextBefore.length;
    for (let o = 0; o < i; o++) {
      const u = a.ordinal - (i - o);
      if (u < 1 || n.has(u)) continue;
      const d = t[u - 1];
      n.set(u, {
        ordinal: u,
        lineNo: d?.lineNo ?? u,
        text: a.contextBefore[o],
        isHit: !1
      });
    }
    for (let o = 0; o < a.contextAfter.length; o++) {
      const u = a.ordinal + 1 + o;
      if (n.has(u)) continue;
      const d = t[u - 1];
      n.set(u, {
        ordinal: u,
        lineNo: d?.lineNo ?? u,
        text: a.contextAfter[o],
        isHit: !1
      });
    }
  }
  const r = [...n.values()].sort((a, i) => a.ordinal - i.ordinal || a.lineNo - i.lineNo);
  if (!r.length) return "";
  const s = [];
  let l = [r[0]];
  for (let a = 1; a < r.length; a++) {
    const i = l[l.length - 1], o = r[a];
    o.ordinal === i.ordinal + 1 ? l.push(o) : (s.push(l), l = [o]);
  }
  return s.push(l), s.map((a) => {
    const i = a[0].lineNo, o = a[a.length - 1].lineNo;
    return [i === o ? `[L${i}]` : `[L${i}-L${o}]`, ...a.map((d) => d.text)].join(`
`);
  }).join(`

`);
}
function cl(e, t, n, r) {
  return e.delete(t), e.set(t, n), e.size > r && e.delete(e.keys().next().value), n;
}
const ts = "recall-index-v1", sa = /^recall-v1-([a-f0-9]{12})-([a-z0-9]{16})$/;
function Ri(e) {
  if (e?.aborted) throw new Qe("cancelled");
}
class Kr extends Qe {
  constructor() {
    super("dimension-mismatch-rebuild");
  }
}
function ro(e) {
  return "recall-v1-" + Ts(e).slice(0, 12) + "-";
}
function ns(e, t) {
  const n = ro(e) + t;
  if (!sa.test(n)) throw new Qe("invalid-vector-table");
  return n;
}
function Yl() {
  let e = Promise.resolve();
  return function(n) {
    const r = e.then(n);
    return e = r.then(() => {
    }, () => {
    }), r;
  };
}
function NR(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = Yl(), s = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), a = 8;
  async function i(S, k) {
    const A = await e.tryGetJson({ table: S, key: k });
    return A.found ? A.value : void 0;
  }
  async function o() {
    return await i(ts, "epoch") ?? 0;
  }
  function u(S, k) {
    return n.get(ns(S, k)) ?? 0;
  }
  async function d() {
    return await i(ts, "catalog") ?? {};
  }
  async function v(S, k) {
    if (S !== await o()) throw new Qe("cache-cleared");
    zt(k);
  }
  async function m(S, k, A) {
    if (!/^[a-z0-9-]+$/.test(k)) throw new Qe("invalid-shard");
    const E = "shard-" + k, [I, z] = await Promise.all([
      i(S, E + ".json"),
      e.getBlob({ table: S, key: E + ".bin" })
    ]);
    if (!I || !z) throw new Qe("invalid-shard");
    if (I.dimensions !== A) throw new Kr();
    if (z.size !== I.hashes.length * A * 4) throw new Qe("invalid-shard");
    return { ...I, data: new Float32Array(await z.arrayBuffer()) };
  }
  async function x(S, k, A) {
    if (Ri(A), !k) return /* @__PURE__ */ new Map();
    const E = k.shards, I = n.get(S), z = s.get(S), K = z && z.dimensions === k.actualDimensions && z.shards.every((U, Z) => E[Z] === U);
    if (K && z.shards.length === E.length)
      return cl(s, S, z, a).vectors;
    const j = new Map(K ? z.vectors : void 0), $ = 6;
    for (let U = K ? z.shards.length : 0; U < E.length; U += $) {
      const Z = await Promise.all(E.slice(U, U + $).map((ne) => m(S, ne, k.actualDimensions)));
      Ri(A);
      for (const { hashes: ne, data: ge, dimensions: re } of Z)
        ne.forEach((de, G) => {
          j.set(de, ge.subarray(G * re, (G + 1) * re));
        });
    }
    if (j.size !== k.count) throw new Qe("invalid-manifest");
    return I === n.get(S) && s.get(S) === z && cl(s, S, { shards: E, dimensions: k.actualDimensions, vectors: j }, a), j;
  }
  async function y(S, k, A) {
    Ri(A);
    const E = ns(S, k), I = await i(E, "manifest"), z = await x(E, I, A);
    return { actualDimensions: I?.actualDimensions ?? null, vectors: new Map(z) };
  }
  function C(S, k, A, E, I, z = u(S, k)) {
    const K = ns(S, k), j = t.get(K) ?? Yl();
    return t.set(K, j), j(async () => {
      if (await v(A, I), z !== u(S, k)) throw new Qe("cache-cleared");
      const $ = await i(K, "manifest"), U = await x(K, $, I.signal), Z = [...E].filter(([ee]) => !U.has(ee));
      if (!Z.length) return 0;
      const ne = $?.actualDimensions ?? Z[0][1].length;
      if (!ne || Z.some(([, ee]) => ee.length !== ne))
        throw new Kr();
      const ge = Z.map(([ee]) => ee), re = ($?.shards.length ?? 0) + "-" + Ts(ge.join(":")).slice(0, 16), de = "shard-" + re, G = new Float32Array(ne * Z.length);
      Z.forEach(([, ee], Re) => G.set(ee, Re * ne));
      const W = {
        count: U.size + Z.length,
        actualDimensions: ne,
        estimatedBytes: ($?.estimatedBytes ?? 0) + G.byteLength
      }, O = [...$?.shards ?? [], re];
      return await v(A, I), await e.setBlob({ table: K, key: de + ".bin", data: new Uint8Array(G.buffer, G.byteOffset, G.byteLength) }), await e.setJson({ table: K, key: de + ".json", value: { hashes: ge, dimensions: ne } }), await r(async () => {
        const ee = await d();
        await v(A, I), await e.setJson({ table: K, key: "manifest", value: { ...W, shards: O } });
        for (const [Re, Ae] of Z) U.set(Re, Ae);
        cl(s, K, { shards: O, dimensions: ne, vectors: U }, a), await e.setJson({ table: ts, key: "catalog", value: { ...ee, [K]: W } });
      }), Z.length;
    });
  }
  async function L(S, k) {
    const A = ns(S, k), E = ro(S), I = await r(async () => {
      const [$, U] = await Promise.all([d(), e.listTables()]), Z = { ...$ };
      let ne = !1;
      for (const ge of /* @__PURE__ */ new Set([A, ...U, ...Object.keys($)])) {
        if (!ge.startsWith(E) || !sa.test(ge)) continue;
        const re = await i(ge, "manifest");
        if (!re) {
          Z[ge] && (delete Z[ge], ne = !0);
          continue;
        }
        const { count: de, actualDimensions: G, estimatedBytes: W } = re, O = $[ge];
        (O?.count !== de || O.actualDimensions !== G || O.estimatedBytes !== W) && (Z[ge] = { count: de, actualDimensions: G, estimatedBytes: W }, ne = !0);
      }
      return ne && await e.setJson({ table: ts, key: "catalog", value: Z }), Z;
    });
    let z = 0, K = 0, j = 0;
    for (const [$, U] of Object.entries(I))
      !sa.test($) || !$.startsWith(E) || (j += U.estimatedBytes, $ !== A && (z++, K += U.count));
    return { oldModelBuckets: z, oldModelEntries: K, estimatedBytes: j };
  }
  const g = Yl();
  function b(S, k) {
    const A = t.get(S) ?? Yl();
    return t.set(S, A), A(async () => {
      if (k && (await v(k.epoch, k.budget), k.revision !== (n.get(S) ?? 0)))
        throw new Qe("cache-cleared");
      await e.deleteTable({ table: S }), s.delete(S), await i(S, "manifest") && await e.setJson({ table: S, key: "manifest", value: null }), k ? n.set(S, k.revision + 1) : n.delete(S), await r(async () => {
        const E = { ...await d() };
        delete E[S], await e.setJson({ table: ts, key: "catalog", value: E });
      });
    });
  }
  function p(S, k, A, E, I) {
    const z = ns(S, k);
    return g(async () => (await b(z, { epoch: A, revision: E, budget: I }), E + 1));
  }
  function _(S, k, A) {
    return g(async () => {
      if (S !== "all" && !k) throw new Qe("missing-chat");
      if (S === "old-models" && !A) throw new Qe("missing-model");
      await r(async () => {
        await e.setJson({ table: ts, key: "epoch", value: await o() + 1 });
      });
      const E = /* @__PURE__ */ new Set([...await e.listTables(), ...t.keys(), ...Object.keys(await d())]);
      for (const I of E)
        sa.test(I) && (S !== "all" && !I.startsWith(ro(k)) || S === "old-models" && I === ns(k, A) || await b(I));
    });
  }
  return { epoch: o, modelRevision: u, read: y, commit: C, stats: L, clearCache: _, resetModel: p, flights: l };
}
const Su = /* @__PURE__ */ new WeakMap();
function Yf(e) {
  const t = Su.get(e) ?? NR(e);
  return Su.set(e, t), t;
}
let FR = 0;
function la(e, t) {
  const n = Date.now();
  return {
    id: n.toString(36) + "-" + (++FR).toString(36),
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
function Jt(e) {
  return typeof e != "string" ? "" : e.replace(/authorization\s*[:=][^\r\n]*/gi, "[redacted]").replace(/(?:bearer\s+|(?:api[_-]?key|secret|token)["']?\s*[:=]\s*["']?)[^\s,;"']+/gi, "[redacted]").replace(/\bsk-[\w-]+/gi, "[redacted]");
}
function UR(e) {
  const { queryIndex: t, cosine: n, vectorRank: r, bm25: s, bm25Rank: l, rrf: a, rerank: i, rerankFallback: o, finalRank: u } = e;
  return { queryIndex: t, cosine: n, vectorRank: r, bm25: s, bm25Rank: l, rrf: a, rerank: i, rerankFallback: o, finalRank: u };
}
function BR(e) {
  return {
    lineNo: e.lineNo,
    ordinal: e.ordinal,
    text: Jt(e.text),
    matchedQueries: e.matchedQueries.filter(Number.isInteger),
    scores: e.scores.map(UR),
    contextBefore: e.contextBefore.map(Jt),
    contextAfter: e.contextAfter.map(Jt)
  };
}
function so(e) {
  const { readMs: t, embeddingMs: n, bm25Ms: r, rerankMs: s, totalMs: l } = e.timings, a = e.windowRange;
  return {
    id: Jt(e.id),
    at: e.at,
    kind: e.kind,
    status: e.status,
    stableChatId: Jt(e.stableChatId),
    generationId: e.generationId && Jt(e.generationId),
    generationType: e.generationType,
    runId: e.runId && Jt(e.runId),
    sourceRunId: e.sourceRunId && Jt(e.sourceRunId),
    stateId: e.stateId && Jt(e.stateId),
    messageIndex: e.messageIndex,
    filePath: e.filePath && Jt(e.filePath),
    macroExpanded: e.macroExpanded,
    windowRange: a && { from: a.from, to: a.to, totalLines: a.totalLines, returnedLines: a.returnedLines },
    timings: { readMs: t, embeddingMs: n, bm25Ms: r, rerankMs: s, totalMs: l },
    cacheHits: e.cacheHits,
    embeddedCount: e.embeddedCount,
    hits: e.hits.map(BR),
    queries: e.queries.map(Jt),
    renderedPreview: e.renderedPreview && Jt(e.renderedPreview).slice(0, 500),
    reasons: e.reasons.filter((i) => typeof i == "string" && /^[a-z0-9-]{1,80}$/.test(i)).map(Jt)
  };
}
function HR() {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  function r() {
    for (const u of n)
      try {
        u();
      } catch {
      }
  }
  function s(u) {
    const d = t.get(u.stableChatId) ?? { entries: [], next: 0 };
    d.entries[d.next] = so(u), d.next = (d.next + 1) % 100, cl(t, u.stableChatId, d, 50), r();
  }
  function l(u) {
    const d = [];
    for (const [v, { entries: m, next: x }] of t)
      if (!(u !== void 0 && v !== u))
        for (let y = 1; y <= m.length; y++)
          d.push(so(m[(x - y + 100) % 100]));
    return u === void 0 ? d.sort((v, m) => m.at - v.at) : d;
  }
  function a(u) {
    return n.add(u), () => {
      n.delete(u);
    };
  }
  function i(u) {
    u === void 0 ? t.clear() : t.delete(u), r();
  }
  function o() {
    n.clear(), t.clear();
  }
  return { record: s, getTraces: l, subscribeTraces: a, clearTraces: i, dispose: o };
}
function jo(e) {
  return new Map(e.map((t) => [t.hash, t]));
}
async function Tu(e, t, n, r, s) {
  const l = t?.stableChatId ?? "", a = kl(r), i = jo(n?.entries ?? []), [o, u] = e && l ? await Promise.all([
    e.read(l, a, s),
    e.stats(l, a)
  ]) : [null, { oldModelBuckets: 0, oldModelEntries: 0, estimatedBytes: 0 }];
  let d = 0;
  for (const v of i.keys()) o?.vectors.has(v) && d++;
  return {
    stableChatId: l,
    modelFingerprint: a,
    actualDimensions: o?.actualDimensions ?? null,
    resolvedPath: n?.path ?? null,
    pathSource: n?.pathSource ?? null,
    baseMessageIndex: t?.messageIndex ?? null,
    baseStateId: t?.stateId ?? null,
    totalLogicalLines: n?.logicalLines.length ?? 0,
    uniqueEntries: i.size,
    indexedUnique: d,
    pendingUnique: i.size - d,
    otherBranchEntries: (o?.vectors.size ?? 0) - d,
    ...u
  };
}
async function Qf(e, t, n, r, s) {
  const l = kl(r), a = e?.modelRevision(n, l) ?? 0, i = s?.force ? null : await e?.read(n, l, s?.signal);
  if (i && r.dimensions !== null && i.actualDimensions !== null && i.actualDimensions !== r.dimensions)
    throw new Kr();
  if (i) {
    for (const o of i.vectors.values())
      if (o.length !== i.actualDimensions) throw new Kr();
  }
  return {
    store: e,
    epoch: t,
    revision: a,
    chatId: n,
    fingerprint: l,
    vectors: i?.vectors ?? /* @__PURE__ */ new Map(),
    dimensions: i?.actualDimensions ?? r.dimensions
  };
}
function zR(e, t, n, r) {
  const { store: s, epoch: l, revision: a, chatId: i, fingerprint: o } = e, u = s?.flights ?? /* @__PURE__ */ new Map(), d = [Ts(i), o, l, a].join(":") + ":";
  return rr(r, async (v) => {
    const m = t.filter((p) => !u.has(d + p.hash));
    if (m.length) {
      const p = {
        controller: new AbortController(),
        subscribers: 0,
        keys: m.map((S) => d + S.hash)
      }, _ = Promise.resolve().then(() => _a(
        m.map((S) => S.text),
        n,
        { ...r, signal: p.controller.signal, deadline: 1 / 0 }
      ));
      p.keys.forEach((S, k) => u.set(S, { batch: p, vector: _.then((A) => A[k]) }));
    }
    const x = t.map((p) => u.get(d + p.hash)), y = new Set(x.map((p) => p.batch));
    for (const p of y) p.subscribers++;
    const C = () => {
      for (const p of y)
        if (p.subscribers--, !(p.subscribers > 0)) {
          for (const _ of p.keys) u.delete(_);
          p.controller.abort();
        }
    };
    v.addEventListener("abort", C, { once: !0 });
    const L = { signal: v, deadline: r.deadline }, g = await Promise.all(x.map((p) => p.vector));
    if (zt(L), e.dimensions ??= g[0].length, g.some((p) => p.length !== e.dimensions)) throw new Kr();
    const b = new Map(t.map(({ hash: p }, _) => [p, g[_]]));
    s && await s.commit(i, o, l, b, L, a), zt(L);
    for (const [p, _] of b) e.vectors.set(p, _);
    return m.length;
  });
}
async function Xf(e, t, n, r, s = 1 / 0, l, a) {
  a?.force && (zt(r), e.store && (e.revision = await e.store.resetModel(e.chatId, e.fingerprint, e.epoch, e.revision, r)), e.vectors.clear(), e.dimensions = n.dimensions);
  const i = jo(t), o = [...i.values()].filter((y) => !e.vectors.has(y.hash)), u = i.size - o.length, d = Kf(n), v = Math.min(s, Math.ceil(o.length / d));
  let m = 0, x = u;
  for (let y = 0; y < v; y++) {
    zt(r);
    const C = y * d, L = o.slice(C, C + d), g = { totalUnique: i.size, cachedUnique: u, currentBatch: y + 1, totalBatches: v };
    l?.({ ...g, phase: "embedding", completedUnique: x, newlyEmbedded: m }), m += await zR(e, L, n, r), x += L.length, l?.({ ...g, phase: "saving", completedUnique: x, newlyEmbedded: m });
  }
  return m;
}
async function Jf(e, t, n, r) {
  if (!t.length) return [];
  const s = await rr(r, (i) => r.requestModel("rerank", {
    endpoint: El(n.endpoint, "rerank"),
    useProxy: n.useProxy,
    body: { model: n.model.trim(), query: e, documents: t, top_n: t.length, return_documents: !1 },
    ...r.ephemeralApiKey ? { ephemeralApiKey: r.ephemeralApiKey } : {}
  }, i)), l = s?.results ?? s?.data;
  if (!Array.isArray(l) || l.length !== t.length) throw new Qe("invalid-rerank-count");
  const a = [];
  for (const i of l) {
    const o = i?.index, u = i?.relevance_score ?? i?.score;
    if (!Number.isInteger(o) || o < 0 || o >= t.length || a[o] !== void 0 || !Number.isFinite(u)) throw new Qe("invalid-rerank-result");
    a[o] = u;
  }
  return a;
}
async function Cu(e) {
  try {
    const t = e.getStore(), n = t ? Yf(t) : null;
    return { store: n, epoch: await n?.epoch() ?? 0 };
  } catch {
    return null;
  }
}
function KR(e, t, n) {
  const r = [];
  for (const s of t) {
    const l = n.vectors.get(s.hash);
    if (!l) continue;
    let a = 0;
    for (let i = 0; i < e.length; i++) a += e[i] * l[i];
    r.push({ entry: s, score: Math.max(-1, Math.min(1, a)) });
  }
  return r.sort((s, l) => l.score - s.score);
}
function qR(e) {
  const t = /* @__PURE__ */ new Map();
  function n() {
    const s = e.getStore();
    return s ? Yf(s) : null;
  }
  async function r(s, l, a, i) {
    const o = i?.started ?? performance.now(), u = s.mode === "push", d = Math.max(0, l.deadline - o), v = u ? Math.min(l.deadline, i?.frame.prewarmDeadline ?? o + a.push.timeoutMs) : Math.min(l.deadline - Math.min(100, d / 10), o + 41900), { source: m } = l, x = la(s.mode, m.stableChatId);
    x.runId = m.runId, m.kind === "committed" && (x.stateId = m.stateId, x.messageIndex = m.messageIndex), i && (x.generationId = i.frame.id, x.generationType = i.frame.type), x.queries = s.queries.map((G) => Vo(G.trim()).trimEnd());
    const y = /* @__PURE__ */ new Map();
    x.queries.forEach((G, W) => {
      if (!G) return;
      const O = y.get(G);
      O ? O.push(W) : y.set(G, [W]);
    });
    const C = [...y.keys()], L = C.length === x.queries.length ? void 0 : [...y.values()], g = /* @__PURE__ */ new Set();
    let b = i?.document ?? null, p = [];
    const _ = s.mode === "sandbox" ? s.rerankOverride : void 0, S = { ...a.rerank };
    _?.enabled !== void 0 && (S.enabled = _.enabled), _?.threshold !== void 0 && (S.threshold = Wf(_.threshold));
    let k;
    const A = s.mode === "sandbox" || a.enabled && (u ? a.push.enabled : a.pull.enabled), E = s.filePath === void 0 ? void 0 : Pn(s.filePath), I = s.filePath !== void 0 && (!E || s.mode !== "sandbox" && !a.pull.allowCustomFilePath), z = u ? F.pushTopK : s.mode === "sandbox" ? F.sandboxTopK : F.pullTopK, K = u ? F.pushMaxChars : F.pullMaxTotalChars, j = {
      topK: vt(s.topK, z),
      excludeRecentLines: vt(s.excludeRecentLines, F.excludeRecentLines),
      contextLines: vt(s.contextLines, F.contextLines),
      maxTotalHits: vt(s.maxTotalHits, F.maxTotalHits),
      // An explicit output budget can be tighter than the minimum in the settings UI.
      maxTotalChars: vt(s.maxTotalChars, { min: 0, max: K.max }),
      rerankEnabled: S.enabled,
      rerankThreshold: S.threshold,
      filePath: I ? void 0 : E ?? void 0
    };
    let $, U = o;
    function Z(G, W = performance.now()) {
      $ = G, U = W;
    }
    function ne() {
      $ && (x.timings[$] = performance.now() - U), $ = void 0;
    }
    async function ge(G) {
      const W = { ...l, signal: G, deadline: v }, O = i?.snapshot ?? Cu(e);
      Z("readMs", o);
      try {
        b ??= await e.loadDocument(W, E ?? void 0), zt(W);
      } finally {
        ne();
      }
      if (!b) {
        g.add("no-document");
        return;
      }
      x.filePath = b.path, j.filePath = b.path;
      const ee = b.logicalLines.length - j.excludeRecentLines, Re = b.entries.filter((He) => He.ordinal <= ee);
      if (!Re.length) return;
      Z("bm25Ms");
      let Ae;
      try {
        const He = [b.sha256, b.path, j.excludeRecentLines].join(":"), qe = cl(t, He, t.get(He) ?? PR(Re), 4);
        Ae = C.map((xe) => qe(xe)), p = Ae.map((xe, ze) => _u([], xe, ze, j.topK));
      } finally {
        ne();
      }
      zt(W), Z("embeddingMs");
      const Ue = { requestModel: e.requestModel, signal: G, deadline: v };
      try {
        const He = await O;
        if (zt(W), !He) g.add("store-unavailable");
        else if (await e.hasCredential("embedding")) {
          const qe = await Qf(He.store, He.epoch, m.stableChatId, a.embedding, { signal: G });
          for (const ze of jo(Re).keys()) qe.vectors.has(ze) && x.cacheHits++;
          const xe = await _a(C, a.embedding, Ue, "query");
          if (qe.dimensions ??= xe[0].length, xe[0].length !== qe.dimensions) throw new Qe("dimension-mismatch-rebuild");
          try {
            const ze = v - performance.now(), M = !u && S.enabled && ze > 1500 ? Math.min(2500, Math.floor(ze * 0.25)) : Math.min(75, ze / 5);
            await rr({ signal: G, deadline: v - M }, (P) => Xf(
              qe,
              Re,
              a.embedding,
              { ...Ue, signal: P, deadline: v - M },
              u ? 1 : 1 / 0,
              (Y) => {
                x.embeddedCount = Y.newlyEmbedded;
              }
            ));
          } catch (ze) {
            g.add(mr(ze, "index-incomplete"));
          }
          Re.some((ze) => !qe.vectors.has(ze.hash)) && g.add("index-incomplete"), zt(W), p = Ae.map((ze, M) => _u(KR(xe[M], Re, qe), ze, M, j.topK));
        } else g.add("embedding-unconfigured");
      } catch (He) {
        g.add(mr(He, "embedding-failed"));
      } finally {
        ne();
      }
      if (zt(W), !(!S.enabled || !p.some((He) => He.length))) {
        Z("rerankMs");
        try {
          const He = await e.hasCredential("rerank").catch(() => !1);
          await Vf(C.length, S.concurrency, async (qe) => {
            const xe = p[qe];
            if (xe.length)
              try {
                if (!He) throw new Qe("rerank-unconfigured");
                const ze = await Jf(C[qe], xe.map((M) => M.entry.text), S, Ue);
                xe.forEach((M, P) => {
                  M.score.rerank = ze[P];
                });
              } catch (ze) {
                g.add(mr(ze, "rerank-failed"));
                for (const M of xe) M.score.rerankFallback = !0;
              }
          });
        } finally {
          ne();
        }
      }
    }
    if (!A || !C.length || I)
      k = "skipped", g.add(A ? I ? "invalid-file-path" : "empty-query" : "disabled");
    else
      try {
        await rr({ signal: l.signal, deadline: v }, ge);
      } catch (G) {
        const W = mr(G, "search-failed");
        W === "timeout" ? k = u ? "timeout" : "partial" : k = W === "cancelled" ? "cancelled" : "error", g.add(W);
      } finally {
        ne();
      }
    if (b && k !== "cancelled") {
      if (S.enabled)
        for (const G of p)
          for (const W of G) W.score.rerank === void 0 && (W.score.rerankFallback = !0);
      x.hits = DR(
        p,
        b.logicalLines,
        j,
        S.enabled ? S.threshold : null,
        L
      );
    }
    const re = za(
      b ? no(x.hits, b.logicalLines) : ""
    );
    x.renderedPreview = re, b?.incomplete && g.add(b.incompleteReason || "events-truncated"), k !== "cancelled" && (b?.incomplete || g.has("index-incomplete")) && (k = "partial"), x.reasons = [...g];
    const de = !!b?.incomplete || g.size > 0 && !g.has("no-document") && k !== "skipped";
    return x.status = k ?? (de ? "partial" : x.hits.length ? "ok" : "empty"), x.timings.totalMs = performance.now() - o, { hits: x.hits, partial: de, reasons: x.reasons, traceId: x.id, trace: so(x), renderedText: re, appliedParams: j };
  }
  return { getStore: n, search: r, snapshot: () => Cu(e), dispose: () => t.clear() };
}
function WR(e, t) {
  try {
    const n = new URL(e);
    if (n.protocol !== "https:" && n.protocol !== "http:") return "";
    const r = n.origin + n.pathname, s = t?.trim();
    return s && (r.includes(s) || r.includes(encodeURIComponent(s))) ? "" : r.replace(/\bsk-[\w-]+/gi, "[redacted]");
  } catch {
    return "";
  }
}
function VR(e, t) {
  const n = "host" in e ? e.host : e;
  let r = Ur("host" in e ? e.initialSettings ?? e.settings : t);
  const s = qR(n), l = HR(), a = new AbortController(), i = /* @__PURE__ */ new WeakSet();
  let o = 0, u = new AbortController(), d = !1, v = 0;
  function m(g) {
    return g ? AbortSignal.any([g, u.signal]) : u.signal;
  }
  function x(g, b, p = 1 / 0) {
    return { id: "recall-" + ++v, source: g, signal: b, deadline: p, cacheEpoch: 0, configRevision: o };
  }
  async function y(g) {
    const b = r;
    if (!b.enabled || !g.eligible || g.agentResume || g.dryRun || !b.window.enabled && !b.push.enabled) return null;
    const p = m(g.signal), _ = performance.now(), S = g.prewarmDeadline ?? _ + b.push.timeoutMs;
    let k;
    const A = await rr({ signal: p, deadline: S }, async ($) => {
      const U = await n.resolveBase({ ...g, signal: $ });
      if (!U || U.stableChatId !== g.stableChatId) return null;
      const Z = x(U, $, S), ne = b.push.enabled ? s.snapshot() : void 0;
      zt(Z);
      const ge = await n.loadDocument(Z);
      return ge && { document: ge, source: U, task: Z, snapshot: ne };
    }).catch(($) => (k = mr($, "read-failed"), null));
    if (p.aborted) return null;
    if (!A) {
      if (g.latePrewarm) {
        const $ = la(b.push.enabled ? "push" : "window", g.stableChatId);
        $.generationId = g.id, $.generationType = g.type, $.status = k === "timeout" ? "timeout" : k ? "error" : "empty", $.reasons.push(k ?? "no-document", "late-prewarm"), $.timings.totalMs = $.timings.readMs = performance.now() - _, l.record($);
      }
      return null;
    }
    const { document: E, source: I, task: z } = A, K = E.logicalLines.slice(-500).map(($) => $.text), j = {
      schemaVersion: 1,
      generationId: g.id,
      stableChatId: g.stableChatId,
      sourceRunId: I.runId,
      sourceStateId: I.stateId,
      sourcePath: E.path,
      sourceFileSha256: E.sha256,
      tailLines: Object.freeze(K),
      totalLines: E.logicalLines.length,
      defaultFrom: b.window.from,
      defaultTo: b.window.to,
      windowEnabled: b.window.enabled,
      pushEnabled: b.push.enabled,
      pushText: ""
    };
    if (b.push.enabled) {
      const $ = b.push, U = TR(g.latestUserMessage, K, $), Z = await s.search({
        mode: "push",
        queries: U ? [U] : [],
        topK: $.topK,
        excludeRecentLines: $.excludeRecentLines,
        contextLines: $.contextLines,
        maxTotalHits: $.topK,
        maxTotalChars: $.maxChars
      }, { ...z, signal: p }, b, { document: E, frame: g, started: _, snapshot: A.snapshot });
      if (p.aborted) return null;
      j.pushText = Z.renderedText, j.pushTraceId = Z.traceId, g.latePrewarm && Z.trace.reasons.push("late-prewarm"), l.record(Z.trace);
    } else if (g.latePrewarm) {
      i.add(j);
      const $ = la("window", I.stableChatId);
      $.generationId = g.id, $.generationType = g.type, $.sourceRunId = I.runId, $.stateId = I.stateId, $.filePath = E.path, $.macroExpanded = !1, $.status = K.length ? "ok" : "empty", $.reasons.push("late-prewarm"), $.timings.totalMs = $.timings.readMs = performance.now() - _, l.record($);
    }
    return Object.freeze(j);
  }
  return {
    getSettings: () => Ur(r),
    updateSettings(g) {
      if (d) return;
      const b = Ur(g);
      JSON.stringify(r) !== JSON.stringify(b) && (r = b, o++, u.abort(), u = new AbortController());
    },
    getConfigRevision: () => o,
    prewarm: y,
    rebuild: async (g, b, p, _) => {
      const S = r.embedding, k = x(g, m(b));
      let A = {
        phase: "scanning",
        totalUnique: 0,
        completedUnique: 0,
        cachedUnique: 0,
        newlyEmbedded: 0,
        currentBatch: 0,
        totalBatches: 0
      };
      const E = (I) => {
        A = I, p({ ...I });
      };
      E(A);
      try {
        return await rr(k, async (I) => {
          const z = s.getStore();
          if (!z) throw new Qe("store-unavailable");
          k.cacheEpoch = await z.epoch();
          const K = await n.loadDocument({ ...k, signal: I });
          if (!K) throw new Qe("no-document");
          const j = { ...k, signal: I, requestModel: n.requestModel }, $ = K.entries, U = async (ne) => {
            const ge = await Qf(z, k.cacheEpoch, g.stableChatId, S, { force: ne, signal: I }), re = $.some((de) => !ge.vectors.has(de.hash));
            if (re && !await n.hasCredential("embedding")) throw new Qe("embedding-unconfigured");
            if (!re && $.length && S.dimensions === null && await n.hasCredential("embedding")) {
              const [de] = await _a([$[0].text], S, j);
              if (de.length !== ge.dimensions) throw new Kr();
            }
            await Xf(ge, $, S, j, 1 / 0, E, { force: ne });
          };
          try {
            await U(_?.force === !0);
          } catch (ne) {
            if (_?.force || !(ne instanceof Kr)) throw ne;
            await U(!0);
          }
          const Z = await Tu(z, g, K, S, I);
          return zt({ ...k, signal: I }), E({
            ...A,
            phase: "done",
            totalUnique: Z.uniqueEntries,
            completedUnique: Z.indexedUnique,
            cachedUnique: Z.indexedUnique - A.newlyEmbedded
          }), Z;
        });
      } catch (I) {
        const z = mr(I, "rebuild-failed");
        throw E({ ...A, phase: z === "cancelled" ? "cancelled" : "error", message: z }), new Qe(z);
      }
    },
    testModel: async (g, b = {}, p) => {
      const _ = performance.now(), S = to(r, { [g]: Object.fromEntries(
        Object.entries(b).filter(([, z]) => z !== void 0)
      ) }), k = El(S[g].endpoint, g), A = g === "embedding" && !!S.embedding.queryInstruction, E = {
        signal: p ? AbortSignal.any([p, a.signal]) : a.signal,
        deadline: _ + 41900,
        requestModel: n.requestModel,
        ephemeralApiKey: b.ephemeralApiKey
      }, I = WR(k, b.ephemeralApiKey);
      try {
        const z = g === "embedding" ? { dimensions: (await _a(["连接测试"], S.embedding, E, "query"))[0].length, testedWithInstruction: A } : { sampleScores: await Jf("记忆", ["记忆召回", "天气预报"], S.rerank, E) };
        return { ok: !0, service: g, resolvedUrl: I, latencyMs: performance.now() - _, ...z };
      } catch (z) {
        const K = mr(z);
        return {
          ok: !1,
          service: g,
          resolvedUrl: I,
          latencyMs: performance.now() - _,
          errorCode: K,
          errorMessage: K,
          testedWithInstruction: A
        };
      }
    },
    async search(g, b) {
      const p = await s.search(g, { ...b, signal: m(b.signal) }, r);
      return d || l.record(p.trace), p;
    },
    async inspectIndex(g) {
      const b = r.embedding, { signal: p } = u, _ = g ? await n.loadDocument(x(g, p)) : null;
      return Tu(s.getStore(), g, _, b, p);
    },
    async clearCache(g, b) {
      const p = s.getStore();
      if (!p) throw new Qe("store-unavailable");
      const _ = g === "all" ? void 0 : b ?? (await n.resolveCurrentChatBase())?.stableChatId;
      await p.clearCache(g, _, kl(r.embedding));
    },
    getTraces: l.getTraces,
    subscribeTraces: l.subscribeTraces,
    clearTraces: l.clearTraces,
    recordWindowExpansion(g, b) {
      if (d) return;
      const p = la("window", g.stableChatId);
      p.generationId = g.generationId, p.sourceRunId = g.sourceRunId, p.stateId = g.sourceStateId, p.filePath = g.sourcePath, p.windowRange = { ...b, totalLines: g.totalLines }, p.macroExpanded = !0, i.has(g) && p.reasons.push("late-prewarm"), p.status = b.returnedLines ? "ok" : "empty", l.record(p);
    },
    dispose() {
      d = !0, a.abort(), u.abort(), s.dispose(), l.dispose();
    }
  };
}
function jR(e) {
  if (e?.status === 404) return !0;
  const n = String(e ?? "");
  return /\b404\b|Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(n);
}
const Ii = "tt-persist-reader", Mi = "recall-secrets-v1", Ql = ["embedding", "rerank"], Eu = 200;
class Ai extends Error {
  code;
  constructor(t, n = "credential-error") {
    super(t), this.name = "RecallCredentialError", this.code = n;
  }
}
function rs(e) {
  const t = e.trim();
  if (!t) return "";
  if (t.length < 8)
    return "****";
  const n = t.match(/^[A-Za-z]{2,4}-/);
  return n && t.length >= 10 ? `${n[0]}***${t.slice(-4)}` : `***${t.slice(-4)}`;
}
function Li(e, t, n = []) {
  let r = t instanceof Error ? t.message : typeof t == "string" ? t : "";
  for (const l of n) {
    const a = typeof l == "string" ? l.trim() : "";
    a.length >= 4 && (r = r.split(a).join("[REDACTED]"));
  }
  r = r.replace(/authorization\s*:\s*[^\r\n,;]+/gi, "Authorization: [REDACTED]").replace(/\bbearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/\b(api[_-]?key|token|secret)\s*[:=]\s*["']?[^\s"'&,;]+["']?/gi, "$1=[REDACTED]").replace(/\bsk-[A-Za-z0-9_-]{6,}\b/g, "sk-[REDACTED]").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim();
  const s = r ? `${e}: ${r}` : e;
  return s.length > Eu ? `${s.slice(0, Eu - 1)}…` : s;
}
function GR(e) {
  if (!e || typeof e != "object") return null;
  const t = e.apiKey;
  if (typeof t != "string") return null;
  const n = t.trim();
  return n.length > 0 ? n : null;
}
function YR(e, t = "extension-store") {
  let n = t;
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let l = Promise.resolve();
  function a(E) {
    const I = l.then(E, E);
    return l = I.then(
      () => {
      },
      () => {
      }
    ), I;
  }
  async function i(E, I) {
    if (!I?.bypassCache && s.has(E)) {
      const K = s.get(E);
      return K ? { status: "found", key: K } : { status: "missing" };
    }
    const z = e();
    if (!z?.tryGetJson)
      return { status: "missing" };
    try {
      const K = await z.tryGetJson({
        namespace: Ii,
        table: Mi,
        key: E
      }), j = K?.found ? GR(K.value) : null;
      return s.set(E, j), j ? { status: "found", key: j } : { status: "missing" };
    } catch (K) {
      return {
        status: "error",
        error: Li("Failed to read credential from extension store", K)
      };
    }
  }
  async function o(E) {
    const I = e();
    if (!I)
      return s.set(E, null), { ok: !0 };
    if (!I.deleteJson)
      return { ok: !1, error: "Extension store does not support deleting credentials" };
    try {
      return await I.deleteJson({
        namespace: Ii,
        table: Mi,
        key: E
      }), s.set(E, null), { ok: !0 };
    } catch (z) {
      return jR(z) ? (s.set(E, null), { ok: !0 }) : {
        ok: !1,
        error: Li("Failed to delete credential from extension store", z)
      };
    }
  }
  async function u(E, I) {
    const z = e();
    if (!z?.setJson)
      return { ok: !1, error: "Extension store is unavailable" };
    try {
      return await z.setJson({
        namespace: Ii,
        table: Mi,
        key: E,
        value: { apiKey: I }
      }), s.set(E, I), { ok: !0 };
    } catch (K) {
      return {
        ok: !1,
        error: Li("Failed to save credential to extension store", K, [I])
      };
    }
  }
  async function d(E, I) {
    const z = ($) => I ? { ...$, error: I } : $;
    if (n === "session") {
      const $ = r.get(E);
      return z($ ? {
        configured: !0,
        storage: "session",
        maskedPreview: rs($)
      } : { configured: !1, storage: "none" });
    }
    const K = await i(E);
    if (K.status === "found")
      return z({
        configured: !0,
        storage: "extension-store",
        maskedPreview: rs(K.key)
      });
    if (K.status === "error") {
      const $ = s.get(E), U = r.get(E), Z = $ ?? U, ne = I ?? K.error, ge = {
        configured: !0,
        storage: $ ? "extension-store" : U ? "session" : "extension-store",
        error: ne
      };
      return Z && (ge.maskedPreview = rs(Z)), ge;
    }
    const j = r.get(E);
    return z(j ? {
      configured: !0,
      storage: "session",
      maskedPreview: rs(j)
    } : { configured: !1, storage: "none" });
  }
  async function v(E) {
    if (n === "session")
      return r.get(E) ?? null;
    const I = await i(E);
    return I.status === "found" ? I.key : I.status === "error" ? s.get(E) ?? r.get(E) ?? null : r.get(E) ?? null;
  }
  async function m(E) {
    const I = await o(E);
    return I.ok ? (r.delete(E), { configured: !1, storage: "none" }) : await d(E, I.error);
  }
  async function x(E, I) {
    const z = typeof I == "string" ? I.trim() : "";
    if (!z)
      return await m(E);
    if (n === "session") {
      const j = e();
      let $;
      if (j && s.get(E) !== null) {
        const Z = await o(E);
        Z.ok || ($ = Z.error);
      }
      r.set(E, z);
      const U = {
        configured: !0,
        storage: "session",
        maskedPreview: rs(z)
      };
      return $ && (U.error = $), U;
    }
    const K = await u(E, z);
    return K.ok ? (r.delete(E), {
      configured: !0,
      storage: "extension-store",
      maskedPreview: rs(z)
    }) : await d(E, K.error);
  }
  async function y(E) {
    if (E === n) return;
    const I = n;
    if (I === "extension-store" && E === "session") {
      const z = /* @__PURE__ */ new Map();
      for (const $ of Ql) {
        const U = await i($, { bypassCache: !0 });
        if (U.status === "error")
          throw new Ai(U.error, "credential-read-failed");
        z.set($, U.status === "found" ? U.key : null);
      }
      const K = new Map(r);
      for (const $ of Ql) {
        const U = z.get($);
        U && r.set($, U);
      }
      const j = [];
      for (const $ of Ql) {
        const U = z.get($);
        if (!U)
          continue;
        const Z = await o($);
        if (!Z.ok) {
          for (const ne of j)
            (await u(ne.service, ne.key)).ok || K.set(ne.service, ne.key);
          r.clear();
          for (const [ne, ge] of K)
            r.set(ne, ge);
          throw n = I, new Ai(Z.error, "credential-delete-failed");
        }
        j.push({ service: $, key: U });
      }
      n = "session";
      return;
    }
    if (I === "session" && E === "extension-store") {
      const z = Ql.filter((j) => r.has(j)), K = [];
      for (const j of z) {
        const $ = r.get(j), U = await u(j, $);
        if (!U.ok) {
          for (const Z of K)
            await o(Z);
          throw n = I, new Ai(U.error, "credential-write-failed");
        }
        K.push(j);
      }
      for (const j of K)
        r.delete(j);
      n = "extension-store";
    }
  }
  function C() {
    return n;
  }
  function L(E) {
    n = E;
  }
  function g(E) {
    return a(() => y(E));
  }
  function b(E) {
    return a(() => v(E));
  }
  function p(E) {
    return a(async () => !!await v(E));
  }
  function _(E) {
    return a(() => d(E));
  }
  function S(E, I) {
    return a(() => x(E, I));
  }
  function k(E) {
    return a(() => m(E));
  }
  function A() {
    r.clear(), s.clear();
  }
  return {
    getStorageMode: C,
    initStorageMode: L,
    switchStorageMode: g,
    setStorageMode: g,
    getApiKey: b,
    has: p,
    save: S,
    clear: k,
    getStatus: _,
    dispose: A
  };
}
function QR() {
  try {
    return typeof window < "u" ? window.SillyTavern?.getContext?.() ?? null : null;
  } catch {
    return null;
  }
}
const Ru = Symbol.for("tt-persist-reader.recall.bridge.v1"), Zf = {
  ok: !1,
  filePath: null,
  hits: [],
  partial: !1,
  reasons: ["extension_inactive"],
  renderedText: ""
};
function XR() {
  let e = null;
  return {
    version: 1,
    getFrozenExtra: () => e,
    setFrozenExtra: (t) => {
      e = t ? Go(t) : null;
    },
    recordWindowExpansion: () => {
    },
    onGenerateInterceptor: () => {
    },
    executeSearchTool: async () => ({ ...Zf }),
    registeredProviders: /* @__PURE__ */ new WeakSet(),
    registeredNewMacros: /* @__PURE__ */ new WeakSet(),
    registeredLegacyMacros: /* @__PURE__ */ new WeakSet(),
    registeredToolsApis: /* @__PURE__ */ new WeakSet(),
    toolRegisteredState: /* @__PURE__ */ new WeakMap()
  };
}
function Cs() {
  const e = globalThis, t = e[Ru];
  if (t && t.version === 1)
    return t;
  const n = XR();
  return e[Ru] = n, n;
}
function JR() {
  const e = Cs();
  e.setFrozenExtra(null), e.recordWindowExpansion = () => {
  }, e.onGenerateInterceptor = () => {
  }, e.executeSearchTool = async () => ({ ...Zf });
}
function Go(e) {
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
function ep(e) {
  if (!e || typeof e != "object") return null;
  const t = e.extra;
  if (!t || typeof t != "object") return null;
  const n = t.ttPersistReaderRecall;
  if (!n || typeof n != "object") return null;
  const r = n;
  return r.schemaVersion !== 1 ? null : r;
}
function ZR(e) {
  if (!e || typeof e != "object") return [];
  const t = e.unnamedArgs ?? e.args ?? e.list;
  if (!Array.isArray(t)) return [];
  const n = t.map(
    (r) => r == null ? "" : String(r).trim()
  );
  for (; n.length > 0 && n[n.length - 1] === ""; )
    n.pop();
  return n;
}
function Iu(e, t) {
  const n = ep(e);
  if (!n || !n.windowEnabled)
    return "";
  try {
    const r = LR(n, t), s = r.range ?? (typeof r.from == "number" && typeof r.to == "number" && typeof r.returnedLines == "number" && !r.reason ? {
      from: r.from,
      to: r.to,
      returnedLines: r.returnedLines
    } : void 0);
    if (s)
      try {
        Cs().recordWindowExpansion(n, s);
      } catch {
      }
    return za(r.text);
  } catch {
    return "";
  }
}
function Mu(e) {
  const t = ep(e);
  if (!t || !t.pushEnabled || !t.pushText)
    return "";
  try {
    return za(t.pushText);
  } catch {
    return "";
  }
}
function e2(e) {
  if (!e) return "unknown";
  const t = typeof e.macros?.register == "function", n = typeof e.registerMacro == "function", r = e.powerUserSettings?.experimental_macro_engine;
  return r === !0 ? t ? "new" : "unknown" : r === !1 ? n ? "legacy" : t ? "new" : "unknown" : t ? "new" : n ? "legacy" : "unknown";
}
function t2(e) {
  const t = Cs();
  t.recordWindowExpansion = e.recordWindowExpansion;
  const n = (e.getContext ?? QR)(), r = e2(n);
  if (!n)
    return { mode: "unknown", registered: !1 };
  let s = !1;
  const l = n.macros?.envBuilder?.registerProvider;
  if (typeof l == "function" && !t.registeredProviders.has(l))
    try {
      l.call(n.macros.envBuilder, (a) => {
        if (!a || typeof a != "object") return;
        (!a.extra || typeof a.extra != "object") && (a.extra = {});
        const i = t.getFrozenExtra();
        a.extra.ttPersistReaderRecall = i ? Go(i) : null;
      }), t.registeredProviders.add(l);
    } catch (a) {
      s = !0, console.warn("[Persist Reader] Failed to register macro env provider:", a);
    }
  if (s)
    return { mode: r, registered: !1 };
  if (r === "new") {
    const a = n.macros?.register;
    if (typeof a != "function")
      return { mode: "unknown", registered: !1 };
    if (!t.registeredNewMacros.has(a))
      try {
        a.call(n.macros, "persist_summaries", {
          description: "Render a chronological window of recent summary lines from persist/summaries.md.",
          unnamedArgs: [
            { name: "from", type: "string", optional: !0 },
            { name: "to", type: "string", optional: !0 }
          ],
          strictArgs: !1,
          handler: (i) => Iu(i?.env, ZR(i))
        }), a.call(n.macros, "persist_recall", {
          description: "Render semantic push-recalled summary lines from persist/summaries.md.",
          unnamedArgs: [],
          strictArgs: !1,
          handler: (i) => Mu(i?.env)
        }), t.registeredNewMacros.add(a);
      } catch (i) {
        return console.warn("[Persist Reader] Failed to register native recall macros:", i), { mode: r, registered: !1 };
      }
    return { mode: "new", registered: !0 };
  }
  if (r === "legacy") {
    const a = n.registerMacro;
    if (typeof a != "function")
      return { mode: "unknown", registered: !1 };
    if (!t.registeredLegacyMacros.has(a))
      try {
        a.call(
          n,
          "persist_summaries",
          (i, o) => Iu(o, []),
          "Render the configured window of recent summary lines from persist/summaries.md."
        ), a.call(
          n,
          "persist_recall",
          (i, o) => Mu(o),
          "Render semantic push-recalled summary lines from persist/summaries.md."
        ), t.registeredLegacyMacros.add(a);
      } catch (i) {
        return console.warn("[Persist Reader] Failed to register legacy recall macros:", i), { mode: r, registered: !1 };
      }
    return { mode: "legacy", registered: !0 };
  }
  return { mode: "unknown", registered: !1 };
}
const us = 40, ul = 20, n2 = 3, Au = 500, r2 = 200;
function s2(e = "Operation aborted") {
  const t = new Error(e);
  return t.name = "AbortError", t;
}
function Mt(e) {
  if (e?.aborted)
    throw s2();
}
function Lu(e) {
  return /^[0-9a-f]{64}$/.test(e);
}
function l2(e, t) {
  const n = typeof e == "string" ? e.trim().toLowerCase() : "";
  if (!n) return !0;
  const r = typeof t.sha256 == "string" ? t.sha256.trim().toLowerCase() : "";
  return Lu(n) ? !(Ts(t.text).toLowerCase() !== n || r && Lu(r) && r !== n) : r ? r === n : !0;
}
function Sa(e) {
  if (!e || e.is_user === !0 || e.is_system === !0)
    return null;
  const t = e.extra?.tauritavern?.agent;
  if (!t || typeof t != "object")
    return null;
  const n = typeof t.runId == "string" ? t.runId.trim() : "", r = typeof t.persistStateId == "string" ? t.persistStateId.trim() : "";
  if (!n || !r || typeof t.persistStateStatus == "string" && t.persistStateStatus.length > 0 && t.persistStateStatus !== "committed")
    return null;
  const s = typeof e.swipe_id == "number" && Number.isInteger(e.swipe_id) && e.swipe_id >= 0 ? e.swipe_id : 0;
  return { runId: n, stateId: r, swipeIndex: s };
}
function a2(e, t, n, r) {
  return !e || r || e.type !== "regenerate" && e.type !== "swipe" || e.originalLastIndex === null || e.originalLastRunId === null || e.originalLastStateId === null ? !1 : t === e.originalLastIndex && n.runId === e.originalLastRunId && n.stateId === e.originalLastStateId;
}
async function $u(e, t, n, r) {
  let s = await e.readHistoryTail(t, us), l = !1;
  for (let a = 0; a < ul; a++) {
    if (r?.signal.aborted)
      return { base: null, reason: "aborted" };
    for (let o = s.messages.length - 1; o >= 0; o--) {
      const u = s.startIndex + o, d = Sa(s.messages[o]);
      if (d) {
        if (a2(r, u, d, l)) {
          l = !0;
          continue;
        }
        return {
          base: {
            kind: "committed",
            stableChatId: n,
            runId: d.runId,
            stateId: d.stateId,
            messageIndex: u,
            swipeIndex: d.swipeIndex
          }
        };
      }
    }
    if (!s.hasMoreBefore)
      return { base: null, reason: "no-committed-base" };
    if (a + 1 >= ul)
      return { base: null, reason: "base-scan-truncated" };
    const i = await e.readHistoryBefore(t, s, us);
    if (i.startIndex >= s.startIndex)
      return { base: null, reason: "base-scan-truncated" };
    s = i;
  }
  return { base: null, reason: "base-scan-truncated" };
}
function i2(e) {
  const t = e.lastIndexOf("/");
  return t >= 0 ? e.slice(t + 1) : e;
}
function o2(e, t, n, r) {
  const s = [];
  for (const [a, i] of n.files) {
    const o = r.has(a);
    s.push({
      path: a,
      name: i2(a),
      changeKind: o ? "modified" : "unchanged",
      sha256: i.sha256,
      bytes: i.bytes,
      deletedInTarget: !1,
      source: o ? "events" : "snapshot"
    });
  }
  s.sort((a, i) => a.path.localeCompare(i.path));
  const l = [...new Set(s.map((a) => a.source))];
  return {
    versionId: `running:${e.runId}:${e.invocationId}`,
    runId: e.runId,
    stateId: `running:${e.runId}`,
    baseStateId: t,
    source: "snapshot",
    issues: [],
    stateMismatch: !1,
    files: s,
    byPath: new Map(s.map((a) => [a.path, a])),
    sourcesUsed: l,
    mayBeIncomplete: !1
  };
}
async function c2(e, t, n) {
  const r = [];
  let s = 0, l = null;
  const a = Number.isFinite(n.deadline), i = a ? Math.max(0, n.deadline - performance.now()) : 1 / 0, o = a ? Math.min(500, i * 0.15) : 0, u = a ? n.deadline - o : 1 / 0;
  for (let d = 0; ; d++) {
    if (Mt(n.signal), d >= r2) {
      l = "events-truncated";
      break;
    }
    if (a && performance.now() >= u) {
      l = "events-truncated";
      break;
    }
    let v;
    try {
      v = await e.readRunEvents({
        runId: t,
        afterSeq: s,
        limit: Au
      });
    } catch (x) {
      if (n.signal.aborted)
        throw x;
      l = "events-read-failed";
      break;
    }
    Mt(n.signal);
    const m = v.events.filter((x) => x.seq > s);
    if (m.length === 0 || v.maxSeq === null || v.maxSeq <= s || (r.push(...m), v.events.length < Au))
      break;
    s = v.maxSeq;
  }
  return r.sort((d, v) => d.seq - v.seq), { events: r, incompleteReason: l };
}
function $i(e, t, n, r, s) {
  if (s)
    return {
      source: e,
      path: s.path,
      pathSource: s.pathSource,
      sha256: "",
      entries: [],
      logicalLines: [],
      incomplete: !0,
      incompleteReason: n
    };
  const l = r && t.pull.allowCustomFilePath ? Pn(r) : null, a = l ?? (t.pathMode === "manual" ? Pn(t.manualPath) ?? t.manualPath : ""), i = l ? "tool-arg" : t.pathMode === "manual" ? "manual" : "auto-manifest";
  return {
    source: e,
    path: a,
    pathSource: i,
    sha256: "",
    entries: [],
    logicalLines: [],
    incomplete: !0,
    incompleteReason: n
  };
}
function Pu(e, t, n, r) {
  if (e.stateMismatch)
    return null;
  if (r) {
    if (!n)
      return null;
    const a = Pn(r);
    if (!a)
      return null;
    const i = e.byPath.get(a);
    return !i || i.source === "manual" || i.deletedInTarget ? null : { path: a, pathSource: "tool-arg" };
  }
  const s = AR(e, {
    mode: t.pathMode,
    manualPath: t.manualPath
  });
  if (!s)
    return null;
  const l = e.byPath.get(s.path);
  return !l || l.source === "manual" || l.deletedInTarget ? null : s;
}
function u2(e) {
  const { host: t, getSettings: n } = e;
  let r = null;
  async function s(m) {
    if (m.signal.aborted)
      return r = "aborted", { base: null, reason: "aborted" };
    if (typeof t.getCurrentChatKey != "function")
      return r = "no-chat", { base: null, reason: "no-chat" };
    const { stableChatId: x, handle: y } = await t.getCurrentChatKey();
    if (m.signal.aborted)
      return r = "aborted", { base: null, reason: "aborted" };
    if (!y || !x)
      return r = "no-chat", { base: null, reason: "no-chat" };
    if (m.stableChatId && x !== m.stableChatId)
      return r = "no-chat", { base: null, reason: "no-chat" };
    const C = await $u(t, y, x, m);
    return r = C.reason ?? null, C;
  }
  async function l(m) {
    return (await s(m)).base;
  }
  async function a() {
    if (typeof t.getCurrentChatKey != "function")
      return r = "no-chat", { base: null, reason: "no-chat" };
    const { stableChatId: m, handle: x } = await t.getCurrentChatKey();
    if (!x || !m)
      return r = "no-chat", { base: null, reason: "no-chat" };
    const y = await $u(t, x, m, null);
    return r = y.reason ?? null, y;
  }
  async function i() {
    return (await a()).base;
  }
  async function o(m, x, y) {
    let C = await t.readHistoryTail(m, us);
    Mt(y);
    for (let L = 0; L < ul; L++) {
      const g = x - C.startIndex;
      if (g >= 0 && g < C.messages.length)
        return C.messages[g] ?? null;
      if (!C.hasMoreBefore || C.startIndex <= x || L + 1 >= ul)
        break;
      const b = await t.readHistoryBefore(m, C, us);
      if (Mt(y), b.startIndex >= C.startIndex) break;
      C = b;
    }
    return null;
  }
  async function u(m, x, y, C = !0) {
    if (Mt(x.signal), typeof t.getCurrentChatKey != "function") return null;
    const { stableChatId: L, handle: g } = await t.getCurrentChatKey();
    if (Mt(x.signal), !g || !L || L !== m.stableChatId)
      return null;
    let b = null;
    const p = (U) => {
      const Z = m.messageIndex - U.startIndex;
      Z >= 0 && Z < U.messages.length && (b = U.messages[Z] ?? null);
    };
    let _ = await t.readHistoryTail(g, us);
    Mt(x.signal), p(_);
    let S = al(_.messages, _.startIndex), k = _.startIndex <= m.messageIndex ? 1 : 0;
    for (let U = 1; U < ul && !(!_.hasMoreBefore || k >= n2); U++) {
      const Z = await t.readHistoryBefore(g, _, us);
      if (Mt(x.signal), Z.startIndex >= _.startIndex) break;
      _ = Z, p(_), S = Yi(
        S,
        al(_.messages, _.startIndex)
      ), _.startIndex <= m.messageIndex && (k += 1);
    }
    if (!b)
      return null;
    const A = Sa(b);
    if (!A || A.swipeIndex !== m.swipeIndex || A.runId !== m.runId || A.stateId !== m.stateId)
      return null;
    let E = null;
    for (const U of S) {
      if (U.messageIndex !== m.messageIndex) continue;
      const Z = U.activeVersion;
      if (Z && Z.isActiveSwipe && Z.swipeIndex === m.swipeIndex && Z.runId === m.runId && Z.stateId === m.stateId) {
        E = Z;
        break;
      }
      const ne = U.swipes.find(
        (ge) => ge.isActiveSwipe && ge.swipeIndex === m.swipeIndex && ge.runId === m.runId && ge.stateId === m.stateId
      );
      if (ne) {
        E = ne;
        break;
      }
    }
    if (!E)
      return null;
    Mt(x.signal);
    const I = await Cf(
      E,
      S,
      {
        readRunEvents: (U) => t.readRunEvents(U),
        readWorkspaceFile: (U, Z) => t.readWorkspaceFile(U, Z)
      },
      [],
      x.signal
    );
    Mt(x.signal);
    const z = n(), K = Pu(I, z, !0, y);
    if (!K)
      return null;
    Mt(x.signal);
    const j = await t.readWorkspaceFile(m.runId, K.path);
    if (Mt(x.signal), !j)
      return null;
    const $ = I.byPath.get(K.path);
    if (!l2($?.sha256, j)) {
      if (C) {
        const U = await o(g, m.messageIndex, x.signal), Z = Sa(U);
        if (Z && Z.runId === m.runId && Z.swipeIndex === m.swipeIndex && Z.stateId !== m.stateId) {
          const ne = {
            ...m,
            stateId: Z.stateId
          };
          return await u(
            ne,
            { ...x, source: ne },
            y,
            !1
          );
        }
      }
      return null;
    }
    return yu(j.text, {
      source: m,
      path: K.path,
      pathSource: K.pathSource,
      sha256: j.sha256
    });
  }
  async function d(m, x, y) {
    Mt(x.signal);
    const C = n();
    if (y && (!C.pull.allowCustomFilePath || !Pn(y)))
      return null;
    const L = await t.readWorkspaceFile(m.runId, "input/persist_snapshot.json");
    Mt(x.signal);
    let g = null, b = { files: /* @__PURE__ */ new Map(), directories: /* @__PURE__ */ new Set() };
    if (L) {
      const j = Uo(L.text);
      j.ok && (g = j.snapshot.baseStateId, b = {
        files: new Map(
          j.snapshot.files.map(($) => [
            $.path,
            { sha256: $.sha256, bytes: $.bytes }
          ])
        ),
        directories: new Set(j.snapshot.directories)
      });
    }
    const { events: p, incompleteReason: _ } = await c2(
      t,
      m.runId,
      x
    ), S = [], k = /* @__PURE__ */ new Set();
    for (const j of p) {
      const $ = j.payload;
      if (!(!$ || typeof $ != "object")) {
        if (j.type === "workspace_file_written" || j.type === "workspace_patch_applied") {
          const U = ln(String($.path ?? ""));
          U && (S.push({ kind: "modified", path: U }), k.add(U));
        } else if (j.type === "workspace_file_deleted") {
          const U = ln(String($.path ?? ""));
          U && (S.push({ kind: "deleted", path: U }), k.delete(U));
        } else if (j.type === "persistent_changes_committed") {
          const U = Bo($.changes);
          if (U)
            for (const Z of U)
              S.push(Z), Z.kind === "deleted" || Z.kind === "directory_deleted" ? k.delete(Z.path) : (Z.kind === "added" || Z.kind === "modified") && k.add(Z.path);
        }
      }
    }
    const A = Tf(b, S);
    if (A.files.size === 0)
      return _ ? $i(m, C, _, y) : null;
    const E = o2(m, g, A, k), I = Pu(
      E,
      C,
      C.pull.allowCustomFilePath,
      y
    );
    if (!I)
      return _ ? $i(m, C, _, y) : null;
    Mt(x.signal);
    const z = await t.readWorkspaceFile(m.runId, I.path);
    if (Mt(x.signal), !z)
      return _ ? $i(
        m,
        C,
        _,
        y,
        I
      ) : null;
    const K = yu(z.text, {
      source: m,
      path: I.path,
      pathSource: I.pathSource,
      sha256: z.sha256
    });
    return _ ? {
      ...K,
      incomplete: !0,
      incompleteReason: _
    } : K;
  }
  async function v(m, x) {
    return m.source.kind === "running" ? await d(m.source, m, x) : await u(m.source, m, x);
  }
  return {
    resolveBase: l,
    resolveBaseWithReason: s,
    resolveCurrentChatBase: i,
    resolveCurrentChatBaseWithReason: a,
    getLastBaseScanReason: () => r,
    loadDocument: v
  };
}
function d2() {
  try {
    return typeof window < "u" ? window.SillyTavern?.getContext?.() ?? null : null;
  } catch {
    return null;
  }
}
const f2 = "ttPersistReaderRecallInterceptor", Ou = 1500, Er = /* @__PURE__ */ new Set(["normal", "regenerate", "swipe"]), Pi = 2e3;
let Du = 0;
function p2() {
  return Du += 1, `gen_${Date.now()}_${Du}`;
}
function Vs(e) {
  return !!(e.enabled && (e.window.enabled || e.push.enabled));
}
function h2(e) {
  return e.push.enabled ? Math.max(500, e.push.timeoutMs || 4e3) : Math.min(
    Ou,
    Math.max(500, e.push.timeoutMs || Ou)
  );
}
function Oi(e) {
  if (e == null || e === "")
    return "normal";
  if (typeof e != "string")
    return "unknown";
  const t = e.trim().toLowerCase();
  return !t || t === "normal" ? "normal" : t === "regenerate" ? "regenerate" : t === "swipe" ? "swipe" : t === "continue" ? "continue" : t === "quiet" ? "quiet" : t === "impersonate" ? "impersonate" : "unknown";
}
function m2(e, t) {
  const n = e.replace(/\r\n?/g, `
`).trim();
  if (!n || t <= 0) return "";
  if (n.length <= t) return n;
  const r = Array.from(n);
  return r.length <= t ? n : r.slice(0, t).join("").trimEnd();
}
function Di(e, t) {
  if (!Array.isArray(e) || e.length === 0) return "";
  for (let n = e.length - 1; n >= 0; n--) {
    const r = e[n];
    if (!r || r.is_user !== !0 || r.is_system === !0 || typeof r.mes != "string") continue;
    const s = r.mes.trim();
    if (s)
      return m2(s, t);
  }
  return "";
}
function g2(e) {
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
  const r = Sa(n);
  return {
    originalLastIndex: t,
    originalLastRunId: r?.runId ?? null,
    originalLastStateId: r?.stateId ?? null
  };
}
async function v2(e) {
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
function b2() {
  if (typeof window > "u") return;
  const e = Cs();
  window[f2] = (t, n, r, s) => e.onGenerateInterceptor(t, n, r, s);
}
function y2(e) {
  const { host: t, runtime: n, onChatChanged: r, onMessagesMutated: s } = e, l = e.getContext ?? d2, a = Cs();
  let i = null, o = 0, u = !1;
  function d(g) {
    return g ? !g.frame.dryRun && !g.frame.agentResume && Er.has(g.frame.type) : !1;
  }
  function v(g) {
    (!g || i === g) && a.setFrozenExtra(null);
  }
  function m() {
    i && (i.controller.abort(), i = null), o = 0, a.setFrozenExtra(null);
  }
  function x(g, b, p) {
    m();
    const _ = n.getSettings(), S = performance.now() + h2(_), k = l(), A = Oi(g), E = !!p || !!b?.dryRun, I = !!b?.agentResume, z = g2(k?.chat), K = new AbortController(), j = Math.max(_.push.userMaxChars || 400, Pi), $ = Di(k?.chat, j), U = {
      id: p2(),
      stableChatId: "",
      type: A,
      dryRun: E,
      agentResume: I,
      eligible: !1,
      signal: K.signal,
      startedAt: Date.now(),
      originalLastIndex: z.originalLastIndex,
      originalLastRunId: z.originalLastRunId,
      originalLastStateId: z.originalLastStateId,
      latestUserMessage: $,
      prewarmDeadline: S
    }, Z = Vs(_) && !E && !I && Er.has(A) && !k?.groupId, ne = (async () => {
      if (!Z || u || K.signal.aborted) {
        U.eligible = !1;
        return;
      }
      const [re, de] = await Promise.all([
        v2(t),
        typeof t.getCurrentChatKey == "function" ? t.getCurrentChatKey().catch(() => ({ chatRef: null, stableChatId: null, handle: null })) : Promise.resolve({ chatRef: null, stableChatId: null, handle: null })
      ]);
      if (u || K.signal.aborted) {
        U.eligible = !1;
        return;
      }
      const W = !!l()?.groupId || de.chatRef?.kind === "group", O = de.stableChatId ?? "";
      U.stableChatId = O;
      const ee = n.getSettings();
      U.eligible = !!(Vs(ee) && re && !W && O.length > 0 && !U.dryRun && !U.agentResume && Er.has(U.type));
    })().catch(() => {
      U.eligible = !1;
    }), ge = {
      frame: U,
      controller: K,
      readyPromise: ne,
      prewarmPromise: null
    };
    return i = ge, ge;
  }
  function y(g) {
    if (g.prewarmPromise)
      return g.prewarmPromise;
    const b = (async () => {
      if (await g.readyPromise, u || g.controller.signal.aborted || i !== g)
        return null;
      if (!g.frame.eligible)
        return v(g), null;
      const p = await n.prewarm(g.frame);
      return u || g.controller.signal.aborted || i !== g ? null : (a.setFrozenExtra(p ? Go(p) : null), p);
    })().catch(() => (v(g), null));
    return g.prewarmPromise = b, b;
  }
  a.onGenerateInterceptor = async (g, b, p, _) => {
    if (u) return;
    const S = n.getSettings();
    if (!Vs(S)) {
      d(i) || v(i);
      return;
    }
    if (o > 0)
      return;
    const k = Oi(_);
    if (!Er.has(k)) {
      d(i) || v(i);
      return;
    }
    const A = l(), E = Array.isArray(A?.chat) ? A.chat : Array.isArray(g) ? g : [], I = Math.max(S.push.userMaxChars || 400, Pi), z = Di(E, I);
    let K = i;
    if (K || (K = x(_, void 0, !1)), K.frame.latestUserMessage = z, K.frame.dryRun || K.frame.agentResume || !Er.has(K.frame.type)) {
      v(K);
      return;
    }
    await y(K);
  }, b2();
  const C = t.subscribeRecallEvents?.({
    onGenerationStarted: async (g, b, p) => {
      if (u) return;
      if (!Vs(n.getSettings())) {
        m();
        return;
      }
      const _ = Oi(g), S = !!p || !!b?.dryRun, k = !!b?.agentResume;
      if (!(!S && !k && Er.has(_))) {
        if (d(i)) {
          o += 1;
          return;
        }
        await x(g, b, p).readyPromise;
        return;
      }
      await x(g, b, p).readyPromise;
    },
    onGenerationAfterCommands: () => {
    },
    onGenerateAfterData: async (g, b) => {
      if (u) return;
      if (!Vs(n.getSettings())) {
        a.setFrozenExtra(null);
        return;
      }
      if (o > 0)
        return;
      const p = i;
      if (!p) {
        b && a.setFrozenExtra(null);
        return;
      }
      if (b) {
        if (d(p))
          return;
        v(p);
        return;
      }
      if (p.frame.dryRun || p.frame.agentResume || !Er.has(p.frame.type)) {
        v(p);
        return;
      }
      if (p.prewarmPromise) {
        await p.prewarmPromise;
        return;
      }
      const _ = l(), S = n.getSettings(), k = Math.max(S.push.userMaxChars || 400, Pi);
      p.frame.latestUserMessage = Di(_?.chat, k), p.frame.latePrewarm = !0, await y(p);
    },
    onGenerationEnded: () => {
      if (!u) {
        if (o > 0) {
          o -= 1;
          return;
        }
        i = null, a.setFrozenExtra(null);
      }
    },
    onGenerationStopped: () => {
      if (!u) {
        if (o > 0) {
          o -= 1;
          return;
        }
        m();
      }
    },
    onChatChanged: () => {
      u || (m(), r?.());
    },
    onMessageReceived: () => {
      u || s?.();
    },
    onMessageSwiped: () => {
      u || s?.();
    },
    onMessageDeleted: () => {
      u || s?.();
    },
    onMessageUpdated: () => {
      u || s?.();
    }
  }) ?? (() => {
  });
  function L() {
    u || (u = !0, m(), C(), a.onGenerateInterceptor = () => {
    });
  }
  return {
    dispose: L
  };
}
const Nu = "tt-persist-reader", Fu = "recall-config-v1", Uu = "settings", w2 = 120, Bu = 200;
function x2(e) {
  const t = (e instanceof Error ? e.message : typeof e == "string" ? e : "").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim(), n = t ? `Failed to save recall settings: ${t}` : "Failed to save recall settings";
  return n.length > Bu ? `${n.slice(0, Bu - 1)}…` : n;
}
function k2(e) {
  const t = { ...e };
  for (const n of ["window", "push", "pull", "embedding", "rerank"]) {
    const r = e[n];
    r && typeof r == "object" && (t[n] = { ...r });
  }
  return t;
}
function Hu(e) {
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
function zu(e, t) {
  e.schemaVersion = t.schemaVersion, e.enabled = t.enabled, e.pathMode = t.pathMode, e.manualPath = t.manualPath, e.credentialStorage = t.credentialStorage, Object.assign(e.window, t.window), Object.assign(e.push, t.push), Object.assign(e.pull, t.pull), Object.assign(e.embedding, t.embedding), Object.assign(e.rerank, t.rerank);
}
function _2(e, t) {
  const n = /* @__PURE__ */ _l(Hu(Wo));
  let r = null, s = 0, l = 0, a = null, i = !1, o = null, u = [], d = !1, v = !1, m = [];
  function x(j) {
    if (o !== j) {
      o = j;
      try {
        t?.onPersistStateChange?.(o);
      } catch {
      }
    }
  }
  function y() {
    return Ur(Hu(n));
  }
  function C() {
    return o;
  }
  function L() {
    return r !== null || s > l;
  }
  function g(j) {
    if (u.length === 0) return;
    const $ = [];
    for (const U of u)
      U.targetRev <= j ? U.resolve() : $.push(U);
    u = $;
  }
  function b(j) {
    return l >= j ? Promise.resolve() : new Promise(($) => {
      u.push({ targetRev: j, resolve: $ });
    });
  }
  async function p(j) {
    const $ = e();
    if (!$?.setJson)
      return { ok: !0 };
    try {
      return await $.setJson({
        namespace: Nu,
        table: Fu,
        key: Uu,
        value: j
      }), { ok: !0 };
    } catch (U) {
      return console.warn("[Persist Reader] Failed to persist recall settings to api.extension.store.", U), { ok: !1, error: x2(U) };
    }
  }
  function _(j = !1) {
    return a ? (i = !0, a) : (a = (async () => {
      let U = j;
      try {
        for (; ; ) {
          r !== null && (clearTimeout(r), r = null), i = !1;
          const Z = s;
          if (!U && Z <= l) {
            g(l);
            break;
          }
          U = !1;
          const ne = y(), ge = await p(ne);
          if (ge.ok ? (l = Math.max(l, Z), x(null)) : x(ge.error), g(Z), !(i && s > l))
            break;
        }
      } finally {
        a = null, i && s > l && _();
      }
    })(), a);
  }
  function S(j) {
    const $ = b(j);
    return d || (r !== null && clearTimeout(r), r = setTimeout(() => {
      r = null, _();
    }, w2)), $;
  }
  async function k() {
    d = !0, r !== null && (clearTimeout(r), r = null);
    let j = null;
    const $ = e();
    try {
      if ($?.tryGetJson) {
        const ne = await $.tryGetJson({
          namespace: Nu,
          table: Fu,
          key: Uu
        });
        ne?.found && ne.value && typeof ne.value == "object" && (j = Ur(ne.value));
      }
    } catch (ne) {
      console.warn("[Persist Reader] Failed to load recall settings from api.extension.store.", ne);
    } finally {
      d = !1, v = !0;
    }
    const U = m;
    if (m = [], j) {
      let ne = j;
      for (const ge of U)
        ne = to(ne, ge.patch);
      zu(n, ne);
    }
    return (s > l || U.some((ne) => ne.persist)) && (s <= l && (s += 1), S(s)), y();
  }
  function A(j, $) {
    const U = $?.persist !== !1;
    v || m.push({ patch: k2(j), persist: U });
    const Z = to(y(), j), ne = Ur(Z);
    zu(n, ne);
    const ge = y();
    if (!U)
      return { snapshot: ge, persistPromise: Promise.resolve() };
    s += 1;
    const re = S(s);
    return { snapshot: ge, persistPromise: re };
  }
  async function E(j) {
    const { persistPromise: $ } = A(j, { persist: !0 });
    return await $, y();
  }
  async function I() {
    if (r !== null && (clearTimeout(r), r = null), s > l || o !== null) {
      const j = s, $ = s > l ? b(j) : Promise.resolve(), U = _(!0);
      await Promise.all([$, U]);
      return;
    }
    a && await a;
  }
  async function z() {
    r !== null && (clearTimeout(r), r = null);
    const j = s;
    if (j > l) {
      const $ = b(j), U = _();
      await Promise.all([$, U]);
      return;
    }
    a && await a;
  }
  async function K() {
    await z(), r !== null && (clearTimeout(r), r = null);
  }
  return {
    state: n,
    getSnapshot: y,
    getSaveError: C,
    hasPendingChanges: L,
    load: k,
    applyPatch: A,
    update: E,
    retrySave: I,
    flush: z,
    dispose: K
  };
}
const Tn = "tt-persist-reader";
function Rr(e) {
  if (e?.status === 404) return !0;
  const n = String(e ?? "");
  return /\b404\b|os error 2|ENOENT|cannot find the file|找不到指定的文件|not[\s_-]?found|missing|does not exist|no such|blob.*empty|key.*not.*found/i.test(n);
}
function S2(e) {
  if (e == null) return null;
  if (typeof Blob < "u" && e instanceof Blob)
    return e;
  if (e instanceof Uint8Array) {
    const t = new Uint8Array(e.byteLength);
    return t.set(e), new Blob([t]);
  }
  return e instanceof ArrayBuffer ? new Blob([e]) : null;
}
const Ku = /* @__PURE__ */ new WeakMap();
function T2(e) {
  const t = Ku.get(e);
  if (t)
    return t;
  const n = {
    async tryGetJson({ table: r, key: s }) {
      const l = await e.tryGetJson({
        namespace: Tn,
        table: r,
        key: s
      });
      return l && typeof l == "object" && l.found ? { found: !0, value: l.value } : { found: !1 };
    },
    async setJson({ table: r, key: s, value: l }) {
      await e.setJson({
        namespace: Tn,
        table: r,
        key: s,
        value: l
      });
    },
    async deleteJson({ table: r, key: s }) {
      if (e.deleteJson)
        try {
          await e.deleteJson({
            namespace: Tn,
            table: r,
            key: s
          });
        } catch (l) {
          if (!Rr(l))
            throw l;
        }
    },
    async listKeys({ table: r }) {
      if (!e.listKeys) return [];
      try {
        const s = await e.listKeys({
          namespace: Tn,
          table: r
        });
        return Array.isArray(s) ? s.map(String) : [];
      } catch (s) {
        if (Rr(s))
          return [];
        throw s;
      }
    },
    async getBlob({ table: r, key: s }) {
      if (!e.getBlob) return null;
      try {
        const l = await e.getBlob({
          namespace: Tn,
          table: r,
          key: s
        });
        return S2(l);
      } catch (l) {
        if (Rr(l))
          return null;
        throw l;
      }
    },
    async setBlob({ table: r, key: s, data: l }) {
      if (!e.setBlob)
        throw new Error("Extension store does not support setBlob");
      await e.setBlob({
        namespace: Tn,
        table: r,
        key: s,
        data: l
      });
    },
    async deleteBlob({ table: r, key: s }) {
      if (e.deleteBlob)
        try {
          await e.deleteBlob({
            namespace: Tn,
            table: r,
            key: s
          });
        } catch (l) {
          if (!Rr(l))
            throw l;
        }
    },
    async listBlobKeys({ table: r }) {
      if (!e.listBlobKeys) return [];
      try {
        const s = await e.listBlobKeys({
          namespace: Tn,
          table: r
        });
        return Array.isArray(s) ? s.map(String) : [];
      } catch (s) {
        if (Rr(s))
          return [];
        throw s;
      }
    },
    async listTables() {
      if (!e.listTables) return [];
      try {
        const r = await e.listTables({
          namespace: Tn
        });
        return Array.isArray(r) ? r.map(String) : [];
      } catch (r) {
        if (Rr(r))
          return [];
        throw r;
      }
    },
    async deleteTable({ table: r }) {
      if (e.deleteTable)
        try {
          await e.deleteTable({
            namespace: Tn,
            table: r
          });
        } catch (s) {
          if (!Rr(s))
            throw s;
        }
    }
  };
  return Ku.set(e, n), n;
}
const tp = "tt-persist-reader", np = "search_summaries", rp = `extension/${tp}:${np}`, sp = 42e3, C2 = /* @__PURE__ */ new Set([
  "queries",
  "topK",
  "excludeRecentLines",
  "contextLines",
  "filePath"
]), E2 = {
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
      minimum: F.pullTopK.min,
      maximum: F.pullTopK.max,
      description: `Maximum number of hits to return per query (${F.pullTopK.min}-${F.pullTopK.max}).`
    },
    excludeRecentLines: {
      type: "integer",
      minimum: F.excludeRecentLines.min,
      maximum: F.excludeRecentLines.max,
      description: `Number of most recent logical summary lines to exclude from search results (${F.excludeRecentLines.min}-${F.excludeRecentLines.max}).`
    },
    contextLines: {
      type: "integer",
      minimum: F.contextLines.min,
      maximum: F.contextLines.max,
      description: `Number of neighboring summary lines to include before and after each hit (${F.contextLines.min}-${F.contextLines.max}).`
    },
    filePath: {
      type: "string",
      minLength: 1,
      description: "Optional persist/ summary file path override (only honored when custom file paths are enabled in settings)."
    }
  }
};
let qu = 0;
function R2() {
  return qu += 1, `pull_${Date.now()}_${qu}`;
}
function ur(e) {
  return {
    ok: !1,
    filePath: null,
    hits: [],
    partial: !1,
    reasons: [e],
    renderedText: ""
  };
}
function I2(e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    return { ok: !1, reason: "invalid_arguments" };
  const t = e;
  for (const i of Object.keys(t))
    if (!C2.has(i))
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
  let r;
  if (t.topK !== void 0) {
    if (typeof t.topK != "number" || !Number.isInteger(t.topK) || t.topK < F.pullTopK.min || t.topK > F.pullTopK.max)
      return { ok: !1, reason: "invalid_top_k" };
    r = t.topK;
  }
  let s;
  if (t.excludeRecentLines !== void 0) {
    if (typeof t.excludeRecentLines != "number" || !Number.isInteger(t.excludeRecentLines) || t.excludeRecentLines < F.excludeRecentLines.min || t.excludeRecentLines > F.excludeRecentLines.max)
      return { ok: !1, reason: "invalid_exclude_recent_lines" };
    s = t.excludeRecentLines;
  }
  let l;
  if (t.contextLines !== void 0) {
    if (typeof t.contextLines != "number" || !Number.isInteger(t.contextLines) || t.contextLines < F.contextLines.min || t.contextLines > F.contextLines.max)
      return { ok: !1, reason: "invalid_context_lines" };
    l = t.contextLines;
  }
  let a;
  if (t.filePath !== void 0) {
    if (typeof t.filePath != "string" || !t.filePath.trim())
      return { ok: !1, reason: "invalid_file_path" };
    const i = Pn(t.filePath);
    if (!i)
      return { ok: !1, reason: "invalid_file_path" };
    a = i;
  }
  return {
    ok: !0,
    value: {
      queries: n,
      topK: r,
      excludeRecentLines: s,
      contextLines: l,
      filePath: a
    }
  };
}
function M2(e, t = sp) {
  return async (n, r) => {
    if (!r || typeof r != "object" || r.target?.kind !== "chat")
      return ur("unsupported_context");
    const s = typeof r.runId == "string" ? r.runId.trim() : "";
    if (!s)
      return ur("missing_run_id");
    const l = e.getSettings();
    if (!l.enabled || !l.pull.enabled)
      return ur("pull_disabled");
    const a = I2(n);
    if (!a.ok)
      return ur(a.reason);
    if (r.signal?.aborted)
      return ur("cancelled");
    const i = typeof r.target?.stableChatId == "string" && r.target.stableChatId.trim() ? r.target.stableChatId.trim() : typeof r.stableChatId == "string" && r.stableChatId.trim() ? r.stableChatId.trim() : "", o = typeof r.invocationId == "string" && r.invocationId.trim() ? r.invocationId.trim() : "root", u = new AbortController();
    let d = !1;
    const v = () => {
      u.abort(new Error("cancelled"));
    };
    r.signal && r.signal.addEventListener("abort", v, { once: !0 });
    const m = setTimeout(() => {
      d = !0, u.abort(new Error("timeout"));
    }, t);
    try {
      const x = {
        kind: "running",
        stableChatId: i,
        runId: s,
        invocationId: o
      }, y = {
        id: R2(),
        source: x,
        signal: u.signal,
        deadline: performance.now() + t,
        configRevision: e.getConfigRevision(),
        cacheEpoch: 0
      }, C = a.value.excludeRecentLines ?? l.pull.excludeRecentLines, L = Math.max(
        F.excludeRecentLines.min,
        Math.min(F.excludeRecentLines.max, C)
      ), g = {
        mode: "pull",
        queries: a.value.queries,
        topK: a.value.topK ?? l.pull.topK,
        excludeRecentLines: L,
        contextLines: a.value.contextLines ?? l.pull.contextLines,
        maxTotalHits: l.pull.maxTotalHits,
        maxTotalChars: l.pull.maxTotalChars,
        filePath: a.value.filePath
      }, b = await e.search(g, y), p = [
        .../* @__PURE__ */ new Set([
          ...Array.isArray(b.reasons) ? b.reasons : [],
          ...Array.isArray(b.trace?.reasons) ? b.trace.reasons : []
        ])
      ], _ = !!b.partial || p.includes("events-truncated") || p.includes("events-read-failed");
      return {
        ok: b.trace.status === "ok" || b.trace.status === "empty" || b.trace.status === "partial",
        filePath: b.trace.filePath || null,
        hits: b.hits.map((k) => ({
          lineNo: k.lineNo,
          ordinal: k.ordinal,
          matchedQueries: [...k.matchedQueries]
        })),
        partial: _,
        reasons: p,
        renderedText: typeof b.renderedText == "string" ? b.renderedText : ""
      };
    } catch {
      return r.signal?.aborted ? ur("cancelled") : d || u.signal.aborted ? ur("timeout") : ur("search_failed");
    } finally {
      clearTimeout(m), r.signal && r.signal.removeEventListener("abort", v);
    }
  };
}
async function A2(e) {
  if (typeof e.list != "function") return !1;
  try {
    const t = await e.list({ context: "chat" });
    return (Array.isArray(t) ? t : Array.isArray(t?.tools) ? t.tools : []).some((r) => r?.id === rp);
  } catch {
    return !1;
  }
}
async function L2(e) {
  const { toolsApi: t, runtime: n, deadlineMs: r = sp } = e, s = Cs();
  if (s.executeSearchTool = M2(n, r), !t || typeof t.register != "function")
    return { registered: !1 };
  const l = n.getSettings(), a = !!(l.enabled && l.pull.enabled);
  if (s.registeredToolsApis.has(t)) {
    const i = await lo(t, a);
    return a && !i ? (s.toolRegisteredState.set(t, !1), { registered: !1 }) : i ? (s.toolRegisteredState.set(t, !0), { registered: !0 }) : { registered: s.toolRegisteredState.get(t) ?? !0 };
  }
  try {
    return await t.register(
      {
        extensionId: tp,
        name: np,
        description: "Search past summary entries in the current chat persist/summaries.md workspace file using hybrid semantic and keyword retrieval.",
        inputSchema: E2,
        contexts: ["chat"],
        enabled: a,
        returnsImages: !1
      },
      (i, o) => s.executeSearchTool(i, o)
    ), s.registeredToolsApis.add(t), s.toolRegisteredState.set(t, !0), { registered: !0 };
  } catch (i) {
    if (await A2(t)) {
      s.registeredToolsApis.add(t);
      const o = await lo(t, a), u = !a || o;
      return s.toolRegisteredState.set(t, u), { registered: u };
    }
    return console.warn("[Persist Reader] Failed to register search_summaries tool:", i), { registered: !1 };
  }
}
async function lo(e, t) {
  if (!e || typeof e.setEnabled != "function")
    return !1;
  try {
    return await e.setEnabled(rp, t), !0;
  } catch (n) {
    return console.warn("[Persist Reader] Failed to toggle search_summaries tool state:", n), !1;
  }
}
const Wu = 240, $2 = 512;
class En extends Error {
  status;
  code;
  constructor(t, n, r) {
    super(t), this.name = "RecallTransportError", this.status = n, this.code = r ?? (typeof n == "number" && Number.isInteger(n) && n > 0 ? `http-${n}` : "network-error");
  }
}
function ds(e, t = []) {
  let n = String(e ?? "");
  for (const r of t) {
    const s = typeof r == "string" ? r.trim() : "";
    s.length >= 4 && (n = n.split(s).join("[REDACTED]"));
  }
  return n = n.replace(/authorization\s*:\s*[^\r\n,;]+/gi, "Authorization: [REDACTED]").replace(/\bbearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/\b(api[_-]?key|token|secret)\s*[:=]\s*["']?[^\s"'&,;]+["']?/gi, "$1=[REDACTED]").replace(/\bsk-[A-Za-z0-9_-]{6,}\b/g, "sk-[REDACTED]").replace(/(https?:\/\/)([^/\s@]+)@/gi, "$1[REDACTED]@").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim(), n.length > Wu && (n = `${n.slice(0, Wu - 1)}…`), n;
}
function ss(e) {
  if (!e) return !1;
  if (typeof e == "string")
    return /timed?\s*out|timeout/i.test(e);
  if (typeof e == "object") {
    const t = e;
    if (t.name === "TimeoutError" || t.code === "timeout" || typeof t.message == "string" && /timed?\s*out|timeout/i.test(t.message)) return !0;
  }
  return !1;
}
function Ni(e = "Request aborted", t = "aborted") {
  const n = new Error(e);
  return n.name = "AbortError", n.code = t, n;
}
function Vu(e, t) {
  return t?.aborted ? !0 : !e || typeof e != "object" ? !1 : e.name === "AbortError";
}
function P2(e) {
  const t = e.trim().toLowerCase();
  return t === "localhost" || t === "127.0.0.1" || t === "[::1]" || t === "::1";
}
function O2(e, t, n) {
  if (!n || e.status !== 403) return !1;
  if (e.headers?.get?.("x-proxy-error") ?? "") return !0;
  const s = `${e.statusText || ""} ${t}`;
  return /proxy|not\s+allowed|forbidden\s+host|allowlist|whitelist|blocked\s+(?:host|url|target|by\s+proxy)|ssrf|private\s+(?:ip|network|address)|loopback/i.test(
    s
  );
}
function D2(e, t) {
  return t ? `/proxy/${encodeURIComponent(e)}` : e;
}
function N2(e) {
  const t = e.trim();
  if (!t)
    throw new En("Model endpoint is not configured", void 0, "invalid-endpoint");
  let n;
  try {
    n = new URL(t);
  } catch {
    throw new En("Model endpoint URL is invalid", void 0, "invalid-endpoint");
  }
  if (n.protocol !== "http:" && n.protocol !== "https:")
    throw new En(
      "Model endpoint must use http or https",
      void 0,
      "invalid-endpoint"
    );
  return n;
}
function F2(e) {
  const { credentials: t } = e;
  async function n(r, s, l) {
    if (l.aborted) {
      const g = ss(l.reason);
      throw Ni(
        g ? "Request timed out" : "Request aborted",
        g ? "timeout" : "aborted"
      );
    }
    const a = El(s.endpoint, r), i = N2(a), o = i.toString(), u = D2(o, s.useProxy), d = typeof s.ephemeralApiKey == "string" ? s.ephemeralApiKey.trim() : "", v = d ? null : await t.getApiKey(r), m = d || v || "", x = [m, d, v];
    if (!m && !P2(i.hostname))
      throw new En(
        "Model API key is not configured",
        void 0,
        "missing-credential"
      );
    const y = {
      "Content-Type": "application/json"
    };
    m && (y.Authorization = `Bearer ${m}`);
    const C = e.fetchImpl ?? globalThis.fetch;
    if (typeof C != "function")
      throw new En("Fetch API is unavailable", void 0, "network-error");
    let L;
    try {
      L = await C(u, {
        method: "POST",
        headers: y,
        body: JSON.stringify(s.body),
        credentials: "omit",
        signal: l
      });
    } catch (g) {
      if (Vu(g, l)) {
        const _ = ss(l.reason) || ss(g);
        throw Ni(
          _ ? "Request timed out" : "Request aborted",
          _ ? "timeout" : "aborted"
        );
      }
      if (ss(g))
        throw new En("Request timed out", void 0, "timeout");
      const b = g instanceof Error ? g.message : String(g ?? "Network error"), p = ds(b, x) || "Network request failed";
      throw new En(p, void 0, "network-error");
    }
    if (!L.ok) {
      let g = "";
      if (s.useProxy && L.status === 403)
        try {
          g = (await L.text()).slice(0, $2);
        } catch {
          g = "";
        }
      if (O2(L, g, s.useProxy))
        throw new En(
          "HTTP 403: Proxy blocked request",
          L.status,
          "proxy-blocked"
        );
      const p = ds(L.statusText || "", x) || "Request failed";
      throw new En(
        `HTTP ${L.status}: ${p}`,
        L.status,
        `http-${L.status}`
      );
    }
    try {
      return await L.json();
    } catch (g) {
      if (Vu(g, l)) {
        const b = ss(l.reason) || ss(g);
        throw Ni(
          b ? "Request timed out" : "Request aborted",
          b ? "timeout" : "aborted"
        );
      }
      throw new En(
        "Invalid JSON response from model endpoint",
        L.status,
        "invalid-response"
      );
    }
  }
  return {
    requestModel: n
  };
}
const U2 = "ttpr:open-recall-console", ju = 3e4, B2 = 2e4;
function Xl() {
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
function Jl(e, t, n) {
  return Math.max(t, Math.min(n, Math.round(e)));
}
function H2(e) {
  if (!e || typeof e != "object") return;
  const t = e.code;
  if (typeof t == "string" && /^[a-z0-9-]{1,80}$/.test(t))
    return t;
}
let Gu = 0;
function z2() {
  return Gu += 1, `sandbox_${Date.now()}_${Gu}`;
}
function K2(e) {
  const { host: t, readerController: n, runtimeFactory: r = VR, fetchImpl: s } = e, l = () => t.getExtensionStore?.() ?? null, a = () => t.getAgentTools?.() ?? null, i = /* @__PURE__ */ ce(null), o = _2(l, {
    onPersistStateChange: (le) => {
      $ || (i.value = le);
    }
  }), u = YR(l, o.state.credentialStorage), d = F2({ credentials: u, fetchImpl: s }), v = u2({
    host: t,
    getSettings: () => o.getSnapshot()
  }), m = {
    resolveBase: (le) => v.resolveBase(le),
    resolveCurrentChatBase: () => v.resolveCurrentChatBase(),
    loadDocument: (le, he) => v.loadDocument(le, he),
    getStore: () => {
      const le = l();
      return le ? T2(le) : null;
    },
    requestModel: (le, he, we) => d.requestModel(le, he, we),
    hasCredential: (le) => u.has(le)
  }, x = r(m, o.getSnapshot()), y = /* @__PURE__ */ ce({ configured: !1, storage: "none" }), C = /* @__PURE__ */ ce({ configured: !1, storage: "none" }), L = /* @__PURE__ */ ce(!1), g = /* @__PURE__ */ ce(null), b = /* @__PURE__ */ ce(null), p = /* @__PURE__ */ ce("current-chat"), _ = /* @__PURE__ */ ce(null), S = /* @__PURE__ */ ce(!1), k = /* @__PURE__ */ ce(Xl()), A = /* @__PURE__ */ Kn([]), E = /* @__PURE__ */ ce(!1), I = /* @__PURE__ */ Kn(null), z = /* @__PURE__ */ ce(null), K = /* @__PURE__ */ ce(!1), j = /* @__PURE__ */ ce("unknown");
  let $ = !1, U = 0, Z = 0, ne = null, ge = !1, re = !1, de = null, G = null, W = null, O = Promise.resolve(), ee = 0;
  function Re(le) {
    ee += 1, $ || (L.value = !0);
    const he = async () => {
      try {
        return await le();
      } finally {
        ee = Math.max(0, ee - 1), !$ && ee === 0 && (L.value = !1);
      }
    }, we = O.then(he, he);
    return O = we.then(
      () => {
      },
      () => {
      }
    ), we;
  }
  function Ae() {
    if ($) return;
    if (p.value === "all") {
      A.value = [...x.getTraces()];
      return;
    }
    const le = b.value;
    A.value = le ? [...x.getTraces(le)] : [];
  }
  const Ue = x.subscribeTraces(Ae);
  async function He() {
    if (typeof t.getCurrentChatKey != "function")
      return null;
    try {
      return (await t.getCurrentChatKey()).stableChatId ?? null;
    } catch {
      return null;
    }
  }
  async function qe(le) {
    const he = await He();
    return $ || le !== U ? null : (b.value = he, Ae(), he);
  }
  async function xe(le) {
    const [he, we] = await Promise.all([
      u.getStatus("embedding"),
      u.getStatus("rerank")
    ]);
    $ || (y.value = he, C.value = we, le !== void 0 ? g.value = le || he.error || we.error || null : g.value = he.error || we.error || null);
  }
  async function ze() {
    if ($) return;
    ge = !0;
    const le = ++Z, he = U, we = x.getConfigRevision();
    ne = le, S.value = !0;
    try {
      const Me = await m.resolveCurrentChatBase();
      if ($ || le !== Z || he !== U || we !== x.getConfigRevision())
        return;
      Me?.stableChatId && b.value !== Me.stableChatId && (b.value = Me.stableChatId, Ae());
      const Ne = await x.inspectIndex(Me);
      if ($ || le !== Z || he !== U || we !== x.getConfigRevision())
        return;
      _.value = Ne;
    } catch {
      !$ && le === Z && he === U && we === x.getConfigRevision() && (_.value = null);
    } finally {
      !$ && ne === le && (ne = null, S.value = !1);
    }
  }
  async function M() {
    if ($) return;
    const le = t2({
      recordWindowExpansion: (we, Me) => {
        x.recordWindowExpansion(we, Me);
      }
    });
    j.value = le.registered ? le.mode : "unknown";
    const he = await L2({
      toolsApi: a(),
      runtime: x
    });
    $ || (K.value = he.registered);
  }
  async function P(le, he) {
    if ($) return;
    const we = le.enabled && le.pull.enabled, Me = he.enabled && he.pull.enabled;
    if (we !== Me || Me && !K.value)
      if (K.value) {
        const Be = await lo(a(), Me);
        !$ && Me && !Be && (K.value = !1);
      } else
        await M();
    if ($) return;
    (he.enabled !== le.enabled || he.pathMode !== le.pathMode || he.manualPath !== le.manualPath || he.embedding.endpoint !== le.embedding.endpoint || he.embedding.model !== le.embedding.model || he.embedding.dimensions !== le.embedding.dimensions) && ze();
  }
  async function Y() {
    if ($) return;
    const le = await o.load();
    $ || (x.updateSettings(le), await Re(async () => {
      $ || (re || u.initStorageMode(le.credentialStorage), await xe());
    }), !$ && (await M(), !$ && (await qe(U), !$ && (W?.dispose(), W = y2({
      host: t,
      runtime: x,
      onChatChanged: () => {
        if ($) return;
        const he = ge || S.value || _.value !== null;
        U += 1, Z += 1, ne = null, S.value = !1, _.value = null, de && (de.abort(), de = null), k.value = Xl(), G && (G.abort(), G = null), E.value = !1, I.value = null, z.value = null, b.value = null, Ae();
        const we = U;
        (async () => {
          const Me = await qe(we);
          $ || we !== U || he && Me && await ze();
        })();
      },
      onMessagesMutated: () => {
        $ || (ge || _.value !== null || S.value) && ze();
      }
    }), Ae()))));
  }
  async function te(le) {
    if ($) return;
    const he = o.getSnapshot();
    if (le.credentialStorage !== void 0 && le.credentialStorage !== he.credentialStorage) {
      const Be = le.credentialStorage === "session" ? "session" : "extension-store", { credentialStorage: pt, ...kt } = le, Ot = Object.keys(kt).length > 0, { snapshot: Et } = o.applyPatch(
        { ...kt, credentialStorage: Be },
        { persist: !1 }
      );
      x.updateSettings(Et);
      const Dt = P(he, Et);
      await Re(async () => {
        if ($) return;
        if (re = !0, u.getStorageMode() === Be) {
          const { persistPromise: Nt } = o.applyPatch(
            { credentialStorage: Be },
            { persist: !0 }
          );
          await xe();
          return;
        }
        try {
          if (await u.switchStorageMode(Be), $) return;
          const Nt = u.getStorageMode(), { snapshot: Ft, persistPromise: fn } = o.applyPatch(
            { credentialStorage: Nt },
            { persist: !0 }
          );
          Ft.credentialStorage !== Et.credentialStorage && x.updateSettings(Ft), await xe(null);
        } catch (Nt) {
          if ($) return;
          const Ft = u.getStorageMode(), fn = ds(
            Nt instanceof Error ? Nt.message : String(Nt ?? "Failed to switch credential storage mode")
          ) || "Failed to switch credential storage mode", pn = Ot || o.hasPendingChanges(), { snapshot: Ut, persistPromise: Yt } = o.applyPatch(
            { credentialStorage: Ft },
            { persist: pn }
          );
          x.updateSettings(Ut), await xe(fn);
        }
      }), await Dt;
      return;
    }
    const { snapshot: Me, persistPromise: Ne } = o.applyPatch(le, {
      persist: !0
    });
    x.updateSettings(Me), await P(he, Me);
  }
  async function B() {
    $ || (await o.retrySave(), $ || (i.value = o.getSaveError()));
  }
  async function q(le, he) {
    $ || await Re(async () => {
      if ($) return;
      const we = await u.save(le, he);
      if ($) return;
      le === "embedding" ? y.value = we : C.value = we;
      const Me = le === "embedding" ? C.value : y.value;
      g.value = we.error || Me.error || null;
    });
  }
  async function J(le) {
    $ || await Re(async () => {
      if ($) return;
      const he = await u.clear(le);
      if ($) return;
      le === "embedding" ? y.value = he : C.value = he;
      const we = le === "embedding" ? C.value : y.value;
      g.value = he.error || we.error || null;
    });
  }
  async function ue(le, he) {
    const we = performance.now(), Me = new AbortController(), Ne = setTimeout(() => Me.abort(new Error("timeout")), B2);
    try {
      return await x.testModel(le, he, Me.signal);
    } catch (Be) {
      const pt = ds(
        Be instanceof Error ? Be.message : String(Be ?? "Connection test failed"),
        [he?.ephemeralApiKey]
      ), kt = Me.signal.aborted ? "timeout" : H2(Be) ?? "network-error";
      return {
        ok: !1,
        service: le,
        latencyMs: Math.max(0, Math.round(performance.now() - we)),
        resolvedUrl: "",
        errorMessage: pt || "Connection test failed",
        errorCode: kt
      };
    } finally {
      clearTimeout(Ne);
    }
  }
  function D() {
    de?.abort();
  }
  async function H(le) {
    if ($) return;
    ge = !0;
    const he = U;
    de?.abort();
    const we = new AbortController();
    de = we, k.value = {
      ...Xl(),
      phase: "scanning"
    };
    try {
      const Me = await m.resolveCurrentChatBase();
      if ($ || he !== U || de !== we)
        return;
      if (we.signal.aborted) {
        k.value = { ...k.value, phase: "cancelled" };
        return;
      }
      if (!Me) {
        const Be = v.getLastBaseScanReason();
        k.value = {
          ...Xl(),
          phase: "error",
          message: Be === "base-scan-truncated" ? "No committed persist state found within the recent 800-message scan window (base-scan-truncated)." : "No committed persist state found in the current chat."
        };
        return;
      }
      const Ne = await x.rebuild(
        Me,
        we.signal,
        (Be) => {
          !$ && de === we && he === U && (k.value = { ...Be });
        },
        le
      );
      !$ && de === we && he === U && (_.value = Ne, Me.stableChatId && b.value !== Me.stableChatId && (b.value = Me.stableChatId, Ae()), k.value.phase !== "done" && k.value.phase !== "cancelled" && (k.value = { ...k.value, phase: "done" }));
    } catch (Me) {
      if ($ || de !== we || he !== U) return;
      if (we.signal.aborted)
        k.value = { ...k.value, phase: "cancelled" };
      else {
        const Ne = ds(
          Me instanceof Error ? Me.message : String(Me ?? "Rebuild failed")
        );
        k.value = {
          ...k.value,
          phase: "error",
          message: Ne || "Rebuild failed"
        };
      }
    } finally {
      de === we && (de = null);
    }
  }
  async function Q(le) {
    if ($) return;
    const he = U, we = x.getConfigRevision(), Me = kl(
      o.getSnapshot().embedding
    );
    le !== "old-models" && D();
    let Ne;
    if (le === "current-chat" || le === "old-models") {
      const Be = await He();
      if ($ || he !== U || le === "old-models" && we !== x.getConfigRevision() || !Be) return;
      Ne = Be;
    }
    if (le === "old-models") {
      const Be = kl(x.getSettings().embedding);
      if ($ || he !== U || we !== x.getConfigRevision() || Be !== Me)
        return;
    }
    await x.clearCache(le, Ne), !$ && he === U && we === x.getConfigRevision() && await ze();
  }
  function fe() {
    G?.abort();
  }
  async function ve(le) {
    if ($) return null;
    const he = U;
    G?.abort();
    const we = new AbortController();
    G = we, E.value = !0, z.value = null;
    const Me = setTimeout(() => we.abort(), ju);
    try {
      const Ne = le.queries.map((gt) => typeof gt == "string" ? gt.trim() : "").filter((gt) => gt.length > 0).slice(0, 6);
      if (Ne.length === 0)
        return !$ && he === U && G === we && (I.value = null, z.value = "Please provide at least one search query."), null;
      const Be = await m.resolveCurrentChatBase();
      if ($ || G !== we || he !== U) return null;
      if (!Be) {
        const gt = v.getLastBaseScanReason();
        return I.value = null, z.value = gt === "base-scan-truncated" ? "No committed persist state found within the recent 800-message scan window (base-scan-truncated)." : "No committed persist state found in the current chat.", null;
      }
      const pt = o.getSnapshot(), kt = typeof le.topK == "number" && Number.isFinite(le.topK) ? le.topK : pt.pull.topK, Ot = Jl(
        kt,
        F.sandboxTopK.min,
        F.sandboxTopK.max
      ), Et = typeof le.excludeRecentLines == "number" && Number.isFinite(le.excludeRecentLines) ? le.excludeRecentLines : pt.pull.excludeRecentLines, Dt = Jl(
        Et,
        F.excludeRecentLines.min,
        F.excludeRecentLines.max
      ), wr = typeof le.contextLines == "number" && Number.isFinite(le.contextLines) ? le.contextLines : pt.pull.contextLines, Nt = Jl(
        wr,
        F.contextLines.min,
        F.contextLines.max
      ), Ft = typeof le.maxTotalHits == "number" && Number.isFinite(le.maxTotalHits) ? le.maxTotalHits : Math.max(pt.pull.maxTotalHits, Ot), fn = Jl(
        Ft,
        F.maxTotalHits.min,
        F.maxTotalHits.max
      );
      let pn;
      if (le.rerankEnabled !== void 0 || le.rerankThreshold !== void 0) {
        let gt;
        le.rerankThreshold === null ? gt = null : typeof le.rerankThreshold == "number" && Number.isFinite(le.rerankThreshold) && (gt = Math.max(
          F.rerankThreshold.min,
          Math.min(F.rerankThreshold.max, le.rerankThreshold)
        )), pn = {
          enabled: le.rerankEnabled,
          threshold: gt
        };
      }
      const Ut = {
        id: z2(),
        source: Be,
        signal: we.signal,
        deadline: performance.now() + ju,
        configRevision: x.getConfigRevision(),
        cacheEpoch: 0
      }, Yt = {
        mode: "sandbox",
        queries: Ne,
        topK: Ot,
        excludeRecentLines: Dt,
        contextLines: Nt,
        maxTotalHits: fn,
        maxTotalChars: pt.pull.maxTotalChars,
        filePath: le.filePath?.trim() || void 0,
        rerankOverride: pn
      }, hn = await x.search(Yt, Ut);
      return $ || G !== we || he !== U ? null : (I.value = hn, hn);
    } catch (Ne) {
      return $ || G !== we || he !== U || (we.signal.aborted ? z.value = "Search cancelled." : z.value = ds(Ne instanceof Error ? Ne.message : String(Ne ?? "Search failed")) || "Search failed."), null;
    } finally {
      clearTimeout(Me), G === we && (G = null, !$ && he === U && (E.value = !1));
    }
  }
  function Se(le) {
    $ || (p.value = le === "all" ? "all" : "current-chat", Ae());
  }
  function $e(le) {
    if ($) return;
    (le ?? p.value) === "all" ? x.clearTraces() : b.value && x.clearTraces(b.value), Ae();
  }
  async function De() {
    if ($) return;
    ge = !0;
    const le = n.open();
    typeof window < "u" && window.dispatchEvent(new CustomEvent(U2)), await le, ze();
  }
  async function We() {
    await o.flush();
  }
  function Ge() {
    $ || ($ = !0, U += 1, Z += 1, ne = null, S.value = !1, de?.abort(), de = null, G?.abort(), G = null, Ue(), W?.dispose(), W = null, JR(), x.dispose(), u.dispose(), o.dispose());
  }
  return {
    ui: {
      settings: o.state,
      embeddingCredential: y,
      rerankCredential: C,
      credentialBusy: L,
      credentialError: g,
      settingsSaveError: i,
      currentChatId: b,
      traceScope: p,
      indexStats: _,
      indexStatsLoading: S,
      rebuildProgress: k,
      traces: A,
      sandboxRunning: E,
      sandboxResult: I,
      sandboxError: z,
      toolRegistered: K,
      macroEngineMode: j,
      updateSettings: te,
      retrySaveSettings: B,
      saveCredential: q,
      clearCredential: J,
      testModel: ue,
      refreshIndexStats: ze,
      startRebuild: H,
      cancelRebuild: D,
      clearVectorCache: Q,
      runSandboxSearch: ve,
      cancelSandboxSearch: fe,
      setTraceScope: Se,
      clearTraces: $e,
      openConsole: De
    },
    runtime: x,
    initialize: Y,
    ensureHostBindings: M,
    flush: We,
    dispose: Ge
  };
}
class q2 {
  counters = { history: 0, selection: 0, running: 0 };
  chatEpoch = 0;
  disposed = !1;
  get active() {
    return !this.disposed;
  }
  begin(t) {
    const n = ++this.counters[t], r = this.chatEpoch;
    return () => !this.disposed && r === this.chatEpoch && n === this.counters[t];
  }
  changeChat() {
    return ++this.chatEpoch;
  }
  dispose() {
    this.disposed = !0;
  }
}
class js {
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
      const r = this.map.keys().next().value;
      if (r === void 0) break;
      this.map.delete(r);
    }
  }
  delete(t) {
    return this.map.delete(t);
  }
  deleteWhere(t) {
    for (const [n, r] of this.map)
      t(n, r) && this.map.delete(n);
  }
  clear() {
    this.map.clear();
  }
  get size() {
    return this.map.size;
  }
}
const W2 = [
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
function Yu() {
  return {
    runStates: /* @__PURE__ */ new Map(),
    pendingCommits: /* @__PURE__ */ new Map(),
    events: new js(80),
    files: new js(120),
    hashes: new js(120),
    manifests: new js(40),
    snapshots: new js(16),
    snapshotInflight: /* @__PURE__ */ new Map(),
    artifacts: /* @__PURE__ */ new Map(),
    manualPaths: /* @__PURE__ */ new Map(),
    renderedChunks: /* @__PURE__ */ new WeakMap()
  };
}
function dr(e) {
  return { status: e, basePresence: "unknown", targetPresence: "unknown", baseFile: null, targetFile: null, result: null };
}
function V2(e, t) {
  let n = e.lastIndexOf("/");
  for (; n > 7; )
    t.add(e.slice(0, n)), n = e.lastIndexOf("/", n - 1);
}
function Qu(e) {
  const t = e.filter((r) => !r.deletedInTarget), n = /* @__PURE__ */ new Set();
  for (const r of t)
    V2(r.path, n);
  return t.filter((r) => !n.has(r.path));
}
function j2(e, t, n, r = !1) {
  const s = /* @__PURE__ */ new Map(), l = [];
  for (const v of Qu(e))
    s.has(v.path) || (s.set(v.path, v), l.push(v));
  for (const v of Qu(t))
    s.has(v.path) || (s.set(v.path, v), l.push(v));
  const a = l.filter((v) => {
    const m = n ? n.get(v.path) ?? "unknown" : v.changeKind;
    return r ? m !== "unchanged" : !0;
  }), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new WeakMap();
  function u(v, m, x) {
    const y = `directory:${x}`;
    let C = v.get(y);
    return C || (C = {
      path: m,
      name: x,
      kind: "directory",
      children: [],
      changedDescendants: 0
    }, v.set(y, C)), C;
  }
  for (const v of a) {
    const x = (v.path.startsWith("persist/") ? v.path.slice(8) : v.path).split("/");
    let y = i, C = "persist";
    for (let L = 0; L < x.length; L++) {
      const g = x[L];
      if (C = `${C}/${g}`, L === x.length - 1) {
        const p = n ? n.get(v.path) ?? "unknown" : v.changeKind;
        y.set(`file:${g}`, {
          path: v.path,
          name: g,
          kind: "file",
          children: [],
          entry: v,
          diffKind: p,
          changedDescendants: p !== "unchanged" ? 1 : 0
        });
      } else {
        const p = u(y, C, g);
        let _ = o.get(p);
        _ || (_ = /* @__PURE__ */ new Map(), o.set(p, _)), y = _;
      }
    }
  }
  function d(v) {
    const m = [...v.values()];
    for (const x of m)
      if (x.kind === "directory") {
        const y = o.get(x);
        x.children = y ? d(y) : [], x.changedDescendants = x.children.reduce((C, L) => C + L.changedDescendants, 0);
      }
    return m.sort((x, y) => x.kind !== y.kind ? x.kind === "directory" ? -1 : 1 : x.name.localeCompare(y.name)), m;
  }
  return d(i);
}
function Zl(e) {
  return e instanceof Error ? e.message : String(e);
}
const Fi = 24, G2 = 5;
function Y2(e, t) {
  return t ? `stable:${t}` : e ? e.kind === "group" ? `group:${e.chatId}` : `char:${e.characterId}:${e.fileName}` : "none";
}
function Q2(e, t) {
  const n = /* @__PURE__ */ ce(0), r = /* @__PURE__ */ ce(!1), s = /* @__PURE__ */ ce(e.isAvailable()), l = /* @__PURE__ */ ce(!1), a = /* @__PURE__ */ ce(!1), i = /* @__PURE__ */ ce(!1), o = /* @__PURE__ */ ce(!1), u = /* @__PURE__ */ ce(!1), d = /* @__PURE__ */ ce(!1), v = /* @__PURE__ */ ce(null), m = /* @__PURE__ */ ce(null), x = /* @__PURE__ */ ce(null), y = /* @__PURE__ */ ce("rendered"), C = /* @__PURE__ */ ce(t.state.defaultDiffLayout), L = /* @__PURE__ */ ce("content"), g = /* @__PURE__ */ ce(t.state.showChangedFilesOnly), b = /* @__PURE__ */ ce(t.state.showToc && e.getViewport().width > 1060), p = /* @__PURE__ */ Kn([]), _ = /* @__PURE__ */ ce(null), S = /* @__PURE__ */ ce(null), k = /* @__PURE__ */ ce(null), A = /* @__PURE__ */ ce(null), E = /* @__PURE__ */ Kn(null), I = /* @__PURE__ */ Kn(null), z = /* @__PURE__ */ Kn(null), K = /* @__PURE__ */ Kn(null), j = /* @__PURE__ */ ce(!1), $ = /* @__PURE__ */ ce(null), U = /* @__PURE__ */ Kn({ path: "", status: "idle" }), Z = /* @__PURE__ */ Kn(dr("idle")), ne = new q2(), { t: ge } = So();
  let re = Yu(), de = 0, G = /* @__PURE__ */ new Set(), W = "", O = null, ee = null, Re = null, Ae = null, Ue = 0, He = null, qe = null, xe = 0, ze = 0, M = 0;
  const P = ye(() => To(p.value)), Y = ye(() => {
    const V = [];
    for (const ie of p.value)
      for (const oe of ie.swipes)
        V.push(oe);
    return V;
  }), te = ye(() => Cr(p.value, _.value)), B = ye(() => {
    const V = te.value;
    return V ? il(V, p.value, P.value) : null;
  }), q = ye(() => Cr(p.value, k.value)), J = ye(() => Cr(p.value, A.value)), ue = ye(() => p.value.some((V) => V.hasColdSwipes)), D = ye(() => {
    if (y.value === "diff" && I.value && z.value)
      return j2(
        I.value.files,
        z.value.files,
        K.value ?? void 0,
        g.value
      );
    const V = E.value;
    return V ? Zb(V.files, void 0, g.value) : [];
  });
  function H(V) {
    ne.active && (x.value = V, He !== null && clearTimeout(He), He = setTimeout(() => {
      x.value = null, He = null;
    }, 3200));
  }
  const Q = /* @__PURE__ */ ce("unknown"), fe = ye(() => Q.value), ve = ye(() => Se(te.value));
  function Se(V) {
    if (!V) return { kind: "unavailable" };
    if (!V.baseStateId) return { kind: "root" };
    const ie = il(V, p.value, P.value);
    return ie ? { kind: "found", version: ie } : { kind: o.value ? "not_loaded" : "unavailable" };
  }
  function $e() {
    Ue++;
    const V = Re;
    if (Re = null, Ae = null, V)
      try {
        Promise.resolve(V()).catch(() => {
        });
      } catch {
      }
  }
  function De() {
    I.value = null, z.value = null, K.value = null, Z.value = dr("idle");
  }
  function We() {
    xe++, ne.begin("selection"), j.value = !1, _.value = null, k.value = null, A.value = null, E.value = null, De(), $.value = null, U.value = { path: "", status: "idle" }, Q.value = "unknown", d.value = !1;
  }
  function Ge() {
    n.value = ne.changeChat(), $e(), He !== null && clearTimeout(He), qe !== null && clearTimeout(qe), x.value = null, W = "", O = null, re = Yu(), ee = null, de = 0, G = /* @__PURE__ */ new Set(), u.value = !1, i.value = a.value = l.value = o.value = !1, p.value = [], S.value = null, We(), m.value = v.value = null;
  }
  function Ve(V) {
    return re.artifacts.get(V) ?? { workspace: "unknown", snapshot: "unknown" };
  }
  function le(V, ie) {
    const oe = { ...Ve(V), ...ie };
    re.artifacts.set(V, oe), te.value?.runId === V && (Q.value = oe.workspace);
  }
  function he(V) {
    const ie = encodeURIComponent(V) + ":";
    re.events.deleteWhere((oe) => oe.startsWith(ie)), re.files.deleteWhere((oe) => oe.startsWith(ie)), re.manifests.clear(), re.artifacts.delete(V), re.snapshots.delete(V), re.snapshotInflight.delete(V);
  }
  function we(V) {
    const ie = /* @__PURE__ */ new Set();
    for (const { runId: oe, stateId: ke } of V) {
      if (ie.has(oe)) continue;
      ie.add(oe);
      const _e = re.runStates.get(oe);
      _e && _e !== ke && he(oe), (re.pendingCommits.get(oe) === ke || _e !== ke) && re.pendingCommits.delete(oe), re.runStates.set(oe, ke);
    }
  }
  async function Me(V, ie) {
    if (!ie()) return null;
    const oe = Ve(V);
    if (oe.snapshot === "missing" || oe.snapshot === "invalid") return null;
    const ke = re.snapshots.get(V);
    if (ke) return ke;
    const _e = re.snapshotInflight, Le = _e.get(V) ?? e.readWorkspaceFile(V, "input/persist_snapshot.json");
    _e.set(V, Le);
    try {
      const Oe = await Le;
      if (!ie()) return null;
      if (!Oe)
        return le(V, { snapshot: "missing", workspace: "suspected_slim" }), null;
      const Fe = Uo(Oe.text);
      return Fe.ok ? (le(V, { snapshot: "available", workspace: "available" }), re.snapshots.set(V, Fe.snapshot), Fe.snapshot) : (le(V, { snapshot: "invalid" }), null);
    } finally {
      _e.get(V) === Le && _e.delete(V);
    }
  }
  async function Ne(V, ie) {
    const oe = re.manifests.get(V.id);
    if (oe) return oe;
    const ke = await Cf(V, p.value, {
      readRunEvents: async (_e) => {
        if (!ie()) return { events: [], minSeq: null, maxSeq: null };
        const Le = encodeURIComponent(_e.runId) + ":" + _e.beforeSeq, Oe = re.events.get(Le);
        if (Oe) return Oe;
        const Fe = await e.readRunEvents(_e);
        return ie() && re.events.set(Le, Fe), Fe;
      },
      getCachedManifest: (_e) => ie() ? re.manifests.get(_e) : void 0,
      readWorkspaceFile: e.readWorkspaceFile,
      readSnapshot: (_e) => Me(_e, ie)
    }, [...re.manualPaths.get(fr(V)) ?? []]);
    return ie() && re.manifests.set(V.id, Gs(ke)), ke;
  }
  async function Be(V, ie, oe, ke, _e) {
    const Le = ie.byPath.get(oe);
    if (Le?.deletedInTarget) return null;
    const Oe = fr(V) + ":" + oe, Fe = re.pendingCommits.get(V.runId);
    if (ie.stateMismatch || Fe && Fe !== V.stateId) {
      const dt = Le?.sha256;
      return dt ? re.hashes.get(JSON.stringify([dt, oe])) ?? "unavailable" : "unavailable";
    }
    const ut = re.files.get(Oe);
    if (ut) return ut;
    const Rt = Ve(V.runId).workspace;
    if (!_e && (Rt === "suspected_slim" || Rt === "unavailable" || Le?.source === "events"))
      return "unavailable";
    const tt = await e.readWorkspaceFile(V.runId, oe);
    if (!ke()) return null;
    if (tt)
      le(V.runId, { workspace: "available" }), re.files.set(Oe, tt), tt.sha256 && re.hashes.set(JSON.stringify([tt.sha256, oe]), tt);
    else if (Le && Le.source !== "events")
      return le(V.runId, { workspace: "unavailable" }), "unavailable";
    return tt;
  }
  function pt(V, ie) {
    const oe = Gs(Lf(V, ie.text));
    U.value = { path: V, status: "ready", file: ie, document: oe };
  }
  async function kt(V, ie, oe, ke, _e = !1) {
    if ($.value = oe, ie.byPath.get(oe)?.deletedInTarget) {
      U.value = { path: oe, status: "deleted" };
      return;
    }
    U.value = { path: oe, status: "loading" };
    try {
      const Le = await Be(V, ie, oe, ke, _e);
      if (!ke()) return;
      Le === "unavailable" ? U.value = { path: oe, status: "unavailable" } : Le ? pt(oe, Le) : U.value = { path: oe, status: "missing" };
    } catch (Le) {
      if (!ke()) return;
      U.value = { path: oe, status: gu(Le) ? "directory" : "error", errorMessage: Zl(Le) };
    }
  }
  async function Ot(V, ie = !1, oe = !1) {
    const ke = q.value, _e = J.value, Le = $.value, Oe = I.value, Fe = z.value;
    if (!ke || !_e || !Oe || !Fe || ke.id === _e.id) {
      Z.value = dr("need_pair");
      return;
    }
    if (!Le) {
      Z.value = dr("idle");
      return;
    }
    const ut = ya(Oe, Le), Rt = ya(Fe, Le), tt = { ...dr("loading"), basePresence: ut, targetPresence: Rt };
    if (ut === "unknown" || Rt === "unknown") {
      Z.value = { ...tt, status: "unavailable" };
      return;
    }
    Z.value = tt;
    try {
      const [dt, St] = await Promise.all([
        ut === "present" ? Be(ke, Oe, Le, V, ie) : null,
        Rt === "present" ? Be(_e, Fe, Le, V, ie) : null
      ]);
      if (!V()) return;
      if (dt === "unavailable" || St === "unavailable") {
        Z.value = { ...tt, status: "unavailable" };
        return;
      }
      if (!dt && !St) {
        Z.value = { ...tt, status: "both_missing" };
        return;
      }
      let Xt;
      dt ? St ? Xt = (dt.sha256 && St.sha256 ? dt.sha256 === St.sha256 : dt.text === St.text) ? "unchanged" : "modified" : Xt = "deleted" : Xt = "added", K.value = new Map(K.value).set(Le, Xt);
      const or = iv(dt?.text ?? "", St?.text ?? "", { force: oe });
      ut !== Rt && (or.identical = !1), Z.value = { ...tt, status: "ready", baseFile: dt, targetFile: St, result: or };
    } catch (dt) {
      V() && (Z.value = { ...tt, status: "error", errorMessage: Zl(dt) });
    }
  }
  async function Et(V, ie = !1) {
    const oe = q.value, ke = J.value;
    if (De(), !oe || !ke || oe.id === ke.id) {
      Z.value = dr("need_pair");
      return;
    }
    j.value = !0;
    try {
      const [_e, Le] = await Promise.all([Ne(oe, V), Ne(ke, V)]);
      if (!V()) return;
      I.value = _e, z.value = Le, E.value = Le;
      const Oe = Jb(_e, Le);
      if (K.value = new Map(Oe.map((Fe) => [Fe.path, Fe.status])), !$.value || !K.value.has($.value)) {
        const Fe = Oe.find((ut) => ut.status !== "unchanged");
        $.value = Fe?.path ?? Oe[0]?.path ?? null;
      }
      await Ot(V, ie);
    } finally {
      V() && (j.value = !1);
    }
  }
  function Dt() {
    return xe++, j.value = !1, U.value.status === "loading" && (U.value = { path: U.value.path, status: "idle" }), Z.value.status === "loading" && (Z.value = dr("idle")), ne.begin("selection");
  }
  function wr() {
    const V = ++ze, ie = n.value, oe = xe;
    return () => ne.active && n.value === ie && xe === oe && ze === V;
  }
  function Nt() {
    const V = ++M, ie = n.value, oe = xe;
    return () => ne.active && n.value === ie && xe === oe && M === V;
  }
  async function Ft(V) {
    const ie = Cr(p.value, V);
    if (!ie || !ne.active) return;
    const oe = Dt();
    if (_.value = ie.id, Q.value = Ve(ie.runId).workspace, E.value = null, U.value = { path: "", status: "idle" }, ie.id === S.value && (d.value = !1), y.value === "diff") {
      A.value = ie.id, k.value === ie.id && (k.value = B.value?.id ?? null), await Et(oe);
      return;
    }
    j.value = !0;
    try {
      const ke = await Ne(ie, oe);
      if (!oe()) return;
      E.value = ke;
      const _e = ey(ke.files, $.value);
      $.value = _e, _e ? await kt(ie, ke, _e, oe) : ke.stateMismatch && (U.value = { path: "", status: "unavailable" });
    } finally {
      oe() && (j.value = !1);
    }
  }
  async function fn(V) {
    const ie = ln(V), oe = te.value;
    if (!ie || !oe || !ne.active) return;
    const ke = Dt();
    if ($.value = ie, L.value = "content", y.value === "diff") {
      !I.value || !z.value ? await Et(ke, !0) : await Ot(ke, !0);
      return;
    }
    const _e = E.value ?? await Ne(oe, ke);
    ke() && (E.value = _e, await kt(oe, _e, ie, ke, !0));
  }
  async function pn(V) {
    if (!ne.active || y.value === V) return;
    const ie = y.value;
    if (y.value = V, V === "diff") {
      const oe = _.value;
      (A.value !== oe || !k.value || k.value === oe) && (k.value = B.value?.id ?? null), A.value = oe, await Et(Dt());
    } else ie === "diff" && _.value && (De(), await Ft(_.value));
  }
  function Ut(V) {
    C.value = V, t.update({ defaultDiffLayout: V });
  }
  function Yt(V) {
    g.value = V, t.update({ showChangedFilesOnly: V });
  }
  function hn() {
    b.value = !b.value, t.update({ showToc: b.value });
  }
  async function gt(V = _.value) {
    const ie = Cr(p.value, V);
    if (!ie || !ne.active) return;
    const oe = Nt(), ke = await Ll(ie, oe);
    if (oe()) {
      if (ke.kind !== "found") {
        const _e = ke.kind === "root" ? "versions.noParent" : ke.kind === "not_loaded" ? "versions.parentNotLoaded" : "versions.parentUnavailable";
        H(ge(_e));
        return;
      }
      await Vr(ke.version.id, ie.id);
    }
  }
  async function Vr(V, ie) {
    if (!ne.active) return;
    const oe = Dt();
    k.value = V, A.value = ie, ie && (_.value = ie, E.value = null, Q.value = te.value ? Ve(te.value.runId).workspace : "unknown"), y.value = "diff", await Et(oe);
  }
  async function Rl() {
    await Vr(A.value, k.value);
  }
  async function Il() {
    await pn("rendered");
  }
  async function Ml() {
    ne.active && await Ot(Dt(), !0, !0);
  }
  async function Es(V, ie) {
    if (!V) return { kind: "invalid" };
    const oe = te.value;
    if (!oe || !ne.active) return { kind: "cancelled" };
    const ke = wr(), _e = re;
    let Le = ke;
    try {
      let Oe = E.value ?? await Ne(oe, ke);
      if (!ke() || re !== _e) return { kind: "cancelled" };
      if (Oe.files.some((tt) => !tt.deletedInTarget && tt.path.startsWith(V + "/")))
        return { kind: "directory" };
      const Fe = await Be(oe, Oe, V, ke, !0);
      if (!ke() || re !== _e) return { kind: "cancelled" };
      if (Fe === "unavailable") return { kind: "unavailable" };
      if (!Fe) return { kind: "missing" };
      const ut = Oe.byPath.get(V);
      if (!ut || ut.source === "events") {
        const tt = fr(oe), dt = _e.manualPaths.get(tt) ?? /* @__PURE__ */ new Set();
        if (dt.add(V), _e.manualPaths.set(tt, dt), _e.manifests.delete(oe.id), Oe = await Ne(oe, ke), !ke() || re !== _e) return { kind: "cancelled" };
      }
      const Rt = Dt();
      if (Le = Rt, E.value = Oe, $.value = V, L.value = "content", y.value === "diff") {
        if (await Et(Rt, !0), !Rt()) return { kind: "cancelled" };
      } else
        pt(V, Fe);
      return ie === void 0 ? { kind: "opened", path: V } : { kind: "opened", path: V, fragment: ie };
    } catch (Oe) {
      return !Le() || re !== _e ? { kind: "cancelled" } : gu(Oe) ? { kind: "directory" } : { kind: "error", message: Zl(Oe) };
    }
  }
  function jr(V) {
    return Es(Wb(V));
  }
  function Gr(V, ie) {
    return Es(ln(V), ie);
  }
  function Qt(V) {
    const ie = U.value;
    if (ie.status !== "ready" || !ie.document || !ie.file) return "";
    const oe = ie.document.chunks[V];
    if (!oe) return "";
    const _e = (ie.document.isMarkdown ? t.state.markdownRenderer : "plain") + ":" + V, Le = re.renderedChunks.get(ie.document) ?? /* @__PURE__ */ new Map(), Oe = Le.get(_e);
    if (Oe !== void 0) return Oe;
    let Fe = "";
    if (!ie.document.isMarkdown)
      Fe = Pf(
        oe.text,
        ie.document.language,
        e.sanitizeHtml,
        e.highlightCode
      );
    else if (t.state.markdownRenderer === "legacy")
      Fe = e.formatLegacyMarkdown(oe.text);
    else {
      const ut = {
        currentFilePath: ie.path,
        headingIds: oe.headingIds,
        sanitizeHtml: e.sanitizeHtml,
        highlightCode: e.highlightCode
      };
      Fe = uy.renderPreparedChunk?.(oe, ut) ?? Ko(oe.text, ut);
    }
    return Le.set(_e, Fe), re.renderedChunks.set(ie.document, Le), Fe;
  }
  async function sr(V, ie) {
    if (Ae === V) return;
    $e();
    const oe = await e.readRunEvents({ runId: V, beforeSeq: Number.MAX_SAFE_INTEGER, limit: 1 });
    if (!ie()) return;
    const ke = Ue;
    Ae = V;
    const _e = e.subscribeRun(V, (Le) => {
      if (!(!ne.active || ke !== Ue || Ae !== V)) {
        if (Le.type === "persistent_changes_committed") {
          const Oe = Le.payload?.stateId;
          if (typeof Oe != "string" || !Oe || Oe === re.runStates.get(V)) return;
          re.pendingCommits.set(V, Oe), he(V);
          const Fe = y.value === "diff" && q.value?.runId === V;
          (te.value?.runId === V || Fe) && (Dt(), E.value = null, U.value = { path: $.value ?? "", status: "unavailable" }, De(), y.value === "diff" && (Z.value = dr("unavailable"))), lr();
          return;
        }
        ["run_completed", "persistent_state_metadata_updated", "run_failed", "run_cancelled", "run_partial_success"].includes(Le.type) && ($e(), he(V), lr());
      }
    }, { afterSeq: oe.maxSeq ?? 0 });
    if (ke !== Ue) {
      _e?.();
      return;
    }
    Re = _e, _e || $e();
  }
  function lr() {
    ne.active && (qe !== null && clearTimeout(qe), qe = setTimeout(() => {
      qe = null, r.value ? kr({ jumpToLatest: !1 }) : Is();
    }, 350));
  }
  async function Rs(V, ie, oe) {
    const ke = await e.listRuns({
      chatRef: V ?? void 0,
      stableChatId: ie ?? void 0,
      statuses: W2,
      limit: 5
    });
    oe() && (G = new Set(ke.map((_e) => _e.runId)), u.value = ke.length > 0, ke[0] ? await sr(ke[0].runId, oe) : $e());
  }
  async function Is() {
    if (!ne.active || !e.isAvailable()) return;
    const V = ne.begin("running");
    try {
      const { chatRef: ie, stableChatId: oe } = await e.getCurrentChatKey();
      if (!V()) return;
      if (!ie && !oe) {
        u.value = !1, $e();
        return;
      }
      await Rs(ie, oe, V);
    } catch {
    }
  }
  function Al(V) {
    const ie = p.value.length ? v : m;
    ie.value = Zl(V);
  }
  function xr(V, ie) {
    if (!V) return null;
    const oe = fr(V);
    return ie.find((ke) => ke.id === V.id) ?? ie.find((ke) => fr(ke) === oe) ?? null;
  }
  async function kr(V = {}) {
    if (!ne.active) return;
    let ie = ne.begin("history");
    if (i.value = !1, s.value = e.isAvailable(), !s.value) {
      Ge();
      return;
    }
    a.value = !0, m.value = v.value = null;
    try {
      const { chatRef: oe, stableChatId: ke, handle: _e } = await e.getCurrentChatKey();
      if (!ie()) return;
      if (!_e) {
        Ge();
        return;
      }
      const Le = Y2(oe, ke);
      if (W && Le !== W && (Ge(), ie = ne.begin("history"), a.value = !0), W = Le, l.value = !0, await Rs(oe, ke, ne.begin("running")).catch(() => {
      }), !ie()) return;
      let Oe = await e.readHistoryTail(_e, Fi);
      if (!ie()) return;
      let Fe = al(Oe.messages, Oe.startIndex), ut = 1;
      const Rt = V.resetWindow ? 1 : de, tt = [te.value, q.value, J.value], dt = V.resetWindow || V.jumpToLatest ? void 0 : Math.min(...tt.map((an) => an?.messageIndex ?? 1 / 0));
      for (; Oe.hasMoreBefore && (ut < Rt || dt !== void 0 && Oe.startIndex > dt || ut < G2 && Fe.length < t.state.defaultFloorLimit); ) {
        const an = await e.readHistoryBefore(_e, Oe, Fi);
        if (!ie()) return;
        if (an.startIndex >= Oe.startIndex) break;
        Oe = an, Fe = Yi(Fe, al(Oe.messages, Oe.startIndex)), ut++;
      }
      const St = Cr(p.value, S.value), Xt = te.value, or = q.value, Pl = J.value, ja = y.value !== "diff" && St && St.id === Xt?.id, Ms = Y.value, Nn = Fe.flatMap((an) => an.swipes);
      we(Nn), V.force && (re.events.clear(), re.files.clear(), re.artifacts.clear(), re.snapshots.clear(), re.snapshotInflight.clear()), (V.force || Ms.length !== Nn.length || Nn.some((an, $s) => an.id !== Ms[$s].id || an.baseStateId !== Ms[$s].baseStateId)) && re.manifests.clear(), O = _e, ee = Oe, de = ut, o.value = Oe.hasMoreBefore, p.value = Gs(Fe);
      const Fn = Lc(Fe, G);
      if (S.value = Fn?.id ?? null, !Fn) {
        We();
        return;
      }
      const As = St && fr(Fn) !== fr(St), Ls = xr(Xt, Nn), Xr = V.jumpToLatest || !Ls || G.has(Ls.runId) || ja && As ? Fn : Ls;
      As && (d.value = Xr.id !== Fn.id), k.value = xr(or, Nn)?.id ?? null, A.value = xr(Pl, Nn)?.id ?? null, (y.value === "diff" || Xr.id !== _.value || !E.value || !re.manifests.has(Xr.id)) && await Ft(Xr.id);
    } catch (oe) {
      ie() && Al(oe);
    } finally {
      ie() && (a.value = !1);
    }
  }
  async function Yr(V, ie) {
    const oe = O;
    if (!ne.active || a.value || !oe || !ee?.hasMoreBefore) return null;
    const ke = ne.begin("history");
    i.value = !0, m.value = v.value = null;
    try {
      let _e = ee, Le = p.value, Oe = 0;
      for (; _e.hasMoreBefore && Oe < 3; ) {
        const Fe = await e.readHistoryBefore(oe, _e, Fi);
        if (!ke() || ie && !ie()) return null;
        if (Fe.startIndex >= _e.startIndex || (_e = Fe, Oe++, Le = Yi(Le, al(_e.messages, _e.startIndex)), V ? il(V, Le) : Le.length - p.value.length >= 5)) break;
      }
      return ee = _e, de += Oe, o.value = _e.hasMoreBefore, p.value = Gs(Le), we(Y.value), re.manifests.clear(), S.value = Lc(Le, G)?.id ?? null, ke;
    } catch (_e) {
      return ke() && (!ie || ie()) && Al(_e), null;
    } finally {
      ke() && (i.value = !1);
    }
  }
  async function Ka() {
    if (i.value) return;
    const V = await Yr();
    if (!V || !V()) return;
    const ie = _.value ?? S.value;
    ie && await Ft(ie);
  }
  async function Ll(V, ie) {
    const oe = Se(V);
    if (oe.kind !== "not_loaded") return oe;
    const ke = await Yr(V, ie);
    if (!ie()) return { kind: "unavailable" };
    if (ke?.() && te.value?.id === V.id) {
      const _e = await Ne(V, ie);
      if (!ie()) return { kind: "unavailable" };
      E.value = _e;
    }
    return Se(V);
  }
  async function ar(V = _.value) {
    const ie = Cr(p.value, V);
    if (!ie || !ne.active) return { kind: "unavailable" };
    const oe = Se(ie);
    return oe.kind !== "not_loaded" ? oe : Ll(ie, Nt());
  }
  async function qa() {
    d.value = !1, y.value === "diff" && (y.value = "rendered"), S.value ? await Ft(S.value) : await kr({ jumpToLatest: !0 });
  }
  function Wa() {
    d.value = !1;
  }
  async function it() {
    ne.active && (r.value = !0, await kr());
  }
  function ir() {
    r.value = !1;
  }
  async function Qr() {
    r.value ? ir() : await it();
  }
  const Va = e.subscribeHostEvents({
    onChatChanged: () => {
      ne.active && (Ge(), r.value ? kr({ jumpToLatest: !0 }) : Is());
    },
    onGenerationStarted: () => {
      Is();
    },
    onGenerationEnded: () => {
      lr();
    },
    onMessageUpdated: () => {
      lr();
    }
  });
  function $l() {
    ne.active && (ne.dispose(), r.value = !1, Va(), Ge());
  }
  return {
    chatEpoch: n,
    isOpen: r,
    hostAvailable: s,
    hasChat: l,
    loading: a,
    loadingEarlier: i,
    hasMoreHistory: o,
    isAgentRunning: u,
    hasNewVersionNotice: d,
    globalError: m,
    refreshError: v,
    workspaceAvailability: fe,
    parentResolution: ve,
    loadParentVersion: ar,
    toastMessage: x,
    viewMode: y,
    diffLayout: C,
    mobileTab: L,
    onlyChangedFiles: g,
    showToc: b,
    floors: p,
    allVersions: Y,
    selectedVersionId: _,
    selectedVersion: te,
    selectedParentVersion: B,
    latestStableVersionId: S,
    hasColdSwipesAny: ue,
    compareBaseId: k,
    compareTargetId: A,
    compareBaseVersion: q,
    compareTargetVersion: J,
    currentManifest: E,
    manifestLoading: j,
    fileTree: D,
    selectedFilePath: $,
    activeFile: U,
    diffState: Z,
    open: it,
    close: ir,
    toggle: Qr,
    refresh: kr,
    loadEarlierFloors: Ka,
    selectVersion: Ft,
    selectFile: fn,
    setViewMode: pn,
    setDiffLayout: Ut,
    setOnlyChangedFiles: Yt,
    toggleToc: hn,
    compareWithParent: gt,
    setComparePair: Vr,
    swapCompareVersions: Rl,
    exitCompareMode: Il,
    forceComputeDiff: Ml,
    openManualPath: jr,
    navigateInternalLink: Gr,
    switchToLatestVersion: qa,
    dismissNewVersionNotice: Wa,
    renderChunkHtml: Qt,
    showToast: H,
    dispose: $l
  };
}
const Xu = "tt-persist-reader-root", Ju = "tt-persist-reader-settings-root", Zu = "tt-persist-reader-wand-item", X2 = 50;
let Pr = null, ao = null, un = null, Ln = null, Qn = null, dl = null, gs = null, vs = null, bs = null, Br = null, fl = null, pl = !1, os = null, cs = 0, hl = null, ml = null;
function J2() {
  return document.readyState !== "loading" ? Promise.resolve() : new Promise((e) => {
    document.addEventListener("DOMContentLoaded", () => e(), { once: !0 });
  });
}
function Z2(e, t) {
  const n = document.getElementById("extensionsMenu");
  if (!n) return !1;
  if (Qn && Qn.isConnected && Qn.parentElement === n)
    return !0;
  Qn?.remove(), document.getElementById(Zu)?.remove();
  const r = document.createElement("div");
  r.id = Zu, r.className = "list-group-item flex-container flexGap5 interactable", r.setAttribute("role", "button"), r.setAttribute("tabindex", "0");
  const s = document.createElement("div");
  s.className = "fa-fw fa-solid fa-book-open extensionsMenuExtensionButton";
  const l = document.createElement("span");
  l.textContent = t.t("app.menuLabel"), r.append(s, l);
  const a = () => {
    const i = document.getElementById("extensionsMenuButton");
    n.style.display !== "none" && i && getComputedStyle(n).display !== "none" && i.click(), e.open();
  };
  return r.addEventListener("click", a), r.addEventListener("keydown", (i) => {
    (i.key === "Enter" || i.key === " ") && (i.preventDefault(), a());
  }), n.appendChild(r), Qn = r, !0;
}
function eI(e, t, n, r) {
  const s = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
  if (!s) return !1;
  if (un && Ln && Ln.isConnected && Ln.parentElement === s)
    return !0;
  if (un) {
    try {
      un.unmount();
    } catch {
    }
    un = null;
  }
  Ln?.remove(), Ln = null, document.getElementById(Ju)?.remove();
  const l = document.createElement("div");
  return l.id = Ju, l.className = "extension_container", s.appendChild(l), Ln = l, un = of(AE, {
    controller: e,
    settings: t
  }), un.provide(_o, n), r && un.provide(Tl, r), un.mount(l), !0;
}
function tI() {
  const e = !Qn || !Qn.isConnected, t = !un || !Ln || !Ln.isConnected;
  return e || t;
}
function io() {
  !pl || !vs || !Br || !fl || (Z2(vs, fl), eI(vs, Br, fl, bs?.ui ?? null));
}
function nI() {
  if (dl?.disconnect(), dl = null, typeof MutationObserver > "u" || !document.body) return;
  const e = new MutationObserver(() => {
    tI() && gs === null && (gs = setTimeout(() => {
      gs = null, io();
    }, X2));
  });
  e.observe(document.body, { childList: !0, subtree: !0 }), dl = e;
}
function lp() {
  hl && (window.removeEventListener("pagehide", hl), hl = null), ml && (window.removeEventListener("pageshow", ml), ml = null);
}
function ed() {
  if (cs += 1, pl = !1, os = null, lp(), gs !== null && (clearTimeout(gs), gs = null), dl?.disconnect(), dl = null, Qn?.remove(), Qn = null, un) {
    try {
      un.unmount();
    } catch {
    }
    un = null;
  }
  if (Ln?.remove(), Ln = null, Pr) {
    try {
      Pr.unmount();
    } catch {
    }
    Pr = null;
  }
  if (ao?.remove(), ao = null, bs?.dispose(), bs = null, vs?.dispose(), vs = null, Br) {
    const e = Br;
    Br = null, e.dispose();
  }
  fl = null, delete window.__TT_PERSIST_READER__;
}
async function ap() {
  if (pl) return;
  if (os) return os;
  const e = cs, n = (async () => {
    try {
      if (await J2(), e !== cs || (await wR(), e !== cs)) return;
      const r = _R(), s = sg(() => r.getExtensionStore());
      if (await s.load(), e !== cs) return;
      const l = So(), a = Q2(r, s), i = K2({
        host: r,
        readerController: a
      });
      vs = a, bs = i, Br = s, fl = l, document.getElementById(Xu)?.remove();
      const o = document.createElement("div");
      o.id = Xu, document.body.appendChild(o), ao = o, Pr = of(qC, {
        controller: a,
        settings: s,
        host: r
      }), Pr.provide(_o, l), Pr.provide(Tl, i.ui), Pr.mount(o), pl = !0, io(), nI(), window.__TT_PERSIST_READER__ = {
        open: () => a.open(),
        openRecall: () => i.ui.openConsole(),
        close: () => a.close(),
        toggle: () => a.toggle()
      }, lp(), hl = (u) => {
        Br?.flush(), bs?.flush(), u.persisted || ed();
      }, ml = (u) => {
        u.persisted && (pl ? (io(), bs?.ensureHostBindings()) : ap());
      }, window.addEventListener("pagehide", hl), window.addEventListener("pageshow", ml);
      try {
        await i.initialize();
      } catch (u) {
        console.warn("[Persist Reader] Failed to initialize recall subsystem:", u);
      }
    } catch (r) {
      console.error("[Persist Reader] Failed to initialize extension:", r), e === cs && ed();
    } finally {
      os === n && (os = null);
    }
  })();
  return os = n, n;
}
ap();
export {
  ap as bootstrap,
  ed as dispose
};
//# sourceMappingURL=index.js.map
