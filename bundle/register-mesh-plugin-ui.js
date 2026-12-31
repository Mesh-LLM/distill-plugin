var Vs = Object.defineProperty;
var Fl = (e) => {
  throw TypeError(e);
};
var Gs = (e, t, r) => t in e ? Vs(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var ie = (e, t, r) => Gs(e, typeof t != "symbol" ? t + "" : t, r), Pn = (e, t, r) => t.has(e) || Fl("Cannot " + r);
var d = (e, t, r) => (Pn(e, t, "read from private field"), r ? r.call(e) : t.get(e)), C = (e, t, r) => t.has(e) ? Fl("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), re = (e, t, r, n) => (Pn(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r), E = (e, t, r) => (Pn(e, t, "access private method"), r);
var vr = Array.isArray, Hs = Array.prototype.indexOf, dr = Array.prototype.includes, bn = Array.from, la = Object.defineProperty, ht = Object.getOwnPropertyDescriptor, Ll = Object.prototype, Js = Array.prototype, Us = Object.getPrototypeOf, Bn = Object.isExtensible, Ws = Object.prototype.hasOwnProperty;
const Ys = () => {
};
function Ks(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Qs() {
  var e, t, r = new Promise((n, l) => {
    e = n, t = l;
  });
  return { promise: r, resolve: e, reject: t };
}
const B = 2, Ht = 4, Zs = 1 << 24, Ye = 16, Oe = 32, Pe = 64, aa = 128, nn = 256, Re = 512, le = 2048, xe = 4096, ge = 8192, ve = 16384, Rt = 32768, ln = 1 << 25, ir = 65536, Vn = 1 << 17, Lr = 1 << 19, fe = 1 << 28, Xs = 1 << 20, Tr = 1 << 21, or = 1 << 22, Le = 1 << 23, $s = 1 << 27, ze = 1 << 26, kr = Symbol("$state"), sa = Symbol("component"), Yr = Symbol("attributes"), Gn = Symbol("class"), Hn = Symbol("style"), mr = Symbol("text"), Kr = Symbol("form reset"), Fu = Symbol("hmr anchor"), ei = 1, ti = 2, ri = 16, ni = 1, ia = {}, be = Symbol("uninitialized"), li = "http://www.w3.org/1999/xhtml";
function ai(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function si(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ii(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function oa(e) {
  return e === this.v;
}
function oi(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ua(e) {
  return !oi(e, this.v);
}
function ui(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function fi(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function vi(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function di(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ci(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function _i(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function fa(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function hi(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function pi(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function bi(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function gi(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let ur = !1;
let cl = !1, Lt = [];
function va() {
  var e = Lt;
  Lt = [], Ks(e);
}
function da(e) {
  if (Lt.length === 0 && !qr) {
    var t = Lt;
    queueMicrotask(() => {
      t === Lt && va();
    });
  }
  Lt.push(e);
}
function mi() {
  for (; Lt.length > 0; )
    va();
}
const wi = -6145;
function ke(e, t) {
  e.f = e.f & wi | t;
}
function zr(e) {
  (e.f & Re) !== 0 || e.edges === null ? ke(e, 0) : ke(e, xe);
}
let Se = null;
function an(e) {
  Se = e;
}
function _l(e, t = !1, r) {
  Se = {
    p: Se,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      H
    ),
    l: null
  };
}
function hl(e) {
  var t = (
    /** @type {ComponentContext} */
    Se
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r)
      Da(n);
  }
  return t.i = !0, Se = t.p, ca(e);
}
function ca(e = {}) {
  return la(e, sa, { value: !0 }), e;
}
function _a() {
  return !0;
}
let ha = null;
function yi(e, t, r, n) {
  var l = t.map(pl);
  {
    n(l);
    return;
  }
}
function xi(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function pl(e) {
  var t = B | le;
  return H !== null && (H.f |= Lr), {
    ctx: Se,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: oa,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: (
      /** @type {V} */
      be
    ),
    wv: 0,
    parent: H,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function Jn(e) {
  const t = /* @__PURE__ */ pl(e);
  return Wa(t), t;
}
// @__NO_SIDE_EFFECTS__
function ki(e) {
  const t = /* @__PURE__ */ pl(e);
  return t.equals = ua, t;
}
function qi(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Ke(
        /** @type {Effect} */
        t[r]
      );
  }
}
function bl(e) {
  var t = H, r = e.parent;
  if (!ft && r !== null && e.v !== be && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ve | ge)) !== 0)
    return ai(), zr(e), e.v;
  Ot(r);
  try {
    return qi(e), es(e);
  } finally {
    Ot(t);
  }
}
function sn(e) {
  if (Tl(e)) {
    var t = ee == null ? void 0 : ee.records, r = t == null ? void 0 : t.get(e), n = r === void 0 ? null : Xa(e);
    if (r !== void 0 && tl(r.deps, r.dv, n)) {
      if (Wt(n)) return;
      t.delete(e), rs(e, r);
    } else
      bl(e);
  }
}
function Ei(e) {
  var t;
  if (e.effects !== null)
    for (const r of e.effects)
      (r.teardown || (r.f & $s) !== 0) && ((t = r.teardown) == null || t.call(r), r.fn !== null && (r.teardown = Ys), Nl(r), xl(r));
}
function pa(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Rr(t);
}
let Jt = null, Qt = null, z = null, Jr = null, D = null;
function Un(e) {
  D = e;
}
function on(e) {
  var t = D = {
    reverted_values: new Map(D == null ? void 0 : D.reverted_values),
    derived_cache: null,
    parent: D
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function gl(e, t) {
  var a;
  for (var r = D; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var l = n.get(e);
      if (l === void 0 || l.v === wr(e)) continue;
      n.set(t, {
        v: t.v,
        wv: Ml(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), (a = r.derived_cache) == null || a.clear();
  }
}
let de = null;
function wr(e) {
  return e.v;
}
let ee = null, Wn = null;
var Si = /* @__PURE__ */ new Set();
let qr = !1, Er = null, Qr = null;
var zl = 0, Zr = 0;
function ml() {
  return ++Zr;
}
let Mi = 1, Rn = null, Ti = 0;
const Yn = [], un = [];
function Ni(e) {
  for (let t = un.length - 1; t >= 0; t--)
    e.wv >= un[t] && Yn[t].push(e);
}
var Or, Cr, St, lt, er, He, qe, pt, bt, ul, fl, x, ba, Xr, ga, ma, wa, Ai, ya, xa, ka, Kn, $r, _t, Pi, Qn, en, Zn, Ri, yr;
const hn = class hn {
  constructor() {
    C(this, x);
    ie(this, "id", Mi++);
    /** True as soon as `#process` was called */
    ie(this, "started", !1);
    ie(this, "linked", !0);
    /** @type {Batch | null} */
    ie(this, "prev", null);
    /** @type {Batch | null} */
    ie(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>> | null} */
    ie(this, "async_deriveds", null);
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    ie(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    ie(this, "previous", /* @__PURE__ */ new Map());
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    ie(this, "records", null);
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    ie(this, "folded", []);
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    C(this, Or, null);
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    C(this, Cr, null);
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number> | null}
     */
    C(this, St, null);
    /**
     * Effects whose async work settled, waiting to be removed from `#pending`
     * when this batch starts processing (so another batch flushing first doesn't
     * treat this batch's boundary work as rendered before it flushes)
     * @type {Effect[]}
     */
    C(this, lt, []);
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    C(this, er, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number> | null}
     */
    C(this, He, null);
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * stamps ancestor branches/roots with the pass's `traversal_version` (see `#resolve`) —
     * is deferred until the batch is processed.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    C(this, qe, []);
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect> | null}
     */
    C(this, pt, null);
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect> | null}
     */
    C(this, bt, null);
    ie(this, "is_fork", !1);
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    ie(this, "merged", null);
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch> | null}
     */
    ie(this, "merge_requests", null);
    C(this, ul, !1);
    C(this, fl, !1);
    Qt === null ? Jt = Qt = this : (Qt.next = this, this.prev = Qt), Qt = this;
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
      if (E(this, x, Xr).call(this, r)) return !0;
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
    (d(this, pt) ?? re(this, pt, /* @__PURE__ */ new Set())).add(t), (r = d(this, bt)) == null || r.delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    var r, n;
    ((r = d(this, pt)) != null && r.delete(t) || !((n = d(this, bt)) != null && n.has(t)) && ((t.f & fe) !== 0 || ur)) && this.revalidate_branch(t), (d(this, bt) ?? re(this, bt, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * Sync mode only (remove once non-async mode is removed)
   */
  get has_skipped_branches() {
    return d(this, pt) !== null && d(this, pt).size > 0;
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    (d(this, bt) ?? re(this, bt, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & (ve | ge)) === 0 && !E(this, x, Xr).call(this, r) && ((n & (Oe | Pe | Vn)) === 0 && r.fn !== null && this.schedule(r, xe), this.revalidate_branch(r));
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
  capture(t, r, n, l = !1, a = null) {
    var f;
    var s = this.previous.get(t), i = Li(this, t);
    s === void 0 && (s = i == null ? void 0 : i.previous.get(t), s === void 0 && (t.v !== be || (t.f & (B | or)) === 0) && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Le) !== 0,
      assigned: (t.f & ze) !== 0
    }), s !== void 0 && this.previous.set(t, s)), ft ? gl(t) : s !== void 0 && (D == null || D.reverted_values.set(t, s), (f = D == null ? void 0 : D.derived_cache) == null || f.clear());
    var _ = {
      v: r,
      wv: n ? t.wv : Ml(),
      e: l,
      // a write to a derived is an assignment
      assigned: (t.f & B) !== 0,
      async: (t.f & or) !== 0
    };
    this.current.set(t, _), Ur && (Et ?? (Et = /* @__PURE__ */ new Set())).add(t), n && Sl(), !this.is_fork && i !== null && i.previous.set(t, _), !this.is_fork && !n && i === null && zi(t, _), n || (Zr++, this.mark(t, le, a));
  }
  deactivate() {
    z = Jr = ee = null;
  }
  flush() {
    var t = on(this.previous);
    try {
      E(this, x, ma).call(this), ur && Si.size > 0;
    } finally {
      zl = 0, Wn = null, Er = null, Qr = null, D = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    E(this, x, Qn).call(this, d(this, Cr)), E(this, x, yr).call(this), (t = d(this, er)) == null || t.resolve();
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
    (d(this, Or) ?? re(this, Or, /* @__PURE__ */ new Map())).set(
      t,
      Ie != null && Ie.size ? Ie : null
    );
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    (d(this, Cr) ?? re(this, Cr, /* @__PURE__ */ new Map())).set(
      t,
      Ie != null && Ie.size ? Ie : null
    );
  }
  settled() {
    return (d(this, er) ?? re(this, er, Qs())).promise;
  }
  static ensure() {
    if (z === null) {
      const t = z = new hn();
      Jr === null && !qr && da(() => {
        t.started || t.flush();
      });
    }
    return z;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    z = this, ee = this, Rn !== this.id && (Rn = null);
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
    return ee === this ? t() : Bi(() => (this.activate(), t()));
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
    var l = t.reactions;
    if (l !== null)
      for (var a = l.length, s = 0; s < a; s++) {
        var i = l[s], _ = i.f, f = (_ & le) === 0;
        if ((_ & B) !== 0) {
          f && ke(i, r);
          var u = (
            /** @type {Derived} */
            i
          );
          u.mv !== Zr && (u.mv = Zr, this.mark(u, xe, n));
        } else if (f) {
          var v = (
            /** @type {Effect} */
            i
          );
          (_ & Ye) !== 0 && Ae !== null && (ke(v, r), Ae.add(v)), n !== null ? (ke(v, r), n.push(v)) : this.schedule(v, r);
        }
      }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed.
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(t, r) {
    if (Wn = t, Jr === this || !this.started && !this.is_fork && t === L) {
      E(this, x, en).call(this, t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && ee === null) {
      E(this, x, en).call(this, t, r);
      return;
    }
    (t.f & Tr) === 0 && (r = xe), E(this, x, $r).call(this, t, r);
  }
};
Or = new WeakMap(), Cr = new WeakMap(), St = new WeakMap(), lt = new WeakMap(), er = new WeakMap(), He = new WeakMap(), qe = new WeakMap(), pt = new WeakMap(), bt = new WeakMap(), ul = new WeakMap(), fl = new WeakMap(), x = new WeakSet(), ba = function() {
  return !1;
}, /**
 * Whether `effect` is a branch that this batch skips, that only exists offscreen for other batches,
 * or that a batch whose writes are part of this batch's view skips (unless this batch selected it)
 * @param {Effect} effect
 */
Xr = function(t) {
  var l, a, s, i;
  if ((l = d(this, pt)) != null && l.has(t)) return !0;
  if ((a = d(this, bt)) != null && a.has(t)) return !1;
  if ((t.f & fe) !== 0) return !0;
  for (var r = this.folded.length - 1; r >= 0; r--) {
    var n = this.folded[r];
    if ((s = d(n, pt)) != null && s.has(t)) return !0;
    if ((i = d(n, bt)) != null && i.has(t)) return !1;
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
ga = function(t) {
  var r = [];
  for (const s of d(this, qe))
    if (!((s.f & (ve | ge)) !== 0 || (s.f & (le | xe)) === 0)) {
      for (var n = s, l = !1; n.parent !== null; ) {
        n = n.parent;
        var a = n.f;
        if ((a & (Pe | Oe)) !== 0) {
          if (n.wv === t) {
            l = !0;
            break;
          }
          n.wv = t;
        }
      }
      l || r.push(n);
    }
  return re(this, qe, []), r;
}, ma = function() {
  var r;
  for (var t = this; t !== null; )
    t = E(r = t, x, wa).call(r);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
wa = function() {
  var k, y, R, W, Y, $;
  if (z = Jr = this, d(this, St) !== null && d(this, lt).length > 0) {
    for (const N of d(this, lt)) {
      var t = d(this, St).get(N) ?? 0;
      t <= 1 ? d(this, St).delete(N) : d(this, St).set(N, t - 1);
    }
    d(this, lt).length = 0;
  }
  if ((k = D == null ? void 0 : D.derived_cache) == null || k.clear(), this.started = !0, Rn = this.id, d(this, He) !== null) {
    for (const [N, V] of d(this, He)) E(this, x, en).call(this, N, V);
    d(this, He).clear();
  }
  this.activate();
  for (var r = Er = [], n = [], l = Qr = []; d(this, qe).length > 0; ) {
    zl++ > 1e3 && (E(this, x, yr).call(this), Ii());
    var a = ++Ti, s = E(this, x, ga).call(this, a);
    Yn.push(s), un.push(a);
    try {
      for (let N = 0; N < s.length; N++) {
        var i = s[N];
        (i.f & ve) === 0 && E(this, x, ya).call(this, i, r, n, a);
      }
    } catch (N) {
      const V = E(this, x, ba).call(this);
      if (V)
        E(this, x, _t).call(this, n), E(this, x, _t).call(this, r), E(this, x, _t).call(this, d(this, qe)), E(this, x, _t).call(this, l);
      else {
        for (const K of d(this, qe))
          ke(K, 0);
        for (const K of l)
          ke(K, 0);
      }
      re(this, qe, []);
      for (const K of s)
        qa(K);
      throw V || this.discard(), N;
    } finally {
      Yn.pop(), un.pop();
    }
    if (d(this, qe).length > 0) {
      for (const N of n) d(this, qe).push(N);
      for (const N of r) d(this, qe).push(N);
      n.length = 0, r.length = 0;
    }
  }
  if (z = null, l.length > 0) {
    var _ = hn.ensure();
    for (const N of l)
      (N.f & (le | xe)) !== 0 && _.schedule(N, xe);
  }
  if (Er = null, Qr = null, this.merge_requests !== null && this.merge_requests.size > 0) {
    const N = Array.from(this.merge_requests, xi).filter((V) => V !== this && V.linked && !V.is_fork).sort((V, K) => V.id - K.id);
    if (this.merge_requests.clear(), N.length > 0) {
      E(this, x, _t).call(this, n), E(this, x, _t).call(this, r);
      for (var f = this, u = N.length; u--; ) {
        var v = N[u];
        v !== f && (E(y = v, x, Kn).call(y, f), f = v);
      }
      return f;
    }
  }
  const b = E(this, x, xa).call(this);
  if (b)
    return E(this, x, _t).call(this, n), E(this, x, _t).call(this, r), E(R = b, x, Kn).call(R, this), b;
  E(this, x, Zn).call(this, !0), E(this, x, Qn).call(this, d(this, Or));
  var m = Ur, c = Et;
  try {
    Ur = !0;
    var S = jl(n);
    jl(r, S);
  } finally {
    Ur = m, Et = c;
  }
  (W = d(this, er)) == null || W.resolve();
  var T = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    z
  );
  if (!((Y = d(this, St)) != null && Y.size) && (d(this, qe).length === 0 || T !== null) && E(this, x, yr).call(this), T !== null && D !== null)
    for (const [N, V] of D.reverted_values)
      (($ = T.previous.get(N)) == null ? void 0 : $.wv) !== V.wv && D.reverted_values.delete(N);
  return T;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
Ai = function(t) {
}, /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {Effect[]} effects
 * @param {Effect[]} render_effects
 * @param {number} version
 */
ya = function(t, r, n, l) {
  t.wv = l - 1;
  for (var a = t.first; a !== null; ) {
    var s = a.f, i = (s & (Oe | Pe)) !== 0, _ = i && a.wv < l, f = _ || (s & (ge | Vn)) !== 0 || E(this, x, Xr).call(this, a);
    if (!f && a.fn !== null) {
      i ? (s & Pe) !== 0 && (a.wv = l - 1) : (s & Ht) !== 0 ? r.push(a) : (s & Xs) !== 0 ? n.push(a) : Tl(a) && Rr(a);
      var u = a.first;
      if (u !== null) {
        a = u;
        continue;
      }
    }
    for (; a !== null; ) {
      var v = a.next;
      if (v !== null) {
        a = v;
        break;
      }
      a = a.parent;
    }
  }
}, xa = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && E(this, x, ka).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
ka = function(t) {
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
Kn = function(t) {
  var n, l, a;
  if (t.merge_requests !== null) {
    for (const s of t.merge_requests) (this.merge_requests ?? (this.merge_requests = /* @__PURE__ */ new Set())).add(s);
    t.merge_requests.clear();
  }
  for (const [s, i] of t.current) {
    if (!this.previous.has(s)) {
      const _ = t.previous.get(s);
      _ && this.previous.set(s, _);
    }
    this.current.set(s, i);
  }
  for (const [s, i] of t.records ?? [])
    (s.f & Ye) === 0 && ((n = this.records) == null || n.get(s), (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(s, i), (l = t.records) == null || l.delete(s));
  if (d(t, lt).length > 0) {
    for (const s of d(t, lt))
      d(this, lt).push(s);
    d(t, lt).length = 0;
  }
  if (d(t, He) !== null) {
    for (const [s, i] of d(t, He))
      E(this, x, $r).call(this, s, i);
    d(t, He).clear();
  }
  const r = () => t.discard();
  this.oncommit(r), this.ondiscard(r), t.merged = this, E(a = t, x, yr).call(a);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
$r = function(t, r) {
  var n;
  (r === le || ((n = d(this, He)) == null ? void 0 : n.get(t)) !== le) && (d(this, He) ?? re(this, He, /* @__PURE__ */ new Map())).set(t, r);
}, /**
 * @param {Effect[]} effects
 */
_t = function(t) {
  for (var r = 0; r < t.length; r += 1) {
    var n = t[r], l = n.f & (le | xe);
    l !== 0 && (E(this, x, $r).call(this, n, n.dv === null ? xe : l), ke(n, 0));
  }
}, Pi = function() {
}, /**
 * Runs the commit/discard callbacks.
 * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
 * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
 * run's view, like they would have during the run: of the values that the current teardown context
 * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
 * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
 * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null} callbacks
 */
Qn = function(t) {
  t === null || t.size === 0 || (Gt(() => {
    for (const [n, l] of t) {
      if (l === null) {
        n(this);
        continue;
      }
      var r = on();
      for (const [a, s] of l)
        r.reverted_values.has(a) && r.reverted_values.set(a, s);
      try {
        n(this);
      } finally {
        D = r.parent;
      }
    }
  }), t.clear());
}, /**
 * @param {Effect} effect
 * @param {number} status
 */
en = function(t, r) {
  (t.f & le) === 0 && ke(t, r), d(this, qe).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
Zn = function(t = !1) {
  var r = this.records;
  if (r !== null) {
    this.records = null;
    for (const [l, a] of r)
      if ((l.f & (B | ve)) === 0) {
        var n = !1;
        t && !n && rs(l, a), qo(l);
      }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
Ri = function() {
}, yr = function() {
  if (this.linked) {
    var t = this.prev, r = this.next;
    t === null ? Jt = r : t.next = r, r === null ? Qt = t : r.prev = t, this.linked = !1, E(this, x, Zn).call(this);
  }
};
let gt = hn, Oi = null;
function Ci(e) {
  return Di(e);
}
function Di(e) {
  var t = qr, r = ee !== z ? ee : null;
  qr = !0;
  try {
    for (var n; ; ) {
      if (mi(), z === null)
        return (
          /** @type {T} */
          n
        );
      z.flush();
    }
  } finally {
    qr = t, ee = r;
  }
}
function Ii() {
  try {
    _i();
  } catch (e) {
    mn(e, Wn);
  }
}
var Ur = !1, Et = null;
let Ae = null, Ie = null;
function Fi(e) {
  if ((e.f & (Ht | Rt)) !== Ht) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function jl(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var l = e[n++];
    if ((l.f & (ve | ge)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !(z != null && z.is_skipped(l)) && !Fi(l) && Tl(l)) {
      Ae = /* @__PURE__ */ new Set();
      var a = Pr;
      if (Rr(l), l.edges === null && l.first === null && l.nodes === null && l.teardown === null && l.ac === null && wn(l), (Ae == null ? void 0 : Ae.size) > 0) {
        var s = D;
        t !== null && on(t);
        var i = Ie;
        Ie = new Map(t);
        try {
          for (const f of Ae) {
            if ((f.f & (ve | ge)) !== 0 || z != null && z.is_skipped(f)) continue;
            const u = [f];
            let v = f.parent;
            for (; v !== null; )
              Ae.has(v) && (Ae.delete(v), u.push(v)), v = v.parent;
            for (let b = u.length - 1; b >= 0; b--) {
              const m = u[b];
              (m.f & (ve | ge)) !== 0 || z != null && z.is_skipped(m) || Rr(m);
            }
          }
        } finally {
          Ie = i, Ae == null || Ae.clear(), D = s;
        }
      }
      if (Pr !== a && z !== null && Et !== null)
        for (const f of Et) {
          var _ = z.current.get(f);
          _ !== void 0 && _.wv > a && (t ?? (t = /* @__PURE__ */ new Map())).set(f, _);
        }
    }
    Et == null || Et.clear();
  }
  return Ae = null, t;
}
function Li(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); )
    r = r.next;
  return r;
}
function zi(e, t) {
  Sl(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Le : e.f & ~Le, (e.f & B) !== 0 && (e.f |= ze, zr(
    /** @type {Derived} */
    e
  ));
}
let ji = !1;
function Bi(e) {
  var t = ee;
  ee = null;
  try {
    return e();
  } finally {
    ee = t;
  }
}
function qa(e, t) {
  ke(e, 0);
  for (var r = e.first; r !== null; )
    qa(r), r = r.next;
}
function fn(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: oa,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function F(e, t) {
  const r = fn(e);
  return Wa(r), r;
}
// @__NO_SIDE_EFFECTS__
function Vi(e, t = !1, r = !0) {
  const n = fn(e);
  return t || (n.equals = ua), n;
}
function tn(e) {
  if (L !== null) {
    var t = L.f;
    ((t & Vn) !== 0 || !it && (t & (B | Ye | or)) !== 0) && _a() && (ot === null || !ot.has(e)) && bi();
  }
}
function q(e, t) {
  return tn(e), kt(e, t);
}
function kt(e, t) {
  return Xn(e, t, Qr);
}
function Xn(e, t, r = null) {
  var n = e.equals(t) && (e.f & Le) === 0, l = de == null ? void 0 : de.get(e);
  if (!n || l !== void 0) {
    var a = gt.ensure();
    (e.f & (B | le | ze)) === (B | le) && bl(
      /** @type {Derived} */
      e
    ), a.capture(e, t, n, !1, r), H !== null && (H.f & (le | xe | Oe | Pe)) === 0 && bo(e);
  } else ft && gl(e);
  return t;
}
function Bl(e) {
  kt(e, e.v + 1);
}
function Vl(e) {
  var t = ft && e.wv <= yn ? D == null ? void 0 : D.reverted_values.get(e) : void 0;
  return (t ?? (de == null ? void 0 : de.get(e)) ?? e).v;
}
function X(e) {
  if (typeof e != "object" || e === null || kr in e || sa in e)
    return e;
  const t = Us(e);
  if (t !== Ll && t !== Js)
    return e;
  var r = /* @__PURE__ */ new Map(), n = vr(e), l = /* @__PURE__ */ F(0), a = Vt, s = (f) => {
    if (Vt === a)
      return f();
    var u = L, v = Vt;
    ut(null), Jl(a);
    var b = f();
    return ut(u), Jl(v), b;
  }, i = (
    /** @type {any} */
    e
  );
  n && r.set("length", /* @__PURE__ */ F(
    /** @type {any[]} */
    e.length
  ));
  var _ = (f, u) => s(() => {
    var v = u != null && u.writable ? u.value : be, b = /* @__PURE__ */ F(v);
    try {
      b.v = X(v);
    } catch {
    }
    return b;
  });
  return new Proxy(i, {
    defineProperty(f, u, v) {
      (!("value" in v) || v.configurable === !1 || v.enumerable === !1 || v.writable === !1) && hi(), tn(l);
      var b = r.get(u);
      return b === void 0 ? s(() => {
        var m = /* @__PURE__ */ F(v.value);
        return r.set(u, m), m;
      }) : kt(b, X(v.value)), !0;
    },
    deleteProperty(f, u) {
      tn(l);
      var v = r.get(u);
      if (v === void 0) {
        var b = ht(f, u);
        if (b === void 0) return !0;
        v = _(u, b), r.set(u, v);
      } else if (wr(v) === be)
        return ft && gl(v, l), !0;
      return kt(v, be), Bl(l), !0;
    },
    get(f, u, v) {
      if (u === kr)
        return e;
      var b = r.get(u);
      if (b === void 0) {
        var m = u in f, c = m ? ht(f, u) : void 0;
        (!m || c != null && c.writable || !c && L !== null) && (b = s(() => {
          var T = c ? X(f[u]) : be, k = /* @__PURE__ */ F(T);
          return k;
        }), r.set(u, b));
      }
      if (b !== void 0) {
        var S = o(b);
        return S !== be ? S : Reflect.get(
          t,
          u,
          v
        );
      }
      return Reflect.get(f, u, v);
    },
    getOwnPropertyDescriptor(f, u) {
      var c;
      (c = this.has) == null || c.call(this, f, u);
      var v = Reflect.getOwnPropertyDescriptor(f, u), b = r.get(u);
      if (b === void 0 && v === void 0 && L !== null && (b = _(u, v), r.set(u, b)), b !== void 0) {
        var m = o(b);
        if (m === be)
          return;
        if (v && "value" in v)
          v.value = m;
        else
          return {
            enumerable: !0,
            configurable: !0,
            value: m,
            writable: !0
          };
      }
      return v;
    },
    has(f, u) {
      var c;
      if (u === kr)
        return !0;
      var v = r.get(u), b = v === void 0 && Reflect.has(f, u);
      if (v !== void 0 || (H !== null || L !== null) && (!b || (c = ht(f, u)) != null && c.writable)) {
        v === void 0 && (v = s(() => {
          var S = b ? X(f[u]) : be, T = /* @__PURE__ */ F(S);
          return T;
        }), r.set(u, v));
        var m = o(v);
        return m !== be || u in t;
      }
      return b;
    },
    set(f, u, v, b) {
      tn(l);
      var m = r.get(u), c = ht(f, u), S = m === void 0 ? c !== void 0 : wr(m) !== be;
      if (!S && c === void 0 && u in f) {
        var T = ht(t, u) ?? ht(Ll, u);
        if (!(T != null && T.writable) || !Bn(f)) return !0;
      }
      if (n && u === "length")
        for (var k = v; k < wr(
          /** @type {Source<number>} */
          m
        ); k += 1) {
          var y = r.get(k + "");
          y === void 0 && k in f && (y = _(k + "", ht(f, k)), r.set(k + "", y)), y !== void 0 && kt(y, be);
        }
      if (m === void 0)
        (!S || c != null && c.writable) && (m = _(u, c), kt(m, X(v)), r.set(u, m));
      else {
        var R = s(() => X(v));
        kt(m, R);
      }
      if (c != null && c.set && c.set.call(b, v), !S) {
        if (n && typeof u == "string" && Gi(u)) {
          var W = (
            /** @type {Source<number>} */
            r.get("length")
          ), Y = Number(u);
          Y >= wr(W) && kt(W, Y + 1);
        }
        Bl(l);
      }
      return !0;
    },
    ownKeys(f) {
      o(l);
      var u = Reflect.ownKeys(f).filter((m) => {
        var c = r.get(m);
        return c === void 0 || Vl(c) !== be;
      });
      for (var [v, b] of r)
        Vl(b) !== be && !Ws.call(f, v) && u.push(v);
      return u;
    },
    setPrototypeOf() {
      pi();
    }
  });
}
function Gi(e) {
  var t = +e >>> 0;
  return t !== 4294967295 && String(t) === e;
}
function vn(e) {
  try {
    if (e !== null && typeof e == "object" && kr in e)
      return e[kr];
  } catch {
  }
  return e;
}
function Ea(e, t) {
  return Object.is(vn(e), vn(t));
}
var Gl, Sa = fa, Ma = fa;
function Hi() {
  if (Gl === void 0) {
    Gl = window;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Sa = ht(t, "firstChild").get, Ma = ht(t, "nextSibling").get, Bn(e) && (e[Gn] = void 0, e[Yr] = null, e[Hn] = void 0, e.__e = void 0), Bn(r) && (r[mr] = void 0);
  }
}
function Ji(e) {
  return document.createTextNode(e);
}
function Nr() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Ar(e) {
  return (
    /** @type {TemplateNode | null} */
    Sa.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function jr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ma.call(e)
  );
}
function w(e, t) {
  return /* @__PURE__ */ Ar(e);
}
function On(e, t = !1) {
  {
    var r = /* @__PURE__ */ Ar(e);
    return Yi(r) && Oa(r) === "" ? /* @__PURE__ */ jr(r) : r;
  }
}
function te(e, t = !1) {
  return /* @__PURE__ */ Ar(e);
}
function p(e, t = 1, r = !1) {
  let n = e;
  for (; t--; )
    n = /** @type {TemplateNode} */
    /* @__PURE__ */ jr(n);
  return n;
}
function Ui(e) {
  e.textContent = "";
}
function Ta() {
  if (Ie === null) return !1;
  var e = (
    /** @type {Effect} */
    H.f
  );
  return (e & Rt) !== 0;
}
function Na(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function $n() {
  return document.createDocumentFragment();
}
function Wi(e, t, r = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function Yi(e) {
  return e instanceof Comment;
}
function Ki(e) {
  return e.nodeName;
}
function Aa(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function Pa(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function Ut(e, t) {
  return e.appendChild(t);
}
function gn(e, t) {
  e.before(t);
}
function Ra(e) {
  e.remove();
}
function Qi(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function Zi(e, t) {
  e.textContent = t;
}
function Xi(e, t) {
  e.nodeValue = t;
}
function Oa(e) {
  return e.nodeValue;
}
function wl(e, t) {
  e.removeAttribute(t);
}
function $i(e, t) {
  return e.hasAttribute(t);
}
function eo(e, t) {
  e.innerHTML = t;
}
function to(e, t) {
  return document.importNode(e, t);
}
function ro(e, t) {
  e.style.cssText = t;
}
function no(e) {
  var t = H;
  if (t === null)
    return e;
  if ((t.f & Rt) === 0 && (t.f & Ht) === 0)
    throw e;
  mn(e, t);
}
function mn(e, t) {
  if (e === ia)
    throw e;
  if (!(t !== null && (t.f & ve) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & aa) !== 0 && (t.f & (ve | ln)) === 0) {
        if ((t.f & Rt) === 0)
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
function lo(e) {
  H === null && (L === null && ci(), di()), ft && vi();
}
function ao(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Ct(e, t) {
  var r = H;
  r !== null && (r.f & ge) !== 0 && (e |= ge);
  var n = {
    ctx: Se,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | le | Re,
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
    r: ha
  }, l = n;
  if ((e & Ht) !== 0)
    Er !== null ? Er.push(n) : gt.ensure().schedule(n, le);
  else if (t !== null) {
    try {
      Rr(n);
    } catch (s) {
      throw Ke(n), s;
    }
    l.edges === null && l.teardown === null && l.nodes === null && l.first === l.last && // either `null`, or a singular child
    (l.f & Lr) === 0 && (l = l.first, (e & Ye) !== 0 && (e & ir) !== 0 && l !== null && (l.f |= ir));
  }
  if (l !== null && (l.parent = r, r !== null && ao(l, r), L !== null && (L.f & B) !== 0 && (e & Pe) === 0)) {
    var a = (
      /** @type {Derived} */
      L
    );
    (a.effects ?? (a.effects = [])).push(l);
  }
  return n;
}
function so() {
  return L !== null && !it;
}
function io(e) {
  const t = Ct(0, null);
  return ke(t, 0), t.teardown = e, t;
}
function Ca(e) {
  lo();
  var t = (
    /** @type {Effect} */
    H.f
  ), r = !L && (t & Oe) !== 0 && Se !== null && !Se.i;
  if (r) {
    var n = (
      /** @type {ComponentContext} */
      Se
    );
    (n.e ?? (n.e = [])).push(e);
  } else
    return Da(e);
}
function Da(e) {
  return Ct(Ht, e);
}
function oo(e) {
  gt.ensure();
  const t = Ct(Pe | Lr, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? fr(t, () => {
      Ke(t), n(void 0);
    }) : (Ke(t), n(void 0));
  });
}
function Ia(e) {
  return Ct(Ht, e);
}
function Fa(e, t = 0) {
  return Ct(t, e);
}
function G(e, t = [], r = [], n = []) {
  yi(n, t, r, (l) => {
    Ct(0, () => {
      e(...l.map(o));
    });
  });
}
function yl(e, t = 0) {
  var r = Ct(Ye | t, e);
  return r;
}
function Nt(e) {
  return Ct(Oe | Lr, e);
}
function La(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = ft, n = yn, l = D, a = L;
    Hl(!0), ut(null);
    try {
      t.call(null);
    } catch (s) {
      mn(s, e.parent);
    } finally {
      Hl(r, n), Un(l), ut(a);
    }
  }
}
function xl(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    var l = n.next;
    (n.f & Pe) !== 0 ? (r !== null && wn(n), za(n)) : Ke(n, t), n = l;
  }
}
function uo(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Pe) !== 0 ? (wn(t), za(t)) : (t.f & Oe) === 0 && Ke(t), t = r;
  }
}
function za(e) {
  e.parent = e.prev = e.next = null, Ni(e);
}
function Ke(e, t = !0) {
  var r = !1;
  try {
    t && e.nodes !== null && e.nodes.end !== null && (fo(
      e.nodes.start,
      /** @type {TemplateNode} */
      e.nodes.end
    ), r = !0), e.f |= ln, xl(e, t && !r), Nl(e);
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const a of n)
        a.stop();
    La(e);
  } finally {
  }
  e.f ^= ln, e.f |= ve;
  var l = e.parent;
  l !== null && l.first !== null && wn(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function fo(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ jr(e);
    Ra(
      /** @type {ChildNode} */
      e
    ), e = r;
  }
}
function wn(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r)), e.prev = e.next = null;
}
function fr(e, t, r = !0) {
  var n = [];
  e.f |= nn, ja(e, n, !0);
  var l = () => {
    r && Ke(e), t && t();
  }, a = n.length;
  if (a > 0) {
    var s = D, i = () => {
      var u;
      if (!--a) {
        var f = D;
        try {
          s && ((u = s.derived_cache) == null || u.clear(), Un(s)), l();
        } finally {
          s && Un(f);
        }
      }
    };
    for (var _ of n)
      _.out(i);
  } else
    l();
}
function ja(e, t, r) {
  if ((e.f & ge) === 0) {
    e.f ^= ge;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const i of n)
        (i.is_global || r) && t.push(i);
    for (var l = e.first; l !== null; ) {
      var a = l.next;
      if ((l.f & (Pe | fe)) === 0) {
        var s = (l.f & ir) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (l.f & Oe) !== 0 && (e.f & Ye) !== 0;
        ja(l, t, s ? r : !1);
      }
      l = a;
    }
  }
}
function At(e) {
  if ((e.f & (nn | ge)) !== 0) {
    var t = (e.f & fe) === 0;
    t && (e.f &= ~nn), Ba(e, !0, t);
  }
}
function Ba(e, t, r) {
  e.f &= ~ge;
  var n = ur;
  ((e.f & (le | xe)) !== 0 || n) && gt.ensure().schedule(e, xe);
  for (var l = e.first; l !== null; ) {
    var a = l.next, s = (l.f & ir) !== 0 || (l.f & Oe) !== 0;
    (l.f & (nn | Pe | fe)) === 0 && Ba(l, s ? t : !1, r), l = a;
  }
  var i = e.nodes && e.nodes.t;
  if (r && i !== null)
    for (const _ of i)
      (_.is_global || t) && _.in();
}
function Va(e, t) {
  if (e.nodes)
    try {
      for (var r = e.nodes.start, n = e.nodes.end; r !== null; ) {
        var l = r === n ? null : /* @__PURE__ */ jr(r);
        Ut(t, r), r = l;
      }
    } finally {
    }
}
const Ga = /* @__PURE__ */ new Set(), el = /* @__PURE__ */ new Set();
let dn = null;
function vo(e) {
  dn === null && (dn = e, Node.prototype.addEventListener.call(document, "reset", e, !0), kl(["reset"]));
}
function kl(e) {
  for (var t = 0; t < e.length; t++)
    Ga.add(e[t]);
  for (var r of el)
    r(e);
}
const Cn = /* @__PURE__ */ new WeakSet();
function co() {
  vo(Ha);
}
function _o(e) {
  var t = Node.prototype.getRootNode.call(e);
  t !== document && Node.prototype.addEventListener.call(t, "reset", Ha, !0);
}
function Ha(e) {
  if (!(e.target instanceof HTMLFormElement) || Cn.has(e)) return;
  const t = e.target;
  Cn.add(e), Promise.resolve().then(function r() {
    var l;
    if (e.eventPhase !== Event.NONE) {
      setTimeout(r);
      return;
    }
    if (Cn.delete(e), !e.defaultPrevented) {
      var n = (
        /** @type {HTMLFormControlsCollection} */
        Reflect.get(HTMLFormElement.prototype, "elements", t)
      );
      for (const a of n)
        (l = a[Kr]) == null || l.call(a);
    }
  });
}
function ho(e) {
  var t = L, r = H;
  ut(null), Ot(null);
  try {
    return e();
  } finally {
    ut(t), Ot(r);
  }
}
function ql(e, t, r, n = r) {
  e.addEventListener(t, () => {
    _o(e), ho(r);
  });
  const l = (
    /** @type {any} */
    e[Kr]
  );
  l ? e[Kr] = () => {
    l(), n(!0);
  } : e[Kr] = () => n(!0), co();
}
function Ja(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || vn(r) === t) : e.includes(t);
}
function po(e, t) {
  if (vr(e) && t.some((s) => s !== null && typeof s == "object")) {
    var r = /* @__PURE__ */ new Map();
    for (var n of e) {
      var l = vn(n);
      l !== n && r.set(l, n);
    }
    for (var a = 0; a < t.length; a++)
      t[a] = r.get(t[a]) ?? t[a];
  }
  return X(t);
}
let ft = !1, yn = 0;
function Hl(e, t = Pr) {
  ft = e, yn = t;
}
let Ua = { v: void 0, wv: 0, e: !1, assigned: !1 }, L = null, rn = null, it = !1;
function ut(e) {
  L = e;
}
let H = null;
function Ot(e) {
  H = e;
}
let ot = null;
function Wa(e) {
  L !== null && ((L.f & Tr) !== 0 || (L.f & B) !== 0) && (ot ?? (ot = /* @__PURE__ */ new Set())).add(e);
}
let ae = null, Sr = null, nt = null;
function bo(e) {
  rn !== null && (nt ?? (nt = [])).push(e);
}
let Pr = 1;
const Ya = [];
let Fe = 1, Xt = 1;
function El() {
  return Xt - Fe - (ae === null ? 0 : ae.length);
}
let go = 0, Vt = 0;
function Jl(e) {
  Vt = e;
}
let Pt = 0, Mr = null, cn = 0;
function Sl() {
  (Pt !== 0 || de !== null) && (Mr == null || Mr.clear(), cn = ml());
}
function mo() {
  Pt = 0, Mr = null;
}
function Ml(e = !1) {
  return e || Sl(), ++Pr;
}
function Ka(e) {
  return (e.f & B) !== 0 && sn(
    /** @type {Derived} */
    e
  ), e.wv;
}
function tl(e, t, r = null) {
  if (e !== null) {
    Pt !== 0 && de !== null && (Pt += t.length, Pt > 1e5 && (Mr ?? (Mr = /* @__PURE__ */ new Map())));
    for (var n = 0; n < t.length; n++) {
      var l = Ka(e[n]);
      if (Wt(r)) return !0;
      if (l !== t[n]) return !1;
    }
  }
  return !0;
}
function Qa(e, t, r = null, n = null) {
  if (e !== null)
    for (var l = 0; l < e.length; l++) {
      if (Wt(r)) return !1;
      var a = e[l];
      if ((a.f & B) === 0) {
        if (Ka(a) > t) return !0;
        continue;
      }
      var s = (
        /** @type {Derived} */
        a
      );
      if (sn(
        /** @type {Derived} */
        a
      ), Wt(r)) return !1;
      if (s.wv > t) {
        var i = s === a ? (a.f & ze) !== 0 : !("dv" in s);
        if (i) return !0;
        if (n === null)
          n = /* @__PURE__ */ new Set();
        else if (n.has(s))
          continue;
        if (Qa(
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
function Za(e) {
  return (e.f & (Ye | or)) !== 0 && (ee == null ? void 0 : ee.get_record(e)) || e;
}
function Xa(e) {
  var t = (e.f & B) !== 0 ? (
    /** @type {Derived} */
    e.parent
  ) : (
    /** @type {Effect} */
    e
  );
  return Wt(t) ? null : t;
}
function Wt(e) {
  return e !== null && (e.f & ve) !== 0;
}
function Tl(e) {
  var t = e.f;
  if ((t & (le | xe)) === 0)
    return !1;
  if ((t & (le | ze)) === le) return !0;
  var r = Xa(e);
  if ((t & ze) !== 0) {
    if (Qa(e.deps, e.wv, r)) return !0;
  } else {
    var n = Za(e), l = n.deps, a = n.dv;
    if (a === null) return !0;
    if (Pt !== 0 && (t & (Re | B)) === B && de === null) {
      var s = (
        /** @type {Derived} */
        e
      ), i = cn;
      if (s.mv === i) return !1;
      if (!tl(l, a, r)) return !0;
      i === cn && !Wt(r) && (s.mv = i);
    } else if (!tl(l, a, r))
      return !0;
  }
  return Wt(r) || (t & Re) !== 0 && ke(e, 0), !1;
}
function $a(e, t, r, n = le) {
  var l = e.reactions;
  if (l !== null && !(ot !== null && ot.has(e)))
    for (var a = 0; a < l.length; a++) {
      var s = l[a];
      if ((s.f & B) !== 0) {
        var i = (
          /** @type {Derived} */
          s
        );
        if (i.mv === r) continue;
        i.mv = r, $a(i, t, r, xe);
      } else t === s && gt.ensure().schedule(t, n);
    }
}
let qt = null;
function wo(e) {
  return (e & or) === 0 && (e & (Ye | Rt)) !== (Ye | Rt) ? !1 : ee !== null && ee === z;
}
function es(e) {
  var t = ae, r = Fe, n = Sr, l = nt, a = L, s = rn, i = ot, _ = Se, f = it, u = Vt, v = e.f, b = e.deps;
  Fe = Xt, ae = /** @type {null | Value[]} */
  null, Sr = null, nt = null, L = (v & (Oe | Pe)) === 0 ? e : null, ot = null, rn = e, an(e.ctx), it = !1, Vt = ++go;
  var m = qt;
  qt = null;
  try {
    e.f |= Tr;
    var c = (
      /** @type {Function} */
      e.fn
    ), S = c();
    if (e.f |= Rt, Wl(e, v, S, !1), nt !== null && _a() && !it && // bail out if the effect didn't read anything
    Xt > Fe && (e.f & (B | xe | le)) === 0)
      for (var T = ml(), k = 0; k < /** @type {Source[]} */
      nt.length; k++)
        $a(
          nt[k],
          /** @type {Effect} */
          e,
          T
        );
    return nt !== null && a !== null && a === s && a !== e && (l === null ? l = nt : l.push(.../** @type {Source[]} */
    nt)), S;
  } catch (R) {
    var y = R;
    try {
      ji && v & B, y = no(R);
    } finally {
      Wl(e, v, y, y === R);
    }
    return y;
  } finally {
    qt == null || qt.signal, ae !== null && Ul(ae, ae.length), b !== null && Ul(b, El()), e.f ^= Tr, Xt = Fe, Fe = r, ae = t, Sr = n, nt = l, L = a, rn = s, ot = i, an(_), it = f, Vt = u, qt = m;
  }
}
function Ul(e, t) {
  if (Fe === 1)
    for (let r = 0; r < t; r++) e[r].rv = 0;
  else
    for (let r = t - 1; r >= 0; r--) e[r].rv = /** @type {number} */
    Ya.pop();
}
function Wl(e, t, r, n) {
  var l = e.deps, a = Xt - Fe, s = e.dv;
  if ((e.f & ve) === 0) {
    if ((t & B) !== 0 && ft) {
      Mo(l, a, t, r, n);
      return;
    }
    if ((t & B) !== 0 && de === null && Jt !== null && Jt.next !== null && xo(
      /** @type {Derived} */
      e,
      t
    ), ae === null && de === null && s !== null && a === (l == null ? void 0 : l.length) && e.edges === l && (t & (Ye | or)) === 0) {
      for (var i = 0; i < a; i++) s[i] = l[i].wv;
      s.length !== a && (s.length = a), (t & B) !== 0 && ts(
        /** @type {Derived} */
        e,
        r,
        n
      );
      return;
    }
    yo(e, t, a, r, n);
  }
}
function ts(e, t, r) {
  var n = e.f & ~ze;
  (r || (n & Le) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Ml(!0), n = r ? n | Le : n & ~Le), e.f = n, zr(e);
}
function yo(e, t, r, n, l) {
  var R, W, Y;
  var a = wo(t), s = e.deps, i = s, _ = El();
  (ae !== null || _ !== (s == null ? void 0 : s.length)) && (i = _ === 0 ? ae : (
    /** @type {Value[]} */
    s.slice(0, _).concat(ae ?? [])
  ));
  for (var f = (!a && de === null ? e.dv : Sr) ?? [], u, v = 0; v < r; v++) f[v] = /** @type {Value[]} */
  i[v].wv;
  f.length !== r && (f.length = r);
  var b = a || ns(e), m = so() && (e.f & Re) !== 0, c = e.edges;
  if (a && c !== null) {
    if (ae !== null) {
      e.edges = c = c.slice();
      for (u of ae)
        dr.call(c, u) || (c.push(u), m && (u.reactions ?? (u.reactions = [])).push(e));
    }
  } else if (!b && c === s) {
    if (c !== null)
      for (v = _; v < c.length; v++) _n(e, c[v]);
    if (m && ae !== null)
      for (u of ae) (u.reactions ?? (u.reactions = [])).push(e);
    e.edges = i;
  } else {
    var S = new Set(i);
    if (b)
      for (var T = Jt; T !== null; T = T.next)
        for (u of ((W = (R = T.records) == null ? void 0 : R.get(e)) == null ? void 0 : W.deps) ?? []) S.add(u);
    var k = b ? Array.from(S) : i;
    for (u of c ?? [])
      S.delete(u) || _n(e, u);
    if (m)
      for (u of S) (u.reactions ?? (u.reactions = [])).push(e);
    e.edges = k;
  }
  if (a) {
    var y = (
      /** @type {Batch} */
      ee
    );
    (y.records ?? (y.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & B) !== 0 ? {
        deps: i,
        dv: f,
        v: n,
        e: l,
        wv: ko(
          /** @type {Derived} */
          e
        ),
        ac: qt
      } : { deps: i, dv: f, ac: qt }
    );
  } else
    e.deps = i, e.dv = f, (t & B) !== 0 && (ts(
      /** @type {Derived} */
      e,
      n,
      l
    ), (Y = ee == null ? void 0 : ee.records) == null || Y.delete(e));
}
function xo(e, t) {
  var a;
  var r = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(r === null || r.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & ze) !== 0)
  )
    for (var n, l = Jt; l !== null; l = l.next)
      l !== ee && !((a = l.records) != null && a.has(e)) && (n ?? (n = {
        deps: e.deps,
        dv: r.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & Le) !== 0
      }), (l.records ?? (l.records = /* @__PURE__ */ new Map())).set(e, n));
}
function ko(e, t, r, n) {
  return e.wv;
}
function rs(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & B) !== 0 ? t.dv.slice() : t.dv, (e.f & B) !== 0) {
    var r = (
      /** @type {Derived} */
      e
    );
    r.v = t.v, r.wv = /** @type {number} */
    t.wv, r.f = (t.e ? r.f | Le : r.f & ~Le) & ~ze, zr(r);
  }
  e.ac = t.ac ?? null, t.ac = null;
}
function ns(e) {
  var r;
  for (var t = Jt; t !== null; t = t.next)
    if ((r = t.records) != null && r.has(e)) return !0;
  return !1;
}
function qo(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || ns(e))) {
    for (
      var n of
      /** @type {Value[]} */
      t
    )
      (r === null || !dr.call(r, n)) && _n(e, n);
    e.edges = r;
  }
}
function ls(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  dr.call(r, t) || r.push(t);
}
function _n(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Hs.call(r, e);
    if (n !== -1) {
      var l = r.length - 1;
      l === 0 ? r = t.reactions = null : (r[n] = r[l], r.pop());
    }
  }
  if (r === null && (t.f & B) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ae === null || !dr.call(ae, t))) {
    var a = (
      /** @type {Derived} */
      t
    );
    (a.f & Re) !== 0 && (a.f ^= Re), a.v !== be && zr(a), Ei(a), Nl(a);
  }
}
function Nl(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++)
      _n(e, t[r]);
}
function Rr(e) {
  var t = e.f;
  if ((t & ve) === 0) {
    ke(e, 0);
    var r = H;
    H = e;
    try {
      if ((t & (Ye | Zs)) !== 0 ? uo(e) : xl(e), La(e), (e.f & ve) !== 0) return;
      var n = es(e);
      e.teardown = typeof n == "function" ? n : null, (t & (Oe | Pe)) === 0 && (e.wv = Pr);
      var l;
    } finally {
      H = r;
    }
  }
}
async function Eo() {
  await Promise.resolve(), Ci();
}
function o(e) {
  var t = e.f, r = (t & B) !== 0, n = !1, l = null, a = !1;
  if (L !== null && !it) {
    var s = H !== null && (H.f & ve) !== 0;
    if (!s && (ot === null || !ot.has(e))) {
      n = r && (e.f & Re) === 0 && (L.f & Re) !== 0;
      var i = L.deps;
      if ((L.f & Tr) !== 0)
        e.rv < Fe && (Fe !== 1 && Ya.push(e.rv), e.rv = Xt++, ae !== null ? ae.push(e) : (i === null || i[e.rv - Fe] !== e) && (ae = [e])), a = !0;
      else {
        l = L;
        var _ = L.edges;
        (_ === null || !dr.call(_, e)) && (L.edges = _ === null ? [e] : [..._, e]), ls(e, L);
      }
    }
  }
  if (ft) {
    var f = ss(e);
    if (f !== void 0) {
      if (f.e) throw f.v;
      return f.v;
    }
  }
  var u;
  if (r) {
    var v = (
      /** @type {Derived} */
      e
    ), b = (t & Rt) === 0 && v.edges === null;
    if (n && (v.f |= Re), (t & Re) === 0 && !b) {
      var m = Pt === 0;
      m && (Pt = 1, cn = ml());
      try {
        de === null && sn(v);
      } finally {
        m && mo(), n && (pa(v), as(v));
      }
    } else
      sn(v);
    if (u !== void 0 && a) {
      var c = e.rv - Fe, S = Sr ?? (Sr = new Array(c + 1)), T = S[c];
      T === void 0 ? S[c] = u.wv : T !== u.wv && (S[c] = -1);
    }
  }
  if (l !== null && So(l, e, u === void 0 ? e.wv : u.wv), u !== void 0 && u !== e) {
    if (u.e) throw u.v;
    return u.v;
  }
  if ((e.f & Le) !== 0)
    throw e.v;
  return e.v;
}
function So(e, t, r) {
  var n = Za(e), l = n.deps;
  n.dv !== null && (l === null || !dr.call(l, t)) && (n.deps = l === null ? [t] : [...l, t], n.dv.push(r));
}
function as(e) {
  if (e.f |= Re, e.edges !== null)
    for (const t of e.edges)
      ls(t, e), (t.f & B) !== 0 && (t.f & Re) === 0 && (pa(
        /** @type {Derived} */
        t
      ), as(
        /** @type {Derived} */
        t
      ));
}
function Mo(e, t, r, n, l) {
  for (var a = 0, s = El(), i = 0; i < t; i++) {
    var _ = i < s ? (
      /** @type {Value[]} */
      e[i]
    ) : (
      /** @type {Value[]} */
      ae[i - s]
    );
    a = Math.max(a, is(_));
  }
  Ua = {
    v: n,
    wv: a,
    e: l,
    assigned: (r & ze) !== 0
  };
}
function ss(e) {
  var m;
  var t = e.wv > yn || D == null ? void 0 : D.reverted_values.get(e);
  if ((e.f & B) === 0) return t;
  var r = (
    /** @type {Derived} */
    e
  ), n = (m = D ?? on()).derived_cache ?? (m.derived_cache = /* @__PURE__ */ new Map()), l = n.get(r);
  if (l !== void 0) return l;
  var a = t ?? (de == null ? void 0 : de.get(r)), s = a === void 0 ? (r.f & ze) !== 0 : a.assigned, i = a === void 0 && !s ? r.dv : null, _ = r.deps ?? [], f = s || i !== null, u = (i == null ? void 0 : i.length) ?? _.length;
  a ?? (a = {
    v: r.v,
    wv: r.wv,
    e: (r.f & Le) !== 0,
    assigned: (r.f & ze) !== 0
  });
  for (var v = 0; f && v < u; v++) {
    var b = is(_[v]);
    f = i === null ? b <= a.wv : b === i[v];
  }
  return f ? l = a : (bl(r), l = Ua, a.wv < l.wv && !a.e && !l.e && r.equals.call(a, l.v) && (l.wv = a.wv)), n.set(r, l), l;
}
function is(e) {
  return (ss(e) ?? (de == null ? void 0 : de.get(e)) ?? e).wv;
}
function Gt(e) {
  var t = it;
  try {
    return it = !0, e();
  } finally {
    it = t;
  }
}
const To = ["touchstart", "touchmove"];
function No(e) {
  return To.includes(e);
}
const zt = Symbol("events"), Dn = Symbol("propagation stopped at");
function ue(e, t, r) {
  (t[zt] ?? (t[zt] = {}))[e] = r;
}
const Wr = /* @__PURE__ */ new Map();
function Ao(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var l = 0; l < n.length; l++) {
      var a = n[l];
      if (dn !== null && a === "reset") {
        for (const f of [e, Node.prototype.getRootNode.call(e)])
          Node.prototype.addEventListener.call(f, a, dn, !0);
        continue;
      }
      if (!t.has(a)) {
        t.add(a);
        var s = No(a);
        for (const f of [e, document]) {
          var i = Wr.get(f);
          i === void 0 && (i = /* @__PURE__ */ new Map(), Wr.set(f, i));
          var _ = i.get(a);
          _ === void 0 ? (Node.prototype.addEventListener.call(f, a, Yl, {
            passive: s
          }), i.set(a, 1)) : i.set(a, _ + 1);
        }
      }
    }
  };
  return r(bn(Ga)), el.add(r), () => {
    for (var n of t)
      for (const s of [e, document]) {
        var l = (
          /** @type {Map<string, number>} */
          Wr.get(s)
        ), a = (
          /** @type {number} */
          l.get(n)
        );
        --a == 0 ? (Node.prototype.removeEventListener.call(s, n, Yl), l.delete(n), l.size === 0 && Wr.delete(s)) : l.set(n, a);
      }
    el.delete(r);
  };
}
let In = null, Fn = !1;
function Yl(e) {
  var T, k;
  var t = this, r = e.cancelBubble;
  if (!(r && e[Dn] === t)) {
    r || delete e[Dn];
    var n = (
      /** @type {Node} */
      t.ownerDocument
    ), l = e.type, a = ((T = e.composedPath) == null ? void 0 : T.call(e)) || [], s = (
      /** @type {null | Element} */
      a[0] || e.target
    );
    In = e, Fn || (Fn = !0, setTimeout(() => {
      Fn = !1, In = null;
    }));
    var i = 0, _ = In === e && e[zt];
    if (_) {
      var f = a.indexOf(_);
      if (f !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[zt] = t;
        return;
      }
      var u = a.indexOf(t);
      if (u === -1)
        return;
      f <= u && (i = f);
    }
    if (s = /** @type {Element} */
    a[i] || e.target, s !== t) {
      la(e, "currentTarget", {
        configurable: !0,
        get() {
          return s || n;
        }
      });
      var v = L, b = H;
      ut(null), Ot(null);
      try {
        for (var m, c = []; s !== null && s !== t; ) {
          try {
            var S = (k = s[zt]) == null ? void 0 : k[l];
            S != null && (!/** @type {any} */
            s.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === s) && S.call(s, e);
          } catch (y) {
            m ? c.push(y) : m = y;
          }
          if (e.cancelBubble) {
            r || (e[Dn] = t);
            break;
          }
          i++, s = i < a.length ? (
            /** @type {Element} */
            a[i]
          ) : null;
        }
        if (m) {
          for (let y of c)
            queueMicrotask(() => {
              throw y;
            });
          throw m;
        }
      } finally {
        s = null, e[zt] = t, delete e.currentTarget, ut(v), Ot(b);
      }
    }
  }
}
var ra;
const Ln = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  ((ra = globalThis == null ? void 0 : globalThis.window) == null ? void 0 : ra.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Po(e) {
  return (
    /** @type {string} */
    (Ln == null ? void 0 : Ln.createHTML(e)) ?? e
  );
}
function Ro(e) {
  var t = Na("template");
  return eo(t, Po(e.replaceAll("<!>", "<!---->"))), t.content;
}
function rl(e, t) {
  var r = (
    /** @type {Effect} */
    H
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  var r = (t & ni) !== 0, n, l = !e.startsWith("<!>");
  return () => {
    n === void 0 && (n = Ro(l ? e : "<!>" + e), r || (n = /** @type {TemplateNode} */
    /* @__PURE__ */ Ar(n)));
    var a = (
      /** @type {TemplateNode} */
      to(n, !0)
    );
    if (r) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ar(a)
      ), i = (
        /** @type {TemplateNode} */
        Aa(a)
      );
      rl(s, i);
    } else
      rl(a, a);
    return a;
  };
}
function Ve(e = "") {
  {
    var t = Ji(e + "");
    return rl(t, t), t;
  }
}
function M(e, t) {
  e !== null && gn(
    e,
    /** @type {Node} */
    t
  );
}
var Oo = ir | Lr, Mt, vl, Tt, tr, at, rr, nr, jt, lr, dl, ar, me, Do, Io, os, nl, Fo, ll, us, Lo;
class Co {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, n, l) {
    C(this, me);
    /** @type {Boundary | null} */
    ie(this, "parent");
    ie(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    ie(this, "transform_error");
    /** @type {TemplateNode} */
    C(this, Mt);
    /** @type {TemplateNode | null} */
    C(this, vl, null);
    /** @type {BoundaryProps} */
    C(this, Tt);
    /** @type {((anchor: Node) => void)} */
    C(this, tr);
    /** @type {Effect} */
    C(this, at);
    /** @type {Effect | null} */
    C(this, rr, null);
    /** @type {Effect | null} */
    C(this, nr, null);
    /** @type {Effect | null} */
    C(this, jt, null);
    /** @type {DocumentFragment | null} */
    C(this, lr, null);
    /**
     * The number of pending async deriveds/expressions. Public so that `pending()` can
     * create the `effect_pending` source with the current count
     */
    ie(this, "local_pending_count", 0);
    C(this, dl, !1);
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    C(this, ar, []);
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
     * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
     * @type {Source<number> | null}
     */
    ie(this, "effect_pending", null);
    /**
     * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
     * @type {(() => void) | null}
     */
    ie(this, "effect_pending_subscriber", null);
    var a;
    re(this, Mt, t), re(this, Tt, r), re(this, tr, (s) => {
      var i = (
        /** @type {Effect} */
        H
      );
      i.b = this, i.f |= aa, n(s);
    }), this.parent = /** @type {Effect} */
    H.b, this.transform_error = l ?? ((a = this.parent) == null ? void 0 : a.transform_error) ?? ((s) => s), re(this, at, yl(() => {
      E(this, me, ll).call(this);
    }, Oo));
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    d(this, ar).push(t);
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    return t.is_boundary_ready(
      /** @type {Effect} */
      d(this, rr)
    );
  }
  reveal() {
    if (this.is_pending = !1, d(this, nr) && fr(d(this, nr), () => {
      re(this, nr, null);
    }), d(this, lr))
      try {
        gn(d(this, Mt), d(this, lr)), re(this, lr, null);
      } finally {
      }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(t) {
    for (const r of d(this, ar))
      ke(r, le), t.push(r);
    d(this, ar).length = 0;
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
Mt = new WeakMap(), vl = new WeakMap(), Tt = new WeakMap(), tr = new WeakMap(), at = new WeakMap(), rr = new WeakMap(), nr = new WeakMap(), jt = new WeakMap(), lr = new WeakMap(), dl = new WeakMap(), ar = new WeakMap(), me = new WeakSet(), Do = function() {
  try {
    re(this, rr, Nt(() => d(this, tr).call(this, d(this, Mt))));
  } catch (t) {
    this.error(t);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
Io = function(t) {
  const r = Gt(() => d(this, Tt).failed), { reset: n, invoke_onerror: l } = E(this, me, os).call(this, t);
  da(l), r && re(this, jt, Nt(() => {
    r(
      d(this, Mt),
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
os = function(t) {
  var r = !1, n = !1;
  const l = () => {
    if (!E(this, me, nl).call(this)) {
      if (r) {
        ii();
        return;
      }
      r = !0, n && gi(), d(this, jt) !== null && fr(d(this, jt), () => {
        re(this, jt, null);
      }), E(this, me, us).call(this, () => {
        E(this, me, ll).call(this);
      });
    }
  };
  return { reset: l, invoke_onerror: () => {
    var s, i;
    if (!E(this, me, nl).call(this))
      try {
        n = !0, (i = (s = d(this, Tt)).onerror) == null || i.call(s, t, l), n = !1;
      } catch (_) {
        mn(_, d(this, at) && d(this, at).parent);
      }
  } };
}, nl = function() {
  return (d(this, at).f & (ve | ln)) !== 0;
}, Fo = function() {
  Gt(() => d(this, Tt).pending);
}, ll = function() {
  try {
    this.local_pending_count = 0, re(this, rr, Nt(() => {
      d(this, tr).call(this, d(this, Mt));
    }));
    const n = ur ? Gt(() => d(this, Tt).pending) : void 0;
    var t = gt.ensure(), r;
    n && this.is_ready(t);
  } catch (n) {
    this.error(n);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
us = function(t) {
  var r = H, n = L, l = Se;
  Ot(d(this, at)), ut(d(this, at)), an(d(this, at).ctx);
  try {
    return gt.ensure().with_view(t);
  } finally {
    Ot(r), ut(n), an(l);
  }
}, /**
 * @param {unknown} error
 */
Lo = function(t) {
};
function I(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[mr] ?? (e[mr] = Oa(e))) && (e[mr] = r, Xi(e, `${r}`));
}
function Kl(e, t) {
  return zo(e, t);
}
function zo(e, t) {
  try {
    return jo(e, t);
  } finally {
  }
}
function jo(e, { target: t, anchor: r, props: n = {}, events: l, context: a, intro: s = !0, transformError: i, renderer: _ }) {
  var f = void 0, u = oo(() => {
    var v = r ?? /** @type {Text} */
    Ut(
      /** @type {Node} */
      t,
      Nr()
    );
    new Co(
      /** @type {TemplateNode} */
      v,
      {
        pending: () => {
        }
      },
      (m) => {
        _l({});
        var c = (
          /** @type {ComponentContext} */
          Se
        );
        a && (c.c = a), l && (n.$$events = l), f = e(m, n) || ca(), hl();
      },
      i
    );
    var b = _ ? null : Ao(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (b == null || b(), v !== r) {
        var m = Pa(
          /** @type {Node} */
          v
        );
        m && Qi(
          m,
          /** @type {ChildNode} */
          v
        );
      }
    };
  });
  return al.set(f, u), f;
}
let al = /* @__PURE__ */ new WeakMap();
function Ql(e, t) {
  const r = al.get(e);
  return r ? (al.delete(e), r(t)) : Promise.resolve();
}
var st, Je, Ue, Bt, Dr, pn, Ir, Fr, sl, sr;
class Bo {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    C(this, Fr);
    /** @type {TemplateNode} */
    ie(this, "anchor");
    /** @type {Map<Batch, Key>} */
    C(this, st, /* @__PURE__ */ new Map());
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
    C(this, Je, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    C(this, Ue, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    C(this, Bt, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    C(this, Dr, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    C(this, pn, null);
    /** @type {((batch: Batch) => void) | null} */
    C(this, Ir, null);
    /**
     * @param {Batch} batch
     */
    C(this, sr, (t) => {
      for (const n of d(this, st).keys())
        (n === t || !n.linked) && d(this, st).delete(n);
      const r = Array.from(d(this, st).values());
      for (const [n, l] of d(this, Ue))
        r.includes(n) || (Ke(l.effect), d(this, Ue).delete(n));
    });
    this.anchor = t, re(this, Dr, r), re(this, pn, ha);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var n = (
      /** @type {Batch} */
      z
    ), l = Ta();
    if (r && !d(this, Je).has(t) && !d(this, Ue).has(t))
      if (l) {
        var a = $n(), s = Nr();
        Ut(a, s);
        var i = Nt(() => r(s));
        i.f |= fe, n.unskip_new_effect(i), d(this, Ue).set(t, { effect: i, fragment: a });
      } else
        d(this, Je).set(
          t,
          Nt(() => r(this.anchor))
        );
    if (d(this, st).set(n, t), l || ur) {
      for (const [f, u] of d(this, Je))
        f === t ? n.unskip_effect(u) : n.skip_effect(u);
      for (const [f, u] of d(this, Ue))
        f === t ? n.unskip_effect(u.effect) : n.skip_effect(u.effect);
      d(this, Ir) ?? re(this, Ir, E(this, Fr, sl).bind(this, H)), n.oncommit(d(this, Ir)), n.ondiscard(d(this, sr));
    } else if (E(this, Fr, sl).call(this, null, n), n !== null && n.has_skipped_branches) {
      var _ = d(this, Je).get(t);
      _ !== void 0 && n.unskip_effect(_);
    }
  }
}
st = new WeakMap(), Je = new WeakMap(), Ue = new WeakMap(), Bt = new WeakMap(), Dr = new WeakMap(), pn = new WeakMap(), Ir = new WeakMap(), Fr = new WeakSet(), /**
 * @param {Effect | null} block The controlling block for deferred commits
 * @param {Batch} batch
 */
sl = function(t, r) {
  if (d(this, st).has(r)) {
    if (t && r.is_skipped(t)) {
      ke(t, le), d(this, sr).call(this, r);
      return;
    }
    try {
      var n = (
        /** @type {Key} */
        d(this, st).get(r)
      ), l = d(this, Je).get(n);
      if (l)
        At(l), d(this, Bt).delete(n);
      else {
        var a = d(this, Ue).get(n);
        a && (d(this, Je).set(n, a.effect), d(this, Ue).delete(n), Ra(
          /** @type {ChildNode} */
          Aa(a.fragment)
        ), gn(this.anchor, a.fragment), l = a.effect, l.f &= ~fe, At(l));
      }
      d(this, sr).call(this, r);
      for (const [s, i] of d(this, Je)) {
        if (s === n || d(this, Bt).has(s)) continue;
        const _ = () => {
          if (Array.from(d(this, st).values()).includes(s)) {
            var u = $n();
            Va(i, u), i.f |= fe, At(i), Ut(u, Nr()), d(this, Ue).set(s, { effect: i, fragment: u });
          } else
            Ke(i);
          d(this, Bt).delete(s), d(this, Je).delete(s);
        };
        d(this, Dr) || !l ? (d(this, Bt).add(s), fr(i, _, !1)) : _();
      }
    } finally {
    }
  }
}, sr = new WeakMap();
function Z(e, t, r = !1) {
  var n = new Bo(e), l = r ? ir : 0;
  function a(s, i) {
    n.ensure(s, i);
  }
  yl(() => {
    var s = !1;
    t((i, _ = 0) => {
      s = !0, a(_, i);
    }), s || a(-1, null);
  }, l);
}
function Vo(e, t, r) {
  var n = e == null ? "" : "" + e;
  return n = n ? n + " " + t : t, n === "" ? null : n;
}
function Go(e, t) {
  return e == null ? null : String(e);
}
function Ho(e, t, r) {
  for (var n = [], l = t.length, a, s = 0; s < l; s++) {
    let u = t[s];
    fr(
      u,
      () => {
        if (a) {
          if (a.pending.delete(u), a.done.add(u), a.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            il(e, bn(a.done)), v.delete(a), v.size === 0 && (e.outrogroups = null);
          }
        } else
          n.push(u);
      },
      !1
    );
  }
  if (n.length === l) {
    var i = r !== null && e.pending.size === 0;
    if (i) {
      var _ = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        Pa(_)
      );
      Ui(f), Ut(f, _), e.items.clear();
    }
    il(e, t, !i);
  } else {
    a = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const u of n)
      a.pending.delete(u);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(a);
  }
}
function fs(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values())
    for (const n of r)
      t.add(
        /** @type {EachItem} */
        e.items.get(n).e
      );
  return t;
}
function il(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? fs(e) : void 0, l = 0; l < t.length; l++) {
    var a = t[l];
    if (n != null && n.has(a)) {
      a.f |= fe;
      const s = $n();
      Va(a, s), At(a), a !== e.effect.last && (Ge(e, a.prev, a.next), Ge(e, e.effect.last, a), Ge(e, a, null));
    } else
      Ke(t[l], r);
  }
}
function Jo(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups)
      if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Zl = /* @__PURE__ */ new WeakMap(), Xl = {};
function $l() {
  var e = Zl.get(Xl);
  if (e) return e;
  var t = Nr();
  return Zl.set(Xl, t), t;
}
function Uo(e, t, r, n, l, a = null) {
  var s = e, i = /* @__PURE__ */ new Map();
  {
    var _ = (
      /** @type {Element} */
      e
    );
    s = /** @type {Text} */
    Ut(_, Nr());
  }
  var f = null, u = /* @__PURE__ */ ki(() => {
    var y = r();
    return (
      /** @type {V[]} */
      vr(y) ? y : y == null ? [] : bn(y)
    );
  }), v = /* @__PURE__ */ new Map(), b = 0;
  function m(y) {
    if ((k.effect.f & ve) === 0) {
      try {
        if (k.pending.delete(y), b === 1) return;
        var R = o(u);
        k.fallback = f, Wo(k, R, s, t, n), f !== null && (R.length === 0 ? (f.f & fe) === 0 ? At(f) : (f.f ^= fe, xr(f, null, s)) : fr(f, () => {
          f = null;
        }));
      } finally {
      }
      S();
    }
  }
  function c(y) {
    k.pending.delete(y), (k.effect.f & ve) === 0 && S();
  }
  function S() {
    for (var y, R = k.effect.last; R !== null; ) {
      var W = R.prev;
      if ((R.f & Oe) !== 0 && R !== f) {
        if ((R.f & fe) === 0) break;
        y ?? (y = fs(k)), !y.has(R) && !Jo(k, R) && Ke(R);
      }
      R = W;
    }
  }
  var T = yl(() => {
    for (var y = ++b === 1, R = (
      /** @type {V[]} */
      o(u)
    ), W = R.length, Y = /* @__PURE__ */ new Set(), $ = (
      /** @type {Batch} */
      z
    ), N = Ta() || ur, V = 0; V < W; V += 1) {
      var K = R[V], we = n(K, V), ye = y ? null : i.get(we);
      ye ? (ye.v && Xn(ye.v, K), ye.i && Xn(ye.i, V), N && $.unskip_effect(ye.e)) : (ye = Yo(
        i,
        y ? s : $l(),
        K,
        we,
        V,
        l,
        t,
        r
      ), y || (ye.e.f |= fe), N && $.unskip_new_effect(ye.e), i.set(we, ye)), Y.add(we);
    }
    if (W === 0 && a && !f && (y ? f = Nt(() => a(s)) : (f = Nt(() => a($l())), f.f |= fe, N && $.unskip_new_effect(f))), N && f !== null && (W === 0 ? $.unskip_effect(f) : $.skip_effect(f)), W > Y.size && fi(), !y || N) {
      if (v.set($, Y), N) {
        if (i.size !== Y.size)
          for (const [dt, Yt] of i)
            Y.has(dt) || $.skip_effect(Yt.e);
        $.oncommit(m), $.ondiscard(c);
      } else if (m($), $ !== null && $.has_skipped_branches) {
        for (const dt of Y) {
          var vt = i.get(dt);
          vt !== void 0 && $.unskip_effect(vt.e);
        }
        W === 0 && f !== null && $.unskip_effect(f);
      }
    }
    o(u);
  }), k = { effect: T, flags: t, items: i, pending: v, outrogroups: null, fallback: f };
}
function gr(e) {
  for (; e !== null && (e.f & Oe) === 0; )
    e = e.next;
  return e;
}
function Wo(e, t, r, n, l) {
  var V;
  var a = t.length, s = e.items, i = gr(e.effect.first), _, f = null, u = [], v = [], b, m, c, S;
  for (S = 0; S < a; S += 1) {
    if (b = t[S], m = l(b, S), c = /** @type {EachItem} */
    s.get(m).e, e.outrogroups !== null)
      for (const K of e.outrogroups)
        K.pending.delete(c), K.done.delete(c);
    if ((c.f & ge) !== 0 && At(c), (c.f & fe) !== 0)
      if (c.f ^= fe, c === i)
        xr(c, null, r), At(c);
      else {
        var T = f ? f.next : i;
        c === e.effect.last && (e.effect.last = c.prev), c.prev && (c.prev.next = c.next), c.next && (c.next.prev = c.prev), Ge(e, f, c), Ge(e, c, T), xr(c, T, r), At(c), f = c, u = [], v = [], i = gr(f.next);
        continue;
      }
    if (c !== i) {
      if (_ !== void 0 && _.has(c)) {
        if (u.length < v.length) {
          var k = v[0], y;
          f = k.prev;
          var R = u[0], W = u[u.length - 1];
          for (y = 0; y < u.length; y += 1)
            xr(u[y], k, r);
          for (y = 0; y < v.length; y += 1)
            _.delete(v[y]);
          Ge(e, R.prev, W.next), Ge(e, f, R), Ge(e, W, k), i = k, f = W, S -= 1, u = [], v = [];
        } else
          _.delete(c), xr(c, i, r), Ge(e, c.prev, c.next), Ge(e, c, f === null ? e.effect.first : f.next), Ge(e, f, c), f = c;
        continue;
      }
      for (u = [], v = []; i !== null && i !== c; )
        (_ ?? (_ = /* @__PURE__ */ new Set())).add(i), v.push(i), i = gr(i.next);
      if (i === null)
        continue;
    }
    (c.f & fe) === 0 && u.push(c), f = c, i = gr(c.next);
  }
  if (e.outrogroups !== null) {
    for (const K of e.outrogroups)
      K.pending.size === 0 && (il(e, bn(K.done)), (V = e.outrogroups) == null || V.delete(K));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || _ !== void 0) {
    var Y = [];
    if (_ !== void 0)
      for (c of _)
        (c.f & ge) === 0 && Y.push(c);
    for (; i !== null; )
      (i.f & (ge | fe)) === 0 && i !== e.fallback && Y.push(i), i = gr(i.next);
    var $ = Y.length;
    if ($ > 0) {
      var N = a === 0 ? r : null;
      Ho(e, Y, N);
    }
  }
}
function Yo(e, t, r, n, l, a, s, i) {
  var _ = (s & ei) !== 0 ? (s & ri) === 0 ? /* @__PURE__ */ Vi(r, !1, !1) : fn(r) : null, f = (s & ti) !== 0 ? fn(l) : null;
  return {
    v: _,
    i: f,
    e: Nt(() => (a(t, _ ?? r, f ?? l, i), () => {
      e.delete(n);
    }))
  };
}
function xr(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, l = e.nodes.end, a = t && (t.f & fe) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; n !== null; ) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ jr(n)
      );
      if (gn(a, n), n === l)
        return;
      n = s;
    }
}
function Ge(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function vs(e, t) {
  Ia(() => {
    var l, a;
    e = ((a = (l = H == null ? void 0 : H.parent) == null ? void 0 : l.nodes) == null ? void 0 : a.start) ?? e;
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
      const s = Na("style");
      s.id = t.hash, Zi(s, t.code), Ut(n, s);
    }
  });
}
function Zt(e, t, r, n, l, a) {
  var s = (
    /** @type {any} */
    e[Gn]
  );
  if (s !== r || s === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  cl) {
    var i = Vo(r, n);
    i == null ? wl(e, "class") : e.className = i, e[Gn] = r;
  }
  return a;
}
function ol(e, t, r, n) {
  var l = (
    /** @type {any} */
    e[Hn]
  );
  if (l !== t || cl) {
    var a = Go(t);
    a == null ? wl(e, "style") : ro(
      /** @type {HTMLElement} */
      e,
      a
    ), e[Hn] = t;
  }
  return n;
}
function Ko(e, t) {
  t ? $i(e, "selected") || Wi(e, "selected", "") : wl(e, "selected");
}
function Qo(e, t) {
  var r = e.__defaultValue, n = e.multiple, l = n ? r ?? [] : null;
  if (!(n && !vr(l))) {
    e.selectedIndex;
    for (var a of e.options) {
      var s = $t(a);
      Ko(
        a,
        n ? Ja(
          /** @type {any[]} */
          l,
          s
        ) : Ea(s, r)
      );
    }
  }
}
function ds(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!vr(t))
      return si();
    for (var n of e.options)
      n.selected = Ja(t, $t(n));
    return;
  }
  for (n of e.options) {
    var l = $t(n);
    if (Ea(l, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Zo(e) {
  var t = new MutationObserver((r) => {
    r.every($o) || ("__defaultValue" in e && Qo(e), "__value" in e && ds(e, e.__value));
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
  }), io(() => {
    t.disconnect();
  });
}
function Xo(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet(), l = !0;
  ql(e, "change", (a) => {
    var s = a ? "[selected]" : ":checked", i;
    if (e.multiple)
      i = [].map.call(e.querySelectorAll(s), $t);
    else {
      var _ = e.querySelector(s) ?? // will fall back to first non-disabled option if no option is selected
      e.querySelector("option:not([disabled])");
      i = _ && $t(_);
    }
    r(i), e.__value = i, z !== null && n.add(z);
  }), Ia(() => {
    var a = t();
    if (e === document.activeElement && n.has(
      /** @type {Batch} */
      ee
    )) {
      if (e.multiple && vr(a))
        for (let i = 0; i < a.length; i++) a[i];
      return;
    }
    if (ds(e, a, l), l && a === void 0) {
      var s = e.querySelector(":checked");
      s !== null && (a = $t(s), r(a));
    }
    e.__value = a, l = !1;
  });
}
function $t(e) {
  return "__value" in e ? e.__value : e.value;
}
function $o(e) {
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
const eu = Symbol("is custom element"), tu = Symbol("is html");
function Ee(e, t, r) {
  var n = ru(e);
  t in n && n[t] === r || (n[t] = r, e[t] = r);
}
function ru(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Yr] ?? (e[Yr] = {
      [eu]: Ki(e).includes("-"),
      [tu]: e.namespaceURI === li
    })
  );
}
function We(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  ql(e, "input", async (l) => {
    var a = l ? e.defaultValue : e.value;
    if (a = zn(e) ? jn(a) : a, r(a), z !== null && n.add(z), await Eo(), a !== (a = t())) {
      var s = e.selectionStart, i = e.selectionEnd, _ = e.value.length;
      if (e.value = a ?? "", i !== null) {
        var f = e.value.length;
        s === i && i === _ && f > _ ? (e.selectionStart = f, e.selectionEnd = f) : (e.selectionStart = s, e.selectionEnd = Math.min(i, f));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Gt(t) == null && e.value && (r(zn(e) ? jn(e.value) : e.value), z !== null && n.add(z)), Fa(() => {
    var l = t();
    e === document.activeElement && n.has(
      /** @type {Batch} */
      ee
    ) || zn(e) && l === jn(e.value) || e.type === "date" && !l && !e.value || l !== e.value && (e.value = l ?? "");
  });
}
function cs(e, t, r = t) {
  ql(e, "change", (n) => {
    var l = n ? e.defaultChecked : e.checked;
    r(l);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  Gt(t) == null && r(e.checked), Fa(() => {
    var n = t();
    e.checked = !!n;
  });
}
function zn(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function jn(e) {
  return e === "" ? null : +e;
}
function nu(e) {
  Se === null && ui(), Ca(() => {
    const t = Gt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
Hi();
const lu = "5";
var na;
typeof window < "u" && ((na = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (na.v = /* @__PURE__ */ new Set())).add(lu);
async function Ne(e, t, r = {}) {
  return await e.network.json(`tools/${t}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r)
  });
}
function _s(e) {
  const t = e.tokens, r = {
    "--md-bg": t.background || "#0f1115",
    "--md-fg": t.foreground || "#eef2f6",
    "--md-panel": t.panel || "rgba(255,255,255,0.04)",
    "--md-panel-strong": t.panelStrong || "rgba(255,255,255,0.07)",
    "--md-border": t.border || "rgba(255,255,255,0.14)",
    "--md-border-soft": t.borderSoft || "rgba(255,255,255,0.08)",
    "--md-accent": t.accent || "#3b82f6",
    "--md-accent-ink": t.accentInk || "#ffffff",
    "--md-good": t.good || "#22c55e",
    "--md-warn": t.warn || "#f59e0b",
    "--md-bad": t.bad || "#ef4444",
    "--md-radius": t.radius || "8px",
    "--md-radius-lg": t.radiusLarge || "12px"
  };
  return Object.entries(r).map(([n, l]) => `${n}: ${l}`).join("; ");
}
var au = /* @__PURE__ */ J('<div class="alert bad svelte-1qah6rb"> </div>'), ea = /* @__PURE__ */ J("<span> </span>"), su = /* @__PURE__ */ J(" <!> <!>", 1), iu = /* @__PURE__ */ J('<p class="muted svelte-1qah6rb">Loading distillation jobs…</p>'), ou = /* @__PURE__ */ J('<p class="muted svelte-1qah6rb">No distillation jobs yet. Use <strong>Capture & New Job</strong> <code>mesh-distill job plan</code>.</p>'), uu = /* @__PURE__ */ J('<div class="detail svelte-1qah6rb"> </div>'), fu = /* @__PURE__ */ J('<div class="prog svelte-1qah6rb"><div class="bar svelte-1qah6rb"><div class="fill svelte-1qah6rb"></div></div> <span> </span></div>'), vu = /* @__PURE__ */ J('<span class="muted svelte-1qah6rb"> </span>'), du = /* @__PURE__ */ J('<div class="muted svelte-1qah6rb"><!> <!></div>'), cu = /* @__PURE__ */ J('<button class="btn primary svelte-1qah6rb">Run</button>'), _u = /* @__PURE__ */ J('<button class="btn svelte-1qah6rb">Cancel</button>'), hu = /* @__PURE__ */ J('<button class="btn primary svelte-1qah6rb">Promote</button>'), pu = /* @__PURE__ */ J('<tr><td class="svelte-1qah6rb"><button class="link svelte-1qah6rb"> </button> <!></td><td class="svelte-1qah6rb"><div> </div> <div class="muted svelte-1qah6rb"> </div></td><td class="svelte-1qah6rb"><span> </span></td><td class="svelte-1qah6rb"><!> <!></td><td class="row-actions svelte-1qah6rb"><!> <!> <!></td></tr>'), bu = /* @__PURE__ */ J('<div class="table-wrap svelte-1qah6rb"><table class="svelte-1qah6rb"><thead><tr><th class="svelte-1qah6rb">Job</th><th class="svelte-1qah6rb">Model / Recipe</th><th class="svelte-1qah6rb">Phase</th><th class="svelte-1qah6rb">Progress</th><th class="svelte-1qah6rb">Actions</th></tr></thead><tbody></tbody></table></div>'), gu = /* @__PURE__ */ J('<pre class="logs svelte-1qah6rb"> </pre>'), mu = /* @__PURE__ */ J('<p class="muted svelte-1qah6rb">No worker log lines recorded yet.</p>'), wu = /* @__PURE__ */ J('<h4 class="svelte-1qah6rb">Eval Server</h4> <pre class="logs svelte-1qah6rb"> </pre>', 1), yu = /* @__PURE__ */ J('<section class="panel svelte-1qah6rb"><div class="panel-hdr svelte-1qah6rb"><h3 class="svelte-1qah6rb"> </h3> <button class="btn svelte-1qah6rb">Close</button></div> <!> <!></section>'), xu = /* @__PURE__ */ J('<section class="panel svelte-1qah6rb"><!></section> <!>', 1), ku = /* @__PURE__ */ J('<button class="btn svelte-1qah6rb">Rollback to Previous</button>'), qu = /* @__PURE__ */ J('<span class="pill good svelte-1qah6rb">Verified</span>'), Eu = /* @__PURE__ */ J('<span class="pill bad svelte-1qah6rb">Mismatch</span>'), Su = /* @__PURE__ */ J('<dl class="kv svelte-1qah6rb"><dt class="svelte-1qah6rb">GGUF</dt> <dd class="svelte-1qah6rb"><code> </code></dd> <dt class="svelte-1qah6rb">SHA-256</dt> <dd class="svelte-1qah6rb"><code> </code> <!></dd> <dt class="svelte-1qah6rb">Job ID</dt> <dd class="svelte-1qah6rb"> </dd> <dt class="svelte-1qah6rb">Verdict</dt> <dd class="svelte-1qah6rb"> </dd> <dt class="svelte-1qah6rb">Promoted At</dt> <dd class="svelte-1qah6rb"> </dd></dl>'), ta = /* @__PURE__ */ J('<p class="muted svelte-1qah6rb"> </p>'), Mu = /* @__PURE__ */ J('<section class="panel svelte-1qah6rb"><div class="panel-hdr svelte-1qah6rb"><h3 class="svelte-1qah6rb">Promoted Model Slot</h3> <!></div> <!></section>'), Tu = /* @__PURE__ */ J('<label class="svelte-1qah6rb">DPO JSONL path <input class="svelte-1qah6rb"/></label>'), Nu = /* @__PURE__ */ J('<div class="two-col svelte-1qah6rb"><section class="panel svelte-1qah6rb"><h3 class="svelte-1qah6rb">Inspect & Prepare #3298 Captures</h3> <div class="form svelte-1qah6rb"><label class="svelte-1qah6rb">Capture JSONL path <input placeholder="/path/to/moa-captures.jsonl" class="svelte-1qah6rb"/></label> <label class="svelte-1qah6rb">Dataset output dir <input class="svelte-1qah6rb"/></label> <div class="row-actions svelte-1qah6rb"><button class="btn svelte-1qah6rb">Inspect</button> <button class="btn primary svelte-1qah6rb">Prepare Dataset</button></div> <!></div></section> <section class="panel svelte-1qah6rb"><h3 class="svelte-1qah6rb">Plan New Distillation Job</h3> <div class="form svelte-1qah6rb"><label class="svelte-1qah6rb">Base model <input class="svelte-1qah6rb"/></label> <label class="svelte-1qah6rb">Recipe <select class="svelte-1qah6rb"><option>sft-dpo (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class="svelte-1qah6rb">SFT JSONL path <input class="svelte-1qah6rb"/></label> <!> <label class="svelte-1qah6rb">Output directory <input class="svelte-1qah6rb"/></label> <label class="chk svelte-1qah6rb"><input type="checkbox" class="svelte-1qah6rb"/> <span>Export & quantize GGUF after training</span></label> <button class="btn primary svelte-1qah6rb">Plan Job</button></div></section></div>'), Au = /* @__PURE__ */ J('<div class="shell svelte-1qah6rb"><!> <section class="stats svelte-1qah6rb"><div class="stat svelte-1qah6rb"><span class="k svelte-1qah6rb">Supervisor</span> <span class="v svelte-1qah6rb"><!></span> <span class="hint svelte-1qah6rb"> </span></div> <div class="stat svelte-1qah6rb"><span class="k svelte-1qah6rb">Compute / Thermal</span> <span class="v svelte-1qah6rb"><!></span> <span class="hint svelte-1qah6rb"><!></span></div> <div class="stat svelte-1qah6rb"><span class="k svelte-1qah6rb">Python Worker</span> <span class="v svelte-1qah6rb"><!></span> <span class="hint svelte-1qah6rb"><!></span></div></section> <nav class="tabs svelte-1qah6rb" aria-label="Distillation views"><div class="tab-group svelte-1qah6rb"><button> </button> <button>Model Slot</button> <button>Capture & New Job</button></div> <button class="btn svelte-1qah6rb">Refresh</button></nav> <!></div>');
const Pu = {
  hash: "svelte-1qah6rb",
  code: `.shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;max-width:1080px;padding:4px;}.muted.svelte-1qah6rb,
  .hint.svelte-1qah6rb {font-size:0.85rem;margin:0;opacity:0.78;}.stats.svelte-1qah6rb {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));}.stat.svelte-1qah6rb,
  .panel.svelte-1qah6rb {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-1qah6rb {font-size:0.78rem;letter-spacing:0.03em;opacity:0.72;text-transform:uppercase;}.v.svelte-1qah6rb {font-size:0.98rem;font-weight:600;}.tabs.svelte-1qah6rb {align-items:center;border-bottom:1px solid var(--md-border-soft);display:flex;gap:8px;justify-content:space-between;padding-bottom:6px;}.tab-group.svelte-1qah6rb {display:flex;gap:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;opacity:0.75;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);opacity:1;}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:5px 11px;}.btn.primary.svelte-1qah6rb {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 8px;}.pill.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-1qah6rb {border-color:var(--md-bad);color:var(--md-bad);}.alert.bad.svelte-1qah6rb {border:1px solid var(--md-bad);border-radius:var(--md-radius);color:var(--md-bad);padding:10px 12px;}.table-wrap.svelte-1qah6rb {overflow-x:auto;}table.svelte-1qah6rb {border-collapse:collapse;font-size:0.88rem;width:100%;}th.svelte-1qah6rb,
  td.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);padding:8px 10px;text-align:left;vertical-align:top;}.link.svelte-1qah6rb {background:none;border:none;color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.detail.svelte-1qah6rb {font-size:0.8rem;margin-top:2px;opacity:0.78;}.prog.svelte-1qah6rb {display:grid;font-size:0.78rem;gap:4px;min-width:120px;}.bar.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-1qah6rb {background:var(--md-accent);height:100%;}.row-actions.svelte-1qah6rb {display:flex;flex-wrap:wrap;gap:6px;}.panel-hdr.svelte-1qah6rb {align-items:center;display:flex;justify-content:space-between;}.panel-hdr.svelte-1qah6rb h3:where(.svelte-1qah6rb),
  .panel.svelte-1qah6rb h3:where(.svelte-1qah6rb),
  .panel.svelte-1qah6rb h4:where(.svelte-1qah6rb) {margin:0;}.logs.svelte-1qah6rb {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.78rem;max-height:260px;margin:0;overflow:auto;padding:10px;white-space:pre-wrap;}.kv.svelte-1qah6rb {display:grid;gap:8px 14px;grid-template-columns:auto 1fr;margin:0;}.kv.svelte-1qah6rb dt:where(.svelte-1qah6rb) {font-weight:600;opacity:0.78;}.kv.svelte-1qah6rb dd:where(.svelte-1qah6rb) {margin:0;word-break:break-all;}.two-col.svelte-1qah6rb {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.form.svelte-1qah6rb {display:grid;gap:10px;}.form.svelte-1qah6rb label:where(.svelte-1qah6rb) {display:grid;font-size:0.85rem;gap:4px;}.form.svelte-1qah6rb label.chk:where(.svelte-1qah6rb) {align-items:center;display:flex;gap:8px;}input.svelte-1qah6rb,
  select.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;padding:6px 8px;}`
};
function Ru(e, t) {
  _l(t, !0), vs(e, Pu);
  let r = /* @__PURE__ */ F("jobs"), n = /* @__PURE__ */ F(!0), l = /* @__PURE__ */ F(null), a = /* @__PURE__ */ F(null), s = /* @__PURE__ */ F(null), i = /* @__PURE__ */ F(null), _ = /* @__PURE__ */ F(X([])), f = /* @__PURE__ */ F(null), u = /* @__PURE__ */ F(null), v = /* @__PURE__ */ F(null), b = /* @__PURE__ */ F(""), m = /* @__PURE__ */ F(null), c = /* @__PURE__ */ F("staging/dataset"), S = /* @__PURE__ */ F("Qwen/Qwen3-4B"), T = /* @__PURE__ */ F("sft-dpo"), k = /* @__PURE__ */ F("staging/dataset/train_sft.jsonl"), y = /* @__PURE__ */ F("staging/dataset/train_dpo.jsonl"), R = /* @__PURE__ */ F("staging/job-run"), W = /* @__PURE__ */ F(!0);
  const Y = /* @__PURE__ */ Jn(() => o(_).find((h) => h.id === o(u)) ?? null);
  function $(h) {
    var g;
    return h.idle_gpu ? { label: "Idle GPU", tone: "good" } : (h.active_inference_count ?? 0) > 0 ? { label: "Inference Active", tone: "warn" } : (g = h.observation_state) != null && g.startsWith("not_granted") ? { label: "Observation Off", tone: "warn" } : { label: "Busy", tone: "warn" };
  }
  function N(h) {
    return h === "Succeeded" || h === "Promoted" ? "good" : h === "Running" || h === "Preempted" || h === "ExportingGguf" || h === "EvaluatingGate" ? "warn" : h === "Failed" || h === "Cancelled" ? "bad" : "neutral";
  }
  function V(h) {
    if (!h.progress_total || h.progress_total <= 0) return null;
    const g = h.progress_completed ?? 0;
    return Math.min(100, Math.max(0, Math.round(g / h.progress_total * 100)));
  }
  async function K(h = !1) {
    try {
      const g = [
        Ne(t.host, "status"),
        Ne(t.host, "list_jobs"),
        Ne(t.host, "slot_status")
      ];
      h && g.push(Ne(t.host, "check"));
      const [A, ce, Ce, Qe] = await Promise.all(g);
      q(s, X(A)), q(_, X((ce.jobs ?? []).slice())), q(f, X(Ce)), Qe && q(i, X(Qe)), o(u) && q(v, X(await Ne(t.host, "job_logs", { job_id: o(u), lines: 80 }))), q(l, null);
    } catch (g) {
      q(l, X(g instanceof Error ? g.message : String(g)));
    } finally {
      q(n, !1);
    }
  }
  async function we(h, g) {
    q(a, X(h)), q(l, null);
    try {
      await g(), await K(!1);
    } catch (A) {
      const ce = A instanceof Error ? A.message : String(A);
      q(l, X(ce)), t.host.notifications.show({ title: `${h} failed`, description: ce, tone: "error" });
    } finally {
      q(a, null);
    }
  }
  async function ye(h) {
    if (o(u) === h) {
      q(u, null), q(v, null);
      return;
    }
    q(u, X(h));
    try {
      q(v, X(await Ne(t.host, "job_logs", { job_id: h, lines: 80 })));
    } catch {
      q(v, null);
    }
  }
  nu(() => {
    K(!0);
    const h = window.setInterval(
      () => {
        K(!1);
      },
      3e3
    );
    return () => window.clearInterval(h);
  });
  var vt = Au(), dt = w(vt);
  {
    var Yt = (h) => {
      var g = au(), A = te(g, !0);
      G(() => I(A, o(l))), M(h, g);
    };
    Z(dt, (h) => {
      o(l) && h(Yt);
    });
  }
  var Br = p(dt, 2), cr = w(Br), _r = p(w(cr), 2), xn = w(_r);
  {
    var kn = (h) => {
      var g = ea(), A = te(g, !0);
      G(
        (ce, Ce) => {
          Zt(g, 1, `pill ${ce ?? ""}`, "svelte-1qah6rb"), I(A, Ce);
        },
        [
          () => $(o(s).supervisor).tone,
          () => $(o(s).supervisor).label
        ]
      ), M(h, g);
    }, Vr = (h) => {
      var g = Ve("—");
      M(h, g);
    };
    Z(xn, (h) => {
      o(s) ? h(kn) : h(Vr, -1);
    });
  }
  var Gr = p(_r, 2), oe = te(Gr), hr = p(cr, 2), Kt = p(w(hr), 2), hs = w(Kt);
  {
    var ps = (h) => {
      var g = Ve();
      G(() => I(g, o(i).gpus[0].name)), M(h, g);
    }, bs = (h) => {
      var g = Ve();
      G(() => I(g, `${o(i).os ?? ""}/${o(i).arch ?? ""}`)), M(h, g);
    }, gs = (h) => {
      var g = Ve("—");
      M(h, g);
    };
    Z(hs, (h) => {
      var g, A;
      (A = (g = o(i)) == null ? void 0 : g.gpus) != null && A[0] ? h(ps) : o(i) ? h(bs, 1) : h(gs, -1);
    });
  }
  var ms = p(Kt, 2), ws = w(ms);
  {
    var ys = (h) => {
      var g = su(), A = On(g), ce = p(A);
      {
        var Ce = (Me) => {
          var se = Ve();
          G(() => I(se, `· ${o(i).max_temp_celsius ?? ""}°C`)), M(Me, se);
        };
        Z(ce, (Me) => {
          o(i).max_temp_celsius != null && Me(Ce);
        });
      }
      var Qe = p(ce, 2);
      {
        var mt = (Me) => {
          var se = Ve();
          G((O) => I(se, `· ${O ?? ""} W`), [() => (o(i).board_power_mw / 1e3).toFixed(1)]), M(Me, se);
        };
        Z(Qe, (Me) => {
          o(i).board_power_mw != null && Me(mt);
        });
      }
      G(() => I(A, `Avail RAM: ${o(i).mem_available_mib ?? "?" ?? ""} MiB `)), M(h, g);
    };
    Z(ws, (h) => {
      o(i) && h(ys);
    });
  }
  var xs = p(hr, 2), Al = p(w(xs), 2), ks = w(Al);
  {
    var qs = (h) => {
      var g = ea(), A = te(g, !0);
      G(() => {
        Zt(g, 1, `pill ${o(i).worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-1qah6rb"), I(A, o(i).worker_deps.ready_to_train ? "Ready" : "Missing Deps");
      }), M(h, g);
    }, Es = (h) => {
      var g = Ve("—");
      M(h, g);
    };
    Z(ks, (h) => {
      var g;
      (g = o(i)) != null && g.worker_deps ? h(qs) : h(Es, -1);
    });
  }
  var Ss = p(Al, 2), Ms = w(Ss);
  {
    var Ts = (h) => {
      var g = Ve();
      G((A) => I(g, `Missing: ${A ?? ""}`), [() => o(i).worker_deps.missing_deps.join(", ")]), M(h, g);
    }, Ns = (h) => {
      var g = Ve();
      G(() => {
        var A;
        return I(g, (A = o(s)) != null && A.version ? `v${o(s).version}` : "");
      }), M(h, g);
    };
    Z(Ms, (h) => {
      var g, A, ce;
      (ce = (A = (g = o(i)) == null ? void 0 : g.worker_deps) == null ? void 0 : A.missing_deps) != null && ce.length ? h(Ts) : h(Ns, -1);
    });
  }
  var Pl = p(Br, 2), Rl = w(Pl), Hr = w(Rl), As = te(Hr), qn = p(Hr, 2), Ol = p(qn, 2), Cl = p(Rl, 2), Ps = p(Pl, 2);
  {
    var Rs = (h) => {
      var g = xu(), A = On(g), ce = w(A);
      {
        var Ce = (O) => {
          var _e = iu();
          M(O, _e);
        }, Qe = (O) => {
          var _e = ou(), Te = p(w(_e), 2);
          Te.nodeValue = " or run  ", M(O, _e);
        }, mt = (O) => {
          var _e = bu(), Te = w(_e), wt = p(w(Te));
          Uo(wt, 21, () => o(_), (Ze) => Ze.id, (Ze, P) => {
            var Xe = pu(), yt = w(Xe), $e = w(yt), et = te($e, !0), tt = p($e, 2);
            {
              var he = (U) => {
                var Q = uu(), De = te(Q, !0);
                G(() => I(De, o(P).last_detail)), M(U, Q);
              };
              Z(tt, (U) => {
                o(P).last_detail && U(he);
              });
            }
            var ne = p(yt), pe = w(ne), rt = te(pe, !0), Dt = p(pe, 2), je = te(Dt, !0), xt = p(ne), pr = w(xt), En = te(pr, !0), br = p(xt), j = w(br);
            {
              var Be = (U) => {
                var Q = fu(), De = w(Q), Mn = te(De), Tn = p(De, 2), Nn = te(Tn);
                G(
                  (ct, Ft) => {
                    ol(Mn, `width: ${ct ?? ""}%`), I(Nn, `${o(P).progress_stage ?? "" ?? ""} ${Ft ?? ""}%`);
                  },
                  [() => V(o(P)), () => V(o(P))]
                ), M(U, Q);
              }, It = /* @__PURE__ */ Jn(() => V(o(P)) !== null), Sn = (U) => {
                var Q = vu(), De = te(Q, !0);
                G(() => I(De, o(P).progress_stage ?? "—")), M(U, Q);
              };
              Z(j, (U) => {
                o(It) ? U(Be) : U(Sn, -1);
              });
            }
            var Ds = p(j, 2);
            {
              var Is = (U) => {
                var Q = du(), De = w(Q);
                {
                  var Mn = (ct) => {
                    var Ft = Ve();
                    G((An) => I(Ft, `${An ?? ""} tok/s`), [() => o(P).tokens_per_sec.toFixed(1)]), M(ct, Ft);
                  };
                  Z(De, (ct) => {
                    o(P).tokens_per_sec && ct(Mn);
                  });
                }
                var Tn = p(De, 2);
                {
                  var Nn = (ct) => {
                    var Ft = Ve();
                    G((An) => I(Ft, `· ${An ?? ""} MiB`), [() => Math.round(o(P).peak_vram_mib)]), M(ct, Ft);
                  };
                  Z(Tn, (ct) => {
                    o(P).peak_vram_mib && ct(Nn);
                  });
                }
                M(U, Q);
              };
              Z(Ds, (U) => {
                (o(P).tokens_per_sec || o(P).peak_vram_mib) && U(Is);
              });
            }
            var Fs = p(br), Dl = w(Fs);
            {
              var Ls = (U) => {
                var Q = cu();
                G(() => Ee(Q, "disabled", o(a) !== null)), ue("click", Q, () => we("Run job", async () => {
                  await Ne(t.host, "run_job", { job_id: o(P).id }), t.host.notifications.show({
                    title: "Training started",
                    description: o(P).id,
                    tone: "success"
                  });
                })), M(U, Q);
              };
              Z(Dl, (U) => {
                (o(P).phase === "Planned" || o(P).phase === "Preempted") && U(Ls);
              });
            }
            var Il = p(Dl, 2);
            {
              var zs = (U) => {
                var Q = _u();
                G(() => Ee(Q, "disabled", o(a) !== null)), ue("click", Q, () => we("Cancel job", async () => {
                  await Ne(t.host, "cancel_job", { job_id: o(P).id });
                })), M(U, Q);
              };
              Z(Il, (U) => {
                (o(P).phase === "Running" || o(P).phase === "Planned" || o(P).phase === "Preempted") && U(zs);
              });
            }
            var js = p(Il, 2);
            {
              var Bs = (U) => {
                var Q = hu();
                G(() => Ee(Q, "disabled", o(a) !== null)), ue("click", Q, () => we("Promote job", async () => {
                  await Ne(t.host, "promote_job", { job_id: o(P).id }), t.host.notifications.show({
                    title: "Model promoted",
                    description: o(P).id,
                    tone: "success"
                  });
                })), M(U, Q);
              };
              Z(js, (U) => {
                o(P).phase === "Succeeded" && U(Bs);
              });
            }
            G(
              (U) => {
                var Q, De;
                I(et, o(P).id), I(rt, ((Q = o(P).spec) == null ? void 0 : Q.base_model) ?? "—"), I(je, ((De = o(P).spec) == null ? void 0 : De.recipe) ?? "sft-dpo"), Zt(pr, 1, `pill ${U ?? ""}`, "svelte-1qah6rb"), I(En, o(P).phase);
              },
              [() => N(o(P).phase)]
            ), ue("click", $e, () => ye(o(P).id)), M(Ze, Xe);
          }), M(O, _e);
        };
        Z(ce, (O) => {
          o(n) && o(_).length === 0 ? O(Ce) : o(_).length === 0 ? O(Qe, 1) : O(mt, -1);
        });
      }
      var Me = p(A, 2);
      {
        var se = (O) => {
          var _e = yu(), Te = w(_e), wt = w(Te), Ze = te(wt), P = p(wt, 2), Xe = p(Te, 2);
          {
            var yt = (he) => {
              var ne = gu(), pe = te(ne, !0);
              G((rt) => I(pe, rt), [() => o(v).worker_log.join(`
`)]), M(he, ne);
            }, $e = (he) => {
              var ne = mu();
              M(he, ne);
            };
            Z(Xe, (he) => {
              var ne, pe;
              (pe = (ne = o(v)) == null ? void 0 : ne.worker_log) != null && pe.length ? he(yt) : he($e, -1);
            });
          }
          var et = p(Xe, 2);
          {
            var tt = (he) => {
              var ne = wu(), pe = p(On(ne), 2), rt = te(pe, !0);
              G((Dt) => I(rt, Dt), [() => o(v).eval_server_log.join(`
`)]), M(he, ne);
            };
            Z(et, (he) => {
              var ne, pe;
              (pe = (ne = o(v)) == null ? void 0 : ne.eval_server_log) != null && pe.length && he(tt);
            });
          }
          G(() => I(Ze, `Logs · ${o(Y).id ?? ""}`)), ue("click", P, () => ye(o(Y).id)), M(O, _e);
        };
        Z(Me, (O) => {
          o(Y) && O(se);
        });
      }
      M(h, g);
    }, Os = (h) => {
      var g = Mu(), A = w(g), ce = p(w(A), 2);
      {
        var Ce = (se) => {
          var O = ku();
          G(() => Ee(O, "disabled", o(a) !== null)), ue("click", O, () => we("Rollback slot", async () => {
            await Ne(t.host, "rollback"), t.host.notifications.show({ title: "Rolled back active model slot", tone: "info" });
          })), M(se, O);
        };
        Z(ce, (se) => {
          var O;
          (O = o(f)) != null && O.rollback_available && se(Ce);
        });
      }
      var Qe = p(A, 2);
      {
        var mt = (se) => {
          var O = Su(), _e = p(w(O), 2), Te = w(_e), wt = te(Te, !0), Ze = p(_e, 4), P = w(Ze), Xe = te(P, !0), yt = p(P, 2);
          {
            var $e = (je) => {
              var xt = qu();
              M(je, xt);
            }, et = (je) => {
              var xt = Eu();
              M(je, xt);
            };
            Z(yt, (je) => {
              o(f).sha256_verified === !0 ? je($e) : o(f).sha256_verified === !1 && je(et, 1);
            });
          }
          var tt = p(Ze, 4), he = te(tt, !0), ne = p(tt, 4), pe = te(ne, !0), rt = p(ne, 4), Dt = te(rt, !0);
          G(() => {
            I(wt, o(f).active.gguf_path ?? "—"), I(Xe, o(f).active.sha256 ?? "—"), I(he, o(f).active.job_id ?? "—"), I(pe, o(f).active.go_nogo_verdict ?? "—"), I(Dt, o(f).active.promoted_at ?? "—");
          }), M(se, O);
        }, Me = (se) => {
          var O = ta(), _e = te(O);
          G(() => {
            var Te;
            return I(_e, `No promoted model in ${((Te = o(f)) == null ? void 0 : Te.slot_dir) ?? "default slot" ?? ""} yet.`);
          }), M(se, O);
        };
        Z(Qe, (se) => {
          var O;
          (O = o(f)) != null && O.active ? se(mt) : se(Me, -1);
        });
      }
      M(h, g);
    }, Cs = (h) => {
      var g = Nu(), A = w(g), ce = p(w(A), 2), Ce = w(ce), Qe = p(w(Ce)), mt = p(Ce, 2), Me = p(w(mt)), se = p(mt, 2), O = w(se), _e = p(O, 2), Te = p(se, 2);
      {
        var wt = (j) => {
          var Be = ta(), It = te(Be);
          G(() => I(It, `Turns: ${o(m).total_turns ?? 0 ?? ""} · Synthesized: 
              ${o(m).synthesized_turns ?? 0 ?? ""} · Secret hits: 
              ${o(m).secret_hits ?? 0 ?? ""}`)), M(j, Be);
        };
        Z(Te, (j) => {
          o(m) && j(wt);
        });
      }
      var Ze = p(A, 2), P = p(w(Ze), 2), Xe = w(P), yt = p(w(Xe)), $e = p(Xe, 2), et = p(w($e)), tt = w(et);
      tt.value = tt.__value = "sft-dpo";
      var he = p(tt);
      he.value = he.__value = "sft-lora", Zo(et);
      var ne = p($e, 2), pe = p(w(ne)), rt = p(ne, 2);
      {
        var Dt = (j) => {
          var Be = Tu(), It = p(w(Be));
          We(It, () => o(y), (Sn) => q(y, Sn)), M(j, Be);
        };
        Z(rt, (j) => {
          o(T) === "sft-dpo" && j(Dt);
        });
      }
      var je = p(rt, 2), xt = p(w(je)), pr = p(je, 2), En = w(pr), br = p(pr, 2);
      G(
        (j, Be, It) => {
          Ee(O, "disabled", j), Ee(_e, "disabled", Be), Ee(br, "disabled", It);
        },
        [
          () => !o(b).trim() || o(a) !== null,
          () => !o(b).trim() || o(a) !== null,
          () => o(a) !== null || !o(S).trim() || !o(k).trim()
        ]
      ), We(Qe, () => o(b), (j) => q(b, j)), We(Me, () => o(c), (j) => q(c, j)), ue("click", O, () => we("Inspect capture", async () => {
        q(m, X(await Ne(t.host, "capture_inspect", { path: o(b).trim() })));
      })), ue("click", _e, () => we("Prepare dataset", async () => {
        await Ne(t.host, "prepare", {
          capture_paths: [o(b).trim()],
          out_dir: o(c).trim()
        }), q(k, `${o(c).trim()}/train_sft.jsonl`), q(y, `${o(c).trim()}/train_dpo.jsonl`), t.host.notifications.show({
          title: "Dataset prepared",
          description: o(c).trim(),
          tone: "success"
        });
      })), We(yt, () => o(S), (j) => q(S, j)), Xo(et, () => o(T), (j) => q(T, et.multiple ? po(o(T), j) : j)), We(pe, () => o(k), (j) => q(k, j)), We(xt, () => o(R), (j) => q(R, j)), cs(En, () => o(W), (j) => q(W, j)), ue("click", br, () => we("Plan job", async () => {
        const j = {
          base_model: o(S).trim(),
          recipe: o(T),
          train_sft_path: o(k).trim(),
          output_dir: o(R).trim(),
          export_gguf: o(W)
        };
        o(T) === "sft-dpo" && o(y).trim() && (j.train_dpo_path = o(y).trim());
        const Be = await Ne(t.host, "plan_job", j);
        t.host.notifications.show({ title: "Job planned", description: Be.id, tone: "success" }), q(r, "jobs");
      })), M(h, g);
    };
    Z(Ps, (h) => {
      o(r) === "jobs" ? h(Rs) : o(r) === "slot" ? h(Os, 1) : h(Cs, -1);
    });
  }
  G(
    (h) => {
      var g, A;
      ol(vt, h), I(oe, `Preemptions: ${((g = o(s)) == null ? void 0 : g.supervisor.preemptions_total) ?? 0 ?? ""} · Obs: 
        ${((A = o(s)) == null ? void 0 : A.supervisor.observation_state) ?? "unknown" ?? ""}`), Zt(Hr, 1, `tab ${o(r) === "jobs" ? "active" : ""}`, "svelte-1qah6rb"), I(As, `Jobs (${o(_).length ?? ""})`), Zt(qn, 1, `tab ${o(r) === "slot" ? "active" : ""}`, "svelte-1qah6rb"), Zt(Ol, 1, `tab ${o(r) === "prepare" ? "active" : ""}`, "svelte-1qah6rb"), Ee(Cl, "disabled", o(a) !== null);
    },
    [() => _s(t.host.appearance)]
  ), ue("click", Hr, () => q(r, "jobs")), ue("click", qn, () => q(r, "slot")), ue("click", Ol, () => q(r, "prepare")), ue("click", Cl, () => K(!0)), M(e, vt), hl();
}
kl(["click"]);
var Ou = /* @__PURE__ */ J('<section class="guardrails svelte-1d3b9og"><header class="hdr svelte-1d3b9og"><h3 class="svelte-1d3b9og"> </h3> <p class="sub svelte-1d3b9og">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class="grid svelte-1d3b9og"><label class="field toggle svelte-1d3b9og"><input type="checkbox"/> <span>Preempt active training immediately when local inference starts</span></label> <div class="field svelte-1d3b9og"><label for="md-auto-resume">Auto-resume idle cooldown (s, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-auto-resume" type="number" min="0" class="svelte-1d3b9og"/> <button class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-temp">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class="row svelte-1d3b9og"><input id="md-max-temp" type="number" min="0" max="110" class="svelte-1d3b9og"/> <button class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-min-disk">Min free disk headroom (GiB, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-min-disk" type="number" min="0" max="10000" class="svelte-1d3b9og"/> <button class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-power">Max Jetson INA3221 power (mW, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-max-power" type="number" min="0" max="1000000" class="svelte-1d3b9og"/> <button class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-wall">Max wall time per job (s, 0 or 60–604800)</label> <div class="row svelte-1d3b9og"><input id="md-max-wall" type="number" min="0" max="604800" class="svelte-1d3b9og"/> <button class="svelte-1d3b9og">Save</button></div></div></div></section>');
const Cu = {
  hash: "svelte-1d3b9og",
  code: '.guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:14px;padding:16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.sub.svelte-1d3b9og {font-size:0.85rem;margin:0;opacity:0.78;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;gap:6px;font-size:0.85rem;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type="number"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 8px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}'
};
function Du(e, t) {
  _l(t, !0), vs(e, Cu);
  const r = /* @__PURE__ */ Jn(() => t.host.config.visible.settings ?? {});
  let n = /* @__PURE__ */ F(!0), l = /* @__PURE__ */ F(0), a = /* @__PURE__ */ F(0), s = /* @__PURE__ */ F(0), i = /* @__PURE__ */ F(0), _ = /* @__PURE__ */ F(0), f = /* @__PURE__ */ F(null);
  Ca(() => {
    q(n, X(!!(o(r).preempt_on_inference ?? !0))), q(l, X(Number(o(r).auto_resume_idle_secs ?? 0))), q(a, X(Number(o(r).max_temp_celsius ?? 0))), q(s, X(Number(o(r).min_free_disk_gib ?? 0))), q(i, X(Number(o(r).max_power_mw ?? 0))), q(_, X(Number(o(r).max_wall_secs ?? 0)));
  });
  async function u(oe, hr) {
    q(f, X(oe));
    try {
      await t.host.config.requestMutation({ key: oe, value: hr }), t.host.notifications.show({
        title: "Guardrail updated",
        description: `${oe} = ${String(hr)}`,
        tone: "success"
      });
    } catch (Kt) {
      t.host.notifications.show({
        title: "Failed updating guardrail",
        description: Kt instanceof Error ? Kt.message : String(Kt),
        tone: "error"
      });
    } finally {
      q(f, null);
    }
  }
  var v = Ou(), b = w(v), m = w(b), c = te(m, !0), S = p(b, 2), T = w(S), k = w(T), y = p(T, 2), R = p(w(y), 2), W = w(R), Y = p(W, 2), $ = p(y, 2), N = p(w($), 2), V = w(N), K = p(V, 2), we = p($, 2), ye = p(w(we), 2), vt = w(ye), dt = p(vt, 2), Yt = p(we, 2), Br = p(w(Yt), 2), cr = w(Br), _r = p(cr, 2), xn = p(Yt, 2), kn = p(w(xn), 2), Vr = w(kn), Gr = p(Vr, 2);
  G(
    (oe) => {
      ol(v, oe), I(c, t.section.title), Ee(k, "disabled", o(f) === "preempt_on_inference"), Ee(Y, "disabled", o(f) === "auto_resume_idle_secs"), Ee(K, "disabled", o(f) === "max_temp_celsius"), Ee(dt, "disabled", o(f) === "min_free_disk_gib"), Ee(_r, "disabled", o(f) === "max_power_mw"), Ee(Gr, "disabled", o(f) === "max_wall_secs");
    },
    [() => _s(t.host.appearance)]
  ), ue("change", k, () => u("preempt_on_inference", o(n))), cs(k, () => o(n), (oe) => q(n, oe)), We(W, () => o(l), (oe) => q(l, oe)), ue("click", Y, () => u("auto_resume_idle_secs", o(l))), We(V, () => o(a), (oe) => q(a, oe)), ue("click", K, () => u("max_temp_celsius", o(a))), We(vt, () => o(s), (oe) => q(s, oe)), ue("click", dt, () => u("min_free_disk_gib", o(s))), We(cr, () => o(i), (oe) => q(i, oe)), ue("click", _r, () => u("max_power_mw", o(i))), We(Vr, () => o(_), (oe) => q(_, oe)), ue("click", Gr, () => u("max_wall_secs", o(_))), M(e, v), hl();
}
kl(["change", "click"]);
async function Lu(e) {
  return {
    pages: {
      jobs: ({ element: t, host: r, page: n }) => {
        const l = Kl(Ru, {
          target: t,
          props: { host: r, page: n }
        });
        return { unmount: () => Ql(l) };
      }
    },
    configSections: {
      guardrails: ({ element: t, host: r, section: n }) => {
        const l = Kl(Du, {
          target: t,
          props: { host: r, section: n }
        });
        return { unmount: () => Ql(l) };
      }
    }
  };
}
export {
  Lu as registerMeshPluginUi
};
