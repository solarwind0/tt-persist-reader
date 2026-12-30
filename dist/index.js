/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Oo(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const He = {}, is = [], os = () => {
}, Xa = () => !1, br = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), yr = (e) => e.startsWith("onUpdate:"), Lt = Object.assign, Za = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Qu = Object.prototype.hasOwnProperty, Ae = (e, t) => Qu.call(e, t), ke = Array.isArray, Bn = (e) => Rs(e) === "[object Map]", sr = (e) => Rs(e) === "[object Set]", El = (e) => Rs(e) === "[object Date]", Le = (e) => typeof e == "function", Je = (e) => typeof e == "string", un = (e) => typeof e == "symbol", ze = (e) => e !== null && typeof e == "object", Ja = (e) => (ze(e) || Le(e)) && Le(e.then) && Le(e.catch), Qa = Object.prototype.toString, Rs = (e) => Qa.call(e), ef = (e) => Rs(e).slice(8, -1), ec = (e) => Rs(e) === "[object Object]", Do = (e) => Je(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ni = /* @__PURE__ */ Oo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), tf = 1e4, wr = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const i = t[s];
    return i !== void 0 ? i : (++n > tf && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, nf = /-\w/g, vt = /* @__PURE__ */ wr((e) => e.replace(nf, (t) => t.slice(1).toUpperCase())), sf = /\B([A-Z])/g, Vn = /* @__PURE__ */ wr(
  (e) => e.replace(sf, "-$1").toLowerCase()
), kr = /* @__PURE__ */ wr((e) => e.charAt(0).toUpperCase() + e.slice(1)), Wr = /* @__PURE__ */ wr((e) => e ? `on${kr(e)}` : ""), cn = (e, t) => !Object.is(e, t), Xi = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, tc = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, No = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Cl;
const _r = () => Cl || (Cl = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Dt(e) {
  if (ke(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = Je(s) ? af(s) : Dt(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (Je(e) || ze(e))
    return e;
}
const rf = /;(?![^(]*\))/g, of = /:([^]+)/, lf = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function af(e) {
  const t = {};
  return e.replace(lf, (n) => n.startsWith("/*") ? "" : n).split(rf).forEach((n) => {
    if (n) {
      const s = n.split(of);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function xe(e) {
  let t = "";
  if (Je(e))
    t = e;
  else if (ke(e))
    for (let n = 0; n < e.length; n++) {
      const s = xe(e[n]);
      s && (t += s + " ");
    }
  else if (ze(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const cf = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", uf = /* @__PURE__ */ Oo(cf);
function nc(e) {
  return !!e || e === "";
}
function ff(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let i = 0; s && i < e.length; i++)
    s = xr(e[i], t[i], n);
  return s;
}
function Al(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), i = new Uint8Array(s.length);
  for (const r of e) {
    let o = -1;
    for (let l = 0; l < s.length; l++)
      if (!i[l] && xr(r, s[l], n)) {
        o = l;
        break;
      }
    if (o < 0) return !1;
    i[o] = 1;
  }
  return !0;
}
function df(e, t, n) {
  let s = Bn(e), i = Bn(t);
  if (s || i || (s = sr(e), i = sr(t), s || i))
    return s && i ? Al(e, t, n) : !1;
  const r = Object.keys(e).length, o = Object.keys(t).length;
  if (r !== o)
    return !1;
  for (const l in e) {
    const a = Ae(e, l), c = Ae(t, l);
    if (a && !c || !a && c || !xr(e[l], t[l], n))
      return !1;
  }
  return Ll(e) === Ll(t);
}
function Il(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [i, r] = n;
  if (i.has(e) || r.has(t))
    return i.get(e) === t && r.get(t) === e;
  i.set(e, t), r.set(t, e);
  const o = s(e, t, n);
  return i.delete(e), r.delete(t), o;
}
function xr(e, t, n) {
  if (e === t) return !0;
  let s = El(e), i = El(t);
  return s || i ? s && i ? e.getTime() === t.getTime() : !1 : (s = un(e), i = un(t), s || i ? e === t : (s = ke(e), i = ke(t), s || i ? s && i ? Il(e, t, n, ff) : !1 : (s = ze(e), i = ze(t), s || i ? !s || !i ? !1 : Il(e, t, n, df) : String(e) === String(t))));
}
function Ll(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Rs(e) : String(e);
}
const sc = (e) => !!(e && e.__v_isRef === !0), _ = (e) => Je(e) ? e : e == null ? "" : ke(e) || ze(e) && (e.toString === Qa || !Le(e.toString)) ? sc(e) ? _(e.value) : JSON.stringify(e, ic, 2) : String(e), ic = (e, t) => sc(t) ? ic(e, t.value) : Bn(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[Vr(s, r) + " =>"] = i, n),
    {}
  )
} : sr(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Vr(n))
} : un(t) ? Vr(t) : ze(t) && !ke(t) && !ec(t) ? String(t) : t, Vr = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    un(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ye;
class rc {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Ye && (Ye.active ? (this.parent = Ye, this.index = (Ye.scopes || (Ye.scopes = [])).push(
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
        const i = this.scopes.slice();
        for (t = 0, n = i.length; t < n; t++)
          i[t].resume();
      }
      const s = this.effects.slice();
      for (t = 0, n = s.length; t < n; t++)
        s[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Ye;
      try {
        return Ye = this, t();
      } finally {
        Ye = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ye, Ye = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Ye === this)
        Ye = this.prevScope;
      else {
        let t = Ye;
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
        const i = this.scopes.slice();
        for (n = 0, s = i.length; n < s; n++)
          i[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function oc() {
  return Ye;
}
function pf(e, t = !1) {
  Ye && (Ye.active ? Ye.cleanups.push(e) : e());
}
let Ne;
const jr = /* @__PURE__ */ new WeakSet();
class lc {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ye && (Ye.active ? Ye.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, jr.has(this) && (jr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || cc(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Rl(this), uc(this);
    const t = Ne, n = Wt;
    Ne = this, Wt = !0;
    try {
      return this.fn();
    } finally {
      fc(this), Ne = t, Wt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        zo(t);
      this.deps = this.depsTail = void 0, Rl(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? jr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    yo(this) && this.run();
  }
  get dirty() {
    return yo(this);
  }
}
let ac = 0, si, ii;
function cc(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ii, ii = e;
    return;
  }
  e.next = si, si = e;
}
function Fo() {
  ac++;
}
function Ho() {
  if (--ac > 0)
    return;
  if (ii) {
    let t = ii;
    for (ii = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; si; ) {
    let t = si;
    for (si = void 0; t; ) {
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
function uc(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function fc(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), zo(s), hf(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function yo(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (dc(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function dc(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === vi) || (e.globalVersion = vi, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !yo(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ne, s = Wt;
  Ne = e, Wt = !0;
  try {
    uc(e);
    const i = e.fn(e._value);
    (t.version === 0 || cn(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    Ne = n, Wt = s, fc(e), e.flags &= -3;
  }
}
function zo(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      zo(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function hf(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Wt = !0;
const pc = [];
function In() {
  pc.push(Wt), Wt = !1;
}
function Ln() {
  const e = pc.pop();
  Wt = e === void 0 ? !0 : e;
}
function Rl(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Ne;
    Ne = void 0;
    try {
      t();
    } finally {
      Ne = n;
    }
  }
}
let vi = 0;
class gf {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Bo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ne || !Wt || Ne === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ne)
      n = this.activeLink = new gf(Ne, this), Ne.deps ? (n.prevDep = Ne.depsTail, Ne.depsTail.nextDep = n, Ne.depsTail = n) : Ne.deps = Ne.depsTail = n, hc(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = Ne.depsTail, n.nextDep = void 0, Ne.depsTail.nextDep = n, Ne.depsTail = n, Ne.deps === n && (Ne.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, vi++, this.notify(t);
  }
  notify(t) {
    Fo();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ho();
    }
  }
}
function hc(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        hc(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const wo = /* @__PURE__ */ new WeakMap(), ls = /* @__PURE__ */ Symbol(
  ""
), ko = /* @__PURE__ */ Symbol(
  ""
), As = /* @__PURE__ */ Symbol(
  ""
);
function ot(e, t, n) {
  if (Wt && Ne) {
    let s = wo.get(e);
    s || wo.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new Bo()), i.map = s, i.key = n), i.track();
  }
}
function Sn(e, t, n, s, i, r) {
  const o = wo.get(e);
  if (!o) {
    vi++;
    return;
  }
  const l = (a) => {
    a && a.trigger();
  };
  if (Fo(), t === "clear")
    o.forEach(l);
  else {
    const a = ke(e), c = a && Do(n);
    if (a && n === "length") {
      const f = Number(s);
      o.forEach((d, g) => {
        (g === "length" || g === As || !un(g) && g >= f) && l(d);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && l(o.get(n)), c && l(o.get(As)), t) {
        case "add":
          a ? c && l(o.get("length")) : (l(o.get(ls)), Bn(e) && l(o.get(ko)));
          break;
        case "delete":
          a || (l(o.get(ls)), Bn(e) && l(o.get(ko)));
          break;
        case "set":
          Bn(e) && l(o.get(ls));
          break;
      }
  }
  Ho();
}
function ms(e) {
  const t = /* @__PURE__ */ Ce(e);
  return t === e || (ot(t, "iterate", As), /* @__PURE__ */ It(e)) ? t : /* @__PURE__ */ Vt(e) ? /* @__PURE__ */ An(e) ? t.map((n) => Wn(Rt(n))) : t.map(Wn) : t.map(Rt);
}
function Sr(e) {
  return ot(e = /* @__PURE__ */ Ce(e), "iterate", As), e;
}
const mf = (e) => Wn(Rt(e));
function _n(e) {
  return /* @__PURE__ */ Vt(e) ? /* @__PURE__ */ An(e) ? mf : Wn : Rt;
}
const vf = {
  __proto__: null,
  [Symbol.iterator]() {
    return Gr(this, Symbol.iterator, _n(this));
  },
  concat(...e) {
    return ms(this).concat(
      ...e.map((t) => ke(t) ? ms(t) : t)
    );
  },
  entries() {
    const e = _n(this);
    return Gr(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return bn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return bn(
      this,
      "filter",
      e,
      t,
      (n) => n.map(_n(this)),
      arguments
    );
  },
  find(e, t) {
    return bn(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => _n(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return bn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return bn(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => _n(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return bn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return bn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Kr(this, "includes", e);
  },
  indexOf(...e) {
    return Kr(this, "indexOf", e);
  },
  join(e) {
    return ms(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Kr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return bn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Us(this, "pop");
  },
  push(...e) {
    return Us(this, "push", e);
  },
  reduce(e, ...t) {
    return $l(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return $l(this, "reduceRight", e, t);
  },
  shift() {
    return Us(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return bn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Us(this, "splice", e);
  },
  toReversed() {
    return ms(this).toReversed();
  },
  toSorted(e) {
    return ms(this).toSorted(e);
  },
  toSpliced(...e) {
    return ms(this).toSpliced(...e);
  },
  unshift(...e) {
    return Us(this, "unshift", e);
  },
  values() {
    return Gr(this, "values", _n(this));
  }
};
function Gr(e, t, n) {
  const s = Sr(e), i = s[t], r = i.call(s);
  if (s !== e && !/* @__PURE__ */ It(e)) {
    if (r[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(r));
      return o.next = () => Ml(r.next(), n), i !== gc[t] && Object.defineProperties(o, {
        return: {
          get() {
            const l = r.return;
            return typeof l == "function" ? l.bind(r) : l;
          }
        },
        throw: {
          get() {
            const l = r.throw;
            return typeof l == "function" ? l.bind(r) : l;
          }
        }
      }), o;
    }
    r._next = r.next, r.next = () => Ml(r._next(), n);
  }
  return r;
}
function Ml(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const gc = Array.prototype;
function bn(e, t, n, s, i, r) {
  const o = Sr(e), l = o !== e && !/* @__PURE__ */ It(e), a = o[t];
  if (a !== gc[t]) {
    const d = a.apply(e, r);
    return l ? Rt(d) : d;
  }
  let c = n;
  if (o !== e)
    if (l) {
      const d = _n(e);
      c = function(g, L) {
        return n.call(this, d(g), L, e);
      };
    } else n.length > 2 && (c = function(d, g) {
      return n.call(this, d, g, e);
    });
  const f = a.call(o, c, s);
  return l && i ? i(f) : f;
}
function $l(e, t, n, s) {
  const i = Sr(e), r = i !== e && !/* @__PURE__ */ It(e);
  let o = n, l = !1;
  if (i !== e)
    if (r) {
      const c = _n(e);
      l = s.length === 0, o = function(f, d, g) {
        return l && (l = !1, f = c(f)), n.call(this, f, c(d), g, e);
      };
    } else n.length > 3 && (o = function(c, f, d) {
      return n.call(this, c, f, d, e);
    });
  const a = i[t](o, ...s);
  return l ? _n(e)(a) : a;
}
function Kr(e, t, n) {
  const s = /* @__PURE__ */ Ce(e);
  ot(s, "iterate", As);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ jo(n[0]) ? (n[0] = /* @__PURE__ */ Ce(n[0]), s[t](...n)) : i;
}
function Us(e, t, n = []) {
  In(), Fo();
  const s = (/* @__PURE__ */ Ce(e))[t].apply(e, n);
  return Ho(), Ln(), s;
}
const bf = /* @__PURE__ */ Oo("__proto__,__v_isRef,__isVue"), mc = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(un)
);
function yf(e) {
  un(e) || (e = String(e));
  const t = /* @__PURE__ */ Ce(this);
  return ot(t, "has", e), t.hasOwnProperty(e);
}
class vc {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return s === (i ? r ? If : kc : r ? wc : yc).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = ke(t);
    if (!i) {
      let a;
      if (o && (a = vf[n]))
        return a;
      if (n === "hasOwnProperty")
        return yf;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ ft(t) ? t : s
    );
    if ((un(n) ? mc.has(n) : bf(n)) || (i || ot(t, "get", n), r))
      return l;
    if (/* @__PURE__ */ ft(l)) {
      const a = o && Do(n) ? l : l.value;
      return i && ze(a) ? /* @__PURE__ */ xo(a) : a;
    }
    return ze(l) ? i ? /* @__PURE__ */ xo(l) : /* @__PURE__ */ Wo(l) : l;
  }
}
class bc extends vc {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    const o = ke(t) && Do(n);
    if (!this._isShallow) {
      const c = /* @__PURE__ */ Vt(r);
      if (!/* @__PURE__ */ It(s) && !/* @__PURE__ */ Vt(s) && (r = /* @__PURE__ */ Ce(r), s = /* @__PURE__ */ Ce(s)), !o && /* @__PURE__ */ ft(r) && !/* @__PURE__ */ ft(s))
        return c || (r.value = s), !0;
    }
    const l = o ? Number(n) < t.length : Ae(t, n), a = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ ft(t) ? t : i
    );
    return t === /* @__PURE__ */ Ce(i) && a && (l ? cn(s, r) && Sn(t, "set", n, s) : Sn(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = Ae(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && Sn(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!un(n) || !mc.has(n)) && ot(t, "has", n), s;
  }
  ownKeys(t) {
    return ot(
      t,
      "iterate",
      ke(t) ? "length" : ls
    ), Reflect.ownKeys(t);
  }
}
class wf extends vc {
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
const kf = /* @__PURE__ */ new bc(), _f = /* @__PURE__ */ new wf(), xf = /* @__PURE__ */ new bc(!0);
const _o = (e) => e, zi = (e) => Reflect.getPrototypeOf(e);
function Sf(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = /* @__PURE__ */ Ce(i), o = Bn(r), l = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, c = i[e](...s), f = n ? _o : t ? Wn : Rt;
    return !t && ot(
      r,
      "iterate",
      a ? ko : ls
    ), Lt(
      // inheriting all iterator properties
      Object.create(c),
      {
        // iterator protocol
        next() {
          const { value: d, done: g } = c.next();
          return g ? { value: d, done: g } : {
            value: l ? [f(d[0]), f(d[1])] : f(d),
            done: g
          };
        }
      }
    );
  };
}
function Bi(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Tf(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, o = /* @__PURE__ */ Ce(r), l = /* @__PURE__ */ Ce(i);
      e || (cn(i, l) && ot(o, "get", i), ot(o, "get", l));
      const { has: a } = zi(o), c = t ? _o : e ? Wn : Rt;
      if (a.call(o, i))
        return c(r.get(i));
      if (a.call(o, l))
        return c(r.get(l));
      r !== o && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && ot(/* @__PURE__ */ Ce(i), "iterate", ls), i.size;
    },
    has(i) {
      const r = this.__v_raw, o = /* @__PURE__ */ Ce(r), l = /* @__PURE__ */ Ce(i);
      return e || (cn(i, l) && ot(o, "has", i), ot(o, "has", l)), i === l ? r.has(i) : r.has(i) || r.has(l);
    },
    forEach(i, r) {
      const o = this, l = o.__v_raw, a = /* @__PURE__ */ Ce(l), c = t ? _o : e ? Wn : Rt;
      return !e && ot(a, "iterate", ls), l.forEach((f, d) => i.call(r, c(f), c(d), o));
    }
  };
  return Lt(
    n,
    e ? {
      add: Bi("add"),
      set: Bi("set"),
      delete: Bi("delete"),
      clear: Bi("clear")
    } : {
      add(i) {
        const r = /* @__PURE__ */ Ce(this), o = zi(r), l = /* @__PURE__ */ Ce(i), a = !t && !/* @__PURE__ */ It(i) && !/* @__PURE__ */ Vt(i) ? l : i;
        return o.has.call(r, a) || cn(i, a) && o.has.call(r, i) || cn(l, a) && o.has.call(r, l) || (r.add(a), Sn(r, "add", a, a)), this;
      },
      set(i, r) {
        !t && !/* @__PURE__ */ It(r) && !/* @__PURE__ */ Vt(r) && (r = /* @__PURE__ */ Ce(r));
        const o = /* @__PURE__ */ Ce(this), { has: l, get: a } = zi(o);
        let c = l.call(o, i);
        c || (i = /* @__PURE__ */ Ce(i), c = l.call(o, i));
        const f = a.call(o, i);
        return o.set(i, r), c ? cn(r, f) && Sn(o, "set", i, r) : Sn(o, "add", i, r), this;
      },
      delete(i) {
        const r = /* @__PURE__ */ Ce(this), { has: o, get: l } = zi(r);
        let a = o.call(r, i);
        a || (i = /* @__PURE__ */ Ce(i), a = o.call(r, i)), l && l.call(r, i);
        const c = r.delete(i);
        return a && Sn(r, "delete", i, void 0), c;
      },
      clear() {
        const i = /* @__PURE__ */ Ce(this), r = i.size !== 0, o = i.clear();
        return r && Sn(
          i,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    n[i] = Sf(i, e, t);
  }), n;
}
function Uo(e, t) {
  const n = Tf(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? s : Reflect.get(
    Ae(n, i) && i in s ? n : s,
    i,
    r
  );
}
const Ef = {
  get: /* @__PURE__ */ Uo(!1, !1)
}, Cf = {
  get: /* @__PURE__ */ Uo(!1, !0)
}, Af = {
  get: /* @__PURE__ */ Uo(!0, !1)
};
const yc = /* @__PURE__ */ new WeakMap(), wc = /* @__PURE__ */ new WeakMap(), kc = /* @__PURE__ */ new WeakMap(), If = /* @__PURE__ */ new WeakMap();
function Lf(e) {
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
function Wo(e) {
  return /* @__PURE__ */ Vt(e) ? e : Vo(
    e,
    !1,
    kf,
    Ef,
    yc
  );
}
// @__NO_SIDE_EFFECTS__
function Rf(e) {
  return Vo(
    e,
    !1,
    xf,
    Cf,
    wc
  );
}
// @__NO_SIDE_EFFECTS__
function xo(e) {
  return Vo(
    e,
    !0,
    _f,
    Af,
    kc
  );
}
function Vo(e, t, n, s, i) {
  if (!ze(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const r = i.get(e);
  if (r)
    return r;
  const o = Lf(ef(e));
  if (o === 0)
    return e;
  const l = new Proxy(
    e,
    o === 2 ? s : n
  );
  return i.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function An(e) {
  return /* @__PURE__ */ Vt(e) ? /* @__PURE__ */ An(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function It(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function jo(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Ce(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ Ce(t) : e;
}
function Js(e) {
  return !Ae(e, "__v_skip") && Object.isExtensible(e) && tc(e, "__v_skip", !0), e;
}
const Rt = (e) => ze(e) ? /* @__PURE__ */ Wo(e) : e, Wn = (e) => ze(e) ? /* @__PURE__ */ xo(e) : e;
// @__NO_SIDE_EFFECTS__
function ft(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function de(e) {
  return _c(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Zn(e) {
  return _c(e, !0);
}
function _c(e, t) {
  return /* @__PURE__ */ ft(e) ? e : new Mf(e, t);
}
class Mf {
  constructor(t, n) {
    this.dep = new Bo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ Ce(t), this._value = n ? t : Rt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ It(t) || /* @__PURE__ */ Vt(t);
    t = s ? t : /* @__PURE__ */ Ce(t), cn(t, n) && (this._rawValue = t, this._value = s ? t : Rt(t), this.dep.trigger());
  }
}
function C(e) {
  return /* @__PURE__ */ ft(e) ? e.value : e;
}
const $f = {
  get: (e, t, n) => t === "__v_raw" ? e : C(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ ft(i) && !/* @__PURE__ */ ft(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function xc(e) {
  return /* @__PURE__ */ An(e) ? e : new Proxy(e, $f);
}
class Pf {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Bo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = vi - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ne !== this)
      return cc(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return dc(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Of(e, t, n = !1) {
  let s, i;
  return Le(e) ? s = e : (s = e.get, i = e.set), new Pf(s, i, n);
}
const Ui = {}, ir = /* @__PURE__ */ new WeakMap();
let ns;
function Df(e, t = !1, n = ns) {
  if (n) {
    let s = ir.get(n);
    s || ir.set(n, s = []), s.push(e);
  }
}
function Nf(e, t, n = He) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: l, call: a, onStop: c } = n, f = (T) => i ? T : /* @__PURE__ */ It(T) || i === !1 || i === 0 ? rn(T, 1) : rn(T);
  let d, g, L, m, M = !1, V = !1;
  if (/* @__PURE__ */ ft(e) ? (g = () => e.value, M = /* @__PURE__ */ It(e)) : /* @__PURE__ */ An(e) ? (g = () => f(e), M = !0) : ke(e) ? (V = !0, M = e.some((T) => /* @__PURE__ */ An(T) || /* @__PURE__ */ It(T)), g = () => e.map((T) => {
    if (/* @__PURE__ */ ft(T))
      return T.value;
    if (/* @__PURE__ */ An(T))
      return f(T);
    if (Le(T))
      return a ? a(T, 2) : T();
  })) : Le(e) ? t ? g = a ? () => a(e, 2) : e : g = () => {
    if (L) {
      In();
      try {
        L();
      } finally {
        Ln();
      }
    }
    const T = ns;
    ns = d;
    try {
      return a ? a(e, 3, [m]) : e(m);
    } finally {
      ns = T;
    }
  } : g = os, t && i) {
    const T = g, I = i === !0 ? 1 / 0 : i;
    g = () => rn(T(), V ? I + 1 : I);
  }
  const k = oc(), b = () => {
    d.stop(), k && k.active && Za(k.effects, d);
  };
  let v = !1;
  if (r && t) {
    const T = t;
    t = (...I) => {
      v = !0;
      try {
        return T(...I);
      } finally {
        b();
      }
    };
  }
  let $ = V ? new Array(e.length).fill(Ui) : Ui;
  const W = (T) => {
    if (!(v || !(d.flags & 1) || !d.dirty && !T))
      if (t) {
        const I = d.run();
        if (T || i || M || (V ? I.some((F, P) => cn(F, $[P])) : cn(I, $))) {
          const F = ns;
          In();
          try {
            L && L(), ns = d;
            const P = [
              I,
              // pass undefined as the old value when it's changed for the first time
              $ === Ui ? void 0 : V && $[0] === Ui ? [] : $,
              m
            ];
            $ = I, a ? a(t, 3, P) : (
              // @ts-expect-error
              t(...P)
            );
          } finally {
            ns = F, Ln();
          }
        }
      } else
        d.run();
  };
  return l && l(W), d = new lc(g), d.scheduler = o ? () => o(W, !1) : W, m = (T) => Df(T, !1, d), L = d.onStop = () => {
    const T = ir.get(d);
    if (T) {
      if (a)
        a(T, 4);
      else
        for (const I of T) I();
      ir.delete(d);
    }
  }, c && (d.onStop = () => {
    L(), c();
  }), t ? s ? W(!0) : $ = d.run() : o ? o(W.bind(null, !0), !0) : d.run(), b.pause = d.pause.bind(d), b.resume = d.resume.bind(d), b.stop = b, b;
}
function rn(e, t = 1 / 0, n) {
  if (t <= 0 || !ze(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ ft(e))
    rn(e.value, t, n);
  else if (ke(e))
    if (/* @__PURE__ */ An(e) && !/* @__PURE__ */ Vt(e) && !/* @__PURE__ */ It(e)) {
      const s = /* @__PURE__ */ Ce(e);
      ot(s, "iterate", As);
      for (let i = 0; i < s.length; i++) {
        const r = s[i];
        rn(/* @__PURE__ */ ft(r) ? r : Rt(r), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        rn(e[s], t, n);
  else if (sr(e) || Bn(e))
    e.forEach((s) => {
      rn(s, t, n);
    });
  else if (ec(e)) {
    for (const i in e)
      rn(e[i], t, n);
    const s = /* @__PURE__ */ Ce(e);
    for (const i of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, i) && rn(e[i], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function xi(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    Tr(i, t, n);
  }
}
function fn(e, t, n, s) {
  if (Le(e)) {
    const i = xi(e, t, n, s);
    return i && Ja(i) && i.catch((r) => {
      Tr(r, t, n, void 0, !0);
    }), i;
  }
  if (ke(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(fn(e[r], t, n, s));
    return i;
  }
}
function Tr(e, t, n, s = !0, i = !1) {
  const r = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: l } = t && t.appContext.config || He;
  if (t) {
    let a = t.parent;
    const c = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const d = a.ec;
      if (d && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!i || a.scope.active)) {
        for (let g = 0; g < d.length; g++)
          if (d[g](e, c, f) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      In(), xi(o, null, 10, [
        e,
        c,
        f
      ]), Ln();
      return;
    }
  }
  Ff(e, n, r, s, l);
}
function Ff(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const gt = [];
let Ht = -1;
const on = [];
let Fn = null, bs = 0;
const Sc = /* @__PURE__ */ Promise.resolve();
let rr = null;
function ys(e) {
  const t = rr || Sc;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Hf(e) {
  let t = Ht + 1, n = gt.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = gt[s], r = bi(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Go(e) {
  if (!(e.flags & 1)) {
    const t = bi(e), n = gt[gt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= bi(n) ? gt.push(e) : gt.splice(Hf(t), 0, e), e.flags |= 1, Tc();
  }
}
function Tc() {
  rr || (rr = Sc.then(Ac));
}
function zf(e) {
  if (!ke(e))
    Fn && e.id === -1 ? Fn.splice(bs + 1, 0, e) : e.flags & 1 || (on.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      on.push(e[t]);
  Tc();
}
function Ec(e, t, n, s = Ht + 1) {
  for (; s < gt.length; s++) {
    const i = gt[s];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      gt.splice(s, 1), s = e ? s - 1 : Ht, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function Cc(e, t, n = 0) {
  if (on.length) {
    let s = on, i = 0;
    if (t) {
      s = [];
      for (let o = 0; o < on.length; o++) {
        const l = on[o];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? on[i++] = l : s.push(l);
      }
    }
    const r = [...new Set(s)].sort((o, l) => bi(o) - bi(l));
    if (on.length = i, Fn) {
      for (let o = 0; o < r.length; o++)
        Fn.push(r[o]);
      return;
    }
    for (Fn = r, bs = 0; bs < Fn.length; bs++) {
      const o = Fn[bs];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    Fn = null, bs = 0;
  }
}
let qr = !1;
function Bf(e, t) {
  if (qr) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(on);
  e(), qr = !0;
  try {
    Ec(void 0, t), Cc(void 0, n, t);
  } finally {
    qr = !1;
  }
}
const bi = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ac(e) {
  try {
    for (Ht = 0; Ht < gt.length; Ht++) {
      const t = gt[Ht];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), xi(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ht < gt.length; Ht++) {
      const t = gt[Ht];
      t && (t.flags &= -2);
    }
    Ht = -1, gt.length = 0, Cc(), rr = null, (gt.length || on.length) && Ac();
  }
}
let Ct = null, Ic = null;
function or(e) {
  const t = Ct;
  return Ct = e, Ic = e && e.type.__scopeId || null, t;
}
function Uf(e, t = Ct, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && Bl(-1);
    const r = or(t), o = as.length;
    let l;
    try {
      l = e(...i);
    } finally {
      for (let a = as.length; a > o; a--) qc();
      or(r), s._d && Bl(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Lc(e, t) {
  if (Ct === null)
    return e;
  const n = Rr(Ct), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, o, l, a = He] = t[i];
    r && (Le(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && rn(o), s.push({
      dir: r,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: l,
      modifiers: a
    }));
  }
  return e;
}
function Jn(e, t, n, s) {
  let i = e;
  if (s === "beforeMount")
    e._mount = e;
  else if (s === "beforeUpdate") {
    const l = t && t._mount;
    l && (l._latest = e, e._mount = l);
  } else if (s === "mounted") {
    const l = e._latest;
    e._mount = e._latest = void 0, l && (i = l, l._mount = void 0);
  }
  const r = i.dirs, o = t && t.dirs;
  for (let l = 0; l < r.length; l++) {
    let a = r[l];
    o ? a.oldValue = o[l].value : s === "mounted" && a.oldValue !== void 0 && (a = Lt({}, a, { oldValue: void 0 }));
    let c = a.dir[s];
    c && (In(), fn(c, n, 8, [
      e.el,
      a,
      i,
      t
    ]), Ln());
  }
}
function Rc(e, t, n = !1) {
  const s = Ad();
  if (s || xs) {
    let i = xs ? xs._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && Le(t) ? t.call(s && s.proxy) : t;
  }
}
const Wf = /* @__PURE__ */ Symbol.for("v-scx"), Vf = () => Rc(Wf);
function zn(e, t, n) {
  return jf(e, t, n);
}
function jf(e, t, n = He) {
  const { immediate: s, deep: i, flush: r, once: o } = n, l = Lt({}, n), a = t && s || !t && r !== "post";
  let c;
  if (ki) {
    if (r === "sync") {
      const m = Vf();
      c = m.__watcherHandles || (m.__watcherHandles = []);
    } else if (!a) {
      const m = () => {
      };
      return m.stop = os, m.resume = os, m.pause = os, m;
    }
  }
  let f = Rn, d;
  if (f && oc() !== f.scope)
    if (f.scope.active) {
      const m = f.scope.run(() => new rc());
      m.run(
        () => pf(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              f = null, d && (d.i = null);
            })
          )
        )
      ), l.onStop = () => m.stop();
    } else
      f = null;
  l.call = (m, M, V) => fn(m, f, M, V);
  let g = !1;
  r === "post" ? l.scheduler = (m) => {
    m.i = f, ht(m, f && f.suspense);
  } : r !== "sync" && (g = !0, l.scheduler = (m, M) => {
    M ? m() : Go(m);
  }), l.augmentJob = (m) => {
    d = m, t && (m.flags |= 4), g && (m.flags |= 2, f && (m.id = f.uid, m.i = f));
  };
  const L = Nf(e, t, l);
  return ki && (c ? c.push(L) : a && L()), L;
}
const Gf = /* @__PURE__ */ Symbol("_vte"), Er = (e) => e.__isTeleport, Yr = /* @__PURE__ */ Symbol("_leaveCb");
function Kf(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== jt) {
        t = n;
        break;
      }
  }
  return t;
}
function Mc(e) {
  if (!$c(e))
    return Er(e.type) && e.children ? Kf(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && Le(n.default))
      return n.default();
  }
}
function ri(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    ri(
      Er(n.type) && Mc(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && ri(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === le && ke(e.children)) {
    const n = Dc(e.children, !1);
    n && ri(n, t);
  }
}
function So(e) {
  if (e.component)
    return So(e.component.subTree);
  if (e.type === le) {
    const t = ke(e.children) && Dc(e.children, !1);
    return t ? So(t) : void 0;
  }
  if (e.type !== jt)
    return e;
}
// @__NO_SIDE_EFFECTS__
function Gt(e, t) {
  return Le(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Lt({ name: e.name }, t, { setup: e })
  ) : e;
}
function qf(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Pl(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const lr = /* @__PURE__ */ new WeakMap();
function oi(e, t, n, s, i = !1) {
  if (ke(e)) {
    e.forEach(
      (M, V) => oi(
        M,
        t && (ke(t) ? t[V] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (li(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && oi(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? Rr(s.component) : s.el, o = i ? null : r, { i: l, r: a } = e, c = t && t.r, f = l.refs === He ? l.refs = {} : l.refs, d = l.setupState, g = /* @__PURE__ */ Ce(d), L = d === He ? Xa : (M) => Pl(f, M) ? !1 : Ae(g, M), m = (M, V) => !(V && Pl(f, V));
  if (c != null && c !== a) {
    if (Ol(t), Je(c))
      f[c] = null, L(c) && (d[c] = null);
    else if (/* @__PURE__ */ ft(c)) {
      const M = t;
      m(c, M.k) && (c.value = null), M.k && (f[M.k] = null);
    }
  }
  if (Le(a))
    xi(a, l, 12, [o, f]);
  else {
    const M = Je(a), V = /* @__PURE__ */ ft(a);
    if (M || V) {
      const k = () => {
        if (e.f) {
          const b = M ? L(a) ? d[a] : f[a] : m() || !e.k ? a.value : f[e.k];
          if (i)
            ke(b) && Za(b, r);
          else if (ke(b))
            b.includes(r) || b.push(r);
          else if (M)
            f[a] = [r], L(a) && (d[a] = f[a]);
          else {
            const v = [r];
            m(a, e.k) && (a.value = v), e.k && (f[e.k] = v);
          }
        } else M ? (f[a] = o, L(a) && (d[a] = o)) : V && (m(a, e.k) && (a.value = o), e.k && (f[e.k] = o));
      };
      if (o) {
        const b = () => {
          k(), lr.delete(e);
        };
        b.id = -1, lr.set(e, b), ht(b, n);
      } else
        Ol(e), k();
    }
  }
}
function Ol(e) {
  const t = lr.get(e);
  t && (t.flags |= 8, lr.delete(e));
}
_r().requestIdleCallback;
_r().cancelIdleCallback;
const li = (e) => !!e.type.__asyncLoader, $c = (e) => e.type.__isKeepAlive;
function Yf(e, t, n = Rn, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      In();
      const l = Xo(n), a = fn(t, n, e, o);
      return l(), Ln(), a;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const Pc = (e) => (t, n = Rn) => {
  (!ki || e === "sp") && Yf(e, (...s) => t(...s), n);
}, Cr = Pc("m"), Ar = Pc("um"), Xf = "components";
function Zf(e, t) {
  return Qf(Xf, e, !0, t) || e;
}
const Jf = /* @__PURE__ */ Symbol.for("v-ndc");
function Qf(e, t, n = !0, s = !1) {
  const i = Ct || Rn;
  if (i) {
    const r = i.type;
    {
      const l = $d(
        r,
        !1
      );
      if (l && (l === t || l === vt(t) || l === kr(vt(t))))
        return r;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Dl(i[e] || r[e], t) || // global registration
      Dl(i.appContext[e], t)
    );
    return !o && s ? r : o;
  }
}
function Dl(e, t) {
  return e && (e[t] || e[vt(t)] || e[kr(vt(t))]);
}
function Xe(e, t, n, s) {
  let i;
  const r = n, o = ke(e);
  if (o || Je(e)) {
    const l = o && /* @__PURE__ */ An(e);
    let a = !1, c = !1;
    l && (a = !/* @__PURE__ */ It(e), c = /* @__PURE__ */ Vt(e), e = Sr(e)), i = new Array(e.length);
    for (let f = 0, d = e.length; f < d; f++)
      i[f] = t(
        a ? c ? Wn(Rt(e[f])) : Rt(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      i = [];
    else {
      i = new Array(e);
      for (let l = 0; l < e; l++)
        i[l] = t(l + 1, l, void 0, r);
    }
  else if (ze(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (l, a) => t(l, a, void 0, r)
      );
    else {
      const l = Object.keys(e);
      i = new Array(l.length);
      for (let a = 0, c = l.length; a < c; a++) {
        const f = l[a];
        i[a] = t(e[f], f, a, r);
      }
    }
  else
    i = [];
  return i;
}
const To = (e) => e ? Jc(e) ? Rr(e) : To(e.parent) : null, ai = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Lt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => To(e.parent),
    $root: (e) => To(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      Go(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = ys.bind(e.proxy)),
    $watch: (e) => os
  })
), Xr = (e, t) => e !== He && !e.__isScriptSetup && Ae(e, t), ed = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: r, accessCache: o, type: l, appContext: a } = e;
    if (t[0] !== "$") {
      const g = o[t];
      if (g !== void 0)
        switch (g) {
          case 1:
            return s[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (Xr(s, t))
          return o[t] = 1, s[t];
        if (Ae(r, t))
          return o[t] = 3, r[t];
        if (n !== He && Ae(n, t))
          return o[t] = 4, n[t];
        o[t] = 0;
      }
    }
    const c = ai[t];
    let f, d;
    if (c)
      return t === "$attrs" && ot(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (f = l.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== He && Ae(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      d = a.config.globalProperties, Ae(d, t)
    )
      return d[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return Xr(i, t) ? (i[t] = n, !0) : Ae(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: r, type: o }
  }, l) {
    let a;
    return !!(n[l] || Xr(t, l) || Ae(r, l) || Ae(s, l) || Ae(ai, l) || Ae(i.config.globalProperties, l) || (a = o.__cssModules) && a[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Ae(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Oc() {
  return {
    app: null,
    config: {
      isNativeTag: Xa,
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
let td = 0;
function nd(e, t) {
  return function(s, i = null) {
    Le(s) || (s = Lt({}, s)), i != null && !ze(i) && (i = null);
    const r = Oc(), o = /* @__PURE__ */ new WeakSet(), l = [];
    let a = !1;
    const c = r.app = {
      _uid: td++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: Od,
      get config() {
        return r.config;
      },
      set config(f) {
      },
      use(f, ...d) {
        return o.has(f) || (f && Le(f.install) ? (o.add(f), f.install(c, ...d)) : Le(f) && (o.add(f), f(c, ...d))), c;
      },
      mixin(f) {
        return c;
      },
      component(f, d) {
        return d ? (r.components[f] = d, c) : r.components[f];
      },
      directive(f, d) {
        return d ? (r.directives[f] = d, c) : r.directives[f];
      },
      mount(f, d, g) {
        if (!a) {
          const L = c._ceVNode || ye(s, i);
          return L.appContext = r, g === !0 ? g = "svg" : g === !1 && (g = void 0), e(L, f, g), a = !0, c._container = f, f.__vue_app__ = c, Rr(L.component);
        }
      },
      onUnmount(f) {
        l.push(f);
      },
      unmount() {
        a && (fn(
          l,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(f, d) {
        return r.provides[f] = d, c;
      },
      runWithContext(f) {
        const d = xs;
        xs = c;
        try {
          return f();
        } finally {
          xs = d;
        }
      }
    };
    return c;
  };
}
let xs = null;
const sd = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${vt(t)}Modifiers`] || e[`${Vn(t)}Modifiers`];
function id(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || He;
  let i = n;
  const r = t.startsWith("update:"), o = r && sd(s, t.slice(7));
  o && (o.trim && (i = n.map((f) => Je(f) ? f.trim() : f)), o.number && (i = i.map(No)));
  let l, a = s[l = Wr(t)] || // also try camelCase event handler (#2249)
  s[l = Wr(vt(t))];
  !a && r && (a = s[l = Wr(Vn(t))]), a && fn(
    a,
    e,
    6,
    i
  );
  const c = s[l + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, fn(
      c,
      e,
      6,
      i
    );
  }
}
function rd(e, t, n = !1) {
  const s = t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let o = {};
  return r ? (ke(r) ? r.forEach((l) => o[l] = null) : Lt(o, r), ze(e) && s.set(e, o), o) : (ze(e) && s.set(e, null), null);
}
function Ir(e, t) {
  return !e || !br(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), Ae(e, t[0].toLowerCase() + t.slice(1)) || Ae(e, Vn(t)) || Ae(e, t));
}
function Nl(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [r],
    slots: o,
    attrs: l,
    emit: a,
    render: c,
    renderCache: f,
    props: d,
    data: g,
    setupState: L,
    ctx: m,
    inheritAttrs: M
  } = e, V = or(e);
  let k, b;
  try {
    if (n.shapeFlag & 4) {
      const $ = i || s, W = $;
      k = ln(
        c.call(
          W,
          $,
          f,
          d,
          L,
          g,
          m
        )
      ), b = l;
    } else {
      const $ = t;
      k = ln(
        $.length > 1 ? $(
          d,
          { attrs: l, slots: o, emit: a }
        ) : $(
          d,
          null
        )
      ), b = t.props ? l : od(l);
    }
  } catch ($) {
    as.length = 0, Tr($, e, 1), k = ye(jt);
  }
  let v = k;
  if (b && M !== !1) {
    const $ = Object.keys(b), { shapeFlag: W } = v;
    $.length && W & 7 && (r && $.some(yr) && (b = ld(
      b,
      r
    )), v = Is(v, b, !1, !0));
  }
  if (n.dirs && (v = Is(v, null, !1, !0), v.dirs = v.dirs ? v.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const $ = Er(v.type) && Mc(v) || v;
    ri($, n.transition);
  }
  return k = v, or(V), k;
}
function Dc(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    if (Yo(i)) {
      if (i.type !== jt || i.children === "v-if") {
        if (n)
          return;
        n = i;
      }
    } else
      return;
  }
  return n;
}
const od = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || br(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ld = (e, t) => {
  const n = {};
  for (const s in e)
    (!yr(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function ad(e, t, n) {
  const { props: s, children: i, component: r } = e, { props: o, children: l, patchFlag: a } = t, c = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Fl(s, o, c) : !!o;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let d = 0; d < f.length; d++) {
        const g = f[d];
        if (Nc(o, s, g) && !Ir(c, g))
          return !0;
      }
    }
  } else
    return (i || l) && (!l || !l.$stable) ? !0 : s === o ? !1 : s ? o ? Fl(s, o, c) : !0 : !!o;
  return !1;
}
function Fl(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const r = s[i];
    if (!Ae(e, r) || Nc(t, e, r) && !Ir(n, r))
      return !0;
  }
  return !1;
}
function Nc(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && ze(s) && ze(i) ? !xr(s, i) : s !== i;
}
function cd({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s, e = i), i === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const Fc = {}, Hc = () => Object.create(Fc), zc = (e) => Object.getPrototypeOf(e) === Fc;
function ud(e, t, n, s = !1) {
  const i = {}, r = Hc();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Bc(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ Rf(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function fd(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: o }
  } = e, l = /* @__PURE__ */ Ce(i), [a] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const f = e.vnode.dynamicProps;
      for (let d = 0; d < f.length; d++) {
        let g = f[d];
        if (Ir(e.emitsOptions, g))
          continue;
        const L = t[g];
        if (a)
          if (Ae(r, g))
            L !== r[g] && (r[g] = L, c = !0);
          else {
            const m = vt(g);
            i[m] = Eo(
              a,
              l,
              m,
              L,
              e,
              !1
            );
          }
        else
          L !== r[g] && (r[g] = L, c = !0);
      }
    }
  } else {
    Bc(e, t, i, r) && (c = !0);
    let f;
    for (const d in l)
      (!t || // for camelCase
      !Ae(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Vn(d)) === d || !Ae(t, f))) && (a ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[f] !== void 0) && (i[d] = Eo(
        a,
        l,
        d,
        void 0,
        e,
        !0
      )) : delete i[d]);
    if (r !== l)
      for (const d in r)
        (!t || !Ae(t, d)) && (delete r[d], c = !0);
  }
  c && Sn(e.attrs, "set", "");
}
function Bc(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let o = !1, l;
  if (t)
    for (let a in t) {
      if (ni(a))
        continue;
      const c = t[a];
      let f;
      i && Ae(i, f = vt(a)) ? !r || !r.includes(f) ? n[f] = c : (l || (l = {}))[f] = c : Ir(e.emitsOptions, a) || (!(a in s) || c !== s[a]) && (s[a] = c, o = !0);
    }
  if (r) {
    const a = /* @__PURE__ */ Ce(n), c = l || He;
    for (let f = 0; f < r.length; f++) {
      const d = r[f];
      n[d] = Eo(
        i,
        a,
        d,
        c[d],
        e,
        !Ae(c, d)
      );
    }
  }
  return o;
}
function Eo(e, t, n, s, i, r) {
  const o = e[n];
  if (o != null) {
    const l = Ae(o, "default");
    if (l && s === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && Le(a)) {
        const { propsDefaults: c } = i;
        if (n in c)
          s = c[n];
        else {
          const f = Xo(i);
          s = c[n] = a.call(
            null,
            t
          ), f();
        }
      } else
        s = a;
      i.ce && i.ce._setProp(n, s);
    }
    o[
      0
      /* shouldCast */
    ] && (r && !l ? s = !1 : o[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Vn(n)) && (s = !0));
  }
  return s;
}
function dd(e, t, n = !1) {
  const s = t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, o = {}, l = [];
  if (!r)
    return ze(e) && s.set(e, is), is;
  if (ke(r))
    for (let c = 0; c < r.length; c++) {
      const f = vt(r[c]);
      Hl(f) && (o[f] = He);
    }
  else if (r)
    for (const c in r) {
      const f = vt(c);
      if (Hl(f)) {
        const d = r[c], g = o[f] = ke(d) || Le(d) ? { type: d } : Lt({}, d), L = g.type;
        let m = !1, M = !0;
        if (ke(L))
          for (let V = 0; V < L.length; ++V) {
            const k = L[V], b = Le(k) && k.name;
            if (b === "Boolean") {
              m = !0;
              break;
            } else b === "String" && (M = !1);
          }
        else
          m = Le(L) && L.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = m, g[
          1
          /* shouldCastTrue */
        ] = M, (m || Ae(g, "default")) && l.push(f);
      }
    }
  const a = [o, l];
  return ze(e) && s.set(e, a), a;
}
function Hl(e) {
  return e[0] !== "$" && !ni(e);
}
const Ko = (e) => e === "_" || e === "_ctx" || e === "$stable", qo = (e) => ke(e) ? e.map(ln) : [ln(e)], pd = (e, t, n) => {
  if (t._n)
    return t;
  const s = Uf((...i) => qo(t(...i)), n);
  return s._c = !1, s;
}, Uc = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (Ko(i)) continue;
    const r = e[i];
    if (Le(r))
      t[i] = pd(i, r, s);
    else if (r != null) {
      const o = qo(r);
      t[i] = () => o;
    }
  }
}, Wc = (e, t) => {
  const n = qo(t);
  e.slots.default = () => n;
}, Vc = (e, t, n) => {
  for (const s in t)
    (n || !Ko(s)) && (e[s] = t[s]);
}, hd = (e, t, n) => {
  const s = e.slots = Hc();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Vc(s, t, n), n && tc(s, "_", i, !0)) : Uc(t, s);
  } else t && Wc(e, t);
}, gd = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, o = He;
  if (s.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? r = !1 : Vc(i, t, n) : (r = !t.$stable, Uc(t, i)), o = t;
  } else t && (Wc(e, t), o = { default: 1 });
  if (r)
    for (const l in i)
      !Ko(l) && o[l] == null && delete i[l];
}, ht = kd;
function md(e) {
  return vd(e);
}
function vd(e, t) {
  const n = _r();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: r,
    createElement: o,
    createText: l,
    createComment: a,
    setText: c,
    setElementText: f,
    parentNode: d,
    nextSibling: g,
    setScopeId: L = os,
    insertStaticContent: m
  } = e, M = (h, y, O, q = null, A = null, D = null, N = void 0, G = null, U = !!y.dynamicChildren) => {
    if (h === y)
      return;
    h && !Ws(h, y) && (q = lt(h), Qe(h, A, D, !0), h = null), y.patchFlag === -2 && (U = !1, y.dynamicChildren = null), y.dynamicChildren && h && h.dynamicChildren && h.dynamicChildren.hasOnce && (y.dynamicChildren === is && (y.dynamicChildren = []), y.dynamicChildren.hasOnce = !0);
    const { type: H, ref: Y, shapeFlag: X } = y;
    switch (H) {
      case Lr:
        V(h, y, O, q);
        break;
      case jt:
        k(h, y, O, q);
        break;
      case Zi:
        h == null && b(y, O, q, N);
        break;
      case le:
        fe(
          h,
          y,
          O,
          q,
          A,
          D,
          N,
          G,
          U
        );
        break;
      default:
        X & 1 ? W(
          h,
          y,
          O,
          q,
          A,
          D,
          N,
          G,
          U
        ) : X & 6 ? se(
          h,
          y,
          O,
          q,
          A,
          D,
          N,
          G,
          U
        ) : (X & 64 || X & 128) && H.process(
          h,
          y,
          O,
          q,
          A,
          D,
          N,
          G,
          U,
          Te
        );
    }
    Y != null && A ? oi(Y, h && h.ref, D, y || h, !y) : Y == null && h && h.ref != null && oi(h.ref, null, D, h, !0);
  }, V = (h, y, O, q) => {
    if (h == null)
      s(
        y.el = l(y.children),
        O,
        q
      );
    else {
      const A = y.el = h.el;
      y.children !== h.children && c(A, y.children);
    }
  }, k = (h, y, O, q) => {
    h == null ? s(
      y.el = a(y.children || ""),
      O,
      q
    ) : y.el = h.el;
  }, b = (h, y, O, q) => {
    [h.el, h.anchor] = m(
      h.children,
      y,
      O,
      q,
      h.el,
      h.anchor
    );
  }, v = ({ el: h, anchor: y }, O, q) => {
    let A;
    for (; h && h !== y; )
      A = g(h), s(h, O, q), h = A;
    s(y, O, q);
  }, $ = ({ el: h, anchor: y }) => {
    let O;
    for (; h && h !== y; )
      O = g(h), i(h), h = O;
    i(y);
  }, W = (h, y, O, q, A, D, N, G, U) => {
    if (y.type === "svg" ? N = "svg" : y.type === "math" && (N = "mathml"), h == null)
      T(
        y,
        O,
        q,
        A,
        D,
        N,
        G,
        U
      );
    else {
      const H = h.el && h.el._isVueCE ? h.el : null;
      try {
        H && H._beginPatch(), P(
          h,
          y,
          A,
          D,
          N,
          G,
          U
        );
      } finally {
        H && H._endPatch();
      }
    }
  }, T = (h, y, O, q, A, D, N, G) => {
    let U, H;
    const { props: Y, shapeFlag: X, transition: ee, dirs: re } = h;
    if (U = h.el = o(
      h.type,
      D,
      Y && Y.is,
      Y
    ), X & 8 ? f(U, h.children) : X & 16 && F(
      h.children,
      U,
      null,
      q,
      A,
      Zr(h, D),
      N,
      G
    ), re && Jn(h, null, q, "created"), I(U, h, h.scopeId, N, q), Y) {
      for (const be in Y)
        be !== "value" && !ni(be) && r(U, be, null, Y[be], D, q);
      "value" in Y && r(U, "value", null, Y.value, D), (H = Y.onVnodeBeforeMount) && tn(H, q, h);
    }
    re && Jn(h, null, q, "beforeMount");
    const ve = bd(A, ee);
    ve ? ee.beforeEnter(U) : ee && !ee.persisted && (U[wd] = !0), s(U, y, O), ((H = Y && Y.onVnodeMounted) || ve || re) && ht(() => {
      try {
        H && tn(H, q, h), ve && ee.enter(U), re && Jn(h, null, q, "mounted");
      } finally {
      }
    }, A);
  }, I = (h, y, O, q, A) => {
    if (O && L(h, O), q)
      for (let D = 0; D < q.length; D++)
        L(h, q[D]);
    if (A) {
      let D = A.subTree;
      if (y === D || Kc(D.type) && (D.ssContent === y || D.ssFallback === y)) {
        const N = A.vnode;
        I(
          h,
          N,
          N.scopeId,
          N.slotScopeIds,
          A.parent
        );
      }
    }
  }, F = (h, y, O, q, A, D, N, G, U = 0) => {
    for (let H = U; H < h.length; H++) {
      const Y = h[H] = G ? xn(h[H]) : ln(h[H]);
      M(
        null,
        Y,
        y,
        O,
        q,
        A,
        D,
        N,
        G
      );
    }
  }, P = (h, y, O, q, A, D, N) => {
    const G = y.el = h.el;
    let { patchFlag: U, dynamicChildren: H, dirs: Y } = y;
    U |= h.patchFlag & 16;
    const X = h.props || He, ee = y.props || He;
    let re;
    if (O && Qn(O, !1), (re = ee.onVnodeBeforeUpdate) && tn(re, O, y, h), Y && Jn(y, h, O, "beforeUpdate"), O && Qn(O, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    H && (!h.dynamicChildren || h.dynamicChildren.length !== H.length) && (U = 0, N = !1, H = null), (X.innerHTML && ee.innerHTML == null || X.textContent && ee.textContent == null) && f(G, ""), H ? K(
      h.dynamicChildren,
      H,
      G,
      O,
      q,
      Zr(y, A),
      D
    ) : N || ce(
      h,
      y,
      G,
      null,
      O,
      q,
      Zr(y, A),
      D,
      !1
    ), U > 0) {
      if (U & 16)
        Q(G, X, ee, O, A);
      else if (U & 2 && X.class !== ee.class && r(G, "class", null, ee.class, A), U & 4 && r(G, "style", X.style, ee.style, A), U & 8) {
        const ve = y.dynamicProps;
        for (let be = 0; be < ve.length; be++) {
          const _e = ve[be], Re = X[_e], Be = ee[_e];
          (Be !== Re || _e === "value") && r(G, _e, Re, Be, A, O);
        }
      }
      U & 1 && h.children !== y.children && f(G, y.children);
    } else !N && H == null && Q(G, X, ee, O, A);
    ((re = ee.onVnodeUpdated) || Y) && ht(() => {
      re && tn(re, O, y, h), Y && Jn(y, h, O, "updated");
    }, q);
  }, K = (h, y, O, q, A, D, N) => {
    for (let G = 0; G < y.length; G++) {
      const U = h[G], H = y[G], Y = U.el || ci(U), X = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        Y && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (U.type === le || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ws(U, H) || // - In the case of a component, it could contain anything.
        U.shapeFlag & 198) ? d(Y) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          O
        )
      );
      M(
        U,
        H,
        X,
        null,
        q,
        A,
        D,
        N,
        !0
      );
    }
  }, Q = (h, y, O, q, A) => {
    if (y !== O) {
      if (y !== He)
        for (const D in y)
          !ni(D) && !(D in O) && r(
            h,
            D,
            y[D],
            null,
            A,
            q
          );
      for (const D in O) {
        if (ni(D)) continue;
        const N = O[D], G = y[D];
        N !== G && D !== "value" && r(h, D, G, N, A, q);
      }
      "value" in O && r(h, "value", y.value, O.value, A);
    }
  }, fe = (h, y, O, q, A, D, N, G, U) => {
    const H = y.el = h ? h.el : l(""), Y = y.anchor = h ? h.anchor : l("");
    let { patchFlag: X, dynamicChildren: ee, slotScopeIds: re } = y;
    re && (G = G ? G.concat(re) : re), h == null ? (s(H, O, q), s(Y, O, q), F(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      y.children || [],
      O,
      Y,
      A,
      D,
      N,
      G,
      U
    )) : X > 0 && X & 64 && ee && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    h.dynamicChildren && h.dynamicChildren.length === ee.length ? (K(
      h.dynamicChildren,
      ee,
      O,
      A,
      D,
      N,
      G
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (y.key != null || A && y === A.subTree) && jc(
      h,
      y,
      !0
      /* shallow */
    )) : ce(
      h,
      y,
      O,
      Y,
      A,
      D,
      N,
      G,
      U
    );
  }, se = (h, y, O, q, A, D, N, G, U) => {
    y.slotScopeIds = G, h == null ? y.shapeFlag & 512 ? A.ctx.activate(
      y,
      O,
      q,
      N,
      U
    ) : we(
      y,
      O,
      q,
      A,
      D,
      N,
      U
    ) : Se(h, y, U);
  }, we = (h, y, O, q, A, D, N) => {
    const G = h.component = Cd(
      h,
      q,
      A
    );
    if ($c(h) && (G.ctx.renderer = Te), Id(G, !1, N), G.asyncDep) {
      if (A && A.registerDep(
        G,
        pe,
        N,
        D
      ), !h.el) {
        const U = G.subTree = ye(jt);
        k(null, U, y, O), h.placeholder = U.el;
      }
    } else
      pe(
        G,
        h,
        y,
        O,
        A,
        D,
        N
      );
  }, Se = (h, y, O) => {
    const q = y.component = h.component;
    if (ad(h, y, O))
      if (q.asyncDep && !q.asyncResolved) {
        y.el = h.el, y.placeholder = h.placeholder, qe(q, y, O);
        return;
      } else
        q.next = y, q.update();
    else
      y.el = h.el, y.placeholder = h.placeholder, q.vnode = y;
  }, pe = (h, y, O, q, A, D, N) => {
    const G = () => {
      if (h.isMounted) {
        let { next: X, bu: ee, u: re, parent: ve, vnode: be } = h;
        {
          const Me = Gc(h);
          if (Me) {
            X && (X.el = be.el, qe(h, X, N)), Me.asyncDep.then(() => {
              const We = () => {
                h.job.flags & 8 || (A && A.pendingBranch ? ht(We, A) : H());
              };
              We.flags = 48, ht(We, A);
            });
            return;
          }
        }
        let _e = X, Re;
        Qn(h, !1), X ? (X.el = be.el, qe(h, X, N)) : X = be, ee && Xi(ee), (Re = X.props && X.props.onVnodeBeforeUpdate) && tn(Re, ve, X, be), Qn(h, !0);
        const Be = Nl(h), it = h.subTree;
        h.subTree = Be, M(
          it,
          Be,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          d(
            it.el || ci(it)
          ),
          // anchor may have changed if it's in a fragment
          lt(it),
          h,
          A,
          D
        ), X.el = Be.el, _e === null && cd(h, Be.el), re && ht(re, A), (Re = X.props && X.props.onVnodeUpdated) && ht(
          () => tn(Re, ve, X, be),
          A
        );
      } else {
        let X;
        const { el: ee, props: re } = y, { bm: ve, m: be, parent: _e, root: Re, type: Be } = h, it = li(y);
        Qn(h, !1), ve && Xi(ve), !it && (X = re && re.onVnodeBeforeMount) && tn(X, _e, y), Qn(h, !0);
        {
          Re.ce && Re.ce._hasShadowRoot() && Re.ce._injectChildStyle(
            Be,
            h.parent ? h.parent.type : void 0
          );
          const Me = h.subTree = Nl(h);
          M(
            null,
            Me,
            O,
            q,
            h,
            A,
            D
          ), y.el = Me.el;
        }
        if (be && ht(be, A), !it && (X = re && re.onVnodeMounted)) {
          const Me = y;
          ht(
            () => tn(X, _e, Me),
            A
          );
        }
        (y.shapeFlag & 256 || _e && li(_e.vnode) && _e.vnode.shapeFlag & 256) && h.a && ht(h.a, A), h.isMounted = !0, y = O = q = null;
      }
    };
    h.scope.on();
    const U = h.effect = new lc(G);
    h.scope.off();
    const H = h.update = U.run.bind(U), Y = h.job = U.runIfDirty.bind(U);
    Y.i = h, Y.id = h.uid, U.scheduler = () => Go(Y), Qn(h, !0), H();
  }, qe = (h, y, O) => {
    y.component = h;
    const q = h.vnode.props;
    h.vnode = y, h.next = null, fd(h, y.props, q, O), gd(h, y.children, O), In(), Ec(h), Ln();
  }, ce = (h, y, O, q, A, D, N, G, U = !1) => {
    const H = h && h.children, Y = h ? h.shapeFlag : 0, X = y.children, { patchFlag: ee, shapeFlag: re } = y;
    if (ee > 0) {
      if (ee & 128) {
        kt(
          H,
          X,
          O,
          q,
          A,
          D,
          N,
          G,
          U
        );
        return;
      } else if (ee & 256) {
        bt(
          H,
          X,
          O,
          q,
          A,
          D,
          N,
          G,
          U
        );
        return;
      }
    }
    re & 8 ? (Y & 16 && yt(H, A, D), X !== H && f(O, X)) : Y & 16 ? re & 16 ? kt(
      H,
      X,
      O,
      q,
      A,
      D,
      N,
      G,
      U
    ) : yt(H, A, D, !0) : (Y & 8 && f(O, ""), re & 16 && F(
      X,
      O,
      q,
      A,
      D,
      N,
      G,
      U
    ));
  }, bt = (h, y, O, q, A, D, N, G, U) => {
    h = h || is, y = y || is;
    const H = h.length, Y = y.length, X = Math.min(H, Y);
    let ee;
    for (ee = 0; ee < X; ee++) {
      const re = y[ee] = U ? xn(y[ee]) : ln(y[ee]);
      M(
        h[ee],
        re,
        O,
        null,
        A,
        D,
        N,
        G,
        U
      );
    }
    H > Y ? yt(
      h,
      A,
      D,
      !0,
      !1,
      X
    ) : F(
      y,
      O,
      q,
      A,
      D,
      N,
      G,
      U,
      X
    );
  }, kt = (h, y, O, q, A, D, N, G, U) => {
    let H = 0;
    const Y = y.length;
    let X = h.length - 1, ee = Y - 1;
    for (; H <= X && H <= ee; ) {
      const re = h[H], ve = y[H] = U ? xn(y[H]) : ln(y[H]);
      if (Ws(re, ve))
        M(
          re,
          ve,
          O,
          null,
          A,
          D,
          N,
          G,
          U
        );
      else
        break;
      H++;
    }
    for (; H <= X && H <= ee; ) {
      const re = h[X], ve = y[ee] = U ? xn(y[ee]) : ln(y[ee]);
      if (Ws(re, ve))
        M(
          re,
          ve,
          O,
          null,
          A,
          D,
          N,
          G,
          U
        );
      else
        break;
      X--, ee--;
    }
    if (H > X) {
      if (H <= ee) {
        const re = ee + 1, ve = re < Y ? y[re].el : q;
        for (; H <= ee; )
          M(
            null,
            y[H] = U ? xn(y[H]) : ln(y[H]),
            O,
            ve,
            A,
            D,
            N,
            G,
            U
          ), H++;
      }
    } else if (H > ee)
      for (; H <= X; )
        Qe(h[H], A, D, !0), H++;
    else {
      const re = H, ve = H, be = /* @__PURE__ */ new Map();
      for (H = ve; H <= ee; H++) {
        const Ge = y[H] = U ? xn(y[H]) : ln(y[H]);
        Ge.key != null && be.set(Ge.key, H);
      }
      let _e, Re = 0;
      const Be = ee - ve + 1;
      let it = !1, Me = 0;
      const We = new Array(Be);
      for (H = 0; H < Be; H++) We[H] = 0;
      for (H = re; H <= X; H++) {
        const Ge = h[H];
        if (Re >= Be) {
          Qe(Ge, A, D, !0);
          continue;
        }
        let et;
        if (Ge.key != null)
          et = be.get(Ge.key);
        else
          for (_e = ve; _e <= ee; _e++)
            if (We[_e - ve] === 0 && Ws(Ge, y[_e])) {
              et = _e;
              break;
            }
        et === void 0 ? Qe(Ge, A, D, !0) : (We[et - ve] = H + 1, et >= Me ? Me = et : it = !0, M(
          Ge,
          y[et],
          O,
          null,
          A,
          D,
          N,
          G,
          U
        ), Re++);
      }
      const St = it ? yd(We) : is;
      for (_e = St.length - 1, H = Be - 1; H >= 0; H--) {
        const Ge = ve + H, et = y[Ge], Tt = y[Ge + 1], at = Ge + 1 < Y ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Tt.el || ci(Tt)
        ) : q;
        We[H] === 0 ? M(
          null,
          et,
          O,
          at,
          A,
          D,
          N,
          G,
          U
        ) : it && (_e < 0 || H !== St[_e] ? _t(et, O, at, 2) : _e--);
      }
    }
  }, _t = (h, y, O, q, A = null) => {
    const { el: D, type: N, transition: G, children: U, shapeFlag: H } = h;
    if (H & 6) {
      _t(h.component.subTree, y, O, q);
      return;
    }
    if (H & 128) {
      h.suspense.move(y, O, q);
      return;
    }
    if (H & 64) {
      N.move(h, y, O, Te);
      return;
    }
    if (N === le) {
      s(D, y, O);
      for (let X = 0; X < U.length; X++)
        _t(U[X], y, O, q);
      s(h.anchor, y, O);
      return;
    }
    if (N === Zi) {
      v(h, y, O);
      return;
    }
    if (q !== 2 && H & 1 && G)
      if (q === 0)
        G.persisted && !D[Yr] ? s(D, y, O) : (G.beforeEnter(D), s(D, y, O), ht(() => G.enter(D), A));
      else {
        const { leave: X, delayLeave: ee, afterLeave: re } = G, ve = () => {
          h.ctx.isUnmounted ? i(D) : s(D, y, O);
        }, be = () => {
          const _e = D._isLeaving || !!D[Yr];
          D._isLeaving && D[Yr](
            !0
            /* cancelled */
          ), G.persisted && !_e ? ve() : X(D, () => {
            ve(), re && re();
          });
        };
        ee ? ee(D, ve, be) : be();
      }
    else
      s(D, y, O);
  }, Qe = (h, y, O, q = !1, A = !1) => {
    const {
      type: D,
      props: N,
      ref: G,
      children: U,
      dynamicChildren: H,
      shapeFlag: Y,
      patchFlag: X,
      dirs: ee,
      cacheIndex: re,
      memo: ve
    } = h;
    if ((X === -2 || H && H.hasOnce) && (A = !1), G != null && (In(), oi(G, null, O, h, !0), Ln()), re != null && (!h.ctx || h.ctx === y) && (y.renderCache[re] = void 0), Y & 256 && y.ctx.deactivate(h))
      return;
    const be = Y & 1 && ee, _e = !li(h);
    let Re;
    if (_e && (Re = N && N.onVnodeBeforeUnmount) && tn(Re, y, h), Y & 6)
      Kt(h.component, O, q);
    else {
      if (Y & 128) {
        h.suspense.unmount(O, q);
        return;
      }
      be && Jn(h, null, y, "beforeUnmount"), Y & 64 ? h.type.remove(
        h,
        y,
        O,
        Te,
        q
      ) : H && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !H.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (D !== le || X > 0 && X & 64) ? yt(
        H,
        y,
        O,
        !1,
        !0
      ) : (D === le && X & 384 || !A && Y & 16) && yt(U, y, O), q && st(h);
    }
    const Be = ve != null && re == null;
    (_e && (Re = N && N.onVnodeUnmounted) || be || Be) && ht(() => {
      Re && tn(Re, y, h), be && Jn(h, null, y, "unmounted"), Be && (h.el = null);
    }, O);
  }, st = (h) => {
    const { type: y, el: O, anchor: q, transition: A } = h, D = y === le;
    if (D && !A) {
      xt(O, q);
      return;
    }
    if (y === Zi) {
      $(h), A && !A.persisted && A.afterLeave && A.afterLeave();
      return;
    }
    const N = D ? So(h) : h, G = () => {
      D ? d(O) && xt(O, q) : i(O), A && !A.persisted && A.afterLeave && A.afterLeave();
    };
    if (N && N.shapeFlag & 1 && A && !A.persisted) {
      const { leave: U, delayLeave: H } = A, Y = N.el, X = () => U(Y, G);
      H ? H(Y, G, X) : X();
    } else
      G();
  }, xt = (h, y) => {
    let O;
    for (; h !== y; )
      O = g(h), i(h), h = O;
    i(y);
  }, Kt = (h, y, O) => {
    const { bum: q, scope: A, job: D, subTree: N, um: G, m: U, a: H } = h;
    zl(U), zl(H), q && Xi(q), A.stop(), D ? (D.flags |= 8, Qe(N, h, y, O)) : N && (N.transition = h.vnode.transition, Qe(N, h, y, O)), G && ht(G, y);
    const Y = () => {
      h.isUnmounted = !0;
    };
    Y.flags = 16, ht(Y, y);
  }, yt = (h, y, O, q = !1, A = !1, D = 0) => {
    for (let N = D; N < h.length; N++)
      Qe(h[N], y, O, q, A);
  }, lt = (h) => {
    if (h.shapeFlag & 6)
      return lt(h.component.subTree);
    if (h.shapeFlag & 128)
      return h.suspense.next();
    const y = g(h.anchor || h.el), O = y && y[Gf];
    return O ? g(O) : y;
  }, dt = (h, y, O) => {
    const q = h && y._vnode ? void 0 : h && h.component ? h.component.uid : Ed();
    Bf(() => {
      h == null ? y._vnode && Qe(y._vnode, null, null, !0) : M(
        y._vnode || null,
        h,
        y,
        null,
        null,
        null,
        O
      ), y._vnode = h;
    }, q);
  }, Te = {
    p: M,
    um: Qe,
    m: _t,
    r: st,
    mt: we,
    mc: F,
    pc: ce,
    pbc: K,
    n: lt,
    o: e
  };
  return {
    render: dt,
    hydrate: void 0,
    createApp: nd(dt)
  };
}
function Zr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Qn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function bd(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function jc(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (ke(s) && ke(i))
    for (let r = 0; r < s.length; r++) {
      const o = s[r];
      let l = i[r];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = i[r] = xn(i[r]), l.el = o.el), !n && l.patchFlag !== -2 && jc(o, l)), l.type === Lr && (l.patchFlag === -1 && (l = i[r] = xn(l)), l.el = o.el), l.type === jt && !l.el && (l.el = o.el);
    }
}
function yd(e) {
  const t = e.slice(), n = [0];
  let s, i, r, o, l;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const c = e[s];
    if (c !== 0) {
      if (i = n[n.length - 1], e[i] < c) {
        t[s] = i, n.push(s);
        continue;
      }
      for (r = 0, o = n.length - 1; r < o; )
        l = r + o >> 1, e[n[l]] < c ? r = l + 1 : o = l;
      c < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, o = n[r - 1]; r-- > 0; )
    n[r] = o, o = t[o];
  return n;
}
function Gc(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Gc(t);
}
function zl(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function ci(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return ci(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? ci(n.activeBranch) : null;
}
const Kc = (e) => e.__isSuspense, wd = /* @__PURE__ */ Symbol("_deferredEnter");
function kd(e, t) {
  t && t.pendingBranch ? ke(e) ? t.effects.push(...e) : t.effects.push(e) : zf(e);
}
const le = /* @__PURE__ */ Symbol.for("v-fgt"), Lr = /* @__PURE__ */ Symbol.for("v-txt"), jt = /* @__PURE__ */ Symbol.for("v-cmt"), Zi = /* @__PURE__ */ Symbol.for("v-stc"), as = [];
let At = null;
function x(e = !1) {
  as.push(At = e ? null : []);
}
function qc() {
  as.pop(), At = as[as.length - 1] || null;
}
let yi = 1;
function Bl(e, t = !1) {
  yi += e, e < 0 && At && t && (At.hasOnce = !0);
}
function Yc(e) {
  return e.dynamicChildren = yi > 0 ? At || is : null, qc(), yi > 0 && At && At.push(e), e;
}
function E(e, t, n, s, i, r) {
  return Yc(
    p(
      e,
      t,
      n,
      s,
      i,
      r,
      !0
    )
  );
}
function Un(e, t, n, s, i) {
  return Yc(
    ye(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function Yo(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Ws(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Xc = ({ key: e }) => e ?? null, Ji = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Je(e) || /* @__PURE__ */ ft(e) || Le(e) ? { i: Ct, r: e, k: t, f: !!n } : e : null);
function p(e, t = null, n = null, s = 0, i = null, r = e === le ? 0 : 1, o = !1, l = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Xc(t),
    ref: t && Ji(t),
    scopeId: Ic,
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
    shapeFlag: r,
    patchFlag: s,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: Ct
  };
  return l ? (ar(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= Je(n) ? 8 : 16), yi > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  At && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && At.push(a), a;
}
const ye = _d;
function _d(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === Jf) && (e = jt), Yo(e)) {
    const l = Is(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ar(l, n), yi > 0 && !r && At && (l.shapeFlag & 6 ? At[At.indexOf(e)] = l : At.push(l)), l.patchFlag = -2, l;
  }
  if (Pd(e) && (e = e.__vccOpts), t) {
    t = xd(t);
    let { class: l, style: a } = t;
    l && !Je(l) && (t.class = xe(l)), ze(a) && (/* @__PURE__ */ jo(a) && !ke(a) && (a = Lt({}, a)), t.style = Dt(a));
  }
  const o = Je(e) ? 1 : Kc(e) ? 128 : Er(e) ? 64 : ze(e) ? 4 : Le(e) ? 2 : 0;
  return p(
    e,
    t,
    n,
    s,
    i,
    o,
    r,
    !0
  );
}
function xd(e) {
  return e ? /* @__PURE__ */ jo(e) ? Lt({}, e) : zc(e) ? Lt({}, e[eu] || e) : e : null;
}
function Is(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: l, transition: a } = e, c = t ? Sd(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Xc(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? ke(r) ? r.concat(Ji(t)) : [r, Ji(t)] : Ji(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== le ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Is(e.ssContent),
    ssFallback: e.ssFallback && Is(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && s && ri(
    f,
    a.clone(f)
  ), f;
}
function Qi(e = " ", t = 0) {
  return ye(Lr, null, e, t);
}
function er(e, t) {
  const n = ye(Zi, null, e);
  return n.staticCount = t, n;
}
function ie(e = "", t = !1) {
  return t ? (x(), Un(jt, null, e)) : ye(jt, null, e);
}
function ln(e) {
  return e == null || typeof e == "boolean" ? ye(jt) : ke(e) ? ye(
    le,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Yo(e) ? xn(e) : ye(Lr, null, String(e));
}
function xn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Is(e);
}
function ar(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (ke(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), ar(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !zc(t) ? t._ctx = Ct : i === 3 && Ct && (Ct.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (Le(t)) {
    if (s & 65) {
      ar(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ct }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [Qi(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Sd(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = xe([t.class, s.class]));
      else if (i === "style")
        t.style = Dt([t.style, s.style]);
      else if (br(i)) {
        const r = t[i], o = s[i];
        o && r !== o && !(ke(r) && r.includes(o)) ? t[i] = r ? [].concat(r, o) : o : o == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !yr(i) && (t[i] = o);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function tn(e, t, n, s = null) {
  fn(e, t, 7, [
    n,
    s
  ]);
}
const Td = /* @__PURE__ */ Oc();
let Zc = 0;
function Ed() {
  return Zc;
}
function Cd(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Td, r = {
    uid: Zc++,
    vnode: e,
    type: s,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new rc(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: dd(s, i),
    emitsOptions: rd(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: He,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: He,
    data: He,
    props: He,
    attrs: He,
    slots: He,
    refs: He,
    setupState: He,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = id.bind(null, r), e.ce && e.ce(r), r;
}
let Rn = null;
const Ad = () => Rn || Ct;
let cr, wi;
{
  const e = _r(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((o) => o(r)) : i[0](r);
    };
  };
  cr = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Rn = n
  ), wi = t(
    "__VUE_SSR_SETTERS__",
    (n) => ki = n
  );
}
const Xo = (e) => {
  const t = Rn;
  return cr(e), e.scope.on(), () => {
    e.scope.off(), cr(t);
  };
}, Ul = () => {
  Rn && Rn.scope.off(), cr(null);
};
function Jc(e) {
  return e.vnode.shapeFlag & 4;
}
let ki = !1;
function Id(e, t = !1, n = !1) {
  t && wi(t);
  const { props: s, children: i } = e.vnode, r = Jc(e);
  ud(e, s, r, t), hd(e, i, n || t);
  const o = r ? Ld(e, t) : void 0;
  return t && wi(!1), o;
}
function Ld(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ed);
  const { setup: s } = n;
  if (s) {
    In();
    const i = e.setupContext = s.length > 1 ? Md(e) : null, r = Xo(e), o = xi(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), l = Ja(o);
    if (Ln(), r(), (l || e.sp) && !li(e) && qf(e), l) {
      if (o.then(Ul, Ul), t)
        return o.then((a) => {
          wi(!0);
          try {
            Wl(e, a, t);
          } finally {
            wi(!1);
          }
        }).catch((a) => {
          Tr(a, e, 0, void 0, !0), e.ssrRender = (c, f) => f("<!---->");
        });
      e.asyncDep = o;
    } else
      Wl(e, o);
  } else
    Qc(e);
}
function Wl(e, t, n) {
  Le(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ze(t) && (e.setupState = xc(t)), Qc(e);
}
function Qc(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || os);
}
const eu = /* @__PURE__ */ Symbol(), Rd = {
  get(e, t) {
    return ot(e, "get", ""), t === eu ? e : e[t];
  }
};
function Md(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Rd),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Rr(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(xc(Js(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in ai)
        return ai[n](e);
    },
    has(t, n) {
      return n in t || n in ai;
    }
  })) : e.proxy;
}
function $d(e, t = !0) {
  return Le(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Pd(e) {
  return Le(e) && "__vccOpts" in e;
}
const me = (e, t) => /* @__PURE__ */ Of(e, t, ki), Od = "3.5.47";
/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Co;
const Vl = typeof window < "u" && window.trustedTypes;
if (Vl)
  try {
    Co = /* @__PURE__ */ Vl.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const tu = Co ? (e) => Co.createHTML(e) : (e) => e, Dd = "http://www.w3.org/2000/svg", Nd = "http://www.w3.org/1998/Math/MathML", kn = typeof document < "u" ? document : null, jl = kn && /* @__PURE__ */ kn.createElement("template"), Fd = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? kn.createElementNS(Dd, e) : t === "mathml" ? kn.createElementNS(Nd, e) : n ? kn.createElement(e, { is: n }) : kn.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => kn.createTextNode(e),
  createComment: (e) => kn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => kn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, i, r) {
    const o = n ? n.previousSibling : t.lastChild;
    if (i && (i === r || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === r || !(i = i.nextSibling)); )
        ;
    else {
      jl.innerHTML = tu(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const l = jl.content;
      if (s === "svg" || s === "mathml") {
        const a = l.firstChild;
        for (; a.firstChild; )
          l.appendChild(a.firstChild);
        l.removeChild(a);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Hd = /* @__PURE__ */ Symbol("_vtc");
function zd(e, t, n) {
  const s = e[Hd];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ur = /* @__PURE__ */ Symbol("_vod"), nu = /* @__PURE__ */ Symbol("_vsh"), Bd = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[ur] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Vs(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), Vs(e, !0), s.enter(e)) : s.leave(e, () => {
      Vs(e, !1);
    }) : Vs(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Vs(e, t);
  }
};
function Vs(e, t) {
  e.style.display = t ? e[ur] : "none", e[nu] = !t;
}
const Ud = /* @__PURE__ */ Symbol(""), Wd = /(?:^|;)\s*display\s*:/;
function Vd(e, t, n) {
  const s = e.style, i = Je(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (Je(t))
        for (const o of t.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          n[l] == null && Qs(s, l, "");
        }
      else
        for (const o in t)
          n[o] == null && Qs(s, o, "");
    for (const o in n) {
      o === "display" && (r = !0);
      const l = n[o];
      l != null ? Gd(
        e,
        o,
        !Je(t) && t ? t[o] : void 0,
        l
      ) || Qs(s, o, l) : Qs(s, o, "");
    }
  } else if (i) {
    if (t !== n) {
      const o = s[Ud];
      o && (n += ";" + o), s.cssText = n, r = Wd.test(n);
    }
  } else t && e.removeAttribute("style");
  ur in e && ((!i || t !== n) && (e[ur] = r ? s.display : ""), e[nu] && (s.display = "none"));
}
const Wi = /\s*!important$/;
function Qs(e, t, n) {
  if (ke(n))
    n.forEach((s) => Qs(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    Wi.test(n) ? e.setProperty(t, n.replace(Wi, ""), "important") : e.setProperty(t, n);
  else {
    const s = jd(e, t);
    Wi.test(n) ? e.setProperty(
      Vn(s),
      n.replace(Wi, ""),
      "important"
    ) : e[s] = n;
  }
}
const Gl = ["Webkit", "Moz", "ms"], Jr = {};
function jd(e, t) {
  const n = Jr[t];
  if (n)
    return n;
  let s = vt(t);
  if (s !== "filter" && s in e)
    return Jr[t] = s;
  s = kr(s);
  for (let i = 0; i < Gl.length; i++) {
    const r = Gl[i] + s;
    if (r in e)
      return Jr[t] = r;
  }
  return t;
}
function Gd(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Je(s) && n === s;
}
const Kl = "http://www.w3.org/1999/xlink";
function ql(e, t, n, s, i, r = uf(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Kl, t.slice(6, t.length)) : e.setAttributeNS(Kl, t, n) : n == null || r && !nc(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : un(n) ? String(n) : n
  );
}
function Yl(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? tu(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const l = r === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = nc(n) : n == null && l === "string" ? (n = "", o = !0) : l === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function ws(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Kd(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Xl = /* @__PURE__ */ Symbol("_vei");
function qd(e, t, n, s, i = null) {
  const r = e[Xl] || (e[Xl] = {}), o = r[t];
  if (s && o)
    o.value = s;
  else {
    const [l, a] = Zd(t);
    if (s) {
      const c = r[t] = ep(
        s,
        i
      );
      ws(e, l, c, a);
    } else o && (Kd(e, l, o, a), r[t] = void 0);
  }
}
const Yd = /(Once|Passive|Capture)$/, Xd = /^on:?(?:Once|Passive|Capture)$/;
function Zd(e) {
  let t, n;
  for (; (n = e.match(Yd)) && !Xd.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Vn(e.slice(2)), t];
}
let Qr = 0;
const Jd = /* @__PURE__ */ Promise.resolve(), Qd = () => Qr || (Jd.then(() => Qr = 0), Qr = Date.now());
function ep(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const i = n.value;
    if (ke(i)) {
      const r = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        r.call(s), s._stopped = !0;
      };
      const o = i.slice(), l = [s];
      for (let a = 0; a < o.length && !s._stopped; a++) {
        const c = o[a];
        c && fn(
          c,
          t,
          5,
          l
        );
      }
    } else
      fn(
        i,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = Qd(), n;
}
const Zl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, tp = (e, t, n, s, i, r) => {
  const o = i === "svg";
  t === "class" ? zd(e, s, o) : t === "style" ? Vd(e, n, s) : br(t) ? yr(t) || qd(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : np(e, t, s, o)) ? (Yl(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ql(e, t, s, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (sp(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Je(s))) ? Yl(e, vt(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), ql(e, t, s, o));
};
function np(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Zl(t) && Le(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Zl(t) && Je(n) ? !1 : t in e;
}
function sp(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = vt(t);
  return Array.isArray(n) ? n.some((i) => vt(i) === s) : Object.keys(n).some((i) => vt(i) === s);
}
const Jl = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return ke(t) ? (n) => Xi(t, n) : t;
};
function ip(e) {
  e.target.composing = !0;
}
function Ql(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Vi = /* @__PURE__ */ Symbol("_assign"), ji = /* @__PURE__ */ Symbol("_initialValue");
function eo(e, t, n) {
  return t && (e = e.trim()), n && (e = No(e)), e;
}
const rp = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e.parentNode && (e.type === "text" ? e[ji] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[ji] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Vi] = Jl(i);
    const r = s || i.props && i.props.type === "number";
    ws(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Vi](eo(e.value, n, r));
    }), (n || r) && ws(e, "change", () => {
      e.value = eo(e.value, n, r);
    }), t || (ws(e, "compositionstart", ip), ws(e, "compositionend", Ql), ws(e, "change", Ql));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const i = t ?? "", r = e[ji];
    delete e[ji], r !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== r ? e[Vi](eo(e.value, n, s)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: r } }, o) {
    if (e[Vi] = Jl(o), e.composing) return;
    const l = (r || e.type === "number") && !/^0\d/.test(e.value) ? No(e.value) : e.value, a = t ?? "";
    if (l === a)
      return;
    const c = e.getRootNode();
    (c instanceof Document || c instanceof ShadowRoot) && c.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === a) || (e.value = a);
  }
}, op = ["ctrl", "shift", "alt", "meta"], lp = {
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
  exact: (e, t) => op.some((n) => e[`${n}Key`] && !t.includes(n))
}, zt = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((i, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const l = lp[t[o]];
      if (l && l(i, t)) return;
    }
    return e(i, ...r);
  }));
}, ap = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, ss = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), i = n[s];
  if (i) return i;
  const r = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return r ? e(o) : void 0;
    const l = Vn(o.key);
    if (t.some(
      (a) => a === l || ap[a] === l
    ))
      return e(o);
  });
}, cp = /* @__PURE__ */ Lt({ patchProp: tp }, Fd);
let ea;
function up() {
  return ea || (ea = md(cp));
}
const su = ((...e) => {
  const t = up().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = dp(s);
    if (!i) return;
    const r = t._component;
    !Le(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, fp(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function fp(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function dp(e) {
  return Je(e) ? document.querySelector(e) : e;
}
const iu = {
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
  "appearance.metaDetails": "Snapshot Metadata"
}, pp = {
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
  "appearance.metaDetails": "快照元信息"
}, hp = {
  "zh-Hans": pp,
  en: iu
}, Zo = Symbol("tt-persist-reader-i18n");
function gp(e) {
  return (typeof navigator < "u" ? navigator.language : "en").toLowerCase().startsWith("zh") ? "zh-Hans" : "en";
}
function Jo(e) {
  const t = gp(), n = hp[t];
  function s(i, r) {
    let o = n[i] ?? iu[i] ?? i;
    if (r)
      for (const [l, a] of Object.entries(r))
        o = o.replaceAll(`{${l}}`, String(a));
    return o;
  }
  return { locale: t, t: s };
}
function Mn() {
  const e = Rc(Zo);
  return e || Jo();
}
const mp = ["title", "aria-label"], vp = {
  key: 0,
  class: "ttpr-bubble-dot is-running",
  "aria-hidden": "true"
}, bp = {
  key: 1,
  class: "ttpr-bubble-dot is-new",
  "aria-hidden": "true"
}, Gi = 46, vs = 14, yp = 6, wp = /* @__PURE__ */ Gt({
  __name: "FloatingBubble",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, { t: n } = Mn(), s = /* @__PURE__ */ de(t.host.getViewport()), i = /* @__PURE__ */ de(!1), r = /* @__PURE__ */ de(null);
    let o = null, l = { x: 0, y: 0, originX: 0, originY: 0 }, a = !1, c = !1, f = null, d = !1, g = null;
    function L(I, F) {
      const P = Math.max(vs, s.value.width - Gi - vs), K = Math.max(vs, s.value.height - Gi - vs);
      return {
        x: Math.min(Math.max(vs, Math.round(I)), P),
        y: Math.min(Math.max(vs, Math.round(F)), K)
      };
    }
    const m = me(() => {
      if (r.value)
        return L(r.value.x, r.value.y);
      const I = t.settings.state.bubbleX, F = t.settings.state.bubbleY;
      return I !== null && F !== null ? L(I, F) : L(s.value.width - Gi - 18, s.value.height - Gi - 110);
    }), M = me(() => ({
      left: `${m.value.x}px`,
      top: `${m.value.y}px`
    }));
    function V() {
      c = !1, f !== null && (clearTimeout(f), f = null);
    }
    function k() {
      V(), c = !0, f = setTimeout(() => {
        c = !1, f = null;
      }, 350);
    }
    function b(I) {
      if (o !== null || I.button !== 0 && I.pointerType === "mouse") return;
      o = I.pointerId;
      const F = I.currentTarget;
      try {
        F?.setPointerCapture?.(I.pointerId);
      } catch {
      }
      const P = m.value;
      l = { x: I.clientX, y: I.clientY, originX: P.x, originY: P.y }, a = !1, i.value = !0;
    }
    function v(I) {
      if (!i.value || I.pointerId !== o) return;
      const F = I.clientX - l.x, P = I.clientY - l.y;
      !a && Math.hypot(F, P) >= yp && (a = !0), a && (r.value = L(l.originX + F, l.originY + P));
    }
    function $(I) {
      if (!i.value || I.pointerId !== o) return;
      const F = I.currentTarget;
      try {
        F?.releasePointerCapture?.(I.pointerId);
      } catch {
      }
      const P = a, K = r.value;
      if (o = null, i.value = !1, r.value = null, a = !1, P && K) {
        k();
        const Q = L(K.x, K.y);
        t.settings.update({ bubbleX: Q.x, bubbleY: Q.y });
      }
    }
    function W(I) {
      o !== null && I.pointerId !== o || o === null && !i.value || (a && k(), o = null, i.value = !1, r.value = null, a = !1);
    }
    function T() {
      if (c) {
        V();
        return;
      }
      t.controller.toggle();
    }
    return Cr(async () => {
      const I = await t.host.subscribeViewport((F) => {
        d || (s.value = F);
      });
      if (d) {
        I();
        return;
      }
      g = I;
    }), Ar(() => {
      d = !0, g?.(), g = null, V();
    }), (I, F) => e.settings.state.showFloatingBubble ? (x(), E("button", {
      key: 0,
      type: "button",
      class: xe(["ttpr-bubble", {
        "is-dragging": i.value,
        "is-open": e.controller.isOpen.value,
        "is-running": e.controller.isAgentRunning.value
      }]),
      style: Dt(M.value),
      title: C(n)("app.bubbleTitle"),
      "aria-label": C(n)("app.bubbleTitle"),
      onPointerdown: b,
      onPointermove: v,
      onPointerup: $,
      onPointercancel: W,
      onLostpointercapture: W,
      onClick: T
    }, [
      F[0] || (F[0] = er('<span class="ttpr-bubble-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path><path d="M8 7h8"></path><path d="M8 11h6"></path></svg></span>', 1)),
      e.controller.isAgentRunning.value ? (x(), E("span", vp)) : e.controller.hasNewVersionNotice.value ? (x(), E("span", bp)) : ie("", !0)
    ], 46, mp)) : ie("", !0);
  }
});
function Nn(e) {
  return [e.runId, e.stateId].map(encodeURIComponent).join(":");
}
function kp(e, t, n, s) {
  return [e, t, Nn({ runId: n, stateId: s })].join(":");
}
function ta(e) {
  return !(!e || typeof e != "object" || typeof e.runId != "string" || !e.runId.trim() || typeof e.persistStateId != "string" || !e.persistStateId.trim() || typeof e.persistStateStatus == "string" && e.persistStateStatus.length > 0 && e.persistStateStatus !== "committed");
}
function na(e, t = 72) {
  if (typeof e != "string") return "";
  const n = e.replace(/\s+/g, " ").trim();
  return n.length <= t ? n : `${n.slice(0, t - 1)}…`;
}
function _p(e) {
  const t = e.swipe_info;
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t)) {
    const s = [];
    for (let i = 0; i < t.length; i++) {
      const r = t[i];
      r && typeof r == "object" && s.push([i, r]);
    }
    return s;
  }
  const n = [];
  for (const [s, i] of Object.entries(t)) {
    const r = Number(s);
    Number.isInteger(r) && r >= 0 && i && typeof i == "object" && n.push([r, i]);
  }
  return n.sort((s, i) => s[0] - i[0]), n;
}
function xp(e, t) {
  return !!(e.extra?.tt_swipe_cold === !0 || Array.isArray(e.swipes) && (e.swipes.some((n) => n === null) || e.swipes.length > 1 && t < e.swipes.length));
}
function Sp(e, t) {
  if (!e || e.is_user === !0 || e.is_system === !0)
    return null;
  const n = typeof e.swipe_id == "number" && Number.isInteger(e.swipe_id) && e.swipe_id >= 0 ? e.swipe_id : 0, s = typeof e.name == "string" && e.name.trim() ? e.name.trim() : "Assistant", i = _p(e), r = new Map(i), o = e.extra?.tauritavern?.agent;
  r.has(n) || r.set(n, {});
  const l = [];
  for (const [c, f] of r) {
    const d = c === n;
    let g = f.extra?.tauritavern?.agent;
    if (d && o) {
      if (ta(o)) g = o;
      else if (o.runId === g?.runId && o.persistStateStatus) continue;
    }
    if (!ta(g)) continue;
    const L = Array.isArray(e.swipes) ? e.swipes[c] : void 0;
    l.push({
      id: kp(t, c, g.runId, g.persistStateId),
      messageIndex: t,
      swipeIndex: c,
      isActiveSwipe: c === n,
      runId: g.runId,
      stateId: g.persistStateId,
      baseStateId: typeof g.persistBaseStateId == "string" && g.persistBaseStateId.trim() ? g.persistBaseStateId.trim() : null,
      changeCount: typeof g.persistChangeCount == "number" ? g.persistChangeCount : 0,
      status: g.persistStateStatus ?? "committed",
      characterName: s,
      previewSnippet: na(L ?? (c === n ? e.mes : "")),
      timestamp: f.gen_finished ?? f.send_date ?? e.send_date
    });
  }
  l.sort((c, f) => c.swipeIndex - f.swipeIndex);
  const a = l.find((c) => c.isActiveSwipe) ?? null;
  return {
    messageIndex: t,
    activeSwipeIndex: n,
    characterName: s,
    swipes: l,
    activeVersion: a,
    hasColdSwipes: xp(e, i.length),
    hasAnyPersist: l.length > 0,
    previewSnippet: a?.previewSnippet || na(e.mes)
  };
}
function to(e, t, n) {
  const s = [];
  for (let i = e.length - 1; i >= 0; i--) {
    const r = Sp(e[i], t + i);
    r && r.hasAnyPersist && s.push(r);
  }
  return s;
}
function sa(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.messageIndex, s);
  for (const s of t)
    n.set(s.messageIndex, s);
  return [...n.values()].sort((s, i) => i.messageIndex - s.messageIndex);
}
function Qo(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e].sort((s, i) => s.messageIndex - i.messageIndex);
  for (const s of n)
    for (const i of s.swipes) {
      const r = t.get(i.stateId) ?? [];
      r.push(i), t.set(i.stateId, r);
    }
  return t;
}
function es(e, t) {
  if (!t) return null;
  for (const n of e)
    for (const s of n.swipes)
      if (s.id === t) return s;
  return null;
}
function ui(e, t, n = Qo(t)) {
  if (!e.baseStateId) return null;
  const s = n.get(e.baseStateId) ?? [];
  for (let i = s.length - 1; i >= 0; i--) {
    const r = s[i];
    if (r.id !== e.id && (r.messageIndex < e.messageIndex || r.messageIndex === e.messageIndex && r.swipeIndex < e.swipeIndex))
      return r;
  }
  return null;
}
function ia(e, t) {
  for (const n of e) {
    const s = n.activeVersion;
    if (s && (!t || !t.has(s.runId)))
      return s;
    for (let i = n.swipes.length - 1; i >= 0; i--) {
      const r = n.swipes[i];
      if (!t || !t.has(r.runId))
        return r;
    }
  }
  return null;
}
function el(e, t = 8) {
  if (!e) return "—";
  const n = e.startsWith("run_") ? e.slice(4) : e;
  return n.length <= t ? n : n.slice(0, t);
}
const _i = [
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
], Tp = new Set(_i.map((e) => e.id)), Ep = /* @__PURE__ */ new Set(["theme", "editorial", "serif", "sans", "system", "host"]), Cp = /* @__PURE__ */ new Set(["narrow", "comfortable", "wide"]), Bt = {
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
}, ra = "tt-persist-reader", oa = "settings", ru = "tt-persist-reader:settings", Ap = 150;
function Ip(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(5, Math.min(50, Math.round(t))) : Bt.defaultFloorLimit;
}
function Lp(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(13, Math.min(22, Math.round(t))) : Bt.fontSize;
}
function la(e) {
  if (!e || typeof e != "object")
    return { ...Bt };
  const t = e;
  return {
    showFloatingBubble: typeof t.showFloatingBubble == "boolean" ? t.showFloatingBubble : Bt.showFloatingBubble,
    bubbleX: typeof t.bubbleX == "number" && Number.isFinite(t.bubbleX) ? t.bubbleX : null,
    bubbleY: typeof t.bubbleY == "number" && Number.isFinite(t.bubbleY) ? t.bubbleY : null,
    theme: typeof t.theme == "string" && Tp.has(t.theme) ? t.theme : Bt.theme,
    fontPairing: typeof t.fontPairing == "string" && Ep.has(t.fontPairing) ? t.fontPairing : Bt.fontPairing,
    fontSize: Lp(t.fontSize),
    readingWidth: typeof t.readingWidth == "string" && Cp.has(t.readingWidth) ? t.readingWidth : Bt.readingWidth,
    focusMode: typeof t.focusMode == "boolean" ? t.focusMode : Bt.focusMode,
    markdownRenderer: t.markdownRenderer === "legacy" ? "legacy" : "gfm",
    defaultDiffLayout: t.defaultDiffLayout === "split" ? "split" : "unified",
    defaultFloorLimit: Ip(t.defaultFloorLimit),
    showChangedFilesOnly: typeof t.showChangedFilesOnly == "boolean" ? t.showChangedFilesOnly : Bt.showChangedFilesOnly,
    showToc: typeof t.showToc == "boolean" ? t.showToc : Bt.showToc
  };
}
function no(e) {
  if (!e || typeof e != "object")
    return { hasMeta: !1, updatedAt: 0, rev: 0 };
  const t = e, n = typeof t._updatedAt == "number" && Number.isFinite(t._updatedAt) && t._updatedAt > 0 ? t._updatedAt : 0, s = typeof t._rev == "number" && Number.isFinite(t._rev) && t._rev > 0 ? t._rev : 0;
  return {
    hasMeta: n > 0 || s > 0,
    updatedAt: n,
    rev: s
  };
}
function Rp(e, t) {
  return t.hasMeta ? e.hasMeta ? t.updatedAt !== e.updatedAt ? t.updatedAt > e.updatedAt : t.rev > e.rev : !0 : !1;
}
function Mp() {
  if (typeof localStorage > "u") return null;
  try {
    const e = localStorage.getItem(ru);
    if (!e) return null;
    const t = JSON.parse(e);
    return t && typeof t == "object" ? t : null;
  } catch {
    return null;
  }
}
function so(e) {
  if (!(typeof localStorage > "u"))
    try {
      localStorage.setItem(ru, JSON.stringify(e));
    } catch {
    }
}
function $p(e) {
  const t = /* @__PURE__ */ Wo({ ...Bt });
  let n = null, s = 0, i = 0, r = 0, o = null, l = !1, a = [];
  function c(W, T) {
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
      _updatedAt: T,
      _rev: W
    };
  }
  function f() {
    const W = Date.now();
    return i = W > i ? W : i + 1, s += 1, { rev: s, updatedAt: i };
  }
  function d(W) {
    if (a.length === 0) return;
    const T = [];
    for (const I of a)
      I.targetRev <= W ? I.resolve() : T.push(I);
    a = T;
  }
  function g(W) {
    return r >= W ? Promise.resolve() : new Promise((T) => {
      a.push({ targetRev: W, resolve: T });
    });
  }
  async function L(W) {
    const T = e();
    if (T?.setJson)
      try {
        await T.setJson({
          namespace: ra,
          key: oa,
          value: W
        }), so(W);
        return;
      } catch (I) {
        console.warn("[Persist Reader] Failed to persist to api.extension.store, using local fallback.", I);
      }
    so(W);
  }
  function m() {
    return o ? (l = !0, o) : (o = (async () => {
      try {
        for (; ; ) {
          n !== null && (clearTimeout(n), n = null), l = !1;
          const T = s;
          if (T <= r) {
            d(r);
            break;
          }
          const I = c(T, i);
          if (await L(I), r = Math.max(r, T), d(r), !(l && s > r))
            break;
        }
      } finally {
        o = null, l && s > r && m();
      }
    })(), o);
  }
  function M(W) {
    const T = g(W);
    return n !== null && clearTimeout(n), n = setTimeout(() => {
      n = null, m();
    }, Ap), T;
  }
  async function V() {
    const W = s;
    let T = null;
    const I = e();
    if (I?.tryGetJson)
      try {
        const K = await I.tryGetJson({ namespace: ra, key: oa });
        K?.found && K.value && typeof K.value == "object" && (T = K.value);
      } catch (K) {
        console.warn("[Persist Reader] Failed to read from api.extension.store.", K);
      }
    const F = Mp();
    if (s !== W)
      return;
    let P = null;
    if (T && F) {
      const K = no(T), Q = no(F);
      P = Rp(K, Q) ? F : T;
    } else
      P = T ?? F;
    if (P) {
      const K = no(P);
      Object.assign(t, la(P)), i = Math.max(i, K.updatedAt), s = Math.max(s, K.rev), r = s;
    }
  }
  async function k(W) {
    const T = la({ ...t, ...W });
    Object.assign(t, T);
    const { rev: I } = f();
    await M(I);
  }
  async function b() {
    await k({ bubbleX: null, bubbleY: null });
  }
  async function v() {
    n !== null && (clearTimeout(n), n = null);
    const W = s;
    if (W > r) {
      so(c(W, i));
      const T = g(W);
      m(), await T;
      return;
    }
    o && await o;
  }
  async function $() {
    await v(), n !== null && (clearTimeout(n), n = null);
  }
  return {
    state: t,
    load: V,
    update: k,
    resetBubblePosition: b,
    flush: v,
    dispose: $
  };
}
const Pp = ["width", "height"], Op = {
  key: 3,
  d: "m9 18 6-6-6-6"
}, Dp = {
  key: 4,
  d: "m6 9 6 6 6-6"
}, Np = {
  key: 5,
  d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"
}, Fp = {
  key: 6,
  d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"
}, Hp = {
  key: 13,
  d: "M20 6 9 17l-5-5"
}, zp = {
  key: 15,
  d: "m18 15-6-6-6 6"
}, Bp = {
  key: 16,
  d: "m6 9 6 6 6-6"
}, Pe = /* @__PURE__ */ Gt({
  __name: "Icon",
  props: {
    name: {},
    size: { default: 15 }
  },
  setup(e) {
    return (t, n) => (x(), E("svg", {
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
      e.name === "book" ? (x(), E(le, { key: 0 }, [
        n[0] || (n[0] = p("path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" }, null, -1)),
        n[1] || (n[1] = p("path", { d: "M8 7h8" }, null, -1)),
        n[2] || (n[2] = p("path", { d: "M8 11h5" }, null, -1))
      ], 64)) : e.name === "refresh" ? (x(), E(le, { key: 1 }, [
        n[3] || (n[3] = p("path", { d: "M21 12a9 9 0 1 1-2.64-6.36" }, null, -1)),
        n[4] || (n[4] = p("path", { d: "M21 3v6h-6" }, null, -1))
      ], 64)) : e.name === "close" ? (x(), E(le, { key: 2 }, [
        n[5] || (n[5] = p("path", { d: "M18 6 6 18" }, null, -1)),
        n[6] || (n[6] = p("path", { d: "m6 6 12 12" }, null, -1))
      ], 64)) : e.name === "chevron-right" ? (x(), E("path", Op)) : e.name === "chevron-down" ? (x(), E("path", Dp)) : e.name === "folder" ? (x(), E("path", Np)) : e.name === "folder-open" ? (x(), E("path", Fp)) : e.name === "file-text" ? (x(), E(le, { key: 7 }, [
        n[7] || (n[7] = er('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path>', 5))
      ], 64)) : e.name === "file-code" ? (x(), E(le, { key: 8 }, [
        n[8] || (n[8] = p("path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }, null, -1)),
        n[9] || (n[9] = p("path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }, null, -1)),
        n[10] || (n[10] = p("path", { d: "m10 13-2 2 2 2" }, null, -1)),
        n[11] || (n[11] = p("path", { d: "m14 17 2-2-2-2" }, null, -1))
      ], 64)) : e.name === "diff" ? (x(), E(le, { key: 9 }, [
        n[12] || (n[12] = p("path", { d: "M12 3v14" }, null, -1)),
        n[13] || (n[13] = p("path", { d: "M5 10h14" }, null, -1)),
        n[14] || (n[14] = p("path", { d: "M5 21h14" }, null, -1))
      ], 64)) : e.name === "code" ? (x(), E(le, { key: 10 }, [
        n[15] || (n[15] = p("path", { d: "m16 18 6-6-6-6" }, null, -1)),
        n[16] || (n[16] = p("path", { d: "m8 6-6 6 6 6" }, null, -1))
      ], 64)) : e.name === "eye" ? (x(), E(le, { key: 11 }, [
        n[17] || (n[17] = p("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }, null, -1)),
        n[18] || (n[18] = p("circle", {
          cx: "12",
          cy: "12",
          r: "3"
        }, null, -1))
      ], 64)) : e.name === "copy" ? (x(), E(le, { key: 12 }, [
        n[19] || (n[19] = p("rect", {
          width: "14",
          height: "14",
          x: "8",
          y: "8",
          rx: "2",
          ry: "2"
        }, null, -1)),
        n[20] || (n[20] = p("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }, null, -1))
      ], 64)) : e.name === "check" ? (x(), E("path", Hp)) : e.name === "toc" ? (x(), E(le, { key: 14 }, [
        n[21] || (n[21] = er('<path d="M3 5h1"></path><path d="M3 12h1"></path><path d="M3 19h1"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h9"></path>', 6))
      ], 64)) : e.name === "arrow-up" ? (x(), E("path", zp)) : e.name === "arrow-down" ? (x(), E("path", Bp)) : e.name === "palette" ? (x(), E(le, { key: 17 }, [
        n[22] || (n[22] = er('<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"></path>', 5))
      ], 64)) : e.name === "panel-left" ? (x(), E(le, { key: 18 }, [
        n[23] || (n[23] = p("rect", {
          width: "18",
          height: "18",
          x: "3",
          y: "3",
          rx: "2"
        }, null, -1)),
        n[24] || (n[24] = p("path", { d: "M9 3v18" }, null, -1))
      ], 64)) : e.name === "swap" ? (x(), E(le, { key: 19 }, [
        n[25] || (n[25] = p("path", { d: "m16 3 4 4-4 4" }, null, -1)),
        n[26] || (n[26] = p("path", { d: "M20 7H4" }, null, -1)),
        n[27] || (n[27] = p("path", { d: "m8 21-4-4 4-4" }, null, -1)),
        n[28] || (n[28] = p("path", { d: "M4 17h16" }, null, -1))
      ], 64)) : e.name === "info" ? (x(), E(le, { key: 20 }, [
        n[29] || (n[29] = p("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }, null, -1)),
        n[30] || (n[30] = p("path", { d: "M12 16v-4" }, null, -1)),
        n[31] || (n[31] = p("path", { d: "M12 8h.01" }, null, -1))
      ], 64)) : e.name === "layers" ? (x(), E(le, { key: 21 }, [
        n[32] || (n[32] = p("path", { d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" }, null, -1)),
        n[33] || (n[33] = p("path", { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" }, null, -1)),
        n[34] || (n[34] = p("path", { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" }, null, -1))
      ], 64)) : ie("", !0)
    ], 8, Pp));
  }
}), Up = ["aria-label"], Wp = { class: "ttpr-popover-head" }, Vp = { class: "ttpr-popover-title" }, jp = ["aria-label"], Gp = { class: "ttpr-popover-section" }, Kp = { class: "ttpr-popover-label" }, qp = { class: "ttpr-theme-grid" }, Yp = ["onClick"], Xp = { class: "ttpr-swatch-lines" }, Zp = { class: "ttpr-theme-text" }, Jp = { class: "ttpr-theme-name" }, Qp = { class: "ttpr-theme-desc" }, eh = { class: "ttpr-popover-section" }, th = { class: "ttpr-popover-label-row" }, nh = { class: "ttpr-popover-label" }, sh = { class: "ttpr-popover-subhint" }, ih = { class: "ttpr-pill-group is-wrap" }, rh = ["onClick"], oh = { class: "ttpr-popover-row" }, lh = { class: "ttpr-popover-half" }, ah = { class: "ttpr-popover-label" }, ch = { class: "ttpr-stepper" }, uh = ["disabled"], fh = { class: "ttpr-step-val" }, dh = ["disabled"], ph = { class: "ttpr-popover-half" }, hh = { class: "ttpr-popover-label" }, gh = { class: "ttpr-pill-group" }, mh = ["onClick"], vh = { class: "ttpr-popover-section ttpr-popover-footer-sec" }, bh = { class: "ttpr-popover-label" }, yh = { class: "ttpr-pill-group" }, wh = /* @__PURE__ */ Gt({
  __name: "AppearancePopover",
  props: {
    settings: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, s = t, { t: i } = Mn(), r = ["theme", "editorial", "serif", "sans", "system", "host"], o = ["narrow", "comfortable", "wide"], l = me(() => {
      const k = n.settings.state.fontPairing;
      if (k !== "theme")
        return i(`appearance.fontHint.${k}`);
      const b = n.settings.state.theme;
      return i(b === "parchment" ? "appearance.fontHint.serif" : b === "notion" || b === "obsidian" ? "appearance.fontHint.sans" : "appearance.fontHint.editorial");
    });
    function a(k) {
      return i(`appearance.theme.${k}`);
    }
    function c(k) {
      return i(`appearance.theme.${k}.desc`);
    }
    function f(k) {
      return i(`appearance.font.${k}`);
    }
    function d(k) {
      return i(`appearance.width.${k}`);
    }
    function g(k) {
      n.settings.update({ theme: k });
    }
    function L(k) {
      n.settings.update({ fontPairing: k });
    }
    function m(k) {
      n.settings.update({ readingWidth: k });
    }
    function M(k) {
      n.settings.update({ fontSize: n.settings.state.fontSize + k });
    }
    function V(k) {
      n.settings.update({ markdownRenderer: k });
    }
    return (k, b) => (x(), E("div", {
      class: "ttpr-popover ttpr-appearance-popover",
      role: "dialog",
      "aria-label": C(i)("appearance.title")
    }, [
      p("div", Wp, [
        p("span", Vp, _(C(i)("appearance.title")), 1),
        p("button", {
          type: "button",
          class: "ttpr-ghost-icon-btn",
          "aria-label": C(i)("app.close"),
          onClick: b[0] || (b[0] = (v) => s("close"))
        }, [
          ye(Pe, {
            name: "close",
            size: 14
          })
        ], 8, jp)
      ]),
      p("div", Gp, [
        p("div", Kp, _(C(i)("appearance.themes")), 1),
        p("div", qp, [
          (x(!0), E(le, null, Xe(C(_i), (v) => (x(), E("button", {
            key: v.id,
            type: "button",
            class: xe(["ttpr-theme-option", { "is-active": e.settings.state.theme === v.id }]),
            onClick: ($) => g(v.id)
          }, [
            p("span", {
              class: "ttpr-swatch",
              style: Dt({ background: v.swatches.canvas, borderColor: v.swatches.ink + "24" }),
              "aria-hidden": "true"
            }, [
              p("span", {
                class: "ttpr-swatch-rail",
                style: Dt({ background: v.swatches.sidebar })
              }, null, 4),
              p("span", Xp, [
                p("span", {
                  class: "ttpr-swatch-bar is-title",
                  style: Dt({ background: v.swatches.ink })
                }, null, 4),
                p("span", {
                  class: "ttpr-swatch-bar",
                  style: Dt({ background: v.swatches.ink + "55" })
                }, null, 4),
                p("span", {
                  class: "ttpr-swatch-accent",
                  style: Dt({ background: v.swatches.accent })
                }, null, 4)
              ])
            ], 4),
            p("span", Zp, [
              p("span", Jp, _(a(v.id)), 1),
              p("span", Qp, _(c(v.id)), 1)
            ]),
            e.settings.state.theme === v.id ? (x(), Un(Pe, {
              key: 0,
              name: "check",
              size: 14,
              class: "ttpr-theme-check"
            })) : ie("", !0)
          ], 10, Yp))), 128))
        ])
      ]),
      p("div", eh, [
        p("div", th, [
          p("span", nh, _(C(i)("appearance.fontPairing")), 1),
          p("span", sh, _(l.value), 1)
        ]),
        p("div", ih, [
          (x(), E(le, null, Xe(r, (v) => p("button", {
            key: v,
            type: "button",
            class: xe(["ttpr-pill-opt", { "is-active": e.settings.state.fontPairing === v }]),
            onClick: ($) => L(v)
          }, _(f(v)), 11, rh)), 64))
        ])
      ]),
      p("div", oh, [
        p("div", lh, [
          p("div", ah, _(C(i)("appearance.fontSize")), 1),
          p("div", ch, [
            p("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize <= 13,
              onClick: b[1] || (b[1] = (v) => M(-1))
            }, " A− ", 8, uh),
            p("span", fh, _(e.settings.state.fontSize) + "px", 1),
            p("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize >= 22,
              onClick: b[2] || (b[2] = (v) => M(1))
            }, " A+ ", 8, dh)
          ])
        ]),
        p("div", ph, [
          p("div", hh, _(C(i)("appearance.width")), 1),
          p("div", gh, [
            (x(), E(le, null, Xe(o, (v) => p("button", {
              key: v,
              type: "button",
              class: xe(["ttpr-pill-opt", { "is-active": e.settings.state.readingWidth === v }]),
              onClick: ($) => m(v)
            }, _(d(v)), 11, mh)), 64))
          ])
        ])
      ]),
      p("div", vh, [
        p("div", bh, _(C(i)("settings.renderer")), 1),
        p("div", yh, [
          p("button", {
            type: "button",
            class: xe(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "gfm" }]),
            onClick: b[3] || (b[3] = (v) => V("gfm"))
          }, _(C(i)("reader.rendererGfm")), 3),
          p("button", {
            type: "button",
            class: xe(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "legacy" }]),
            onClick: b[4] || (b[4] = (v) => V("legacy"))
          }, _(C(i)("reader.rendererLegacy")), 3)
        ])
      ])
    ], 8, Up));
  }
});
class ou {
  diff(t, n, s = {}) {
    let i;
    typeof s == "function" ? (i = s, s = {}) : "callback" in s && (i = s.callback);
    const r = this.castInput(t, s), o = this.castInput(n, s), l = this.removeEmpty(this.tokenize(r, s)), a = this.removeEmpty(this.tokenize(o, s));
    return this.diffWithOptionsObj(l, a, s, i);
  }
  diffWithOptionsObj(t, n, s, i) {
    var r;
    const o = (b) => {
      if (b = this.postProcess(b, s), i) {
        setTimeout(function() {
          i(b);
        }, 0);
        return;
      } else
        return b;
    }, l = n.length, a = t.length;
    let c = 1, f = l + a;
    s.maxEditLength != null && (f = Math.min(f, s.maxEditLength));
    const d = (r = s.timeout) !== null && r !== void 0 ? r : 1 / 0, g = Date.now() + d, L = [{ oldPos: -1, lastComponent: void 0 }];
    let m = this.extractCommon(L[0], n, t, 0, s);
    if (L[0].oldPos + 1 >= a && m + 1 >= l)
      return o(this.buildValues(L[0].lastComponent, n, t));
    let M = -1 / 0, V = 1 / 0;
    const k = () => {
      for (let b = Math.max(M, -c); b <= Math.min(V, c); b += 2) {
        let v;
        const $ = L[b - 1], W = L[b + 1];
        $ && (L[b - 1] = void 0);
        let T = !1;
        if (W) {
          const F = W.oldPos - b;
          T = W && 0 <= F && F < l;
        }
        const I = $ && $.oldPos + 1 < a;
        if (!T && !I) {
          L[b] = void 0;
          continue;
        }
        if (!I || T && $.oldPos < W.oldPos ? v = this.addToPath(W, !0, !1, 0, s) : v = this.addToPath($, !1, !0, 1, s), m = this.extractCommon(v, n, t, b, s), v.oldPos + 1 >= a && m + 1 >= l)
          return o(this.buildValues(v.lastComponent, n, t)) || !0;
        L[b] = v, v.oldPos + 1 >= a && (V = Math.min(V, b - 1)), m + 1 >= l && (M = Math.max(M, b + 1));
      }
      c++;
    };
    if (i)
      (function b() {
        setTimeout(function() {
          if (c > f || Date.now() > g)
            return i(void 0);
          k() || b();
        }, 0);
      })();
    else
      for (; c <= f && Date.now() <= g; ) {
        const b = k();
        if (b)
          return b;
      }
  }
  addToPath(t, n, s, i, r) {
    const o = t.lastComponent;
    return o && !r.oneChangePerToken && o.added === n && o.removed === s ? {
      oldPos: t.oldPos + i,
      lastComponent: { count: o.count + 1, added: n, removed: s, previousComponent: o.previousComponent }
    } : {
      oldPos: t.oldPos + i,
      lastComponent: { count: 1, added: n, removed: s, previousComponent: o }
    };
  }
  extractCommon(t, n, s, i, r) {
    const o = n.length, l = s.length;
    let a = t.oldPos, c = a - i, f = 0;
    for (; c + 1 < o && a + 1 < l && this.equals(s[a + 1], n[c + 1], r); )
      c++, a++, f++, r.oneChangePerToken && (t.lastComponent = { count: 1, previousComponent: t.lastComponent, added: !1, removed: !1 });
    return f && !r.oneChangePerToken && (t.lastComponent = { count: f, previousComponent: t.lastComponent, added: !1, removed: !1 }), t.oldPos = a, c;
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
    const i = [];
    let r;
    for (; t; )
      i.push(t), r = t.previousComponent, delete t.previousComponent, t = r;
    i.reverse();
    const o = i.length;
    let l = 0, a = 0, c = 0;
    for (; l < o; l++) {
      const f = i[l];
      if (f.removed)
        f.value = this.join(s.slice(c, c + f.count)), c += f.count;
      else {
        if (!f.added && this.useLongestToken) {
          let d = n.slice(a, a + f.count);
          d = d.map(function(g, L) {
            const m = s[c + L];
            return m.length > g.length ? m : g;
          }), f.value = this.join(d);
        } else
          f.value = this.join(n.slice(a, a + f.count));
        a += f.count, f.added || (c += f.count);
      }
    }
    return i;
  }
}
const aa = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
class kh extends ou {
  tokenize(t) {
    const n = new RegExp(`(\\r?\\n)|[${aa}]+|[^\\S\\n\\r]+|[^${aa}]`, "ug");
    return t.match(n) || [];
  }
}
const _h = new kh();
function xh(e, t, n) {
  return _h.diff(e, t, n);
}
class Sh extends ou {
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
const Th = new Sh();
function Eh(e, t, n) {
  return Th.diff(e, t, n);
}
const Ch = 4, Ah = 8e3, Ih = 4e5, ca = 40, ua = 1500;
function fa(e) {
  return e.replace(/\r\n?/g, `
`);
}
function da(e) {
  if (!e) return [];
  const t = e.split(`
`);
  return t.length > 1 && t[t.length - 1] === "" && t.pop(), t;
}
function Lh(e) {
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
    const i = s - n, r = t - s;
    if (i === 0 || r === 0 || i > ca || r > ca)
      continue;
    const o = Math.min(i, r);
    for (let l = 0; l < o; l++) {
      const a = e[n + l], c = e[s + l];
      if (a.text.length > ua || c.text.length > ua)
        continue;
      const f = xh(a.text, c.text), d = [], g = [];
      for (const L of f)
        L.added ? g.push({ text: L.value, kind: "added" }) : L.removed ? d.push({ text: L.value, kind: "removed" }) : (d.push({ text: L.value, kind: "same" }), g.push({ text: L.value, kind: "same" }));
      a.inlineTokens = d, c.inlineTokens = g;
    }
  }
}
function Rh(e, t) {
  const n = [];
  let s = [], i = 0;
  const r = () => {
    s.length !== 0 && (Lh(s), n.push({
      kind: "hunk",
      id: `hunk-${i++}`,
      rows: s
    }), s = []);
  };
  for (let o = 0; o < e.length; o++) {
    const l = e[o];
    if (l.kind === "added") {
      for (let m = 0; m < l.lines.length; m++)
        s.push({
          kind: "added",
          oldLine: null,
          newLine: l.newStart + m,
          text: l.lines[m]
        });
      continue;
    }
    if (l.kind === "removed") {
      for (let m = 0; m < l.lines.length; m++)
        s.push({
          kind: "removed",
          oldLine: l.oldStart + m,
          newLine: null,
          text: l.lines[m]
        });
      continue;
    }
    const a = o > 0, c = o < e.length - 1, f = l.lines.length, d = a ? Math.min(t, f) : 0, g = c ? Math.min(t, f - d) : 0, L = f - d - g;
    if (L <= 2) {
      for (let m = 0; m < f; m++)
        s.push({
          kind: "context",
          oldLine: l.oldStart + m,
          newLine: l.newStart + m,
          text: l.lines[m]
        });
      continue;
    }
    for (let m = 0; m < d; m++)
      s.push({
        kind: "context",
        oldLine: l.oldStart + m,
        newLine: l.newStart + m,
        text: l.lines[m]
      });
    r(), n.push({
      kind: "collapsed",
      id: `fold-${i++}`,
      hiddenCount: L,
      oldStart: l.oldStart + d,
      newStart: l.newStart + d,
      lines: l.lines.slice(d, f - g)
    });
    for (let m = f - g; m < f; m++)
      s.push({
        kind: "context",
        oldLine: l.oldStart + m,
        newLine: l.newStart + m,
        text: l.lines[m]
      });
  }
  return r(), n;
}
function Mh(e, t, n) {
  const s = n?.contextLines ?? Ch, i = n?.maxMiddleLines ?? Ah, r = n?.maxMiddleChars ?? Ih, o = n?.force ?? !1, l = fa(e), a = fa(t), c = l.endsWith(`
`), f = a.endsWith(`
`), d = da(l), g = da(a), L = d.length > 0 && g.length > 0 && c !== f;
  let m = 0;
  const M = Math.min(d.length, g.length);
  for (; m < M && d[m] === g[m]; )
    m++;
  if (m === d.length && m === g.length) {
    const Q = !L && e !== t;
    return {
      identical: !L && !Q,
      tooLarge: !1,
      oldEndsWithNewline: c,
      newEndsWithNewline: f,
      trailingNewlineChanged: L,
      lineEndingOnlyChanged: Q,
      middleLines: 0,
      middleChars: 0,
      skippedCommonLines: m,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  }
  let V = 0;
  for (; V < d.length - m && V < g.length - m && d[d.length - 1 - V] === g[g.length - 1 - V]; )
    V++;
  const k = d.slice(m, d.length - V), b = g.slice(m, g.length - V), v = k.length + b.length;
  let $ = 0;
  for (const Q of k) $ += Q.length + 1;
  for (const Q of b) $ += Q.length + 1;
  if (!o && (v > i || $ > r))
    return {
      identical: !1,
      tooLarge: !0,
      oldEndsWithNewline: c,
      newEndsWithNewline: f,
      trailingNewlineChanged: L,
      lineEndingOnlyChanged: !1,
      middleLines: v,
      middleChars: $,
      skippedCommonLines: m + V,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  const W = [];
  let T = 1, I = 1;
  m > 0 && (W.push({
    kind: "same",
    lines: d.slice(0, m),
    oldStart: T,
    newStart: I
  }), T += m, I += m);
  let F = 0, P = 0;
  if (k.length === 0 && b.length > 0)
    W.push({
      kind: "added",
      lines: b,
      oldStart: T,
      newStart: I
    }), F += b.length, I += b.length;
  else if (b.length === 0 && k.length > 0)
    W.push({
      kind: "removed",
      lines: k,
      oldStart: T,
      newStart: I
    }), P += k.length, T += k.length;
  else if (k.length > 0 && b.length > 0) {
    const Q = Eh(k, b);
    for (const fe of Q) {
      const se = fe.value;
      fe.added ? (W.push({ kind: "added", lines: se, oldStart: T, newStart: I }), F += se.length, I += se.length) : fe.removed ? (W.push({ kind: "removed", lines: se, oldStart: T, newStart: I }), P += se.length, T += se.length) : (W.push({ kind: "same", lines: se, oldStart: T, newStart: I }), T += se.length, I += se.length);
    }
  }
  V > 0 && W.push({
    kind: "same",
    lines: d.slice(d.length - V),
    oldStart: T,
    newStart: I
  });
  const K = Rh(W, s);
  return {
    identical: !1,
    tooLarge: !1,
    oldEndsWithNewline: c,
    newEndsWithNewline: f,
    trailingNewlineChanged: L,
    lineEndingOnlyChanged: !1,
    middleLines: v,
    middleChars: $,
    skippedCommonLines: m + V,
    addedCount: F,
    removedCount: P,
    segments: K
  };
}
function $h(e) {
  return e.lines.map((t, n) => ({
    kind: "context",
    oldLine: e.oldStart + n,
    newLine: e.newStart + n,
    text: t
  }));
}
function Ph(e) {
  const t = [];
  let n = 0;
  for (; n < e.length; ) {
    const s = e[n];
    if (s.kind === "context") {
      t.push({ left: s, right: s }), n++;
      continue;
    }
    if (s.kind === "removed") {
      const i = [];
      for (; n < e.length && e[n].kind === "removed"; )
        i.push(e[n]), n++;
      const r = [];
      for (; n < e.length && e[n].kind === "added"; )
        r.push(e[n]), n++;
      const o = Math.max(i.length, r.length);
      for (let l = 0; l < o; l++)
        t.push({
          left: i[l] ?? null,
          right: r[l] ?? null
        });
      continue;
    }
    t.push({ left: null, right: s }), n++;
  }
  return t;
}
const Oh = { class: "ttpr-diff-shell" }, Dh = { class: "ttpr-diff-bar" }, Nh = { class: "ttpr-diff-selectors" }, Fh = { class: "ttpr-diff-select-wrap" }, Hh = { class: "ttpr-dim" }, zh = ["value"], Bh = ["value"], Uh = ["title"], Wh = { class: "ttpr-diff-select-wrap" }, Vh = { class: "ttpr-dim" }, jh = ["value"], Gh = ["value"], Kh = { class: "ttpr-diff-actions" }, qh = {
  key: 0,
  class: "ttpr-diff-stat-group"
}, Yh = { class: "ttpr-stat-add" }, Xh = { class: "ttpr-stat-del" }, Zh = { class: "ttpr-segmented" }, Jh = {
  key: 0,
  class: "ttpr-diff-file-bar"
}, Qh = { class: "ttpr-mono" }, eg = { class: "ttpr-diff-file-right" }, tg = {
  key: 0,
  class: "ttpr-dim ttpr-small-text"
}, ng = { class: "ttpr-diff-scroll" }, sg = {
  key: 0,
  class: "ttpr-empty-state"
}, ig = {
  key: 1,
  class: "ttpr-empty-state"
}, rg = {
  key: 2,
  class: "ttpr-empty-state"
}, og = {
  key: 3,
  class: "ttpr-empty-state"
}, lg = {
  key: 4,
  class: "ttpr-empty-state"
}, ag = {
  key: 5,
  class: "ttpr-empty-state ttpr-error-text"
}, cg = {
  key: 0,
  class: "ttpr-inline-banner is-warning"
}, ug = {
  key: 1,
  class: "ttpr-inline-banner is-added"
}, fg = {
  key: 2,
  class: "ttpr-inline-banner is-deleted"
}, dg = {
  key: 3,
  class: "ttpr-inline-banner is-info"
}, pg = {
  key: 4,
  class: "ttpr-inline-banner is-info"
}, hg = {
  key: 5,
  class: "ttpr-empty-state"
}, gg = {
  key: 7,
  class: "ttpr-empty-state"
}, mg = {
  key: 8,
  class: "ttpr-diff-table ttpr-diff-unified"
}, vg = {
  key: 0,
  class: "ttpr-diff-fold"
}, bg = ["onClick"], yg = {
  key: 1,
  class: "ttpr-diff-hunk"
}, wg = { class: "ttpr-ln" }, kg = { class: "ttpr-ln" }, _g = { class: "ttpr-sign" }, xg = { class: "ttpr-code-line" }, Sg = {
  key: 9,
  class: "ttpr-diff-table ttpr-diff-split"
}, Tg = {
  key: 0,
  class: "ttpr-diff-fold"
}, Eg = ["onClick"], Cg = {
  key: 1,
  class: "ttpr-diff-hunk"
}, Ag = { class: "ttpr-ln" }, Ig = { class: "ttpr-sign" }, Lg = { class: "ttpr-code-line" }, Rg = { class: "ttpr-ln" }, Mg = { class: "ttpr-sign" }, $g = { class: "ttpr-code-line" }, pa = 860, Pg = /* @__PURE__ */ Gt({
  __name: "DiffViewer",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = Mn(), s = /* @__PURE__ */ de(/* @__PURE__ */ new Set()), i = /* @__PURE__ */ de(
      typeof window < "u" ? window.innerWidth <= pa : !1
    ), r = me(() => t.controller.diffState.value), o = me(() => r.value.result), l = me(
      () => i.value ? "unified" : t.controller.diffLayout.value
    ), a = me(
      () => r.value.basePresence === "unknown" || r.value.targetPresence === "unknown"
    ), c = me(() => a.value ? !1 : r.value.basePresence === "absent" && r.value.targetPresence === "present" ? !0 : !r.value.baseFile && !!r.value.targetFile), f = me(() => a.value ? !1 : r.value.basePresence === "present" && r.value.targetPresence === "absent" ? !0 : !!r.value.baseFile && !r.value.targetFile), d = me(() => {
      const T = o.value;
      return T?.trailingNewlineChanged ? T.newEndsWithNewline && !T.oldEndsWithNewline ? n("diff.trailingNewlineAdded") : !T.newEndsWithNewline && T.oldEndsWithNewline ? n("diff.trailingNewlineRemoved") : null : null;
    }), g = me(() => r.value.status !== "ready" || !o.value || o.value.tooLarge ? !1 : !o.value.identical || o.value.addedCount > 0 || o.value.removedCount > 0), L = me(() => {
      const T = o.value;
      if (!T || T.tooLarge) return [];
      const I = s.value, F = l.value === "split";
      return T.segments.map((P) => {
        if (P.kind === "collapsed" && !I.has(P.id))
          return {
            kind: "collapsed",
            id: P.id,
            hiddenCount: P.hiddenCount
          };
        const K = P.kind === "hunk" ? P.rows : $h(P);
        return {
          kind: "rows",
          id: P.id,
          rows: K,
          splitRows: F ? Ph(K) : []
        };
      });
    });
    zn(
      () => `${t.controller.compareBaseId.value}::${t.controller.compareTargetId.value}::${t.controller.selectedFilePath.value}`,
      () => {
        s.value = /* @__PURE__ */ new Set();
      }
    );
    function m() {
      i.value = window.innerWidth <= pa;
    }
    Cr(() => {
      typeof window < "u" && (m(), window.addEventListener("resize", m));
    }), Ar(() => {
      typeof window < "u" && window.removeEventListener("resize", m);
    });
    function M(T) {
      const I = n("versions.floor", { n: T.messageIndex }), F = n("versions.swipe", { n: T.swipeIndex });
      return `${I} · ${F} (${el(T.stateId, 6)})`;
    }
    function V(T) {
      const I = T.target.value || null;
      t.controller.setComparePair(I, t.controller.compareTargetId.value);
    }
    function k(T) {
      const I = T.target.value || null;
      t.controller.setComparePair(t.controller.compareBaseId.value, I);
    }
    function b(T) {
      const I = new Set(s.value);
      I.add(T), s.value = I;
    }
    function v() {
      if (!o.value) return;
      const T = new Set(s.value);
      for (const I of o.value.segments)
        I.kind === "collapsed" && T.add(I.id);
      s.value = T;
    }
    const $ = me(() => o.value ? o.value.segments.some(
      (T) => T.kind === "collapsed" && !s.value.has(T.id)
    ) : !1);
    function W(T) {
      return T === "added" ? "+" : T === "removed" ? "-" : " ";
    }
    return (T, I) => (x(), E("section", Oh, [
      p("div", Dh, [
        p("div", Nh, [
          p("label", Fh, [
            p("span", Hh, _(C(n)("diff.baseLabel")), 1),
            p("select", {
              class: "ttpr-select",
              value: e.controller.compareBaseId.value ?? "",
              onChange: V
            }, [
              I[5] || (I[5] = p("option", { value: "" }, "—", -1)),
              (x(!0), E(le, null, Xe(e.controller.allVersions.value, (F) => (x(), E("option", {
                key: `base-${F.id}`,
                value: F.id
              }, _(M(F)), 9, Bh))), 128))
            ], 40, zh)
          ]),
          p("button", {
            type: "button",
            class: "ttpr-chip-btn",
            title: C(n)("diff.swap"),
            onClick: I[0] || (I[0] = (F) => e.controller.swapCompareVersions())
          }, [
            ye(Pe, {
              name: "swap",
              size: 12
            }),
            p("span", null, _(C(n)("diff.swap")), 1)
          ], 8, Uh),
          p("label", Wh, [
            p("span", Vh, _(C(n)("diff.targetLabel")), 1),
            p("select", {
              class: "ttpr-select",
              value: e.controller.compareTargetId.value ?? "",
              onChange: k
            }, [
              I[6] || (I[6] = p("option", { value: "" }, "—", -1)),
              (x(!0), E(le, null, Xe(e.controller.allVersions.value, (F) => (x(), E("option", {
                key: `target-${F.id}`,
                value: F.id
              }, _(M(F)), 9, Gh))), 128))
            ], 40, jh)
          ])
        ]),
        p("div", Kh, [
          g.value && o.value ? (x(), E("span", qh, [
            p("span", Yh, _(C(n)("diff.addedLines", { n: o.value.addedCount })), 1),
            p("span", Xh, _(C(n)("diff.removedLines", { n: o.value.removedCount })), 1)
          ])) : ie("", !0),
          p("div", Zh, [
            p("button", {
              type: "button",
              class: xe(["ttpr-seg-btn", { "is-active": l.value === "unified" }]),
              onClick: I[1] || (I[1] = (F) => e.controller.setDiffLayout("unified"))
            }, _(C(n)("diff.unified")), 3),
            i.value ? ie("", !0) : (x(), E("button", {
              key: 0,
              type: "button",
              class: xe(["ttpr-seg-btn ttpr-split-toggle", { "is-active": l.value === "split" }]),
              onClick: I[2] || (I[2] = (F) => e.controller.setDiffLayout("split"))
            }, _(C(n)("diff.split")), 3))
          ]),
          p("button", {
            type: "button",
            class: "ttpr-chip-btn",
            onClick: I[3] || (I[3] = (F) => e.controller.exitCompareMode())
          }, _(C(n)("diff.backToRead")), 1)
        ])
      ]),
      e.controller.selectedFilePath.value ? (x(), E("div", Jh, [
        p("span", Qh, _(e.controller.selectedFilePath.value), 1),
        p("div", eg, [
          o.value && o.value.skippedCommonLines > 50 && !o.value.identical ? (x(), E("span", tg, _(C(n)("diff.fastPathHint", { n: o.value.skippedCommonLines })), 1)) : ie("", !0),
          $.value ? (x(), E("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: v
          }, _(C(n)("diff.expandAllHidden")), 1)) : ie("", !0)
        ])
      ])) : ie("", !0),
      p("div", ng, [
        r.value.status === "idle" ? (x(), E("div", sg, _(C(n)("diff.selectFile")), 1)) : r.value.status === "need_pair" ? (x(), E("div", ig, _(C(n)("diff.selectTwoVersions")), 1)) : r.value.status === "loading" ? (x(), E("div", rg, _(C(n)("app.loading")), 1)) : r.value.status === "unavailable" ? (x(), E("div", og, _(C(n)("diff.contentUnavailable")), 1)) : r.value.status === "both_missing" ? (x(), E("div", lg, _(C(n)("diff.bothMissing")), 1)) : r.value.status === "error" ? (x(), E("div", ag, _(C(n)("reader.readError", { message: r.value.errorMessage ?? "" })), 1)) : r.value.status === "ready" && o.value ? (x(), E(le, { key: 6 }, [
          a.value ? (x(), E("div", cg, _(C(n)("diff.unknownPresence")), 1)) : c.value ? (x(), E("div", ug, _(C(n)("diff.fileAddedOnly")), 1)) : f.value ? (x(), E("div", fg, _(C(n)("diff.fileDeletedOnly")), 1)) : ie("", !0),
          o.value.lineEndingOnlyChanged ? (x(), E("div", dg, _(C(n)("diff.lineEndingOnly")), 1)) : ie("", !0),
          d.value ? (x(), E("div", pg, _(d.value), 1)) : ie("", !0),
          o.value.tooLarge ? (x(), E("div", hg, [
            p("p", null, _(C(n)("diff.tooLargeNotice", {
              lines: o.value.middleLines,
              kb: Math.max(1, Math.round(o.value.middleChars / 1024))
            })), 1),
            p("button", {
              type: "button",
              class: "ttpr-btn",
              onClick: I[4] || (I[4] = (F) => e.controller.forceComputeDiff())
            }, _(C(n)("diff.diffForce")), 1)
          ])) : (c.value || f.value || a.value && (!r.value.baseFile || !r.value.targetFile) || o.value.lineEndingOnlyChanged || d.value) && L.value.length === 0 ? (x(), E(le, { key: 6 }, [], 64)) : o.value.identical ? (x(), E("div", gg, _(C(n)("diff.identical")), 1)) : l.value === "unified" ? (x(), E("div", mg, [
            (x(!0), E(le, null, Xe(L.value, (F) => (x(), E(le, {
              key: F.id
            }, [
              F.kind === "collapsed" ? (x(), E("div", vg, [
                p("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (P) => b(F.id)
                }, _(C(n)("diff.expandHidden", { n: F.hiddenCount })), 9, bg)
              ])) : (x(), E("div", yg, [
                (x(!0), E(le, null, Xe(F.rows, (P, K) => (x(), E("div", {
                  key: `${F.id}-${K}`,
                  class: xe(["ttpr-diff-row", `is-${P.kind}`])
                }, [
                  p("span", wg, _(P.oldLine ?? ""), 1),
                  p("span", kg, _(P.newLine ?? ""), 1),
                  p("span", _g, _(W(P.kind)), 1),
                  p("span", xg, [
                    P.inlineTokens ? (x(!0), E(le, { key: 0 }, Xe(P.inlineTokens, (Q, fe) => (x(), E("span", {
                      key: fe,
                      class: xe(Q.kind !== "same" ? `ttpr-tok-${Q.kind}` : "")
                    }, _(Q.text), 3))), 128)) : (x(), E(le, { key: 1 }, [
                      Qi(_(P.text), 1)
                    ], 64))
                  ])
                ], 2))), 128))
              ]))
            ], 64))), 128))
          ])) : (x(), E("div", Sg, [
            (x(!0), E(le, null, Xe(L.value, (F) => (x(), E(le, {
              key: F.id
            }, [
              F.kind === "collapsed" ? (x(), E("div", Tg, [
                p("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (P) => b(F.id)
                }, _(C(n)("diff.expandHidden", { n: F.hiddenCount })), 9, Eg)
              ])) : (x(), E("div", Cg, [
                (x(!0), E(le, null, Xe(F.splitRows, (P, K) => (x(), E("div", {
                  key: `${F.id}-sp-${K}`,
                  class: "ttpr-split-row"
                }, [
                  p("div", {
                    class: xe(["ttpr-split-cell", P.left ? `is-${P.left.kind}` : "is-empty"])
                  }, [
                    p("span", Ag, _(P.left?.oldLine ?? ""), 1),
                    p("span", Ig, _(P.left ? W(P.left.kind) : ""), 1),
                    p("span", Lg, [
                      P.left?.inlineTokens ? (x(!0), E(le, { key: 0 }, Xe(P.left.inlineTokens, (Q, fe) => (x(), E("span", {
                        key: fe,
                        class: xe(Q.kind !== "same" ? `ttpr-tok-${Q.kind}` : "")
                      }, _(Q.text), 3))), 128)) : (x(), E(le, { key: 1 }, [
                        Qi(_(P.left?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2),
                  p("div", {
                    class: xe(["ttpr-split-cell", P.right ? `is-${P.right.kind}` : "is-empty"])
                  }, [
                    p("span", Rg, _(P.right?.newLine ?? ""), 1),
                    p("span", Mg, _(P.right ? W(P.right.kind) : ""), 1),
                    p("span", $g, [
                      P.right?.inlineTokens ? (x(!0), E(le, { key: 0 }, Xe(P.right.inlineTokens, (Q, fe) => (x(), E("span", {
                        key: fe,
                        class: xe(Q.kind !== "same" ? `ttpr-tok-${Q.kind}` : "")
                      }, _(Q.text), 3))), 128)) : (x(), E(le, { key: 1 }, [
                        Qi(_(P.right?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2)
                ]))), 128))
              ]))
            ], 64))), 128))
          ]))
        ], 64)) : ie("", !0)
      ])
    ]));
  }
});
function tl() {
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
var fs = tl();
function lu(e) {
  fs = e;
}
var fi = { exec: () => null };
function Ie(e, t = "") {
  let n = typeof e == "string" ? e : e.source;
  const s = {
    replace: (i, r) => {
      let o = typeof r == "string" ? r : r.source;
      return o = o.replace(mt.caret, "$1"), n = n.replace(i, o), s;
    },
    getRegex: () => new RegExp(n, t)
  };
  return s;
}
var mt = {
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
}, Og = /^(?:[ \t]*(?:\n|$))+/, Dg = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, Ng = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, Si = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, Fg = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, nl = /(?:[*+-]|\d{1,9}[.)])/, au = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, cu = Ie(au).replace(/bull/g, nl).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), Hg = Ie(au).replace(/bull/g, nl).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), sl = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, zg = /^[^\n]+/, il = /(?!\s*\])(?:\\.|[^\[\]\\])+/, Bg = Ie(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", il).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), Ug = Ie(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, nl).getRegex(), Mr = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", rl = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, Wg = Ie(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", rl).replace("tag", Mr).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), uu = Ie(sl).replace("hr", Si).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Mr).getRegex(), Vg = Ie(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", uu).getRegex(), ol = {
  blockquote: Vg,
  code: Dg,
  def: Bg,
  fences: Ng,
  heading: Fg,
  hr: Si,
  html: Wg,
  lheading: cu,
  list: Ug,
  newline: Og,
  paragraph: uu,
  table: fi,
  text: zg
}, ha = Ie(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", Si).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Mr).getRegex(), jg = {
  ...ol,
  lheading: Hg,
  table: ha,
  paragraph: Ie(sl).replace("hr", Si).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", ha).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Mr).getRegex()
}, Gg = {
  ...ol,
  html: Ie(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", rl).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: fi,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: Ie(sl).replace("hr", Si).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", cu).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Kg = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, qg = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, fu = /^( {2,}|\\)\n(?!\s*$)/, Yg = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, $r = /[\p{P}\p{S}]/u, ll = /[\s\p{P}\p{S}]/u, du = /[^\s\p{P}\p{S}]/u, Xg = Ie(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, ll).getRegex(), pu = /(?!~)[\p{P}\p{S}]/u, Zg = /(?!~)[\s\p{P}\p{S}]/u, Jg = /(?:[^\s\p{P}\p{S}]|~)/u, Qg = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, hu = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, em = Ie(hu, "u").replace(/punct/g, $r).getRegex(), tm = Ie(hu, "u").replace(/punct/g, pu).getRegex(), gu = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", nm = Ie(gu, "gu").replace(/notPunctSpace/g, du).replace(/punctSpace/g, ll).replace(/punct/g, $r).getRegex(), sm = Ie(gu, "gu").replace(/notPunctSpace/g, Jg).replace(/punctSpace/g, Zg).replace(/punct/g, pu).getRegex(), im = Ie(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, du).replace(/punctSpace/g, ll).replace(/punct/g, $r).getRegex(), rm = Ie(/\\(punct)/, "gu").replace(/punct/g, $r).getRegex(), om = Ie(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), lm = Ie(rl).replace("(?:-->|$)", "-->").getRegex(), am = Ie(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", lm).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), fr = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, cm = Ie(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", fr).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), mu = Ie(/^!?\[(label)\]\[(ref)\]/).replace("label", fr).replace("ref", il).getRegex(), vu = Ie(/^!?\[(ref)\](?:\[\])?/).replace("ref", il).getRegex(), um = Ie("reflink|nolink(?!\\()", "g").replace("reflink", mu).replace("nolink", vu).getRegex(), al = {
  _backpedal: fi,
  // only used for GFM url
  anyPunctuation: rm,
  autolink: om,
  blockSkip: Qg,
  br: fu,
  code: qg,
  del: fi,
  emStrongLDelim: em,
  emStrongRDelimAst: nm,
  emStrongRDelimUnd: im,
  escape: Kg,
  link: cm,
  nolink: vu,
  punctuation: Xg,
  reflink: mu,
  reflinkSearch: um,
  tag: am,
  text: Yg,
  url: fi
}, fm = {
  ...al,
  link: Ie(/^!?\[(label)\]\((.*?)\)/).replace("label", fr).getRegex(),
  reflink: Ie(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", fr).getRegex()
}, Ao = {
  ...al,
  emStrongRDelimAst: sm,
  emStrongLDelim: tm,
  url: Ie(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, dm = {
  ...Ao,
  br: Ie(fu).replace("{2,}", "*").getRegex(),
  text: Ie(Ao.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, Ki = {
  normal: ol,
  gfm: jg,
  pedantic: Gg
}, js = {
  normal: al,
  gfm: Ao,
  breaks: dm,
  pedantic: fm
}, pm = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, ga = (e) => pm[e];
function sn(e, t) {
  if (t) {
    if (mt.escapeTest.test(e))
      return e.replace(mt.escapeReplace, ga);
  } else if (mt.escapeTestNoEncode.test(e))
    return e.replace(mt.escapeReplaceNoEncode, ga);
  return e;
}
function ma(e) {
  try {
    e = encodeURI(e).replace(mt.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function va(e, t) {
  const n = e.replace(mt.findPipe, (r, o, l) => {
    let a = !1, c = o;
    for (; --c >= 0 && l[c] === "\\"; ) a = !a;
    return a ? "|" : " |";
  }), s = n.split(mt.splitPipe);
  let i = 0;
  if (s[0].trim() || s.shift(), s.length > 0 && !s.at(-1)?.trim() && s.pop(), t)
    if (s.length > t)
      s.splice(t);
    else
      for (; s.length < t; ) s.push("");
  for (; i < s.length; i++)
    s[i] = s[i].trim().replace(mt.slashPipe, "|");
  return s;
}
function Gs(e, t, n) {
  const s = e.length;
  if (s === 0)
    return "";
  let i = 0;
  for (; i < s && e.charAt(s - i - 1) === t; )
    i++;
  return e.slice(0, s - i);
}
function hm(e, t) {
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
function ba(e, t, n, s, i) {
  const r = t.href, o = t.title || null, l = e[1].replace(i.other.outputLinkReplace, "$1");
  s.state.inLink = !0;
  const a = {
    type: e[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: r,
    title: o,
    text: l,
    tokens: s.inlineTokens(l)
  };
  return s.state.inLink = !1, a;
}
function gm(e, t, n) {
  const s = e.match(n.other.indentCodeCompensation);
  if (s === null)
    return t;
  const i = s[1];
  return t.split(`
`).map((r) => {
    const o = r.match(n.other.beginningSpace);
    if (o === null)
      return r;
    const [l] = o;
    return l.length >= i.length ? r.slice(i.length) : r;
  }).join(`
`);
}
var dr = class {
  options;
  rules;
  // set by the lexer
  lexer;
  // set by the lexer
  constructor(e) {
    this.options = e || fs;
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
        text: this.options.pedantic ? n : Gs(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], s = gm(n, t[3] || "", this.rules);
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
        const s = Gs(n, "#");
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
        raw: Gs(t[0], `
`)
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = Gs(t[0], `
`).split(`
`), s = "", i = "";
      const r = [];
      for (; n.length > 0; ) {
        let o = !1;
        const l = [];
        let a;
        for (a = 0; a < n.length; a++)
          if (this.rules.other.blockquoteStart.test(n[a]))
            l.push(n[a]), o = !0;
          else if (!o)
            l.push(n[a]);
          else
            break;
        n = n.slice(a);
        const c = l.join(`
`), f = c.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        s = s ? `${s}
${c}` : c, i = i ? `${i}
${f}` : f;
        const d = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(f, r, !0), this.lexer.state.top = d, n.length === 0)
          break;
        const g = r.at(-1);
        if (g?.type === "code")
          break;
        if (g?.type === "blockquote") {
          const L = g, m = L.raw + `
` + n.join(`
`), M = this.blockquote(m);
          r[r.length - 1] = M, s = s.substring(0, s.length - L.raw.length) + M.raw, i = i.substring(0, i.length - L.text.length) + M.text;
          break;
        } else if (g?.type === "list") {
          const L = g, m = L.raw + `
` + n.join(`
`), M = this.list(m);
          r[r.length - 1] = M, s = s.substring(0, s.length - g.raw.length) + M.raw, i = i.substring(0, i.length - L.raw.length) + M.raw, n = m.substring(r.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: s,
        tokens: r,
        text: i
      };
    }
  }
  list(e) {
    let t = this.rules.block.list.exec(e);
    if (t) {
      let n = t[1].trim();
      const s = n.length > 1, i = {
        type: "list",
        raw: "",
        ordered: s,
        start: s ? +n.slice(0, -1) : "",
        loose: !1,
        items: []
      };
      n = s ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = s ? n : "[*+-]");
      const r = this.rules.other.listItemRegex(n);
      let o = !1;
      for (; e; ) {
        let a = !1, c = "", f = "";
        if (!(t = r.exec(e)) || this.rules.block.hr.test(e))
          break;
        c = t[0], e = e.substring(c.length);
        let d = t[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (k) => " ".repeat(3 * k.length)), g = e.split(`
`, 1)[0], L = !d.trim(), m = 0;
        if (this.options.pedantic ? (m = 2, f = d.trimStart()) : L ? m = t[1].length + 1 : (m = t[2].search(this.rules.other.nonSpaceChar), m = m > 4 ? 1 : m, f = d.slice(m), m += t[1].length), L && this.rules.other.blankLine.test(g) && (c += g + `
`, e = e.substring(g.length + 1), a = !0), !a) {
          const k = this.rules.other.nextBulletRegex(m), b = this.rules.other.hrRegex(m), v = this.rules.other.fencesBeginRegex(m), $ = this.rules.other.headingBeginRegex(m), W = this.rules.other.htmlBeginRegex(m);
          for (; e; ) {
            const T = e.split(`
`, 1)[0];
            let I;
            if (g = T, this.options.pedantic ? (g = g.replace(this.rules.other.listReplaceNesting, "  "), I = g) : I = g.replace(this.rules.other.tabCharGlobal, "    "), v.test(g) || $.test(g) || W.test(g) || k.test(g) || b.test(g))
              break;
            if (I.search(this.rules.other.nonSpaceChar) >= m || !g.trim())
              f += `
` + I.slice(m);
            else {
              if (L || d.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || v.test(d) || $.test(d) || b.test(d))
                break;
              f += `
` + g;
            }
            !L && !g.trim() && (L = !0), c += T + `
`, e = e.substring(T.length + 1), d = I.slice(m);
          }
        }
        i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(c) && (o = !0));
        let M = null, V;
        this.options.gfm && (M = this.rules.other.listIsTask.exec(f), M && (V = M[0] !== "[ ] ", f = f.replace(this.rules.other.listReplaceTask, ""))), i.items.push({
          type: "list_item",
          raw: c,
          task: !!M,
          checked: V,
          loose: !1,
          text: f,
          tokens: []
        }), i.raw += c;
      }
      const l = i.items.at(-1);
      if (l)
        l.raw = l.raw.trimEnd(), l.text = l.text.trimEnd();
      else
        return;
      i.raw = i.raw.trimEnd();
      for (let a = 0; a < i.items.length; a++)
        if (this.lexer.state.top = !1, i.items[a].tokens = this.lexer.blockTokens(i.items[a].text, []), !i.loose) {
          const c = i.items[a].tokens.filter((d) => d.type === "space"), f = c.length > 0 && c.some((d) => this.rules.other.anyLine.test(d.raw));
          i.loose = f;
        }
      if (i.loose)
        for (let a = 0; a < i.items.length; a++)
          i.items[a].loose = !0;
      return i;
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
      const n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), s = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", i = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
      return {
        type: "def",
        tag: n,
        raw: t[0],
        href: s,
        title: i
      };
    }
  }
  table(e) {
    const t = this.rules.block.table.exec(e);
    if (!t || !this.rules.other.tableDelimiter.test(t[2]))
      return;
    const n = va(t[1]), s = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], r = {
      type: "table",
      raw: t[0],
      header: [],
      align: [],
      rows: []
    };
    if (n.length === s.length) {
      for (const o of s)
        this.rules.other.tableAlignRight.test(o) ? r.align.push("right") : this.rules.other.tableAlignCenter.test(o) ? r.align.push("center") : this.rules.other.tableAlignLeft.test(o) ? r.align.push("left") : r.align.push(null);
      for (let o = 0; o < n.length; o++)
        r.header.push({
          text: n[o],
          tokens: this.lexer.inline(n[o]),
          header: !0,
          align: r.align[o]
        });
      for (const o of i)
        r.rows.push(va(o, r.header.length).map((l, a) => ({
          text: l,
          tokens: this.lexer.inline(l),
          header: !1,
          align: r.align[a]
        })));
      return r;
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
        const r = Gs(n.slice(0, -1), "\\");
        if ((n.length - r.length) % 2 === 0)
          return;
      } else {
        const r = hm(t[2], "()");
        if (r === -2)
          return;
        if (r > -1) {
          const l = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + r;
          t[2] = t[2].substring(0, r), t[0] = t[0].substring(0, l).trim(), t[3] = "";
        }
      }
      let s = t[2], i = "";
      if (this.options.pedantic) {
        const r = this.rules.other.pedanticHrefTitle.exec(s);
        r && (s = r[1], i = r[3]);
      } else
        i = t[3] ? t[3].slice(1, -1) : "";
      return s = s.trim(), this.rules.other.startAngleBracket.test(s) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? s = s.slice(1) : s = s.slice(1, -1)), ba(t, {
        href: s && s.replace(this.rules.inline.anyPunctuation, "$1"),
        title: i && i.replace(this.rules.inline.anyPunctuation, "$1")
      }, t[0], this.lexer, this.rules);
    }
  }
  reflink(e, t) {
    let n;
    if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
      const s = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "), i = t[s.toLowerCase()];
      if (!i) {
        const r = n[0].charAt(0);
        return {
          type: "text",
          raw: r,
          text: r
        };
      }
      return ba(n, i, n[0], this.lexer, this.rules);
    }
  }
  emStrong(e, t, n = "") {
    let s = this.rules.inline.emStrongLDelim.exec(e);
    if (!s || s[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
    if (!(s[1] || s[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      const r = [...s[0]].length - 1;
      let o, l, a = r, c = 0;
      const f = s[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (f.lastIndex = 0, t = t.slice(-1 * e.length + r); (s = f.exec(t)) != null; ) {
        if (o = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !o) continue;
        if (l = [...o].length, s[3] || s[4]) {
          a += l;
          continue;
        } else if ((s[5] || s[6]) && r % 3 && !((r + l) % 3)) {
          c += l;
          continue;
        }
        if (a -= l, a > 0) continue;
        l = Math.min(l, l + a + c);
        const d = [...s[0]][0].length, g = e.slice(0, r + s.index + d + l);
        if (Math.min(r, l) % 2) {
          const m = g.slice(1, -1);
          return {
            type: "em",
            raw: g,
            text: m,
            tokens: this.lexer.inlineTokens(m)
          };
        }
        const L = g.slice(2, -2);
        return {
          type: "strong",
          raw: g,
          text: L,
          tokens: this.lexer.inlineTokens(L)
        };
      }
    }
  }
  codespan(e) {
    const t = this.rules.inline.code.exec(e);
    if (t) {
      let n = t[2].replace(this.rules.other.newLineCharGlobal, " ");
      const s = this.rules.other.nonSpaceChar.test(n), i = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
      return s && i && (n = n.substring(1, n.length - 1)), {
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
        let i;
        do
          i = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
        while (i !== t[0]);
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
}, En = class Io {
  tokens;
  options;
  state;
  tokenizer;
  inlineQueue;
  constructor(t) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || fs, this.options.tokenizer = this.options.tokenizer || new dr(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: mt,
      block: Ki.normal,
      inline: js.normal
    };
    this.options.pedantic ? (n.block = Ki.pedantic, n.inline = js.pedantic) : this.options.gfm && (n.block = Ki.gfm, this.options.breaks ? n.inline = js.breaks : n.inline = js.gfm), this.tokenizer.rules = n;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: Ki,
      inline: js
    };
  }
  /**
   * Static Lex Method
   */
  static lex(t, n) {
    return new Io(n).lex(t);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(t, n) {
    return new Io(n).inlineTokens(t);
  }
  /**
   * Preprocessing
   */
  lex(t) {
    t = t.replace(mt.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let n = 0; n < this.inlineQueue.length; n++) {
      const s = this.inlineQueue[n];
      this.inlineTokens(s.src, s.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, n = [], s = !1) {
    for (this.options.pedantic && (t = t.replace(mt.tabCharGlobal, "    ").replace(mt.spaceLine, "")); t; ) {
      let i;
      if (this.options.extensions?.block?.some((o) => (i = o.call({ lexer: this }, t, n)) ? (t = t.substring(i.raw.length), n.push(i), !0) : !1))
        continue;
      if (i = this.tokenizer.space(t)) {
        t = t.substring(i.raw.length);
        const o = n.at(-1);
        i.raw.length === 1 && o !== void 0 ? o.raw += `
` : n.push(i);
        continue;
      }
      if (i = this.tokenizer.code(t)) {
        t = t.substring(i.raw.length);
        const o = n.at(-1);
        o?.type === "paragraph" || o?.type === "text" ? (o.raw += `
` + i.raw, o.text += `
` + i.text, this.inlineQueue.at(-1).src = o.text) : n.push(i);
        continue;
      }
      if (i = this.tokenizer.fences(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.heading(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.hr(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.blockquote(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.list(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.html(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.def(t)) {
        t = t.substring(i.raw.length);
        const o = n.at(-1);
        o?.type === "paragraph" || o?.type === "text" ? (o.raw += `
` + i.raw, o.text += `
` + i.raw, this.inlineQueue.at(-1).src = o.text) : this.tokens.links[i.tag] || (this.tokens.links[i.tag] = {
          href: i.href,
          title: i.title
        });
        continue;
      }
      if (i = this.tokenizer.table(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.lheading(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      let r = t;
      if (this.options.extensions?.startBlock) {
        let o = 1 / 0;
        const l = t.slice(1);
        let a;
        this.options.extensions.startBlock.forEach((c) => {
          a = c.call({ lexer: this }, l), typeof a == "number" && a >= 0 && (o = Math.min(o, a));
        }), o < 1 / 0 && o >= 0 && (r = t.substring(0, o + 1));
      }
      if (this.state.top && (i = this.tokenizer.paragraph(r))) {
        const o = n.at(-1);
        s && o?.type === "paragraph" ? (o.raw += `
` + i.raw, o.text += `
` + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(i), s = r.length !== t.length, t = t.substring(i.raw.length);
        continue;
      }
      if (i = this.tokenizer.text(t)) {
        t = t.substring(i.raw.length);
        const o = n.at(-1);
        o?.type === "text" ? (o.raw += `
` + i.raw, o.text += `
` + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(i);
        continue;
      }
      if (t) {
        const o = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(o);
          break;
        } else
          throw new Error(o);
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
    let s = t, i = null;
    if (this.tokens.links) {
      const l = Object.keys(this.tokens.links);
      if (l.length > 0)
        for (; (i = this.tokenizer.rules.inline.reflinkSearch.exec(s)) != null; )
          l.includes(i[0].slice(i[0].lastIndexOf("[") + 1, -1)) && (s = s.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + s.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (i = this.tokenizer.rules.inline.anyPunctuation.exec(s)) != null; )
      s = s.slice(0, i.index) + "++" + s.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    for (; (i = this.tokenizer.rules.inline.blockSkip.exec(s)) != null; )
      s = s.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + s.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    let r = !1, o = "";
    for (; t; ) {
      r || (o = ""), r = !1;
      let l;
      if (this.options.extensions?.inline?.some((c) => (l = c.call({ lexer: this }, t, n)) ? (t = t.substring(l.raw.length), n.push(l), !0) : !1))
        continue;
      if (l = this.tokenizer.escape(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.tag(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.link(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.reflink(t, this.tokens.links)) {
        t = t.substring(l.raw.length);
        const c = n.at(-1);
        l.type === "text" && c?.type === "text" ? (c.raw += l.raw, c.text += l.text) : n.push(l);
        continue;
      }
      if (l = this.tokenizer.emStrong(t, s, o)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.codespan(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.br(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.del(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.autolink(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (!this.state.inLink && (l = this.tokenizer.url(t))) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      let a = t;
      if (this.options.extensions?.startInline) {
        let c = 1 / 0;
        const f = t.slice(1);
        let d;
        this.options.extensions.startInline.forEach((g) => {
          d = g.call({ lexer: this }, f), typeof d == "number" && d >= 0 && (c = Math.min(c, d));
        }), c < 1 / 0 && c >= 0 && (a = t.substring(0, c + 1));
      }
      if (l = this.tokenizer.inlineText(a)) {
        t = t.substring(l.raw.length), l.raw.slice(-1) !== "_" && (o = l.raw.slice(-1)), r = !0;
        const c = n.at(-1);
        c?.type === "text" ? (c.raw += l.raw, c.text += l.text) : n.push(l);
        continue;
      }
      if (t) {
        const c = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(c);
          break;
        } else
          throw new Error(c);
      }
    }
    return n;
  }
}, pr = class {
  options;
  parser;
  // set by the parser
  constructor(e) {
    this.options = e || fs;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    const s = (t || "").match(mt.notSpaceStart)?.[0], i = e.replace(mt.endingNewline, "") + `
`;
    return s ? '<pre><code class="language-' + sn(s) + '">' + (n ? i : sn(i, !0)) + `</code></pre>
` : "<pre><code>" + (n ? i : sn(i, !0)) + `</code></pre>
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
    for (let o = 0; o < e.items.length; o++) {
      const l = e.items[o];
      s += this.listitem(l);
    }
    const i = t ? "ol" : "ul", r = t && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + i + r + `>
` + s + "</" + i + `>
`;
  }
  listitem(e) {
    let t = "";
    if (e.task) {
      const n = this.checkbox({ checked: !!e.checked });
      e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + sn(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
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
    for (let i = 0; i < e.header.length; i++)
      n += this.tablecell(e.header[i]);
    t += this.tablerow({ text: n });
    let s = "";
    for (let i = 0; i < e.rows.length; i++) {
      const r = e.rows[i];
      n = "";
      for (let o = 0; o < r.length; o++)
        n += this.tablecell(r[o]);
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
    return `<code>${sn(e, !0)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: t, tokens: n }) {
    const s = this.parser.parseInline(n), i = ma(e);
    if (i === null)
      return s;
    e = i;
    let r = '<a href="' + e + '"';
    return t && (r += ' title="' + sn(t) + '"'), r += ">" + s + "</a>", r;
  }
  image({ href: e, title: t, text: n, tokens: s }) {
    s && (n = this.parser.parseInline(s, this.parser.textRenderer));
    const i = ma(e);
    if (i === null)
      return sn(n);
    e = i;
    let r = `<img src="${e}" alt="${n}"`;
    return t && (r += ` title="${sn(t)}"`), r += ">", r;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : sn(e.text);
  }
}, cl = class {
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
}, Cn = class Lo {
  options;
  renderer;
  textRenderer;
  constructor(t) {
    this.options = t || fs, this.options.renderer = this.options.renderer || new pr(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new cl();
  }
  /**
   * Static Parse Method
   */
  static parse(t, n) {
    return new Lo(n).parse(t);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(t, n) {
    return new Lo(n).parseInline(t);
  }
  /**
   * Parse Loop
   */
  parse(t, n = !0) {
    let s = "";
    for (let i = 0; i < t.length; i++) {
      const r = t[i];
      if (this.options.extensions?.renderers?.[r.type]) {
        const l = r, a = this.options.extensions.renderers[l.type].call({ parser: this }, l);
        if (a !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(l.type)) {
          s += a || "";
          continue;
        }
      }
      const o = r;
      switch (o.type) {
        case "space": {
          s += this.renderer.space(o);
          continue;
        }
        case "hr": {
          s += this.renderer.hr(o);
          continue;
        }
        case "heading": {
          s += this.renderer.heading(o);
          continue;
        }
        case "code": {
          s += this.renderer.code(o);
          continue;
        }
        case "table": {
          s += this.renderer.table(o);
          continue;
        }
        case "blockquote": {
          s += this.renderer.blockquote(o);
          continue;
        }
        case "list": {
          s += this.renderer.list(o);
          continue;
        }
        case "html": {
          s += this.renderer.html(o);
          continue;
        }
        case "paragraph": {
          s += this.renderer.paragraph(o);
          continue;
        }
        case "text": {
          let l = o, a = this.renderer.text(l);
          for (; i + 1 < t.length && t[i + 1].type === "text"; )
            l = t[++i], a += `
` + this.renderer.text(l);
          n ? s += this.renderer.paragraph({
            type: "paragraph",
            raw: a,
            text: a,
            tokens: [{ type: "text", raw: a, text: a, escaped: !0 }]
          }) : s += a;
          continue;
        }
        default: {
          const l = 'Token with "' + o.type + '" type was not found.';
          if (this.options.silent)
            return console.error(l), "";
          throw new Error(l);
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
    for (let i = 0; i < t.length; i++) {
      const r = t[i];
      if (this.options.extensions?.renderers?.[r.type]) {
        const l = this.options.extensions.renderers[r.type].call({ parser: this }, r);
        if (l !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(r.type)) {
          s += l || "";
          continue;
        }
      }
      const o = r;
      switch (o.type) {
        case "escape": {
          s += n.text(o);
          break;
        }
        case "html": {
          s += n.html(o);
          break;
        }
        case "link": {
          s += n.link(o);
          break;
        }
        case "image": {
          s += n.image(o);
          break;
        }
        case "strong": {
          s += n.strong(o);
          break;
        }
        case "em": {
          s += n.em(o);
          break;
        }
        case "codespan": {
          s += n.codespan(o);
          break;
        }
        case "br": {
          s += n.br(o);
          break;
        }
        case "del": {
          s += n.del(o);
          break;
        }
        case "text": {
          s += n.text(o);
          break;
        }
        default: {
          const l = 'Token with "' + o.type + '" type was not found.';
          if (this.options.silent)
            return console.error(l), "";
          throw new Error(l);
        }
      }
    }
    return s;
  }
}, tr = class {
  options;
  block;
  constructor(e) {
    this.options = e || fs;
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
    return this.block ? En.lex : En.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? Cn.parse : Cn.parseInline;
  }
}, ul = class {
  defaults = tl();
  options = this.setOptions;
  parse = this.parseMarkdown(!0);
  parseInline = this.parseMarkdown(!1);
  Parser = Cn;
  Renderer = pr;
  TextRenderer = cl;
  Lexer = En;
  Tokenizer = dr;
  Hooks = tr;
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
          const i = s;
          for (const r of i.header)
            n = n.concat(this.walkTokens(r.tokens, t));
          for (const r of i.rows)
            for (const o of r)
              n = n.concat(this.walkTokens(o.tokens, t));
          break;
        }
        case "list": {
          const i = s;
          n = n.concat(this.walkTokens(i.items, t));
          break;
        }
        default: {
          const i = s;
          this.defaults.extensions?.childTokens?.[i.type] ? this.defaults.extensions.childTokens[i.type].forEach((r) => {
            const o = i[r].flat(1 / 0);
            n = n.concat(this.walkTokens(o, t));
          }) : i.tokens && (n = n.concat(this.walkTokens(i.tokens, t)));
        }
      }
    return n;
  }
  use(...e) {
    const t = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return e.forEach((n) => {
      const s = { ...n };
      if (s.async = this.defaults.async || s.async || !1, n.extensions && (n.extensions.forEach((i) => {
        if (!i.name)
          throw new Error("extension name required");
        if ("renderer" in i) {
          const r = t.renderers[i.name];
          r ? t.renderers[i.name] = function(...o) {
            let l = i.renderer.apply(this, o);
            return l === !1 && (l = r.apply(this, o)), l;
          } : t.renderers[i.name] = i.renderer;
        }
        if ("tokenizer" in i) {
          if (!i.level || i.level !== "block" && i.level !== "inline")
            throw new Error("extension level must be 'block' or 'inline'");
          const r = t[i.level];
          r ? r.unshift(i.tokenizer) : t[i.level] = [i.tokenizer], i.start && (i.level === "block" ? t.startBlock ? t.startBlock.push(i.start) : t.startBlock = [i.start] : i.level === "inline" && (t.startInline ? t.startInline.push(i.start) : t.startInline = [i.start]));
        }
        "childTokens" in i && i.childTokens && (t.childTokens[i.name] = i.childTokens);
      }), s.extensions = t), n.renderer) {
        const i = this.defaults.renderer || new pr(this.defaults);
        for (const r in n.renderer) {
          if (!(r in i))
            throw new Error(`renderer '${r}' does not exist`);
          if (["options", "parser"].includes(r))
            continue;
          const o = r, l = n.renderer[o], a = i[o];
          i[o] = (...c) => {
            let f = l.apply(i, c);
            return f === !1 && (f = a.apply(i, c)), f || "";
          };
        }
        s.renderer = i;
      }
      if (n.tokenizer) {
        const i = this.defaults.tokenizer || new dr(this.defaults);
        for (const r in n.tokenizer) {
          if (!(r in i))
            throw new Error(`tokenizer '${r}' does not exist`);
          if (["options", "rules", "lexer"].includes(r))
            continue;
          const o = r, l = n.tokenizer[o], a = i[o];
          i[o] = (...c) => {
            let f = l.apply(i, c);
            return f === !1 && (f = a.apply(i, c)), f;
          };
        }
        s.tokenizer = i;
      }
      if (n.hooks) {
        const i = this.defaults.hooks || new tr();
        for (const r in n.hooks) {
          if (!(r in i))
            throw new Error(`hook '${r}' does not exist`);
          if (["options", "block"].includes(r))
            continue;
          const o = r, l = n.hooks[o], a = i[o];
          tr.passThroughHooks.has(r) ? i[o] = (c) => {
            if (this.defaults.async)
              return Promise.resolve(l.call(i, c)).then((d) => a.call(i, d));
            const f = l.call(i, c);
            return a.call(i, f);
          } : i[o] = (...c) => {
            let f = l.apply(i, c);
            return f === !1 && (f = a.apply(i, c)), f;
          };
        }
        s.hooks = i;
      }
      if (n.walkTokens) {
        const i = this.defaults.walkTokens, r = n.walkTokens;
        s.walkTokens = function(o) {
          let l = [];
          return l.push(r.call(this, o)), i && (l = l.concat(i.call(this, o))), l;
        };
      }
      this.defaults = { ...this.defaults, ...s };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t) {
    return En.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return Cn.parse(e, t ?? this.defaults);
  }
  parseMarkdown(e) {
    return (n, s) => {
      const i = { ...s }, r = { ...this.defaults, ...i }, o = this.onError(!!r.silent, !!r.async);
      if (this.defaults.async === !0 && i.async === !1)
        return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof n > "u" || n === null)
        return o(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string")
        return o(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      r.hooks && (r.hooks.options = r, r.hooks.block = e);
      const l = r.hooks ? r.hooks.provideLexer() : e ? En.lex : En.lexInline, a = r.hooks ? r.hooks.provideParser() : e ? Cn.parse : Cn.parseInline;
      if (r.async)
        return Promise.resolve(r.hooks ? r.hooks.preprocess(n) : n).then((c) => l(c, r)).then((c) => r.hooks ? r.hooks.processAllTokens(c) : c).then((c) => r.walkTokens ? Promise.all(this.walkTokens(c, r.walkTokens)).then(() => c) : c).then((c) => a(c, r)).then((c) => r.hooks ? r.hooks.postprocess(c) : c).catch(o);
      try {
        r.hooks && (n = r.hooks.preprocess(n));
        let c = l(n, r);
        r.hooks && (c = r.hooks.processAllTokens(c)), r.walkTokens && this.walkTokens(c, r.walkTokens);
        let f = a(c, r);
        return r.hooks && (f = r.hooks.postprocess(f)), f;
      } catch (c) {
        return o(c);
      }
    };
  }
  onError(e, t) {
    return (n) => {
      if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
        const s = "<p>An error occurred:</p><pre>" + sn(n.message + "", !0) + "</pre>";
        return t ? Promise.resolve(s) : s;
      }
      if (t)
        return Promise.reject(n);
      throw n;
    };
  }
}, us = new ul();
function $e(e, t) {
  return us.parse(e, t);
}
$e.options = $e.setOptions = function(e) {
  return us.setOptions(e), $e.defaults = us.defaults, lu($e.defaults), $e;
};
$e.getDefaults = tl;
$e.defaults = fs;
$e.use = function(...e) {
  return us.use(...e), $e.defaults = us.defaults, lu($e.defaults), $e;
};
$e.walkTokens = function(e, t) {
  return us.walkTokens(e, t);
};
$e.parseInline = us.parseInline;
$e.Parser = Cn;
$e.parser = Cn.parse;
$e.Renderer = pr;
$e.TextRenderer = cl;
$e.Lexer = En;
$e.lexer = En.lex;
$e.Tokenizer = dr;
$e.Hooks = tr;
$e.parse = $e;
$e.options;
$e.setOptions;
$e.use;
$e.walkTokens;
$e.parseInline;
Cn.parse;
En.lex;
function fl(e) {
  return typeof e != "string" || /[\u0000-\u001f\u007f-\u009f]/.test(e) ? "" : e.trim().replaceAll("\\", "/").replace(/\/+/g, "/").replace(/^(?:\.\/|\/)+/, "");
}
function dn(e) {
  const t = fl(e);
  return t.startsWith("persist/") ? t.split("/").some((s) => !s || s === "." || s === "..") ? null : t : null;
}
function bu(e) {
  return dn(fl(e).replace(/\/$/, ""));
}
function mm(e) {
  const t = fl(e);
  return !t || t === "persist" || /^[a-z]:\//i.test(t) ? null : dn(t.startsWith("persist/") ? t : "persist/" + t);
}
function Ls(e) {
  return typeof e == "string" && !!e.trim();
}
function dl(e) {
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0;
}
function* Ro(e) {
  for (let t = e.lastIndexOf("/"); t > 7; t = e.lastIndexOf("/", t - 1))
    yield e.slice(0, t);
}
function yu(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return { ok: !1, reason: "invalid_json" };
  }
  if (!t || !Array.isArray(t.files) || t.baseStateId !== null && !Ls(t.baseStateId) || t.directories !== void 0 && !Array.isArray(t.directories))
    return { ok: !1, reason: "invalid_snapshot" };
  const n = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  for (const i of t.directories ?? []) {
    const r = bu(i);
    if (!r) return { ok: !1, reason: "invalid_directory" };
    s.add(r);
  }
  for (const i of t.files) {
    const r = dn(i?.path);
    if (!r || !Ls(i.sha256) || !dl(i.bytes))
      return { ok: !1, reason: "invalid_file" };
    if (n.has(r) || s.has(r)) return { ok: !1, reason: "duplicate_path" };
    n.set(r, { path: r, sha256: i.sha256.trim(), bytes: i.bytes });
  }
  for (const i of [...n.keys(), ...s])
    for (const r of Ro(i))
      if (n.has(r)) return { ok: !1, reason: "file_as_directory" };
  return { ok: !0, snapshot: { baseStateId: t.baseStateId, files: [...n.values()], directories: [...s] } };
}
function vm(e) {
  if (!Ls(e)) return null;
  const t = e.trim().toLowerCase().replaceAll("-", "_");
  return ["added", "add", "created"].includes(t) ? "added" : ["modified", "modify", "updated"].includes(t) ? "modified" : ["deleted", "delete", "removed"].includes(t) ? "deleted" : t === "directory_added" || t === "directoryadded" ? "directory_added" : t === "directory_deleted" || t === "directorydeleted" ? "directory_deleted" : null;
}
function wu(e) {
  if (!Array.isArray(e)) return null;
  const t = [];
  for (const n of e) {
    const s = vm(n?.kind ?? n?.type);
    if (!s) return null;
    const i = s.startsWith("directory_") ? bu(n.path) : dn(n.path);
    if (!i) return null;
    const r = { kind: s, path: i };
    Ls(n.sha256) && (r.sha256 = n.sha256.trim()), dl(n.bytes) && (r.bytes = n.bytes), t.push(r);
  }
  return t;
}
function ya(e, t) {
  let n = null, s = null;
  for (const i of e) {
    if (i.type !== "persistent_changes_committed" || !dl(i.seq)) continue;
    const { stateId: r, baseStateId: o, changes: l } = i.payload ?? {};
    if (!Ls(r) || o != null && !Ls(o)) continue;
    const a = wu(l);
    if (!a) continue;
    const c = { seq: i.seq, stateId: r, baseStateId: o ?? null, changes: a };
    (!s || i.seq > s.seq) && (s = c), r === t && (!n || i.seq > n.seq) && (n = c);
  }
  return { target: n, latest: s };
}
function bm(e, t) {
  const n = new Map(e.files), s = new Set(e.directories);
  for (const r of [...n.keys(), ...s])
    for (const o of Ro(r)) s.add(o);
  function i(r) {
    if (!s.delete(r)) return;
    const o = r + "/";
    for (const l of n.keys()) l.startsWith(o) && n.delete(l);
    for (const l of s) l.startsWith(o) && s.delete(l);
  }
  for (const { path: r, kind: o, sha256: l, bytes: a } of t)
    if (o === "directory_deleted")
      i(r);
    else if (o === "deleted")
      n.delete(r);
    else {
      for (const c of Ro(r))
        n.delete(c), s.add(c);
      o === "directory_added" ? (n.delete(r), s.add(r)) : (i(r), n.set(r, { sha256: l, bytes: a }));
    }
  return { files: n, directories: s };
}
const ym = /* @__PURE__ */ new Set([
  "workspace.read_file",
  "builtin:workspace.read_file",
  "workspace.write_file",
  "builtin:workspace.write_file",
  "workspace.apply_patch",
  "builtin:workspace.apply_patch",
  "workspace.commit",
  "builtin:workspace.commit"
]);
function pl(e, t) {
  let n = e.lastIndexOf("/");
  for (; n > 7; )
    t.add(e.slice(0, n)), n = e.lastIndexOf("/", n - 1);
}
function wm(e) {
  const t = /* @__PURE__ */ new Set();
  for (const { payload: s, type: i } of e)
    if (s) {
      if (i === "workspace_file_written" || i === "workspace_patch_applied") {
        const r = dn(String(s.path ?? ""));
        r && t.add(r);
      } else if (i === "tool_call_completed" && ym.has(String(s.name ?? s.toolId)) && Array.isArray(s.resourceRefs))
        for (const r of s.resourceRefs) {
          const o = dn(r);
          o && t.add(o);
        }
    }
  const n = /* @__PURE__ */ new Set();
  for (const s of t) pl(s, n);
  return [...t].filter((s) => !n.has(s)).map((s) => ({ kind: "added", path: s }));
}
async function km(e, t, n) {
  const s = [], { runId: i, stateId: r } = e;
  try {
    if (t.readRunEvents) {
      let m = Number.MAX_SAFE_INTEGER;
      for (let M = 0; M < 4; M++) {
        const V = await t.readRunEvents({ runId: i, beforeSeq: m, limit: 500 });
        if (s.push(...V.events), ya(V.events, r).target || V.events.length < 500) break;
        if (V.minSeq === null || V.minSeq >= m || M === 3) {
          n.add("history_truncated");
          break;
        }
        m = V.minSeq;
      }
    } else t.getRunEvents && s.push(...await t.getRunEvents(i));
  } catch {
    n.add("missing_events");
  }
  const { target: o, latest: l } = ya(s, r), a = s.filter((m) => m.type === "persistent_changes_committed").sort((m, M) => M.seq - m.seq), c = a[0], f = c?.payload?.stateId ?? l?.stateId, d = typeof f == "string" && f !== r;
  let g = o;
  const L = a.find((m) => m.payload?.stateId === r);
  if (L && L.seq !== o?.seq)
    g = null, n.add("invalid_commit");
  else if (g && L?.payload?.baseStateId === void 0)
    n.add("legacy_metadata"), g.baseStateId = e.baseStateId;
  else if (!g && c && !l && c.payload?.stateId === void 0) {
    const m = wu(c.payload?.changes);
    m && (n.add("legacy_metadata"), g = { seq: c.seq, stateId: r, baseStateId: e.baseStateId, changes: m });
  }
  return !g && !d && n.add(c ? "invalid_commit" : "missing_events"), { commit: g, mismatch: d, changes: g?.changes ?? (d ? [] : wm(s)) };
}
async function _m(e, t) {
  if (t.readSnapshot) return t.readSnapshot(e);
  const n = await t.readWorkspaceFile(e, "input/persist_snapshot.json");
  if (!n) return null;
  const s = yu(n.text);
  return s.ok ? s.snapshot : null;
}
function nr(e) {
  return e.slice(e.lastIndexOf("/") + 1);
}
async function xm(e, t, n, s = []) {
  const i = Qo(t), r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), l = [];
  let a = { files: /* @__PURE__ */ new Map(), directories: /* @__PURE__ */ new Set() }, c = e, f = !1;
  for (; ; ) {
    if (r.has(c.id)) {
      o.add("cycle");
      break;
    }
    if (r.add(c.id), c !== e) {
      const T = n.getCachedManifest?.(c.id);
      if (T && !T.mayBeIncomplete && T.stateId === c.stateId) {
        for (const I of T.files)
          !I.deletedInTarget && I.source !== "manual" && a.files.set(I.path, I);
        f = !0;
        break;
      }
    }
    const v = await km(c, n, o);
    l.push(v);
    const $ = v.commit ? v.commit.baseStateId : c.baseStateId;
    if ($ === null) {
      f = !0;
      break;
    }
    const W = ui({ ...c, baseStateId: $ }, t, i);
    if (!W) {
      const T = $ !== c.stateId && i.get($)?.some((I) => r.has(I.id));
      o.add(T ? "cycle" : "missing_ancestor");
      break;
    }
    c = W;
  }
  const d = l[0];
  d.mismatch && o.add("state_mismatch");
  let g = f && l.every((v) => v.commit) ? "replay" : "partial";
  if (o.has("missing_ancestor") && d.commit) {
    const v = await _m(e.runId, n).catch(() => null);
    v && v.baseStateId === d.commit.baseStateId && (a = { files: new Map(v.files.map(($) => [$.path, $])), directories: new Set(v.directories) }, g = "snapshot");
  }
  const L = /* @__PURE__ */ new Set(), m = [];
  if (g !== "snapshot")
    for (let v = l.length - 1; v >= 0; v--) {
      const $ = l[v];
      for (const W of $.changes)
        $.commit ? L.delete(W.path) : L.add(W.path), m.push(W);
    }
  const M = bm(a, g === "snapshot" ? d.changes : m), V = /* @__PURE__ */ new Map();
  if (d.commit)
    for (const { path: v, kind: $ } of d.changes)
      ($ === "added" || $ === "modified" || $ === "deleted") && V.set(v, $);
  const k = [];
  for (const [v, { sha256: $, bytes: W }] of M.files) {
    const T = g === "snapshot" && !V.has(v) ? "snapshot" : "replay";
    k.push({
      path: v,
      name: nr(v),
      sha256: $,
      bytes: W,
      deletedInTarget: !1,
      changeKind: V.get(v) ?? "unchanged",
      source: L.has(v) ? "events" : T
    });
  }
  for (const [v, $] of V) {
    if ($ !== "deleted" || M.files.has(v) || M.directories.has(v)) continue;
    const W = /* @__PURE__ */ new Set();
    pl(v, W), ![...W].some((T) => M.files.has(T)) && k.push({ path: v, name: nr(v), changeKind: $, deletedInTarget: !0, source: "replay" });
  }
  for (const v of new Set(s)) {
    const $ = dn(v);
    if (!$ || M.directories.has($)) continue;
    const W = k.find((T) => T.path === $);
    W?.source === "events" && (W.source = "manual"), !W && k.push({ path: $, name: nr($), changeKind: "unchanged", deletedInTarget: !1, source: "manual" });
  }
  k.sort((v, $) => v.path.localeCompare($.path));
  const b = new Set(k.map((v) => v.source));
  return d.commit && b.add("replay"), g === "snapshot" && b.add("snapshot"), {
    versionId: e.id,
    runId: e.runId,
    stateId: e.stateId,
    baseStateId: d.commit ? d.commit.baseStateId : e.baseStateId,
    source: g,
    issues: [...o],
    stateMismatch: d.mismatch,
    mayBeIncomplete: g === "partial",
    files: k,
    byPath: new Map(k.map((v) => [v.path, v])),
    sourcesUsed: [...b]
  };
}
function hr(e, t) {
  const n = e.byPath.get(t);
  return n?.deletedInTarget ? "absent" : n?.source === "events" ? "unknown" : n ? "present" : e.mayBeIncomplete ? "unknown" : "absent";
}
function Sm(e, t, n) {
  const s = /* @__PURE__ */ new Set();
  for (const i of [...e.files, ...t.files])
    i.deletedInTarget || s.add(i.path);
  return [...s].sort((i, r) => i.localeCompare(r)).map((i) => {
    const r = hr(e, i), o = hr(t, i), l = r === "present", a = o === "present";
    let c = "unknown";
    if (r === "absent" && a && (c = "added"), o === "absent" && l && (c = "deleted"), l && a) {
      const f = e.byPath.get(i)?.sha256, d = t.byPath.get(i)?.sha256;
      f && d && (c = f === d ? "unchanged" : "modified");
    }
    return { path: i, name: nr(i), status: c, inBase: l, inTarget: a, basePresence: r, targetPresence: o };
  });
}
function wa(e, t, n = !1) {
  const s = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  for (const c of e)
    pl(c.path, i);
  const r = e.filter((c) => {
    if (i.has(c.path)) return !1;
    const f = t ? t.get(c.path) ?? "unknown" : c.changeKind;
    return n ? f !== "unchanged" : !0;
  });
  function o(c, f, d) {
    let g = c.get(d);
    return (!g || g.kind !== "directory") && (g = {
      path: f,
      name: d,
      kind: "directory",
      children: [],
      changedDescendants: 0
    }, c.set(d, g)), g;
  }
  const l = /* @__PURE__ */ new WeakMap();
  for (const c of r) {
    const d = (c.path.startsWith("persist/") ? c.path.slice(8) : c.path).split("/");
    let g = s, L = "persist";
    for (let m = 0; m < d.length; m++) {
      const M = d[m];
      if (L = `${L}/${M}`, m === d.length - 1) {
        const k = t ? t.get(c.path) ?? "unknown" : c.changeKind;
        g.set(M, {
          path: c.path,
          name: M,
          kind: "file",
          children: [],
          entry: c,
          diffKind: k,
          changedDescendants: k !== "unchanged" ? 1 : 0
        });
      } else {
        const k = o(g, L, M);
        let b = l.get(k);
        b || (b = /* @__PURE__ */ new Map(), l.set(k, b)), g = b;
      }
    }
  }
  function a(c) {
    const f = [...c.values()];
    for (const d of f)
      if (d.kind === "directory") {
        const g = l.get(d);
        d.children = g ? a(g) : [], d.changedDescendants = d.children.reduce((L, m) => L + m.changedDescendants, 0);
      }
    return f.sort((d, g) => d.kind !== g.kind ? d.kind === "directory" ? -1 : 1 : d.name.localeCompare(g.name)), f;
  }
  return a(s);
}
function Tm(e, t) {
  const n = e.filter((i) => !i.deletedInTarget);
  if (t && n.some((i) => i.path === t))
    return t;
  for (const i of ["persist/index.md", "persist/state.md", "persist/summaries.md"])
    if (n.some((r) => r.path === i))
      return i;
  const s = n.find((i) => i.path.toLowerCase().endsWith(".md"));
  return s ? s.path : n[0]?.path ?? e[0]?.path ?? null;
}
const ku = 400, _u = 28e3, rs = 220, Em = 140, Cm = 24e3, Am = 14e3, Im = new TextEncoder(), Lm = {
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
function hl(e) {
  const t = e.toLowerCase();
  return t.endsWith(".md") || t.endsWith(".markdown") || t.endsWith(".mdx");
}
function xu(e) {
  const t = e.lastIndexOf(".");
  if (t < 0) return "plaintext";
  const n = e.slice(t + 1).toLowerCase();
  return Lm[n] ?? "plaintext";
}
function io(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function Su(e) {
  const n = (e.startsWith("\uFEFF") ? e.slice(1) : e).replace(/\r\n?/g, `
`), s = n.match(/^---[ \t]*\n/);
  if (!s)
    return { frontmatter: null, body: n };
  const i = n.slice(s[0].length), r = i.match(/^---[ \t]*(?:\n|$)/m);
  if (!r || r.index === void 0)
    return { frontmatter: null, body: n };
  const o = i.slice(0, r.index).trim(), l = i.slice(r.index + r[0].length);
  return {
    frontmatter: o || null,
    body: l
  };
}
function Tu(e, t) {
  const n = (t ?? "").trim();
  if (!n || /[\u0000-\u001f]/.test(n))
    return { kind: "blocked", target: n };
  if (n.startsWith("#"))
    return { kind: "anchor", target: io(n.slice(1)) };
  if (n.startsWith("//") || n.startsWith("\\\\"))
    return { kind: "blocked", target: n };
  if (/^https?:\/\//i.test(n))
    return { kind: "external", target: n };
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n))
    return { kind: "blocked", target: n };
  const s = n.indexOf("#"), i = s >= 0 ? n.slice(0, s) : n, r = s >= 0 ? n.slice(s + 1) : "", o = r ? io(r) : void 0, l = i.indexOf("?"), a = l >= 0 ? i.slice(0, l) : i;
  if (!a)
    return { kind: "blocked", target: n };
  const c = io(a);
  if (c.startsWith("//") || c.startsWith("\\\\"))
    return { kind: "blocked", target: n };
  const f = e.replaceAll("\\", "/"), d = f.includes("/") ? f.slice(0, f.lastIndexOf("/")) : "persist", L = (c.startsWith("/") ? c.slice(1) : c.startsWith("persist/") ? c : `${d}/${c}`).replaceAll("\\", "/").split("/"), m = [];
  for (const V of L)
    if (!(!V || V === "."))
      if (V === "..") {
        if (m.length <= 1)
          return { kind: "blocked", target: n };
        m.pop();
      } else
        m.push(V);
  const M = dn(m.join("/"));
  return M ? o ? { kind: "internal", target: M, fragment: o } : { kind: "internal", target: M } : { kind: "blocked", target: n };
}
function Rm(e, t) {
  const n = e.toLowerCase().replace(/[`*_~[\]()<>!]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-").slice(0, 48) || "section";
  let s = `ttpr-h-${n}`;
  if (!t.has(s))
    return t.add(s), s;
  let i = 2;
  for (; t.has(`ttpr-h-${n}-${i}`); )
    i++;
  return s = `ttpr-h-${n}-${i}`, t.add(s), s;
}
function ei(e, t) {
  if (!e || e.length === 0)
    return t.replace(/\s+/g, " ").trim();
  let n = "";
  for (const i of e)
    switch (i.type) {
      case "text": {
        const r = i;
        r.tokens && r.tokens.length > 0 ? n += ei(r.tokens, r.text) : n += r.text;
        break;
      }
      case "escape":
      case "codespan": {
        n += i.text;
        break;
      }
      case "strong":
      case "em":
      case "del":
      case "link": {
        const r = i;
        r.tokens && r.tokens.length > 0 ? n += ei(r.tokens, r.text) : n += r.text;
        break;
      }
      case "image": {
        const r = i;
        r.tokens && r.tokens.length > 0 ? n += ei(r.tokens, r.text) : n += r.text;
        break;
      }
      case "br": {
        n += " ";
        break;
      }
      case "html": {
        n += i.text.replace(/<[^>]*>/g, "");
        break;
      }
      default: {
        "tokens" in i && Array.isArray(i.tokens) ? n += ei(i.tokens, "") : "text" in i && typeof i.text == "string" && (n += i.text);
        break;
      }
    }
  return n.replace(/\s+/g, " ").trim() || t.replace(/\s+/g, " ").trim();
}
function yn(e, t = 0, n = e.length) {
  let s = 0;
  for (let i = t; i < n; i++)
    e.charCodeAt(i) === 10 && s++;
  return s;
}
function Mm(e, t) {
  const n = t.indexOf(`
`), s = (n >= 0 ? t.slice(0, n) : t).trim();
  if (!s) return e.parentStartLine;
  const i = e.parentRaw.indexOf(s, e.searchOffset);
  return i < 0 ? e.parentStartLine : (e.searchOffset = i + s.length, e.parentStartLine + yn(e.parentRaw, 0, i));
}
function gr(e, t, n) {
  if (e.type === "heading") {
    const s = e;
    if (s.depth > 4) return;
    const i = ei(s.tokens, s.text), r = Rm(i, t.usedIds);
    if (t.chunkHeadingIds.push(r), i) {
      const o = n ? t.parentStartLine : Mm(t, s.raw ?? s.text);
      t.toc.push({
        id: r,
        level: s.depth,
        text: i,
        line: o,
        chunkIndex: t.chunkIndex
      });
    }
    return;
  }
  if (e.type === "blockquote") {
    const s = e;
    for (const i of s.tokens)
      gr(i, t, !1);
    return;
  }
  if (e.type === "list") {
    const s = e;
    for (const i of s.items)
      for (const r of i.tokens)
        gr(r, t, !1);
  }
}
function $m(e, t) {
  if (!e)
    return [{ index: 0, startLine: 1, endLine: 1, text: "" }];
  const n = e.split(`
`);
  if (!t || n.length <= rs)
    return [
      {
        index: 0,
        startLine: 1,
        endLine: n.length,
        text: e
      }
    ];
  const s = [];
  for (let i = 0; i < n.length; i += rs) {
    const r = Math.min(n.length, i + rs);
    s.push({
      index: s.length,
      startLine: i + 1,
      endLine: r,
      text: n.slice(i, r).join(`
`)
    });
  }
  return s;
}
function Eu(e, t) {
  const n = hl(e), s = n ? "markdown" : xu(e), i = t.replace(/\r\n?/g, `
`), r = Im.encode(t).length, o = t.length, l = t.length === 0 ? 0 : yn(i) + 1, a = l > ku || o > _u, { frontmatter: c, body: f } = n ? Su(t) : { frontmatter: null, body: i }, d = $m(i, a);
  if (!n) {
    const Q = f.split(`
`), fe = [];
    if (!a || Q.length <= rs)
      fe.push({
        index: 0,
        startLine: 1,
        endLine: Q.length,
        text: f,
        headingIds: []
      });
    else
      for (let se = 0; se < Q.length; se += rs) {
        const we = Math.min(Q.length, se + rs);
        fe.push({
          index: fe.length,
          startLine: se + 1,
          endLine: we,
          text: Q.slice(se, we).join(`
`),
          headingIds: []
        });
      }
    return {
      isMarkdown: !1,
      language: s,
      frontmatter: null,
      rawText: t,
      bodyText: f,
      totalLines: l,
      totalChars: o,
      totalBytes: r,
      isLarge: a,
      chunks: fe,
      rawChunks: d,
      toc: []
    };
  }
  const L = new ul({ gfm: !0, breaks: !0 }).lexer(f), m = L.links, M = /* @__PURE__ */ new Set(), V = [], k = [], b = f.length === 0 ? 1 : yn(f) + 1;
  if (!a) {
    const Q = [];
    let fe = 0, se = 1;
    for (const we of L) {
      const Se = we.raw ?? "";
      let pe = se;
      if (Se)
        if (f.startsWith(Se, fe))
          fe += Se.length, se += yn(Se);
        else {
          const qe = f.indexOf(Se, fe);
          qe >= fe && (se += yn(f, fe, qe), pe = se, fe = qe + Se.length), se += yn(Se);
        }
      gr(
        we,
        {
          chunkIndex: 0,
          usedIds: M,
          toc: V,
          chunkHeadingIds: Q,
          parentRaw: Se,
          parentStartLine: pe,
          searchOffset: 0
        },
        !0
      );
    }
    return k.push({
      index: 0,
      startLine: 1,
      endLine: b,
      text: f,
      headingIds: Q,
      tokens: [...L],
      links: m
    }), {
      isMarkdown: !0,
      language: s,
      frontmatter: c,
      rawText: t,
      bodyText: f,
      totalLines: l,
      totalChars: o,
      totalBytes: r,
      isLarge: !1,
      chunks: k,
      rawChunks: d,
      toc: V,
      links: m
    };
  }
  let v = [], $ = [], W = 1, T = 1, I = 0, F = 0, P = 1;
  const K = () => {
    if (v.length === 0) return;
    let Q = "";
    for (const fe of v)
      Q += fe.raw ?? "";
    k.push({
      index: k.length,
      startLine: W,
      endLine: Math.max(W, T),
      text: Q,
      headingIds: $,
      tokens: v,
      links: m
    }), v = [], $ = [], I = 0;
  };
  for (const Q of L) {
    const fe = Q.raw ?? "";
    let se = P, we = 0;
    if (fe)
      if (we = yn(fe), f.startsWith(fe, F))
        F += fe.length, P += we;
      else {
        const pe = f.indexOf(fe, F);
        pe >= F && (P += yn(f, F, pe), se = P, F = pe + fe.length), P += we;
      }
    const Se = fe.endsWith(`
`) ? Math.max(se, P - 1) : P;
    if (v.length > 0) {
      const pe = Math.max(1, se - W);
      (Q.type === "heading" && (pe >= Em || I >= Am) || Q.type !== "space" && (pe >= rs || I >= Cm)) && K();
    }
    v.length === 0 ? (W = se, T = Se) : Se > T && (T = Se), v.push(Q), I += fe.length, gr(
      Q,
      {
        chunkIndex: k.length,
        usedIds: M,
        toc: V,
        chunkHeadingIds: $,
        parentRaw: fe,
        parentStartLine: se,
        searchOffset: 0
      },
      !0
    );
  }
  return K(), k.length === 0 && k.push({
    index: 0,
    startLine: 1,
    endLine: b,
    text: f,
    headingIds: [],
    tokens: [],
    links: m
  }), {
    isMarkdown: !0,
    language: s,
    frontmatter: c,
    rawText: t,
    bodyText: f,
    totalLines: l,
    totalChars: o,
    totalBytes: r,
    isLarge: !0,
    chunks: k,
    rawChunks: d,
    toc: V,
    links: m
  };
}
function Ft(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function ka(e) {
  return e ? '<span class="ttpr-task-box is-checked" aria-hidden="true">☑</span>' : '<span class="ttpr-task-box" aria-hidden="true">☐</span>';
}
function Cu(e, t) {
  let n = 0;
  const s = new ul({
    gfm: !0,
    breaks: !0
  });
  return s.use({
    renderer: {
      heading({ tokens: i, depth: r }) {
        const o = this.parser.parseInline(i), l = r <= 4 ? t[n++] : void 0, a = l ? ` id="${Ft(l)}" data-ttpr-heading-id="${Ft(l)}"` : "";
        return `<h${r}${a}>${o}</h${r}>
`;
      },
      link({ href: i, title: r, tokens: o }) {
        const l = this.parser.parseInline(o), a = Tu(e.currentFilePath, i ?? ""), c = r ? ` title="${Ft(r)}"` : "";
        if (a.kind === "internal") {
          const f = a.fragment ? ` data-ttpr-fragment="${Ft(a.fragment)}"` : "";
          return `<a href="#ttpr-nav" class="ttpr-internal-link" data-ttpr-href="${Ft(a.target)}"${f}${c}>${l}</a>`;
        }
        return a.kind === "anchor" ? `<a href="#${Ft(a.target)}" class="ttpr-anchor-link"${c}>${l}</a>` : a.kind === "external" ? `<a href="${Ft(a.target)}" target="_blank" rel="noopener noreferrer"${c}>${l}</a>` : `<span class="ttpr-blocked-link"${c}>${l}</span>`;
      },
      checkbox({ checked: i }) {
        return ka(!!i);
      },
      listitem(i) {
        if (!i.task)
          return `<li>${this.parser.parse(i.tokens, !!i.loose)}</li>
`;
        const r = ka(!!i.checked);
        let o = "";
        if (i.loose) {
          const l = i.tokens[0];
          if (l && l.type === "paragraph") {
            const a = l;
            o += `<p>${r} ${this.parser.parseInline(a.tokens)}</p>
`, i.tokens.length > 1 && (o += this.parser.parse(i.tokens.slice(1), !0));
          } else if (l && l.type === "text") {
            let a = 0, c = "";
            for (; a < i.tokens.length && i.tokens[a].type === "text"; ) {
              const f = this.text(i.tokens[a]);
              c = a === 0 ? f : `${c}
${f}`, a++;
            }
            o += `<p>${r} ${c}</p>
`, a < i.tokens.length && (o += this.parser.parse(i.tokens.slice(a), !0));
          } else
            o += `${r} ${this.parser.parse(i.tokens, !0)}`;
        } else
          o += `${r} ${this.parser.parse(i.tokens, !1)}`;
        return `<li class="ttpr-task-item">${o}</li>
`;
      },
      code({ text: i, lang: r }) {
        const o = (r ?? "").trim().split(/\s+/)[0] ?? "", l = e.highlightCode?.(i, o), a = o ? ` class="language-${Ft(o)} hljs"` : ' class="hljs"', c = l ?? Ft(i);
        return `<pre class="ttpr-code-block"><code${a}>${c}</code></pre>
`;
      },
      table(i) {
        const r = i.header.map((l, a) => `<th${i.align[a] ? ` style="text-align:${i.align[a]}"` : ""}>${this.parser.parseInline(l.tokens)}</th>`).join(""), o = i.rows.map((l) => `<tr>${l.map((c, f) => `<td${i.align[f] ? ` style="text-align:${i.align[f]}"` : ""}>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`).join(`
`);
        return `<div class="ttpr-table-wrap"><table><thead><tr>${r}</tr></thead><tbody>${o}</tbody></table></div>
`;
      }
    }
  }), s;
}
function Pm(e, t) {
  const n = t.headingIds ?? e.headingIds;
  if (e.tokens) {
    const i = Cu(t, n).parser([...e.tokens]);
    return t.sanitizeHtml(typeof i == "string" ? i : "");
  }
  return gl(e.text, {
    ...t,
    headingIds: n,
    links: t.links ?? e.links
  });
}
function gl(e, t) {
  const n = t.headingIds ?? [], s = Cu(t, n);
  if (t.links && Object.keys(t.links).length > 0) {
    const r = new s.Lexer(s.defaults);
    Object.assign(r.tokens.links, t.links);
    const o = r.lex(e), l = s.parser(o);
    return t.sanitizeHtml(typeof l == "string" ? l : "");
  }
  const i = s.parse(e, { async: !1 });
  return t.sanitizeHtml(typeof i == "string" ? i : "");
}
function Au(e, t, n, s) {
  const r = s?.(e, t) ?? Ft(e), o = t ? ` class="language-${Ft(t)} hljs"` : ' class="hljs"';
  return n(`<pre class="ttpr-code-block ttpr-plain-file"><code${o}>${r}</code></pre>`);
}
const Om = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LARGE_DOC_CHAR_THRESHOLD: _u,
  LARGE_DOC_LINE_THRESHOLD: ku,
  detectLanguageFromPath: xu,
  extractFrontmatter: Su,
  isMarkdownPath: hl,
  prepareDocument: Eu,
  renderGfmChunk: gl,
  renderPlainCodeChunk: Au,
  renderPreparedChunk: Pm,
  resolvePersistLink: Tu
}, Symbol.toStringTag, { value: "Module" })), Dm = { class: "ttpr-tree-item-wrap" }, Nm = ["title"], Fm = {
  class: "ttpr-tree-caret",
  "aria-hidden": "true"
}, Hm = { class: "ttpr-tree-name" }, zm = {
  key: 0,
  class: "ttpr-dir-count"
}, Bm = ["title"], Um = {
  key: 0,
  class: "ttpr-tree-children"
}, Wm = /* @__PURE__ */ Gt({
  __name: "FileTreeNode",
  props: {
    node: {},
    depth: {},
    selectedPath: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, s = t, { t: i } = Mn(), r = /* @__PURE__ */ de(!0), o = me(() => n.node.diffKind), l = me(
      () => hl(n.node.name) ? "file-text" : "file-code"
    );
    function a(f) {
      return f === "added" ? i("files.badgeAdded") : f === "modified" ? i("files.badgeModified") : f === "deleted" ? i("files.badgeDeleted") : f === "unknown" ? i("files.badgeUnknown") : "";
    }
    function c() {
      n.node.kind === "directory" ? r.value = !r.value : s("select", n.node.path);
    }
    return (f, d) => {
      const g = Zf("FileTreeNode", !0);
      return x(), E("div", Dm, [
        p("button", {
          type: "button",
          class: xe(["ttpr-tree-row", {
            "is-dir": e.node.kind === "directory",
            "is-file": e.node.kind === "file",
            "is-selected": e.node.kind === "file" && e.node.path === e.selectedPath,
            "is-deleted": o.value === "deleted"
          }]),
          style: Dt({ paddingLeft: `${8 + e.depth * 15}px` }),
          title: e.node.path,
          onClick: c
        }, [
          p("span", Fm, [
            e.node.kind === "directory" ? (x(), Un(Pe, {
              key: 0,
              name: r.value ? "chevron-down" : "chevron-right",
              size: 12
            }, null, 8, ["name"])) : ie("", !0)
          ]),
          ye(Pe, {
            class: "ttpr-tree-icon",
            name: e.node.kind === "directory" ? r.value ? "folder-open" : "folder" : l.value,
            size: 14
          }, null, 8, ["name"]),
          p("span", Hm, _(e.node.name), 1),
          e.node.kind === "directory" && e.node.changedDescendants > 0 ? (x(), E("span", zm, _(e.node.changedDescendants), 1)) : e.node.kind === "file" && o.value && o.value !== "unchanged" ? (x(), E("span", {
            key: 1,
            class: xe(["ttpr-file-badge", `is-${o.value}`]),
            title: o.value === "unknown" ? C(i)("diff.unknownPresence") : void 0
          }, _(a(o.value)), 11, Bm)) : ie("", !0)
        ], 14, Nm),
        e.node.kind === "directory" && r.value && e.node.children.length > 0 ? (x(), E("div", Um, [
          (x(!0), E(le, null, Xe(e.node.children, (L) => (x(), Un(g, {
            key: L.path,
            node: L,
            depth: e.depth + 1,
            "selected-path": e.selectedPath,
            onSelect: d[0] || (d[0] = (m) => s("select", m))
          }, null, 8, ["node", "depth", "selected-path"]))), 128))
        ])) : ie("", !0)
      ]);
    };
  }
}), Vm = { class: "ttpr-pane ttpr-files-pane" }, jm = { class: "ttpr-pane-header" }, Gm = { class: "ttpr-pane-title" }, Km = { class: "ttpr-filter-toggle" }, qm = ["checked"], Ym = { class: "ttpr-pane-scroll" }, Xm = {
  key: 0,
  class: "ttpr-empty-small"
}, Zm = {
  key: 0,
  class: "ttpr-inline-hint is-warning ttpr-workspace-notice"
}, Jm = {
  key: 1,
  class: "ttpr-inline-hint"
}, Qm = {
  key: 2,
  class: "ttpr-tree-root"
}, ev = {
  key: 3,
  class: "ttpr-empty-small"
}, tv = { class: "ttpr-manual-row" }, nv = ["placeholder"], sv = {
  type: "submit",
  class: "ttpr-chip-btn"
}, iv = {
  key: 0,
  class: "ttpr-error-text"
}, rv = /* @__PURE__ */ Gt({
  __name: "FileTree",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = Mn(), s = /* @__PURE__ */ de(""), i = /* @__PURE__ */ de(null), r = me(() => {
      const l = t.controller.workspaceAvailability?.value;
      return l === "unavailable" ? n("files.workspaceUnavailable") : l === "suspected_slim" ? n("files.workspaceSuspectedSlim") : null;
    });
    async function o() {
      i.value = null;
      const l = s.value.trim();
      if (!l) return;
      const a = await t.controller.openManualPath(l);
      if (a.kind === "opened") {
        s.value = "";
        return;
      }
      if (a.kind !== "cancelled") {
        if (a.kind === "invalid") {
          i.value = n("files.manualInvalid");
          return;
        }
        a.kind === "missing" ? t.controller.showToast(n("reader.fileNotFound", { path: l })) : a.kind === "directory" ? t.controller.showToast(n("reader.directoryError", { path: l })) : a.kind === "unavailable" ? t.controller.showToast(n("reader.fileUnavailable", { path: l })) : a.kind === "error" && t.controller.showToast(n("reader.readError", { message: a.message }));
      }
    }
    return (l, a) => (x(), E("aside", Vm, [
      p("div", jm, [
        p("span", Gm, [
          ye(Pe, {
            name: "folder",
            size: 13
          }),
          p("span", null, _(C(n)("files.title")), 1)
        ]),
        p("label", Km, [
          p("input", {
            type: "checkbox",
            checked: e.controller.onlyChangedFiles.value,
            onChange: a[0] || (a[0] = (c) => e.controller.setOnlyChangedFiles(c.target.checked))
          }, null, 40, qm),
          p("span", null, _(e.controller.viewMode.value === "diff" ? C(n)("files.diffOnly") : C(n)("files.changedOnly")), 1)
        ])
      ]),
      p("div", Ym, [
        e.controller.manifestLoading.value ? (x(), E("div", Xm, _(C(n)("app.loading")), 1)) : (x(), E(le, { key: 1 }, [
          r.value ? (x(), E("div", Zm, _(r.value), 1)) : ie("", !0),
          e.controller.currentManifest.value?.mayBeIncomplete && e.controller.viewMode.value !== "diff" ? (x(), E("div", Jm, _(C(n)("files.manifestIncomplete")), 1)) : ie("", !0),
          e.controller.fileTree.value.length > 0 ? (x(), E("div", Qm, [
            (x(!0), E(le, null, Xe(e.controller.fileTree.value, (c) => (x(), Un(Wm, {
              key: c.path,
              node: c,
              depth: 0,
              "selected-path": e.controller.selectedFilePath.value,
              onSelect: a[1] || (a[1] = (f) => e.controller.selectFile(f))
            }, null, 8, ["node", "selected-path"]))), 128))
          ])) : (x(), E("div", ev, _(e.controller.onlyChangedFiles.value ? C(n)("files.emptyFiltered") : C(n)("files.empty")), 1))
        ], 64))
      ]),
      p("form", {
        class: "ttpr-manual-form",
        onSubmit: zt(o, ["prevent"])
      }, [
        p("div", tv, [
          Lc(p("input", {
            "onUpdate:modelValue": a[2] || (a[2] = (c) => s.value = c),
            type: "text",
            class: "ttpr-input",
            placeholder: C(n)("files.manualPlaceholder"),
            autocomplete: "off",
            spellcheck: "false",
            onInput: a[3] || (a[3] = (c) => i.value = null)
          }, null, 40, nv), [
            [rp, s.value]
          ]),
          p("button", sv, _(C(n)("files.manualOpen")), 1)
        ]),
        i.value ? (x(), E("div", iv, _(i.value), 1)) : ie("", !0)
      ], 32)
    ]));
  }
}), ov = { class: "ttpr-reader-shell" }, lv = {
  key: 0,
  class: "ttpr-reader-toolbar"
}, av = { class: "ttpr-reader-path-group" }, cv = ["title"], uv = {
  key: 0,
  class: "ttpr-dim ttpr-stats-pill"
}, fv = { class: "ttpr-reader-tools" }, dv = { class: "ttpr-chip-count" }, pv = {
  key: 1,
  class: "ttpr-large-notice"
}, hv = ["disabled"], gv = { class: "ttpr-reader-body-wrap" }, mv = {
  key: 0,
  class: "ttpr-empty-state"
}, vv = {
  key: 1,
  class: "ttpr-empty-state"
}, bv = {
  key: 2,
  class: "ttpr-empty-state"
}, yv = ["disabled"], wv = {
  key: 3,
  class: "ttpr-empty-state"
}, kv = {
  key: 4,
  class: "ttpr-empty-state"
}, _v = {
  key: 5,
  class: "ttpr-empty-state"
}, xv = {
  key: 6,
  class: "ttpr-empty-state ttpr-error-text"
}, Sv = {
  key: 7,
  class: "ttpr-reading-column"
}, Tv = {
  key: 0,
  class: "ttpr-frontmatter"
}, Ev = {
  key: 0,
  class: "ttpr-frontmatter-body"
}, Cv = {
  key: 1,
  class: "ttpr-raw-doc"
}, Av = {
  key: 0,
  class: "ttpr-chunk-line-tag"
}, Iv = { class: "ttpr-raw-pre" }, Lv = ["innerHTML"], Rv = ["disabled"], Mv = {
  key: 0,
  class: "ttpr-toc-pane"
}, $v = { class: "ttpr-toc-header" }, Pv = ["aria-label"], Ov = { class: "ttpr-toc-list" }, Dv = ["title", "onClick"], _a = 3, Nv = 3, ro = 420, xa = 1060, Fv = /* @__PURE__ */ Gt({
  __name: "MarkdownReader",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = Mn(), s = /* @__PURE__ */ de(null), i = /* @__PURE__ */ de(null), r = /* @__PURE__ */ de(_a), o = /* @__PURE__ */ de(!1), l = /* @__PURE__ */ de(!1), a = /* @__PURE__ */ de(!1), c = /* @__PURE__ */ de(!1), f = /* @__PURE__ */ de(!1), d = /* @__PURE__ */ de(
      typeof window < "u" ? window.innerWidth <= xa : !1
    );
    let g = null, L = null, m = null, M = null, V = 0, k = !1;
    const b = me(() => t.controller.activeFile.value), v = me(() => b.value.document ?? null), $ = me(() => t.controller.viewMode.value === "raw"), W = me(() => t.settings.state.markdownRenderer === "legacy"), T = me(() => v.value ? $.value ? v.value.rawChunks ?? v.value.chunks : v.value.chunks : []), I = me(() => T.value.length), F = me(() => {
      const A = Math.min(r.value, T.value.length);
      return T.value.slice(0, A);
    }), P = me(() => Math.max(0, I.value - F.value.length)), K = me(
      () => b.value.status === "ready" && !!v.value?.isMarkdown && !$.value && !W.value && (v.value?.toc.length ?? 0) > 0
    ), Q = me(
      () => d.value ? f.value : t.controller.showToc.value
    ), fe = me(() => (t.settings.state.markdownRenderer, $.value || !v.value ? [] : F.value.map((A) => ({
      index: A.index,
      startLine: A.startLine,
      endLine: A.endLine,
      html: t.controller.renderChunkHtml(A.index)
    })))), se = me(() => {
      const A = v.value?.totalBytes ?? v.value?.totalChars ?? 0;
      return Math.max(1, Math.round(A / 1024));
    });
    function we() {
      const A = window.innerWidth <= xa;
      A !== d.value && (d.value = A, A || (f.value = !1));
    }
    function Se() {
      d.value ? f.value = !f.value : t.controller.toggleToc();
    }
    function pe() {
      m !== null && (cancelAnimationFrame(m), m = null), a.value = !1;
    }
    function qe() {
      M !== null && (cancelAnimationFrame(M), M = null);
    }
    function ce() {
      l.value = !1, L !== null && (clearTimeout(L), L = null);
    }
    function bt() {
      V += 1, pe(), qe(), ce(), o.value = !1, f.value = !1, r.value = _a, s.value && (s.value.scrollTop = 0);
    }
    zn(
      () => `${t.controller.selectedVersionId.value ?? ""}::${b.value.path}::${b.value.file?.sha256 ?? ""}::${t.controller.viewMode.value}`,
      () => {
        bt();
      }
    );
    function kt() {
      const A = s.value, D = i.value;
      if (!A || !D) return !1;
      const N = A.getBoundingClientRect(), G = D.getBoundingClientRect();
      return N.height <= 0 && N.width <= 0 ? !1 : G.top <= N.bottom + ro && G.bottom >= N.top - ro;
    }
    function _t() {
      if (k || P.value <= 0 || a.value) return;
      qe();
      const A = V;
      ys(() => {
        k || A !== V || P.value <= 0 || a.value || (M = requestAnimationFrame(() => {
          M = null, !(k || A !== V || P.value <= 0 || a.value) && kt() && Qe();
        }));
      });
    }
    function Qe() {
      P.value <= 0 || (r.value = Math.min(I.value, r.value + Nv), _t());
    }
    function st(A, D) {
      pe(), qe();
      const N = Math.min(I.value, A + 1);
      if (r.value >= N) {
        D?.();
        return;
      }
      if (N - r.value <= 6) {
        r.value = N, ys(() => D?.());
        return;
      }
      const U = V;
      a.value = !0;
      const H = () => {
        if (k || U !== V) {
          m = null, a.value = !1;
          return;
        }
        r.value = Math.min(N, r.value + 4), r.value < N ? m = requestAnimationFrame(H) : (m = null, a.value = !1, ys(() => {
          !k && U === V && D?.();
        }));
      };
      m = requestAnimationFrame(H);
    }
    function xt() {
      I.value <= 0 || st(I.value - 1);
    }
    function Kt() {
      s.value && (typeof s.value.scrollTo == "function" ? s.value.scrollTo({ top: 0, behavior: "smooth" }) : s.value.scrollTop = 0);
    }
    function yt() {
      I.value <= 0 || st(I.value - 1, () => {
        s.value && (typeof s.value.scrollTo == "function" ? s.value.scrollTo({ top: s.value.scrollHeight, behavior: "smooth" }) : s.value.scrollTop = s.value.scrollHeight);
      });
    }
    function lt(A) {
      try {
        return decodeURIComponent(A);
      } catch {
        return A;
      }
    }
    function dt(A) {
      return A.toLowerCase().replace(/[`*_~[\]()<>!]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
    }
    function Te(A) {
      const D = v.value?.toc;
      if (!D || D.length === 0) return;
      const N = A.replace(/^#/, "");
      if (!N) return;
      const G = lt(N), U = /* @__PURE__ */ new Set([
        N.toLowerCase(),
        G.toLowerCase(),
        dt(N),
        dt(G)
      ]);
      return D.find((H) => {
        const Y = H.id.toLowerCase(), X = Y.startsWith("ttpr-h-") ? Y.slice(7) : Y, ee = H.text.toLowerCase(), re = dt(H.text);
        return U.has(Y) || U.has(X) || U.has(ee) || U.has(re);
      });
    }
    function qt(A) {
      d.value && (f.value = !1), st(A.chunkIndex, () => {
        const D = s.value;
        if (!D) return;
        const N = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(A.id) : A.id, G = D.querySelector(`[data-ttpr-heading-id="${N}"]`) ?? D.querySelector(`#${N}`);
        G && G.scrollIntoView?.({ behavior: "smooth", block: "start" });
      });
    }
    async function h() {
      const A = v.value?.rawText ?? b.value.file?.text;
      if (A === void 0) return;
      let D = !1;
      try {
        navigator.clipboard?.writeText && (await navigator.clipboard.writeText(A), D = !0);
      } catch {
        D = !1;
      }
      if (!D) {
        const N = document.createElement("textarea");
        N.value = A, N.style.position = "fixed", N.style.opacity = "0", document.body.appendChild(N);
        try {
          N.select(), D = !!(typeof document.execCommand == "function" && document.execCommand("copy"));
        } catch {
          D = !1;
        } finally {
          N.remove();
        }
      }
      D ? (l.value = !0, L !== null && clearTimeout(L), L = setTimeout(() => {
        l.value = !1, L = null;
      }, 1600)) : (ce(), t.controller.showToast(n("reader.copyFailed")));
    }
    async function y() {
      if (!c.value) {
        c.value = !0;
        try {
          const A = await t.controller.loadParentVersion();
          A.kind === "found" ? await t.controller.compareWithParent() : A.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : A.kind === "unavailable" && t.controller.showToast(n("versions.parentUnavailable"));
        } finally {
          c.value = !1;
        }
      }
    }
    async function O(A) {
      const N = A.target?.closest("a");
      if (!N) return;
      const G = N.getAttribute("data-ttpr-href");
      if (G) {
        A.preventDefault();
        const H = N.getAttribute("data-ttpr-fragment") ?? void 0, Y = await t.controller.navigateInternalLink(G, H);
        if (Y.kind === "opened") {
          const X = Y.fragment ?? H;
          if (X && (await ys(), b.value.path === Y.path && b.value.status === "ready" && !W.value)) {
            const ee = Te(X);
            ee && qt(ee);
          }
          return;
        }
        if (Y.kind === "cancelled") return;
        Y.kind === "missing" ? t.controller.showToast(n("reader.linkNotFound", { path: G })) : Y.kind === "directory" ? t.controller.showToast(n("reader.directoryError", { path: G })) : Y.kind === "unavailable" ? t.controller.showToast(n("reader.linkUnconfirmed", { path: G })) : Y.kind === "invalid" ? t.controller.showToast(n("reader.externalLinkBlocked", { href: G })) : Y.kind === "error" && t.controller.showToast(n("reader.readError", { message: Y.message }));
        return;
      }
      const U = N.getAttribute("href") ?? "";
      if (U.startsWith("#") && U.length > 1) {
        A.preventDefault();
        const H = U.slice(1);
        if (!W.value) {
          const ee = Te(H);
          ee && qt(ee);
          return;
        }
        const Y = lt(H), X = s.value;
        if (X) {
          const ee = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(Y) : Y, re = X.querySelector(`#${ee}`);
          if (re) {
            re.scrollIntoView?.({ behavior: "smooth", block: "start" });
            return;
          }
        }
        t.controller.showToast(n("reader.legacyTocUnavailable"));
      }
    }
    function q() {
      g?.disconnect(), g = null, !(typeof IntersectionObserver > "u" || !s.value || !i.value) && (g = new IntersectionObserver(
        (A) => {
          A.some((D) => D.isIntersecting) && Qe();
        },
        {
          root: s.value,
          rootMargin: `${ro}px 0px`
        }
      ), g.observe(i.value));
    }
    return zn(
      [s, i, () => P.value > 0],
      () => {
        ys(() => q());
      },
      { flush: "post" }
    ), Cr(() => {
      typeof window < "u" && (we(), window.addEventListener("resize", we)), q();
    }), Ar(() => {
      k = !0, typeof window < "u" && window.removeEventListener("resize", we), g?.disconnect(), g = null, pe(), qe(), ce();
    }), (A, D) => (x(), E("section", ov, [
      b.value.path ? (x(), E("div", lv, [
        p("div", av, [
          p("span", {
            class: "ttpr-mono ttpr-reader-path",
            title: b.value.path
          }, _(b.value.path), 9, cv),
          v.value ? (x(), E("span", uv, _(C(n)("reader.linesStats", { lines: v.value.totalLines, chars: v.value.totalChars })), 1)) : ie("", !0)
        ]),
        p("div", fv, [
          v.value?.isLarge ? (x(), E("button", {
            key: 0,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: Kt
          }, [
            ye(Pe, {
              name: "arrow-up",
              size: 12
            }),
            p("span", null, _(C(n)("reader.jumpTop")), 1)
          ])) : ie("", !0),
          v.value?.isLarge ? (x(), E("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn is-accent",
            onClick: yt
          }, [
            ye(Pe, {
              name: "arrow-down",
              size: 12
            }),
            p("span", null, _(C(n)("reader.jumpBottom")), 1)
          ])) : ie("", !0),
          K.value ? (x(), E("button", {
            key: 2,
            type: "button",
            class: xe(["ttpr-chip-btn ttpr-toc-toggle-btn", { "is-active": Q.value }]),
            onClick: Se
          }, [
            ye(Pe, {
              name: "toc",
              size: 12
            }),
            p("span", null, _(C(n)("reader.toc")), 1),
            p("span", dv, _(v.value.toc.length), 1)
          ], 2)) : ie("", !0),
          b.value.status === "ready" ? (x(), E("button", {
            key: 3,
            type: "button",
            class: "ttpr-chip-btn ttpr-copy-btn",
            onClick: h
          }, [
            ye(Pe, {
              name: l.value ? "check" : "copy",
              size: 12
            }, null, 8, ["name"]),
            p("span", null, _(l.value ? C(n)("reader.copied") : C(n)("reader.copy")), 1)
          ])) : ie("", !0)
        ])
      ])) : ie("", !0),
      b.value.status === "ready" && v.value?.isLarge ? (x(), E("div", pv, [
        p("span", null, _(C(n)("reader.largeFileNotice", { lines: v.value.totalLines, kb: se.value })) + " · " + _(C(n)("reader.chunkProgress", {
          loaded: F.value.length,
          total: I.value,
          lines: v.value.totalLines
        })), 1),
        P.value > 0 ? (x(), E("button", {
          key: 0,
          type: "button",
          class: "ttpr-chip-btn",
          disabled: a.value,
          onClick: xt
        }, _(C(n)("reader.loadAllChunks")), 9, hv)) : ie("", !0)
      ])) : ie("", !0),
      p("div", gv, [
        p("div", {
          ref_key: "scrollEl",
          ref: s,
          class: "ttpr-reader-scroll"
        }, [
          b.value.status === "idle" ? (x(), E("div", mv, [
            ye(Pe, {
              name: "file-text",
              size: 26,
              class: "ttpr-empty-icon"
            }),
            p("span", null, _(C(n)("reader.selectFile")), 1)
          ])) : b.value.status === "loading" ? (x(), E("div", vv, _(C(n)("app.loading")), 1)) : b.value.status === "deleted" ? (x(), E("div", bv, [
            p("p", null, _(C(n)("reader.fileDeletedInVersion", { path: b.value.path })), 1),
            e.controller.selectedParentVersion.value ? (x(), E("button", {
              key: 0,
              type: "button",
              class: "ttpr-btn",
              onClick: D[0] || (D[0] = (N) => e.controller.compareWithParent())
            }, _(C(n)("versions.compareParent")), 1)) : e.controller.parentResolution?.value.kind === "not_loaded" ? (x(), E("button", {
              key: 1,
              type: "button",
              class: "ttpr-btn",
              disabled: c.value,
              onClick: y
            }, _(c.value ? C(n)("versions.loadingEarlier") : C(n)("versions.loadParent")), 9, yv)) : ie("", !0)
          ])) : b.value.status === "missing" ? (x(), E("div", wv, _(C(n)("reader.fileNotFound", { path: b.value.path })), 1)) : b.value.status === "unavailable" ? (x(), E("div", kv, _(C(n)("reader.fileUnavailable", { path: b.value.path })), 1)) : b.value.status === "directory" ? (x(), E("div", _v, _(C(n)("reader.directoryError", { path: b.value.path })), 1)) : b.value.status === "error" ? (x(), E("div", xv, _(C(n)("reader.readError", { message: b.value.errorMessage ?? "" })), 1)) : b.value.status === "ready" && v.value ? (x(), E("div", Sv, [
            v.value.frontmatter && !$.value ? (x(), E("div", Tv, [
              p("button", {
                type: "button",
                class: "ttpr-frontmatter-toggle",
                onClick: D[1] || (D[1] = (N) => o.value = !o.value)
              }, [
                ye(Pe, {
                  name: o.value ? "chevron-down" : "chevron-right",
                  size: 13
                }, null, 8, ["name"]),
                p("span", null, _(C(n)("reader.frontmatter")), 1)
              ]),
              o.value ? (x(), E("pre", Ev, _(v.value.frontmatter), 1)) : ie("", !0)
            ])) : ie("", !0),
            $.value ? (x(), E("div", Cv, [
              (x(!0), E(le, null, Xe(F.value, (N) => (x(), E("div", {
                key: `raw-${N.index}`,
                class: "ttpr-chunk-block ttpr-raw-chunk"
              }, [
                I.value > 1 ? (x(), E("div", Av, " L" + _(N.startLine) + "–" + _(N.endLine), 1)) : ie("", !0),
                p("pre", Iv, _(N.text), 1)
              ]))), 128))
            ])) : (x(), E("article", {
              key: 2,
              class: "ttpr-markdown-body",
              onClick: O
            }, [
              (x(!0), E(le, null, Xe(fe.value, (N) => (x(), E("section", {
                key: `md-${N.index}`,
                class: "ttpr-chunk-block",
                innerHTML: N.html
              }, null, 8, Lv))), 128))
            ])),
            P.value > 0 ? (x(), E("div", {
              key: 3,
              ref_key: "sentinelEl",
              ref: i,
              class: "ttpr-chunk-footer"
            }, [
              p("button", {
                type: "button",
                class: "ttpr-btn",
                onClick: Qe
              }, _(C(n)("reader.loadMoreChunks", { n: P.value })), 1),
              p("button", {
                type: "button",
                class: "ttpr-btn ttpr-btn-ghost",
                disabled: a.value,
                onClick: xt
              }, _(C(n)("reader.loadAllChunks")), 9, Rv)
            ], 512)) : ie("", !0)
          ])) : ie("", !0)
        ], 512),
        K.value && Q.value ? (x(), E("aside", Mv, [
          p("div", $v, [
            p("span", null, _(C(n)("reader.toc")), 1),
            d.value ? (x(), E("button", {
              key: 0,
              type: "button",
              class: "ttpr-ghost-icon-btn ttpr-toc-close-btn",
              "aria-label": C(n)("app.close"),
              onClick: D[2] || (D[2] = (N) => f.value = !1)
            }, [
              ye(Pe, {
                name: "close",
                size: 13
              })
            ], 8, Pv)) : ie("", !0)
          ]),
          p("nav", Ov, [
            (x(!0), E(le, null, Xe(v.value.toc, (N) => (x(), E("button", {
              key: N.id,
              type: "button",
              class: xe(["ttpr-toc-item", `is-level-${N.level}`]),
              title: N.text,
              onClick: (G) => qt(N)
            }, _(N.text), 11, Dv))), 128))
          ])
        ])) : ie("", !0)
      ])
    ]));
  }
}), Hv = { class: "ttpr-pane ttpr-versions-pane" }, zv = { class: "ttpr-pane-header" }, Bv = { class: "ttpr-pane-title" }, Uv = { class: "ttpr-pane-count" }, Wv = { class: "ttpr-pane-scroll" }, Vv = {
  key: 0,
  class: "ttpr-inline-hint"
}, jv = {
  key: 1,
  class: "ttpr-inline-hint ttpr-parent-hint"
}, Gv = ["disabled"], Kv = {
  key: 2,
  class: "ttpr-inline-hint is-warning ttpr-parent-hint"
}, qv = ["onClick", "onKeydown"], Yv = { class: "ttpr-version-top" }, Xv = { class: "ttpr-floor-label" }, Zv = { class: "ttpr-version-badges" }, Jv = {
  key: 0,
  class: "ttpr-pill ttpr-pill-accent"
}, Qv = {
  key: 1,
  class: "ttpr-pill ttpr-pill-base"
}, eb = {
  key: 2,
  class: "ttpr-pill ttpr-pill-target"
}, tb = {
  key: 0,
  class: "ttpr-version-snippet"
}, nb = { class: "ttpr-version-foot" }, sb = ["title", "disabled", "onClick"], ib = {
  key: 1,
  class: "ttpr-swipes-wrap"
}, rb = ["onClick"], ob = {
  key: 0,
  class: "ttpr-swipe-list"
}, lb = ["onClick", "onKeydown"], ab = { class: "ttpr-swipe-row" }, cb = { class: "ttpr-mono" }, ub = {
  key: 0,
  class: "ttpr-pill"
}, fb = { class: "ttpr-dim ttpr-mono" }, db = { class: "ttpr-swipe-row" }, pb = ["disabled", "onClick"], hb = { class: "ttpr-load-more" }, gb = ["disabled"], mb = {
  key: 1,
  class: "ttpr-dim ttpr-center-note"
}, vb = /* @__PURE__ */ Gt({
  __name: "VersionList",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = Mn(), s = /* @__PURE__ */ de(/* @__PURE__ */ new Set()), i = /* @__PURE__ */ de(null);
    function r(M) {
      return M.activeVersion?.runId ?? M.swipes[0]?.runId ?? String(M.messageIndex);
    }
    function o(M) {
      return s.value.has(r(M));
    }
    function l(M) {
      const V = r(M), k = new Set(s.value);
      k.has(V) ? k.delete(V) : k.add(V), s.value = k;
    }
    zn(
      () => t.controller.chatEpoch?.value,
      () => {
        s.value = /* @__PURE__ */ new Set(), i.value = null;
      }
    );
    function a(M) {
      return M ? t.controller.viewMode.value === "diff" ? t.controller.compareTargetId.value === M.id || t.controller.compareBaseId.value === M.id : t.controller.selectedVersionId.value === M.id : !1;
    }
    function c(M) {
      return t.controller.viewMode.value !== "diff" ? null : t.controller.compareTargetId.value === M.id ? "target" : t.controller.compareBaseId.value === M.id ? "base" : null;
    }
    function f(M) {
      return ui(M, t.controller.floors.value) !== null;
    }
    function d(M) {
      t.controller.mobileTab.value = t.controller.viewMode.value === "diff" ? "content" : "files", t.controller.selectVersion(M.id);
    }
    async function g(M) {
      if (i.value !== M.id) {
        if (f(M)) {
          t.controller.mobileTab.value = "content", await t.controller.compareWithParent(M.id);
          return;
        }
        if (typeof t.controller.loadParentVersion == "function") {
          i.value = M.id;
          try {
            const V = await t.controller.loadParentVersion(M.id);
            V.kind === "found" ? (t.controller.mobileTab.value = "content", await t.controller.compareWithParent(M.id)) : V.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : V.kind === "unavailable" ? t.controller.showToast(n("versions.parentUnavailable")) : V.kind === "root" && t.controller.showToast(n("versions.noParent"));
          } finally {
            i.value === M.id && (i.value = null);
          }
          return;
        }
        t.controller.mobileTab.value = "content", await t.controller.compareWithParent(M.id);
      }
    }
    async function L() {
      const M = t.controller.selectedVersionId.value ?? "__selected__";
      if (!i.value) {
        i.value = M;
        try {
          const V = await t.controller.loadParentVersion();
          V.kind === "found" ? t.controller.viewMode.value === "diff" && await t.controller.compareWithParent() : V.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : V.kind === "unavailable" && t.controller.showToast(n("versions.parentUnavailable"));
        } finally {
          i.value === M && (i.value = null);
        }
      }
    }
    function m(M) {
      return M.activeVersion ?? M.swipes[0] ?? null;
    }
    return (M, V) => (x(), E("aside", Hv, [
      p("div", zv, [
        p("span", Bv, [
          ye(Pe, {
            name: "layers",
            size: 13
          }),
          p("span", null, _(C(n)("versions.title")), 1)
        ]),
        p("span", Uv, _(e.controller.floors.value.length), 1)
      ]),
      p("div", Wv, [
        e.controller.hasColdSwipesAny.value ? (x(), E("div", Vv, _(C(n)("versions.coldSwipeHint")), 1)) : ie("", !0),
        e.controller.selectedVersion.value && e.controller.parentResolution?.value.kind === "not_loaded" ? (x(), E("div", jv, [
          p("span", null, _(C(n)("versions.parentNotLoaded")), 1),
          p("button", {
            type: "button",
            class: "ttpr-chip-btn ttpr-load-parent-btn",
            disabled: i.value !== null || e.controller.loadingEarlier.value,
            onClick: L
          }, _(i.value !== null ? C(n)("versions.loadingEarlier") : C(n)("versions.loadParent")), 9, Gv)
        ])) : e.controller.selectedVersion.value && e.controller.parentResolution?.value.kind === "unavailable" ? (x(), E("div", Kv, _(C(n)("versions.parentUnavailable")), 1)) : ie("", !0),
        (x(!0), E(le, null, Xe(e.controller.floors.value, (k) => (x(), E("div", {
          key: r(k),
          class: "ttpr-floor-group"
        }, [
          m(k) ? (x(), E("div", {
            key: 0,
            class: xe(["ttpr-version-row", {
              "is-selected": a(m(k)),
              "is-compare-base": c(m(k)) === "base",
              "is-compare-target": c(m(k)) === "target"
            }]),
            role: "button",
            tabindex: "0",
            onClick: (b) => d(m(k)),
            onKeydown: [
              ss(zt((b) => d(m(k)), ["self", "prevent"]), ["enter"]),
              ss(zt((b) => d(m(k)), ["self", "prevent"]), ["space"])
            ]
          }, [
            p("div", Yv, [
              p("span", Xv, _(C(n)("versions.floor", { n: k.messageIndex })), 1),
              p("div", Zv, [
                m(k).id === e.controller.latestStableVersionId.value ? (x(), E("span", Jv, _(C(n)("versions.latest")), 1)) : ie("", !0),
                c(m(k)) === "base" ? (x(), E("span", Qv, " BASE ")) : c(m(k)) === "target" ? (x(), E("span", eb, " NEW ")) : ie("", !0)
              ])
            ]),
            k.previewSnippet ? (x(), E("div", tb, _(k.previewSnippet), 1)) : ie("", !0),
            p("div", nb, [
              p("span", {
                class: xe(["ttpr-change-tag", { "has-changes": m(k).changeCount > 0 }])
              }, _(m(k).changeCount > 0 ? C(n)("versions.changes", { n: m(k).changeCount }) : C(n)("versions.noChanges")), 3),
              m(k).baseStateId ? (x(), E("button", {
                key: 0,
                type: "button",
                class: "ttpr-compare-quick",
                title: C(n)("versions.compareParent"),
                disabled: i.value === m(k).id,
                onClick: zt((b) => g(m(k)), ["stop"]),
                onKeydown: V[0] || (V[0] = ss(zt(() => {
                }, ["stop"]), ["enter"]))
              }, [
                ye(Pe, {
                  name: "diff",
                  size: 12
                }),
                p("span", null, _(C(n)("reader.modeDiff")), 1)
              ], 40, sb)) : ie("", !0)
            ])
          ], 42, qv)) : ie("", !0),
          k.swipes.length > 1 ? (x(), E("div", ib, [
            p("button", {
              type: "button",
              class: "ttpr-swipe-toggle",
              onClick: (b) => l(k)
            }, [
              ye(Pe, {
                name: o(k) ? "chevron-down" : "chevron-right",
                size: 12
              }, null, 8, ["name"]),
              p("span", null, _(o(k) ? C(n)("versions.hideSwipes") : C(n)("versions.moreSwipes", { n: k.swipes.length })), 1)
            ], 8, rb),
            o(k) ? (x(), E("div", ob, [
              (x(!0), E(le, null, Xe(k.swipes, (b) => (x(), E("div", {
                key: b.id,
                class: xe(["ttpr-swipe-item", {
                  "is-selected": a(b),
                  "is-compare-base": c(b) === "base",
                  "is-compare-target": c(b) === "target"
                }]),
                role: "button",
                tabindex: "0",
                onClick: (v) => d(b),
                onKeydown: [
                  ss(zt((v) => d(b), ["self", "prevent"]), ["enter"]),
                  ss(zt((v) => d(b), ["self", "prevent"]), ["space"])
                ]
              }, [
                p("div", ab, [
                  p("span", cb, _(C(n)("versions.swipe", { n: b.swipeIndex })), 1),
                  b.isActiveSwipe ? (x(), E("span", ub, _(C(n)("versions.activeSwipe")), 1)) : ie("", !0),
                  p("span", fb, _(C(el)(b.stateId, 6)), 1)
                ]),
                p("div", db, [
                  p("span", {
                    class: xe(["ttpr-change-tag", { "has-changes": b.changeCount > 0 }])
                  }, _(b.changeCount > 0 ? C(n)("versions.changes", { n: b.changeCount }) : C(n)("versions.noChanges")), 3),
                  b.baseStateId ? (x(), E("button", {
                    key: 0,
                    type: "button",
                    class: "ttpr-compare-quick",
                    disabled: i.value === b.id,
                    onClick: zt((v) => g(b), ["stop"]),
                    onKeydown: V[1] || (V[1] = ss(zt(() => {
                    }, ["stop"]), ["enter"]))
                  }, [
                    ye(Pe, {
                      name: "diff",
                      size: 11
                    }),
                    p("span", null, _(C(n)("reader.modeDiff")), 1)
                  ], 40, pb)) : ie("", !0)
                ])
              ], 42, lb))), 128))
            ])) : ie("", !0)
          ])) : ie("", !0)
        ]))), 128)),
        p("div", hb, [
          e.controller.hasMoreHistory.value ? (x(), E("button", {
            key: 0,
            type: "button",
            class: "ttpr-btn ttpr-btn-block",
            disabled: e.controller.loadingEarlier.value,
            onClick: V[2] || (V[2] = (k) => e.controller.loadEarlierFloors())
          }, _(e.controller.loadingEarlier.value ? C(n)("versions.loadingEarlier") : C(n)("versions.loadEarlier")), 9, gb)) : e.controller.floors.value.length > 0 ? (x(), E("div", mb, _(C(n)("versions.allLoaded")), 1)) : ie("", !0)
        ])
      ])
    ]));
  }
}), bb = ["aria-label"], yb = { class: "ttpr-header" }, wb = { class: "ttpr-header-left" }, kb = ["title"], _b = {
  class: "ttpr-brand-mark",
  "aria-hidden": "true"
}, xb = { class: "ttpr-breadcrumb" }, Sb = { class: "ttpr-brand-name" }, Tb = { class: "ttpr-crumb-floor" }, Eb = ["title"], Cb = ["title"], Ab = { class: "ttpr-mono" }, Ib = {
  key: 0,
  class: "ttpr-popover ttpr-meta-popover"
}, Lb = { class: "ttpr-popover-title" }, Rb = { class: "ttpr-meta-dl" }, Mb = { class: "ttpr-mono" }, $b = { class: "ttpr-mono" }, Pb = { class: "ttpr-mono" }, Ob = { class: "ttpr-header-center" }, Db = { class: "ttpr-segmented" }, Nb = { class: "ttpr-header-right" }, Fb = ["title"], Hb = { class: "ttpr-appearance-label" }, zb = ["title", "disabled"], Bb = ["title"], Ub = {
  key: 0,
  class: "ttpr-banner is-running"
}, Wb = {
  key: 1,
  class: "ttpr-banner is-new"
}, Vb = { class: "ttpr-banner-actions" }, jb = {
  key: 2,
  class: "ttpr-banner is-error",
  role: "alert"
}, Gb = { class: "ttpr-banner-actions" }, Kb = ["disabled"], qb = {
  key: 3,
  class: "ttpr-mobile-tabs"
}, Yb = { class: "ttpr-body" }, Xb = {
  key: 0,
  class: "ttpr-empty-state"
}, Zb = {
  key: 1,
  class: "ttpr-empty-state"
}, Jb = {
  key: 2,
  class: "ttpr-empty-state"
}, Qb = {
  key: 3,
  class: "ttpr-empty-state ttpr-error-text"
}, ey = {
  key: 4,
  class: "ttpr-empty-state"
}, ty = { class: "ttpr-empty-title" }, ny = { class: "ttpr-dim ttpr-empty-sub" }, sy = {
  key: 0,
  class: "ttpr-dim ttpr-small-text"
}, iy = ["disabled"], ry = ["data-mobile-tab"], oy = { class: "ttpr-content-pane" }, ly = { class: "ttpr-footer" }, ay = { class: "ttpr-dim" }, cy = {
  key: 0,
  class: "ttpr-toast"
}, uy = /* @__PURE__ */ Gt({
  __name: "ReaderModal",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = Mn(), s = /* @__PURE__ */ de(!1), i = /* @__PURE__ */ de(!1), r = /* @__PURE__ */ de(!1), o = /* @__PURE__ */ de(!1), l = /* @__PURE__ */ de(null), a = /* @__PURE__ */ de(null), c = /* @__PURE__ */ de(null);
    let f = null;
    const d = me(() => t.controller.selectedVersion.value), g = me(
      () => _i.find((P) => P.id === t.settings.state.theme) ?? _i[0]
    ), L = me(
      () => n(`appearance.theme.${g.value.id}`)
    ), m = me(() => {
      const P = t.controller.selectedFilePath.value;
      return P ? P.startsWith("persist/") ? P.slice(8) : P : "";
    }), M = me(() => t.controller.floors.value.length === 0 ? null : t.controller.refreshError?.value || t.controller.globalError.value || null), V = me(
      () => r.value ? null : M.value
    );
    zn(
      [M, () => t.controller.loading.value],
      ([P, K]) => {
        (K || P !== null) && (r.value = !1);
      }
    ), zn(
      () => t.controller.floors.value.length,
      (P) => {
        P > 0 && (o.value = !1);
      }
    );
    function k(P) {
      const K = [
        "button:not([disabled])",
        "[href]",
        "input:not([disabled])",
        "select:not([disabled])",
        "textarea:not([disabled])",
        '[tabindex]:not([tabindex="-1"])'
      ].join(",");
      return Array.from(P.querySelectorAll(K)).filter(
        (Q) => !Q.hasAttribute("hidden") && Q.getAttribute("aria-hidden") !== "true"
      );
    }
    function b() {
      const P = l.value;
      P && (P.contains(document.activeElement) || P.focus({ preventScroll: !0 }));
    }
    zn(
      () => t.controller.isOpen.value,
      (P) => {
        if (P) {
          const K = document.activeElement;
          K instanceof HTMLElement && (!l.value || !l.value.contains(K)) && (f = K);
        } else
          s.value = !1, i.value = !1, o.value = !1;
      }
    ), zn(
      () => t.controller.isOpen.value,
      (P) => {
        if (P)
          b();
        else {
          const K = f;
          f = null, K && K.isConnected && K.focus({ preventScroll: !0 });
        }
      },
      { flush: "post" }
    );
    function v() {
      t.settings.update({ focusMode: !t.settings.state.focusMode });
    }
    function $() {
      s.value = !s.value, s.value && (i.value = !1);
    }
    function W() {
      i.value = !i.value, i.value && (s.value = !1);
    }
    async function T() {
      o.value = !0, await t.controller.loadEarlierFloors();
    }
    function I(P) {
      if (t.controller.isOpen.value) {
        if (P.key === "Escape") {
          P.preventDefault(), P.stopPropagation(), P.stopImmediatePropagation?.(), s.value ? s.value = !1 : i.value ? i.value = !1 : t.controller.close();
          return;
        }
        if (P.key === "Tab" && l.value) {
          const K = k(l.value);
          if (K.length === 0) {
            P.preventDefault(), l.value.focus({ preventScroll: !0 });
            return;
          }
          const Q = K[0], fe = K[K.length - 1], se = document.activeElement;
          P.shiftKey ? (!se || se === Q || se === l.value || !l.value.contains(se)) && (P.preventDefault(), fe.focus({ preventScroll: !0 })) : (!se || se === fe || !l.value.contains(se)) && (P.preventDefault(), Q.focus({ preventScroll: !0 }));
        }
      }
    }
    function F(P) {
      const K = P.target;
      s.value && a.value && K && !a.value.contains(K) && (s.value = !1), i.value && c.value && K && !c.value.contains(K) && (i.value = !1);
    }
    return Cr(() => {
      if (window.addEventListener("keydown", I, !0), document.addEventListener("pointerdown", F), t.controller.isOpen.value) {
        const P = document.activeElement;
        P instanceof HTMLElement && (!l.value || !l.value.contains(P)) && (f = P), b();
      }
    }), Ar(() => {
      window.removeEventListener("keydown", I, !0), document.removeEventListener("pointerdown", F), f = null;
    }), (P, K) => e.controller.isOpen.value ? (x(), E("div", {
      key: 0,
      class: "ttpr-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": C(n)("app.title"),
      onClick: K[14] || (K[14] = zt((Q) => e.controller.close(), ["self"]))
    }, [
      p("div", {
        ref_key: "modalEl",
        ref: l,
        class: "ttpr-modal",
        tabindex: "-1"
      }, [
        p("header", yb, [
          p("div", wb, [
            e.controller.floors.value.length > 0 ? (x(), E("button", {
              key: 0,
              type: "button",
              class: xe(["ttpr-ghost-icon-btn ttpr-focus-toggle", { "is-active": e.settings.state.focusMode }]),
              title: e.settings.state.focusMode ? C(n)("appearance.focusExit") : C(n)("appearance.focusEnter"),
              onClick: v
            }, [
              ye(Pe, {
                name: "panel-left",
                size: 16
              })
            ], 10, kb)) : ie("", !0),
            p("span", _b, [
              ye(Pe, {
                name: "book",
                size: 16
              })
            ]),
            p("div", xb, [
              p("span", Sb, _(C(n)("app.title")), 1),
              d.value ? (x(), E(le, { key: 0 }, [
                K[16] || (K[16] = p("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                p("span", Tb, _(C(n)("versions.floor", { n: d.value.messageIndex })), 1),
                m.value ? (x(), E(le, { key: 0 }, [
                  K[15] || (K[15] = p("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                  p("span", {
                    class: "ttpr-crumb-file",
                    title: e.controller.selectedFilePath.value ?? ""
                  }, _(m.value), 9, Eb)
                ], 64)) : ie("", !0)
              ], 64)) : ie("", !0)
            ]),
            d.value ? (x(), E("div", {
              key: 1,
              ref_key: "metaWrapEl",
              ref: c,
              class: "ttpr-popover-anchor"
            }, [
              p("button", {
                type: "button",
                class: xe(["ttpr-meta-trigger", { "is-active": i.value }]),
                title: C(n)("appearance.metaDetails"),
                onClick: W
              }, [
                ye(Pe, {
                  name: "info",
                  size: 13
                }),
                p("span", Ab, _(C(el)(d.value.stateId, 7)), 1)
              ], 10, Cb),
              i.value ? (x(), E("div", Ib, [
                p("div", Lb, _(C(n)("appearance.metaDetails")), 1),
                p("dl", Rb, [
                  p("dt", null, _(C(n)("versions.floor", { n: d.value.messageIndex })), 1),
                  p("dd", null, _(C(n)("versions.swipe", { n: d.value.swipeIndex })), 1),
                  p("dt", null, _(C(n)("meta.stateId")), 1),
                  p("dd", Mb, _(d.value.stateId), 1),
                  p("dt", null, _(C(n)("meta.baseId")), 1),
                  p("dd", $b, _(d.value.baseStateId ?? C(n)("meta.rootState")), 1),
                  p("dt", null, _(C(n)("meta.runId")), 1),
                  p("dd", Pb, _(d.value.runId), 1),
                  p("dt", null, _(C(n)("meta.changeCount")), 1),
                  p("dd", null, _(d.value.changeCount), 1)
                ])
              ])) : ie("", !0)
            ], 512)) : ie("", !0)
          ]),
          p("div", Ob, [
            p("div", Db, [
              p("button", {
                type: "button",
                class: xe(["ttpr-seg-btn", { "is-active": e.controller.viewMode.value === "rendered" }]),
                onClick: K[0] || (K[0] = (Q) => e.controller.setViewMode("rendered"))
              }, [
                ye(Pe, {
                  name: "eye",
                  size: 13
                }),
                p("span", null, _(C(n)("reader.modeRendered")), 1)
              ], 2),
              p("button", {
                type: "button",
                class: xe(["ttpr-seg-btn", { "is-active": e.controller.viewMode.value === "raw" }]),
                onClick: K[1] || (K[1] = (Q) => e.controller.setViewMode("raw"))
              }, [
                ye(Pe, {
                  name: "code",
                  size: 13
                }),
                p("span", null, _(C(n)("reader.modeRaw")), 1)
              ], 2),
              p("button", {
                type: "button",
                class: xe(["ttpr-seg-btn", { "is-active": e.controller.viewMode.value === "diff" }]),
                onClick: K[2] || (K[2] = (Q) => e.controller.setViewMode("diff"))
              }, [
                ye(Pe, {
                  name: "diff",
                  size: 13
                }),
                p("span", null, _(C(n)("reader.modeDiff")), 1)
              ], 2)
            ])
          ]),
          p("div", Nb, [
            p("div", {
              ref_key: "appearanceWrapEl",
              ref: a,
              class: "ttpr-popover-anchor"
            }, [
              p("button", {
                type: "button",
                class: xe(["ttpr-appearance-btn", { "is-active": s.value }]),
                title: C(n)("appearance.title"),
                onClick: $
              }, [
                p("span", {
                  class: "ttpr-theme-dot",
                  style: Dt({
                    background: g.value.swatches.canvas,
                    borderColor: g.value.swatches.accent
                  })
                }, null, 4),
                p("span", Hb, _(L.value), 1),
                ye(Pe, {
                  name: "chevron-down",
                  size: 12
                })
              ], 10, Fb),
              s.value ? (x(), Un(wh, {
                key: 0,
                settings: e.settings,
                onClose: K[3] || (K[3] = (Q) => s.value = !1)
              }, null, 8, ["settings"])) : ie("", !0)
            ], 512),
            p("button", {
              type: "button",
              class: xe(["ttpr-ghost-icon-btn", { "is-spinning": e.controller.loading.value }]),
              title: C(n)("app.refresh"),
              disabled: e.controller.loading.value,
              onClick: K[4] || (K[4] = (Q) => e.controller.refresh({ force: !0 }))
            }, [
              ye(Pe, {
                name: "refresh",
                size: 15
              })
            ], 10, zb),
            p("button", {
              type: "button",
              class: "ttpr-ghost-icon-btn",
              title: C(n)("app.close"),
              onClick: K[5] || (K[5] = (Q) => e.controller.close())
            }, [
              ye(Pe, {
                name: "close",
                size: 16
              })
            ], 8, Bb)
          ])
        ]),
        e.controller.isAgentRunning.value ? (x(), E("div", Ub, [
          K[17] || (K[17] = p("span", { class: "ttpr-pulse-dot" }, null, -1)),
          p("span", null, _(C(n)("app.runningBanner")), 1)
        ])) : ie("", !0),
        e.controller.hasNewVersionNotice.value ? (x(), E("div", Wb, [
          p("span", null, _(C(n)("app.newVersionBanner")), 1),
          p("div", Vb, [
            p("button", {
              type: "button",
              class: "ttpr-chip-btn is-accent",
              onClick: K[6] || (K[6] = (Q) => e.controller.switchToLatestVersion())
            }, _(C(n)("app.switchToLatest")), 1),
            p("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: K[7] || (K[7] = (Q) => e.controller.dismissNewVersionNotice())
            }, _(C(n)("app.dismiss")), 1)
          ])
        ])) : ie("", !0),
        V.value ? (x(), E("div", jb, [
          p("span", null, _(C(n)("app.refreshFailed", { message: V.value })), 1),
          p("div", Gb, [
            p("button", {
              type: "button",
              class: "ttpr-chip-btn",
              disabled: e.controller.loading.value,
              onClick: K[8] || (K[8] = (Q) => e.controller.refresh({ force: !0 }))
            }, _(C(n)("app.refresh")), 9, Kb),
            p("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: K[9] || (K[9] = (Q) => r.value = !0)
            }, _(C(n)("app.dismiss")), 1)
          ])
        ])) : ie("", !0),
        e.controller.floors.value.length > 0 ? (x(), E("nav", qb, [
          p("button", {
            type: "button",
            class: xe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "versions" }]),
            onClick: K[10] || (K[10] = (Q) => e.controller.mobileTab.value = "versions")
          }, _(C(n)("mobile.tabVersions")) + " (" + _(e.controller.floors.value.length) + ") ", 3),
          p("button", {
            type: "button",
            class: xe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "files" }]),
            onClick: K[11] || (K[11] = (Q) => e.controller.mobileTab.value = "files")
          }, _(C(n)("mobile.tabFiles")), 3),
          p("button", {
            type: "button",
            class: xe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "content" }]),
            onClick: K[12] || (K[12] = (Q) => e.controller.mobileTab.value = "content")
          }, _(C(n)("mobile.tabContent")), 3)
        ])) : ie("", !0),
        p("div", Yb, [
          e.controller.hostAvailable.value ? !e.controller.hasChat.value && !e.controller.loading.value ? (x(), E("div", Zb, _(C(n)("app.noChat")), 1)) : e.controller.loading.value && e.controller.floors.value.length === 0 ? (x(), E("div", Jb, _(C(n)("app.loading")), 1)) : e.controller.globalError.value && e.controller.floors.value.length === 0 ? (x(), E("div", Qb, [
            p("p", null, _(e.controller.globalError.value), 1),
            p("button", {
              type: "button",
              class: "ttpr-btn",
              onClick: K[13] || (K[13] = (Q) => e.controller.refresh({ force: !0 }))
            }, _(C(n)("app.refresh")), 1)
          ])) : e.controller.floors.value.length === 0 ? (x(), E("div", ey, [
            ye(Pe, {
              name: "book",
              size: 28,
              class: "ttpr-empty-icon"
            }),
            p("p", ty, _(C(n)("app.emptyVersions")), 1),
            p("p", ny, _(C(n)("app.emptyVersionsHint")), 1),
            o.value && !e.controller.hasMoreHistory.value && !e.controller.loadingEarlier.value ? (x(), E("p", sy, _(C(n)("reader.loadEarlierEmpty")), 1)) : ie("", !0),
            e.controller.hasMoreHistory.value ? (x(), E("button", {
              key: 1,
              type: "button",
              class: "ttpr-btn ttpr-empty-load-btn",
              disabled: e.controller.loadingEarlier.value,
              onClick: T
            }, _(e.controller.loadingEarlier.value ? C(n)("versions.loadingEarlier") : C(n)("versions.loadEarlier")), 9, iy)) : ie("", !0)
          ])) : (x(), E("div", {
            key: 5,
            class: xe(["ttpr-workspace", { "is-focus": e.settings.state.focusMode }]),
            "data-mobile-tab": e.controller.mobileTab.value
          }, [
            ye(vb, { controller: e.controller }, null, 8, ["controller"]),
            ye(rv, { controller: e.controller }, null, 8, ["controller"]),
            p("main", oy, [
              e.controller.viewMode.value === "diff" ? (x(), Un(Pg, {
                key: 0,
                controller: e.controller
              }, null, 8, ["controller"])) : (x(), Un(Fv, {
                key: 1,
                controller: e.controller,
                settings: e.settings
              }, null, 8, ["controller", "settings"]))
            ])
          ], 10, ry)) : (x(), E("div", Xb, _(C(n)("app.noHost")), 1))
        ]),
        p("footer", ly, [
          p("span", ay, _(C(n)("app.pruneHint")), 1),
          e.controller.toastMessage.value ? (x(), E("span", cy, _(e.controller.toastMessage.value), 1)) : ie("", !0)
        ])
      ], 512)
    ], 8, bb)) : ie("", !0);
  }
}), fy = ["data-ttpr-theme", "data-ttpr-font", "data-ttpr-width"], dy = /* @__PURE__ */ Gt({
  __name: "App",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, n = me(() => ({
      "--ttpr-reading-size": `${t.settings.state.fontSize}px`
    }));
    return (s, i) => (x(), E("div", {
      class: "ttpr-theme-scope",
      "data-ttpr-theme": e.settings.state.theme,
      "data-ttpr-font": e.settings.state.fontPairing,
      "data-ttpr-width": e.settings.state.readingWidth,
      style: Dt(n.value)
    }, [
      ye(wp, {
        controller: e.controller,
        settings: e.settings,
        host: e.host
      }, null, 8, ["controller", "settings", "host"]),
      ye(uy, {
        controller: e.controller,
        settings: e.settings
      }, null, 8, ["controller", "settings"])
    ], 12, fy));
  }
}), py = { class: "ttpr-settings-card inline-drawer" }, hy = { class: "inline-drawer-content ttpr-settings-body" }, gy = { class: "ttpr-setting-row" }, my = { class: "ttpr-setting-field" }, vy = ["value"], by = ["value"], yy = { class: "ttpr-setting-field" }, wy = ["value"], ky = { value: "theme" }, _y = { value: "editorial" }, xy = { value: "serif" }, Sy = { value: "sans" }, Ty = { value: "system" }, Ey = { value: "host" }, Cy = { class: "ttpr-setting-check" }, Ay = ["checked"], Iy = { class: "ttpr-setting-hint" }, Ly = { class: "ttpr-setting-row" }, Ry = { class: "ttpr-setting-field" }, My = ["value"], $y = { value: "gfm" }, Py = { value: "legacy" }, Oy = { class: "ttpr-setting-hint" }, Dy = { class: "ttpr-setting-field" }, Ny = ["value"], Fy = { value: "unified" }, Hy = { value: "split" }, zy = { class: "ttpr-setting-field" }, By = ["value"], Uy = { class: "ttpr-setting-hint ttpr-setting-storage-note" }, Wy = /* @__PURE__ */ Gt({
  __name: "ExtensionSettingsPanel",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = Mn(), s = /* @__PURE__ */ de(!1);
    function i(d) {
      return n(`appearance.theme.${d}`);
    }
    function r(d) {
      const g = d.target.checked;
      t.settings.update({ showFloatingBubble: g });
    }
    function o(d) {
      const g = d.target.value;
      t.settings.update({ theme: g });
    }
    function l(d) {
      const g = d.target.value;
      t.settings.update({ fontPairing: g });
    }
    function a(d) {
      const g = d.target.value;
      t.settings.update({ markdownRenderer: g });
    }
    function c(d) {
      const g = d.target.value;
      t.controller.setDiffLayout(g);
    }
    function f(d) {
      const g = Number(d.target.value);
      Number.isFinite(g) && (t.settings.update({ defaultFloorLimit: g }), (t.controller.isOpen.value || t.controller.floors.value.length > 0) && t.controller.refresh({ resetWindow: !0 }));
    }
    return (d, g) => (x(), E("div", py, [
      p("div", {
        class: "inline-drawer-toggle inline-drawer-header ttpr-settings-header",
        role: "button",
        tabindex: "0",
        onClick: g[0] || (g[0] = (L) => s.value = !s.value),
        onKeydown: g[1] || (g[1] = ss(zt((L) => s.value = !s.value, ["prevent"]), ["enter"]))
      }, [
        p("b", null, _(C(n)("settings.title")), 1),
        p("div", {
          class: xe(["inline-drawer-icon fa-solid interactable", s.value ? "fa-circle-chevron-up up" : "fa-circle-chevron-down down"])
        }, null, 2)
      ], 32),
      Lc(p("div", hy, [
        p("div", gy, [
          p("button", {
            type: "button",
            class: "menu_button ttpr-settings-open-btn",
            onClick: g[2] || (g[2] = (L) => e.controller.open())
          }, _(C(n)("settings.openReader")), 1)
        ]),
        p("div", my, [
          p("label", null, _(C(n)("appearance.themes")), 1),
          p("select", {
            class: "text_pole",
            value: e.settings.state.theme,
            onChange: o
          }, [
            (x(!0), E(le, null, Xe(C(_i), (L) => (x(), E("option", {
              key: L.id,
              value: L.id
            }, _(i(L.id)), 9, by))), 128))
          ], 40, vy)
        ]),
        p("div", yy, [
          p("label", null, _(C(n)("appearance.fontPairing")), 1),
          p("select", {
            class: "text_pole",
            value: e.settings.state.fontPairing,
            onChange: l
          }, [
            p("option", ky, _(C(n)("appearance.font.theme")), 1),
            p("option", _y, _(C(n)("appearance.font.editorial")), 1),
            p("option", xy, _(C(n)("appearance.font.serif")), 1),
            p("option", Sy, _(C(n)("appearance.font.sans")), 1),
            p("option", Ty, _(C(n)("appearance.font.system")), 1),
            p("option", Ey, _(C(n)("appearance.font.host")), 1)
          ], 40, wy)
        ]),
        p("label", Cy, [
          p("input", {
            type: "checkbox",
            checked: e.settings.state.showFloatingBubble,
            onChange: r
          }, null, 40, Ay),
          p("span", null, _(C(n)("settings.showBubble")), 1)
        ]),
        p("div", Iy, _(C(n)("settings.showBubbleHint")), 1),
        p("div", Ly, [
          p("button", {
            type: "button",
            class: "menu_button ttpr-settings-secondary-btn",
            onClick: g[3] || (g[3] = (L) => e.settings.resetBubblePosition())
          }, _(C(n)("settings.resetBubblePos")), 1)
        ]),
        p("div", Ry, [
          p("label", null, _(C(n)("settings.renderer")), 1),
          p("select", {
            class: "text_pole",
            value: e.settings.state.markdownRenderer,
            onChange: a
          }, [
            p("option", $y, _(C(n)("settings.rendererGfm")), 1),
            p("option", Py, _(C(n)("settings.rendererLegacy")), 1)
          ], 40, My),
          p("div", Oy, _(C(n)("settings.rendererHint")), 1)
        ]),
        p("div", Dy, [
          p("label", null, _(C(n)("settings.defaultDiffLayout")), 1),
          p("select", {
            class: "text_pole",
            value: e.settings.state.defaultDiffLayout,
            onChange: c
          }, [
            p("option", Fy, _(C(n)("diff.unified")), 1),
            p("option", Hy, _(C(n)("diff.split")), 1)
          ], 40, Ny)
        ]),
        p("div", zy, [
          p("label", null, _(C(n)("settings.defaultFloors")), 1),
          p("input", {
            type: "number",
            class: "text_pole",
            min: "5",
            max: "50",
            value: e.settings.state.defaultFloorLimit,
            onChange: f
          }, null, 40, By)
        ]),
        p("div", Uy, _(C(n)("settings.storageHint")), 1)
      ], 512), [
        [Bd, s.value]
      ])
    ]));
  }
});
/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */
function Sa(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Vy(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
  if (n != null) {
    var s, i, r, o, l = [], a = !0, c = !1;
    try {
      if (r = (n = n.call(e)).next, t !== 0) for (; !(a = (s = r.call(n)).done) && (l.push(s.value), l.length !== t); a = !0) ;
    } catch (f) {
      c = !0, i = f;
    } finally {
      try {
        if (!a && n.return != null && (o = n.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw i;
      }
    }
    return l;
  }
}
function jy() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function Gy(e, t) {
  return Vy(e, t) || Ky(e, t) || jy();
}
function Ky(e, t) {
  if (e) {
    if (typeof e == "string") return Sa(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Sa(e, t) : void 0;
  }
}
const Iu = Object.entries, qy = Object.keys, Ta = Object.setPrototypeOf, Yy = Object.isFrozen, Lu = Object.getPrototypeOf, Ru = Object.getOwnPropertyDescriptor;
let Ze = Object.freeze, Ue = Object.seal, Hn = Object.create, Mu = typeof Reflect < "u" && Reflect, mr = Mu.apply, Mo = Mu.construct;
Ze || (Ze = function(t) {
  return t;
});
Ue || (Ue = function(t) {
  return t;
});
mr || (mr = function(t, n) {
  for (var s = arguments.length, i = new Array(s > 2 ? s - 2 : 0), r = 2; r < s; r++) i[r - 2] = arguments[r];
  return t.apply(n, i);
});
Mo || (Mo = function(t) {
  for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) s[i - 1] = arguments[i];
  return new t(...s);
});
const pt = Fe(Array.prototype.forEach), Xy = Fe(Array.prototype.lastIndexOf), Ea = Fe(Array.prototype.pop), Ks = Fe(Array.prototype.push), Ca = Fe(Array.prototype.slice), Zy = Fe(Array.prototype.splice), Ss = Array.isArray, oo = ml(Set), lo = Fe(Set.prototype.add), qs = Fe(Set.prototype.has), Jy = Fe(Set.prototype.delete), Qy = ml(Map), Aa = Fe(Map.prototype.get), Ia = Fe(Map.prototype.set), wn = Fe(String.prototype.toLowerCase), ao = Fe(String.prototype.toString), ew = Fe(String.prototype.match), Ys = Fe(String.prototype.replace), co = Fe(String.prototype.indexOf), tw = Fe(String.prototype.trim), nw = Fe(Number.prototype.toString), sw = Fe(Boolean.prototype.toString), La = typeof BigInt > "u" ? null : Fe(BigInt.prototype.toString), Ra = typeof Symbol > "u" ? null : Fe(Symbol.prototype.toString), ut = Fe(Object.prototype.hasOwnProperty), Xs = Fe(Object.prototype.toString), iw = RegExp.prototype.test, Ke = function(t, n) {
  return t instanceof RegExp && (t.lastIndex = 0), mr(iw, t, [n]);
}, nn = ml(TypeError);
function Fe(e) {
  return function(t) {
    for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) s[i - 1] = arguments[i];
    return mr(e, t, s);
  };
}
function ml(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++) n[s] = arguments[s];
    return Mo(e, n);
  };
}
function Ee(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : wn;
  if (Ta && Ta(e, null), !Ss(t)) return e;
  let s = t.length;
  for (; s--; ) {
    let i = t[s];
    if (typeof i == "string") {
      const r = n(i);
      r !== i && (Yy(t) || (t[s] = r), i = r);
    }
    e[i] = !0;
  }
  return e;
}
function rw(e) {
  for (let t = 0; t < e.length; t++) ut(e, t) || (e[t] = null);
  return e;
}
function vr(e) {
  const t = Hn(null);
  for (const s of Iu(e)) {
    var n = Gy(s, 2);
    const i = n[0], r = n[1];
    ut(e, i) && (Ss(r) ? t[i] = rw(r) : r && typeof r == "object" && r.constructor === Object ? t[i] = vr(r) : t[i] = r);
  }
  return t;
}
function ti(e) {
  const t = Hn(null), n = qy(e);
  let s = n.length;
  for (; s--; ) t[n[s]] = e[n[s]];
  return t;
}
function ow(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return nw(e);
    case "boolean":
      return sw(e);
    case "bigint":
      return La ? La(e) : "0";
    case "symbol":
      return Ra ? Ra(e) : "Symbol()";
    case "undefined":
      return Xs(e);
    case "function":
    case "object": {
      if (e === null) return Xs(e);
      const t = e, n = Ot(t, "toString");
      if (typeof n == "function") {
        const s = n(t);
        return typeof s == "string" ? s : Xs(s);
      }
      return Xs(e);
    }
    default:
      return Xs(e);
  }
}
function Ot(e, t) {
  for (; e !== null; ) {
    const s = Ru(e, t);
    if (s) {
      if (s.get) return Fe(s.get);
      if (typeof s.value == "function") return Fe(s.value);
    }
    e = Lu(e);
  }
  function n() {
    return null;
  }
  return n;
}
function lw(e, t) {
  for (; e !== null; ) {
    const n = Ru(e, t);
    if (n) return n.get ? Fe(n.get) : null;
    e = Lu(e);
  }
  return null;
}
function aw(e) {
  if (!e) return !1;
  try {
    return Ke(e, ""), !0;
  } catch {
    return !1;
  }
}
const Ma = Ze([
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
]), uo = Ze([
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
]), fo = Ze([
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
]), cw = Ze([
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
]), po = Ze([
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
]), uw = Ze([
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
]), $a = Ze(["#text"]), Pa = Ze([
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
]), ho = Ze([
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
]), Oa = Ze([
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
]), qi = Ze([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), fw = Ue(/{{[\w\W]*|^[\w\W]*}}/g), dw = Ue(/<%[\w\W]*|^[\w\W]*%>/g), pw = Ue(/\${[\w\W]*/g), Da = Ue(/{{|}}|\${|<%|%>/), hw = Ue(/[^\t\n\f\r ]/), Na = Ue(/\u0000/g), gw = Ue(/^data-[\-\w.\u00B7-\uFFFF]+$/), mw = Ue(/^aria-[\-\w]+$/), Fa = Ue(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), vw = Ue(/^(?:\w+script|data):/i), bw = Ue(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), yw = Ue(/^html$/i), ww = Ue(/^[a-z][.\w]*(-[.\w]+)+$/i), go = Ue(/<[/\w!]/g), kw = Ue(/<[/\w]/g), _w = Ue(/<[/\w]|^-?>|--!?>|<!-$/g), xw = Ue(/<\/no(script|embed|frames)/i), Ha = Ue(/\/>/i), Sw = Ue(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Tw = Ue(/^[\r\n\t ]+/), De = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, Ew = Ze(Ee({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Cw = Ze(Ee({}, ["textarea", "title"])), Aw = Ze(Ee({}, [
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
])), Iw = function() {
  return typeof window > "u" ? null : window;
}, Lw = function(t, n) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let s = null;
  const i = "data-tt-policy-suffix";
  n && n.hasAttribute(i) && (s = n.getAttribute(i));
  const r = "dompurify" + (s ? "#" + s : "");
  try {
    return t.createPolicy(r, {
      createHTML(o) {
        return o;
      },
      createScriptURL(o) {
        return o;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + r + " could not be created."), null;
  }
}, za = function() {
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
}, Dn = function(t, n, s, i) {
  return ut(t, n) && Ss(t[n]) ? Ee(i.base ? ti(i.base) : {}, t[n], i.transform) : s;
}, mo = function(t, n, s) {
  const i = ut(t, n) ? t[n] : void 0;
  return i && typeof i == "object" ? vr(i) : s;
};
function $u() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Iw();
  const t = (J) => $u(J);
  if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== De.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const s = n, i = s.currentScript, r = e.HTMLTemplateElement, o = e.Node, l = e.Element, a = e.NodeFilter, c = e.DOMParser, f = e.MutationObserver, d = e.trustedTypes, g = l.prototype, L = Ot(g, "remove"), m = Ot(g, "removeChild"), M = Ot(g, "removeAttributeNode"), V = Ot(g, "nextSibling"), k = Ot(g, "childNodes"), b = Ot(g, "parentNode"), v = Ot(g, "shadowRoot"), $ = Ot(g, "attributes"), W = o && o.prototype ? Ot(o.prototype, "nodeType") : null, T = o && o.prototype ? Ot(o.prototype, "nodeName") : null, I = o && o.prototype ? Ot(o.prototype, "ownerDocument") : null, F = function(u) {
    return W ? W(u) : u.nodeType;
  }, P = function(u) {
    return T ? T(u) : u.nodeName;
  }, K = lw(g, "namespaceURI"), Q = function(u) {
    return K ? K(u) : u.namespaceURI;
  }, fe = function(u) {
    return F(u) === De.element ? $(u) : null;
  };
  if (typeof r == "function") {
    const J = n.createElement("template");
    J.content && J.content.ownerDocument && (n = J.content.ownerDocument);
  }
  let se, we = "", Se, pe = !1, qe = 0;
  const ce = function() {
    if (qe > 0) throw nn('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, bt = function(u) {
    ce(), qe++;
    try {
      return se.createHTML(u);
    } finally {
      qe--;
    }
  }, kt = function(u) {
    return se && ps ? bt(u) : u;
  }, _t = function(u) {
    ce(), qe++;
    try {
      return se.createScriptURL(u);
    } finally {
      qe--;
    }
  }, Qe = function() {
    return pe || (Se = Lw(d, i), pe = !0), Se;
  }, st = n, xt = st.implementation, Kt = st.createNodeIterator, yt = st.createDocumentFragment, lt = st.getElementsByTagName, dt = s.importNode;
  let Te = za();
  t.isSupported = typeof Iu == "function" && typeof b == "function" && xt && xt.createHTMLDocument !== void 0;
  const qt = fw, h = dw, y = pw, O = gw, q = mw, A = vw, D = bw, N = ww;
  let G = Fa, U = null;
  const H = Ee({}, [
    ...Ma,
    ...uo,
    ...fo,
    ...po,
    ...$a
  ]);
  let Y = null;
  const X = Ee({}, [
    ...Pa,
    ...ho,
    ...Oa,
    ...qi
  ]);
  let ee = null, re = null, ve = null;
  const be = Object.seal(Hn(null, {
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
  let _e = !0, Re = !0, Be = !1, it = !0, Me = !1, We = !0, St = !1, Ge = !1, et = null, Tt = null, at = !1, Mt = !1, ds = !1, ps = !1, Ti = !0, Ei = !1;
  const Ci = "user-content-";
  let Ms = !0, jn = !1, Nt = null, pn = null, $n = !1, Yt = null;
  const Ai = Ee({}, [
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
  let Ii = null;
  const Li = Ee({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let Ri = null;
  const Gn = Ee({}, [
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
  ]), Kn = "http://www.w3.org/1998/Math/MathML", Pn = "http://www.w3.org/2000/svg", wt = "http://www.w3.org/1999/xhtml";
  let Xt = wt, hn = !1, $s = null;
  const Pr = Ee({}, [
    Kn,
    Pn,
    wt
  ], ao), Mi = Ze(Ee({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Ps = null;
  const Or = Ze(Ee({}, ["annotation-xml"]));
  let Os = null;
  const $i = Ze(Hn(null)), Pi = Ee({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let On = null;
  const Dr = ["application/xhtml+xml", "text/html"], Nr = "text/html";
  let S = null, B = null, j = null;
  const Z = n.createElement("form"), te = function(u) {
    return u instanceof RegExp || u instanceof Function;
  }, oe = function() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!u || typeof u != "object") && (u = {}), u = vr(u), On = Dr.indexOf(u.PARSER_MEDIA_TYPE) === -1 ? Nr : u.PARSER_MEDIA_TYPE, S = On === "application/xhtml+xml" ? ao : wn, U = Dn(u, "ALLOWED_TAGS", H, { transform: S }), Y = Dn(u, "ALLOWED_ATTR", X, { transform: S }), $s = Dn(u, "ALLOWED_NAMESPACES", Pr, { transform: ao }), Ri = Dn(u, "ADD_URI_SAFE_ATTR", Gn, {
      transform: S,
      base: Gn
    }), Ii = Dn(u, "ADD_DATA_URI_TAGS", Li, {
      transform: S,
      base: Li
    }), Yt = Dn(u, "FORBID_CONTENTS", Ai, { transform: S }), re = Dn(u, "FORBID_TAGS", Hn(null), { transform: S }), ve = Dn(u, "FORBID_ATTR", Hn(null), { transform: S }), $n = ut(u, "USE_PROFILES") ? u.USE_PROFILES && typeof u.USE_PROFILES == "object" ? vr(u.USE_PROFILES) : u.USE_PROFILES : !1, _e = u.ALLOW_ARIA_ATTR !== !1, Re = u.ALLOW_DATA_ATTR !== !1, Be = u.ALLOW_UNKNOWN_PROTOCOLS || !1, it = u.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Me = u.SAFE_FOR_TEMPLATES || !1, We = u.SAFE_FOR_XML !== !1, St = u.WHOLE_DOCUMENT || !1, Mt = u.RETURN_DOM || !1, ds = u.RETURN_DOM_FRAGMENT || !1, ps = u.RETURN_TRUSTED_TYPE || !1, at = u.FORCE_BODY || !1, Ti = u.SANITIZE_DOM !== !1, Ei = u.SANITIZE_NAMED_PROPS || !1, Ms = u.KEEP_CONTENT !== !1, jn = u.IN_PLACE || !1, G = aw(u.ALLOWED_URI_REGEXP) ? u.ALLOWED_URI_REGEXP : Fa, Xt = typeof u.NAMESPACE == "string" ? u.NAMESPACE : wt, Ps = mo(u, "MATHML_TEXT_INTEGRATION_POINTS", Mi), Os = mo(u, "HTML_INTEGRATION_POINTS", Or);
    const w = mo(u, "CUSTOM_ELEMENT_HANDLING", $i);
    if (ee = Hn(null), ut(w, "tagNameCheck") && te(w.tagNameCheck) && (ee.tagNameCheck = w.tagNameCheck), ut(w, "attributeNameCheck") && te(w.attributeNameCheck) && (ee.attributeNameCheck = w.attributeNameCheck), ut(w, "allowCustomizedBuiltInElements") && typeof w.allowCustomizedBuiltInElements == "boolean" && (ee.allowCustomizedBuiltInElements = w.allowCustomizedBuiltInElements), Ue(ee), Me && (Re = !1), ds && (Mt = !0), $n && ((ut(u, "ALLOWED_TAGS") || ut(u, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), U = Ee({}, $a), Y = Hn(null), $n.html === !0 && (Ee(U, Ma), Ee(Y, Pa)), $n.svg === !0 && (Ee(U, uo), Ee(Y, ho), Ee(Y, qi)), $n.svgFilters === !0 && (Ee(U, fo), Ee(Y, ho), Ee(Y, qi)), $n.mathMl === !0 && (Ee(U, po), Ee(Y, Oa), Ee(Y, qi))), be.tagCheck = null, be.attributeCheck = null, ut(u, "ADD_TAGS") && (typeof u.ADD_TAGS == "function" ? be.tagCheck = u.ADD_TAGS : Ss(u.ADD_TAGS) && (U === H && (U = ti(U)), Ee(U, u.ADD_TAGS, S))), ut(u, "ADD_ATTR") && (typeof u.ADD_ATTR == "function" ? be.attributeCheck = u.ADD_ATTR : Ss(u.ADD_ATTR) && (Y === X && (Y = ti(Y)), Ee(Y, u.ADD_ATTR, S))), ut(u, "ADD_FORBID_CONTENTS") && Ss(u.ADD_FORBID_CONTENTS) && (Yt === Ai && (Yt = ti(Yt)), Ee(Yt, u.ADD_FORBID_CONTENTS, S)), Ms && (U["#text"] = !0), St && Ee(U, [
      "html",
      "head",
      "body"
    ]), U.table && (U.tbody = !0, delete re.tbody), u.TRUSTED_TYPES_POLICY) {
      if (typeof u.TRUSTED_TYPES_POLICY.createHTML != "function") throw nn('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof u.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw nn('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const R = se;
      se = u.TRUSTED_TYPES_POLICY;
      try {
        we = bt("");
      } catch (z) {
        throw se = R, z;
      }
    } else u.TRUSTED_TYPES_POLICY === null ? (se = void 0, we = "") : (se === void 0 && (se = Qe()), se && typeof we == "string" && (we = bt("")));
    B = Ze(u);
  }, he = Ee({}, [
    ...uo,
    ...fo,
    ...cw
  ]), ge = Ee({}, [...po, ...uw]), Ve = function(u, w, R) {
    return w === wt ? u === "svg" : w === Kn ? u === "svg" && (R === "annotation-xml" || Ps[R]) : !!he[u];
  }, $t = function(u, w, R) {
    return w === wt ? u === "math" : w === Pn ? u === "math" && Os[R] : !!ge[u];
  }, rt = function(u, w, R) {
    return w === Pn && !Os[R] || w === Kn && !Ps[R] ? !1 : !ge[u] && (Pi[u] || !he[u]);
  }, tt = function(u) {
    const w = Q(u), R = wn(P(u)), z = b(u);
    let ne = Xt, ae = "template";
    return z && F(z) === De.element && (ne = Q(z), ae = wn(P(z))), $s[w] ? w === Pn ? Ve(R, ne, ae) : w === Kn ? $t(R, ne, ae) : w === wt ? rt(R, ne, ae) : On === "application/xhtml+xml" : !1;
  }, je = function(u) {
    Ks(t.removed, { element: u }), bl(u);
    try {
      b(u).removeChild(u);
    } catch {
      if (L(u), !b(u)) throw nn("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, Zt = function(u, w, R) {
    try {
      M(u, w);
    } catch {
      try {
        u.removeAttribute(R);
      } catch {
      }
    }
  }, hs = function(u) {
    Pt(u);
    const w = k(u);
    w && pt(Ca(w), (R) => {
      try {
        m(u, R);
      } catch {
      }
    }), F(u) === De.element && Ds(u, !1);
  }, gn = function(u, w, R) {
    if (!R) try {
      R = w.getAttributeNode(u);
    } catch {
      R = null;
    }
    if (Ks(t.removed, {
      attribute: R || null,
      from: w
    }), R) Zt(w, R, u);
    else try {
      w.removeAttribute(u);
    } catch {
    }
    if (u === "is")
      if (Mt || ds) try {
        je(w);
      } catch {
      }
      else try {
        w.setAttribute(u, "");
      } catch {
      }
  }, Ds = function(u, w) {
    const R = $(u);
    if (R)
      for (let z = R.length - 1; z >= 0; --z) {
        const ne = R[z], ae = ne && ne.name;
        typeof ae == "string" && !(w && Y[S(ae)]) && Zt(u, ne, ae);
      }
  }, qn = function(u, w) {
    let R = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const z = [u];
    for (; z.length > 0; ) {
      const ne = z.pop();
      if (w(ne) === !1) continue;
      if (R && F(ne) === De.element) {
        const ue = v(ne);
        gs(ue) && z.push(ue);
      }
      const ae = k(ne);
      if (ae) for (let ue = ae.length - 1; ue >= 0; --ue) z.push(ae[ue]);
    }
  }, Pt = function(u) {
    qn(u, (w) => {
      F(w) === De.element && Ds(w, !0);
    });
  }, mn = function(u) {
    const w = [];
    return qn(u, (R) => {
      w.push(R);
    }, !0), w;
  }, Oi = function(u) {
    let w = null;
    return f && pt(u, (R) => {
      F(R) === De.element && S(P(R)) === "selectedcontent" && (w = w || new f(() => {
      }), w.observe(R, { childList: !0 }));
    }), w;
  }, Ns = function(u) {
    pt(u.takeRecords(), (w) => {
      pt(w.addedNodes, Pt), pt(w.removedNodes, Pt);
    }), u.disconnect();
  }, vl = function(u, w) {
    const R = oo();
    pt(mn(u), (z) => {
      F(z) === De.element && lo(R, z);
    }), pt(w, (z) => {
      F(z) === De.element && !qs(R, z) && Ds(z, !0);
    });
  }, Yn = function(u, w) {
    let R = !1;
    return pt(t.removed, (z) => {
      z.element && (R = R || z.element === u, Pt(z.element));
    }), vl(u, w), R;
  }, Et = function(u, w) {
    hs(u), Yn(u, w);
  }, Fs = 8, Nu = function(u, w) {
    const R = Nt;
    let z = null;
    const ne = () => (z || (z = oo(), pt(w, (ae) => {
      lo(z, ae);
    })), z);
    for (let ae = 0; ; ae++) {
      const ue = mn(u), Oe = [u];
      let vn = !1;
      if (pt(ue, (Qt) => {
        F(Qt) === De.documentFragment ? Ks(Oe, Qt) : !vn && !qs(R, Qt) && (vn = qs(ne(), Qt));
      }), !vn) return;
      if (ae >= Fs) throw nn("the tree kept changing during in-place sanitization; refusing to return it");
      pt(Oe, (Qt, en) => {
        Fu(Qt, en > 0, u, ne());
      });
    }
  }, Fu = function(u, w, R, z) {
    const ne = Di(u);
    let ae;
    for (; ae = ne.nextNode(); )
      !qs(z, ae) || qs(Nt, ae) || (w && Jt(Te.uponSanitizeShadowNode, ae, null), zr(ae, R));
  }, Hu = function(u) {
    if (!Nt) return;
    lo(Nt, u);
    const w = Aa(pn, u);
    if (w !== void 0) {
      if (w >= Fs) throw nn("the tree kept changing during in-place sanitization; refusing to return it");
      Ia(pn, u, w + 1);
    }
  }, bl = function(u) {
    Nt && (Jy(Nt, u), Aa(pn, u) === void 0 && Ia(pn, u, 0));
  }, yl = function(u, w) {
    return We ? u === "patchsrc" ? !0 : u === "for" && w !== "label" && w !== "output" : !1;
  }, zu = function(u) {
    We && qn(u, (w) => {
      const R = F(w);
      if (R === De.processingInstruction || R === De.comment && Ke(kw, w.data)) {
        try {
          L(w);
        } catch {
        }
        return !1;
      }
      if (R === De.element) {
        const z = w, ne = S(P(w));
        try {
          z.hasAttribute && z.hasAttribute("patchsrc") && z.removeAttribute("patchsrc"), z.hasAttribute && z.hasAttribute("for") && yl("for", ne) && z.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, wl = function(u) {
    let w = null, R = null;
    if (at) u = "<remove></remove>" + u;
    else {
      const ae = ew(u, Tw);
      R = ae && ae[0];
    }
    On === "application/xhtml+xml" && Xt === wt && (u = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + u + "</body></html>");
    const z = se ? bt(u) : u;
    if (Xt === wt) try {
      w = new c().parseFromString(z, On);
    } catch {
    }
    if (!w || !w.documentElement) {
      w = xt.createDocument(Xt, "template", null);
      try {
        w.documentElement.innerHTML = hn ? we : z;
      } catch {
      }
    }
    const ne = w.body || w.documentElement;
    return u && R && ne.insertBefore(n.createTextNode(R), ne.childNodes[0] || null), Xt === wt ? lt.call(w, St ? "html" : "body")[0] : St ? w.documentElement : ne;
  }, Di = function(u) {
    let w = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const R = I ? I(u) : u.ownerDocument;
    return Kt.call(R || u, u, (w ? 0 : a.SHOW_ELEMENT) | a.SHOW_COMMENT | a.SHOW_TEXT | a.SHOW_PROCESSING_INSTRUCTION | a.SHOW_CDATA_SECTION, null);
  }, Ni = function(u) {
    return u = Ys(u, qt, " "), u = Ys(u, h, " "), u = Ys(u, y, " "), u;
  }, Fr = function(u) {
    var w;
    Hr(u);
    const R = (w = u.querySelectorAll) === null || w === void 0 ? void 0 : w.call(u, "template");
    R && pt(R, (z) => {
      gs(z.content) && Fr(z.content);
    });
  }, Bu = "table,tbody,thead,tfoot,tr,colgroup", Uu = Ee({}, [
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
  ]), Wu = function(u) {
    var w;
    if (On === "application/xhtml+xml") return;
    const R = (w = u.querySelectorAll) === null || w === void 0 ? void 0 : w.call(u, Bu);
    !R || R.length === 0 || pt(R, (z) => {
      pt(Ca(k(z)), (ne) => {
        const ae = F(ne);
        if (!(ae === De.text ? Ke(hw, ne.data) : ae === De.element && !Uu[wn(P(ne))])) return;
        let ue = z;
        for (; ue && wn(P(ue)) !== "table"; ) ue = ue === u ? null : b(ue);
        const Oe = ue && ue !== u ? b(ue) : null;
        if (Oe) try {
          Oe.insertBefore(ne, ue);
        } catch {
        }
      });
    });
  }, Hr = function(u) {
    Wu(u), u.normalize();
    const w = Di(u, !0);
    let R = null, z = w.nextNode();
    for (; z; ) {
      let ne = z.data;
      if (Ke(Na, ne) && (ne = Ys(ne, Na, ""), z.data = ne), Ke(Da, ne) && (ne = Ni(ne), z.data = ne), ne && F(z) === De.text) {
        if (R) {
          const ae = R.data, ue = ae[ae.length - 1] + ne[0];
          Ke(Da, ue) && (R.data = Ni(ae + ne[0]));
        }
        R = z;
      }
      z = w.nextNode();
    }
  }, Fi = function(u) {
    const w = T ? T(u) : null;
    return typeof w != "string" || S(w) !== "form" ? !1 : typeof u.nodeName != "string" || typeof u.textContent != "string" || typeof u.removeChild != "function" || u.attributes !== $(u) || typeof u.removeAttribute != "function" || typeof u.removeAttributeNode != "function" || typeof u.getAttributeNode != "function" || typeof u.setAttribute != "function" || typeof u.namespaceURI != "string" || typeof u.insertBefore != "function" || typeof u.hasChildNodes != "function" || u.nodeType !== W(u) || u.childNodes !== k(u);
  }, kl = function(u) {
    if (!W || typeof u != "object" || u === null) return null;
    try {
      const w = W(u);
      return typeof w == "number" ? w : null;
    } catch {
      return null;
    }
  }, gs = function(u) {
    return kl(u) === De.documentFragment;
  }, Hs = function(u) {
    return kl(u) !== null;
  };
  function Jt(J, u, w) {
    J.length !== 0 && pt(J, (R) => {
      R.call(t, u, w, B);
    });
  }
  const Vu = function(u, w) {
    const R = !!Aw[w], z = !!Ew[w];
    return !R && !z && !Cw[w] || Q(u) !== wt ? !1 : R ? u.hasChildNodes() : Hs(u.firstElementChild) ? !0 : z && typeof u.textContent == "string" && Ke(go, u.textContent);
  }, ju = function(u, w, R, z) {
    return !!(We && R === De.element && !(w === "body" && b(u) === z) && u.hasChildNodes() && !Hs(u.firstElementChild) && Ke(go, u.textContent) && Ke(go, u.innerHTML) || We && R === De.element && Vu(u, w) || R === De.processingInstruction || We && R === De.comment && Ke(_w, u.data));
  }, Hi = function(u, w) {
    if (u instanceof RegExp) return Ke(u, w);
    if (u instanceof Function) {
      for (var R = arguments.length, z = new Array(R > 2 ? R - 2 : 0), ne = 2; ne < R; ne++) z[ne - 2] = arguments[ne];
      return !!u(w, ...z);
    }
    return !1;
  }, Gu = function(u, w, R) {
    if (!re[w] && Sl(w) && Hi(ee.tagNameCheck, w)) return !1;
    if (Ms && !Yt[w] && !Yt[wn(w)]) {
      const z = b(u), ne = k(u);
      if (ne && z && u !== R) {
        const ae = ne.length;
        for (let ue = ae - 1; ue >= 0; --ue) z.insertBefore(ne[ue], V(u));
      }
    }
    return je(u), !0;
  }, _l = function(u, w, R, z) {
    return u.length === 0 ? w : w === R || w === z ? ti(w) : w;
  }, zs = function(u, w) {
    return u === w || b(u) !== null ? !1 : (jn && Pt(u), bl(u), !0);
  }, Ku = function(u, w) {
    if (Hu(u), Jt(Te.beforeSanitizeElements, u, null), zs(u, w)) return !0;
    if (Fi(u))
      return je(u), !0;
    const R = S(P(u)), z = F(u);
    if (U = _l(Te.uponSanitizeElement, U, H, et), Jt(Te.uponSanitizeElement, u, {
      tagName: R,
      allowedTags: U
    }), zs(u, w)) return !0;
    if (ju(u, R, z, w))
      return je(u), !0;
    if ((re[R] || !(be.tagCheck instanceof Function && be.tagCheck(R)) && !U[R]) && Gu(u, R, w)) return !0;
    if (z === De.element && !tt(u) || (R === "noscript" || R === "noembed" || R === "noframes") && Ke(xw, u.innerHTML))
      return je(u), !0;
    if (Me && z === De.text) {
      const ne = u.textContent, ae = Ni(ne);
      ne !== ae && (Ks(t.removed, { element: u.cloneNode() }), u.textContent = ae);
    }
    return Jt(Te.afterSanitizeElements, u, null), zs(u, w);
  }, xl = function(u, w, R) {
    if (ve[w] || yl(w, u) || Ti && (w === "id" || w === "name") && (R in n || R in Z)) return !1;
    const z = Y[w] || be.attributeCheck instanceof Function && be.attributeCheck(w, u);
    if (Re && Ke(O, w) || _e && Ke(q, w)) return !0;
    if (!z) return Sl(u) && Hi(ee.tagNameCheck, u) && Hi(ee.attributeNameCheck, w, u) || w === "is" && ee.allowCustomizedBuiltInElements && Hi(ee.tagNameCheck, R);
    if (Ri[w]) return !0;
    const ne = Ys(R, D, "");
    return Ke(G, ne) || (w === "src" || w === "xlink:href" || w === "href") && u !== "script" && co(R, "data:") === 0 && Ii[u] || Be && !Ke(A, ne) ? !0 : !R;
  }, qu = Ee({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Sl = function(u) {
    return !qu[wn(u)] && Ke(N, u);
  }, Yu = function(u, w, R, z) {
    if (se && typeof d == "object" && typeof d.getAttributeType == "function" && !R) switch (d.getAttributeType(u, w)) {
      case "TrustedHTML":
        return bt(z);
      case "TrustedScriptURL":
        return _t(z);
    }
    return z;
  }, Xu = function(u, w, R, z) {
    try {
      return R ? u.setAttributeNS(R, w, z) : u.setAttribute(w, z), Fi(u) ? (je(u), !1) : !0;
    } catch {
      return gn(w, u), !1;
    }
  }, Tl = function(u, w) {
    return We && Ke(Sw, w) ? !0 : wn(u) === "attributename" && co(w, "href") !== -1;
  }, Zu = function(u, w) {
    if (Jt(Te.beforeSanitizeAttributes, u, null), zs(u, w)) return;
    const R = fe(u);
    if (!R || Fi(u)) return;
    Y = _l(Te.uponSanitizeAttribute, Y, X, Tt);
    const z = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Y,
      forceKeepAttr: void 0
    };
    let ne = R.length;
    const ae = S(P(u));
    for (; ne--; ) {
      const ue = R[ne];
      if (!ue) continue;
      const Oe = ue.name, vn = ue.namespaceURI, Qt = ue.value, en = S(Oe), Xn = Qt;
      let nt = Oe === "value" ? Xn : tw(Xn), ct = !1;
      if (z.attrName = en, z.attrValue = nt, z.keepAttr = !0, z.forceKeepAttr = void 0, Jt(Te.uponSanitizeAttribute, u, z), nt = z.attrValue, Ei && (en === "id" || en === "name") && co(nt, Ci) !== 0 && (gn(Oe, u, ue), nt = Ci + nt, ct = !0), Tl(Oe, nt)) {
        gn(Oe, u, ue);
        continue;
      }
      if (!z.forceKeepAttr) {
        if (!z.keepAttr) {
          gn(Oe, u, ue);
          continue;
        }
        if (!it && Ke(Ha, nt)) {
          gn(Oe, u, ue);
          continue;
        }
        if (Me && (nt = Ni(nt)), !xl(ae, en, nt)) {
          gn(Oe, u, ue);
          continue;
        }
        nt = Yu(ae, en, vn, nt), nt !== Xn && Xu(u, Oe, vn, nt) && ct && Ea(t.removed);
      }
    }
    Jt(Te.afterSanitizeAttributes, u, null), zs(u, w);
  }, zr = function(u, w) {
    Ku(u, w), Zu(u, w), gs(u.content) && Br(u.content);
  }, Br = function(u) {
    let w = null;
    const R = Di(u);
    for (Jt(Te.beforeSanitizeShadowDOM, u, null); w = R.nextNode(); )
      if (Jt(Te.uponSanitizeShadowNode, w, null), zr(w, u), F(w) === De.element) {
        const z = v(w);
        gs(z) && (Ur(z), Br(z));
      }
    Me && Hr(u), Jt(Te.afterSanitizeShadowDOM, u, null);
  }, Ur = function(u) {
    const w = [{
      node: u,
      shadow: null
    }];
    for (; w.length > 0; ) {
      const R = w.pop();
      if (R.shadow) {
        Br(R.shadow);
        continue;
      }
      const z = R.node, ne = F(z) === De.element, ae = k(z);
      if (ae) for (let ue = ae.length - 1; ue >= 0; --ue) w.push({
        node: ae[ue],
        shadow: null
      });
      if (ne) {
        const ue = T ? T(z) : null;
        if (typeof ue == "string" && S(ue) === "template") {
          const Oe = z.content;
          gs(Oe) && w.push({
            node: Oe,
            shadow: null
          });
        }
      }
      if (ne) {
        const ue = v(z);
        gs(ue) && w.push({
          node: null,
          shadow: ue
        }, {
          node: ue,
          shadow: null
        });
      }
    }
  }, Ju = function(u) {
    let w = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, R = null, z = null, ne = null, ae = null;
    if (hn = !u, hn && (u = "<!-->"), typeof u != "string" && !Hs(u) && (u = ow(u), typeof u != "string"))
      throw nn("dirty is not a string, aborting");
    if (!t.isSupported) return u;
    Ge ? (U = et, Y = Tt) : oe(w), j = B, t.removed = [];
    const ue = jn && typeof u != "string" && Hs(u);
    let Oe = [];
    const vn = Nt, Qt = pn;
    if (ue) {
      zu(u), Oe = mn(u);
      const ct = P(u);
      if (typeof ct == "string") {
        const Bs = S(ct);
        if (!U[Bs] || re[Bs])
          throw Et(u, Oe), nn("root node is forbidden and cannot be sanitized in-place");
      }
      if (Fi(u))
        throw Et(u, Oe), nn("root node is clobbered and cannot be sanitized in-place");
      Nt = oo(), pn = Qy();
    } else if (Hs(u)) {
      R = wl("<!---->");
      const ct = R.ownerDocument;
      z = ct.importNode(u, !0);
      const Bs = z.nodeType === De.element && Q(z) === wt;
      Bs && ct.body && z.nodeName === "BODY" ? (ct.documentElement.replaceChild(z, ct.body), R = z) : Bs && z.nodeName === "HTML" ? (ct.replaceChild(z, ct.documentElement), R = z) : R.appendChild(z), Ur(R);
    } else {
      if (!Mt && !Me && !St && u.indexOf("<") === -1) return kt(u);
      if (R = wl(u), !R) return Mt ? null : ps ? we : "";
    }
    R && at && je(R.firstChild);
    const en = ue ? u : R;
    let Xn = null;
    try {
      ue && (Xn = Oi(Oe), Ur(u));
      const ct = Di(en);
      for (; ne = ct.nextNode(); ) zr(ne, en);
      ue && Nu(u, Oe);
    } catch (ct) {
      throw ue && Et(u, Oe), ct;
    } finally {
      Xn && Ns(Xn), Nt = vn, pn = Qt;
    }
    if (ue) {
      if (Yn(u, Oe)) throw nn("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Me && Fr(u), u;
    }
    if (Mt) {
      if (Me && Fr(R), ds)
        for (ae = yt.call(R.ownerDocument); R.firstChild; ) ae.appendChild(R.firstChild);
      else ae = R;
      return (Y.shadowroot || Y.shadowrootmode) && (ae = dt.call(s, ae, !0)), ae;
    }
    Me && Hr(R);
    let nt = St ? R.outerHTML : R.innerHTML;
    return St && U["!doctype"] && R.ownerDocument && R.ownerDocument.doctype && R.ownerDocument.doctype.name && Ke(yw, R.ownerDocument.doctype.name) && (nt = "<!DOCTYPE " + R.ownerDocument.doctype.name + `>
` + nt), kt(nt);
  };
  return t.sanitize = function(J) {
    let u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const w = j, R = U, z = Y, ne = t.removed;
    j = null;
    try {
      return Ju(J, u);
    } finally {
      j = w, w && (Ge || oe(w), U = R, Y = z, t.removed = ne);
    }
  }, t.setConfig = function() {
    let J = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    oe(J), Ge = !0, et = U, Tt = Y;
  }, t.clearConfig = function() {
    B = null, Ge = !1, et = null, Tt = null, se = Se, we = "";
  }, t.isValidAttribute = function(J, u, w) {
    B || oe({});
    const R = S(J), z = S(u);
    return typeof w == "string" && (Tl(u, w) || !it && Ke(Ha, w)) ? !1 : xl(R, z, w);
  }, t.addHook = function(J, u) {
    typeof u == "function" && ut(Te, J) && Ks(Te[J], u);
  }, t.removeHook = function(J, u) {
    if (ut(Te, J)) {
      if (u !== void 0) {
        const w = Xy(Te[J], u);
        return w === -1 ? void 0 : Zy(Te[J], w, 1)[0];
      }
      return Ea(Te[J]);
    }
  }, t.removeHooks = function(J) {
    ut(Te, J) && (Te[J] = []);
  }, t.removeAllHooks = function() {
    Te = za();
  }, t;
}
var Ba = $u();
const Rw = 24e3;
async function Mw() {
  const e = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
  e && await e;
}
function $w() {
  return window.__TAURITAVERN__?.api ?? null;
}
function Ua() {
  try {
    return window.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}
function Pw(e) {
  const t = String(e ?? "");
  return e?.status === 404 || /\b404\b|Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(t);
}
function Wa(e) {
  const t = String(e ?? "");
  return /is a directory|EISDIR/i.test(t);
}
const Va = {
  USE_PROFILES: { html: !0 },
  FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form", "input", "textarea", "button", "meta", "link", "base"],
  FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus", "onblur", "srcdoc"],
  ADD_ATTR: ["data-ttpr-href", "data-ttpr-heading-id", "data-ttpr-fragment", "target", "rel"]
};
function vo(e) {
  return e ? typeof window < "u" && window.DOMPurify?.sanitize ? window.DOMPurify.sanitize(e, Va) : typeof Ba?.sanitize == "function" ? Ba.sanitize(e, Va) : Pu(e) : "";
}
function Pu(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function Ow(e) {
  const t = () => $w();
  function n() {
    const k = t();
    return !!(k?.agent?.readWorkspaceFile && k?.chat?.current?.handle);
  }
  async function s() {
    const k = t();
    if (!k?.chat?.current)
      return { chatRef: null, stableChatId: null, handle: null };
    let b = null, v = null;
    try {
      b = k.chat.current.ref?.() ?? null;
    } catch {
      b = null;
    }
    try {
      v = k.chat.current.handle?.() ?? (b && k.chat.open ? k.chat.open(b) : null);
    } catch {
      v = null;
    }
    if (!v)
      return { chatRef: b, stableChatId: null, handle: null };
    let $ = null;
    try {
      $ = await v.stableId();
    } catch {
      $ = null;
    }
    return { chatRef: b, stableChatId: $, handle: v };
  }
  async function i(k, b) {
    return await k.history.tail({ limit: b });
  }
  async function r(k, b, v) {
    return await k.history.before(b, { limit: v });
  }
  async function o(k, b) {
    const v = t();
    if (!v?.agent?.readWorkspaceFile)
      throw new Error("api.agent.readWorkspaceFile is unavailable");
    try {
      return await v.agent.readWorkspaceFile({ runId: k, path: b });
    } catch ($) {
      if (Pw($))
        return null;
      throw $;
    }
  }
  async function l(k) {
    const v = ((await t()?.agent?.readEvents?.(k))?.events ?? []).filter((T) => Number.isSafeInteger(T.seq) && T.seq >= 0);
    let $ = null, W = null;
    for (const { seq: T } of v)
      ($ === null || T < $) && ($ = T), (W === null || T > W) && (W = T);
    return { events: v, minSeq: $, maxSeq: W };
  }
  async function a(k, b = 16) {
    const v = [];
    let $ = 0;
    const W = Number.isSafeInteger(b) ? b : 16;
    for (let T = 0; T < W; T++) {
      const { events: I, maxSeq: F } = await l({ runId: k, afterSeq: $, limit: 500 });
      if (F === null || F <= $ || (v.push(...I.filter((P) => P.seq > $)), I.length < 500)) break;
      $ = F;
    }
    return v;
  }
  async function c(k) {
    const b = t();
    return b?.agent?.listRuns ? (await b.agent.listRuns({
      chatRef: k.chatRef,
      stableChatId: k.stableChatId,
      statuses: k.statuses,
      limit: k.limit ?? 50
    }))?.runs ?? [] : [];
  }
  function f(k, b, v) {
    const $ = t();
    if (!$?.agent?.subscribe)
      return null;
    try {
      return $.agent.subscribe(k, b, {
        ...v,
        onError: () => {
        }
      });
    } catch {
      return null;
    }
  }
  function d(k) {
    const b = Ua();
    if (typeof b?.messageFormatting == "function") {
      const v = b.messageFormatting(k, b.name2 || "Character", !1, !1, !1);
      if (v)
        return vo(v);
    }
    return vo(`<pre>${Pu(k)}</pre>`);
  }
  function g(k, b) {
    if (!b || k.length > Rw)
      return null;
    const v = typeof window < "u" ? window.hljs : void 0;
    if (!v?.highlight || !v?.getLanguage)
      return null;
    const $ = b.trim().toLowerCase();
    if (!$ || !v.getLanguage($))
      return null;
    try {
      return v.highlight(k, { language: $, ignoreIllegals: !0 }).value;
    } catch {
      return null;
    }
  }
  function L(k) {
    const b = Ua(), v = b?.eventSource, $ = b?.eventTypes ?? {};
    if (!v?.on)
      return () => {
      };
    const W = [], T = (I, F) => {
      if (!I || !F) return;
      const P = () => F();
      v.on?.(I, P), W.push([I, P]);
    };
    return T($.CHAT_CHANGED ?? "chat_id_changed", k.onChatChanged), T($.GENERATION_STARTED ?? "generation_started", k.onGenerationStarted), T($.GENERATION_ENDED ?? "generation_ended", k.onGenerationEnded), T($.GENERATION_STOPPED ?? "generation_stopped", k.onGenerationEnded), T($.MESSAGE_RECEIVED ?? "message_received", k.onMessageUpdated), T($.MESSAGE_SWIPED ?? "message_swiped", k.onMessageUpdated), T($.MESSAGE_DELETED ?? "message_deleted", k.onMessageUpdated), T($.MESSAGE_UPDATED ?? "message_updated", k.onMessageUpdated), () => {
      for (const [I, F] of W)
        v.off?.(I, F), v.removeListener?.(I, F);
    };
  }
  function m() {
    const k = t();
    try {
      const b = k?.layout?.snapshot?.();
      if (b?.viewport?.width && b?.viewport?.height)
        return { width: b.viewport.width, height: b.viewport.height };
    } catch {
    }
    return typeof window < "u" ? { width: window.innerWidth, height: window.innerHeight } : { width: 1280, height: 800 };
  }
  async function M(k) {
    const b = t();
    if (b?.layout?.subscribe)
      try {
        const $ = await b.layout.subscribe((W) => {
          W?.viewport?.width && W?.viewport?.height && k({ width: W.viewport.width, height: W.viewport.height });
        });
        return () => {
          $();
        };
      } catch {
      }
    const v = () => k(m());
    return window.addEventListener("resize", v), k(m()), () => {
      window.removeEventListener("resize", v);
    };
  }
  function V() {
    return t()?.extension?.store ?? null;
  }
  return {
    isAvailable: n,
    getCurrentChatKey: s,
    readHistoryTail: i,
    readHistoryBefore: r,
    readWorkspaceFile: o,
    readRunEvents: l,
    readAllRunEvents: a,
    listRuns: c,
    subscribeRun: f,
    formatLegacyMarkdown: d,
    sanitizeHtml: vo,
    highlightCode: g,
    subscribeHostEvents: L,
    getViewport: m,
    subscribeViewport: M,
    getExtensionStore: V
  };
}
class Dw {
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
class Zs {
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
const Nw = [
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
function ja() {
  return {
    runStates: /* @__PURE__ */ new Map(),
    pendingCommits: /* @__PURE__ */ new Map(),
    events: new Zs(80),
    files: new Zs(120),
    hashes: new Zs(120),
    manifests: new Zs(40),
    snapshots: new Zs(16),
    snapshotInflight: /* @__PURE__ */ new Map(),
    artifacts: /* @__PURE__ */ new Map(),
    manualPaths: /* @__PURE__ */ new Map(),
    renderedChunks: /* @__PURE__ */ new WeakMap()
  };
}
function ts(e) {
  return { status: e, basePresence: "unknown", targetPresence: "unknown", baseFile: null, targetFile: null, result: null };
}
function Yi(e) {
  return e instanceof Error ? e.message : String(e);
}
const bo = 24, Fw = 5;
function Hw(e, t) {
  return t ? `stable:${t}` : e ? e.kind === "group" ? `group:${e.chatId}` : `char:${e.characterId}:${e.fileName}` : "none";
}
function zw(e, t) {
  const n = /* @__PURE__ */ de(0), s = /* @__PURE__ */ de(!1), i = /* @__PURE__ */ de(e.isAvailable()), r = /* @__PURE__ */ de(!1), o = /* @__PURE__ */ de(!1), l = /* @__PURE__ */ de(!1), a = /* @__PURE__ */ de(!1), c = /* @__PURE__ */ de(!1), f = /* @__PURE__ */ de(!1), d = /* @__PURE__ */ de(null), g = /* @__PURE__ */ de(null), L = /* @__PURE__ */ de(null), m = /* @__PURE__ */ de("rendered"), M = /* @__PURE__ */ de(t.state.defaultDiffLayout), V = /* @__PURE__ */ de("content"), k = /* @__PURE__ */ de(t.state.showChangedFilesOnly), b = /* @__PURE__ */ de(t.state.showToc && e.getViewport().width > 1060), v = /* @__PURE__ */ Zn([]), $ = /* @__PURE__ */ de(null), W = /* @__PURE__ */ de(null), T = /* @__PURE__ */ de(null), I = /* @__PURE__ */ de(null), F = /* @__PURE__ */ Zn(null), P = /* @__PURE__ */ Zn(null), K = /* @__PURE__ */ Zn(null), Q = /* @__PURE__ */ Zn(null), fe = /* @__PURE__ */ de(!1), se = /* @__PURE__ */ de(null), we = /* @__PURE__ */ Zn({ path: "", status: "idle" }), Se = /* @__PURE__ */ Zn(ts("idle")), pe = new Dw(), { t: qe } = Jo();
  let ce = ja(), bt = 0, kt = /* @__PURE__ */ new Set(), _t = "", Qe = null, st = null, xt = null, Kt = null, yt = 0, lt = null, dt = null;
  const Te = me(() => Qo(v.value)), qt = me(() => {
    const S = [];
    for (const B of v.value)
      for (const j of B.swipes)
        S.push(j);
    return S;
  }), h = me(() => es(v.value, $.value)), y = me(() => {
    const S = h.value;
    return S ? ui(S, v.value, Te.value) : null;
  }), O = me(() => es(v.value, T.value)), q = me(() => es(v.value, I.value)), A = me(() => v.value.some((S) => S.hasColdSwipes)), D = me(() => {
    if (m.value === "diff" && P.value && K.value) {
      const B = /* @__PURE__ */ new Map(), j = [];
      for (const Z of P.value.files)
        !Z.deletedInTarget && !B.has(Z.path) && (B.set(Z.path, Z), j.push(Z));
      for (const Z of K.value.files)
        !Z.deletedInTarget && !B.has(Z.path) && (B.set(Z.path, Z), j.push(Z));
      return wa(j, Q.value ?? void 0, k.value);
    }
    const S = F.value;
    return S ? wa(S.files, void 0, k.value) : [];
  });
  function N(S) {
    pe.active && (L.value = S, lt !== null && clearTimeout(lt), lt = setTimeout(() => {
      L.value = null, lt = null;
    }, 3200));
  }
  const G = /* @__PURE__ */ de("unknown"), U = me(() => G.value), H = me(() => Y(h.value));
  function Y(S) {
    if (!S) return { kind: "unavailable" };
    if (!S.baseStateId) return { kind: "root" };
    const B = ui(S, v.value, Te.value);
    return B ? { kind: "found", version: B } : { kind: a.value ? "not_loaded" : "unavailable" };
  }
  function X() {
    yt++;
    const S = xt;
    if (xt = null, Kt = null, S)
      try {
        Promise.resolve(S()).catch(() => {
        });
      } catch {
      }
  }
  function ee() {
    P.value = null, K.value = null, Q.value = null, Se.value = ts("idle");
  }
  function re() {
    pe.begin("selection"), fe.value = !1, $.value = null, T.value = null, I.value = null, F.value = null, ee(), se.value = null, we.value = { path: "", status: "idle" }, G.value = "unknown", f.value = !1;
  }
  function ve() {
    n.value = pe.changeChat(), X(), lt !== null && clearTimeout(lt), dt !== null && clearTimeout(dt), L.value = null, _t = "", Qe = null, ce = ja(), st = null, bt = 0, kt = /* @__PURE__ */ new Set(), c.value = !1, l.value = o.value = r.value = a.value = !1, v.value = [], W.value = null, re(), g.value = d.value = null;
  }
  function be(S) {
    return ce.artifacts.get(S) ?? { workspace: "unknown", snapshot: "unknown" };
  }
  function _e(S, B) {
    const j = { ...be(S), ...B };
    ce.artifacts.set(S, j), h.value?.runId === S && (G.value = j.workspace);
  }
  function Re(S) {
    const B = encodeURIComponent(S) + ":";
    ce.events.deleteWhere((j) => j.startsWith(B)), ce.files.deleteWhere((j) => j.startsWith(B)), ce.manifests.clear(), ce.artifacts.delete(S), ce.snapshots.delete(S), ce.snapshotInflight.delete(S);
  }
  function Be(S) {
    const B = /* @__PURE__ */ new Set();
    for (const { runId: j, stateId: Z } of S) {
      if (B.has(j)) continue;
      B.add(j);
      const te = ce.runStates.get(j);
      te && te !== Z && Re(j), (ce.pendingCommits.get(j) === Z || te !== Z) && ce.pendingCommits.delete(j), ce.runStates.set(j, Z);
    }
  }
  async function it(S, B) {
    if (!B()) return null;
    const j = be(S);
    if (j.snapshot === "missing" || j.snapshot === "invalid") return null;
    const Z = ce.snapshots.get(S);
    if (Z) return Z;
    const te = ce.snapshotInflight, oe = te.get(S) ?? e.readWorkspaceFile(S, "input/persist_snapshot.json");
    te.set(S, oe);
    try {
      const he = await oe;
      if (!B()) return null;
      if (!he)
        return _e(S, { snapshot: "missing", workspace: "suspected_slim" }), null;
      const ge = yu(he.text);
      return ge.ok ? (_e(S, { snapshot: "available", workspace: "available" }), ce.snapshots.set(S, ge.snapshot), ge.snapshot) : (_e(S, { snapshot: "invalid" }), null);
    } finally {
      te.get(S) === oe && te.delete(S);
    }
  }
  async function Me(S, B) {
    const j = ce.manifests.get(S.id);
    if (j) return j;
    const Z = await xm(S, v.value, {
      readRunEvents: async (te) => {
        if (!B()) return { events: [], minSeq: null, maxSeq: null };
        const oe = encodeURIComponent(te.runId) + ":" + te.beforeSeq, he = ce.events.get(oe);
        if (he) return he;
        const ge = await e.readRunEvents(te);
        return B() && ce.events.set(oe, ge), ge;
      },
      getCachedManifest: (te) => B() ? ce.manifests.get(te) : void 0,
      readWorkspaceFile: e.readWorkspaceFile,
      readSnapshot: (te) => it(te, B)
    }, [...ce.manualPaths.get(Nn(S)) ?? []]);
    return B() && ce.manifests.set(S.id, Js(Z)), Z;
  }
  async function We(S, B, j, Z, te) {
    const oe = B.byPath.get(j);
    if (oe?.deletedInTarget) return null;
    const he = Nn(S) + ":" + j, ge = ce.pendingCommits.get(S.runId);
    if (B.stateMismatch || ge && ge !== S.stateId) {
      const tt = oe?.sha256;
      return tt ? ce.hashes.get(JSON.stringify([tt, j])) ?? "unavailable" : "unavailable";
    }
    const Ve = ce.files.get(he);
    if (Ve) return Ve;
    const $t = be(S.runId).workspace;
    if (!te && ($t === "suspected_slim" || $t === "unavailable" || oe?.source === "events"))
      return "unavailable";
    const rt = await e.readWorkspaceFile(S.runId, j);
    if (!Z()) return null;
    if (rt)
      _e(S.runId, { workspace: "available" }), ce.files.set(he, rt), rt.sha256 && ce.hashes.set(JSON.stringify([rt.sha256, j]), rt);
    else if (oe && oe.source !== "events")
      return _e(S.runId, { workspace: "unavailable" }), "unavailable";
    return rt;
  }
  function St(S, B) {
    const j = Js(Eu(S, B.text));
    we.value = { path: S, status: "ready", file: B, document: j };
  }
  async function Ge(S, B, j, Z, te = !1) {
    if (se.value = j, B.byPath.get(j)?.deletedInTarget) {
      we.value = { path: j, status: "deleted" };
      return;
    }
    we.value = { path: j, status: "loading" };
    try {
      const oe = await We(S, B, j, Z, te);
      if (!Z()) return;
      oe === "unavailable" ? we.value = { path: j, status: "unavailable" } : oe ? St(j, oe) : we.value = { path: j, status: "missing" };
    } catch (oe) {
      if (!Z()) return;
      we.value = { path: j, status: Wa(oe) ? "directory" : "error", errorMessage: Yi(oe) };
    }
  }
  async function et(S, B = !1, j = !1) {
    const Z = O.value, te = q.value, oe = se.value, he = P.value, ge = K.value;
    if (!Z || !te || !he || !ge || Z.id === te.id) {
      Se.value = ts("need_pair");
      return;
    }
    if (!oe) {
      Se.value = ts("idle");
      return;
    }
    const Ve = hr(he, oe), $t = hr(ge, oe), rt = { ...ts("loading"), basePresence: Ve, targetPresence: $t };
    if (Ve === "unknown" || $t === "unknown") {
      Se.value = { ...rt, status: "unavailable" };
      return;
    }
    Se.value = rt;
    try {
      const [tt, je] = await Promise.all([
        Ve === "present" ? We(Z, he, oe, S, B) : null,
        $t === "present" ? We(te, ge, oe, S, B) : null
      ]);
      if (!S()) return;
      if (tt === "unavailable" || je === "unavailable") {
        Se.value = { ...rt, status: "unavailable" };
        return;
      }
      if (!tt && !je) {
        Se.value = { ...rt, status: "both_missing" };
        return;
      }
      let Zt;
      tt ? je ? Zt = (tt.sha256 && je.sha256 ? tt.sha256 === je.sha256 : tt.text === je.text) ? "unchanged" : "modified" : Zt = "deleted" : Zt = "added", Q.value = new Map(Q.value).set(oe, Zt);
      const hs = Mh(tt?.text ?? "", je?.text ?? "", { force: j });
      Ve !== $t && (hs.identical = !1), Se.value = { ...rt, status: "ready", baseFile: tt, targetFile: je, result: hs };
    } catch (tt) {
      S() && (Se.value = { ...rt, status: "error", errorMessage: Yi(tt) });
    }
  }
  async function Tt(S, B = !1) {
    const j = O.value, Z = q.value;
    if (ee(), !j || !Z || j.id === Z.id) {
      Se.value = ts("need_pair");
      return;
    }
    fe.value = !0;
    try {
      const [te, oe] = await Promise.all([Me(j, S), Me(Z, S)]);
      if (!S()) return;
      P.value = te, K.value = oe, F.value = oe;
      const he = Sm(te, oe);
      if (Q.value = new Map(he.map((ge) => [ge.path, ge.status])), !se.value || !Q.value.has(se.value)) {
        const ge = he.find((Ve) => Ve.status !== "unchanged");
        se.value = ge?.path ?? he[0]?.path ?? null;
      }
      await et(S, B);
    } finally {
      S() && (fe.value = !1);
    }
  }
  function at() {
    return fe.value = !1, pe.begin("selection");
  }
  async function Mt(S) {
    const B = es(v.value, S);
    if (!B || !pe.active) return;
    const j = at();
    if ($.value = B.id, G.value = be(B.runId).workspace, F.value = null, we.value = { path: "", status: "idle" }, B.id === W.value && (f.value = !1), m.value === "diff") {
      I.value = B.id, T.value === B.id && (T.value = y.value?.id ?? null), await Tt(j);
      return;
    }
    fe.value = !0;
    try {
      const Z = await Me(B, j);
      if (!j()) return;
      F.value = Z;
      const te = Tm(Z.files, se.value);
      se.value = te, te ? await Ge(B, Z, te, j) : Z.stateMismatch && (we.value = { path: "", status: "unavailable" });
    } finally {
      j() && (fe.value = !1);
    }
  }
  async function ds(S) {
    const B = dn(S), j = h.value;
    if (!B || !j || !pe.active) return;
    const Z = at();
    if (se.value = B, V.value = "content", m.value === "diff") {
      !P.value || !K.value ? await Tt(Z, !0) : await et(Z, !0);
      return;
    }
    const te = F.value ?? await Me(j, Z);
    Z() && (F.value = te, await Ge(j, te, B, Z, !0));
  }
  async function ps(S) {
    if (!pe.active || m.value === S) return;
    const B = m.value;
    if (m.value = S, S === "diff") {
      const j = $.value;
      (I.value !== j || !T.value || T.value === j) && (T.value = y.value?.id ?? null), I.value = j, await Tt(at());
    } else B === "diff" && $.value && (ee(), await Mt($.value));
  }
  function Ti(S) {
    M.value = S, t.update({ defaultDiffLayout: S });
  }
  function Ei(S) {
    k.value = S, t.update({ showChangedFilesOnly: S });
  }
  function Ci() {
    b.value = !b.value, t.update({ showToc: b.value });
  }
  async function Ms(S = $.value) {
    const B = es(v.value, S);
    if (!B || !pe.active) return;
    const j = at(), Z = await Mi(B, j);
    if (j()) {
      if (Z.kind !== "found") {
        const te = Z.kind === "root" ? "versions.noParent" : Z.kind === "not_loaded" ? "versions.parentNotLoaded" : "versions.parentUnavailable";
        N(qe(te));
        return;
      }
      await jn(Z.version.id, B.id);
    }
  }
  async function jn(S, B) {
    if (!pe.active) return;
    const j = at();
    T.value = S, I.value = B, B && ($.value = B, F.value = null, G.value = h.value ? be(h.value.runId).workspace : "unknown"), m.value = "diff", await Tt(j);
  }
  async function Nt() {
    await jn(I.value, T.value);
  }
  async function pn() {
    await ps("rendered");
  }
  async function $n() {
    pe.active && await et(at(), !0, !0);
  }
  async function Yt(S, B) {
    if (!S) return { kind: "invalid" };
    const j = h.value;
    if (!j || !pe.active) return { kind: "cancelled" };
    const Z = at();
    try {
      let te = F.value ?? await Me(j, Z);
      if (!Z()) return { kind: "cancelled" };
      if (te.files.some((ge) => !ge.deletedInTarget && ge.path.startsWith(S + "/")))
        return { kind: "directory" };
      const oe = await We(j, te, S, Z, !0);
      if (!Z()) return { kind: "cancelled" };
      if (oe === "unavailable") return { kind: "unavailable" };
      if (!oe) return { kind: "missing" };
      const he = te.byPath.get(S);
      if (!he || he.source === "events") {
        const ge = Nn(j), Ve = ce.manualPaths.get(ge) ?? /* @__PURE__ */ new Set();
        if (Ve.add(S), ce.manualPaths.set(ge, Ve), ce.manifests.delete(j.id), te = await Me(j, Z), !Z()) return { kind: "cancelled" };
      }
      if (F.value = te, se.value = S, V.value = "content", m.value === "diff") {
        if (await Tt(Z, !0), !Z()) return { kind: "cancelled" };
      } else
        St(S, oe);
      return B === void 0 ? { kind: "opened", path: S } : { kind: "opened", path: S, fragment: B };
    } catch (te) {
      return Z() ? Wa(te) ? { kind: "directory" } : { kind: "error", message: Yi(te) } : { kind: "cancelled" };
    }
  }
  function Ai(S) {
    return Yt(mm(S));
  }
  function Ii(S, B) {
    return Yt(dn(S), B);
  }
  function Li(S) {
    const B = we.value;
    if (B.status !== "ready" || !B.document || !B.file) return "";
    const j = B.document.chunks[S];
    if (!j) return "";
    const te = (B.document.isMarkdown ? t.state.markdownRenderer : "plain") + ":" + S, oe = ce.renderedChunks.get(B.document) ?? /* @__PURE__ */ new Map(), he = oe.get(te);
    if (he !== void 0) return he;
    let ge = "";
    if (!B.document.isMarkdown)
      ge = Au(
        j.text,
        B.document.language,
        e.sanitizeHtml,
        e.highlightCode
      );
    else if (t.state.markdownRenderer === "legacy")
      ge = e.formatLegacyMarkdown(j.text);
    else {
      const Ve = {
        currentFilePath: B.path,
        headingIds: j.headingIds,
        sanitizeHtml: e.sanitizeHtml,
        highlightCode: e.highlightCode
      };
      ge = Om.renderPreparedChunk?.(j, Ve) ?? gl(j.text, Ve);
    }
    return oe.set(te, ge), ce.renderedChunks.set(B.document, oe), ge;
  }
  async function Ri(S, B) {
    if (Kt === S) return;
    X();
    const j = await e.readRunEvents({ runId: S, beforeSeq: Number.MAX_SAFE_INTEGER, limit: 1 });
    if (!B()) return;
    const Z = yt;
    Kt = S;
    const te = e.subscribeRun(S, (oe) => {
      if (!(!pe.active || Z !== yt || Kt !== S)) {
        if (oe.type === "persistent_changes_committed") {
          const he = oe.payload?.stateId;
          if (typeof he != "string" || !he || he === ce.runStates.get(S)) return;
          ce.pendingCommits.set(S, he), Re(S);
          const ge = m.value === "diff" && O.value?.runId === S;
          (h.value?.runId === S || ge) && (at(), F.value = null, we.value = { path: se.value ?? "", status: "unavailable" }, ee(), m.value === "diff" && (Se.value = ts("unavailable"))), Gn();
          return;
        }
        ["run_completed", "persistent_state_metadata_updated", "run_failed", "run_cancelled", "run_partial_success"].includes(oe.type) && (X(), Re(S), Gn());
      }
    }, { afterSeq: j.maxSeq ?? 0 });
    if (Z !== yt) {
      te?.();
      return;
    }
    xt = te, te || X();
  }
  function Gn() {
    pe.active && (dt !== null && clearTimeout(dt), dt = setTimeout(() => {
      dt = null, s.value ? hn({ jumpToLatest: !1 }) : Pn();
    }, 350));
  }
  async function Kn(S, B, j) {
    const Z = await e.listRuns({
      chatRef: S ?? void 0,
      stableChatId: B ?? void 0,
      statuses: Nw,
      limit: 5
    });
    j() && (kt = new Set(Z.map((te) => te.runId)), c.value = Z.length > 0, Z[0] ? await Ri(Z[0].runId, j) : X());
  }
  async function Pn() {
    if (!pe.active || !e.isAvailable()) return;
    const S = pe.begin("running");
    try {
      const { chatRef: B, stableChatId: j } = await e.getCurrentChatKey();
      if (!S()) return;
      if (!B && !j) {
        c.value = !1, X();
        return;
      }
      await Kn(B, j, S);
    } catch {
    }
  }
  function wt(S) {
    const B = v.value.length ? d : g;
    B.value = Yi(S);
  }
  function Xt(S, B) {
    if (!S) return null;
    const j = Nn(S);
    return B.find((Z) => Z.id === S.id) ?? B.find((Z) => Nn(Z) === j) ?? null;
  }
  async function hn(S = {}) {
    if (!pe.active) return;
    let B = pe.begin("history");
    if (l.value = !1, i.value = e.isAvailable(), !i.value) {
      ve();
      return;
    }
    o.value = !0, g.value = d.value = null;
    try {
      const { chatRef: j, stableChatId: Z, handle: te } = await e.getCurrentChatKey();
      if (!B()) return;
      if (!te) {
        ve();
        return;
      }
      const oe = Hw(j, Z);
      if (_t && oe !== _t && (ve(), B = pe.begin("history"), o.value = !0), _t = oe, r.value = !0, await Kn(j, Z, pe.begin("running")).catch(() => {
      }), !B()) return;
      let he = await e.readHistoryTail(te, bo);
      if (!B()) return;
      let ge = to(he.messages, he.startIndex), Ve = 1;
      const $t = S.resetWindow ? 1 : bt, rt = [h.value, O.value, q.value], tt = S.resetWindow || S.jumpToLatest ? void 0 : Math.min(...rt.map((Et) => Et?.messageIndex ?? 1 / 0));
      for (; he.hasMoreBefore && (Ve < $t || tt !== void 0 && he.startIndex > tt || Ve < Fw && ge.length < t.state.defaultFloorLimit); ) {
        const Et = await e.readHistoryBefore(te, he, bo);
        if (!B()) return;
        if (Et.startIndex >= he.startIndex) break;
        he = Et, ge = sa(ge, to(he.messages, he.startIndex)), Ve++;
      }
      const je = es(v.value, W.value), Zt = h.value, hs = O.value, gn = q.value, Ds = m.value !== "diff" && je && je.id === Zt?.id, qn = qt.value, Pt = ge.flatMap((Et) => Et.swipes);
      Be(Pt), S.force && (ce.events.clear(), ce.files.clear(), ce.artifacts.clear(), ce.snapshots.clear(), ce.snapshotInflight.clear()), (S.force || qn.length !== Pt.length || Pt.some((Et, Fs) => Et.id !== qn[Fs].id || Et.baseStateId !== qn[Fs].baseStateId)) && ce.manifests.clear(), Qe = te, st = he, bt = Ve, a.value = he.hasMoreBefore, v.value = Js(ge);
      const mn = ia(ge, kt);
      if (W.value = mn?.id ?? null, !mn) {
        re();
        return;
      }
      const Oi = je && Nn(mn) !== Nn(je), Ns = Xt(Zt, Pt), Yn = S.jumpToLatest || !Ns || kt.has(Ns.runId) || Ds && Oi ? mn : Ns;
      Oi && (f.value = Yn.id !== mn.id), T.value = Xt(hs, Pt)?.id ?? null, I.value = Xt(gn, Pt)?.id ?? null, (m.value === "diff" || Yn.id !== $.value || !F.value || !ce.manifests.has(Yn.id)) && await Mt(Yn.id);
    } catch (j) {
      B() && wt(j);
    } finally {
      B() && (o.value = !1);
    }
  }
  async function $s(S, B) {
    const j = Qe;
    if (!pe.active || o.value || !j || !st?.hasMoreBefore) return null;
    const Z = pe.begin("history");
    l.value = !0, g.value = d.value = null;
    try {
      let te = st, oe = v.value, he = 0;
      for (; te.hasMoreBefore && he < 3; ) {
        const ge = await e.readHistoryBefore(j, te, bo);
        if (!Z() || B && !B()) return null;
        if (ge.startIndex >= te.startIndex || (te = ge, he++, oe = sa(oe, to(te.messages, te.startIndex)), S ? ui(S, oe) : oe.length - v.value.length >= 5)) break;
      }
      return st = te, bt += he, a.value = te.hasMoreBefore, v.value = Js(oe), Be(qt.value), ce.manifests.clear(), W.value = ia(oe, kt)?.id ?? null, Z;
    } catch (te) {
      return Z() && (!B || B()) && wt(te), null;
    } finally {
      Z() && (l.value = !1);
    }
  }
  async function Pr() {
    if (l.value) return;
    const S = await $s();
    if (!S || !S()) return;
    const B = $.value ?? W.value;
    B && await Mt(B);
  }
  async function Mi(S, B) {
    const j = Y(S);
    if (j.kind !== "not_loaded") return j;
    const Z = await $s(S, B);
    if (!B()) return { kind: "unavailable" };
    if (Z?.() && h.value?.id === S.id) {
      const te = await Me(S, B);
      if (!B()) return { kind: "unavailable" };
      F.value = te;
    }
    return Y(S);
  }
  async function Ps(S = $.value) {
    const B = es(v.value, S);
    if (!B || !pe.active) return { kind: "unavailable" };
    const j = Y(B);
    return j.kind !== "not_loaded" ? j : Mi(B, at());
  }
  async function Or() {
    f.value = !1, m.value === "diff" && (m.value = "rendered"), W.value ? await Mt(W.value) : await hn({ jumpToLatest: !0 });
  }
  function Os() {
    f.value = !1;
  }
  async function $i() {
    pe.active && (s.value = !0, await hn());
  }
  function Pi() {
    s.value = !1;
  }
  async function On() {
    s.value ? Pi() : await $i();
  }
  const Dr = e.subscribeHostEvents({
    onChatChanged: () => {
      pe.active && (ve(), s.value ? hn({ jumpToLatest: !0 }) : Pn());
    },
    onGenerationStarted: () => {
      Pn();
    },
    onGenerationEnded: () => {
      Gn();
    },
    onMessageUpdated: () => {
      Gn();
    }
  });
  function Nr() {
    pe.active && (pe.dispose(), s.value = !1, Dr(), ve());
  }
  return {
    chatEpoch: n,
    isOpen: s,
    hostAvailable: i,
    hasChat: r,
    loading: o,
    loadingEarlier: l,
    hasMoreHistory: a,
    isAgentRunning: c,
    hasNewVersionNotice: f,
    globalError: g,
    refreshError: d,
    workspaceAvailability: U,
    parentResolution: H,
    loadParentVersion: Ps,
    toastMessage: L,
    viewMode: m,
    diffLayout: M,
    mobileTab: V,
    onlyChangedFiles: k,
    showToc: b,
    floors: v,
    allVersions: qt,
    selectedVersionId: $,
    selectedVersion: h,
    selectedParentVersion: y,
    latestStableVersionId: W,
    hasColdSwipesAny: A,
    compareBaseId: T,
    compareTargetId: I,
    compareBaseVersion: O,
    compareTargetVersion: q,
    currentManifest: F,
    manifestLoading: fe,
    fileTree: D,
    selectedFilePath: se,
    activeFile: we,
    diffState: Se,
    open: $i,
    close: Pi,
    toggle: On,
    refresh: hn,
    loadEarlierFloors: Pr,
    selectVersion: Mt,
    selectFile: ds,
    setViewMode: ps,
    setDiffLayout: Ti,
    setOnlyChangedFiles: Ei,
    toggleToc: Ci,
    compareWithParent: Ms,
    setComparePair: jn,
    swapCompareVersions: Nt,
    exitCompareMode: pn,
    forceComputeDiff: $n,
    openManualPath: Ai,
    navigateInternalLink: Ii,
    switchToLatestVersion: Or,
    dismissNewVersionNotice: Os,
    renderChunkHtml: Li,
    showToast: N,
    dispose: Nr
  };
}
const Ga = "tt-persist-reader-root", Ka = "tt-persist-reader-settings-root", qa = "tt-persist-reader-wand-item", Bw = 50;
let Ts = null, $o = null, Ut = null, an = null, Tn = null, di = null, Es = null, Cs = null, cs = null, pi = null, hi = !1, ks = null, _s = 0, gi = null, mi = null;
function Uw() {
  return document.readyState !== "loading" ? Promise.resolve() : new Promise((e) => {
    document.addEventListener("DOMContentLoaded", () => e(), { once: !0 });
  });
}
function Ww(e, t) {
  const n = document.getElementById("extensionsMenu");
  if (!n) return !1;
  if (Tn && Tn.isConnected && Tn.parentElement === n)
    return !0;
  Tn?.remove(), document.getElementById(qa)?.remove();
  const s = document.createElement("div");
  s.id = qa, s.className = "list-group-item flex-container flexGap5 interactable", s.setAttribute("role", "button"), s.setAttribute("tabindex", "0");
  const i = document.createElement("div");
  i.className = "fa-fw fa-solid fa-book-open extensionsMenuExtensionButton";
  const r = document.createElement("span");
  r.textContent = t.t("app.menuLabel"), s.append(i, r);
  const o = () => {
    const l = document.getElementById("extensionsMenuButton");
    n.style.display !== "none" && l && getComputedStyle(n).display !== "none" && l.click(), e.open();
  };
  return s.addEventListener("click", o), s.addEventListener("keydown", (l) => {
    (l.key === "Enter" || l.key === " ") && (l.preventDefault(), o());
  }), n.appendChild(s), Tn = s, !0;
}
function Vw(e, t, n) {
  const s = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
  if (!s) return !1;
  if (Ut && an && an.isConnected && an.parentElement === s)
    return !0;
  if (Ut) {
    try {
      Ut.unmount();
    } catch {
    }
    Ut = null;
  }
  an?.remove(), an = null, document.getElementById(Ka)?.remove();
  const i = document.createElement("div");
  return i.id = Ka, i.className = "extension_container", s.appendChild(i), an = i, Ut = su(Wy, {
    controller: e,
    settings: t
  }), Ut.provide(Zo, n), Ut.mount(i), !0;
}
function jw() {
  const e = !Tn || !Tn.isConnected, t = !Ut || !an || !an.isConnected;
  return e || t;
}
function Po() {
  !hi || !Cs || !cs || !pi || (Ww(Cs, pi), Vw(Cs, cs, pi));
}
function Gw() {
  if (di?.disconnect(), di = null, typeof MutationObserver > "u" || !document.body) return;
  const e = new MutationObserver(() => {
    jw() && Es === null && (Es = setTimeout(() => {
      Es = null, Po();
    }, Bw));
  });
  e.observe(document.body, { childList: !0, subtree: !0 }), di = e;
}
function Ou() {
  gi && (window.removeEventListener("pagehide", gi), gi = null), mi && (window.removeEventListener("pageshow", mi), mi = null);
}
function Ya() {
  if (_s += 1, hi = !1, ks = null, Ou(), Es !== null && (clearTimeout(Es), Es = null), di?.disconnect(), di = null, Tn?.remove(), Tn = null, Ut) {
    try {
      Ut.unmount();
    } catch {
    }
    Ut = null;
  }
  if (an?.remove(), an = null, Ts) {
    try {
      Ts.unmount();
    } catch {
    }
    Ts = null;
  }
  if ($o?.remove(), $o = null, Cs?.dispose(), Cs = null, cs) {
    const e = cs;
    cs = null, e.dispose();
  }
  pi = null, delete window.__TT_PERSIST_READER__;
}
async function Du() {
  if (hi) return;
  if (ks) return ks;
  const e = _s, n = (async () => {
    try {
      if (await Uw(), e !== _s || (await Mw(), e !== _s)) return;
      const s = Ow(), i = $p(() => s.getExtensionStore());
      if (await i.load(), e !== _s) return;
      const r = Jo(), o = zw(s, i);
      Cs = o, cs = i, pi = r, document.getElementById(Ga)?.remove();
      const l = document.createElement("div");
      l.id = Ga, document.body.appendChild(l), $o = l, Ts = su(dy, {
        controller: o,
        settings: i,
        host: s
      }), Ts.provide(Zo, r), Ts.mount(l), hi = !0, Po(), Gw(), window.__TT_PERSIST_READER__ = {
        open: () => o.open(),
        close: () => o.close(),
        toggle: () => o.toggle()
      }, Ou(), gi = (a) => {
        cs?.flush(), a.persisted || Ya();
      }, mi = (a) => {
        a.persisted && (hi ? Po() : Du());
      }, window.addEventListener("pagehide", gi), window.addEventListener("pageshow", mi);
    } catch (s) {
      console.error("[Persist Reader] Failed to initialize extension:", s), e === _s && Ya();
    } finally {
      ks === n && (ks = null);
    }
  })();
  return ks = n, n;
}
Du();
export {
  Du as bootstrap,
  Ya as dispose
};
//# sourceMappingURL=index.js.map
