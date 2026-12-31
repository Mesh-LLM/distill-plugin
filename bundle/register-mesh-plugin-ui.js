var Ss = Object.defineProperty;
var ka = (e) => {
  throw TypeError(e);
};
var Es = (e, t, r) => t in e ? Ss(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var ce = (e, t, r) => Es(e, typeof t != "symbol" ? t + "" : t, r), mn = (e, t, r) => t.has(e) || ka("Cannot " + r);
var m = (e, t, r) => (mn(e, t, "read from private field"), r ? r.call(e) : t.get(e)), W = (e, t, r) => t.has(e) ? ka("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), se = (e, t, r, n) => (mn(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r), R = (e, t, r) => (mn(e, t, "access private method"), r);
var Vt = Array.isArray, qs = Array.prototype.indexOf, or = Array.prototype.includes, un = Array.from, Wa = Object.defineProperty, vt = Object.getOwnPropertyDescriptor, Ps = Object.getOwnPropertyDescriptors, ja = Object.prototype, Ms = Array.prototype, Ya = Object.getPrototypeOf, Tn = Object.isExtensible, Ts = Object.prototype.hasOwnProperty;
const Nn = () => {
};
function Ns(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Os() {
  var e, t, r = new Promise((n, a) => {
    e = n, t = a;
  });
  return { promise: r, resolve: e, reject: t };
}
const ee = 2, Ft = 4, Cs = 1 << 24, et = 16, Ge = 32, Je = 64, Ka = 128, Yr = 256, Fe = 512, de = 2048, Te = 4096, qe = 8192, we = 16384, Mt = 32768, Kr = 1 << 25, nr = 65536, On = 1 << 17, Nr = 1 << 19, be = 1 << 28, As = 1 << 20, yr = 1 << 21, ar = 1 << 22, We = 1 << 23, zs = 1 << 27, Ye = 1 << 26, mr = Symbol("$state"), Qa = Symbol("component"), Dr = Symbol("attributes"), Cn = Symbol("class"), An = Symbol("style"), cr = Symbol("text"), Ir = Symbol("form reset"), iu = Symbol("hmr anchor"), Ls = 1, Rs = 2, Ds = 16, Is = 1, Za = {}, Ee = Symbol("uninitialized"), Js = "http://www.w3.org/1999/xhtml";
function Fs(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Gs(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Bs(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Xa(e) {
  return e === this.v;
}
function Vs(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function $a(e) {
  return !Vs(e, this.v);
}
function Us(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Hs(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Ws(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ys(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ks(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Qs(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function el(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function Zs(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Xs(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function $s(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ei(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let lr = !1;
let ea = !1, zt = [];
function tl() {
  var e = zt;
  zt = [], Ns(e);
}
function rl(e) {
  if (zt.length === 0 && !gr) {
    var t = zt;
    queueMicrotask(() => {
      t === zt && tl();
    });
  }
  zt.push(e);
}
function ti() {
  for (; zt.length > 0; )
    tl();
}
const ri = -6145;
function Ne(e, t) {
  e.f = e.f & ri | t;
}
function Or(e) {
  (e.f & Fe) !== 0 || e.edges === null ? Ne(e, 0) : Ne(e, Te);
}
let ze = null;
function Qr(e) {
  ze = e;
}
function Nt(e, t = !1, r) {
  ze = {
    p: ze,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      te
    ),
    l: null
  };
}
function Ot(e) {
  var t = (
    /** @type {ComponentContext} */
    ze
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r)
      El(n);
  }
  return t.i = !0, ze = t.p, nl(e);
}
function nl(e = {}) {
  return Wa(e, Qa, { value: !0 }), e;
}
function al() {
  return !0;
}
let ll = null;
function ni(e, t, r, n) {
  var a = t.map(ta);
  {
    n(a);
    return;
  }
}
function ai(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function ta(e) {
  var t = ee | de;
  return te !== null && (te.f |= Nr), {
    ctx: ze,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Xa,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: (
      /** @type {V} */
      Ee
    ),
    wv: 0,
    parent: te,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function ue(e) {
  const t = /* @__PURE__ */ ta(e);
  return Dl(t), t;
}
// @__NO_SIDE_EFFECTS__
function li(e) {
  const t = /* @__PURE__ */ ta(e);
  return t.equals = $a, t;
}
function si(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      tt(
        /** @type {Effect} */
        t[r]
      );
  }
}
function ra(e) {
  var t = te, r = e.parent;
  if (!dt && r !== null && e.v !== Ee && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (we | qe)) !== 0)
    return Fs(), Or(e), e.v;
  Tt(r);
  try {
    return si(e), Ul(e);
  } finally {
    Tt(t);
  }
}
function Zr(e) {
  if (fa(e)) {
    var t = ae == null ? void 0 : ae.records, r = t == null ? void 0 : t.get(e), n = r === void 0 ? null : Bl(e);
    if (r !== void 0 && Bn(r.deps, r.dv, n)) {
      if (Bt(n)) return;
      t.delete(e), Wl(e, r);
    } else
      ra(e);
  }
}
function ii(e) {
  var t;
  if (e.effects !== null)
    for (const r of e.effects)
      (r.teardown || (r.f & zs) !== 0) && ((t = r.teardown) == null || t.call(r), r.fn !== null && (r.teardown = Nn), va(r), sa(r));
}
function sl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Sr(t);
}
let Gt = null, Wt = null, $ = null, zr = null, K = null;
function zn(e) {
  K = e;
}
function Xr(e) {
  var t = K = {
    reverted_values: new Map(K == null ? void 0 : K.reverted_values),
    derived_cache: null,
    parent: K
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function na(e, t) {
  var l;
  for (var r = K; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var a = n.get(e);
      if (a === void 0 || a.v === _r(e)) continue;
      n.set(t, {
        v: t.v,
        wv: ua(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), (l = r.derived_cache) == null || l.clear();
  }
}
let xe = null;
function _r(e) {
  return e.v;
}
let ae = null, Ln = null;
var oi = /* @__PURE__ */ new Set();
let gr = !1, br = null, Jr = null;
var Sa = 0, Fr = 0;
function aa() {
  return ++Fr;
}
let di = 1, gn = null, ui = 0;
const Rn = [], $r = [];
function fi(e) {
  for (let t = $r.length - 1; t >= 0; t--)
    e.wv >= $r[t] && Rn[t].push(e);
}
var Er, qr, yt, nt, Qt, Ze, Ce, ct, _t, Qn, Zn, M, il, Gr, ol, dl, ul, vi, fl, vl, cl, Dn, Br, ft, ci, In, Vr, Jn, _i, pr;
const on = class on {
  constructor() {
    W(this, M);
    ce(this, "id", di++);
    /** True as soon as `#process` was called */
    ce(this, "started", !1);
    ce(this, "linked", !0);
    /** @type {Batch | null} */
    ce(this, "prev", null);
    /** @type {Batch | null} */
    ce(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>> | null} */
    ce(this, "async_deriveds", null);
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    ce(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    ce(this, "previous", /* @__PURE__ */ new Map());
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    ce(this, "records", null);
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    ce(this, "folded", []);
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    W(this, Er, null);
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    W(this, qr, null);
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number> | null}
     */
    W(this, yt, null);
    /**
     * Effects whose async work settled, waiting to be removed from `#pending`
     * when this batch starts processing (so another batch flushing first doesn't
     * treat this batch's boundary work as rendered before it flushes)
     * @type {Effect[]}
     */
    W(this, nt, []);
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    W(this, Qt, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number> | null}
     */
    W(this, Ze, null);
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * stamps ancestor branches/roots with the pass's `traversal_version` (see `#resolve`) —
     * is deferred until the batch is processed.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    W(this, Ce, []);
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect> | null}
     */
    W(this, ct, null);
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect> | null}
     */
    W(this, _t, null);
    ce(this, "is_fork", !1);
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    ce(this, "merged", null);
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch> | null}
     */
    ce(this, "merge_requests", null);
    W(this, Qn, !1);
    W(this, Zn, !1);
    Wt === null ? Gt = Wt = this : (Wt.next = this, this.prev = Wt), Wt = this;
  }
  /**
   * Whether `effect` is inside a branch that this batch skips, i.e. doesn't exist in its view of the world
   * @param {Effect} effect
   */
  is_skipped(t) {
    for (var r = (
      /** @type {Effect | null} */
      t
    ); r !== null; r = r.parent)
      if (R(this, M, Gr).call(this, r)) return !0;
    return !1;
  }
  /**
   * Whether async work in `effect` holds up this batch — or, with `root`, the boundary whose content `root` is.
   * It doesn't if the effect is inside a branch that this batch skips (the branch is going to be destroyed),
   * or inside a boundary that is pending (which shows its pending snippet in the meantime).
   * Unlike a skipped branch, the content of a pending boundary does exist in the view of the batch: its
   * effects are still re-validated (see `#revalidate`), they just don't keep the batch from committing
   * @param {Effect} effect
   * @param {Effect | null} [root]
   */
  is_blocked_by(t, r = null) {
    return !1;
  }
  /**
   * Whether `root` (a boundary's `#main_effect`) exists and has no blocking pending async work in this batch's view
   * @param {Effect} root
   */
  is_boundary_ready(t) {
    return !0;
  }
  /**
   * @param {Effect} effect
   */
  skip_effect(t) {
    var r;
    (m(this, ct) ?? se(this, ct, /* @__PURE__ */ new Set())).add(t), (r = m(this, _t)) == null || r.delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    var r, n;
    ((r = m(this, ct)) != null && r.delete(t) || !((n = m(this, _t)) != null && n.has(t)) && ((t.f & be) !== 0 || lr)) && this.revalidate_branch(t), (m(this, _t) ?? se(this, _t, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * Sync mode only (remove once non-async mode is removed)
   */
  get has_skipped_branches() {
    return m(this, ct) !== null && m(this, ct).size > 0;
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    (m(this, _t) ?? se(this, _t, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & (we | qe)) === 0 && !R(this, M, Gr).call(this, r) && ((n & (Ge | Je | On)) === 0 && r.fn !== null && this.schedule(r, Te), this.revalidate_branch(r));
    }
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values (and versions).
   * The source itself is only updated if this is its latest value, i.e. unless this
   * is a fork (whose writes only exist in its own view of the world) or a later batch
   * already wrote to it (e.g. because an async expression resolved in an earlier batch).
   * @param {Value} source
   * @param {any} value
   * @param {boolean} same whether the value equals the real one (it can, if this batch sees another one, see
   * `internal_set`) — in which case the source isn't updated, and the value gets the same version
   * @param {boolean} [error] whether the value is an error (thrown when read, see `runtime.js#get`)
   * @param {Effect[] | null} [updated_during_traversal]
   */
  capture(t, r, n, a = !1, l = null) {
    var u;
    var s = this.previous.get(t), i = wi(this, t);
    s === void 0 && (s = i == null ? void 0 : i.previous.get(t), s === void 0 && (t.v !== Ee || (t.f & (ee | ar)) === 0) && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & We) !== 0,
      assigned: (t.f & Ye) !== 0
    }), s !== void 0 && this.previous.set(t, s)), dt ? na(t) : s !== void 0 && (K == null || K.reverted_values.set(t, s), (u = K == null ? void 0 : K.derived_cache) == null || u.clear());
    var p = {
      v: r,
      wv: n ? t.wv : ua(),
      e: a,
      // a write to a derived is an assignment
      assigned: (t.f & ee) !== 0,
      async: (t.f & ar) !== 0
    };
    this.current.set(t, p), Lr && (xt ?? (xt = /* @__PURE__ */ new Set())).add(t), n && da(), !this.is_fork && i !== null && i.previous.set(t, p), !this.is_fork && !n && i === null && xi(t, p), n || (Fr++, this.mark(t, de, l));
  }
  deactivate() {
    $ = zr = ae = null;
  }
  flush() {
    var t = Xr(this.previous);
    try {
      R(this, M, dl).call(this), lr && oi.size > 0;
    } finally {
      Sa = 0, Ln = null, br = null, Jr = null, K = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    R(this, M, In).call(this, m(this, qr)), R(this, M, pr).call(this), (t = m(this, Qt)) == null || t.resolve();
  }
  /**
   * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
   * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
   */
  commit_writes() {
  }
  /**
   * @param {Effect} effect
   */
  increment(t) {
  }
  /**
   * @param {Effect} effect
   */
  decrement(t) {
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    (m(this, Er) ?? se(this, Er, /* @__PURE__ */ new Map())).set(
      t,
      Ue != null && Ue.size ? Ue : null
    );
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    (m(this, qr) ?? se(this, qr, /* @__PURE__ */ new Map())).set(
      t,
      Ue != null && Ue.size ? Ue : null
    );
  }
  settled() {
    return (m(this, Qt) ?? se(this, Qt, Os())).promise;
  }
  static ensure() {
    if ($ === null) {
      const t = $ = new on();
      zr === null && !gr && rl(() => {
        t.started || t.flush();
      });
    }
    return $;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    $ = this, ae = this, gn !== this.id && (gn = null);
  }
  /**
   * Run in this batch's view without changing the caller's read context.
   * The current batch is left intact, just as with `ensure()` — writes and newly
   * created effects still need to be flushed after returning to the caller.
   * @template T
   * @param {() => T} fn
   * @returns {T}
   */
  with_view(t) {
    return ae === this ? t() : ki(() => (this.activate(), t()));
  }
  /**
   * The record of `reaction` in this batch's view of the world, i.e. that of this batch
   * or of the (earlier) batches whose changes it includes, if any
   * @param {Reaction} reaction
   * @returns {BatchRecord | undefined}
   */
  get_record(t) {
    var n;
    var r = (n = this.records) == null ? void 0 : n.get(t);
    return r;
  }
  /**
   * @param {Value} signal
   * @param {number} status should be DIRTY or MAYBE_DIRTY
   * @param {Effect[] | null} [updated_during_traversal]
   * @returns {void}
   */
  mark(t, r, n = null) {
    var a = t.reactions;
    if (a !== null)
      for (var l = a.length, s = 0; s < l; s++) {
        var i = a[s], p = i.f, u = (p & de) === 0;
        if ((p & ee) !== 0) {
          u && Ne(i, r);
          var o = (
            /** @type {Derived} */
            i
          );
          o.mv !== Fr && (o.mv = Fr, this.mark(o, Te, n));
        } else if (u) {
          var d = (
            /** @type {Effect} */
            i
          );
          (p & et) !== 0 && Re !== null && (Ne(d, r), Re.add(d)), n !== null ? (Ne(d, r), n.push(d)) : this.schedule(d, r);
        }
      }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed.
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(t, r) {
    if (Ln = t, zr === this || !this.started && !this.is_fork && t === Z) {
      R(this, M, Vr).call(this, t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && ae === null) {
      R(this, M, Vr).call(this, t, r);
      return;
    }
    (t.f & yr) === 0 && (r = Te), R(this, M, Br).call(this, t, r);
  }
};
Er = new WeakMap(), qr = new WeakMap(), yt = new WeakMap(), nt = new WeakMap(), Qt = new WeakMap(), Ze = new WeakMap(), Ce = new WeakMap(), ct = new WeakMap(), _t = new WeakMap(), Qn = new WeakMap(), Zn = new WeakMap(), M = new WeakSet(), il = function() {
  return !1;
}, /**
 * Whether `effect` is a branch that this batch skips, that only exists offscreen for other batches,
 * or that a batch whose writes are part of this batch's view skips (unless this batch selected it)
 * @param {Effect} effect
 */
Gr = function(t) {
  var a, l, s, i;
  if ((a = m(this, ct)) != null && a.has(t)) return !0;
  if ((l = m(this, _t)) != null && l.has(t)) return !1;
  if ((t.f & be) !== 0) return !0;
  for (var r = this.folded.length - 1; r >= 0; r--) {
    var n = this.folded[r];
    if ((s = m(n, ct)) != null && s.has(t)) return !0;
    if ((i = m(n, _t)) != null && i.has(t)) return !1;
  }
  return !1;
}, /**
 * Convert the effects that were scheduled in this batch into the root effects
 * that need to be traversed, stamping the path to each effect with `version`
 * (in `wv` on ancestor branches/roots) so that the traversal can find them.
 * Because stamps are scoped to a single traversal pass, skipped, detached,
 * inert, or erroring branches can never leak markers to later passes.
 * @param {number} version
 * @returns {Effect[]}
 */
ol = function(t) {
  var r = [];
  for (const s of m(this, Ce))
    if (!((s.f & (we | qe)) !== 0 || (s.f & (de | Te)) === 0)) {
      for (var n = s, a = !1; n.parent !== null; ) {
        n = n.parent;
        var l = n.f;
        if ((l & (Je | Ge)) !== 0) {
          if (n.wv === t) {
            a = !0;
            break;
          }
          n.wv = t;
        }
      }
      a || r.push(n);
    }
  return se(this, Ce, []), r;
}, dl = function() {
  var r;
  for (var t = this; t !== null; )
    t = R(r = t, M, ul).call(r);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
ul = function() {
  var E, g, x, N, I, G;
  if ($ = zr = this, m(this, yt) !== null && m(this, nt).length > 0) {
    for (const q of m(this, nt)) {
      var t = m(this, yt).get(q) ?? 0;
      t <= 1 ? m(this, yt).delete(q) : m(this, yt).set(q, t - 1);
    }
    m(this, nt).length = 0;
  }
  if ((E = K == null ? void 0 : K.derived_cache) == null || E.clear(), this.started = !0, gn = this.id, m(this, Ze) !== null) {
    for (const [q, J] of m(this, Ze)) R(this, M, Vr).call(this, q, J);
    m(this, Ze).clear();
  }
  this.activate();
  for (var r = br = [], n = [], a = Jr = []; m(this, Ce).length > 0; ) {
    Sa++ > 1e3 && (R(this, M, pr).call(this), gi());
    var l = ++ui, s = R(this, M, ol).call(this, l);
    Rn.push(s), $r.push(l);
    try {
      for (let q = 0; q < s.length; q++) {
        var i = s[q];
        (i.f & we) === 0 && R(this, M, fl).call(this, i, r, n, l);
      }
    } catch (q) {
      const J = R(this, M, il).call(this);
      if (J)
        R(this, M, ft).call(this, n), R(this, M, ft).call(this, r), R(this, M, ft).call(this, m(this, Ce)), R(this, M, ft).call(this, a);
      else {
        for (const P of m(this, Ce))
          Ne(P, 0);
        for (const P of a)
          Ne(P, 0);
      }
      se(this, Ce, []);
      for (const P of s)
        _l(P);
      throw J || this.discard(), q;
    } finally {
      Rn.pop(), $r.pop();
    }
    if (m(this, Ce).length > 0) {
      for (const q of n) m(this, Ce).push(q);
      for (const q of r) m(this, Ce).push(q);
      n.length = 0, r.length = 0;
    }
  }
  if ($ = null, a.length > 0) {
    var p = on.ensure();
    for (const q of a)
      (q.f & (de | Te)) !== 0 && p.schedule(q, Te);
  }
  if (br = null, Jr = null, this.merge_requests !== null && this.merge_requests.size > 0) {
    const q = Array.from(this.merge_requests, ai).filter((J) => J !== this && J.linked && !J.is_fork).sort((J, P) => J.id - P.id);
    if (this.merge_requests.clear(), q.length > 0) {
      R(this, M, ft).call(this, n), R(this, M, ft).call(this, r);
      for (var u = this, o = q.length; o--; ) {
        var d = q[o];
        d !== u && (R(g = d, M, Dn).call(g, u), u = d);
      }
      return u;
    }
  }
  const c = R(this, M, vl).call(this);
  if (c)
    return R(this, M, ft).call(this, n), R(this, M, ft).call(this, r), R(x = c, M, Dn).call(x, this), c;
  R(this, M, Jn).call(this, !0), R(this, M, In).call(this, m(this, Er));
  var h = Lr, v = xt;
  try {
    Lr = !0;
    var S = Ea(n);
    Ea(r, S);
  } finally {
    Lr = h, xt = v;
  }
  (N = m(this, Qt)) == null || N.resolve();
  var w = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    $
  );
  if (!((I = m(this, yt)) != null && I.size) && (m(this, Ce).length === 0 || w !== null) && R(this, M, pr).call(this), w !== null && K !== null)
    for (const [q, J] of K.reverted_values)
      ((G = w.previous.get(q)) == null ? void 0 : G.wv) !== J.wv && K.reverted_values.delete(q);
  return w;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
vi = function(t) {
}, /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {Effect[]} effects
 * @param {Effect[]} render_effects
 * @param {number} version
 */
fl = function(t, r, n, a) {
  t.wv = a - 1;
  for (var l = t.first; l !== null; ) {
    var s = l.f, i = (s & (Ge | Je)) !== 0, p = i && l.wv < a, u = p || (s & (qe | On)) !== 0 || R(this, M, Gr).call(this, l);
    if (!u && l.fn !== null) {
      i ? (s & Je) !== 0 && (l.wv = a - 1) : (s & Ft) !== 0 ? r.push(l) : (s & As) !== 0 ? n.push(l) : fa(l) && Sr(l);
      var o = l.first;
      if (o !== null) {
        l = o;
        continue;
      }
    }
    for (; l !== null; ) {
      var d = l.next;
      if (d !== null) {
        l = d;
        break;
      }
      l = l.parent;
    }
  }
}, vl = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && R(this, M, cl).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
cl = function(t) {
  for (const r of this.current.keys())
    if (t.current.has(r)) return !0;
  return !1;
}, /**
 * Take over the writes of a later batch that depends on this one, because it finished first
 * or aborted one of this batch's runs.
 * Values it produced (async results, deriveds) remain valid; block effects select their
 * branches again for this batch, if needed (their selections are keyed by batch)
 * @param {Batch} batch
 */
Dn = function(t) {
  var n, a, l;
  if (t.merge_requests !== null) {
    for (const s of t.merge_requests) (this.merge_requests ?? (this.merge_requests = /* @__PURE__ */ new Set())).add(s);
    t.merge_requests.clear();
  }
  for (const [s, i] of t.current) {
    if (!this.previous.has(s)) {
      const p = t.previous.get(s);
      p && this.previous.set(s, p);
    }
    this.current.set(s, i);
  }
  for (const [s, i] of t.records ?? [])
    (s.f & et) === 0 && ((n = this.records) == null || n.get(s), (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(s, i), (a = t.records) == null || a.delete(s));
  if (m(t, nt).length > 0) {
    for (const s of m(t, nt))
      m(this, nt).push(s);
    m(t, nt).length = 0;
  }
  if (m(t, Ze) !== null) {
    for (const [s, i] of m(t, Ze))
      R(this, M, Br).call(this, s, i);
    m(t, Ze).clear();
  }
  const r = () => t.discard();
  this.oncommit(r), this.ondiscard(r), t.merged = this, R(l = t, M, pr).call(l);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
Br = function(t, r) {
  var n;
  (r === de || ((n = m(this, Ze)) == null ? void 0 : n.get(t)) !== de) && (m(this, Ze) ?? se(this, Ze, /* @__PURE__ */ new Map())).set(t, r);
}, /**
 * @param {Effect[]} effects
 */
ft = function(t) {
  for (var r = 0; r < t.length; r += 1) {
    var n = t[r], a = n.f & (de | Te);
    a !== 0 && (R(this, M, Br).call(this, n, n.dv === null ? Te : a), Ne(n, 0));
  }
}, ci = function() {
}, /**
 * Runs the commit/discard callbacks.
 * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
 * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
 * run's view, like they would have during the run: of the values that the current teardown context
 * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
 * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
 * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null} callbacks
 */
In = function(t) {
  t === null || t.size === 0 || (Jt(() => {
    for (const [n, a] of t) {
      if (a === null) {
        n(this);
        continue;
      }
      var r = Xr();
      for (const [l, s] of a)
        r.reverted_values.has(l) && r.reverted_values.set(l, s);
      try {
        n(this);
      } finally {
        K = r.parent;
      }
    }
  }), t.clear());
}, /**
 * @param {Effect} effect
 * @param {number} status
 */
Vr = function(t, r) {
  (t.f & de) === 0 && Ne(t, r), m(this, Ce).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
Jn = function(t = !1) {
  var r = this.records;
  if (r !== null) {
    this.records = null;
    for (const [a, l] of r)
      if ((a.f & (ee | we)) === 0) {
        var n = !1;
        t && !n && Wl(a, l), lo(a);
      }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
_i = function() {
}, pr = function() {
  if (this.linked) {
    var t = this.prev, r = this.next;
    t === null ? Gt = r : t.next = r, r === null ? Wt = t : r.prev = t, this.linked = !1, R(this, M, Jn).call(this);
  }
};
let mt = on, pi = null;
function hi(e) {
  return mi(e);
}
function mi(e) {
  var t = gr, r = ae !== $ ? ae : null;
  gr = !0;
  try {
    for (var n; ; ) {
      if (ti(), $ === null)
        return (
          /** @type {T} */
          n
        );
      $.flush();
    }
  } finally {
    gr = t, ae = r;
  }
}
function gi() {
  try {
    Qs();
  } catch (e) {
    cn(e, Ln);
  }
}
var Lr = !1, xt = null;
let Re = null, Ue = null;
function bi(e) {
  if ((e.f & (Ft | Mt)) !== Ft) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function Ea(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var a = e[n++];
    if ((a.f & (we | qe)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !($ != null && $.is_skipped(a)) && !bi(a) && fa(a)) {
      Re = /* @__PURE__ */ new Set();
      var l = jr;
      if (Sr(a), a.edges === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && _n(a), (Re == null ? void 0 : Re.size) > 0) {
        var s = K;
        t !== null && Xr(t);
        var i = Ue;
        Ue = new Map(t);
        try {
          for (const u of Re) {
            if ((u.f & (we | qe)) !== 0 || $ != null && $.is_skipped(u)) continue;
            const o = [u];
            let d = u.parent;
            for (; d !== null; )
              Re.has(d) && (Re.delete(d), o.push(d)), d = d.parent;
            for (let c = o.length - 1; c >= 0; c--) {
              const h = o[c];
              (h.f & (we | qe)) !== 0 || $ != null && $.is_skipped(h) || Sr(h);
            }
          }
        } finally {
          Ue = i, Re == null || Re.clear(), K = s;
        }
      }
      if (jr !== l && $ !== null && xt !== null)
        for (const u of xt) {
          var p = $.current.get(u);
          p !== void 0 && p.wv > l && (t ?? (t = /* @__PURE__ */ new Map())).set(u, p);
        }
    }
    xt == null || xt.clear();
  }
  return Re = null, t;
}
function wi(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); )
    r = r.next;
  return r;
}
function xi(e, t) {
  da(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | We : e.f & ~We, (e.f & ee) !== 0 && (e.f |= Ye, Or(
    /** @type {Derived} */
    e
  ));
}
let yi = !1;
function ki(e) {
  var t = ae;
  ae = null;
  try {
    return e();
  } finally {
    ae = t;
  }
}
function _l(e, t) {
  Ne(e, 0);
  for (var r = e.first; r !== null; )
    _l(r), r = r.next;
}
function en(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Xa,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function Q(e, t) {
  const r = en(e);
  return Dl(r), r;
}
// @__NO_SIDE_EFFECTS__
function ji(e, t = !1, r = !0) {
  const n = en(e);
  return t || (n.equals = $a), n;
}
function Ur(e) {
  if (Z !== null) {
    var t = Z.f;
    ((t & On) !== 0 || !st && (t & (ee | et | ar)) !== 0) && al() && (it === null || !it.has(e)) && $s();
  }
}
function A(e, t) {
  return Ur(e), bt(e, t);
}
function bt(e, t) {
  return Fn(e, t, Jr);
}
function Fn(e, t, r = null) {
  var n = e.equals(t) && (e.f & We) === 0, a = xe == null ? void 0 : xe.get(e);
  if (!n || a !== void 0) {
    var l = mt.ensure();
    (e.f & (ee | de | Ye)) === (ee | de) && ra(
      /** @type {Derived} */
      e
    ), l.capture(e, t, n, !1, r), te !== null && (te.f & (de | Te | Ge | Je)) === 0 && Xi(e);
  } else dt && na(e);
  return t;
}
function qa(e) {
  bt(e, e.v + 1);
}
function Pa(e) {
  var t = dt && e.wv <= pn ? K == null ? void 0 : K.reverted_values.get(e) : void 0;
  return (t ?? (xe == null ? void 0 : xe.get(e)) ?? e).v;
}
function Ie(e) {
  if (typeof e != "object" || e === null || mr in e || Qa in e)
    return e;
  const t = Ya(e);
  if (t !== ja && t !== Ms)
    return e;
  var r = /* @__PURE__ */ new Map(), n = Vt(e), a = /* @__PURE__ */ Q(0), l = It, s = (u) => {
    if (It === l)
      return u();
    var o = Z, d = It;
    ot(null), Na(l);
    var c = u();
    return ot(o), Na(d), c;
  }, i = (
    /** @type {any} */
    e
  );
  n && r.set("length", /* @__PURE__ */ Q(
    /** @type {any[]} */
    e.length
  ));
  var p = (u, o) => s(() => {
    var d = o != null && o.writable ? o.value : Ee, c = /* @__PURE__ */ Q(d);
    try {
      c.v = Ie(d);
    } catch {
    }
    return c;
  });
  return new Proxy(i, {
    defineProperty(u, o, d) {
      (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && Zs(), Ur(a);
      var c = r.get(o);
      return c === void 0 ? s(() => {
        var h = /* @__PURE__ */ Q(d.value);
        return r.set(o, h), h;
      }) : bt(c, Ie(d.value)), !0;
    },
    deleteProperty(u, o) {
      Ur(a);
      var d = r.get(o);
      if (d === void 0) {
        var c = vt(u, o);
        if (c === void 0) return !0;
        d = p(o, c), r.set(o, d);
      } else if (_r(d) === Ee)
        return dt && na(d, a), !0;
      return bt(d, Ee), qa(a), !0;
    },
    get(u, o, d) {
      if (o === mr)
        return e;
      var c = r.get(o);
      if (c === void 0) {
        var h = o in u, v = h ? vt(u, o) : void 0;
        (!h || v != null && v.writable || !v && Z !== null) && (c = s(() => {
          var w = v ? Ie(u[o]) : Ee, E = /* @__PURE__ */ Q(w);
          return E;
        }), r.set(o, c));
      }
      if (c !== void 0) {
        var S = f(c);
        return S !== Ee ? S : Reflect.get(
          t,
          o,
          d
        );
      }
      return Reflect.get(u, o, d);
    },
    getOwnPropertyDescriptor(u, o) {
      var v;
      (v = this.has) == null || v.call(this, u, o);
      var d = Reflect.getOwnPropertyDescriptor(u, o), c = r.get(o);
      if (c === void 0 && d === void 0 && Z !== null && (c = p(o, d), r.set(o, c)), c !== void 0) {
        var h = f(c);
        if (h === Ee)
          return;
        if (d && "value" in d)
          d.value = h;
        else
          return {
            enumerable: !0,
            configurable: !0,
            value: h,
            writable: !0
          };
      }
      return d;
    },
    has(u, o) {
      var v;
      if (o === mr)
        return !0;
      var d = r.get(o), c = d === void 0 && Reflect.has(u, o);
      if (d !== void 0 || (te !== null || Z !== null) && (!c || (v = vt(u, o)) != null && v.writable)) {
        d === void 0 && (d = s(() => {
          var S = c ? Ie(u[o]) : Ee, w = /* @__PURE__ */ Q(S);
          return w;
        }), r.set(o, d));
        var h = f(d);
        return h !== Ee || o in t;
      }
      return c;
    },
    set(u, o, d, c) {
      Ur(a);
      var h = r.get(o), v = vt(u, o), S = h === void 0 ? v !== void 0 : _r(h) !== Ee;
      if (!S && v === void 0 && o in u) {
        var w = vt(t, o) ?? vt(ja, o);
        if (!(w != null && w.writable) || !Tn(u)) return !0;
      }
      if (n && o === "length")
        for (var E = d; E < _r(
          /** @type {Source<number>} */
          h
        ); E += 1) {
          var g = r.get(E + "");
          g === void 0 && E in u && (g = p(E + "", vt(u, E)), r.set(E + "", g)), g !== void 0 && bt(g, Ee);
        }
      if (h === void 0)
        (!S || v != null && v.writable) && (h = p(o, v), bt(h, Ie(d)), r.set(o, h));
      else {
        var x = s(() => Ie(d));
        bt(h, x);
      }
      if (v != null && v.set && v.set.call(c, d), !S) {
        if (n && typeof o == "string" && Si(o)) {
          var N = (
            /** @type {Source<number>} */
            r.get("length")
          ), I = Number(o);
          I >= _r(N) && bt(N, I + 1);
        }
        qa(a);
      }
      return !0;
    },
    ownKeys(u) {
      f(a);
      var o = Reflect.ownKeys(u).filter((h) => {
        var v = r.get(h);
        return v === void 0 || Pa(v) !== Ee;
      });
      for (var [d, c] of r)
        Pa(c) !== Ee && !Ts.call(u, d) && o.push(d);
      return o;
    },
    setPrototypeOf() {
      Xs();
    }
  });
}
function Si(e) {
  var t = +e >>> 0;
  return t !== 4294967295 && String(t) === e;
}
function tn(e) {
  try {
    if (e !== null && typeof e == "object" && mr in e)
      return e[mr];
  } catch {
  }
  return e;
}
function pl(e, t) {
  return Object.is(tn(e), tn(t));
}
var Ma, hl = el, ml = el;
function Ei() {
  if (Ma === void 0) {
    Ma = window;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    hl = vt(t, "firstChild").get, ml = vt(t, "nextSibling").get, Tn(e) && (e[Cn] = void 0, e[Dr] = null, e[An] = void 0, e.__e = void 0), Tn(r) && (r[cr] = void 0);
  }
}
function qi(e) {
  return document.createTextNode(e);
}
function sr() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function kr(e) {
  return (
    /** @type {TemplateNode | null} */
    hl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Cr(e) {
  return (
    /** @type {TemplateNode | null} */
    ml.call(e)
  );
}
function b(e, t) {
  return /* @__PURE__ */ kr(e);
}
function pt(e, t = !1) {
  {
    var r = /* @__PURE__ */ kr(e);
    return Ti(r) && Sl(r) === "" ? /* @__PURE__ */ Cr(r) : r;
  }
}
function U(e, t = !1) {
  return /* @__PURE__ */ kr(e);
}
function _(e, t = 1, r = !1) {
  let n = e;
  for (; t--; )
    n = /** @type {TemplateNode} */
    /* @__PURE__ */ Cr(n);
  return n;
}
function Pi(e) {
  e.textContent = "";
}
function gl() {
  if (Ue === null) return !1;
  var e = (
    /** @type {Effect} */
    te.f
  );
  return (e & Mt) !== 0;
}
function bl(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function rn() {
  return document.createDocumentFragment();
}
function Mi(e = "") {
  return document.createComment(e);
}
function wl(e, t, r = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function Ti(e) {
  return e instanceof Comment;
}
function xl(e) {
  return e.nodeName;
}
function yl(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function kl(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function gt(e, t) {
  return e.appendChild(t);
}
function fn(e, t) {
  e.before(t);
}
function jl(e) {
  e.remove();
}
function Ni(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function Oi(e, t) {
  e.textContent = t;
}
function Ci(e, t) {
  e.nodeValue = t;
}
function Sl(e) {
  return e.nodeValue;
}
function Ai(e, t) {
  return e.getAttribute(t);
}
function vn(e, t) {
  e.removeAttribute(t);
}
function zi(e, t) {
  return e.hasAttribute(t);
}
function Li(e, t) {
  e.innerHTML = t;
}
function Ri(e, t) {
  return document.importNode(e, t);
}
function Di(e, t) {
  e.style.cssText = t;
}
function Ii(e) {
  var t = te;
  if (t === null)
    return e;
  if ((t.f & Mt) === 0 && (t.f & Ft) === 0)
    throw e;
  cn(e, t);
}
function cn(e, t) {
  if (e === Za)
    throw e;
  if (!(t !== null && (t.f & we) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Ka) !== 0 && (t.f & (we | Kr)) === 0) {
        if ((t.f & Mt) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function Ji(e) {
  te === null && (Z === null && Ks(), Ys()), dt && Ws();
}
function Fi(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Ct(e, t) {
  var r = te;
  r !== null && (r.f & qe) !== 0 && (e |= qe);
  var n = {
    ctx: ze,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | de | Fe,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: ll
  }, a = n;
  if ((e & Ft) !== 0)
    br !== null ? br.push(n) : mt.ensure().schedule(n, de);
  else if (t !== null) {
    try {
      Sr(n);
    } catch (s) {
      throw tt(n), s;
    }
    a.edges === null && a.teardown === null && a.nodes === null && a.first === a.last && // either `null`, or a singular child
    (a.f & Nr) === 0 && (a = a.first, (e & et) !== 0 && (e & nr) !== 0 && a !== null && (a.f |= nr));
  }
  if (a !== null && (a.parent = r, r !== null && Fi(a, r), Z !== null && (Z.f & ee) !== 0 && (e & Je) === 0)) {
    var l = (
      /** @type {Derived} */
      Z
    );
    (l.effects ?? (l.effects = [])).push(a);
  }
  return n;
}
function Gi() {
  return Z !== null && !st;
}
function Bi(e) {
  const t = Ct(0, null);
  return Ne(t, 0), t.teardown = e, t;
}
function Vi(e) {
  Ji();
  var t = (
    /** @type {Effect} */
    te.f
  ), r = !Z && (t & Ge) !== 0 && ze !== null && !ze.i;
  if (r) {
    var n = (
      /** @type {ComponentContext} */
      ze
    );
    (n.e ?? (n.e = [])).push(e);
  } else
    return El(e);
}
function El(e) {
  return Ct(Ft, e);
}
function Ui(e) {
  mt.ensure();
  const t = Ct(Je | Nr, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? ir(t, () => {
      tt(t), n(void 0);
    }) : (tt(t), n(void 0));
  });
}
function ql(e) {
  return Ct(Ft, e);
}
function Pl(e, t = 0) {
  return Ct(t, e);
}
function D(e, t = [], r = [], n = []) {
  ni(n, t, r, (a) => {
    Ct(0, () => {
      e(...a.map(f));
    });
  });
}
function la(e, t = 0) {
  var r = Ct(et | t, e);
  return r;
}
function St(e) {
  return Ct(Ge | Nr, e);
}
function Ml(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = dt, n = pn, a = K, l = Z;
    Ta(!0), ot(null);
    try {
      t.call(null);
    } catch (s) {
      cn(s, e.parent);
    } finally {
      Ta(r, n), zn(a), ot(l);
    }
  }
}
function sa(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    var a = n.next;
    (n.f & Je) !== 0 ? (r !== null && _n(n), Tl(n)) : tt(n, t), n = a;
  }
}
function Hi(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Je) !== 0 ? (_n(t), Tl(t)) : (t.f & Ge) === 0 && tt(t), t = r;
  }
}
function Tl(e) {
  e.parent = e.prev = e.next = null, fi(e);
}
function tt(e, t = !0) {
  var r = !1;
  try {
    t && e.nodes !== null && e.nodes.end !== null && (Wi(
      e.nodes.start,
      /** @type {TemplateNode} */
      e.nodes.end
    ), r = !0), e.f |= Kr, sa(e, t && !r), va(e);
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const l of n)
        l.stop();
    Ml(e);
  } finally {
  }
  e.f ^= Kr, e.f |= we;
  var a = e.parent;
  a !== null && a.first !== null && _n(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Wi(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Cr(e);
    jl(
      /** @type {ChildNode} */
      e
    ), e = r;
  }
}
function _n(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r)), e.prev = e.next = null;
}
function ir(e, t, r = !0) {
  var n = [];
  e.f |= Yr, Nl(e, n, !0);
  var a = () => {
    r && tt(e), t && t();
  }, l = n.length;
  if (l > 0) {
    var s = K, i = () => {
      var o;
      if (!--l) {
        var u = K;
        try {
          s && ((o = s.derived_cache) == null || o.clear(), zn(s)), a();
        } finally {
          s && zn(u);
        }
      }
    };
    for (var p of n)
      p.out(i);
  } else
    a();
}
function Nl(e, t, r) {
  if ((e.f & qe) === 0) {
    e.f ^= qe;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const i of n)
        (i.is_global || r) && t.push(i);
    for (var a = e.first; a !== null; ) {
      var l = a.next;
      if ((a.f & (Je | be)) === 0) {
        var s = (a.f & nr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (a.f & Ge) !== 0 && (e.f & et) !== 0;
        Nl(a, t, s ? r : !1);
      }
      a = l;
    }
  }
}
function Et(e) {
  if ((e.f & (Yr | qe)) !== 0) {
    var t = (e.f & be) === 0;
    t && (e.f &= ~Yr), Ol(e, !0, t);
  }
}
function Ol(e, t, r) {
  e.f &= ~qe;
  var n = lr;
  ((e.f & (de | Te)) !== 0 || n) && mt.ensure().schedule(e, Te);
  for (var a = e.first; a !== null; ) {
    var l = a.next, s = (a.f & nr) !== 0 || (a.f & Ge) !== 0;
    (a.f & (Yr | Je | be)) === 0 && Ol(a, s ? t : !1, r), a = l;
  }
  var i = e.nodes && e.nodes.t;
  if (r && i !== null)
    for (const p of i)
      (p.is_global || t) && p.in();
}
function Cl(e, t) {
  if (e.nodes)
    try {
      for (var r = e.nodes.start, n = e.nodes.end; r !== null; ) {
        var a = r === n ? null : /* @__PURE__ */ Cr(r);
        gt(t, r), r = a;
      }
    } finally {
    }
}
const Al = /* @__PURE__ */ new Set(), Gn = /* @__PURE__ */ new Set();
let nn = null;
function Yi(e) {
  nn === null && (nn = e, Node.prototype.addEventListener.call(document, "reset", e, !0), Ut(["reset"]));
}
function Ut(e) {
  for (var t = 0; t < e.length; t++)
    Al.add(e[t]);
  for (var r of Gn)
    r(e);
}
const bn = /* @__PURE__ */ new WeakSet();
function Ki() {
  Yi(zl);
}
function Qi(e) {
  var t = Node.prototype.getRootNode.call(e);
  t !== document && Node.prototype.addEventListener.call(t, "reset", zl, !0);
}
function zl(e) {
  if (!(e.target instanceof HTMLFormElement) || bn.has(e)) return;
  const t = e.target;
  bn.add(e), Promise.resolve().then(function r() {
    var a;
    if (e.eventPhase !== Event.NONE) {
      setTimeout(r);
      return;
    }
    if (bn.delete(e), !e.defaultPrevented) {
      var n = (
        /** @type {HTMLFormControlsCollection} */
        Reflect.get(HTMLFormElement.prototype, "elements", t)
      );
      for (const l of n)
        (a = l[Ir]) == null || a.call(l);
    }
  });
}
function Zi(e) {
  var t = Z, r = te;
  ot(null), Tt(null);
  try {
    return e();
  } finally {
    ot(t), Tt(r);
  }
}
function ia(e, t, r, n = r) {
  e.addEventListener(t, () => {
    Qi(e), Zi(r);
  });
  const a = (
    /** @type {any} */
    e[Ir]
  );
  a ? e[Ir] = () => {
    a(), n(!0);
  } : e[Ir] = () => n(!0), Ki();
}
function Ll(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || tn(r) === t) : e.includes(t);
}
function wn(e, t) {
  if (Vt(e) && t.some((s) => s !== null && typeof s == "object")) {
    var r = /* @__PURE__ */ new Map();
    for (var n of e) {
      var a = tn(n);
      a !== n && r.set(a, n);
    }
    for (var l = 0; l < t.length; l++)
      t[l] = r.get(t[l]) ?? t[l];
  }
  return Ie(t);
}
let dt = !1, pn = 0;
function Ta(e, t = jr) {
  dt = e, pn = t;
}
let Rl = { v: void 0, wv: 0, e: !1, assigned: !1 }, Z = null, Hr = null, st = !1;
function ot(e) {
  Z = e;
}
let te = null;
function Tt(e) {
  te = e;
}
let it = null;
function Dl(e) {
  Z !== null && ((Z.f & yr) !== 0 || (Z.f & ee) !== 0) && (it ?? (it = /* @__PURE__ */ new Set())).add(e);
}
let fe = null, wr = null, rt = null;
function Xi(e) {
  Hr !== null && (rt ?? (rt = [])).push(e);
}
let jr = 1;
const Il = [];
let He = 1, Yt = 1;
function oa() {
  return Yt - He - (fe === null ? 0 : fe.length);
}
let $i = 0, It = 0;
function Na(e) {
  It = e;
}
let qt = 0, xr = null, an = 0;
function da() {
  (qt !== 0 || xe !== null) && (xr == null || xr.clear(), an = aa());
}
function eo() {
  qt = 0, xr = null;
}
function ua(e = !1) {
  return e || da(), ++jr;
}
function Jl(e) {
  return (e.f & ee) !== 0 && Zr(
    /** @type {Derived} */
    e
  ), e.wv;
}
function Bn(e, t, r = null) {
  if (e !== null) {
    qt !== 0 && xe !== null && (qt += t.length, qt > 1e5 && (xr ?? (xr = /* @__PURE__ */ new Map())));
    for (var n = 0; n < t.length; n++) {
      var a = Jl(e[n]);
      if (Bt(r)) return !0;
      if (a !== t[n]) return !1;
    }
  }
  return !0;
}
function Fl(e, t, r = null, n = null) {
  if (e !== null)
    for (var a = 0; a < e.length; a++) {
      if (Bt(r)) return !1;
      var l = e[a];
      if ((l.f & ee) === 0) {
        if (Jl(l) > t) return !0;
        continue;
      }
      var s = (
        /** @type {Derived} */
        l
      );
      if (Zr(
        /** @type {Derived} */
        l
      ), Bt(r)) return !1;
      if (s.wv > t) {
        var i = s === l ? (l.f & Ye) !== 0 : !("dv" in s);
        if (i) return !0;
        if (n === null)
          n = /* @__PURE__ */ new Set();
        else if (n.has(s))
          continue;
        if (Fl(
          /** @type {DerivedRecord} */
          s.deps,
          t,
          r,
          n
        ))
          return !0;
        n.add(s);
      }
    }
  return !1;
}
function Gl(e) {
  return (e.f & (et | ar)) !== 0 && (ae == null ? void 0 : ae.get_record(e)) || e;
}
function Bl(e) {
  var t = (e.f & ee) !== 0 ? (
    /** @type {Derived} */
    e.parent
  ) : (
    /** @type {Effect} */
    e
  );
  return Bt(t) ? null : t;
}
function Bt(e) {
  return e !== null && (e.f & we) !== 0;
}
function fa(e) {
  var t = e.f;
  if ((t & (de | Te)) === 0)
    return !1;
  if ((t & (de | Ye)) === de) return !0;
  var r = Bl(e);
  if ((t & Ye) !== 0) {
    if (Fl(e.deps, e.wv, r)) return !0;
  } else {
    var n = Gl(e), a = n.deps, l = n.dv;
    if (l === null) return !0;
    if (qt !== 0 && (t & (Fe | ee)) === ee && xe === null) {
      var s = (
        /** @type {Derived} */
        e
      ), i = an;
      if (s.mv === i) return !1;
      if (!Bn(a, l, r)) return !0;
      i === an && !Bt(r) && (s.mv = i);
    } else if (!Bn(a, l, r))
      return !0;
  }
  return Bt(r) || (t & Fe) !== 0 && Ne(e, 0), !1;
}
function Vl(e, t, r, n = de) {
  var a = e.reactions;
  if (a !== null && !(it !== null && it.has(e)))
    for (var l = 0; l < a.length; l++) {
      var s = a[l];
      if ((s.f & ee) !== 0) {
        var i = (
          /** @type {Derived} */
          s
        );
        if (i.mv === r) continue;
        i.mv = r, Vl(i, t, r, Te);
      } else t === s && mt.ensure().schedule(t, n);
    }
}
let wt = null;
function to(e) {
  return (e & ar) === 0 && (e & (et | Mt)) !== (et | Mt) ? !1 : ae !== null && ae === $;
}
function Ul(e) {
  var t = fe, r = He, n = wr, a = rt, l = Z, s = Hr, i = it, p = ze, u = st, o = It, d = e.f, c = e.deps;
  He = Yt, fe = /** @type {null | Value[]} */
  null, wr = null, rt = null, Z = (d & (Ge | Je)) === 0 ? e : null, it = null, Hr = e, Qr(e.ctx), st = !1, It = ++$i;
  var h = wt;
  wt = null;
  try {
    e.f |= yr;
    var v = (
      /** @type {Function} */
      e.fn
    ), S = v();
    if (e.f |= Mt, Ca(e, d, S, !1), rt !== null && al() && !st && // bail out if the effect didn't read anything
    Yt > He && (e.f & (ee | Te | de)) === 0)
      for (var w = aa(), E = 0; E < /** @type {Source[]} */
      rt.length; E++)
        Vl(
          rt[E],
          /** @type {Effect} */
          e,
          w
        );
    return rt !== null && l !== null && l === s && l !== e && (a === null ? a = rt : a.push(.../** @type {Source[]} */
    rt)), S;
  } catch (x) {
    var g = x;
    try {
      yi && d & ee, g = Ii(x);
    } finally {
      Ca(e, d, g, g === x);
    }
    return g;
  } finally {
    wt == null || wt.signal, fe !== null && Oa(fe, fe.length), c !== null && Oa(c, oa()), e.f ^= yr, Yt = He, He = r, fe = t, wr = n, rt = a, Z = l, Hr = s, it = i, Qr(p), st = u, It = o, wt = h;
  }
}
function Oa(e, t) {
  if (He === 1)
    for (let r = 0; r < t; r++) e[r].rv = 0;
  else
    for (let r = t - 1; r >= 0; r--) e[r].rv = /** @type {number} */
    Il.pop();
}
function Ca(e, t, r, n) {
  var a = e.deps, l = Yt - He, s = e.dv;
  if ((e.f & we) === 0) {
    if ((t & ee) !== 0 && dt) {
      oo(a, l, t, r, n);
      return;
    }
    if ((t & ee) !== 0 && xe === null && Gt !== null && Gt.next !== null && no(
      /** @type {Derived} */
      e,
      t
    ), fe === null && xe === null && s !== null && l === (a == null ? void 0 : a.length) && e.edges === a && (t & (et | ar)) === 0) {
      for (var i = 0; i < l; i++) s[i] = a[i].wv;
      s.length !== l && (s.length = l), (t & ee) !== 0 && Hl(
        /** @type {Derived} */
        e,
        r,
        n
      );
      return;
    }
    ro(e, t, l, r, n);
  }
}
function Hl(e, t, r) {
  var n = e.f & ~Ye;
  (r || (n & We) !== 0 || !e.equals(t)) && (e.v = t, e.wv = ua(!0), n = r ? n | We : n & ~We), e.f = n, Or(e);
}
function ro(e, t, r, n, a) {
  var x, N, I;
  var l = to(t), s = e.deps, i = s, p = oa();
  (fe !== null || p !== (s == null ? void 0 : s.length)) && (i = p === 0 ? fe : (
    /** @type {Value[]} */
    s.slice(0, p).concat(fe ?? [])
  ));
  for (var u = (!l && xe === null ? e.dv : wr) ?? [], o, d = 0; d < r; d++) u[d] = /** @type {Value[]} */
  i[d].wv;
  u.length !== r && (u.length = r);
  var c = l || Yl(e), h = Gi() && (e.f & Fe) !== 0, v = e.edges;
  if (l && v !== null) {
    if (fe !== null) {
      e.edges = v = v.slice();
      for (o of fe)
        or.call(v, o) || (v.push(o), h && (o.reactions ?? (o.reactions = [])).push(e));
    }
  } else if (!c && v === s) {
    if (v !== null)
      for (d = p; d < v.length; d++) ln(e, v[d]);
    if (h && fe !== null)
      for (o of fe) (o.reactions ?? (o.reactions = [])).push(e);
    e.edges = i;
  } else {
    var S = new Set(i);
    if (c)
      for (var w = Gt; w !== null; w = w.next)
        for (o of ((N = (x = w.records) == null ? void 0 : x.get(e)) == null ? void 0 : N.deps) ?? []) S.add(o);
    var E = c ? Array.from(S) : i;
    for (o of v ?? [])
      S.delete(o) || ln(e, o);
    if (h)
      for (o of S) (o.reactions ?? (o.reactions = [])).push(e);
    e.edges = E;
  }
  if (l) {
    var g = (
      /** @type {Batch} */
      ae
    );
    (g.records ?? (g.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & ee) !== 0 ? {
        deps: i,
        dv: u,
        v: n,
        e: a,
        wv: ao(
          /** @type {Derived} */
          e
        ),
        ac: wt
      } : { deps: i, dv: u, ac: wt }
    );
  } else
    e.deps = i, e.dv = u, (t & ee) !== 0 && (Hl(
      /** @type {Derived} */
      e,
      n,
      a
    ), (I = ae == null ? void 0 : ae.records) == null || I.delete(e));
}
function no(e, t) {
  var l;
  var r = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(r === null || r.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & Ye) !== 0)
  )
    for (var n, a = Gt; a !== null; a = a.next)
      a !== ae && !((l = a.records) != null && l.has(e)) && (n ?? (n = {
        deps: e.deps,
        dv: r.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & We) !== 0
      }), (a.records ?? (a.records = /* @__PURE__ */ new Map())).set(e, n));
}
function ao(e, t, r, n) {
  return e.wv;
}
function Wl(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & ee) !== 0 ? t.dv.slice() : t.dv, (e.f & ee) !== 0) {
    var r = (
      /** @type {Derived} */
      e
    );
    r.v = t.v, r.wv = /** @type {number} */
    t.wv, r.f = (t.e ? r.f | We : r.f & ~We) & ~Ye, Or(r);
  }
  e.ac = t.ac ?? null, t.ac = null;
}
function Yl(e) {
  var r;
  for (var t = Gt; t !== null; t = t.next)
    if ((r = t.records) != null && r.has(e)) return !0;
  return !1;
}
function lo(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Yl(e))) {
    for (
      var n of
      /** @type {Value[]} */
      t
    )
      (r === null || !or.call(r, n)) && ln(e, n);
    e.edges = r;
  }
}
function Kl(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  or.call(r, t) || r.push(t);
}
function ln(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = qs.call(r, e);
    if (n !== -1) {
      var a = r.length - 1;
      a === 0 ? r = t.reactions = null : (r[n] = r[a], r.pop());
    }
  }
  if (r === null && (t.f & ee) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (fe === null || !or.call(fe, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Fe) !== 0 && (l.f ^= Fe), l.v !== Ee && Or(l), ii(l), va(l);
  }
}
function va(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++)
      ln(e, t[r]);
}
function Sr(e) {
  var t = e.f;
  if ((t & we) === 0) {
    Ne(e, 0);
    var r = te;
    te = e;
    try {
      if ((t & (et | Cs)) !== 0 ? Hi(e) : sa(e), Ml(e), (e.f & we) !== 0) return;
      var n = Ul(e);
      e.teardown = typeof n == "function" ? n : null, (t & (Ge | Je)) === 0 && (e.wv = jr);
      var a;
    } finally {
      te = r;
    }
  }
}
async function so() {
  await Promise.resolve(), hi();
}
function f(e) {
  var t = e.f, r = (t & ee) !== 0, n = !1, a = null, l = !1;
  if (Z !== null && !st) {
    var s = te !== null && (te.f & we) !== 0;
    if (!s && (it === null || !it.has(e))) {
      n = r && (e.f & Fe) === 0 && (Z.f & Fe) !== 0;
      var i = Z.deps;
      if ((Z.f & yr) !== 0)
        e.rv < He && (He !== 1 && Il.push(e.rv), e.rv = Yt++, fe !== null ? fe.push(e) : (i === null || i[e.rv - He] !== e) && (fe = [e])), l = !0;
      else {
        a = Z;
        var p = Z.edges;
        (p === null || !or.call(p, e)) && (Z.edges = p === null ? [e] : [...p, e]), Kl(e, Z);
      }
    }
  }
  if (dt) {
    var u = Zl(e);
    if (u !== void 0) {
      if (u.e) throw u.v;
      return u.v;
    }
  }
  var o;
  if (r) {
    var d = (
      /** @type {Derived} */
      e
    ), c = (t & Mt) === 0 && d.edges === null;
    if (n && (d.f |= Fe), (t & Fe) === 0 && !c) {
      var h = qt === 0;
      h && (qt = 1, an = aa());
      try {
        xe === null && Zr(d);
      } finally {
        h && eo(), n && (sl(d), Ql(d));
      }
    } else
      Zr(d);
    if (o !== void 0 && l) {
      var v = e.rv - He, S = wr ?? (wr = new Array(v + 1)), w = S[v];
      w === void 0 ? S[v] = o.wv : w !== o.wv && (S[v] = -1);
    }
  }
  if (a !== null && io(a, e, o === void 0 ? e.wv : o.wv), o !== void 0 && o !== e) {
    if (o.e) throw o.v;
    return o.v;
  }
  if ((e.f & We) !== 0)
    throw e.v;
  return e.v;
}
function io(e, t, r) {
  var n = Gl(e), a = n.deps;
  n.dv !== null && (a === null || !or.call(a, t)) && (n.deps = a === null ? [t] : [...a, t], n.dv.push(r));
}
function Ql(e) {
  if (e.f |= Fe, e.edges !== null)
    for (const t of e.edges)
      Kl(t, e), (t.f & ee) !== 0 && (t.f & Fe) === 0 && (sl(
        /** @type {Derived} */
        t
      ), Ql(
        /** @type {Derived} */
        t
      ));
}
function oo(e, t, r, n, a) {
  for (var l = 0, s = oa(), i = 0; i < t; i++) {
    var p = i < s ? (
      /** @type {Value[]} */
      e[i]
    ) : (
      /** @type {Value[]} */
      fe[i - s]
    );
    l = Math.max(l, Xl(p));
  }
  Rl = {
    v: n,
    wv: l,
    e: a,
    assigned: (r & Ye) !== 0
  };
}
function Zl(e) {
  var h;
  var t = e.wv > pn || K == null ? void 0 : K.reverted_values.get(e);
  if ((e.f & ee) === 0) return t;
  var r = (
    /** @type {Derived} */
    e
  ), n = (h = K ?? Xr()).derived_cache ?? (h.derived_cache = /* @__PURE__ */ new Map()), a = n.get(r);
  if (a !== void 0) return a;
  var l = t ?? (xe == null ? void 0 : xe.get(r)), s = l === void 0 ? (r.f & Ye) !== 0 : l.assigned, i = l === void 0 && !s ? r.dv : null, p = r.deps ?? [], u = s || i !== null, o = (i == null ? void 0 : i.length) ?? p.length;
  l ?? (l = {
    v: r.v,
    wv: r.wv,
    e: (r.f & We) !== 0,
    assigned: (r.f & Ye) !== 0
  });
  for (var d = 0; u && d < o; d++) {
    var c = Xl(p[d]);
    u = i === null ? c <= l.wv : c === i[d];
  }
  return u ? a = l : (ra(r), a = Rl, l.wv < a.wv && !l.e && !a.e && r.equals.call(l, a.v) && (a.wv = l.wv)), n.set(r, a), a;
}
function Xl(e) {
  return (Zl(e) ?? (xe == null ? void 0 : xe.get(e)) ?? e).wv;
}
function Jt(e) {
  var t = st;
  try {
    return st = !0, e();
  } finally {
    st = t;
  }
}
const uo = ["touchstart", "touchmove"];
function fo(e) {
  return uo.includes(e);
}
const Lt = Symbol("events"), xn = Symbol("propagation stopped at");
function ve(e, t, r) {
  (t[Lt] ?? (t[Lt] = {}))[e] = r;
}
const Rr = /* @__PURE__ */ new Map();
function vo(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var a = 0; a < n.length; a++) {
      var l = n[a];
      if (nn !== null && l === "reset") {
        for (const u of [e, Node.prototype.getRootNode.call(e)])
          Node.prototype.addEventListener.call(u, l, nn, !0);
        continue;
      }
      if (!t.has(l)) {
        t.add(l);
        var s = fo(l);
        for (const u of [e, document]) {
          var i = Rr.get(u);
          i === void 0 && (i = /* @__PURE__ */ new Map(), Rr.set(u, i));
          var p = i.get(l);
          p === void 0 ? (Node.prototype.addEventListener.call(u, l, Aa, {
            passive: s
          }), i.set(l, 1)) : i.set(l, p + 1);
        }
      }
    }
  };
  return r(un(Al)), Gn.add(r), () => {
    for (var n of t)
      for (const s of [e, document]) {
        var a = (
          /** @type {Map<string, number>} */
          Rr.get(s)
        ), l = (
          /** @type {number} */
          a.get(n)
        );
        --l == 0 ? (Node.prototype.removeEventListener.call(s, n, Aa), a.delete(n), a.size === 0 && Rr.delete(s)) : a.set(n, l);
      }
    Gn.delete(r);
  };
}
let yn = null, kn = !1;
function Aa(e) {
  var w, E;
  var t = this, r = e.cancelBubble;
  if (!(r && e[xn] === t)) {
    r || delete e[xn];
    var n = (
      /** @type {Node} */
      t.ownerDocument
    ), a = e.type, l = ((w = e.composedPath) == null ? void 0 : w.call(e)) || [], s = (
      /** @type {null | Element} */
      l[0] || e.target
    );
    yn = e, kn || (kn = !0, setTimeout(() => {
      kn = !1, yn = null;
    }));
    var i = 0, p = yn === e && e[Lt];
    if (p) {
      var u = l.indexOf(p);
      if (u !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[Lt] = t;
        return;
      }
      var o = l.indexOf(t);
      if (o === -1)
        return;
      u <= o && (i = u);
    }
    if (s = /** @type {Element} */
    l[i] || e.target, s !== t) {
      Wa(e, "currentTarget", {
        configurable: !0,
        get() {
          return s || n;
        }
      });
      var d = Z, c = te;
      ot(null), Tt(null);
      try {
        for (var h, v = []; s !== null && s !== t; ) {
          try {
            var S = (E = s[Lt]) == null ? void 0 : E[a];
            S != null && (!/** @type {any} */
            s.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === s) && S.call(s, e);
          } catch (g) {
            h ? v.push(g) : h = g;
          }
          if (e.cancelBubble) {
            r || (e[xn] = t);
            break;
          }
          i++, s = i < l.length ? (
            /** @type {Element} */
            l[i]
          ) : null;
        }
        if (h) {
          for (let g of v)
            queueMicrotask(() => {
              throw g;
            });
          throw h;
        }
      } finally {
        s = null, e[Lt] = t, delete e.currentTarget, ot(d), Tt(c);
      }
    }
  }
}
var Ua;
const jn = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  ((Ua = globalThis == null ? void 0 : globalThis.window) == null ? void 0 : Ua.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function co(e) {
  return (
    /** @type {string} */
    (jn == null ? void 0 : jn.createHTML(e)) ?? e
  );
}
function _o(e) {
  var t = bl("template");
  return Li(t, co(e.replaceAll("<!>", "<!---->"))), t.content;
}
function sn(e, t) {
  var r = (
    /** @type {Effect} */
    te
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function O(e, t) {
  var r = (t & Is) !== 0, n, a = !e.startsWith("<!>");
  return () => {
    n === void 0 && (n = _o(a ? e : "<!>" + e), r || (n = /** @type {TemplateNode} */
    /* @__PURE__ */ kr(n)));
    var l = (
      /** @type {TemplateNode} */
      Ri(n, !0)
    );
    if (r) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ kr(l)
      ), i = (
        /** @type {TemplateNode} */
        yl(l)
      );
      sn(s, i);
    } else
      sn(l, l);
    return l;
  };
}
function _e(e = "") {
  {
    var t = qi(e + "");
    return sn(t, t), t;
  }
}
function po() {
  var e = rn(), t = Mi(""), r = sr();
  return gt(e, t), gt(e, r), sn(t, r), e;
}
function y(e, t) {
  e !== null && fn(
    e,
    /** @type {Node} */
    t
  );
}
var ho = nr | Nr, kt, Xn, jt, Zt, at, Xt, $t, Rt, er, $n, tr, Pe, go, bo, $l, Vn, wo, Un, es, xo;
class mo {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, n, a) {
    W(this, Pe);
    /** @type {Boundary | null} */
    ce(this, "parent");
    ce(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    ce(this, "transform_error");
    /** @type {TemplateNode} */
    W(this, kt);
    /** @type {TemplateNode | null} */
    W(this, Xn, null);
    /** @type {BoundaryProps} */
    W(this, jt);
    /** @type {((anchor: Node) => void)} */
    W(this, Zt);
    /** @type {Effect} */
    W(this, at);
    /** @type {Effect | null} */
    W(this, Xt, null);
    /** @type {Effect | null} */
    W(this, $t, null);
    /** @type {Effect | null} */
    W(this, Rt, null);
    /** @type {DocumentFragment | null} */
    W(this, er, null);
    /**
     * The number of pending async deriveds/expressions. Public so that `pending()` can
     * create the `effect_pending` source with the current count
     */
    ce(this, "local_pending_count", 0);
    W(this, $n, !1);
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    W(this, tr, []);
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
     * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
     * @type {Source<number> | null}
     */
    ce(this, "effect_pending", null);
    /**
     * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
     * @type {(() => void) | null}
     */
    ce(this, "effect_pending_subscriber", null);
    var l;
    se(this, kt, t), se(this, jt, r), se(this, Zt, (s) => {
      var i = (
        /** @type {Effect} */
        te
      );
      i.b = this, i.f |= Ka, n(s);
    }), this.parent = /** @type {Effect} */
    te.b, this.transform_error = a ?? ((l = this.parent) == null ? void 0 : l.transform_error) ?? ((s) => s), se(this, at, la(() => {
      R(this, Pe, Un).call(this);
    }, ho));
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    m(this, tr).push(t);
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    return t.is_boundary_ready(
      /** @type {Effect} */
      m(this, Xt)
    );
  }
  reveal() {
    if (this.is_pending = !1, m(this, $t) && ir(m(this, $t), () => {
      se(this, $t, null);
    }), m(this, er))
      try {
        fn(m(this, kt), m(this, er)), se(this, er, null);
      } finally {
      }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(t) {
    for (const r of m(this, tr))
      Ne(r, de), t.push(r);
    m(this, tr).length = 0;
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_effect_pending(t) {
  }
  /** @param {unknown} error */
  error(t) {
    throw t;
  }
}
kt = new WeakMap(), Xn = new WeakMap(), jt = new WeakMap(), Zt = new WeakMap(), at = new WeakMap(), Xt = new WeakMap(), $t = new WeakMap(), Rt = new WeakMap(), er = new WeakMap(), $n = new WeakMap(), tr = new WeakMap(), Pe = new WeakSet(), go = function() {
  try {
    se(this, Xt, St(() => m(this, Zt).call(this, m(this, kt))));
  } catch (t) {
    this.error(t);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
bo = function(t) {
  const r = Jt(() => m(this, jt).failed), { reset: n, invoke_onerror: a } = R(this, Pe, $l).call(this, t);
  rl(a), r && se(this, Rt, St(() => {
    r(
      m(this, kt),
      () => t,
      () => n
    );
  }));
}, /**
 * Creates the `reset` function for a failed boundary, along with a function
 * that invokes `onerror` with it (if provided)
 * @param {unknown} error
 * @returns {{ reset: () => void, invoke_onerror: () => void }}
 */
$l = function(t) {
  var r = !1, n = !1;
  const a = () => {
    if (!R(this, Pe, Vn).call(this)) {
      if (r) {
        Bs();
        return;
      }
      r = !0, n && ei(), m(this, Rt) !== null && ir(m(this, Rt), () => {
        se(this, Rt, null);
      }), R(this, Pe, es).call(this, () => {
        R(this, Pe, Un).call(this);
      });
    }
  };
  return { reset: a, invoke_onerror: () => {
    var s, i;
    if (!R(this, Pe, Vn).call(this))
      try {
        n = !0, (i = (s = m(this, jt)).onerror) == null || i.call(s, t, a), n = !1;
      } catch (p) {
        cn(p, m(this, at) && m(this, at).parent);
      }
  } };
}, Vn = function() {
  return (m(this, at).f & (we | Kr)) !== 0;
}, wo = function() {
  Jt(() => m(this, jt).pending);
}, Un = function() {
  try {
    this.local_pending_count = 0, se(this, Xt, St(() => {
      m(this, Zt).call(this, m(this, kt));
    }));
    const n = lr ? Jt(() => m(this, jt).pending) : void 0;
    var t = mt.ensure(), r;
    n && this.is_ready(t);
  } catch (n) {
    this.error(n);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
es = function(t) {
  var r = te, n = Z, a = ze;
  Tt(m(this, at)), ot(m(this, at)), Qr(m(this, at).ctx);
  try {
    return mt.ensure().with_view(t);
  } finally {
    Tt(r), ot(n), Qr(a);
  }
}, /**
 * @param {unknown} error
 */
xo = function(t) {
};
function C(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[cr] ?? (e[cr] = Sl(e))) && (e[cr] = r, Ci(e, `${r}`));
}
function za(e, t) {
  return yo(e, t);
}
function yo(e, t) {
  try {
    return ko(e, t);
  } finally {
  }
}
function ko(e, { target: t, anchor: r, props: n = {}, events: a, context: l, intro: s = !0, transformError: i, renderer: p }) {
  var u = void 0, o = Ui(() => {
    var d = r ?? /** @type {Text} */
    gt(
      /** @type {Node} */
      t,
      sr()
    );
    new mo(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (h) => {
        Nt({});
        var v = (
          /** @type {ComponentContext} */
          ze
        );
        l && (v.c = l), a && (n.$$events = a), u = e(h, n) || nl(), Ot();
      },
      i
    );
    var c = p ? null : vo(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (c == null || c(), d !== r) {
        var h = kl(
          /** @type {Node} */
          d
        );
        h && Ni(
          h,
          /** @type {ChildNode} */
          d
        );
      }
    };
  });
  return Hn.set(u, o), u;
}
let Hn = /* @__PURE__ */ new WeakMap();
function La(e, t) {
  const r = Hn.get(e);
  return r ? (Hn.delete(e), r(t)) : Promise.resolve();
}
var lt, Xe, $e, Dt, Pr, dn, Mr, Tr, Wn, rr;
class jo {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    W(this, Tr);
    /** @type {TemplateNode} */
    ce(this, "anchor");
    /** @type {Map<Batch, Key>} */
    W(this, lt, /* @__PURE__ */ new Map());
    /**
     * Map of keys to effects that are currently rendered in the DOM.
     * These effects are visible and actively part of the document tree.
     * Example:
     * ```
     * {#if condition}
     * 	foo
     * {:else}
     * 	bar
     * {/if}
     * ```
     * Can result in the entries `true->Effect` and `false->Effect`
     * @type {Map<Key, Effect>}
     */
    W(this, Xe, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    W(this, $e, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    W(this, Dt, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    W(this, Pr, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    W(this, dn, null);
    /** @type {((batch: Batch) => void) | null} */
    W(this, Mr, null);
    /**
     * @param {Batch} batch
     */
    W(this, rr, (t) => {
      for (const n of m(this, lt).keys())
        (n === t || !n.linked) && m(this, lt).delete(n);
      const r = Array.from(m(this, lt).values());
      for (const [n, a] of m(this, $e))
        r.includes(n) || (tt(a.effect), m(this, $e).delete(n));
    });
    this.anchor = t, se(this, Pr, r), se(this, dn, ll);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var n = (
      /** @type {Batch} */
      $
    ), a = gl();
    if (r && !m(this, Xe).has(t) && !m(this, $e).has(t))
      if (a) {
        var l = rn(), s = sr();
        gt(l, s);
        var i = St(() => r(s));
        i.f |= be, n.unskip_new_effect(i), m(this, $e).set(t, { effect: i, fragment: l });
      } else
        m(this, Xe).set(
          t,
          St(() => r(this.anchor))
        );
    if (m(this, lt).set(n, t), a || lr) {
      for (const [u, o] of m(this, Xe))
        u === t ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [u, o] of m(this, $e))
        u === t ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      m(this, Mr) ?? se(this, Mr, R(this, Tr, Wn).bind(this, te)), n.oncommit(m(this, Mr)), n.ondiscard(m(this, rr));
    } else if (R(this, Tr, Wn).call(this, null, n), n !== null && n.has_skipped_branches) {
      var p = m(this, Xe).get(t);
      p !== void 0 && n.unskip_effect(p);
    }
  }
}
lt = new WeakMap(), Xe = new WeakMap(), $e = new WeakMap(), Dt = new WeakMap(), Pr = new WeakMap(), dn = new WeakMap(), Mr = new WeakMap(), Tr = new WeakSet(), /**
 * @param {Effect | null} block The controlling block for deferred commits
 * @param {Batch} batch
 */
Wn = function(t, r) {
  if (m(this, lt).has(r)) {
    if (t && r.is_skipped(t)) {
      Ne(t, de), m(this, rr).call(this, r);
      return;
    }
    try {
      var n = (
        /** @type {Key} */
        m(this, lt).get(r)
      ), a = m(this, Xe).get(n);
      if (a)
        Et(a), m(this, Dt).delete(n);
      else {
        var l = m(this, $e).get(n);
        l && (m(this, Xe).set(n, l.effect), m(this, $e).delete(n), jl(
          /** @type {ChildNode} */
          yl(l.fragment)
        ), fn(this.anchor, l.fragment), a = l.effect, a.f &= ~be, Et(a));
      }
      m(this, rr).call(this, r);
      for (const [s, i] of m(this, Xe)) {
        if (s === n || m(this, Dt).has(s)) continue;
        const p = () => {
          if (Array.from(m(this, lt).values()).includes(s)) {
            var o = rn();
            Cl(i, o), i.f |= be, Et(i), gt(o, sr()), m(this, $e).set(s, { effect: i, fragment: o });
          } else
            tt(i);
          m(this, Dt).delete(s), m(this, Xe).delete(s);
        };
        m(this, Pr) || !a ? (m(this, Dt).add(s), ir(i, p, !1)) : p();
      }
    } finally {
    }
  }
}, rr = new WeakMap();
function z(e, t, r = !1) {
  var n = new jo(e), a = r ? nr : 0;
  function l(s, i) {
    n.ensure(s, i);
  }
  la(() => {
    var s = !1;
    t((i, p = 0) => {
      s = !0, l(p, i);
    }), s || l(-1, null);
  }, a);
}
function ts(e) {
  return typeof e == "object" ? So(e) : e ?? "";
}
const Ra = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function So(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(s) {
    var i = t.length;
    if (t.push(s), !Ra.test(s)) {
      var p = r.get(s);
      p ? p.push(i) : r.set(s, [i]);
    }
  }
  function a() {
    for (t.pop(); t[t.length - 1] === ""; ) t.pop();
  }
  function l(s) {
    if (s) {
      if (typeof s == "string" || typeof s == "number") {
        t.length && n(" ");
        for (var i of ("" + s).match(
          /[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g
        ) || [])
          n(i);
      } else if (Vt(s))
        for (var p = 0; p < s.length; p++)
          l(s[p]);
      else if (typeof s == "object")
        for (var u in s) {
          var o = s[u];
          if (o && u)
            l(u);
          else if (o === !1)
            for (var d of u.split(Ra)) {
              var c = r.get(d);
              if (c) {
                r.delete(d);
                for (var h of c)
                  h < t.length - 2 ? t[h] = t[h + 1] = "" : (a(), a());
              }
            }
        }
    }
  }
  return l(e), t.join("");
}
function Eo(e, t, r) {
  var n = e == null ? "" : "" + e;
  return t && (n = n ? n + " " + t : t), n === "" ? null : n;
}
function qo(e, t) {
  return e == null ? null : String(e);
}
function Po(e, t, r) {
  for (var n = [], a = t.length, l, s = 0; s < a; s++) {
    let o = t[s];
    ir(
      o,
      () => {
        if (l) {
          if (l.pending.delete(o), l.done.add(o), l.pending.size === 0) {
            var d = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Yn(e, un(l.done)), d.delete(l), d.size === 0 && (e.outrogroups = null);
          }
        } else
          n.push(o);
      },
      !1
    );
  }
  if (n.length === a) {
    var i = r !== null && e.pending.size === 0;
    if (i) {
      var p = (
        /** @type {Element} */
        r
      ), u = (
        /** @type {Element} */
        kl(p)
      );
      Pi(u), gt(u, p), e.items.clear();
    }
    Yn(e, t, !i);
  } else {
    l = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const o of n)
      l.pending.delete(o);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(l);
  }
}
function rs(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values())
    for (const n of r)
      t.add(
        /** @type {EachItem} */
        e.items.get(n).e
      );
  return t;
}
function Yn(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? rs(e) : void 0, a = 0; a < t.length; a++) {
    var l = t[a];
    if (n != null && n.has(l)) {
      l.f |= be;
      const s = rn();
      Cl(l, s), Et(l), l !== e.effect.last && (Qe(e, l.prev, l.next), Qe(e, e.effect.last, l), Qe(e, l, null));
    } else
      tt(t[a], r);
  }
}
function Mo(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups)
      if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Da = /* @__PURE__ */ new WeakMap(), Ia = {};
function Ja() {
  var e = Da.get(Ia);
  if (e) return e;
  var t = sr();
  return Da.set(Ia, t), t;
}
function To(e, t, r, n, a, l = null) {
  var s = e, i = /* @__PURE__ */ new Map();
  {
    var p = (
      /** @type {Element} */
      e
    );
    s = /** @type {Text} */
    gt(p, sr());
  }
  var u = null, o = /* @__PURE__ */ li(() => {
    var g = r();
    return (
      /** @type {V[]} */
      Vt(g) ? g : g == null ? [] : un(g)
    );
  }), d = /* @__PURE__ */ new Map(), c = 0;
  function h(g) {
    if ((E.effect.f & we) === 0) {
      try {
        if (E.pending.delete(g), c === 1) return;
        var x = f(o);
        E.fallback = u, No(E, x, s, t, n), u !== null && (x.length === 0 ? (u.f & be) === 0 ? Et(u) : (u.f ^= be, hr(u, null, s)) : ir(u, () => {
          u = null;
        }));
      } finally {
      }
      S();
    }
  }
  function v(g) {
    E.pending.delete(g), (E.effect.f & we) === 0 && S();
  }
  function S() {
    for (var g, x = E.effect.last; x !== null; ) {
      var N = x.prev;
      if ((x.f & Ge) !== 0 && x !== u) {
        if ((x.f & be) === 0) break;
        g ?? (g = rs(E)), !g.has(x) && !Mo(E, x) && tt(x);
      }
      x = N;
    }
  }
  var w = la(() => {
    for (var g = ++c === 1, x = (
      /** @type {V[]} */
      f(o)
    ), N = x.length, I = /* @__PURE__ */ new Set(), G = (
      /** @type {Batch} */
      $
    ), q = gl() || lr, J = 0; J < N; J += 1) {
      var P = x[J], F = n(P, J), X = g ? null : i.get(F);
      X ? (X.v && Fn(X.v, P), X.i && Fn(X.i, J), q && G.unskip_effect(X.e)) : (X = Oo(
        i,
        g ? s : Ja(),
        P,
        F,
        J,
        a,
        t,
        r
      ), g || (X.e.f |= be), q && G.unskip_new_effect(X.e), i.set(F, X)), I.add(F);
    }
    if (N === 0 && l && !u && (g ? u = St(() => l(s)) : (u = St(() => l(Ja())), u.f |= be, q && G.unskip_new_effect(u))), q && u !== null && (N === 0 ? G.unskip_effect(u) : G.skip_effect(u)), N > I.size && Hs(), !g || q) {
      if (d.set(G, I), q) {
        if (i.size !== I.size)
          for (const [ye, Se] of i)
            I.has(ye) || G.skip_effect(Se.e);
        G.oncommit(h), G.ondiscard(v);
      } else if (h(G), G !== null && G.has_skipped_branches) {
        for (const ye of I) {
          var ie = i.get(ye);
          ie !== void 0 && G.unskip_effect(ie.e);
        }
        N === 0 && u !== null && G.unskip_effect(u);
      }
    }
    f(o);
  }), E = { effect: w, flags: t, items: i, pending: d, outrogroups: null, fallback: u };
}
function vr(e) {
  for (; e !== null && (e.f & Ge) === 0; )
    e = e.next;
  return e;
}
function No(e, t, r, n, a) {
  var J;
  var l = t.length, s = e.items, i = vr(e.effect.first), p, u = null, o = [], d = [], c, h, v, S;
  for (S = 0; S < l; S += 1) {
    if (c = t[S], h = a(c, S), v = /** @type {EachItem} */
    s.get(h).e, e.outrogroups !== null)
      for (const P of e.outrogroups)
        P.pending.delete(v), P.done.delete(v);
    if ((v.f & qe) !== 0 && Et(v), (v.f & be) !== 0)
      if (v.f ^= be, v === i)
        hr(v, null, r), Et(v);
      else {
        var w = u ? u.next : i;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Qe(e, u, v), Qe(e, v, w), hr(v, w, r), Et(v), u = v, o = [], d = [], i = vr(u.next);
        continue;
      }
    if (v !== i) {
      if (p !== void 0 && p.has(v)) {
        if (o.length < d.length) {
          var E = d[0], g;
          u = E.prev;
          var x = o[0], N = o[o.length - 1];
          for (g = 0; g < o.length; g += 1)
            hr(o[g], E, r);
          for (g = 0; g < d.length; g += 1)
            p.delete(d[g]);
          Qe(e, x.prev, N.next), Qe(e, u, x), Qe(e, N, E), i = E, u = N, S -= 1, o = [], d = [];
        } else
          p.delete(v), hr(v, i, r), Qe(e, v.prev, v.next), Qe(e, v, u === null ? e.effect.first : u.next), Qe(e, u, v), u = v;
        continue;
      }
      for (o = [], d = []; i !== null && i !== v; )
        (p ?? (p = /* @__PURE__ */ new Set())).add(i), d.push(i), i = vr(i.next);
      if (i === null)
        continue;
    }
    (v.f & be) === 0 && o.push(v), u = v, i = vr(v.next);
  }
  if (e.outrogroups !== null) {
    for (const P of e.outrogroups)
      P.pending.size === 0 && (Yn(e, un(P.done)), (J = e.outrogroups) == null || J.delete(P));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || p !== void 0) {
    var I = [];
    if (p !== void 0)
      for (v of p)
        (v.f & qe) === 0 && I.push(v);
    for (; i !== null; )
      (i.f & (qe | be)) === 0 && i !== e.fallback && I.push(i), i = vr(i.next);
    var G = I.length;
    if (G > 0) {
      var q = l === 0 ? r : null;
      Po(e, I, q);
    }
  }
}
function Oo(e, t, r, n, a, l, s, i) {
  var p = (s & Ls) !== 0 ? (s & Ds) === 0 ? /* @__PURE__ */ ji(r, !1, !1) : en(r) : null, u = (s & Rs) !== 0 ? en(a) : null;
  return {
    v: p,
    i: u,
    e: St(() => (l(t, p ?? r, u ?? a, i), () => {
      e.delete(n);
    }))
  };
}
function hr(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, a = e.nodes.end, l = t && (t.f & be) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; n !== null; ) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Cr(n)
      );
      if (fn(l, n), n === a)
        return;
      n = s;
    }
}
function Qe(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ht(e, t) {
  ql(() => {
    var a, l;
    e = ((l = (a = te == null ? void 0 : te.parent) == null ? void 0 : a.nodes) == null ? void 0 : l.start) ?? e;
    var r = e.getRootNode(), n = (
      /** @type {ShadowRoot} */
      r.host ? (
        /** @type {ShadowRoot} */
        r
      ) : (
        /** @type {Document} */
        r.head ?? /** @type {Document} */
        r.ownerDocument.head
      )
    );
    if (!/** @type {Element} */
    n.querySelector("#" + t.hash)) {
      const s = bl("style");
      s.id = t.hash, Oi(s, t.code), gt(n, s);
    }
  });
}
function Pt(e, t, r, n, a, l) {
  var s = (
    /** @type {any} */
    e[Cn]
  );
  if (s !== r || s === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  ea) {
    var i = Eo(r, n);
    i == null ? vn(e, "class") : e.className = i, e[Cn] = r;
  }
  return l;
}
function ca(e, t, r, n) {
  var a = (
    /** @type {any} */
    e[An]
  );
  if (a !== t || ea) {
    var l = qo(t);
    l == null ? vn(e, "style") : Di(
      /** @type {HTMLElement} */
      e,
      l
    ), e[An] = t;
  }
  return n;
}
function Co(e, t) {
  t ? zi(e, "selected") || wl(e, "selected", "") : vn(e, "selected");
}
function Ao(e, t) {
  var r = e.__defaultValue, n = e.multiple, a = n ? r ?? [] : null;
  if (!(n && !Vt(a))) {
    e.selectedIndex;
    for (var l of e.options) {
      var s = Kt(l);
      Co(
        l,
        n ? Ll(
          /** @type {any[]} */
          a,
          s
        ) : pl(s, r)
      );
    }
  }
}
function ns(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Vt(t))
      return Gs();
    for (var n of e.options)
      n.selected = Ll(t, Kt(n));
    return;
  }
  for (n of e.options) {
    var a = Kt(n);
    if (pl(a, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Sn(e) {
  var t = new MutationObserver((r) => {
    r.every(zo) || ("__defaultValue" in e && Ao(e), "__value" in e && ns(e, e.__value));
  });
  t.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), Bi(() => {
    t.disconnect();
  });
}
function En(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet(), a = !0;
  ia(e, "change", (l) => {
    var s = l ? "[selected]" : ":checked", i;
    if (e.multiple)
      i = [].map.call(e.querySelectorAll(s), Kt);
    else {
      var p = e.querySelector(s) ?? // will fall back to first non-disabled option if no option is selected
      e.querySelector("option:not([disabled])");
      i = p && Kt(p);
    }
    r(i), e.__value = i, $ !== null && n.add($);
  }), ql(() => {
    var l = t();
    if (e === document.activeElement && n.has(
      /** @type {Batch} */
      ae
    )) {
      if (e.multiple && Vt(l))
        for (let i = 0; i < l.length; i++) l[i];
      return;
    }
    if (ns(e, l, a), a && l === void 0) {
      var s = e.querySelector(":checked");
      s !== null && (l = Kt(s), r(l));
    }
    e.__value = l, a = !1;
  });
}
function Kt(e) {
  return "__value" in e ? e.__value : e.value;
}
function zo(e) {
  if (
    /** @type {Element} */
    e.target.closest("selectedcontent") !== null
  )
    return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
const Lo = Symbol("is custom element"), Ro = Symbol("is html");
function Ae(e, t, r) {
  var n = as(e);
  t in n && n[t] === r || (n[t] = r, e[t] = r);
}
function ht(e, t, r, n) {
  var a = as(e), l = a[t];
  l !== (a[t] = r) && (r == null ? vn(e, t) : typeof r != "string" && Do(e).has(t) ? e[t] = r : wl(e, t, r));
}
function as(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Dr] ?? (e[Dr] = {
      [Lo]: xl(e).includes("-"),
      [Ro]: e.namespaceURI === Js
    })
  );
}
var Fa = /* @__PURE__ */ new Map();
function Do(e) {
  var t = Ai(e, "is"), r = t || xl(e), n = Fa.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Fa.set(r, n);
  for (var a, l = e, s = Element.prototype; s !== l; ) {
    a = Ps(l);
    for (var i in a)
      a[i].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      i !== "innerHTML" && i !== "textContent" && i !== "innerText" && n.add(i);
    l = Ya(l);
  }
  return n;
}
function De(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  ia(e, "input", async (a) => {
    var l = a ? e.defaultValue : e.value;
    if (l = qn(e) ? Pn(l) : l, r(l), $ !== null && n.add($), await so(), l !== (l = t())) {
      var s = e.selectionStart, i = e.selectionEnd, p = e.value.length;
      if (e.value = l ?? "", i !== null) {
        var u = e.value.length;
        s === i && i === p && u > p ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = s, e.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Jt(t) == null && e.value && (r(qn(e) ? Pn(e.value) : e.value), $ !== null && n.add($)), Pl(() => {
    var a = t();
    e === document.activeElement && n.has(
      /** @type {Batch} */
      ae
    ) || qn(e) && a === Pn(e.value) || e.type === "date" && !a && !e.value || a !== e.value && (e.value = a ?? "");
  });
}
function Kn(e, t, r = t) {
  ia(e, "change", (n) => {
    var a = n ? e.defaultChecked : e.checked;
    r(a);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  Jt(t) == null && r(e.checked), Pl(() => {
    var n = t();
    e.checked = !!n;
  });
}
function qn(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Pn(e) {
  return e === "" ? null : +e;
}
function Io(e) {
  ze === null && Us(), Vi(() => {
    const t = Jt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
Ei();
const Jo = "5";
var Ha;
typeof window < "u" && ((Ha = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (Ha.v = /* @__PURE__ */ new Set())).add(Jo);
async function Le(e, t, r = {}, n) {
  return await e.network.json(`tools/${t}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r),
    signal: n
  });
}
function ls(e) {
  throw new Error(`Unhandled JobPhase: ${String(e)}`);
}
function Fo(e) {
  switch (e) {
    case "planned":
      return "Planned";
    case "running_sft":
      return "Running SFT";
    case "running_dpo":
      return "Running DPO";
    case "exporting_gguf":
      return "Exporting GGUF";
    case "evaluating_gate":
      return "Evaluating Gate";
    case "succeeded":
      return "Succeeded";
    case "preempted":
      return "Preempted";
    case "cancelled":
      return "Cancelled";
    case "rejected_by_gate":
      return "Rejected by Gate";
    case "failed":
      return "Failed";
    default:
      return ls(e);
  }
}
function Go(e) {
  switch (e) {
    case "succeeded":
      return "good";
    case "running_sft":
    case "running_dpo":
    case "exporting_gguf":
    case "evaluating_gate":
    case "preempted":
      return "warn";
    case "failed":
    case "cancelled":
    case "rejected_by_gate":
      return "bad";
    case "planned":
      return "neutral";
    default:
      return ls(e);
  }
}
function Bo(e) {
  return e === "planned" || e === "preempted";
}
function Vo(e) {
  return e === "planned" || e === "preempted" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
}
function Uo(e) {
  return e === "succeeded";
}
function Ho(e) {
  return e.recipe ? e.recipe : e.train_dpo_path ? "sft-dpo-lora" : "sft-lora";
}
function Wo(e) {
  if (!(e != null && e.total) || e.total <= 0) return null;
  const t = e.completed ?? 0;
  return Math.min(100, Math.max(0, Math.round(t / e.total * 100)));
}
function ss(e) {
  const t = e.observation_state;
  return t.startsWith("not_granted") ? {
    pillLabel: "Observation Off",
    tone: "warn",
    needsGrant: !0,
    shortState: "Not granted"
  } : t.startsWith("host_unsupported") ? {
    pillLabel: "Host Unsupported",
    tone: "warn",
    needsGrant: !1,
    shortState: "Host unsupported"
  } : e.idle_gpu ? {
    pillLabel: "Idle GPU",
    tone: "good",
    needsGrant: !1,
    shortState: t
  } : e.active_job_id ? {
    pillLabel: "Training Active",
    tone: "warn",
    needsGrant: !1,
    shortState: t
  } : {
    pillLabel: "Inference Active",
    tone: "warn",
    needsGrant: !1,
    shortState: t
  };
}
function is(e) {
  if (e == null || !Number.isFinite(e) || e < 0) return "—";
  if (e < 1024) return `${e} B`;
  const t = ["KiB", "MiB", "GiB", "TiB"];
  let r = e / 1024, n = 0;
  for (; r >= 1024 && n < t.length - 1; )
    r /= 1024, n += 1;
  return `${r >= 10 ? r.toFixed(1) : r.toFixed(2)} ${t[n]}`;
}
function Mn(e) {
  return e == null || !Number.isFinite(e) || e < 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} GiB` : `${Math.round(e)} MiB`;
}
function Ga(e) {
  return e == null || !Number.isFinite(e) || e <= 0 ? "—" : new Date(e * 1e3).toISOString().replace("T", " ").slice(0, 16) + "Z";
}
function Yo(e) {
  const t = e.capturePath.trim(), r = e.outDir.trim();
  if (!t) throw new Error("Capture JSONL path is required.");
  if (!r) throw new Error("Dataset output directory is required.");
  if (e.mode === "open_traffic") {
    const a = e.holdoutTasksPath.trim();
    return {
      capture_paths: [t],
      out_dir: r,
      open_traffic: !0,
      ...a ? { holdout_tasks_path: a } : {},
      secret_policy: e.secretPolicy,
      recover_verified_drafts: e.recoverVerifiedDrafts
    };
  }
  const n = e.tasksPath.trim();
  if (!n)
    throw new Error("Benchmark tasks JSONL path is required unless open-traffic mode is selected.");
  return {
    capture_paths: [t],
    tasks_path: n,
    out_dir: r,
    open_traffic: !1,
    secret_policy: e.secretPolicy,
    recover_verified_drafts: e.recoverVerifiedDrafts
  };
}
function Ko(e) {
  const t = e.baseModel.trim(), r = e.trainSftPath.trim(), n = e.outputDir.trim(), a = e.trainDpoPath.trim();
  if (!t) throw new Error("Base model is required.");
  if (!r) throw new Error("SFT JSONL path is required.");
  if (!n) throw new Error("Output directory is required.");
  if (e.recipe === "sft-dpo-lora" && !a)
    throw new Error("DPO JSONL path is required for recipe 'sft-dpo-lora'.");
  return {
    base_model: t,
    recipe: e.recipe,
    train_sft_path: r,
    ...e.recipe === "sft-dpo-lora" ? { train_dpo_path: a } : {},
    output_dir: n,
    export_gguf: e.exportGguf
  };
}
function Wr(e) {
  return e instanceof Error ? e.message : String(e);
}
function os(e) {
  const t = e.tokens, r = {
    "--md-bg": `var(--color-background, ${t.background || "#0f1115"})`,
    "--md-fg": `var(--color-foreground, ${t.foreground || "#eef2f6"})`,
    "--md-muted": "var(--color-muted-foreground, var(--color-fg-dim, #94a3b8))",
    "--md-panel": `var(--color-panel, ${t.panel || "rgba(255,255,255,0.04)"})`,
    "--md-panel-strong": `var(--color-panel-strong, ${t.panelStrong || "rgba(255,255,255,0.07)"})`,
    "--md-border": `var(--color-border, ${t.border || "rgba(255,255,255,0.14)"})`,
    "--md-border-soft": `var(--color-border-soft, ${t.borderSoft || "rgba(255,255,255,0.08)"})`,
    "--md-accent": `var(--color-accent, ${t.accent || "#3b82f6"})`,
    "--md-accent-ink": `var(--color-accent-ink, ${t.accentInk || "#ffffff"})`,
    "--md-good": `var(--color-good, ${t.good || "#22c55e"})`,
    "--md-warn": `var(--color-warn, ${t.warn || "#f59e0b"})`,
    "--md-bad": `var(--color-bad, ${t.bad || "#ef4444"})`,
    "--md-radius": `var(--radius, ${t.radius || "8px"})`,
    "--md-radius-lg": `var(--radius-lg, ${t.radiusLarge || "12px"})`
  };
  return Object.entries(r).map(([n, a]) => `${n}: ${a}`).join("; ");
}
var Qo = /* @__PURE__ */ O('<label class="svelte-17jdxoj">Benchmark tasks JSONL path <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-17jdxoj"/></label>'), Zo = /* @__PURE__ */ O('<label class="svelte-17jdxoj">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-17jdxoj"/></label>'), Xo = /* @__PURE__ */ O('<div class="span-2 svelte-17jdxoj"><dt class="svelte-17jdxoj">Time range</dt> <dd class="svelte-17jdxoj"> </dd></div>'), $o = /* @__PURE__ */ O('<dl class="inspect-grid svelte-17jdxoj"><div><dt class="svelte-17jdxoj">Lines (valid / total)</dt> <dd class="svelte-17jdxoj"> </dd></div> <div><dt class="svelte-17jdxoj">Synthesized / Multi-draft</dt> <dd class="svelte-17jdxoj"> </dd></div> <div><dt class="svelte-17jdxoj">Turns with secrets</dt> <dd> </dd></div> <div><dt class="svelte-17jdxoj">File size</dt> <dd class="svelte-17jdxoj"> </dd></div> <!></dl>'), ed = /* @__PURE__ */ O('<label class="svelte-17jdxoj">DPO JSONL path <input class="svelte-17jdxoj"/></label>'), td = /* @__PURE__ */ O('<div class="two-col svelte-17jdxoj"><section class="panel svelte-17jdxoj" aria-label="Inspect and prepare captures"><h3 class="svelte-17jdxoj">Inspect &amp; Prepare Captures</h3> <div class="form svelte-17jdxoj"><label class="svelte-17jdxoj">Capture JSONL path <input placeholder="/path/to/moa-captures.jsonl" class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Verification mode <select class="svelte-17jdxoj"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <!> <div class="field-row svelte-17jdxoj"><label class="svelte-17jdxoj">Dataset output directory <input class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Secret policy <select class="svelte-17jdxoj"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>allow (no scrubbing)</option></select></label></div> <label class="chk svelte-17jdxoj"><input type="checkbox" class="svelte-17jdxoj"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <div class="row-actions svelte-17jdxoj"><button type="button" class="btn svelte-17jdxoj">Inspect</button> <button type="button" class="btn primary svelte-17jdxoj">Prepare Dataset</button></div> <!></div></section> <section class="panel svelte-17jdxoj" aria-label="Plan new distillation job"><h3 class="svelte-17jdxoj">Plan New Distillation Job</h3> <div class="form svelte-17jdxoj"><label class="svelte-17jdxoj">Base model <input class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Recipe <select class="svelte-17jdxoj"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class="svelte-17jdxoj">SFT JSONL path <input class="svelte-17jdxoj"/></label> <!> <label class="svelte-17jdxoj">Output directory <input class="svelte-17jdxoj"/></label> <label class="chk svelte-17jdxoj"><input type="checkbox" class="svelte-17jdxoj"/> <span>Export &amp; quantize GGUF after training</span></label> <div class="row-actions svelte-17jdxoj"><button type="button" class="btn primary svelte-17jdxoj">Plan Job</button></div></div></section></div>');
const rd = {
  hash: "svelte-17jdxoj",
  code: `.two-col.svelte-17jdxoj {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-17jdxoj {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-17jdxoj h3:where(.svelte-17jdxoj) {font-size:1rem;margin:0;}.form.svelte-17jdxoj {display:grid;gap:10px;}.field-row.svelte-17jdxoj {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}.form.svelte-17jdxoj label:where(.svelte-17jdxoj) {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.form.svelte-17jdxoj label.chk:where(.svelte-17jdxoj) {align-items:center;display:flex;gap:8px;}input.svelte-17jdxoj,
  select.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-17jdxoj:focus-visible,
  select.svelte-17jdxoj:focus-visible,
  .btn.svelte-17jdxoj:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-17jdxoj {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-17jdxoj {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-17jdxoj:disabled {cursor:not-allowed;opacity:0.5;}.inspect-grid.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(2, minmax(0, 1fr));margin:2px 0 0;padding:10px 12px;}.inspect-grid.svelte-17jdxoj dt:where(.svelte-17jdxoj) {color:var(--md-muted);font-size:0.78rem;}.inspect-grid.svelte-17jdxoj dd:where(.svelte-17jdxoj) {font-size:0.85rem;font-weight:600;margin:2px 0 0;}.span-2.svelte-17jdxoj {grid-column:1 / -1;}.warn-text.svelte-17jdxoj {color:var(--md-warn);}`
};
function nd(e, t) {
  Nt(t, !0), Ht(e, rd);
  let r = /* @__PURE__ */ Q(""), n = /* @__PURE__ */ Q("staging/dataset"), a = /* @__PURE__ */ Q("open_traffic"), l = /* @__PURE__ */ Q(""), s = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q("redact"), p = /* @__PURE__ */ Q(!0), u = /* @__PURE__ */ Q("Qwen/Qwen3-4B"), o = /* @__PURE__ */ Q("sft-dpo-lora"), d = /* @__PURE__ */ Q("staging/dataset/train_sft.jsonl"), c = /* @__PURE__ */ Q("staging/dataset/train_dpo.jsonl"), h = /* @__PURE__ */ Q("staging/job-run"), v = /* @__PURE__ */ Q(!0);
  const S = /* @__PURE__ */ ue(() => t.busyOp === null && f(r).trim().length > 0 && f(n).trim().length > 0 && (f(a) === "open_traffic" || f(l).trim().length > 0)), w = /* @__PURE__ */ ue(() => t.busyOp === null && f(u).trim().length > 0 && f(d).trim().length > 0 && f(h).trim().length > 0 && (f(o) === "sft-lora" || f(c).trim().length > 0));
  async function E() {
    const L = Yo({
      capturePath: f(r),
      outDir: f(n),
      mode: f(a),
      tasksPath: f(l),
      holdoutTasksPath: f(s),
      secretPolicy: f(i),
      recoverVerifiedDrafts: f(p)
    });
    if (await t.onPrepareDataset(L)) {
      const Ke = f(n).trim();
      A(d, `${Ke}/train_sft.jsonl`), A(c, `${Ke}/train_dpo.jsonl`);
    }
  }
  async function g() {
    const L = Ko({
      baseModel: f(u),
      recipe: f(o),
      trainSftPath: f(d),
      trainDpoPath: f(c),
      outputDir: f(h),
      exportGguf: f(v)
    });
    await t.onPlanJob(L);
  }
  var x = td(), N = b(x), I = _(b(N), 2), G = b(I), q = _(b(G)), J = _(G, 2), P = _(b(J)), F = b(P);
  F.value = F.__value = "open_traffic";
  var X = _(F);
  X.value = X.__value = "benchmark_tasks", Sn(P);
  var ie = _(J, 2);
  {
    var ye = (L) => {
      var Ve = Qo(), Ke = _(b(Ve));
      De(Ke, () => f(l), (At) => A(l, At)), y(L, Ve);
    }, Se = (L) => {
      var Ve = Zo(), Ke = _(b(Ve));
      De(Ke, () => f(s), (At) => A(s, At)), y(L, Ve);
    };
    z(ie, (L) => {
      f(a) === "benchmark_tasks" ? L(ye) : L(Se, -1);
    });
  }
  var Oe = _(ie, 2), Be = b(Oe), V = _(b(Be)), k = _(Be, 2), T = _(b(k)), ne = b(T);
  ne.value = ne.__value = "redact";
  var pe = _(ne);
  pe.value = pe.__value = "drop";
  var ke = _(pe);
  ke.value = ke.__value = "allow", Sn(T);
  var B = _(Oe, 2), oe = b(B), ge = _(B, 2), je = b(ge), re = _(je, 2), he = _(ge, 2);
  {
    var le = (L) => {
      var Ve = $o(), Ke = b(Ve), At = _(b(Ke), 2), cs = U(At), ga = _(Ke, 2), _s = _(b(ga), 2), ps = U(_s), ba = _(ga, 2), wa = _(b(ba), 2), hs = U(wa, !0), xa = _(ba, 2), ms = _(b(xa), 2), gs = U(ms, !0), bs = _(xa, 2);
      {
        var ws = (fr) => {
          var ya = Xo(), xs = _(b(ya), 2), ys = U(xs);
          D(
            (ks, js) => C(ys, `${ks ?? ""} →
                ${js ?? ""}`),
            [
              () => Ga(t.captureSummary.oldest_ts_unix_secs),
              () => Ga(t.captureSummary.newest_ts_unix_secs)
            ]
          ), y(fr, ya);
        };
        z(bs, (fr) => {
          (t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && fr(ws);
        });
      }
      D(
        (fr) => {
          C(cs, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), C(ps, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Pt(wa, 1, ts(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-17jdxoj"), C(hs, t.captureSummary.turns_with_secrets), C(gs, fr);
        },
        [() => is(t.captureSummary.file_bytes)]
      ), y(L, Ve);
    };
    z(he, (L) => {
      t.captureSummary && L(le);
    });
  }
  var me = _(N, 2), Y = _(b(me), 2), j = b(Y), H = _(b(j)), Me = _(j, 2), ut = _(b(Me)), dr = b(ut);
  dr.value = dr.__value = "sft-dpo-lora";
  var Ar = _(dr);
  Ar.value = Ar.__value = "sft-lora", Sn(ut);
  var ur = _(Me, 2), hn = _(b(ur)), _a = _(ur, 2);
  {
    var ds = (L) => {
      var Ve = ed(), Ke = _(b(Ve));
      De(Ke, () => f(c), (At) => A(c, At)), y(L, Ve);
    };
    z(_a, (L) => {
      f(o) === "sft-dpo-lora" && L(ds);
    });
  }
  var pa = _(_a, 2), us = _(b(pa)), ha = _(pa, 2), fs = b(ha), vs = _(ha, 2), ma = U(vs);
  D(
    (L) => {
      Ae(je, "disabled", L), Ae(re, "disabled", !f(S)), Ae(ma, "disabled", !f(w));
    },
    [() => !f(r).trim() || t.busyOp !== null]
  ), De(q, () => f(r), (L) => A(r, L)), En(P, () => f(a), (L) => A(a, P.multiple ? wn(f(a), L) : L)), De(V, () => f(n), (L) => A(n, L)), En(T, () => f(i), (L) => A(i, T.multiple ? wn(f(i), L) : L)), Kn(oe, () => f(p), (L) => A(p, L)), ve("click", je, () => t.onInspectCapture(f(r).trim())), ve("click", re, E), De(H, () => f(u), (L) => A(u, L)), En(ut, () => f(o), (L) => A(o, ut.multiple ? wn(f(o), L) : L)), De(hn, () => f(d), (L) => A(d, L)), De(us, () => f(h), (L) => A(h, L)), Kn(fs, () => f(v), (L) => A(v, L)), ve("click", ma, g), y(e, x), Ot();
}
Ut(["click"]);
const ad = (e, t = Nn, r = Nn) => {
  var n = dd(), a = pt(n);
  {
    var l = (o) => {
      var d = ld(), c = b(d);
      ht(c, "aria-valuemin", 0), ht(c, "aria-valuemax", 100);
      var h = U(c), v = _(c, 2), S = b(v), w = _(S);
      {
        var E = (g) => {
          var x = _e();
          D(() => C(x, `(${t().progress.completed ?? ""}/${t().progress.total ?? ""})`)), y(g, x);
        };
        z(w, (g) => {
          var x, N;
          ((x = t().progress) == null ? void 0 : x.completed) != null && ((N = t().progress) == null ? void 0 : N.total) != null && g(E);
        });
      }
      D(() => {
        var g;
        ht(c, "aria-label", `${t().id ?? ""} progress`), ht(c, "aria-valuenow", r()), ca(h, `width: ${r() ?? ""}%`), C(S, `${((g = t().progress) == null ? void 0 : g.stage) ?? "" ?? ""} ${r() ?? ""}% `);
      }), y(o, d);
    }, s = (o) => {
      var d = sd(), c = U(d, !0);
      D(() => C(c, t().progress.stage)), y(o, d);
    }, i = (o) => {
      var d = id();
      y(o, d);
    };
    z(a, (o) => {
      var d;
      r() !== null ? o(l) : (d = t().progress) != null && d.stage ? o(s, 1) : o(i, -1);
    });
  }
  var p = _(a, 2);
  {
    var u = (o) => {
      var d = od(), c = b(d);
      {
        var h = (g) => {
          var x = _e();
          D((N) => C(x, `loss ${N ?? ""}`), [() => t().progress.loss.toFixed(4)]), y(g, x);
        };
        z(c, (g) => {
          var x;
          ((x = t().progress) == null ? void 0 : x.loss) != null && g(h);
        });
      }
      var v = _(c, 2);
      {
        var S = (g) => {
          var x = _e("·");
          y(g, x);
        };
        z(v, (g) => {
          var x, N;
          ((x = t().progress) == null ? void 0 : x.loss) != null && ((N = t().progress) != null && N.message) && g(S);
        });
      }
      var w = _(v, 2);
      {
        var E = (g) => {
          var x = _e();
          D(() => C(x, t().progress.message)), y(g, x);
        };
        z(w, (g) => {
          var x;
          (x = t().progress) != null && x.message && g(E);
        });
      }
      y(o, d);
    };
    z(p, (o) => {
      var d, c;
      (((d = t().progress) == null ? void 0 : d.loss) != null || (c = t().progress) != null && c.message) && o(u);
    });
  }
  y(e, n);
};
var ld = /* @__PURE__ */ O('<div class="prog svelte-66ywof"><div class="bar svelte-66ywof" role="progressbar"><div class="fill svelte-66ywof"></div></div> <span> <!></span></div>'), sd = /* @__PURE__ */ O('<span class="muted svelte-66ywof"> </span>'), id = /* @__PURE__ */ O('<span class="muted svelte-66ywof">—</span>'), od = /* @__PURE__ */ O('<div class="muted svelte-66ywof"><!> <!> <!></div>'), dd = /* @__PURE__ */ O("<!> <!>", 1), ud = /* @__PURE__ */ O('<p class="muted svelte-66ywof">Loading distillation jobs…</p>'), fd = /* @__PURE__ */ O('<p class="muted svelte-66ywof">No distillation jobs yet. Use <strong>Capture &amp; New Job</strong> or run <code>mesh-distill job plan</code>.</p>'), Ba = /* @__PURE__ */ O('<div class="detail svelte-66ywof"> </div>'), vd = /* @__PURE__ */ O('<button type="button" class="btn primary svelte-66ywof"> </button>'), cd = /* @__PURE__ */ O('<button type="button" class="btn svelte-66ywof">Cancel</button>'), _d = /* @__PURE__ */ O('<button type="button" class="btn primary svelte-66ywof">Promote</button>'), pd = /* @__PURE__ */ O('<tr><td class="svelte-66ywof"><button type="button" class="link svelte-66ywof"> </button> <!> <!></td><td class="svelte-66ywof"><div> </div> <div class="muted svelte-66ywof"> </div></td><td class="svelte-66ywof"><span> </span></td><td class="svelte-66ywof"><!></td><td class="row-actions svelte-66ywof"><!> <!> <!> <button type="button" class="btn svelte-66ywof"> </button></td></tr>'), hd = /* @__PURE__ */ O('<div class="table-wrap svelte-66ywof"><table class="svelte-66ywof"><thead><tr><th class="svelte-66ywof">Job</th><th class="svelte-66ywof">Model &amp; Recipe</th><th class="svelte-66ywof">Phase</th><th class="svelte-66ywof">Progress</th><th class="svelte-66ywof">Actions</th></tr></thead><tbody></tbody></table></div>'), md = /* @__PURE__ */ O('<p class="muted svelte-66ywof"><code> </code></p>'), gd = /* @__PURE__ */ O('<pre class="logs svelte-66ywof"> </pre>'), bd = /* @__PURE__ */ O('<p class="muted svelte-66ywof">No worker log lines recorded yet.</p>'), wd = /* @__PURE__ */ O('<h4 class="svelte-66ywof">Eval Server Log</h4> <pre class="logs svelte-66ywof"> </pre>', 1), xd = /* @__PURE__ */ O('<section class="panel svelte-66ywof"><div class="panel-hdr svelte-66ywof"><div><h3 class="svelte-66ywof"> </h3> <!></div> <button type="button" class="btn svelte-66ywof">Close</button></div> <!> <!></section>'), yd = /* @__PURE__ */ O('<section class="panel svelte-66ywof" aria-label="Distillation jobs"><!></section> <!>', 1);
const kd = {
  hash: "svelte-66ywof",
  code: `.panel.svelte-66ywof {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:10px;padding:14px 16px;}.panel-hdr.svelte-66ywof {align-items:flex-start;display:flex;gap:12px;justify-content:space-between;}.panel-hdr.svelte-66ywof h3:where(.svelte-66ywof),
  .panel.svelte-66ywof h4:where(.svelte-66ywof) {font-size:1rem;margin:0;}.muted.svelte-66ywof,
  .detail.svelte-66ywof {color:var(--md-muted);font-size:0.85rem;margin:0;}.detail.svelte-66ywof {font-size:0.78rem;margin-top:2px;}.table-wrap.svelte-66ywof {overflow-x:auto;}table.svelte-66ywof {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-66ywof,
  td.svelte-66ywof {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;vertical-align:top;}th.svelte-66ywof {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}tr.selected.svelte-66ywof {background:var(--md-panel);}.link.svelte-66ywof {background:none;border:none;border-radius:var(--md-radius);color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.link.svelte-66ywof:focus-visible,
  .btn.svelte-66ywof:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-66ywof:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-66ywof {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-66ywof {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.prog.svelte-66ywof {display:grid;font-size:0.78rem;gap:4px;min-width:140px;}.bar.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-66ywof {background:var(--md-accent);height:100%;}.row-actions.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;}.logs.svelte-66ywof {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;max-height:280px;overflow:auto;padding:10px 12px;white-space:pre-wrap;}`
};
function jd(e, t) {
  Nt(t, !0), Ht(e, kd);
  const r = /* @__PURE__ */ ue(() => t.jobs.find((d) => d.id === t.selectedJobId) ?? null);
  var n = yd(), a = pt(n), l = b(a);
  {
    var s = (d) => {
      var c = ud();
      y(d, c);
    }, i = (d) => {
      var c = fd();
      y(d, c);
    }, p = (d) => {
      var c = hd(), h = b(c), v = _(b(h));
      To(v, 21, () => t.jobs, (S) => S.id, (S, w) => {
        var E = pd(), g = b(E), x = b(g), N = U(x, !0), I = _(x, 2);
        {
          var G = (Y) => {
            var j = Ba(), H = U(j, !0);
            D(() => C(H, f(w).last_detail)), y(Y, j);
          };
          z(I, (Y) => {
            f(w).last_detail && Y(G);
          });
        }
        var q = _(I, 2);
        {
          var J = (Y) => {
            var j = Ba(), H = U(j);
            D(() => C(H, `Preempted ${f(w).preempt_count ?? ""}×`)), y(Y, j);
          };
          z(q, (Y) => {
            f(w).preempt_count > 0 && Y(J);
          });
        }
        var P = _(g), F = b(P), X = U(F, !0), ie = _(F, 2), ye = U(ie), Se = _(P), Oe = b(Se), Be = U(Oe, !0), V = _(Se), k = b(V);
        {
          let Y = /* @__PURE__ */ ue(() => Wo(f(w).progress));
          ad(k, () => f(w), () => f(Y));
        }
        var T = _(V), ne = b(T);
        {
          var pe = (Y) => {
            var j = vd(), H = U(j, !0);
            D(() => {
              Ae(j, "disabled", t.busyOp !== null), C(H, f(w).phase === "preempted" ? "Resume" : "Run");
            }), ve("click", j, () => t.onRunJob(f(w).id)), y(Y, j);
          }, ke = /* @__PURE__ */ ue(() => Bo(f(w).phase));
          z(ne, (Y) => {
            f(ke) && Y(pe);
          });
        }
        var B = _(ne, 2);
        {
          var oe = (Y) => {
            var j = cd();
            D(() => Ae(j, "disabled", t.busyOp !== null)), ve("click", j, () => t.onCancelJob(f(w).id)), y(Y, j);
          }, ge = /* @__PURE__ */ ue(() => Vo(f(w).phase));
          z(B, (Y) => {
            f(ge) && Y(oe);
          });
        }
        var je = _(B, 2);
        {
          var re = (Y) => {
            var j = _d();
            D(() => Ae(j, "disabled", t.busyOp !== null)), ve("click", j, () => t.onPromoteJob(f(w).id)), y(Y, j);
          }, he = /* @__PURE__ */ ue(() => Uo(f(w).phase));
          z(je, (Y) => {
            f(he) && Y(re);
          });
        }
        var le = _(je, 2), me = U(le, !0);
        D(
          (Y, j, H) => {
            Pt(E, 1, ts(t.selectedJobId === f(w).id ? "selected" : ""), "svelte-66ywof"), ht(x, "aria-expanded", t.selectedJobId === f(w).id), C(N, f(w).id), C(X, f(w).spec.base_model), C(ye, `${Y ?? ""} · ${f(w).spec.quant_type ?? ""}`), Pt(Oe, 1, `pill ${j ?? ""}`, "svelte-66ywof"), C(Be, H), C(me, t.selectedJobId === f(w).id ? "Hide Logs" : "Logs");
          },
          [
            () => Ho(f(w).spec),
            () => Go(f(w).phase),
            () => Fo(f(w).phase)
          ]
        ), ve("click", x, () => t.onSelectJob(f(w).id)), ve("click", le, () => t.onSelectJob(f(w).id)), y(S, E);
      }), y(d, c);
    };
    z(l, (d) => {
      t.loading && t.jobs.length === 0 ? d(s) : t.jobs.length === 0 ? d(i, 1) : d(p, -1);
    });
  }
  var u = _(a, 2);
  {
    var o = (d) => {
      var c = xd(), h = b(c), v = b(h), S = b(v), w = U(S), E = _(S, 2);
      {
        var g = (P) => {
          var F = md(), X = b(F), ie = U(X, !0);
          D(() => C(ie, t.jobLogs.worker_log_path)), y(P, F);
        };
        z(E, (P) => {
          var F;
          (F = t.jobLogs) != null && F.worker_log_path && P(g);
        });
      }
      var x = _(v, 2), N = _(h, 2);
      {
        var I = (P) => {
          var F = gd(), X = U(F, !0);
          D((ie) => C(X, ie), [() => t.jobLogs.worker_log_tail.join(`
`)]), y(P, F);
        }, G = (P) => {
          var F = bd();
          y(P, F);
        };
        z(N, (P) => {
          t.jobLogs && t.jobLogs.worker_log_tail.length > 0 ? P(I) : P(G, -1);
        });
      }
      var q = _(N, 2);
      {
        var J = (P) => {
          var F = wd(), X = _(pt(F), 2), ie = U(X, !0);
          D((ye) => C(ie, ye), [() => t.jobLogs.eval_server_log_tail.join(`
`)]), y(P, F);
        };
        z(q, (P) => {
          t.jobLogs && t.jobLogs.eval_server_log_tail.length > 0 && P(J);
        });
      }
      D(() => {
        ht(c, "aria-label", `Job logs for ${f(r).id ?? ""}`), C(w, `Logs · ${f(r).id ?? ""}`);
      }), ve("click", x, () => t.onSelectJob(f(r).id)), y(d, c);
    };
    z(u, (d) => {
      f(r) && d(o);
    });
  }
  y(e, n), Ot();
}
Ut(["click"]);
var Sd = /* @__PURE__ */ O('<p class="muted svelte-1hqtlak"><code> </code></p>'), Ed = /* @__PURE__ */ O('<button type="button" class="btn svelte-1hqtlak">Rollback to Previous</button>'), qd = /* @__PURE__ */ O('<span class="pill good svelte-1hqtlak">Present</span>'), Pd = /* @__PURE__ */ O('<span class="pill bad svelte-1hqtlak">Missing on Disk</span>'), Md = /* @__PURE__ */ O('<span class="pill good svelte-1hqtlak">Verified</span>'), Td = /* @__PURE__ */ O('<span class="pill bad svelte-1hqtlak">Digest Mismatch</span>'), Nd = /* @__PURE__ */ O('<span class="pill svelte-1hqtlak">Unchecked</span>'), Od = /* @__PURE__ */ O('<span class="muted svelte-1hqtlak">(file not on disk)</span>'), Cd = /* @__PURE__ */ O("<code> </code> <!>", 1), Ad = /* @__PURE__ */ O('<span class="muted svelte-1hqtlak">None recorded</span>'), zd = /* @__PURE__ */ O('<dl class="kv svelte-1hqtlak"><dt class="svelte-1hqtlak">Active GGUF</dt> <dd class="inline-meta svelte-1hqtlak"><code> </code> <!></dd> <dt class="svelte-1hqtlak">Size</dt> <dd class="svelte-1hqtlak"> </dd> <dt class="svelte-1hqtlak">SHA-256</dt> <dd class="inline-meta svelte-1hqtlak"><code> </code> <!></dd> <dt class="svelte-1hqtlak">Rollback Target</dt> <dd class="svelte-1hqtlak"><!></dd></dl>'), Ld = /* @__PURE__ */ O(`<p class="muted svelte-1hqtlak">No promoted model in <code> </code> yet. Promote a verified
      job that passes the Go/No-Go gate to activate it here.</p>`), Rd = /* @__PURE__ */ O('<section class="panel svelte-1hqtlak" aria-label="Promoted model slot"><div class="panel-hdr svelte-1hqtlak"><div><h3 class="svelte-1hqtlak">Promoted Model Slot</h3> <!></div> <!></div> <!></section>');
const Dd = {
  hash: "svelte-1hqtlak",
  code: ".panel.svelte-1hqtlak {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hqtlak {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel-hdr.svelte-1hqtlak h3:where(.svelte-1hqtlak) {font-size:1rem;margin:0 0 2px;}.muted.svelte-1hqtlak {color:var(--md-muted);font-size:0.85rem;margin:0;}.kv.svelte-1hqtlak {display:grid;gap:10px 16px;grid-template-columns:minmax(120px, auto) 1fr;margin:0;}.kv.svelte-1hqtlak dt:where(.svelte-1hqtlak) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1hqtlak dd:where(.svelte-1hqtlak) {font-size:0.9rem;margin:0;word-break:break-all;}.inline-meta.svelte-1hqtlak {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1hqtlak:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1hqtlak:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hqtlak {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hqtlak {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-1hqtlak {border-color:var(--md-bad);color:var(--md-bad);}"
};
function Id(e, t) {
  Nt(t, !0), Ht(e, Dd);
  var r = Rd(), n = b(r), a = b(n), l = _(b(a), 2);
  {
    var s = (c) => {
      var h = Sd(), v = b(h), S = U(v, !0);
      D(() => C(S, t.slot.slot_dir)), y(c, h);
    };
    z(l, (c) => {
      var h;
      (h = t.slot) != null && h.slot_dir && c(s);
    });
  }
  var i = _(a, 2);
  {
    var p = (c) => {
      var h = Ed();
      D(() => Ae(h, "disabled", t.busyOp !== null)), ve("click", h, function(...v) {
        var S;
        (S = t.onRollback) == null || S.apply(this, v);
      }), y(c, h);
    };
    z(i, (c) => {
      var h;
      (h = t.slot) != null && h.rollback_available && c(p);
    });
  }
  var u = _(n, 2);
  {
    var o = (c) => {
      var h = zd(), v = _(b(h), 2), S = b(v), w = U(S, !0), E = _(S, 2);
      {
        var g = (V) => {
          var k = qd();
          y(V, k);
        }, x = (V) => {
          var k = Pd();
          y(V, k);
        };
        z(E, (V) => {
          t.slot.active_file_exists ? V(g) : V(x, -1);
        });
      }
      var N = _(v, 4), I = U(N, !0), G = _(N, 4), q = b(G), J = U(q, !0), P = _(q, 2);
      {
        var F = (V) => {
          var k = Md();
          y(V, k);
        }, X = (V) => {
          var k = Td();
          y(V, k);
        }, ie = (V) => {
          var k = Nd();
          y(V, k);
        };
        z(P, (V) => {
          t.slot.active_sha256_verified === !0 ? V(F) : t.slot.active_sha256_verified === !1 ? V(X, 1) : V(ie, -1);
        });
      }
      var ye = _(G, 4), Se = b(ye);
      {
        var Oe = (V) => {
          var k = Cd(), T = pt(k), ne = U(T, !0), pe = _(T, 2);
          {
            var ke = (B) => {
              var oe = Od();
              y(B, oe);
            };
            z(pe, (B) => {
              t.slot.rollback_available || B(ke);
            });
          }
          D(() => C(ne, t.slot.previous_gguf)), y(V, k);
        }, Be = (V) => {
          var k = Ad();
          y(V, k);
        };
        z(Se, (V) => {
          t.slot.previous_gguf ? V(Oe) : V(Be, -1);
        });
      }
      D(
        (V) => {
          C(w, t.slot.active_gguf ?? "—"), C(I, V), C(J, t.slot.active_sha256 ?? "—");
        },
        [() => is(t.slot.active_file_bytes)]
      ), y(c, h);
    }, d = (c) => {
      var h = Ld(), v = _(b(h)), S = U(v, !0);
      D(() => {
        var w;
        return C(S, ((w = t.slot) == null ? void 0 : w.slot_dir) ?? "default slot");
      }), y(c, h);
    };
    z(u, (c) => {
      var h;
      (h = t.slot) != null && h.has_active ? c(o) : c(d, -1);
    });
  }
  y(e, r), Ot();
}
Ut(["click"]);
var Jd = /* @__PURE__ */ O(`<div class="item svelte-jm17rt"><div class="item-body svelte-jm17rt"><strong class="svelte-jm17rt">Enable idle-GPU inference observation</strong> <p class="svelte-jm17rt">Allow <code> </code> to observe local host inference so active training
              yields VRAM immediately. Add this to your Mesh-LLM config and restart:</p> <pre class="snippet svelte-jm17rt"> </pre></div> <button type="button" class="btn svelte-jm17rt">Copy TOML</button></div>`), Fd = /* @__PURE__ */ O(`<div class="item svelte-jm17rt"><div class="item-body svelte-jm17rt"><strong class="svelte-jm17rt">Install isolated Python training worker</strong> <p class="svelte-jm17rt">Missing packages: <code> </code>.
              Bootstrap the managed worker venv with:</p> <pre class="snippet svelte-jm17rt"></pre></div> <button type="button" class="btn svelte-jm17rt">Copy Command</button></div>`), Gd = /* @__PURE__ */ O('<section class="checklist svelte-jm17rt" aria-label="Setup checklist"><div class="checklist-hdr svelte-jm17rt"><h3 class="svelte-jm17rt">Setup Checklist</h3> <span class="sub svelte-jm17rt">Complete these items before starting local GPU training.</span></div> <div class="items svelte-jm17rt"><!> <!></div></section>');
const Bd = {
  hash: "svelte-jm17rt",
  code: ".checklist.svelte-jm17rt {background:var(--md-panel-strong);border:1px solid var(--md-warn);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.checklist-hdr.svelte-jm17rt {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px 12px;}.checklist-hdr.svelte-jm17rt h3:where(.svelte-jm17rt) {color:var(--md-warn);font-size:1rem;font-weight:600;margin:0;}.sub.svelte-jm17rt {color:var(--md-muted);font-size:0.85rem;}.items.svelte-jm17rt {display:grid;gap:12px;}.item.svelte-jm17rt {align-items:flex-start;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-top:12px;}.item-body.svelte-jm17rt {display:grid;flex:1;gap:6px;min-width:240px;}.item-body.svelte-jm17rt strong:where(.svelte-jm17rt) {font-size:0.9rem;}.item-body.svelte-jm17rt p:where(.svelte-jm17rt) {color:var(--md-muted);font-size:0.85rem;margin:0;}.snippet.svelte-jm17rt {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;}.btn.svelte-jm17rt {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-jm17rt:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
function Vd(e, t) {
  Nt(t, !0), Ht(e, Bd);
  const r = /* @__PURE__ */ ue(() => t.status ? ss(t.status.supervisor).needsGrant : !1), n = /* @__PURE__ */ ue(() => {
    var d;
    return ((d = t.preflight) == null ? void 0 : d.worker_deps.missing_deps) ?? [];
  }), a = /* @__PURE__ */ ue(() => t.preflight !== null && !t.preflight.worker_deps.ready_to_train), l = /* @__PURE__ */ ue(() => {
    var d;
    return ((d = t.status) == null ? void 0 : d.plugin_name) ?? "mesh-distill";
  }), s = /* @__PURE__ */ ue(() => `[[plugin]]
name = "${f(l)}"
allow_inference_observation = true`), i = "mesh-distill setup-worker";
  var p = po(), u = pt(p);
  {
    var o = (d) => {
      var c = Gd(), h = _(b(c), 2), v = b(h);
      {
        var S = (g) => {
          var x = Jd(), N = b(x), I = _(b(N), 2), G = _(b(I)), q = U(G, !0), J = _(I, 2), P = U(J, !0), F = _(N, 2);
          D(() => {
            C(q, f(l)), C(P, f(s));
          }), ve("click", F, () => t.onCopy("TOML snippet", f(s))), y(g, x);
        };
        z(v, (g) => {
          f(r) && g(S);
        });
      }
      var w = _(v, 2);
      {
        var E = (g) => {
          var x = Fd(), N = b(x), I = _(b(N), 2), G = _(b(I)), q = U(G, !0), J = _(I, 2);
          J.textContent = "mesh-distill setup-worker";
          var P = _(N, 2);
          D((F) => C(q, F), [
            () => f(n).join(", ") || "training dependencies"
          ]), ve("click", P, () => t.onCopy("Setup command", i)), y(g, x);
        };
        z(w, (g) => {
          f(a) && g(E);
        });
      }
      y(d, c);
    };
    z(u, (d) => {
      (f(r) || f(a)) && d(o);
    });
  }
  y(e, p), Ot();
}
Ut(["click"]);
var Va = /* @__PURE__ */ O("<span> </span>"), Ud = /* @__PURE__ */ O('· Job: <code class="svelte-197eovd"> </code>', 1), Hd = /* @__PURE__ */ O(" <!>", 1), Wd = /* @__PURE__ */ O(" <!> <!> <!> <!>", 1), Yd = /* @__PURE__ */ O("<!> <!>", 1), Kd = /* @__PURE__ */ O('<section class="stats svelte-197eovd" aria-label="System overview"><div class="stat svelte-197eovd"><span class="k svelte-197eovd">Supervisor</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div> <div class="stat svelte-197eovd"><span class="k svelte-197eovd">Compute &amp; Storage</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div> <div class="stat svelte-197eovd"><span class="k svelte-197eovd">Toolchain &amp; Worker</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div></section>');
const Qd = {
  hash: "svelte-197eovd",
  code: ".stats.svelte-197eovd {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.stat.svelte-197eovd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-197eovd {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.v.svelte-197eovd {font-size:1rem;font-weight:600;}.hint.svelte-197eovd {color:var(--md-muted);font-size:0.85rem;line-height:1.4;}code.svelte-197eovd {color:var(--md-fg);font-size:0.85rem;}.pill.svelte-197eovd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-197eovd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-197eovd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-197eovd {border-color:var(--md-bad);color:var(--md-bad);}"
};
function Zd(e, t) {
  Nt(t, !0), Ht(e, Qd);
  const r = /* @__PURE__ */ ue(() => t.status ? ss(t.status.supervisor) : null), n = /* @__PURE__ */ ue(() => {
    var k, T;
    return ((T = (k = t.preflight) == null ? void 0 : k.gpus) == null ? void 0 : T[0]) ?? null;
  }), a = /* @__PURE__ */ ue(() => t.preflight ? t.preflight.skippy_quantize_found ? "skippy-quantize" : t.preflight.llama_quantize_found ? "llama-quantize" : "no quantizer" : null);
  var l = Kd(), s = b(l), i = _(b(s), 2), p = b(i);
  {
    var u = (k) => {
      var T = Va(), ne = U(T, !0);
      D(() => {
        Pt(T, 1, `pill ${f(r).tone ?? ""}`, "svelte-197eovd"), C(ne, f(r).pillLabel);
      }), y(k, T);
    }, o = (k) => {
      var T = _e("—");
      y(k, T);
    };
    z(p, (k) => {
      f(r) ? k(u) : k(o, -1);
    });
  }
  var d = _(i, 2), c = b(d);
  {
    var h = (k) => {
      var T = Hd(), ne = pt(T), pe = _(ne);
      {
        var ke = (B) => {
          var oe = Ud(), ge = _(pt(oe)), je = U(ge, !0);
          D(() => C(je, t.status.supervisor.active_job_id)), y(B, oe);
        };
        z(pe, (B) => {
          t.status.supervisor.active_job_id && B(ke);
        });
      }
      D(() => C(ne, `Preemptions: ${t.status.supervisor.preemptions_total ?? ""}
        · Active inferences: ${t.status.supervisor.active_inference_count ?? ""} `)), y(k, T);
    }, v = (k) => {
      var T = _e("Waiting for supervisor status…");
      y(k, T);
    };
    z(c, (k) => {
      t.status ? k(h) : k(v, -1);
    });
  }
  var S = _(s, 2), w = _(b(S), 2), E = b(w);
  {
    var g = (k) => {
      var T = _e();
      D(() => C(T, f(n).name)), y(k, T);
    }, x = (k) => {
      var T = _e();
      D(() => C(T, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""}`)), y(k, T);
    }, N = (k) => {
      var T = _e("—");
      y(k, T);
    };
    z(E, (k) => {
      f(n) ? k(g) : t.preflight ? k(x, 1) : k(N, -1);
    });
  }
  var I = _(w, 2), G = b(I);
  {
    var q = (k) => {
      var T = Wd(), ne = pt(T), pe = _(ne);
      {
        var ke = (le) => {
          var me = _e();
          D((Y) => C(me, `· Disk: ${Y ?? ""} free`), [() => Mn(t.preflight.free_disk_mib)]), y(le, me);
        };
        z(pe, (le) => {
          t.preflight.free_disk_mib != null && le(ke);
        });
      }
      var B = _(pe, 2);
      {
        var oe = (le) => {
          var me = _e();
          D((Y) => C(me, `· VRAM: ${Y ?? ""} free`), [() => Mn(f(n).vram_free_mib)]), y(le, me);
        };
        z(B, (le) => {
          var me;
          ((me = f(n)) == null ? void 0 : me.vram_free_mib) != null && le(oe);
        });
      }
      var ge = _(B, 2);
      {
        var je = (le) => {
          var me = _e();
          D(() => C(me, `· ${t.preflight.max_temp_celsius ?? ""}°C`)), y(le, me);
        };
        z(ge, (le) => {
          t.preflight.max_temp_celsius != null && le(je);
        });
      }
      var re = _(ge, 2);
      {
        var he = (le) => {
          var me = _e();
          D((Y) => C(me, `· ${Y ?? ""} W`), [() => (t.preflight.board_power_mw / 1e3).toFixed(1)]), y(le, me);
        };
        z(re, (le) => {
          t.preflight.board_power_mw != null && le(he);
        });
      }
      D((le) => C(ne, `RAM: ${le ?? ""} free `), [() => Mn(t.preflight.mem_available_mib)]), y(k, T);
    }, J = (k) => {
      var T = _e("Probing host hardware…");
      y(k, T);
    };
    z(G, (k) => {
      t.preflight ? k(q) : k(J, -1);
    });
  }
  var P = _(S, 2), F = _(b(P), 2), X = b(F);
  {
    var ie = (k) => {
      var T = Va(), ne = U(T, !0);
      D(() => {
        Pt(T, 1, `pill ${t.preflight.worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-197eovd"), C(ne, t.preflight.worker_deps.ready_to_train ? "Worker Ready" : "Missing Deps");
      }), y(k, T);
    }, ye = (k) => {
      var T = _e("—");
      y(k, T);
    };
    z(X, (k) => {
      t.preflight ? k(ie) : k(ye, -1);
    });
  }
  var Se = _(F, 2), Oe = b(Se);
  {
    var Be = (k) => {
      var T = Yd(), ne = pt(T);
      {
        var pe = (re) => {
          var he = _e();
          D(() => C(he, `Missing ${t.preflight.worker_deps.missing_deps.length ?? ""} Python packages`)), y(re, he);
        }, ke = (re) => {
          var he = _e();
          D(() => C(he, `PyTorch ${t.preflight.worker_deps.torch_version ?? ""}`)), y(re, he);
        }, B = (re) => {
          var he = _e("MLX backend");
          y(re, he);
        }, oe = (re) => {
          var he = _e("Worker configured");
          y(re, he);
        };
        z(ne, (re) => {
          t.preflight.worker_deps.missing_deps.length > 0 ? re(pe) : t.preflight.worker_deps.torch_version ? re(ke, 1) : t.preflight.mlx_lm_found ? re(B, 2) : re(oe, -1);
        });
      }
      var ge = _(ne, 2);
      {
        var je = (re) => {
          var he = _e();
          D(() => C(he, `· ${f(a) ?? ""}`)), y(re, he);
        };
        z(ge, (re) => {
          f(a) && re(je);
        });
      }
      y(k, T);
    }, V = (k) => {
      var T = _e("Checking worker environment…");
      y(k, T);
    };
    z(Oe, (k) => {
      t.preflight ? k(Be) : k(V, -1);
    });
  }
  y(e, l), Ot();
}
var Xd = /* @__PURE__ */ O('<span class="ver svelte-1qah6rb"> </span>'), $d = /* @__PURE__ */ O('<div class="alert bad svelte-1qah6rb" role="alert"> </div>'), eu = /* @__PURE__ */ O('<div class="shell svelte-1qah6rb"><header class="page-hdr svelte-1qah6rb"><div><div class="title-row svelte-1qah6rb"><h2 class="svelte-1qah6rb"> </h2> <!></div> <p class="sub svelte-1qah6rb">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <button type="button" class="btn svelte-1qah6rb">Refresh</button></header> <!> <!> <!> <nav class="tabs svelte-1qah6rb" aria-label="Distillation views"><button type="button"> </button> <button type="button">Model Slot</button> <button type="button">Capture &amp; New Job</button></nav> <!></div>');
const tu = {
  hash: "svelte-1qah6rb",
  code: `.shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;width:100%;}.page-hdr.svelte-1qah6rb {align-items:flex-start;border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-bottom:12px;}.title-row.svelte-1qah6rb {align-items:center;display:flex;gap:8px;}.page-hdr.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:600;margin:0;}.ver.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.sub.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;margin:4px 0 0;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;padding-bottom:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.9rem;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.tab.svelte-1qah6rb:focus-visible,
  .btn.svelte-1qah6rb:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.alert.bad.svelte-1qah6rb {border:1px solid var(--md-bad);border-radius:var(--md-radius);color:var(--md-bad);font-size:0.85rem;padding:10px 12px;}`
};
function ru(e, t) {
  Nt(t, !0), Ht(e, tu);
  let r = /* @__PURE__ */ Q("jobs"), n = /* @__PURE__ */ Q(!0), a = /* @__PURE__ */ Q(null), l = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null), p = /* @__PURE__ */ Q([]), u = /* @__PURE__ */ Q(null), o = /* @__PURE__ */ Q(null), d = /* @__PURE__ */ Q(null), c = /* @__PURE__ */ Q(null), h = !0, v = null;
  async function S(j = !1) {
    v == null || v.abort();
    const H = new AbortController();
    v = H;
    try {
      const Me = [
        Le(t.host, "status", {}, H.signal),
        Le(t.host, "list_jobs", {}, H.signal),
        Le(t.host, "slot_status", {}, H.signal)
      ];
      j && Me.push(Le(t.host, "check", {}, H.signal));
      const [ut, dr, Ar, ur] = await Promise.all(Me);
      if (!h || H.signal.aborted) return;
      if (A(s, ut), A(p, (dr.jobs ?? []).slice()), A(u, Ar), ur && A(i, ur), f(o)) {
        const hn = await Le(t.host, "job_logs", { job_id: f(o), lines: 80 }, H.signal);
        if (!h || H.signal.aborted) return;
        A(d, hn);
      }
      A(a, null);
    } catch (Me) {
      if (H.signal.aborted || !h) return;
      A(a, Ie(Wr(Me)));
    } finally {
      h && !H.signal.aborted && A(n, !1);
    }
  }
  async function w(j, H) {
    A(l, Ie(j)), A(a, null);
    try {
      return await H(), await S(!1), !0;
    } catch (Me) {
      const ut = Wr(Me);
      return A(a, Ie(ut)), t.host.notifications.show({ title: `${j} failed`, description: ut, tone: "error" }), !1;
    } finally {
      A(l, null);
    }
  }
  async function E(j) {
    if (f(o) === j) {
      A(o, null), A(d, null);
      return;
    }
    A(o, Ie(j));
    try {
      A(d, await Le(t.host, "job_logs", { job_id: j, lines: 80 }));
    } catch (H) {
      A(d, null), A(a, Ie(Wr(H)));
    }
  }
  function g(j) {
    w("Run job", async () => {
      await Le(t.host, "run_job", { job_id: j }), t.host.notifications.show({ title: "Training started", description: j, tone: "success" });
    });
  }
  function x(j) {
    w("Cancel job", async () => {
      await Le(t.host, "cancel_job", { job_id: j }), t.host.notifications.show({ title: "Job cancelled", description: j, tone: "info" });
    });
  }
  function N(j) {
    w("Promote job", async () => {
      await Le(t.host, "promote_job", { job_id: j }), t.host.notifications.show({ title: "Model promoted", description: j, tone: "success" });
    });
  }
  function I() {
    w("Rollback slot", async () => {
      await Le(t.host, "rollback"), t.host.notifications.show({ title: "Rolled back active model slot", tone: "info" });
    });
  }
  function G(j) {
    w("Inspect capture", async () => {
      A(c, await Le(t.host, "capture_inspect", { path: j }));
    });
  }
  async function q(j) {
    return w("Prepare dataset", async () => {
      await Le(t.host, "prepare", j), t.host.notifications.show({
        title: "Dataset prepared",
        description: j.out_dir,
        tone: "success"
      });
    });
  }
  async function J(j) {
    await w("Plan job", async () => {
      const Me = await Le(t.host, "plan_job", j);
      t.host.notifications.show({ title: "Job planned", description: Me.id, tone: "success" });
    }) && A(r, "jobs");
  }
  async function P(j, H) {
    try {
      await navigator.clipboard.writeText(H), t.host.notifications.show({ title: `${j} copied`, tone: "success" });
    } catch {
      t.host.notifications.show({
        title: "Could not access clipboard",
        description: "Select and copy the snippet manually.",
        tone: "warning"
      });
    }
  }
  Io(() => {
    h = !0, S(!0);
    const j = window.setInterval(
      () => {
        S(!1);
      },
      3e3
    );
    return () => {
      h = !1, v == null || v.abort(), window.clearInterval(j);
    };
  });
  var F = eu(), X = b(F), ie = b(X), ye = b(ie), Se = b(ye), Oe = U(Se, !0), Be = _(Se, 2);
  {
    var V = (j) => {
      var H = Xd(), Me = U(H);
      D(() => C(Me, `v${f(s).version ?? ""}`)), y(j, H);
    };
    z(Be, (j) => {
      var H;
      (H = f(s)) != null && H.version && j(V);
    });
  }
  var k = _(ie, 2), T = _(X, 2);
  {
    var ne = (j) => {
      var H = $d(), Me = U(H, !0);
      D(() => C(Me, f(a))), y(j, H);
    };
    z(T, (j) => {
      f(a) && j(ne);
    });
  }
  var pe = _(T, 2);
  Zd(pe, {
    get status() {
      return f(s);
    },
    get preflight() {
      return f(i);
    }
  });
  var ke = _(pe, 2);
  Vd(ke, {
    get status() {
      return f(s);
    },
    get preflight() {
      return f(i);
    },
    onCopy: P
  });
  var B = _(ke, 2), oe = b(B), ge = U(oe), je = _(oe, 2), re = _(je, 2), he = _(B, 2);
  {
    var le = (j) => {
      jd(j, {
        get jobs() {
          return f(p);
        },
        get loading() {
          return f(n);
        },
        get busyOp() {
          return f(l);
        },
        get selectedJobId() {
          return f(o);
        },
        get jobLogs() {
          return f(d);
        },
        onSelectJob: E,
        onRunJob: g,
        onCancelJob: x,
        onPromoteJob: N
      });
    }, me = (j) => {
      Id(j, {
        get slot() {
          return f(u);
        },
        get busyOp() {
          return f(l);
        },
        onRollback: I
      });
    }, Y = (j) => {
      nd(j, {
        get busyOp() {
          return f(l);
        },
        get captureSummary() {
          return f(c);
        },
        onInspectCapture: G,
        onPrepareDataset: q,
        onPlanJob: J
      });
    };
    z(he, (j) => {
      f(r) === "jobs" ? j(le) : f(r) === "slot" ? j(me, 1) : j(Y, -1);
    });
  }
  D(
    (j) => {
      ca(F, j), C(Oe, t.page.label), Ae(k, "disabled", f(l) !== null), Pt(oe, 1, `tab ${f(r) === "jobs" ? "active" : ""}`, "svelte-1qah6rb"), ht(oe, "aria-current", f(r) === "jobs" ? "page" : void 0), C(ge, `Jobs (${f(p).length ?? ""})`), Pt(je, 1, `tab ${f(r) === "slot" ? "active" : ""}`, "svelte-1qah6rb"), ht(je, "aria-current", f(r) === "slot" ? "page" : void 0), Pt(re, 1, `tab ${f(r) === "prepare" ? "active" : ""}`, "svelte-1qah6rb"), ht(re, "aria-current", f(r) === "prepare" ? "page" : void 0);
    },
    [() => os(t.host.appearance)]
  ), ve("click", k, () => S(!0)), ve("click", oe, () => A(r, "jobs")), ve("click", je, () => A(r, "slot")), ve("click", re, () => A(r, "prepare")), y(e, F), Ot();
}
Ut(["click"]);
var nu = /* @__PURE__ */ O('<section class="guardrails svelte-1d3b9og"><header class="hdr svelte-1d3b9og"><h3 class="svelte-1d3b9og"> </h3> <p class="sub svelte-1d3b9og">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class="grid svelte-1d3b9og"><label class="field toggle svelte-1d3b9og"><input type="checkbox" class="svelte-1d3b9og"/> <span>Preempt active training immediately when local inference starts</span></label> <div class="field svelte-1d3b9og"><label for="md-auto-resume">Auto-resume idle cooldown (s, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-auto-resume" type="number" min="0" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-temp">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class="row svelte-1d3b9og"><input id="md-max-temp" type="number" min="0" max="110" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-min-disk">Min free disk headroom (GiB, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-min-disk" type="number" min="0" max="10000" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-power">Max Jetson INA3221 power (mW, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-max-power" type="number" min="0" max="1000000" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-wall">Max wall time per job (s, 0 or 60–604800)</label> <div class="row svelte-1d3b9og"><input id="md-max-wall" type="number" min="0" max="604800" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div></div></section>');
const au = {
  hash: "svelte-1d3b9og",
  code: `.guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:12px;padding:14px 16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.sub.svelte-1d3b9og {color:var(--md-muted);font-size:0.85rem;margin:0;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;font-size:0.85rem;gap:6px;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type="number"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 10px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}input.svelte-1d3b9og:focus-visible,
  button.svelte-1d3b9og:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}`
};
function lu(e, t) {
  Nt(t, !0), Ht(e, au);
  let r = /* @__PURE__ */ Q(null);
  const n = /* @__PURE__ */ ue(() => f(r) ?? t.host.config.visible.settings ?? {});
  let a = /* @__PURE__ */ ue(() => !!(f(n).preempt_on_inference ?? !0)), l = /* @__PURE__ */ ue(() => Number(f(n).auto_resume_idle_secs ?? 0)), s = /* @__PURE__ */ ue(() => Number(f(n).max_temp_celsius ?? 0)), i = /* @__PURE__ */ ue(() => Number(f(n).min_free_disk_gib ?? 0)), p = /* @__PURE__ */ ue(() => Number(f(n).max_power_mw ?? 0)), u = /* @__PURE__ */ ue(() => Number(f(n).max_wall_secs ?? 0)), o = /* @__PURE__ */ Q(null);
  async function d(B, oe) {
    A(o, Ie(B));
    try {
      const ge = await t.host.config.requestMutation({ plugin: t.host.plugin.name, settings: { [B]: oe } });
      A(r, (ge == null ? void 0 : ge.settings) ?? { ...f(n), [B]: oe }), t.host.notifications.show({
        title: "Guardrail updated",
        description: `${B} = ${String(oe)}`,
        tone: "success"
      });
    } catch (ge) {
      A(r, { ...f(n) }), t.host.notifications.show({
        title: "Failed updating guardrail",
        description: Wr(ge),
        tone: "error"
      });
    } finally {
      A(o, null);
    }
  }
  var c = nu(), h = b(c), v = b(h), S = U(v, !0), w = _(h, 2), E = b(w), g = b(E), x = _(E, 2), N = _(b(x), 2), I = b(N), G = _(I, 2), q = _(x, 2), J = _(b(q), 2), P = b(J), F = _(P, 2), X = _(q, 2), ie = _(b(X), 2), ye = b(ie), Se = _(ye, 2), Oe = _(X, 2), Be = _(b(Oe), 2), V = b(Be), k = _(V, 2), T = _(Oe, 2), ne = _(b(T), 2), pe = b(ne), ke = _(pe, 2);
  D(
    (B) => {
      ca(c, B), C(S, t.section.title), Ae(g, "disabled", f(o) === "preempt_on_inference"), Ae(G, "disabled", f(o) === "auto_resume_idle_secs"), Ae(F, "disabled", f(o) === "max_temp_celsius"), Ae(Se, "disabled", f(o) === "min_free_disk_gib"), Ae(k, "disabled", f(o) === "max_power_mw"), Ae(ke, "disabled", f(o) === "max_wall_secs");
    },
    [() => os(t.host.appearance)]
  ), ve("change", g, () => d("preempt_on_inference", f(a))), Kn(g, () => f(a), (B) => A(a, B)), De(I, () => f(l), (B) => A(l, B)), ve("click", G, () => d("auto_resume_idle_secs", f(l))), De(P, () => f(s), (B) => A(s, B)), ve("click", F, () => d("max_temp_celsius", f(s))), De(ye, () => f(i), (B) => A(i, B)), ve("click", Se, () => d("min_free_disk_gib", f(i))), De(V, () => f(p), (B) => A(p, B)), ve("click", k, () => d("max_power_mw", f(p))), De(pe, () => f(u), (B) => A(u, B)), ve("click", ke, () => d("max_wall_secs", f(u))), y(e, c), Ot();
}
Ut(["change", "click"]);
async function ou(e) {
  return {
    pages: {
      jobs: ({ element: t, host: r, page: n }) => {
        const a = za(ru, {
          target: t,
          props: { host: r, page: n }
        });
        return { unmount: () => La(a) };
      }
    },
    configSections: {
      guardrails: ({ element: t, host: r, section: n }) => {
        const a = za(lu, {
          target: t,
          props: { host: r, section: n }
        });
        return { unmount: () => La(a) };
      }
    }
  };
}
export {
  ou as registerMeshPluginUi
};
