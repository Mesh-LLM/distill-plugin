var mo = Object.defineProperty;
var wn = (e) => {
  throw TypeError(e);
};
var go = (e, t, r) => t in e ? mo(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var He = (e, t, r) => go(e, typeof t != "symbol" ? t + "" : t, r), ys = (e, t, r) => t.has(e) || wn("Cannot " + r);
var b = (e, t, r) => (ys(e, t, "read from private field"), r ? r.call(e) : t.get(e)), de = (e, t, r) => t.has(e) ? wn("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Ge = (e, t, r, a) => (ys(e, t, "write to private field"), a ? a.call(e, r) : t.set(e, r), r), te = (e, t, r) => (ys(e, t, "access private method"), r);
var ua = Array.isArray, xo = Array.prototype.indexOf, Na = Array.prototype.includes, as = Array.from, Wn = Object.defineProperty, kr = Object.getOwnPropertyDescriptor, yo = Object.getOwnPropertyDescriptors, kn = Object.prototype, wo = Array.prototype, Qn = Object.getPrototypeOf, Os = Object.isExtensible, ko = Object.prototype.hasOwnProperty;
const Ms = () => {
};
function So(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function jo() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Sn(e, t) {
  if (Array.isArray(e))
    return e;
  if (!(Symbol.iterator in Object(e))) {
    const a = Math.min(
      t,
      /** @type {ArrayLike<T>} */
      e.length
    );
    return Array.from({ length: a }, (s, i) => (
      /** @type {ArrayLike<T>} */
      e[i]
    ));
  }
  const r = [];
  for (
    const a of
    /** @type {Iterable<T>} */
    e
  )
    if (r.push(a), r.length === t) break;
  return r;
}
const je = 2, oa = 4, Po = 1 << 24, Xt = 16, At = 32, Lt = 64, Kn = 128, Il = 256, Ct = 512, Be = 2048, wt = 4096, mt = 8192, tt = 16384, Kr = 32768, Gl = 1 << 25, qa = 65536, Ns = 1 << 17, pl = 1 << 19, Ye = 1 << 28, Eo = 1 << 20, ll = 1 << 21, Ra = 1 << 22, Bt = 1 << 23, qo = 1 << 27, Ut = 1 << 26, Xa = Symbol("$state"), Yn = Symbol("component"), Tl = Symbol("attributes"), Ls = Symbol("class"), Cs = Symbol("style"), Qa = Symbol("text"), Dl = Symbol("form reset"), Wc = Symbol("hmr anchor"), Ro = 1, To = 2, Zn = 4, Do = 8, Oo = 16, Mo = 1, Xn = {}, ht = Symbol("uninitialized"), No = "http://www.w3.org/1999/xhtml";
function Lo(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Co(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ao(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function $n(e) {
  return e === this.v;
}
function zo(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ei(e) {
  return !zo(e, this.v);
}
function Io(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Go(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Fo(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Jo(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Bo(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Uo(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ti(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function Vo(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ho(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Wo(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Qo(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let Ta = !1;
let an = !1, ra = [];
function ri() {
  var e = ra;
  ra = [], So(e);
}
function ln(e) {
  if (ra.length === 0 && !$a) {
    var t = ra;
    queueMicrotask(() => {
      t === ra && ri();
    });
  }
  ra.push(e);
}
function Ko() {
  for (; ra.length > 0; )
    ri();
}
const Yo = -6145;
function kt(e, t) {
  e.f = e.f & Yo | t;
}
function _l(e) {
  (e.f & Ct) !== 0 || e.edges === null ? kt(e, 0) : kt(e, wt);
}
let Tt = null;
function Fl(e) {
  Tt = e;
}
function er(e, t = !1, r) {
  Tt = {
    p: Tt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      Pe
    ),
    l: null
  };
}
function tr(e) {
  var t = (
    /** @type {ComponentContext} */
    Tt
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Pi(a);
  }
  return t.i = !0, Tt = t.p, ai(e);
}
function ai(e = {}) {
  return Wn(e, Yn, { value: !0 }), e;
}
function li() {
  return !0;
}
let si = null;
function Zo(e, t, r, a) {
  var s = t.map(sn);
  {
    a(s);
    return;
  }
}
function Xo(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function sn(e) {
  var t = je | Be;
  return Pe !== null && (Pe.f |= pl), {
    ctx: Tt,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: $n,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: (
      /** @type {V} */
      ht
    ),
    wv: 0,
    parent: Pe,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function _e(e) {
  const t = /* @__PURE__ */ sn(e);
  return zi(t), t;
}
// @__NO_SIDE_EFFECTS__
function As(e) {
  const t = /* @__PURE__ */ sn(e);
  return t.equals = ei, t;
}
function $o(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      $t(
        /** @type {Effect} */
        t[r]
      );
  }
}
function nn(e) {
  var t = Pe, r = e.parent;
  if (!hr && r !== null && e.v !== ht && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (tt | mt)) !== 0)
    return Lo(), _l(e), e.v;
  Yr(r);
  try {
    return $o(e), Vi(e);
  } finally {
    Yr(t);
  }
}
function Jl(e) {
  if (hn(e)) {
    var t = Ce == null ? void 0 : Ce.records, r = t == null ? void 0 : t.get(e), a = r === void 0 ? null : Bi(e);
    if (r !== void 0 && Hs(r.deps, r.dv, a)) {
      if (va(a)) return;
      t.delete(e), Wi(e, r);
    } else
      nn(e);
  }
}
function ed(e) {
  var t;
  if (e.effects !== null)
    for (const r of e.effects)
      (r.teardown || (r.f & qo) !== 0) && ((t = r.teardown) == null || t.call(r), r.fn !== null && (r.teardown = Ms), bn(r), un(r));
}
function ni(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && ol(t);
}
let da = null, _a = null, ke = null, El = null, me = null;
function zs(e) {
  me = e;
}
function Bl(e) {
  var t = me = {
    reverted_values: new Map(me == null ? void 0 : me.reverted_values),
    derived_cache: null,
    parent: me
  };
  for (const [r, a] of e ?? []) t.reverted_values.set(r, a);
  return t;
}
function on(e, t) {
  var i;
  for (var r = me; r !== null; r = r.parent) {
    var a = r.reverted_values;
    if (t !== void 0) {
      var s = a.get(e);
      if (s === void 0 || s.v === Ka(e)) continue;
      a.set(t, {
        v: t.v,
        wv: _n(),
        e: !1,
        assigned: !1
      });
    }
    a.delete(e), (i = r.derived_cache) == null || i.clear();
  }
}
let rt = null;
function Ka(e) {
  return e.v;
}
let Ce = null, Is = null;
var td = /* @__PURE__ */ new Set();
let $a = !1, el = null, Ol = null;
var jn = 0, Ml = 0;
function dn() {
  return ++Ml;
}
let rd = 1, ws = null, ad = 0;
const Gs = [], Ul = [];
function ld(e) {
  for (let t = Ul.length - 1; t >= 0; t--)
    e.wv >= Ul[t] && Gs[t].push(e);
}
var dl, vl, Jr, vr, xa, Kt, qt, Sr, jr, $s, en, W, ii, Nl, oi, di, vi, sd, ui, ci, fi, Fs, Ll, wr, nd, Js, Cl, Bs, id, Ya;
const $l = class $l {
  constructor() {
    de(this, W);
    He(this, "id", rd++);
    /** True as soon as `#process` was called */
    He(this, "started", !1);
    He(this, "linked", !0);
    /** @type {Batch | null} */
    He(this, "prev", null);
    /** @type {Batch | null} */
    He(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>> | null} */
    He(this, "async_deriveds", null);
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    He(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    He(this, "previous", /* @__PURE__ */ new Map());
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    He(this, "records", null);
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    He(this, "folded", []);
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    de(this, dl, null);
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    de(this, vl, null);
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number> | null}
     */
    de(this, Jr, null);
    /**
     * Effects whose async work settled, waiting to be removed from `#pending`
     * when this batch starts processing (so another batch flushing first doesn't
     * treat this batch's boundary work as rendered before it flushes)
     * @type {Effect[]}
     */
    de(this, vr, []);
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    de(this, xa, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number> | null}
     */
    de(this, Kt, null);
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * stamps ancestor branches/roots with the pass's `traversal_version` (see `#resolve`) —
     * is deferred until the batch is processed.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    de(this, qt, []);
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect> | null}
     */
    de(this, Sr, null);
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect> | null}
     */
    de(this, jr, null);
    He(this, "is_fork", !1);
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    He(this, "merged", null);
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch> | null}
     */
    He(this, "merge_requests", null);
    de(this, $s, !1);
    de(this, en, !1);
    _a === null ? da = _a = this : (_a.next = this, this.prev = _a), _a = this;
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
      if (te(this, W, Nl).call(this, r)) return !0;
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
    (b(this, Sr) ?? Ge(this, Sr, /* @__PURE__ */ new Set())).add(t), (r = b(this, jr)) == null || r.delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    var r, a;
    ((r = b(this, Sr)) != null && r.delete(t) || !((a = b(this, jr)) != null && a.has(t)) && ((t.f & Ye) !== 0 || Ta)) && this.revalidate_branch(t), (b(this, jr) ?? Ge(this, jr, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * Sync mode only (remove once non-async mode is removed)
   */
  get has_skipped_branches() {
    return b(this, Sr) !== null && b(this, Sr).size > 0;
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    (b(this, jr) ?? Ge(this, jr, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var a = r.f;
      (a & (tt | mt)) === 0 && !te(this, W, Nl).call(this, r) && ((a & (At | Lt | Ns)) === 0 && r.fn !== null && this.schedule(r, wt), this.revalidate_branch(r));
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
  capture(t, r, a, s = !1, i = null) {
    var f;
    var o = this.previous.get(t), u = fd(this, t);
    o === void 0 && (o = u == null ? void 0 : u.previous.get(t), o === void 0 && (t.v !== ht || (t.f & (je | Ra)) === 0) && (o = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Bt) !== 0,
      assigned: (t.f & Ut) !== 0
    }), o !== void 0 && this.previous.set(t, o)), hr ? on(t) : o !== void 0 && (me == null || me.reverted_values.set(t, o), (f = me == null ? void 0 : me.derived_cache) == null || f.clear());
    var p = {
      v: r,
      wv: a ? t.wv : _n(),
      e: s,
      // a write to a derived is an assignment
      assigned: (t.f & je) !== 0,
      async: (t.f & Ra) !== 0
    };
    this.current.set(t, p), ql && (Ir ?? (Ir = /* @__PURE__ */ new Set())).add(t), a && pn(), !this.is_fork && u !== null && u.previous.set(t, p), !this.is_fork && !a && u === null && pd(t, p), a || (Ml++, this.mark(t, Be, i));
  }
  deactivate() {
    ke = El = Ce = null;
  }
  flush() {
    var t = Bl(this.previous);
    try {
      te(this, W, di).call(this), Ta && td.size > 0;
    } finally {
      jn = 0, Is = null, el = null, Ol = null, me = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    te(this, W, Js).call(this, b(this, vl)), te(this, W, Ya).call(this), (t = b(this, xa)) == null || t.resolve();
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
    (b(this, dl) ?? Ge(this, dl, /* @__PURE__ */ new Map())).set(
      t,
      Ft != null && Ft.size ? Ft : null
    );
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    (b(this, vl) ?? Ge(this, vl, /* @__PURE__ */ new Map())).set(
      t,
      Ft != null && Ft.size ? Ft : null
    );
  }
  settled() {
    return (b(this, xa) ?? Ge(this, xa, jo())).promise;
  }
  static ensure() {
    if (ke === null) {
      const t = ke = new $l();
      El === null && !$a && ln(() => {
        t.started || t.flush();
      });
    }
    return ke;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    ke = this, Ce = this, ws !== this.id && (ws = null);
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
    return Ce === this ? t() : hd(() => (this.activate(), t()));
  }
  /**
   * The record of `reaction` in this batch's view of the world, i.e. that of this batch
   * or of the (earlier) batches whose changes it includes, if any
   * @param {Reaction} reaction
   * @returns {BatchRecord | undefined}
   */
  get_record(t) {
    var a;
    var r = (a = this.records) == null ? void 0 : a.get(t);
    return r;
  }
  /**
   * @param {Value} signal
   * @param {number} status should be DIRTY or MAYBE_DIRTY
   * @param {Effect[] | null} [updated_during_traversal]
   * @returns {void}
   */
  mark(t, r, a = null) {
    var s = t.reactions;
    if (s !== null)
      for (var i = s.length, o = 0; o < i; o++) {
        var u = s[o], p = u.f, f = (p & Be) === 0;
        if ((p & je) !== 0) {
          f && kt(u, r);
          var v = (
            /** @type {Derived} */
            u
          );
          v.mv !== Ml && (v.mv = Ml, this.mark(v, wt, a));
        } else if (f) {
          var c = (
            /** @type {Effect} */
            u
          );
          (p & Xt) !== 0 && Mt !== null && (kt(c, r), Mt.add(c)), a !== null ? (kt(c, r), a.push(c)) : this.schedule(c, r);
        }
      }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed.
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(t, r) {
    if (Is = t, El === this || !this.started && !this.is_fork && t === ye) {
      te(this, W, Cl).call(this, t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && Ce === null) {
      te(this, W, Cl).call(this, t, r);
      return;
    }
    (t.f & ll) === 0 && (r = wt), te(this, W, Ll).call(this, t, r);
  }
};
dl = new WeakMap(), vl = new WeakMap(), Jr = new WeakMap(), vr = new WeakMap(), xa = new WeakMap(), Kt = new WeakMap(), qt = new WeakMap(), Sr = new WeakMap(), jr = new WeakMap(), $s = new WeakMap(), en = new WeakMap(), W = new WeakSet(), ii = function() {
  return !1;
}, /**
 * Whether `effect` is a branch that this batch skips, that only exists offscreen for other batches,
 * or that a batch whose writes are part of this batch's view skips (unless this batch selected it)
 * @param {Effect} effect
 */
Nl = function(t) {
  var s, i, o, u;
  if ((s = b(this, Sr)) != null && s.has(t)) return !0;
  if ((i = b(this, jr)) != null && i.has(t)) return !1;
  if ((t.f & Ye) !== 0) return !0;
  for (var r = this.folded.length - 1; r >= 0; r--) {
    var a = this.folded[r];
    if ((o = b(a, Sr)) != null && o.has(t)) return !0;
    if ((u = b(a, jr)) != null && u.has(t)) return !1;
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
oi = function(t) {
  var r = [];
  for (const o of b(this, qt))
    if (!((o.f & (tt | mt)) !== 0 || (o.f & (Be | wt)) === 0)) {
      for (var a = o, s = !1; a.parent !== null; ) {
        a = a.parent;
        var i = a.f;
        if ((i & (Lt | At)) !== 0) {
          if (a.wv === t) {
            s = !0;
            break;
          }
          a.wv = t;
        }
      }
      s || r.push(a);
    }
  return Ge(this, qt, []), r;
}, di = function() {
  var r;
  for (var t = this; t !== null; )
    t = te(r = t, W, vi).call(r);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
vi = function() {
  var j, T, P, L, Q, K;
  if (ke = El = this, b(this, Jr) !== null && b(this, vr).length > 0) {
    for (const k of b(this, vr)) {
      var t = b(this, Jr).get(k) ?? 0;
      t <= 1 ? b(this, Jr).delete(k) : b(this, Jr).set(k, t - 1);
    }
    b(this, vr).length = 0;
  }
  if ((j = me == null ? void 0 : me.derived_cache) == null || j.clear(), this.started = !0, ws = this.id, b(this, Kt) !== null) {
    for (const [k, R] of b(this, Kt)) te(this, W, Cl).call(this, k, R);
    b(this, Kt).clear();
  }
  this.activate();
  for (var r = el = [], a = [], s = Ol = []; b(this, qt).length > 0; ) {
    jn++ > 1e3 && (te(this, W, Ya).call(this), ud());
    var i = ++ad, o = te(this, W, oi).call(this, i);
    Gs.push(o), Ul.push(i);
    try {
      for (let k = 0; k < o.length; k++) {
        var u = o[k];
        (u.f & tt) === 0 && te(this, W, ui).call(this, u, r, a, i);
      }
    } catch (k) {
      const R = te(this, W, ii).call(this);
      if (R)
        te(this, W, wr).call(this, a), te(this, W, wr).call(this, r), te(this, W, wr).call(this, b(this, qt)), te(this, W, wr).call(this, s);
      else {
        for (const V of b(this, qt))
          kt(V, 0);
        for (const V of s)
          kt(V, 0);
      }
      Ge(this, qt, []);
      for (const V of o)
        pi(V);
      throw R || this.discard(), k;
    } finally {
      Gs.pop(), Ul.pop();
    }
    if (b(this, qt).length > 0) {
      for (const k of a) b(this, qt).push(k);
      for (const k of r) b(this, qt).push(k);
      a.length = 0, r.length = 0;
    }
  }
  if (ke = null, s.length > 0) {
    var p = $l.ensure();
    for (const k of s)
      (k.f & (Be | wt)) !== 0 && p.schedule(k, wt);
  }
  if (el = null, Ol = null, this.merge_requests !== null && this.merge_requests.size > 0) {
    const k = Array.from(this.merge_requests, Xo).filter((R) => R !== this && R.linked && !R.is_fork).sort((R, V) => R.id - V.id);
    if (this.merge_requests.clear(), k.length > 0) {
      te(this, W, wr).call(this, a), te(this, W, wr).call(this, r);
      for (var f = this, v = k.length; v--; ) {
        var c = k[v];
        c !== f && (te(T = c, W, Fs).call(T, f), f = c);
      }
      return f;
    }
  }
  const h = te(this, W, ci).call(this);
  if (h)
    return te(this, W, wr).call(this, a), te(this, W, wr).call(this, r), te(P = h, W, Fs).call(P, this), h;
  te(this, W, Bs).call(this, !0), te(this, W, Js).call(this, b(this, dl));
  var y = ql, S = Ir;
  try {
    ql = !0;
    var G = Pn(a);
    Pn(r, G);
  } finally {
    ql = y, Ir = S;
  }
  (L = b(this, xa)) == null || L.resolve();
  var _ = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    ke
  );
  if (!((Q = b(this, Jr)) != null && Q.size) && (b(this, qt).length === 0 || _ !== null) && te(this, W, Ya).call(this), _ !== null && me !== null)
    for (const [k, R] of me.reverted_values)
      ((K = _.previous.get(k)) == null ? void 0 : K.wv) !== R.wv && me.reverted_values.delete(k);
  return _;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
sd = function(t) {
}, /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {Effect[]} effects
 * @param {Effect[]} render_effects
 * @param {number} version
 */
ui = function(t, r, a, s) {
  t.wv = s - 1;
  for (var i = t.first; i !== null; ) {
    var o = i.f, u = (o & (At | Lt)) !== 0, p = u && i.wv < s, f = p || (o & (mt | Ns)) !== 0 || te(this, W, Nl).call(this, i);
    if (!f && i.fn !== null) {
      u ? (o & Lt) !== 0 && (i.wv = s - 1) : (o & oa) !== 0 ? r.push(i) : (o & Eo) !== 0 ? a.push(i) : hn(i) && ol(i);
      var v = i.first;
      if (v !== null) {
        i = v;
        continue;
      }
    }
    for (; i !== null; ) {
      var c = i.next;
      if (c !== null) {
        i = c;
        break;
      }
      i = i.parent;
    }
  }
}, ci = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && te(this, W, fi).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
fi = function(t) {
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
Fs = function(t) {
  var a, s, i;
  if (t.merge_requests !== null) {
    for (const o of t.merge_requests) (this.merge_requests ?? (this.merge_requests = /* @__PURE__ */ new Set())).add(o);
    t.merge_requests.clear();
  }
  for (const [o, u] of t.current) {
    if (!this.previous.has(o)) {
      const p = t.previous.get(o);
      p && this.previous.set(o, p);
    }
    this.current.set(o, u);
  }
  for (const [o, u] of t.records ?? [])
    (o.f & Xt) === 0 && ((a = this.records) == null || a.get(o), (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(o, u), (s = t.records) == null || s.delete(o));
  if (b(t, vr).length > 0) {
    for (const o of b(t, vr))
      b(this, vr).push(o);
    b(t, vr).length = 0;
  }
  if (b(t, Kt) !== null) {
    for (const [o, u] of b(t, Kt))
      te(this, W, Ll).call(this, o, u);
    b(t, Kt).clear();
  }
  const r = () => t.discard();
  this.oncommit(r), this.ondiscard(r), t.merged = this, te(i = t, W, Ya).call(i);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
Ll = function(t, r) {
  var a;
  (r === Be || ((a = b(this, Kt)) == null ? void 0 : a.get(t)) !== Be) && (b(this, Kt) ?? Ge(this, Kt, /* @__PURE__ */ new Map())).set(t, r);
}, /**
 * @param {Effect[]} effects
 */
wr = function(t) {
  for (var r = 0; r < t.length; r += 1) {
    var a = t[r], s = a.f & (Be | wt);
    s !== 0 && (te(this, W, Ll).call(this, a, a.dv === null ? wt : s), kt(a, 0));
  }
}, nd = function() {
}, /**
 * Runs the commit/discard callbacks.
 * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
 * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
 * run's view, like they would have during the run: of the values that the current teardown context
 * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
 * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
 * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null} callbacks
 */
Js = function(t) {
  t === null || t.size === 0 || (ia(() => {
    for (const [a, s] of t) {
      if (s === null) {
        a(this);
        continue;
      }
      var r = Bl();
      for (const [i, o] of s)
        r.reverted_values.has(i) && r.reverted_values.set(i, o);
      try {
        a(this);
      } finally {
        me = r.parent;
      }
    }
  }), t.clear());
}, /**
 * @param {Effect} effect
 * @param {number} status
 */
Cl = function(t, r) {
  (t.f & Be) === 0 && kt(t, r), b(this, qt).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
Bs = function(t = !1) {
  var r = this.records;
  if (r !== null) {
    this.records = null;
    for (const [s, i] of r)
      if ((s.f & (je | tt)) === 0) {
        var a = !1;
        t && !a && Wi(s, i), ev(s);
      }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
id = function() {
}, Ya = function() {
  if (this.linked) {
    var t = this.prev, r = this.next;
    t === null ? da = r : t.next = r, r === null ? _a = t : r.prev = t, this.linked = !1, te(this, W, Bs).call(this);
  }
};
let qr = $l, od = null;
function dd(e) {
  return vd(e);
}
function vd(e) {
  var t = $a, r = Ce !== ke ? Ce : null;
  $a = !0;
  try {
    for (var a; ; ) {
      if (Ko(), ke === null)
        return (
          /** @type {T} */
          a
        );
      ke.flush();
    }
  } finally {
    $a = t, Ce = r;
  }
}
function ud() {
  try {
    Uo();
  } catch (e) {
    ns(e, Is);
  }
}
var ql = !1, Ir = null;
let Mt = null, Ft = null;
function cd(e) {
  if ((e.f & (oa | Kr)) !== oa) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function Pn(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var a = 0; a < r; ) {
    var s = e[a++];
    if ((s.f & (tt | mt)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !(ke != null && ke.is_skipped(s)) && !cd(s) && hn(s)) {
      Mt = /* @__PURE__ */ new Set();
      var i = il;
      if (ol(s), s.edges === null && s.first === null && s.nodes === null && s.teardown === null && s.ac === null && is(s), (Mt == null ? void 0 : Mt.size) > 0) {
        var o = me;
        t !== null && Bl(t);
        var u = Ft;
        Ft = new Map(t);
        try {
          for (const f of Mt) {
            if ((f.f & (tt | mt)) !== 0 || ke != null && ke.is_skipped(f)) continue;
            const v = [f];
            let c = f.parent;
            for (; c !== null; )
              Mt.has(c) && (Mt.delete(c), v.push(c)), c = c.parent;
            for (let h = v.length - 1; h >= 0; h--) {
              const y = v[h];
              (y.f & (tt | mt)) !== 0 || ke != null && ke.is_skipped(y) || ol(y);
            }
          }
        } finally {
          Ft = u, Mt == null || Mt.clear(), me = o;
        }
      }
      if (il !== i && ke !== null && Ir !== null)
        for (const f of Ir) {
          var p = ke.current.get(f);
          p !== void 0 && p.wv > i && (t ?? (t = /* @__PURE__ */ new Map())).set(f, p);
        }
    }
    Ir == null || Ir.clear();
  }
  return Mt = null, t;
}
function fd(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); )
    r = r.next;
  return r;
}
function pd(e, t) {
  pn(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Bt : e.f & ~Bt, (e.f & je) !== 0 && (e.f |= Ut, _l(
    /** @type {Derived} */
    e
  ));
}
let _d = !1;
function hd(e) {
  var t = Ce;
  Ce = null;
  try {
    return e();
  } finally {
    Ce = t;
  }
}
function pi(e, t) {
  kt(e, 0);
  for (var r = e.first; r !== null; )
    pi(r), r = r.next;
}
function sl(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: $n,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function q(e, t) {
  const r = sl(e);
  return zi(r), r;
}
// @__NO_SIDE_EFFECTS__
function bd(e, t = !1, r = !0) {
  const a = sl(e);
  return t || (a.equals = ei), a;
}
function na(e) {
  if (ye !== null) {
    var t = ye.f;
    ((t & Ns) !== 0 || !fr && (t & (je | Xt | Ra)) !== 0) && li() && (pr === null || !pr.has(e)) && Wo();
  }
}
function w(e, t) {
  return na(e), Nt(e, t);
}
function Nt(e, t) {
  return Us(e, t, Ol);
}
function Us(e, t, r = null) {
  var a = e.equals(t) && (e.f & Bt) === 0, s = rt == null ? void 0 : rt.get(e);
  if (!a || s !== void 0) {
    var i = qr.ensure();
    (e.f & (je | Be | Ut)) === (je | Be) && nn(
      /** @type {Derived} */
      e
    ), i.capture(e, t, a, !1, r), Pe !== null && (Pe.f & (Be | wt | At | Lt)) === 0 && Wd(e);
  } else hr && on(e);
  return t;
}
function tl(e) {
  Nt(e, e.v + 1);
}
function En(e) {
  var t = hr && e.wv <= os ? me == null ? void 0 : me.reverted_values.get(e) : void 0;
  return (t ?? (rt == null ? void 0 : rt.get(e)) ?? e).v;
}
function bt(e) {
  if (typeof e != "object" || e === null || Xa in e || Yn in e)
    return e;
  const t = Qn(e);
  if (t !== kn && t !== wo)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ua(e), s = /* @__PURE__ */ q(0), i = Er, o = (f) => {
    if (Er === i)
      return f();
    var v = ye, c = Er;
    _r(null), Tn(i);
    var h = f();
    return _r(v), Tn(c), h;
  }, u = (
    /** @type {any} */
    e
  );
  a && r.set("length", /* @__PURE__ */ q(
    /** @type {any[]} */
    e.length
  ));
  var p = (f, v) => o(() => {
    var c = v != null && v.writable ? v.value : ht, h = /* @__PURE__ */ q(c);
    try {
      h.v = bt(c);
    } catch {
    }
    return h;
  });
  return new Proxy(u, {
    defineProperty(f, v, c) {
      (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && Vo(), na(s);
      var h = r.get(v);
      return h === void 0 ? o(() => {
        var y = /* @__PURE__ */ q(c.value);
        return r.set(v, y), y;
      }) : Nt(h, bt(c.value)), !0;
    },
    deleteProperty(f, v) {
      na(s);
      var c = r.get(v);
      if (c === void 0) {
        var h = kr(f, v);
        if (h === void 0) return !0;
        c = p(v, h), r.set(v, c);
      } else if (Ka(c) === ht)
        return hr && on(c, s), !0;
      return Nt(c, ht), tl(s), !0;
    },
    get(f, v, c) {
      if (v === Xa)
        return e;
      var h = r.get(v);
      if (h === void 0) {
        var y = v in f, S = y ? kr(f, v) : void 0;
        (!y || S != null && S.writable || !S && ye !== null) && (h = o(() => {
          var _ = S ? bt(f[v]) : ht, j = /* @__PURE__ */ q(_);
          return j;
        }), r.set(v, h));
      }
      if (h !== void 0) {
        var G = l(h);
        return G !== ht ? G : Reflect.get(
          t,
          v,
          c
        );
      }
      return Reflect.get(f, v, c);
    },
    getOwnPropertyDescriptor(f, v) {
      var S;
      (S = this.has) == null || S.call(this, f, v);
      var c = Reflect.getOwnPropertyDescriptor(f, v), h = r.get(v);
      if (h === void 0 && c === void 0 && ye !== null && (h = p(v, c), r.set(v, h)), h !== void 0) {
        var y = l(h);
        if (y === ht)
          return;
        if (c && "value" in c)
          c.value = y;
        else
          return {
            enumerable: !0,
            configurable: !0,
            value: y,
            writable: !0
          };
      }
      return c;
    },
    has(f, v) {
      var S;
      if (v === Xa)
        return !0;
      var c = r.get(v), h = c === void 0 && Reflect.has(f, v);
      if (c !== void 0 || (Pe !== null || ye !== null) && (!h || (S = kr(f, v)) != null && S.writable)) {
        c === void 0 && (c = o(() => {
          var G = h ? bt(f[v]) : ht, _ = /* @__PURE__ */ q(G);
          return _;
        }), r.set(v, c));
        var y = l(c);
        return y !== ht || v in t;
      }
      return h;
    },
    set(f, v, c, h) {
      na(s);
      var y = r.get(v), S = kr(f, v), G = y === void 0 ? S !== void 0 : Ka(y) !== ht;
      if (!G && S === void 0 && v in f) {
        var _ = kr(t, v) ?? kr(kn, v);
        if (!(_ != null && _.writable) || !Os(f)) return !0;
      }
      if (a && v === "length")
        for (var j = c; j < Ka(
          /** @type {Source<number>} */
          y
        ); j += 1) {
          var T = r.get(j + "");
          T === void 0 && j in f && (T = p(j + "", kr(f, j)), r.set(j + "", T)), T !== void 0 && Nt(T, ht);
        }
      if (y === void 0)
        (!G || S != null && S.writable) && (y = p(v, S), Nt(y, bt(c)), r.set(v, y));
      else {
        var P = o(() => bt(c));
        Nt(y, P);
      }
      if (S != null && S.set && S.set.call(h, c), !G) {
        if (a && typeof v == "string" && md(v)) {
          var L = (
            /** @type {Source<number>} */
            r.get("length")
          ), Q = Number(v);
          Q >= Ka(L) && Nt(L, Q + 1);
        }
        tl(s);
      }
      return !0;
    },
    ownKeys(f) {
      l(s);
      var v = Reflect.ownKeys(f).filter((y) => {
        var S = r.get(y);
        return S === void 0 || En(S) !== ht;
      });
      for (var [c, h] of r)
        En(h) !== ht && !ko.call(f, c) && v.push(c);
      return v;
    },
    setPrototypeOf() {
      Ho();
    }
  });
}
function md(e) {
  var t = +e >>> 0;
  return t !== 4294967295 && String(t) === e;
}
function Vl(e) {
  try {
    if (e !== null && typeof e == "object" && Xa in e)
      return e[Xa];
  } catch {
  }
  return e;
}
function _i(e, t) {
  return Object.is(Vl(e), Vl(t));
}
var qn, hi = ti, bi = ti;
function gd() {
  if (qn === void 0) {
    qn = window;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    hi = kr(t, "firstChild").get, bi = kr(t, "nextSibling").get, Os(e) && (e[Ls] = void 0, e[Tl] = null, e[Cs] = void 0, e.__e = void 0), Os(r) && (r[Qa] = void 0);
  }
}
function xd(e) {
  return document.createTextNode(e);
}
function Da() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function nl(e) {
  return (
    /** @type {TemplateNode | null} */
    hi.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function hl(e) {
  return (
    /** @type {TemplateNode | null} */
    bi.call(e)
  );
}
function d(e, t) {
  return /* @__PURE__ */ nl(e);
}
function St(e, t = !1) {
  {
    var r = /* @__PURE__ */ nl(e);
    return kd(r) && ji(r) === "" ? /* @__PURE__ */ hl(r) : r;
  }
}
function x(e, t = !1) {
  return /* @__PURE__ */ nl(e);
}
function n(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ hl(a);
  return a;
}
function yd(e) {
  e.textContent = "";
}
function mi() {
  if (Ft === null) return !1;
  var e = (
    /** @type {Effect} */
    Pe.f
  );
  return (e & Kr) !== 0;
}
function gi(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Hl() {
  return document.createDocumentFragment();
}
function wd(e = "") {
  return document.createComment(e);
}
function xi(e, t, r = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function kd(e) {
  return e instanceof Comment;
}
function yi(e) {
  return e.nodeName;
}
function wi(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function ki(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function Rr(e, t) {
  return e.appendChild(t);
}
function ls(e, t) {
  e.before(t);
}
function Si(e) {
  e.remove();
}
function Sd(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function jd(e, t) {
  e.textContent = t;
}
function Pd(e, t) {
  e.nodeValue = t;
}
function ji(e) {
  return e.nodeValue;
}
function Ed(e, t) {
  if (t == null && typeof /** @type {any} */
  e.value == "number") {
    e.removeAttribute("value");
    return;
  }
  e.value = t ?? "";
}
function qd(e, t) {
  e.checked = t;
}
function Rd(e, t) {
  return e.getAttribute(t);
}
function ss(e, t) {
  e.removeAttribute(t);
}
function Td(e, t) {
  return e.hasAttribute(t);
}
function Dd(e, t) {
  e.innerHTML = t;
}
function Od(e, t) {
  return document.importNode(e, t);
}
function Md(e, t) {
  e.style.cssText = t;
}
function Nd(e) {
  var t = Pe;
  if (t === null)
    return e;
  if ((t.f & Kr) === 0 && (t.f & oa) === 0)
    throw e;
  ns(e, t);
}
function ns(e, t) {
  if (e === Xn)
    throw e;
  if (!(t !== null && (t.f & tt) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Kn) !== 0 && (t.f & (tt | Gl)) === 0) {
        if ((t.f & Kr) === 0)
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
function Ld(e) {
  Pe === null && (ye === null && Bo(), Jo()), hr && Fo();
}
function Cd(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Zr(e, t) {
  var r = Pe;
  r !== null && (r.f & mt) !== 0 && (e |= mt);
  var a = {
    ctx: Tt,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Be | Ct,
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
    r: si
  }, s = a;
  if ((e & oa) !== 0)
    el !== null ? el.push(a) : qr.ensure().schedule(a, Be);
  else if (t !== null) {
    try {
      ol(a);
    } catch (o) {
      throw $t(a), o;
    }
    s.edges === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & pl) === 0 && (s = s.first, (e & Xt) !== 0 && (e & qa) !== 0 && s !== null && (s.f |= qa));
  }
  if (s !== null && (s.parent = r, r !== null && Cd(s, r), ye !== null && (ye.f & je) !== 0 && (e & Lt) === 0)) {
    var i = (
      /** @type {Derived} */
      ye
    );
    (i.effects ?? (i.effects = [])).push(s);
  }
  return a;
}
function Ad() {
  return ye !== null && !fr;
}
function zd(e) {
  const t = Zr(0, null);
  return kt(t, 0), t.teardown = e, t;
}
function Id(e) {
  Ld();
  var t = (
    /** @type {Effect} */
    Pe.f
  ), r = !ye && (t & At) !== 0 && Tt !== null && !Tt.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Tt
    );
    (a.e ?? (a.e = [])).push(e);
  } else
    return Pi(e);
}
function Pi(e) {
  return Zr(oa, e);
}
function Gd(e) {
  qr.ensure();
  const t = Zr(Lt | pl, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Oa(t, () => {
      $t(t), a(void 0);
    }) : ($t(t), a(void 0));
  });
}
function Ei(e) {
  return Zr(oa, e);
}
function qi(e, t = 0) {
  return Zr(t, e);
}
function I(e, t = [], r = [], a = []) {
  Zo(a, t, r, (s) => {
    Zr(0, () => {
      e(...s.map(l));
    });
  });
}
function vn(e, t = 0) {
  var r = Zr(Xt | t, e);
  return r;
}
function Hr(e) {
  return Zr(At | pl, e);
}
function Ri(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = hr, a = os, s = me, i = ye;
    Rn(!0), _r(null);
    try {
      t.call(null);
    } catch (o) {
      ns(o, e.parent);
    } finally {
      Rn(r, a), zs(s), _r(i);
    }
  }
}
function un(e, t = !1, r = null) {
  var a = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); a !== null; ) {
    var s = a.next;
    (a.f & Lt) !== 0 ? (r !== null && is(a), Ti(a)) : $t(a, t), a = s;
  }
}
function Fd(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Lt) !== 0 ? (is(t), Ti(t)) : (t.f & At) === 0 && $t(t), t = r;
  }
}
function Ti(e) {
  e.parent = e.prev = e.next = null, ld(e);
}
function $t(e, t = !0) {
  var r = !1;
  try {
    t && e.nodes !== null && e.nodes.end !== null && (Jd(
      e.nodes.start,
      /** @type {TemplateNode} */
      e.nodes.end
    ), r = !0), e.f |= Gl, un(e, t && !r), bn(e);
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        i.stop();
    Ri(e);
  } finally {
  }
  e.f ^= Gl, e.f |= tt;
  var s = e.parent;
  s !== null && s.first !== null && is(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Jd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ hl(e);
    Si(
      /** @type {ChildNode} */
      e
    ), e = r;
  }
}
function is(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r)), e.prev = e.next = null;
}
function Oa(e, t, r = !0) {
  var a = [];
  e.f |= Il, Di(e, a, !0);
  var s = () => {
    r && $t(e), t && t();
  }, i = a.length;
  if (i > 0) {
    var o = me, u = () => {
      var v;
      if (!--i) {
        var f = me;
        try {
          o && ((v = o.derived_cache) == null || v.clear(), zs(o)), s();
        } finally {
          o && zs(f);
        }
      }
    };
    for (var p of a)
      p.out(u);
  } else
    s();
}
function Di(e, t, r) {
  if ((e.f & mt) === 0) {
    e.f ^= mt;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const u of a)
        (u.is_global || r) && t.push(u);
    for (var s = e.first; s !== null; ) {
      var i = s.next;
      if ((s.f & (Lt | Ye)) === 0) {
        var o = (s.f & qa) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & At) !== 0 && (e.f & Xt) !== 0;
        Di(s, t, o ? r : !1);
      }
      s = i;
    }
  }
}
function Wr(e) {
  if ((e.f & (Il | mt)) !== 0) {
    var t = (e.f & Ye) === 0;
    t && (e.f &= ~Il), Oi(e, !0, t);
  }
}
function Oi(e, t, r) {
  e.f &= ~mt;
  var a = Ta;
  ((e.f & (Be | wt)) !== 0 || a) && qr.ensure().schedule(e, wt);
  for (var s = e.first; s !== null; ) {
    var i = s.next, o = (s.f & qa) !== 0 || (s.f & At) !== 0;
    (s.f & (Il | Lt | Ye)) === 0 && Oi(s, o ? t : !1, r), s = i;
  }
  var u = e.nodes && e.nodes.t;
  if (r && u !== null)
    for (const p of u)
      (p.is_global || t) && p.in();
}
function Mi(e, t) {
  if (e.nodes)
    try {
      for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
        var s = r === a ? null : /* @__PURE__ */ hl(r);
        Rr(t, r), r = s;
      }
    } finally {
    }
}
const Ni = /* @__PURE__ */ new Set(), Vs = /* @__PURE__ */ new Set();
let Wl = null;
function Bd(e) {
  Wl === null && (Wl = e, Node.prototype.addEventListener.call(document, "reset", e, !0), Tr(["reset"]));
}
function Tr(e) {
  for (var t = 0; t < e.length; t++)
    Ni.add(e[t]);
  for (var r of Vs)
    r(e);
}
const ks = /* @__PURE__ */ new WeakSet();
function Ud() {
  Bd(Li);
}
function Vd(e) {
  var t = Node.prototype.getRootNode.call(e);
  t !== document && Node.prototype.addEventListener.call(t, "reset", Li, !0);
}
function Li(e) {
  if (!(e.target instanceof HTMLFormElement) || ks.has(e)) return;
  const t = e.target;
  ks.add(e), Promise.resolve().then(function r() {
    var s;
    if (e.eventPhase !== Event.NONE) {
      setTimeout(r);
      return;
    }
    if (ks.delete(e), !e.defaultPrevented) {
      var a = (
        /** @type {HTMLFormControlsCollection} */
        Reflect.get(HTMLFormElement.prototype, "elements", t)
      );
      for (const i of a)
        (s = i[Dl]) == null || s.call(i);
    }
  });
}
function Hd(e) {
  var t = ye, r = Pe;
  _r(null), Yr(null);
  try {
    return e();
  } finally {
    _r(t), Yr(r);
  }
}
function cn(e, t, r, a = r) {
  e.addEventListener(t, () => {
    Vd(e), Hd(r);
  });
  const s = (
    /** @type {any} */
    e[Dl]
  );
  s ? e[Dl] = () => {
    s(), a(!0);
  } : e[Dl] = () => a(!0), Ud();
}
function Ci(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Vl(r) === t) : e.includes(t);
}
function Gr(e, t) {
  if (ua(e) && t.some((o) => o !== null && typeof o == "object")) {
    var r = /* @__PURE__ */ new Map();
    for (var a of e) {
      var s = Vl(a);
      s !== a && r.set(s, a);
    }
    for (var i = 0; i < t.length; i++)
      t[i] = r.get(t[i]) ?? t[i];
  }
  return bt(t);
}
let hr = !1, os = 0;
function Rn(e, t = il) {
  hr = e, os = t;
}
let Ai = { v: void 0, wv: 0, e: !1, assigned: !1 }, ye = null, Al = null, fr = !1;
function _r(e) {
  ye = e;
}
let Pe = null;
function Yr(e) {
  Pe = e;
}
let pr = null;
function zi(e) {
  ye !== null && ((ye.f & ll) !== 0 || (ye.f & je) !== 0) && (pr ?? (pr = /* @__PURE__ */ new Set())).add(e);
}
let Ue = null, rl = null, dr = null;
function Wd(e) {
  Al !== null && (dr ?? (dr = [])).push(e);
}
let il = 1;
const Ii = [];
let Jt = 1, ba = 1;
function fn() {
  return ba - Jt - (Ue === null ? 0 : Ue.length);
}
let Qd = 0, Er = 0;
function Tn(e) {
  Er = e;
}
let Qr = 0, al = null, Ql = 0;
function pn() {
  (Qr !== 0 || rt !== null) && (al == null || al.clear(), Ql = dn());
}
function Kd() {
  Qr = 0, al = null;
}
function _n(e = !1) {
  return e || pn(), ++il;
}
function Gi(e) {
  return (e.f & je) !== 0 && Jl(
    /** @type {Derived} */
    e
  ), e.wv;
}
function Hs(e, t, r = null) {
  if (e !== null) {
    Qr !== 0 && rt !== null && (Qr += t.length, Qr > 1e5 && (al ?? (al = /* @__PURE__ */ new Map())));
    for (var a = 0; a < t.length; a++) {
      var s = Gi(e[a]);
      if (va(r)) return !0;
      if (s !== t[a]) return !1;
    }
  }
  return !0;
}
function Fi(e, t, r = null, a = null) {
  if (e !== null)
    for (var s = 0; s < e.length; s++) {
      if (va(r)) return !1;
      var i = e[s];
      if ((i.f & je) === 0) {
        if (Gi(i) > t) return !0;
        continue;
      }
      var o = (
        /** @type {Derived} */
        i
      );
      if (Jl(
        /** @type {Derived} */
        i
      ), va(r)) return !1;
      if (o.wv > t) {
        var u = o === i ? (i.f & Ut) !== 0 : !("dv" in o);
        if (u) return !0;
        if (a === null)
          a = /* @__PURE__ */ new Set();
        else if (a.has(o))
          continue;
        if (Fi(
          /** @type {DerivedRecord} */
          o.deps,
          t,
          r,
          a
        ))
          return !0;
        a.add(o);
      }
    }
  return !1;
}
function Ji(e) {
  return (e.f & (Xt | Ra)) !== 0 && (Ce == null ? void 0 : Ce.get_record(e)) || e;
}
function Bi(e) {
  var t = (e.f & je) !== 0 ? (
    /** @type {Derived} */
    e.parent
  ) : (
    /** @type {Effect} */
    e
  );
  return va(t) ? null : t;
}
function va(e) {
  return e !== null && (e.f & tt) !== 0;
}
function hn(e) {
  var t = e.f;
  if ((t & (Be | wt)) === 0)
    return !1;
  if ((t & (Be | Ut)) === Be) return !0;
  var r = Bi(e);
  if ((t & Ut) !== 0) {
    if (Fi(e.deps, e.wv, r)) return !0;
  } else {
    var a = Ji(e), s = a.deps, i = a.dv;
    if (i === null) return !0;
    if (Qr !== 0 && (t & (Ct | je)) === je && rt === null) {
      var o = (
        /** @type {Derived} */
        e
      ), u = Ql;
      if (o.mv === u) return !1;
      if (!Hs(s, i, r)) return !0;
      u === Ql && !va(r) && (o.mv = u);
    } else if (!Hs(s, i, r))
      return !0;
  }
  return va(r) || (t & Ct) !== 0 && kt(e, 0), !1;
}
function Ui(e, t, r, a = Be) {
  var s = e.reactions;
  if (s !== null && !(pr !== null && pr.has(e)))
    for (var i = 0; i < s.length; i++) {
      var o = s[i];
      if ((o.f & je) !== 0) {
        var u = (
          /** @type {Derived} */
          o
        );
        if (u.mv === r) continue;
        u.mv = r, Ui(u, t, r, wt);
      } else t === o && qr.ensure().schedule(t, a);
    }
}
let Ar = null;
function Yd(e) {
  return (e & Ra) === 0 && (e & (Xt | Kr)) !== (Xt | Kr) ? !1 : Ce !== null && Ce === ke;
}
function Vi(e) {
  var t = Ue, r = Jt, a = rl, s = dr, i = ye, o = Al, u = pr, p = Tt, f = fr, v = Er, c = e.f, h = e.deps;
  Jt = ba, Ue = /** @type {null | Value[]} */
  null, rl = null, dr = null, ye = (c & (At | Lt)) === 0 ? e : null, pr = null, Al = e, Fl(e.ctx), fr = !1, Er = ++Qd;
  var y = Ar;
  Ar = null;
  try {
    e.f |= ll;
    var S = (
      /** @type {Function} */
      e.fn
    ), G = S();
    if (e.f |= Kr, On(e, c, G, !1), dr !== null && li() && !fr && // bail out if the effect didn't read anything
    ba > Jt && (e.f & (je | wt | Be)) === 0)
      for (var _ = dn(), j = 0; j < /** @type {Source[]} */
      dr.length; j++)
        Ui(
          dr[j],
          /** @type {Effect} */
          e,
          _
        );
    return dr !== null && i !== null && i === o && i !== e && (s === null ? s = dr : s.push(.../** @type {Source[]} */
    dr)), G;
  } catch (P) {
    var T = P;
    try {
      _d && c & je, T = Nd(P);
    } finally {
      On(e, c, T, T === P);
    }
    return T;
  } finally {
    Ar == null || Ar.signal, Ue !== null && Dn(Ue, Ue.length), h !== null && Dn(h, fn()), e.f ^= ll, ba = Jt, Jt = r, Ue = t, rl = a, dr = s, ye = i, Al = o, pr = u, Fl(p), fr = f, Er = v, Ar = y;
  }
}
function Dn(e, t) {
  if (Jt === 1)
    for (let r = 0; r < t; r++) e[r].rv = 0;
  else
    for (let r = t - 1; r >= 0; r--) e[r].rv = /** @type {number} */
    Ii.pop();
}
function On(e, t, r, a) {
  var s = e.deps, i = ba - Jt, o = e.dv;
  if ((e.f & tt) === 0) {
    if ((t & je) !== 0 && hr) {
      av(s, i, t, r, a);
      return;
    }
    if ((t & je) !== 0 && rt === null && da !== null && da.next !== null && Xd(
      /** @type {Derived} */
      e,
      t
    ), Ue === null && rt === null && o !== null && i === (s == null ? void 0 : s.length) && e.edges === s && (t & (Xt | Ra)) === 0) {
      for (var u = 0; u < i; u++) o[u] = s[u].wv;
      o.length !== i && (o.length = i), (t & je) !== 0 && Hi(
        /** @type {Derived} */
        e,
        r,
        a
      );
      return;
    }
    Zd(e, t, i, r, a);
  }
}
function Hi(e, t, r) {
  var a = e.f & ~Ut;
  (r || (a & Bt) !== 0 || !e.equals(t)) && (e.v = t, e.wv = _n(!0), a = r ? a | Bt : a & ~Bt), e.f = a, _l(e);
}
function Zd(e, t, r, a, s) {
  var P, L, Q;
  var i = Yd(t), o = e.deps, u = o, p = fn();
  (Ue !== null || p !== (o == null ? void 0 : o.length)) && (u = p === 0 ? Ue : (
    /** @type {Value[]} */
    o.slice(0, p).concat(Ue ?? [])
  ));
  for (var f = (!i && rt === null ? e.dv : rl) ?? [], v, c = 0; c < r; c++) f[c] = /** @type {Value[]} */
  u[c].wv;
  f.length !== r && (f.length = r);
  var h = i || Qi(e), y = Ad() && (e.f & Ct) !== 0, S = e.edges;
  if (i && S !== null) {
    if (Ue !== null) {
      e.edges = S = S.slice();
      for (v of Ue)
        Na.call(S, v) || (S.push(v), y && (v.reactions ?? (v.reactions = [])).push(e));
    }
  } else if (!h && S === o) {
    if (S !== null)
      for (c = p; c < S.length; c++) Kl(e, S[c]);
    if (y && Ue !== null)
      for (v of Ue) (v.reactions ?? (v.reactions = [])).push(e);
    e.edges = u;
  } else {
    var G = new Set(u);
    if (h)
      for (var _ = da; _ !== null; _ = _.next)
        for (v of ((L = (P = _.records) == null ? void 0 : P.get(e)) == null ? void 0 : L.deps) ?? []) G.add(v);
    var j = h ? Array.from(G) : u;
    for (v of S ?? [])
      G.delete(v) || Kl(e, v);
    if (y)
      for (v of G) (v.reactions ?? (v.reactions = [])).push(e);
    e.edges = j;
  }
  if (i) {
    var T = (
      /** @type {Batch} */
      Ce
    );
    (T.records ?? (T.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & je) !== 0 ? {
        deps: u,
        dv: f,
        v: a,
        e: s,
        wv: $d(
          /** @type {Derived} */
          e
        ),
        ac: Ar
      } : { deps: u, dv: f, ac: Ar }
    );
  } else
    e.deps = u, e.dv = f, (t & je) !== 0 && (Hi(
      /** @type {Derived} */
      e,
      a,
      s
    ), (Q = Ce == null ? void 0 : Ce.records) == null || Q.delete(e));
}
function Xd(e, t) {
  var i;
  var r = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(r === null || r.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & Ut) !== 0)
  )
    for (var a, s = da; s !== null; s = s.next)
      s !== Ce && !((i = s.records) != null && i.has(e)) && (a ?? (a = {
        deps: e.deps,
        dv: r.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & Bt) !== 0
      }), (s.records ?? (s.records = /* @__PURE__ */ new Map())).set(e, a));
}
function $d(e, t, r, a) {
  return e.wv;
}
function Wi(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & je) !== 0 ? t.dv.slice() : t.dv, (e.f & je) !== 0) {
    var r = (
      /** @type {Derived} */
      e
    );
    r.v = t.v, r.wv = /** @type {number} */
    t.wv, r.f = (t.e ? r.f | Bt : r.f & ~Bt) & ~Ut, _l(r);
  }
  e.ac = t.ac ?? null, t.ac = null;
}
function Qi(e) {
  var r;
  for (var t = da; t !== null; t = t.next)
    if ((r = t.records) != null && r.has(e)) return !0;
  return !1;
}
function ev(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Qi(e))) {
    for (
      var a of
      /** @type {Value[]} */
      t
    )
      (r === null || !Na.call(r, a)) && Kl(e, a);
    e.edges = r;
  }
}
function Ki(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  Na.call(r, t) || r.push(t);
}
function Kl(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = xo.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & je) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Ue === null || !Na.call(Ue, t))) {
    var i = (
      /** @type {Derived} */
      t
    );
    (i.f & Ct) !== 0 && (i.f ^= Ct), i.v !== ht && _l(i), ed(i), bn(i);
  }
}
function bn(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++)
      Kl(e, t[r]);
}
function ol(e) {
  var t = e.f;
  if ((t & tt) === 0) {
    kt(e, 0);
    var r = Pe;
    Pe = e;
    try {
      if ((t & (Xt | Po)) !== 0 ? Fd(e) : un(e), Ri(e), (e.f & tt) !== 0) return;
      var a = Vi(e);
      e.teardown = typeof a == "function" ? a : null, (t & (At | Lt)) === 0 && (e.wv = il);
      var s;
    } finally {
      Pe = r;
    }
  }
}
async function tv() {
  await Promise.resolve(), dd();
}
function l(e) {
  var t = e.f, r = (t & je) !== 0, a = !1, s = null, i = !1;
  if (ye !== null && !fr) {
    var o = Pe !== null && (Pe.f & tt) !== 0;
    if (!o && (pr === null || !pr.has(e))) {
      a = r && (e.f & Ct) === 0 && (ye.f & Ct) !== 0;
      var u = ye.deps;
      if ((ye.f & ll) !== 0)
        e.rv < Jt && (Jt !== 1 && Ii.push(e.rv), e.rv = ba++, Ue !== null ? Ue.push(e) : (u === null || u[e.rv - Jt] !== e) && (Ue = [e])), i = !0;
      else {
        s = ye;
        var p = ye.edges;
        (p === null || !Na.call(p, e)) && (ye.edges = p === null ? [e] : [...p, e]), Ki(e, ye);
      }
    }
  }
  if (hr) {
    var f = Zi(e);
    if (f !== void 0) {
      if (f.e) throw f.v;
      return f.v;
    }
  }
  var v;
  if (r) {
    var c = (
      /** @type {Derived} */
      e
    ), h = (t & Kr) === 0 && c.edges === null;
    if (a && (c.f |= Ct), (t & Ct) === 0 && !h) {
      var y = Qr === 0;
      y && (Qr = 1, Ql = dn());
      try {
        rt === null && Jl(c);
      } finally {
        y && Kd(), a && (ni(c), Yi(c));
      }
    } else
      Jl(c);
    if (v !== void 0 && i) {
      var S = e.rv - Jt, G = rl ?? (rl = new Array(S + 1)), _ = G[S];
      _ === void 0 ? G[S] = v.wv : _ !== v.wv && (G[S] = -1);
    }
  }
  if (s !== null && rv(s, e, v === void 0 ? e.wv : v.wv), v !== void 0 && v !== e) {
    if (v.e) throw v.v;
    return v.v;
  }
  if ((e.f & Bt) !== 0)
    throw e.v;
  return e.v;
}
function rv(e, t, r) {
  var a = Ji(e), s = a.deps;
  a.dv !== null && (s === null || !Na.call(s, t)) && (a.deps = s === null ? [t] : [...s, t], a.dv.push(r));
}
function Yi(e) {
  if (e.f |= Ct, e.edges !== null)
    for (const t of e.edges)
      Ki(t, e), (t.f & je) !== 0 && (t.f & Ct) === 0 && (ni(
        /** @type {Derived} */
        t
      ), Yi(
        /** @type {Derived} */
        t
      ));
}
function av(e, t, r, a, s) {
  for (var i = 0, o = fn(), u = 0; u < t; u++) {
    var p = u < o ? (
      /** @type {Value[]} */
      e[u]
    ) : (
      /** @type {Value[]} */
      Ue[u - o]
    );
    i = Math.max(i, Xi(p));
  }
  Ai = {
    v: a,
    wv: i,
    e: s,
    assigned: (r & Ut) !== 0
  };
}
function Zi(e) {
  var y;
  var t = e.wv > os || me == null ? void 0 : me.reverted_values.get(e);
  if ((e.f & je) === 0) return t;
  var r = (
    /** @type {Derived} */
    e
  ), a = (y = me ?? Bl()).derived_cache ?? (y.derived_cache = /* @__PURE__ */ new Map()), s = a.get(r);
  if (s !== void 0) return s;
  var i = t ?? (rt == null ? void 0 : rt.get(r)), o = i === void 0 ? (r.f & Ut) !== 0 : i.assigned, u = i === void 0 && !o ? r.dv : null, p = r.deps ?? [], f = o || u !== null, v = (u == null ? void 0 : u.length) ?? p.length;
  i ?? (i = {
    v: r.v,
    wv: r.wv,
    e: (r.f & Bt) !== 0,
    assigned: (r.f & Ut) !== 0
  });
  for (var c = 0; f && c < v; c++) {
    var h = Xi(p[c]);
    f = u === null ? h <= i.wv : h === u[c];
  }
  return f ? s = i : (nn(r), s = Ai, i.wv < s.wv && !i.e && !s.e && r.equals.call(i, s.v) && (s.wv = i.wv)), a.set(r, s), s;
}
function Xi(e) {
  return (Zi(e) ?? (rt == null ? void 0 : rt.get(e)) ?? e).wv;
}
function ia(e) {
  var t = fr;
  try {
    return fr = !0, e();
  } finally {
    fr = t;
  }
}
const lv = ["touchstart", "touchmove"];
function sv(e) {
  return lv.includes(e);
}
const aa = Symbol("events"), Ss = Symbol("propagation stopped at");
function X(e, t, r) {
  (t[aa] ?? (t[aa] = {}))[e] = r;
}
const Rl = /* @__PURE__ */ new Map();
function nv(e) {
  var t = /* @__PURE__ */ new Set(), r = (a) => {
    for (var s = 0; s < a.length; s++) {
      var i = a[s];
      if (Wl !== null && i === "reset") {
        for (const f of [e, Node.prototype.getRootNode.call(e)])
          Node.prototype.addEventListener.call(f, i, Wl, !0);
        continue;
      }
      if (!t.has(i)) {
        t.add(i);
        var o = sv(i);
        for (const f of [e, document]) {
          var u = Rl.get(f);
          u === void 0 && (u = /* @__PURE__ */ new Map(), Rl.set(f, u));
          var p = u.get(i);
          p === void 0 ? (Node.prototype.addEventListener.call(f, i, Mn, {
            passive: o
          }), u.set(i, 1)) : u.set(i, p + 1);
        }
      }
    }
  };
  return r(as(Ni)), Vs.add(r), () => {
    for (var a of t)
      for (const o of [e, document]) {
        var s = (
          /** @type {Map<string, number>} */
          Rl.get(o)
        ), i = (
          /** @type {number} */
          s.get(a)
        );
        --i == 0 ? (Node.prototype.removeEventListener.call(o, a, Mn), s.delete(a), s.size === 0 && Rl.delete(o)) : s.set(a, i);
      }
    Vs.delete(r);
  };
}
let js = null, Ps = !1;
function Mn(e) {
  var _, j;
  var t = this, r = e.cancelBubble;
  if (!(r && e[Ss] === t)) {
    r || delete e[Ss];
    var a = (
      /** @type {Node} */
      t.ownerDocument
    ), s = e.type, i = ((_ = e.composedPath) == null ? void 0 : _.call(e)) || [], o = (
      /** @type {null | Element} */
      i[0] || e.target
    );
    js = e, Ps || (Ps = !0, setTimeout(() => {
      Ps = !1, js = null;
    }));
    var u = 0, p = js === e && e[aa];
    if (p) {
      var f = i.indexOf(p);
      if (f !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[aa] = t;
        return;
      }
      var v = i.indexOf(t);
      if (v === -1)
        return;
      f <= v && (u = f);
    }
    if (o = /** @type {Element} */
    i[u] || e.target, o !== t) {
      Wn(e, "currentTarget", {
        configurable: !0,
        get() {
          return o || a;
        }
      });
      var c = ye, h = Pe;
      _r(null), Yr(null);
      try {
        for (var y, S = []; o !== null && o !== t; ) {
          try {
            var G = (j = o[aa]) == null ? void 0 : j[s];
            G != null && (!/** @type {any} */
            o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === o) && G.call(o, e);
          } catch (T) {
            y ? S.push(T) : y = T;
          }
          if (e.cancelBubble) {
            r || (e[Ss] = t);
            break;
          }
          u++, o = u < i.length ? (
            /** @type {Element} */
            i[u]
          ) : null;
        }
        if (y) {
          for (let T of S)
            queueMicrotask(() => {
              throw T;
            });
          throw y;
        }
      } finally {
        o = null, e[aa] = t, delete e.currentTarget, _r(c), Yr(h);
      }
    }
  }
}
var Vn;
const Es = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  ((Vn = globalThis == null ? void 0 : globalThis.window) == null ? void 0 : Vn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function iv(e) {
  return (
    /** @type {string} */
    (Es == null ? void 0 : Es.createHTML(e)) ?? e
  );
}
function ov(e) {
  var t = gi("template");
  return Dd(t, iv(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Yl(e, t) {
  var r = (
    /** @type {Effect} */
    Pe
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(e, t) {
  var r = (t & Mo) !== 0, a, s = !e.startsWith("<!>");
  return () => {
    a === void 0 && (a = ov(s ? e : "<!>" + e), r || (a = /** @type {TemplateNode} */
    /* @__PURE__ */ nl(a)));
    var i = (
      /** @type {TemplateNode} */
      Od(a, !0)
    );
    if (r) {
      var o = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ nl(i)
      ), u = (
        /** @type {TemplateNode} */
        wi(i)
      );
      Yl(o, u);
    } else
      Yl(i, i);
    return i;
  };
}
function Fe(e = "") {
  {
    var t = xd(e + "");
    return Yl(t, t), t;
  }
}
function $i() {
  var e = Hl(), t = wd(""), r = Da();
  return Rr(e, t), Rr(e, r), Yl(t, r), e;
}
function g(e, t) {
  e !== null && ls(
    e,
    /** @type {Node} */
    t
  );
}
var dv = qa | pl, Br, tn, Ur, ya, ur, wa, ka, la, Sa, rn, ja, gt, uv, cv, eo, Ws, fv, Qs, to, pv;
class vv {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, s) {
    de(this, gt);
    /** @type {Boundary | null} */
    He(this, "parent");
    He(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    He(this, "transform_error");
    /** @type {TemplateNode} */
    de(this, Br);
    /** @type {TemplateNode | null} */
    de(this, tn, null);
    /** @type {BoundaryProps} */
    de(this, Ur);
    /** @type {((anchor: Node) => void)} */
    de(this, ya);
    /** @type {Effect} */
    de(this, ur);
    /** @type {Effect | null} */
    de(this, wa, null);
    /** @type {Effect | null} */
    de(this, ka, null);
    /** @type {Effect | null} */
    de(this, la, null);
    /** @type {DocumentFragment | null} */
    de(this, Sa, null);
    /**
     * The number of pending async deriveds/expressions. Public so that `pending()` can
     * create the `effect_pending` source with the current count
     */
    He(this, "local_pending_count", 0);
    de(this, rn, !1);
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    de(this, ja, []);
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
     * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
     * @type {Source<number> | null}
     */
    He(this, "effect_pending", null);
    /**
     * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
     * @type {(() => void) | null}
     */
    He(this, "effect_pending_subscriber", null);
    var i;
    Ge(this, Br, t), Ge(this, Ur, r), Ge(this, ya, (o) => {
      var u = (
        /** @type {Effect} */
        Pe
      );
      u.b = this, u.f |= Kn, a(o);
    }), this.parent = /** @type {Effect} */
    Pe.b, this.transform_error = s ?? ((i = this.parent) == null ? void 0 : i.transform_error) ?? ((o) => o), Ge(this, ur, vn(() => {
      te(this, gt, Qs).call(this);
    }, dv));
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    b(this, ja).push(t);
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    return t.is_boundary_ready(
      /** @type {Effect} */
      b(this, wa)
    );
  }
  reveal() {
    if (this.is_pending = !1, b(this, ka) && Oa(b(this, ka), () => {
      Ge(this, ka, null);
    }), b(this, Sa))
      try {
        ls(b(this, Br), b(this, Sa)), Ge(this, Sa, null);
      } finally {
      }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(t) {
    for (const r of b(this, ja))
      kt(r, Be), t.push(r);
    b(this, ja).length = 0;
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
Br = new WeakMap(), tn = new WeakMap(), Ur = new WeakMap(), ya = new WeakMap(), ur = new WeakMap(), wa = new WeakMap(), ka = new WeakMap(), la = new WeakMap(), Sa = new WeakMap(), rn = new WeakMap(), ja = new WeakMap(), gt = new WeakSet(), uv = function() {
  try {
    Ge(this, wa, Hr(() => b(this, ya).call(this, b(this, Br))));
  } catch (t) {
    this.error(t);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
cv = function(t) {
  const r = ia(() => b(this, Ur).failed), { reset: a, invoke_onerror: s } = te(this, gt, eo).call(this, t);
  ln(s), r && Ge(this, la, Hr(() => {
    r(
      b(this, Br),
      () => t,
      () => a
    );
  }));
}, /**
 * Creates the `reset` function for a failed boundary, along with a function
 * that invokes `onerror` with it (if provided)
 * @param {unknown} error
 * @returns {{ reset: () => void, invoke_onerror: () => void }}
 */
eo = function(t) {
  var r = !1, a = !1;
  const s = () => {
    if (!te(this, gt, Ws).call(this)) {
      if (r) {
        Ao();
        return;
      }
      r = !0, a && Qo(), b(this, la) !== null && Oa(b(this, la), () => {
        Ge(this, la, null);
      }), te(this, gt, to).call(this, () => {
        te(this, gt, Qs).call(this);
      });
    }
  };
  return { reset: s, invoke_onerror: () => {
    var o, u;
    if (!te(this, gt, Ws).call(this))
      try {
        a = !0, (u = (o = b(this, Ur)).onerror) == null || u.call(o, t, s), a = !1;
      } catch (p) {
        ns(p, b(this, ur) && b(this, ur).parent);
      }
  } };
}, Ws = function() {
  return (b(this, ur).f & (tt | Gl)) !== 0;
}, fv = function() {
  ia(() => b(this, Ur).pending);
}, Qs = function() {
  try {
    this.local_pending_count = 0, Ge(this, wa, Hr(() => {
      b(this, ya).call(this, b(this, Br));
    }));
    const a = Ta ? ia(() => b(this, Ur).pending) : void 0;
    var t = qr.ensure(), r;
    a && this.is_ready(t);
  } catch (a) {
    this.error(a);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
to = function(t) {
  var r = Pe, a = ye, s = Tt;
  Yr(b(this, ur)), _r(b(this, ur)), Fl(b(this, ur).ctx);
  try {
    return qr.ensure().with_view(t);
  } finally {
    Yr(r), _r(a), Fl(s);
  }
}, /**
 * @param {unknown} error
 */
pv = function(t) {
};
function m(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Qa] ?? (e[Qa] = ji(e))) && (e[Qa] = r, Pd(e, `${r}`));
}
function Nn(e, t) {
  return _v(e, t);
}
function _v(e, t) {
  try {
    return hv(e, t);
  } finally {
  }
}
function hv(e, { target: t, anchor: r, props: a = {}, events: s, context: i, intro: o = !0, transformError: u, renderer: p }) {
  var f = void 0, v = Gd(() => {
    var c = r ?? /** @type {Text} */
    Rr(
      /** @type {Node} */
      t,
      Da()
    );
    new vv(
      /** @type {TemplateNode} */
      c,
      {
        pending: () => {
        }
      },
      (y) => {
        er({});
        var S = (
          /** @type {ComponentContext} */
          Tt
        );
        i && (S.c = i), s && (a.$$events = s), f = e(y, a) || ai(), tr();
      },
      u
    );
    var h = p ? null : nv(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (h == null || h(), c !== r) {
        var y = ki(
          /** @type {Node} */
          c
        );
        y && Sd(
          y,
          /** @type {ChildNode} */
          c
        );
      }
    };
  });
  return Ks.set(f, v), f;
}
let Ks = /* @__PURE__ */ new WeakMap();
function Ln(e, t) {
  const r = Ks.get(e);
  return r ? (Ks.delete(e), r(t)) : Promise.resolve();
}
var cr, Yt, Zt, sa, ul, es, cl, fl, Ys, Pa;
class bv {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    de(this, fl);
    /** @type {TemplateNode} */
    He(this, "anchor");
    /** @type {Map<Batch, Key>} */
    de(this, cr, /* @__PURE__ */ new Map());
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
    de(this, Yt, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    de(this, Zt, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    de(this, sa, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    de(this, ul, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    de(this, es, null);
    /** @type {((batch: Batch) => void) | null} */
    de(this, cl, null);
    /**
     * @param {Batch} batch
     */
    de(this, Pa, (t) => {
      for (const a of b(this, cr).keys())
        (a === t || !a.linked) && b(this, cr).delete(a);
      const r = Array.from(b(this, cr).values());
      for (const [a, s] of b(this, Zt))
        r.includes(a) || ($t(s.effect), b(this, Zt).delete(a));
    });
    this.anchor = t, Ge(this, ul, r), Ge(this, es, si);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      ke
    ), s = mi();
    if (r && !b(this, Yt).has(t) && !b(this, Zt).has(t))
      if (s) {
        var i = Hl(), o = Da();
        Rr(i, o);
        var u = Hr(() => r(o));
        u.f |= Ye, a.unskip_new_effect(u), b(this, Zt).set(t, { effect: u, fragment: i });
      } else
        b(this, Yt).set(
          t,
          Hr(() => r(this.anchor))
        );
    if (b(this, cr).set(a, t), s || Ta) {
      for (const [f, v] of b(this, Yt))
        f === t ? a.unskip_effect(v) : a.skip_effect(v);
      for (const [f, v] of b(this, Zt))
        f === t ? a.unskip_effect(v.effect) : a.skip_effect(v.effect);
      b(this, cl) ?? Ge(this, cl, te(this, fl, Ys).bind(this, Pe)), a.oncommit(b(this, cl)), a.ondiscard(b(this, Pa));
    } else if (te(this, fl, Ys).call(this, null, a), a !== null && a.has_skipped_branches) {
      var p = b(this, Yt).get(t);
      p !== void 0 && a.unskip_effect(p);
    }
  }
}
cr = new WeakMap(), Yt = new WeakMap(), Zt = new WeakMap(), sa = new WeakMap(), ul = new WeakMap(), es = new WeakMap(), cl = new WeakMap(), fl = new WeakSet(), /**
 * @param {Effect | null} block The controlling block for deferred commits
 * @param {Batch} batch
 */
Ys = function(t, r) {
  if (b(this, cr).has(r)) {
    if (t && r.is_skipped(t)) {
      kt(t, Be), b(this, Pa).call(this, r);
      return;
    }
    try {
      var a = (
        /** @type {Key} */
        b(this, cr).get(r)
      ), s = b(this, Yt).get(a);
      if (s)
        Wr(s), b(this, sa).delete(a);
      else {
        var i = b(this, Zt).get(a);
        i && (b(this, Yt).set(a, i.effect), b(this, Zt).delete(a), Si(
          /** @type {ChildNode} */
          wi(i.fragment)
        ), ls(this.anchor, i.fragment), s = i.effect, s.f &= ~Ye, Wr(s));
      }
      b(this, Pa).call(this, r);
      for (const [o, u] of b(this, Yt)) {
        if (o === a || b(this, sa).has(o)) continue;
        const p = () => {
          if (Array.from(b(this, cr).values()).includes(o)) {
            var v = Hl();
            Mi(u, v), u.f |= Ye, Wr(u), Rr(v, Da()), b(this, Zt).set(o, { effect: u, fragment: v });
          } else
            $t(u);
          b(this, sa).delete(o), b(this, Yt).delete(o);
        };
        b(this, ul) || !s ? (b(this, sa).add(o), Oa(u, p, !1)) : p();
      }
    } finally {
    }
  }
}, Pa = new WeakMap();
function A(e, t, r = !1) {
  var a = new bv(e), s = r ? qa : 0;
  function i(o, u) {
    a.ensure(o, u);
  }
  vn(() => {
    var o = !1;
    t((u, p = 0) => {
      o = !0, i(p, u);
    }), o || i(-1, null);
  }, s);
}
function mn(e) {
  return typeof e == "object" ? mv(e) : e ?? "";
}
const Cn = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function mv(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function a(o) {
    var u = t.length;
    if (t.push(o), !Cn.test(o)) {
      var p = r.get(o);
      p ? p.push(u) : r.set(o, [u]);
    }
  }
  function s() {
    for (t.pop(); t[t.length - 1] === ""; ) t.pop();
  }
  function i(o) {
    if (o) {
      if (typeof o == "string" || typeof o == "number") {
        t.length && a(" ");
        for (var u of ("" + o).match(
          /[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g
        ) || [])
          a(u);
      } else if (ua(o))
        for (var p = 0; p < o.length; p++)
          i(o[p]);
      else if (typeof o == "object")
        for (var f in o) {
          var v = o[f];
          if (v && f)
            i(f);
          else if (v === !1)
            for (var c of f.split(Cn)) {
              var h = r.get(c);
              if (h) {
                r.delete(c);
                for (var y of h)
                  y < t.length - 2 ? t[y] = t[y + 1] = "" : (s(), s());
              }
            }
        }
    }
  }
  return i(e), t.join("");
}
function gv(e, t, r) {
  var a = e == null ? "" : "" + e;
  return t && (a = a ? a + " " + t : t), a === "" ? null : a;
}
function xv(e, t) {
  return e == null ? null : String(e);
}
function yv(e, t, r) {
  for (var a = [], s = t.length, i, o = 0; o < s; o++) {
    let v = t[o];
    Oa(
      v,
      () => {
        if (i) {
          if (i.pending.delete(v), i.done.add(v), i.pending.size === 0) {
            var c = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Zs(e, as(i.done)), c.delete(i), c.size === 0 && (e.outrogroups = null);
          }
        } else
          a.push(v);
      },
      !1
    );
  }
  if (a.length === s) {
    var u = r !== null && e.pending.size === 0;
    if (u) {
      var p = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        ki(p)
      );
      yd(f), Rr(f, p), e.items.clear();
    }
    Zs(e, t, !u);
  } else {
    i = {
      pending: new Set(t),
      done: new Set(a)
    };
    for (const v of a)
      i.pending.delete(v);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(i);
  }
}
function ro(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values())
    for (const a of r)
      t.add(
        /** @type {EachItem} */
        e.items.get(a).e
      );
  return t;
}
function Zs(e, t, r = !0) {
  for (var a = e.pending.size > 0 ? ro(e) : void 0, s = 0; s < t.length; s++) {
    var i = t[s];
    if (a != null && a.has(i)) {
      i.f |= Ye;
      const o = Hl();
      Mi(i, o), Wr(i), i !== e.effect.last && (Qt(e, i.prev, i.next), Qt(e, e.effect.last, i), Qt(e, i, null));
    } else
      $t(t[s], r);
  }
}
function wv(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups)
      if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var An = /* @__PURE__ */ new WeakMap(), zn = {};
function In() {
  var e = An.get(zn);
  if (e) return e;
  var t = Da();
  return An.set(zn, t), t;
}
function ha(e, t, r, a, s, i = null) {
  var o = e, u = /* @__PURE__ */ new Map(), p = (t & Zn) !== 0;
  if (p) {
    var f = (
      /** @type {Element} */
      e
    );
    o = /** @type {Text} */
    Rr(f, Da());
  }
  var v = null, c = /* @__PURE__ */ As(() => {
    var P = r();
    return (
      /** @type {V[]} */
      ua(P) ? P : P == null ? [] : as(P)
    );
  }), h = /* @__PURE__ */ new Map(), y = 0;
  function S(P) {
    if ((T.effect.f & tt) === 0) {
      try {
        if (T.pending.delete(P), y === 1) return;
        var L = l(c);
        T.fallback = v, kv(T, L, o, t, a), v !== null && (L.length === 0 ? (v.f & Ye) === 0 ? Wr(v) : (v.f ^= Ye, Za(v, null, o)) : Oa(v, () => {
          v = null;
        }));
      } finally {
      }
      _();
    }
  }
  function G(P) {
    T.pending.delete(P), (T.effect.f & tt) === 0 && _();
  }
  function _() {
    for (var P, L = T.effect.last; L !== null; ) {
      var Q = L.prev;
      if ((L.f & At) !== 0 && L !== v) {
        if ((L.f & Ye) === 0) break;
        P ?? (P = ro(T)), !P.has(L) && !wv(T, L) && $t(L);
      }
      L = Q;
    }
  }
  var j = vn(() => {
    for (var P = ++y === 1, L = (
      /** @type {V[]} */
      l(c)
    ), Q = L.length, K = /* @__PURE__ */ new Set(), k = (
      /** @type {Batch} */
      ke
    ), R = mi() || Ta, V = 0; V < Q; V += 1) {
      var $ = L[V], ve = a($, V), J = P ? null : u.get(ve);
      J ? (J.v && Us(J.v, $), J.i && Us(J.i, V), R && k.unskip_effect(J.e)) : (J = Sv(
        u,
        P ? o : In(),
        $,
        ve,
        V,
        s,
        t,
        r
      ), P || (J.e.f |= Ye), R && k.unskip_new_effect(J.e), u.set(ve, J)), K.add(ve);
    }
    if (Q === 0 && i && !v && (P ? v = Hr(() => i(o)) : (v = Hr(() => i(In())), v.f |= Ye, R && k.unskip_new_effect(v))), R && v !== null && (Q === 0 ? k.unskip_effect(v) : k.skip_effect(v)), Q > K.size && Go(), !P || R) {
      if (h.set(k, K), R) {
        if (u.size !== K.size)
          for (const [ge, qe] of u)
            K.has(ge) || k.skip_effect(qe.e);
        k.oncommit(S), k.ondiscard(G);
      } else if (S(k), k !== null && k.has_skipped_branches) {
        for (const ge of K) {
          var we = u.get(ge);
          we !== void 0 && k.unskip_effect(we.e);
        }
        Q === 0 && v !== null && k.unskip_effect(v);
      }
    }
    l(c);
  }), T = { effect: j, flags: t, items: u, pending: h, outrogroups: null, fallback: v };
}
function Ha(e) {
  for (; e !== null && (e.f & At) === 0; )
    e = e.next;
  return e;
}
function kv(e, t, r, a, s) {
  var ve, J, we, ge, qe, Me, Y, E, z, Z, ce, C;
  var i = (a & Do) !== 0, o = t.length, u = e.items, p = Ha(e.effect.first), f, v = null, c, h = [], y = [], S, G, _, j;
  if (i)
    for (j = 0; j < o; j += 1)
      S = t[j], G = s(S, j), _ = /** @type {EachItem} */
      u.get(G).e, (_.f & Ye) === 0 && ((J = (ve = _.nodes) == null ? void 0 : ve.a) == null || J.measure(), (c ?? (c = /* @__PURE__ */ new Set())).add(_));
  for (j = 0; j < o; j += 1) {
    if (S = t[j], G = s(S, j), _ = /** @type {EachItem} */
    u.get(G).e, e.outrogroups !== null)
      for (const B of e.outrogroups)
        B.pending.delete(_), B.done.delete(_);
    if ((_.f & mt) !== 0 && (Wr(_), i && ((ge = (we = _.nodes) == null ? void 0 : we.a) == null || ge.unfix(), (c ?? (c = /* @__PURE__ */ new Set())).delete(_))), (_.f & Ye) !== 0)
      if (_.f ^= Ye, i && ((Me = (qe = _.nodes) == null ? void 0 : qe.a) == null || Me.unfix()), _ === p)
        Za(_, null, r), Wr(_);
      else {
        var T = v ? v.next : p;
        _ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Qt(e, v, _), Qt(e, _, T), Za(_, T, r), Wr(_), v = _, h = [], y = [], p = Ha(v.next);
        continue;
      }
    if (_ !== p) {
      if (f !== void 0 && f.has(_)) {
        if (h.length < y.length) {
          var P = y[0], L;
          v = P.prev;
          var Q = h[0], K = h[h.length - 1];
          for (L = 0; L < h.length; L += 1)
            Za(h[L], P, r);
          for (L = 0; L < y.length; L += 1)
            f.delete(y[L]);
          Qt(e, Q.prev, K.next), Qt(e, v, Q), Qt(e, K, P), p = P, v = K, j -= 1, h = [], y = [];
        } else
          f.delete(_), Za(_, p, r), Qt(e, _.prev, _.next), Qt(e, _, v === null ? e.effect.first : v.next), Qt(e, v, _), v = _;
        continue;
      }
      for (h = [], y = []; p !== null && p !== _; )
        (f ?? (f = /* @__PURE__ */ new Set())).add(p), y.push(p), p = Ha(p.next);
      if (p === null)
        continue;
    }
    (_.f & Ye) === 0 && h.push(_), v = _, p = Ha(_.next);
  }
  if (e.outrogroups !== null) {
    for (const B of e.outrogroups)
      B.pending.size === 0 && (Zs(e, as(B.done)), (Y = e.outrogroups) == null || Y.delete(B));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (p !== null || f !== void 0) {
    var k = [];
    if (f !== void 0)
      for (_ of f)
        (_.f & mt) === 0 && k.push(_);
    for (; p !== null; )
      (p.f & (mt | Ye)) === 0 && p !== e.fallback && k.push(p), p = Ha(p.next);
    var R = k.length;
    if (R > 0) {
      var V = (a & Zn) !== 0 && o === 0 ? r : null;
      if (i) {
        for (j = 0; j < R; j += 1) {
          var $ = (E = k[j].nodes) == null ? void 0 : E.a;
          $ == null || $.measure(), $ == null || $.capture_size();
        }
        for (j = 0; j < R; j += 1) (Z = (z = k[j].nodes) == null ? void 0 : z.a) == null || Z.set_position();
        for (j = 0; j < R; j += 1) (C = (ce = k[j].nodes) == null ? void 0 : ce.a) == null || C.set_transform();
      }
      yv(e, k, V);
    }
  }
  i && ln(() => {
    var B, ie;
    if (c !== void 0)
      for (_ of c)
        (ie = (B = _.nodes) == null ? void 0 : B.a) == null || ie.apply();
  });
}
function Sv(e, t, r, a, s, i, o, u) {
  var p = (o & Ro) !== 0 ? (o & Oo) === 0 ? /* @__PURE__ */ bd(r, !1, !1) : sl(r) : null, f = (o & To) !== 0 ? sl(s) : null;
  return {
    v: p,
    i: f,
    e: Hr(() => (i(t, p ?? r, f ?? s, u), () => {
      e.delete(a);
    }))
  };
}
function Za(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, i = t && (t.f & Ye) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var o = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ hl(a)
      );
      if (ls(i, a), a === s)
        return;
      a = o;
    }
}
function Qt(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function br(e, t) {
  Ei(() => {
    var s, i;
    e = ((i = (s = Pe == null ? void 0 : Pe.parent) == null ? void 0 : s.nodes) == null ? void 0 : i.start) ?? e;
    var r = e.getRootNode(), a = (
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
    a.querySelector("#" + t.hash)) {
      const o = gi("style");
      o.id = t.hash, jd(o, t.code), Rr(a, o);
    }
  });
}
function Oe(e, t, r, a, s, i) {
  var o = (
    /** @type {any} */
    e[Ls]
  );
  if (o !== r || o === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  an) {
    var u = gv(r, a);
    u == null ? ss(e, "class") : e.className = u, e[Ls] = r;
  }
  return i;
}
function ma(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Cs]
  );
  if (s !== t || an) {
    var i = xv(t);
    i == null ? ss(e, "style") : Md(
      /** @type {HTMLElement} */
      e,
      i
    ), e[Cs] = t;
  }
  return a;
}
function jv(e, t) {
  t ? Td(e, "selected") || xi(e, "selected", "") : ss(e, "selected");
}
function Pv(e, t) {
  var r = e.__defaultValue, a = e.multiple, s = a ? r ?? [] : null;
  if (!(a && !ua(s))) {
    e.selectedIndex;
    for (var i of e.options) {
      var o = ga(i);
      jv(
        i,
        a ? Ci(
          /** @type {any[]} */
          s,
          o
        ) : _i(o, r)
      );
    }
  }
}
function gn(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ua(t))
      return Co();
    for (var a of e.options)
      a.selected = Ci(t, ga(a));
    return;
  }
  for (a of e.options) {
    var s = ga(a);
    if (_i(s, t)) {
      e.size > 1 && !a.selected ? e.selectedIndex = a.index : a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Pr(e) {
  var t = new MutationObserver((r) => {
    r.every(Ev) || ("__defaultValue" in e && Pv(e), "__value" in e && gn(e, e.__value));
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
  }), zd(() => {
    t.disconnect();
  });
}
function Fr(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet(), s = !0;
  cn(e, "change", (i) => {
    var o = i ? "[selected]" : ":checked", u;
    if (e.multiple)
      u = [].map.call(e.querySelectorAll(o), ga);
    else {
      var p = e.querySelector(o) ?? // will fall back to first non-disabled option if no option is selected
      e.querySelector("option:not([disabled])");
      u = p && ga(p);
    }
    r(u), e.__value = u, ke !== null && a.add(ke);
  }), Ei(() => {
    var i = t();
    if (e === document.activeElement && a.has(
      /** @type {Batch} */
      Ce
    )) {
      if (e.multiple && ua(i))
        for (let u = 0; u < i.length; u++) i[u];
      return;
    }
    if (gn(e, i, s), s && i === void 0) {
      var o = e.querySelector(":checked");
      o !== null && (i = ga(o), r(i));
    }
    e.__value = i, s = !1;
  });
}
function ga(e) {
  return "__value" in e ? e.__value : e.value;
}
function Ev(e) {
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
const qv = Symbol("is custom element"), Rv = Symbol("is html");
function Le(e, t, r) {
  var a = ds(e);
  t in a && a[t] === r || (a[t] = r, e[t] = r);
}
function Wa(e, t) {
  var r = ds(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // Only skip when `value` is a string (e.g. `<input>` / `<textarea>`): numeric
  // getters like `progress.value` and `meter.value` return a clamped number (or `0`
  // when unset), so `element.value === value` can match even when the underlying
  // attribute is stale or missing.
  typeof t == "string" && /** @type {any} */
  e.value === t || Ed(e, t);
}
function Tv(e, t) {
  var r = ds(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && qd(e, t);
}
function De(e, t, r, a) {
  var s = ds(e), i = s[t];
  i !== (s[t] = r) && (r == null ? ss(e, t) : typeof r != "string" && Dv(e).has(t) ? e[t] = r : xi(e, t, r));
}
function ds(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Tl] ?? (e[Tl] = {
      [qv]: yi(e).includes("-"),
      [Rv]: e.namespaceURI === No
    })
  );
}
var Gn = /* @__PURE__ */ new Map();
function Dv(e) {
  var t = Rd(e, "is"), r = t || yi(e), a = Gn.get(r);
  if (a) return a;
  a = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Gn.set(r, a);
  for (var s, i = e, o = Element.prototype; o !== i; ) {
    s = yo(i);
    for (var u in s)
      s[u].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      u !== "innerHTML" && u !== "textContent" && u !== "innerText" && a.add(u);
    i = Qn(i);
  }
  return a;
}
function ne(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  cn(e, "input", async (s) => {
    var i = s ? e.defaultValue : e.value;
    if (i = qs(e) ? Rs(i) : i, r(i), ke !== null && a.add(ke), await tv(), i !== (i = t())) {
      var o = e.selectionStart, u = e.selectionEnd, p = e.value.length;
      if (e.value = i ?? "", u !== null) {
        var f = e.value.length;
        o === u && u === p && f > p ? (e.selectionStart = f, e.selectionEnd = f) : (e.selectionStart = o, e.selectionEnd = Math.min(u, f));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  ia(t) == null && e.value && (r(qs(e) ? Rs(e.value) : e.value), ke !== null && a.add(ke)), qi(() => {
    var s = t();
    e === document.activeElement && a.has(
      /** @type {Batch} */
      Ce
    ) || qs(e) && s === Rs(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function zr(e, t, r = t) {
  cn(e, "change", (a) => {
    var s = a ? e.defaultChecked : e.checked;
    r(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  ia(t) == null && r(e.checked), qi(() => {
    var a = t();
    e.checked = !!a;
  });
}
function qs(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Rs(e) {
  return e === "" ? null : +e;
}
function Ov(e) {
  Tt === null && Io(), Id(() => {
    const t = ia(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
gd();
const Mv = "5";
var Hn;
typeof window < "u" && ((Hn = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (Hn.v = /* @__PURE__ */ new Set())).add(Mv);
async function Ke(e, t, r = {}, a) {
  return await e.network.json(`tools/${t}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r),
    signal: a
  });
}
function ao(e) {
  throw new Error(`Unhandled JobPhase: ${String(e)}`);
}
function Fn(e) {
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
      return ao(e);
  }
}
function Nv(e) {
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
      return ao(e);
  }
}
function Lv(e) {
  return e === "planned" || e === "preempted";
}
function Cv(e) {
  return e === "planned" || e === "preempted" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
}
function Ts(e) {
  return e === "succeeded";
}
function Av(e) {
  return e.recipe ? e.recipe : e.train_dpo_path ? "sft-dpo-lora" : "sft-lora";
}
function zv(e) {
  if (!(e != null && e.total) || e.total <= 0) return null;
  const t = e.completed ?? 0;
  return Math.min(100, Math.max(0, Math.round(t / e.total * 100)));
}
function lo(e) {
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
  } : e.active_inference_count > 0 ? {
    pillLabel: "Inference Active",
    tone: "warn",
    needsGrant: !1,
    shortState: t
  } : {
    pillLabel: "Observation Unavailable",
    tone: "warn",
    needsGrant: !1,
    shortState: t
  };
}
function xn(e) {
  if (e == null || !Number.isFinite(e) || e < 0) return "—";
  if (e < 1024) return `${e} B`;
  const t = ["KiB", "MiB", "GiB", "TiB"];
  let r = e / 1024, a = 0;
  for (; r >= 1024 && a < t.length - 1; )
    r /= 1024, a += 1;
  return `${r >= 10 ? r.toFixed(1) : r.toFixed(2)} ${t[a]}`;
}
function Ds(e) {
  return e == null || !Number.isFinite(e) || e < 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} GiB` : `${Math.round(e)} MiB`;
}
function Zl(e) {
  if (e == null || !Number.isFinite(e) || e <= 0) return "—";
  const t = new Date(e * 1e3);
  return Number.isNaN(t.getTime()) ? "—" : t.toISOString().replace("T", " ").slice(0, 16) + "Z";
}
function yr(e, t = "") {
  return Number.isFinite(e) ? `${e > 0 ? "+" : ""}${e.toFixed(1)}${t}` : "—";
}
function Iv(e) {
  const t = [], r = /\b['"]?loss['"]?\s*[:=]\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/i;
  for (const a of e) {
    const s = r.exec(a);
    if (!(s != null && s[1])) continue;
    const i = Number(s[1]);
    Number.isFinite(i) && i >= 0 && t.push(i);
  }
  return t;
}
function Xl(e) {
  return e.split(/\r?\n|,/).map((t) => t.trim()).filter((t) => t.length > 0);
}
function Gv(e) {
  const t = e.capturePath.trim(), r = e.outDir.trim();
  if (!t) throw new Error("Capture JSONL path is required.");
  if (!r) throw new Error("Dataset output directory is required.");
  if (e.mode === "open_traffic") {
    const s = e.holdoutTasksPath.trim();
    return {
      capture_paths: [t],
      out_dir: r,
      open_traffic: !0,
      ...s ? { holdout_tasks_path: s } : {},
      secret_policy: e.secretPolicy,
      recover_verified_drafts: e.recoverVerifiedDrafts
    };
  }
  const a = e.tasksPath.trim();
  if (!a)
    throw new Error("Benchmark tasks JSONL path is required unless open-traffic mode is selected.");
  return {
    capture_paths: [t],
    tasks_path: a,
    out_dir: r,
    open_traffic: !1,
    secret_policy: e.secretPolicy,
    recover_verified_drafts: e.recoverVerifiedDrafts
  };
}
function Fv(e) {
  const t = e.baseModel.trim(), r = e.trainSftPath.trim(), a = e.outputDir.trim(), s = e.trainDpoPath.trim();
  if (!t) throw new Error("Base model is required.");
  if (!r) throw new Error("SFT JSONL path is required.");
  if (!a) throw new Error("Output directory is required.");
  if (e.recipe === "sft-dpo-lora" && !s)
    throw new Error("DPO JSONL path is required for recipe 'sft-dpo-lora'.");
  return {
    base_model: t,
    recipe: e.recipe,
    train_sft_path: r,
    ...e.recipe === "sft-dpo-lora" ? { train_dpo_path: s } : {},
    output_dir: a,
    export_gguf: e.exportGguf
  };
}
function Jv(e) {
  const t = Xl(e.capturePathsRaw), r = e.workDir.trim(), a = e.baseModel.trim();
  if (t.length === 0) throw new Error("At least one capture JSONL path is required.");
  if (!r) throw new Error("Work directory is required.");
  if (!a) throw new Error("Base model is required.");
  if (!Number.isInteger(e.minExamples) || e.minExamples < 1)
    throw new Error("min_examples must be an integer >= 1.");
  const s = {
    capture_paths: t,
    work_dir: r,
    open_traffic: e.mode === "open_traffic",
    base_model: a,
    recipe: e.recipe,
    secret_policy: e.secretPolicy,
    recover_verified_drafts: e.recoverVerifiedDrafts,
    min_examples: e.minExamples,
    export_gguf: e.exportGguf,
    dry_run: e.dryRun
  };
  let i = s;
  if (e.mode === "open_traffic") {
    const o = e.holdoutTasksPath.trim();
    o && (i = { ...s, holdout_tasks_path: o });
  } else {
    const o = e.tasksPath.trim();
    o && (i = { ...s, tasks_path: o });
  }
  if (e.exportGguf && e.promoteAutoServe) {
    const o = e.promoteBaseReportPath.trim(), u = e.promoteTasksPath.trim();
    if (!o || !u)
      throw new Error(
        "Auto-serve promotion requires both base report path and benchmark tasks path."
      );
    const p = e.promoteSlotDir.trim();
    return {
      ...i,
      promote_auto_serve: !0,
      promote_base_report_path: o,
      promote_tasks_path: u,
      ...p ? { promote_slot_dir: p } : {}
    };
  }
  return i;
}
function Bv(e) {
  const t = e.path.trim();
  if (!t) throw new Error("Capture JSONL path is required.");
  const r = e.maxAgeDays.trim();
  let a;
  if (r.length > 0) {
    const s = Number(r);
    if (!Number.isInteger(s) || s < 1)
      throw new Error("Max age (days) must be a positive integer.");
    a = s;
  }
  if (a === void 0 && !e.dropSecrets)
    throw new Error("Specify max age (days) or enable dropping secret-bearing turns.");
  return {
    path: t,
    ...a !== void 0 ? { max_age_days: a } : {},
    drop_secrets: e.dropSecrets,
    check_emails: e.checkEmails,
    dry_run: e.dryRun
  };
}
function Uv(e) {
  const t = Xl(e.inputPathsRaw), r = e.outDir.trim();
  if (t.length === 0) throw new Error("At least one input dataset path is required.");
  if (!r) throw new Error("Dataset output directory is required.");
  const a = e.valPath.trim(), s = e.testPath.trim();
  return {
    input_paths: t,
    out_dir: r,
    format: e.format,
    ...a ? { val_path: a } : {},
    ...s ? { test_path: s } : {},
    secret_policy: e.secretPolicy,
    redact_emails: e.redactEmails
  };
}
function Vv(e) {
  const t = e.baseReportPath.trim(), r = e.tunedReportPath.trim();
  if (!t || !r)
    throw new Error("Both base and tuned evaluation report paths are required.");
  const a = e.minSliceCount.trim();
  let s;
  if (a.length > 0) {
    const i = Number(a);
    if (!Number.isInteger(i) || i < 1)
      throw new Error("Min slice count must be a positive integer.");
    s = i;
  }
  return {
    base_report_path: t,
    tuned_report_path: r,
    ...s !== void 0 ? { min_slice_count: s } : {}
  };
}
function Hv(e) {
  const t = e.baseUrl.trim(), r = e.model.trim(), a = e.tasksPath.trim(), s = e.outPath.trim(), i = e.splits.trim() || "eval,control";
  if (!t) throw new Error("Endpoint base URL is required.");
  if (!r) throw new Error("Model identifier is required.");
  if (!a) throw new Error("Benchmark tasks JSONL path is required.");
  if (!s) throw new Error("Output report JSON path is required.");
  const o = e.modelGguf.trim();
  return {
    base_url: t,
    model: r,
    tasks_path: a,
    out_path: s,
    ...o ? { model_gguf: o } : {},
    splits: i,
    max_tokens: e.maxTokens,
    timeout_secs: e.timeoutSecs
  };
}
function Wv(e) {
  const t = e.baseModel.trim(), r = e.adapterDir.trim(), a = e.workDir.trim(), s = e.quantType.trim() || "Q4_K_M";
  if (!t || !r || !a)
    throw new Error("Base model, adapter directory, and work directory are required.");
  return {
    base_model: t,
    adapter_dir: r,
    work_dir: a,
    quant_type: s
  };
}
function zl(e) {
  return e instanceof Error ? e.message : String(e);
}
function so(e) {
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
  return Object.entries(r).map(([a, s]) => `${a}: ${s}`).join("; ");
}
var Qv = /* @__PURE__ */ M('<label class="svelte-17jdxoj">Benchmark tasks JSONL path <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-17jdxoj"/></label>'), Kv = /* @__PURE__ */ M('<label class="svelte-17jdxoj">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-17jdxoj"/></label>'), Yv = /* @__PURE__ */ M('<div class="span-2 svelte-17jdxoj"><dt class="svelte-17jdxoj">Time range</dt> <dd class="svelte-17jdxoj"> </dd></div>'), Zv = /* @__PURE__ */ M('<dl class="inspect-grid svelte-17jdxoj"><div><dt class="svelte-17jdxoj">Lines (valid / total)</dt> <dd class="svelte-17jdxoj"> </dd></div> <div><dt class="svelte-17jdxoj">Synthesized / Multi-draft</dt> <dd class="svelte-17jdxoj"> </dd></div> <div><dt class="svelte-17jdxoj">Turns with secrets</dt> <dd> </dd></div> <div><dt class="svelte-17jdxoj">File size</dt> <dd class="svelte-17jdxoj"> </dd></div> <!></dl>'), Xv = /* @__PURE__ */ M('<label class="svelte-17jdxoj">DPO JSONL path <input class="svelte-17jdxoj"/></label>'), $v = /* @__PURE__ */ M('<div class="two-col svelte-17jdxoj"><section class="panel svelte-17jdxoj" aria-label="Inspect and prepare captures"><h3 class="svelte-17jdxoj">Inspect &amp; Prepare Captures</h3> <div class="form svelte-17jdxoj"><label class="svelte-17jdxoj">Capture JSONL path <input placeholder="/path/to/moa-captures.jsonl" class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Verification mode <select class="svelte-17jdxoj"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <!> <div class="field-row svelte-17jdxoj"><label class="svelte-17jdxoj">Dataset output directory <input class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Secret policy <select class="svelte-17jdxoj"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <label class="chk svelte-17jdxoj"><input type="checkbox" class="svelte-17jdxoj"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <div class="row-actions svelte-17jdxoj"><button type="button" class="btn svelte-17jdxoj">Inspect</button> <button type="button" class="btn primary svelte-17jdxoj">Prepare Dataset</button></div> <!></div></section> <section class="panel svelte-17jdxoj" aria-label="Plan new distillation job"><h3 class="svelte-17jdxoj">Plan New Distillation Job</h3> <div class="form svelte-17jdxoj"><label class="svelte-17jdxoj">Base model <input class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Recipe <select class="svelte-17jdxoj"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class="svelte-17jdxoj">SFT JSONL path <input class="svelte-17jdxoj"/></label> <!> <label class="svelte-17jdxoj">Output directory <input class="svelte-17jdxoj"/></label> <label class="chk svelte-17jdxoj"><input type="checkbox" class="svelte-17jdxoj"/> <span>Export &amp; quantize GGUF after training</span></label> <div class="row-actions svelte-17jdxoj"><button type="button" class="btn primary svelte-17jdxoj">Plan Job</button></div></div></section></div>');
const eu = {
  hash: "svelte-17jdxoj",
  code: `.two-col.svelte-17jdxoj {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-17jdxoj {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-17jdxoj h3:where(.svelte-17jdxoj) {font-size:1rem;margin:0;}.form.svelte-17jdxoj {display:grid;gap:10px;}.field-row.svelte-17jdxoj {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}.form.svelte-17jdxoj label:where(.svelte-17jdxoj) {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.form.svelte-17jdxoj label.chk:where(.svelte-17jdxoj) {align-items:center;display:flex;gap:8px;}input.svelte-17jdxoj,
  select.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-17jdxoj:focus-visible,
  select.svelte-17jdxoj:focus-visible,
  .btn.svelte-17jdxoj:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-17jdxoj {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-17jdxoj {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-17jdxoj:disabled {cursor:not-allowed;opacity:0.5;}.inspect-grid.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(2, minmax(0, 1fr));margin:2px 0 0;padding:10px 12px;}.inspect-grid.svelte-17jdxoj dt:where(.svelte-17jdxoj) {color:var(--md-muted);font-size:0.78rem;}.inspect-grid.svelte-17jdxoj dd:where(.svelte-17jdxoj) {font-size:0.85rem;font-weight:600;margin:2px 0 0;}.span-2.svelte-17jdxoj {grid-column:1 / -1;}.warn-text.svelte-17jdxoj {color:var(--md-warn);}`
};
function tu(e, t) {
  er(t, !0), br(e, eu);
  let r = /* @__PURE__ */ q(""), a = /* @__PURE__ */ q("staging/dataset"), s = /* @__PURE__ */ q("open_traffic"), i = /* @__PURE__ */ q(""), o = /* @__PURE__ */ q(""), u = /* @__PURE__ */ q("redact"), p = /* @__PURE__ */ q(!0), f = /* @__PURE__ */ q("Qwen/Qwen3-4B"), v = /* @__PURE__ */ q("sft-dpo-lora"), c = /* @__PURE__ */ q("staging/dataset/train_sft.jsonl"), h = /* @__PURE__ */ q("staging/dataset/train_dpo.jsonl"), y = /* @__PURE__ */ q("staging/job-run"), S = /* @__PURE__ */ q(!0);
  const G = /* @__PURE__ */ _e(() => t.busyOp === null && l(r).trim().length > 0 && l(a).trim().length > 0 && (l(s) === "open_traffic" || l(i).trim().length > 0)), _ = /* @__PURE__ */ _e(() => t.busyOp === null && l(f).trim().length > 0 && l(c).trim().length > 0 && l(y).trim().length > 0 && (l(v) === "sft-lora" || l(h).trim().length > 0));
  async function j() {
    const U = Gv({
      capturePath: l(r),
      outDir: l(a),
      mode: l(s),
      tasksPath: l(i),
      holdoutTasksPath: l(o),
      secretPolicy: l(u),
      recoverVerifiedDrafts: l(p)
    });
    await t.onPrepareDataset(U) && (w(c, `${U.out_dir}/train_sft.jsonl`), w(h, `${U.out_dir}/train_dpo.jsonl`));
  }
  async function T() {
    const U = Fv({
      baseModel: l(f),
      recipe: l(v),
      trainSftPath: l(c),
      trainDpoPath: l(h),
      outputDir: l(y),
      exportGguf: l(S)
    });
    await t.onPlanJob(U);
  }
  var P = $v(), L = d(P), Q = n(d(L), 2), K = d(Q), k = n(d(K)), R = n(K, 2), V = n(d(R)), $ = d(V);
  $.value = $.__value = "open_traffic";
  var ve = n($);
  ve.value = ve.__value = "benchmark_tasks", Pr(V);
  var J = n(R, 2);
  {
    var we = (U) => {
      var Ne = Qv(), F = n(d(Ne));
      ne(F, () => l(i), (ee) => w(i, ee)), g(U, Ne);
    }, ge = (U) => {
      var Ne = Kv(), F = n(d(Ne));
      ne(F, () => l(o), (ee) => w(o, ee)), g(U, Ne);
    };
    A(J, (U) => {
      l(s) === "benchmark_tasks" ? U(we) : U(ge, -1);
    });
  }
  var qe = n(J, 2), Me = d(qe), Y = n(d(Me)), E = n(Me, 2), z = n(d(E)), Z = d(z);
  Z.value = Z.__value = "redact";
  var ce = n(Z);
  ce.value = ce.__value = "drop";
  var C = n(ce);
  C.value = C.__value = "off", Pr(z);
  var B = n(qe, 2), ie = d(B), xe = n(B, 2), Ee = d(xe), re = n(Ee, 2), fe = n(xe, 2);
  {
    var oe = (U) => {
      var Ne = Zv(), F = d(Ne), ee = n(d(F), 2), pe = x(ee), se = n(F, 2), N = n(d(se), 2), H = x(N), ue = n(se, 2), Te = n(d(ue), 2), Je = x(Te, !0), vt = n(ue, 2), _t = n(d(vt), 2), et = x(_t, !0), jt = n(vt, 2);
      {
        var Ie = (Ae) => {
          var ut = Yv(), nt = n(d(ut), 2), Dt = x(nt);
          I(
            (Pt, rr) => m(Dt, `${Pt ?? ""} →
                ${rr ?? ""}`),
            [
              () => Zl(t.captureSummary.oldest_ts_unix_secs),
              () => Zl(t.captureSummary.newest_ts_unix_secs)
            ]
          ), g(Ae, ut);
        };
        A(jt, (Ae) => {
          (t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && Ae(Ie);
        });
      }
      I(
        (Ae) => {
          m(pe, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), m(H, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Oe(Te, 1, mn(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-17jdxoj"), m(Je, t.captureSummary.turns_with_secrets), m(et, Ae);
        },
        [() => xn(t.captureSummary.file_bytes)]
      ), g(U, Ne);
    };
    A(fe, (U) => {
      t.captureSummary && U(oe);
    });
  }
  var he = n(L, 2), Re = n(d(he), 2), We = d(Re), at = n(d(We)), lt = n(We, 2), Ze = n(d(lt)), ot = d(Ze);
  ot.value = ot.__value = "sft-dpo-lora";
  var Xe = n(ot);
  Xe.value = Xe.__value = "sft-lora", Pr(Ze);
  var le = n(lt, 2), be = n(d(le)), Qe = n(le, 2);
  {
    var Ve = (U) => {
      var Ne = Xv(), F = n(d(Ne));
      ne(F, () => l(h), (ee) => w(h, ee)), g(U, Ne);
    };
    A(Qe, (U) => {
      l(v) === "sft-dpo-lora" && U(Ve);
    });
  }
  var st = n(Qe, 2), ae = n(d(st)), D = n(st, 2), Se = d(D), $e = n(D, 2), dt = x($e);
  I(
    (U) => {
      Le(Ee, "disabled", U), Le(re, "disabled", !l(G)), Le(dt, "disabled", !l(_));
    },
    [() => !l(r).trim() || t.busyOp !== null]
  ), ne(k, () => l(r), (U) => w(r, U)), Fr(V, () => l(s), (U) => w(s, V.multiple ? Gr(l(s), U) : U)), ne(Y, () => l(a), (U) => w(a, U)), Fr(z, () => l(u), (U) => w(u, z.multiple ? Gr(l(u), U) : U)), zr(ie, () => l(p), (U) => w(p, U)), X("click", Ee, () => t.onInspectCapture(l(r).trim())), X("click", re, j), ne(at, () => l(f), (U) => w(f, U)), Fr(Ze, () => l(v), (U) => w(v, Ze.multiple ? Gr(l(v), U) : U)), ne(be, () => l(c), (U) => w(c, U)), ne(ae, () => l(y), (U) => w(y, U)), zr(Se, () => l(S), (U) => w(S, U)), X("click", dt, T), g(e, P), tr();
}
Tr(["click"]);
var ru = /* @__PURE__ */ M('<label class="svelte-1hxpfyd">Benchmark tasks JSONL path (optional, defaults to fleet_sql_tasks.jsonl) <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-1hxpfyd"/></label>'), au = /* @__PURE__ */ M('<label class="svelte-1hxpfyd">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-1hxpfyd"/></label>'), lu = /* @__PURE__ */ M('<div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Base evaluation report JSON <input placeholder="staging/eval-base.json" class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Evaluation tasks JSONL <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Target slot dir (optional) <input placeholder="/var/lib/mesh-distill/slot" class="svelte-1hxpfyd"/></label></div>'), su = /* @__PURE__ */ M('<label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Auto-serve candidate GGUF for Go/No-Go gate &amp; automatic slot promotion</span></label> <!>', 1), nu = /* @__PURE__ */ M('<section class="panel svelte-1hxpfyd" aria-label="Distillation preview or launch report"><div class="panel-hdr svelte-1hxpfyd"><div class="title-row svelte-1hxpfyd"><h3 class="svelte-1hxpfyd">Distill Result</h3> <span> </span></div> <span class="muted svelte-1hxpfyd">Recipe: <code> </code></span></div> <p class="muted svelte-1hxpfyd"> </p> <dl class="metric-grid svelte-1hxpfyd"><div><dt class="svelte-1hxpfyd">Kept SFT Examples</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Kept DPO Pairs</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Recovered Drafts</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Blocked Eval Leaks</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Redacted / Dropped Secrets</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Capture Lines Read</dt> <dd class="svelte-1hxpfyd"> </dd></div></dl></section>'), iu = /* @__PURE__ */ M('<div class="span-2 svelte-1hxpfyd"><dt class="svelte-1hxpfyd">Timestamp Range</dt> <dd class="svelte-1hxpfyd"> </dd></div>'), ou = /* @__PURE__ */ M('<dl class="metric-grid svelte-1hxpfyd"><div><dt class="svelte-1hxpfyd">Valid / Total Lines</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Synthesized / Multi-Draft</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Turns With Secrets</dt> <dd> </dd></div> <div><dt class="svelte-1hxpfyd">File Size</dt> <dd class="svelte-1hxpfyd"> </dd></div> <!></dl>'), du = /* @__PURE__ */ M('<div class="subcard svelte-1hxpfyd" aria-label="Capture prune result"><div class="panel-hdr svelte-1hxpfyd"><h4 class="svelte-1hxpfyd">Prune Summary</h4> <span> </span></div> <dl class="metric-grid svelte-1hxpfyd"><div><dt class="svelte-1hxpfyd">Before → Kept</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Removed (Age)</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Removed (Secrets)</dt> <dd class="svelte-1hxpfyd"> </dd></div></dl></div>'), vu = /* @__PURE__ */ M('<dl class="metric-grid svelte-1hxpfyd"><div><dt class="svelte-1hxpfyd">Kept Train / Val</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Redacted / Dropped</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Skipped Invalid</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div class="span-2 svelte-1hxpfyd"><dt class="svelte-1hxpfyd">train_sft.jsonl SHA-256</dt> <dd class="svelte-1hxpfyd"><code> </code></dd></div></dl>'), uu = /* @__PURE__ */ M(`<div class="stack svelte-1hxpfyd"><div class="subtabs svelte-1hxpfyd" role="tablist" aria-label="Distillation and data tools"><button type="button" role="tab">One-Shot Distill</button> <button type="button" role="tab">Capture Hygiene</button> <button type="button" role="tab">Dataset Ingest</button> <button type="button" role="tab">Manual Prepare &amp; Plan</button></div> <div class="stack svelte-1hxpfyd"><section class="panel svelte-1hxpfyd" aria-label="One-shot distillation wizard"><h3 class="svelte-1hxpfyd">One-Shot Distillation Wizard</h3> <p class="muted svelte-1hxpfyd">Prepare MoA captures, verify the minimum yield gate, and launch an isolated preemptible
        training job (with optional dry-run preview before touching disk).</p> <div class="form svelte-1hxpfyd"><label class="svelte-1hxpfyd">Capture JSONL paths (one per line or comma-separated) <input placeholder="/path/to/moa-captures.jsonl" class="svelte-1hxpfyd"/></label> <div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Work directory <input class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Base model <input class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Recipe <select class="svelte-1hxpfyd"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label></div> <div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Verification mode <select class="svelte-1hxpfyd"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <label class="svelte-1hxpfyd">Secret policy <select class="svelte-1hxpfyd"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label> <label class="svelte-1hxpfyd">Min verified examples (yield gate) <input type="number" min="1" class="svelte-1hxpfyd"/></label></div> <!> <label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Export &amp; quantize GGUF after training</span></label> <!> <div class="row-actions svelte-1hxpfyd"><button type="button" class="btn svelte-1hxpfyd">Dry-Run Yield Preview</button> <button type="button" class="btn primary svelte-1hxpfyd">Start Distillation</button></div></div></section> <!></div> <div class="stack svelte-1hxpfyd"><section class="panel svelte-1hxpfyd" aria-label="Capture inspection and retention pruning"><h3 class="svelte-1hxpfyd">Capture Inspection &amp; Pruning</h3> <p class="muted svelte-1hxpfyd">Inspect MoA capture logs for secret hits and draft density, then atomically prune old or
        secret-bearing turns (always preview with Dry-Run first).</p> <div class="form svelte-1hxpfyd"><label class="svelte-1hxpfyd">Capture JSONL path <input placeholder="/path/to/moa-captures.jsonl" class="svelte-1hxpfyd"/></label> <div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Max age in days (optional) <input type="number" min="1" placeholder="30" class="svelte-1hxpfyd"/></label></div> <label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Drop turns matching credential/secret patterns</span></label> <label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Also treat email addresses as sensitive</span></label> <div class="row-actions svelte-1hxpfyd"><button type="button" class="btn svelte-1hxpfyd">Inspect File</button> <button type="button" class="btn svelte-1hxpfyd">Preview Prune (Dry-Run)</button> <button type="button" class="btn primary svelte-1hxpfyd">Apply Prune</button></div></div> <!> <!></section></div> <div class="stack svelte-1hxpfyd"><section class="panel svelte-1hxpfyd" aria-label="Ingest consented dataset"><h3 class="svelte-1hxpfyd">Ingest Consented External Dataset</h3> <p class="muted svelte-1hxpfyd">Normalize consented <code>chat</code>, <code>tools</code>, <code>completions</code>, or <code>text</code> JSONL files into secret-scrubbed <code>train_sft.jsonl</code> with split
        SHA-256 provenance.</p> <div class="form svelte-1hxpfyd"><label class="svelte-1hxpfyd">Input JSONL paths (one per line or comma-separated) <input placeholder="/path/to/consented-chat.jsonl" class="svelte-1hxpfyd"/></label> <div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Output directory <input class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Input format <select class="svelte-1hxpfyd"><option>auto (detect per line)</option><option>chat (messages[])</option><option>tools (messages[] + tools[])</option><option>completions (prompt + completion)</option><option>text (raw document)</option></select></label> <label class="svelte-1hxpfyd">Secret policy <select class="svelte-1hxpfyd"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Validation JSONL path (optional) <input placeholder="/path/to/val.jsonl" class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Test JSONL path (optional, hashed only) <input placeholder="/path/to/test.jsonl" class="svelte-1hxpfyd"/></label></div> <label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Also scrub or drop email addresses</span></label> <div class="row-actions svelte-1hxpfyd"><button type="button" class="btn primary svelte-1hxpfyd">Ingest Dataset</button></div></div> <!></section></div> <div><!></div></div>`);
const cu = {
  hash: "svelte-1hxpfyd",
  code: `.stack.svelte-1hxpfyd {display:grid;gap:14px;}.subtabs.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.subtab.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.subtab.active.svelte-1hxpfyd {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.panel.svelte-1hxpfyd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}.panel.svelte-1hxpfyd h3:where(.svelte-1hxpfyd),
  .subcard.svelte-1hxpfyd h4:where(.svelte-1hxpfyd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1hxpfyd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1hxpfyd {display:grid;gap:10px;}.field-row.svelte-1hxpfyd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hxpfyd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}input.svelte-1hxpfyd,
  select.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hxpfyd:focus-visible,
  select.svelte-1hxpfyd:focus-visible,
  .btn.svelte-1hxpfyd:focus-visible,
  .subtab.svelte-1hxpfyd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hxpfyd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hxpfyd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hxpfyd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hxpfyd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1hxpfyd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.subcard.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.metric-grid.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1hxpfyd dt:where(.svelte-1hxpfyd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1hxpfyd dd:where(.svelte-1hxpfyd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-1hxpfyd {grid-column:1 / -1;}.warn-text.svelte-1hxpfyd {color:var(--md-warn);}`
};
function fu(e, t) {
  er(t, !0), br(e, cu);
  let r = /* @__PURE__ */ q("distill"), a = /* @__PURE__ */ q(""), s = /* @__PURE__ */ q("staging/distill"), i = /* @__PURE__ */ q("open_traffic"), o = /* @__PURE__ */ q(""), u = /* @__PURE__ */ q(""), p = /* @__PURE__ */ q("Qwen/Qwen3-4B"), f = /* @__PURE__ */ q("sft-dpo-lora"), v = /* @__PURE__ */ q("redact"), c = /* @__PURE__ */ q(!0), h = /* @__PURE__ */ q(10), y = /* @__PURE__ */ q(!0), S = /* @__PURE__ */ q(!1), G = /* @__PURE__ */ q(""), _ = /* @__PURE__ */ q(""), j = /* @__PURE__ */ q(""), T = /* @__PURE__ */ q(""), P = /* @__PURE__ */ q("30"), L = /* @__PURE__ */ q(!0), Q = /* @__PURE__ */ q(!1), K = /* @__PURE__ */ q(""), k = /* @__PURE__ */ q("staging/ingested"), R = /* @__PURE__ */ q("auto"), V = /* @__PURE__ */ q(""), $ = /* @__PURE__ */ q(""), ve = /* @__PURE__ */ q("redact"), J = /* @__PURE__ */ q(!1);
  const we = /* @__PURE__ */ _e(() => t.busyOp === null && Xl(l(a)).length > 0 && l(s).trim().length > 0 && l(p).trim().length > 0 && (!l(S) || !l(y) || l(G).trim().length > 0 && l(_).trim().length > 0)), ge = /* @__PURE__ */ _e(() => t.busyOp === null && l(T).trim().length > 0 && (l(P).trim().length > 0 || l(L))), qe = /* @__PURE__ */ _e(() => t.busyOp === null && Xl(l(K)).length > 0 && l(k).trim().length > 0);
  async function Me(O) {
    const ze = Jv({
      capturePathsRaw: l(a),
      workDir: l(s),
      mode: l(i),
      tasksPath: l(o),
      holdoutTasksPath: l(u),
      baseModel: l(p),
      recipe: l(f),
      secretPolicy: l(v),
      recoverVerifiedDrafts: l(c),
      minExamples: l(h),
      exportGguf: l(y),
      promoteAutoServe: l(S),
      promoteBaseReportPath: l(G),
      promoteTasksPath: l(_),
      promoteSlotDir: l(j),
      dryRun: O
    });
    await t.onDistill(ze);
  }
  async function Y(O) {
    const ze = Bv({
      path: l(T),
      maxAgeDays: l(P),
      dropSecrets: l(L),
      checkEmails: l(Q),
      dryRun: O
    });
    await t.onPruneCapture(ze);
  }
  async function E() {
    const O = Uv({
      inputPathsRaw: l(K),
      outDir: l(k),
      format: l(R),
      valPath: l(V),
      testPath: l($),
      secretPolicy: l(ve),
      redactEmails: l(J)
    });
    await t.onIngestDataset(O);
  }
  function z(O) {
    return O === "dry_run_ready" || O === "started" || O === "completed" ? "good" : O === "insufficient_yield" || O === "preempted" ? "warn" : "bad";
  }
  var Z = uu(), ce = d(Z), C = d(ce), B = n(C, 2), ie = n(B, 2), xe = n(ie, 2), Ee = n(ce, 2), re = d(Ee), fe = n(d(re), 4), oe = d(fe), he = n(d(oe)), Re = n(oe, 2), We = d(Re), at = n(d(We)), lt = n(We, 2), Ze = n(d(lt)), ot = n(lt, 2), Xe = n(d(ot)), le = d(Xe);
  le.value = le.__value = "sft-dpo-lora";
  var be = n(le);
  be.value = be.__value = "sft-lora", Pr(Xe);
  var Qe = n(Re, 2), Ve = d(Qe), st = n(d(Ve)), ae = d(st);
  ae.value = ae.__value = "open_traffic";
  var D = n(ae);
  D.value = D.__value = "benchmark_tasks", Pr(st);
  var Se = n(Ve, 2), $e = n(d(Se)), dt = d($e);
  dt.value = dt.__value = "redact";
  var U = n(dt);
  U.value = U.__value = "drop";
  var Ne = n(U);
  Ne.value = Ne.__value = "off", Pr($e);
  var F = n(Se, 2), ee = n(d(F)), pe = n(Qe, 2);
  {
    var se = (O) => {
      var ze = ru(), it = n(d(ze));
      ne(it, () => l(o), (yt) => w(o, yt)), g(O, ze);
    }, N = (O) => {
      var ze = au(), it = n(d(ze));
      ne(it, () => l(u), (yt) => w(u, yt)), g(O, ze);
    };
    A(pe, (O) => {
      l(i) === "benchmark_tasks" ? O(se) : O(N, -1);
    });
  }
  var H = n(pe, 2), ue = d(H), Te = n(H, 2), Je = d(Te), vt = n(Te, 2);
  {
    var _t = (O) => {
      var ze = su(), it = St(ze), yt = d(it), lr = n(it, 2);
      {
        var Wt = (Et) => {
          var sr = lu(), It = d(sr), Gt = n(d(It)), nr = n(It, 2), ir = n(d(nr)), or = n(nr, 2), xr = n(d(or));
          ne(Gt, () => l(G), (Ot) => w(G, Ot)), ne(ir, () => l(_), (Ot) => w(_, Ot)), ne(xr, () => l(j), (Ot) => w(j, Ot)), g(Et, sr);
        };
        A(lr, (Et) => {
          l(S) && Et(Wt);
        });
      }
      zr(yt, () => l(S), (Et) => w(S, Et)), g(O, ze);
    };
    A(vt, (O) => {
      l(y) && O(_t);
    });
  }
  var et = n(vt, 2), jt = d(et), Ie = n(jt, 2), Ae = n(re, 2);
  {
    var ut = (O) => {
      var ze = nu(), it = d(ze), yt = d(it), lr = n(d(yt), 2), Wt = x(lr, !0), Et = n(yt, 2), sr = n(d(Et)), It = x(sr, !0), Gt = n(it, 2), nr = x(Gt, !0), ir = n(Gt, 2), or = d(ir), xr = n(d(or), 2), Ot = x(xr), kl = n(or, 2), ta = n(d(kl), 2), Sl = x(ta, !0), jl = n(kl, 2), gs = n(d(jl), 2), xs = x(gs, !0), Pl = n(jl, 2), vo = n(d(Pl), 2), uo = x(vo, !0), yn = n(Pl, 2), co = n(d(yn), 2), fo = x(co), po = n(yn, 2), _o = n(d(po), 2), ho = x(_o, !0);
      I(
        (bo) => {
          Oe(lr, 1, `pill ${bo ?? ""}`, "svelte-1hxpfyd"), m(Wt, t.distillReport.status), m(It, t.distillReport.recipe), m(nr, t.distillReport.detail), m(Ot, `${t.distillReport.prepare_stats.kept_examples ?? ""} / min ${t.distillReport.min_examples ?? ""}`), m(Sl, t.distillReport.prepare_stats.kept_dpo_pairs), m(xs, t.distillReport.prepare_stats.kept_recovered_drafts), m(uo, t.distillReport.prepare_stats.skipped_eval_or_control_leak), m(fo, `${t.distillReport.prepare_stats.redacted_turns ?? ""} /
              ${t.distillReport.prepare_stats.skipped_secret_turns ?? ""}`), m(ho, t.distillReport.prepare_stats.capture_lines_read);
        },
        [() => z(t.distillReport.status)]
      ), g(O, ze);
    };
    A(Ae, (O) => {
      t.distillReport && O(ut);
    });
  }
  var nt = n(Ee, 2), Dt = d(nt), Pt = n(d(Dt), 4), rr = d(Pt), Dr = n(d(rr)), Or = n(rr, 2), La = d(Or), ca = n(d(La)), fa = n(Or, 2), Ca = d(fa), Xr = n(fa, 2), Aa = d(Xr), za = n(Xr, 2), Ia = d(za), Ga = n(Ia, 2), bl = n(Ga, 2), Fa = n(Pt, 2);
  {
    var vs = (O) => {
      var ze = ou(), it = d(ze), yt = n(d(it), 2), lr = x(yt), Wt = n(it, 2), Et = n(d(Wt), 2), sr = x(Et), It = n(Wt, 2), Gt = n(d(It), 2), nr = x(Gt, !0), ir = n(It, 2), or = n(d(ir), 2), xr = x(or, !0), Ot = n(ir, 2);
      {
        var kl = (ta) => {
          var Sl = iu(), jl = n(d(Sl), 2), gs = x(jl);
          I(
            (xs, Pl) => m(gs, `${xs ?? ""} →
                ${Pl ?? ""}`),
            [
              () => Zl(t.captureSummary.oldest_ts_unix_secs),
              () => Zl(t.captureSummary.newest_ts_unix_secs)
            ]
          ), g(ta, Sl);
        };
        A(Ot, (ta) => {
          (t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && ta(kl);
        });
      }
      I(
        (ta) => {
          m(lr, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), m(sr, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Oe(Gt, 1, mn(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-1hxpfyd"), m(nr, t.captureSummary.turns_with_secrets), m(xr, ta);
        },
        [() => xn(t.captureSummary.file_bytes)]
      ), g(O, ze);
    };
    A(Fa, (O) => {
      t.captureSummary && O(vs);
    });
  }
  var us = n(Fa, 2);
  {
    var cs = (O) => {
      var ze = du(), it = d(ze), yt = n(d(it), 2), lr = x(yt, !0), Wt = n(it, 2), Et = d(Wt), sr = n(d(Et), 2), It = x(sr), Gt = n(Et, 2), nr = n(d(Gt), 2), ir = x(nr, !0), or = n(Gt, 2), xr = n(d(or), 2), Ot = x(xr, !0);
      I(() => {
        Oe(yt, 1, `pill ${t.pruneSummary.dry_run ? "warn" : "good"}`, "svelte-1hxpfyd"), m(lr, t.pruneSummary.dry_run ? "DRY RUN" : "APPLIED"), m(It, `${t.pruneSummary.lines_before ?? ""} → ${t.pruneSummary.lines_kept ?? ""}`), m(ir, t.pruneSummary.lines_removed_age), m(Ot, t.pruneSummary.lines_removed_secrets);
      }), g(O, ze);
    };
    A(us, (O) => {
      t.pruneSummary && O(cs);
    });
  }
  var ct = n(nt, 2), zt = d(ct), Vt = n(d(zt), 4), Mr = d(Vt), mr = n(d(Mr)), ar = n(Mr, 2), Nr = d(ar), Ja = n(d(Nr)), ft = n(Nr, 2), gr = n(d(ft)), Lr = d(gr);
  Lr.value = Lr.__value = "auto";
  var $r = n(Lr);
  $r.value = $r.__value = "chat";
  var pt = n($r);
  pt.value = pt.__value = "tools";
  var xt = n(pt);
  xt.value = xt.__value = "completions";
  var Ba = n(xt);
  Ba.value = Ba.__value = "text", Pr(gr);
  var fs = n(ft, 2), ea = n(d(fs)), Ua = d(ea);
  Ua.value = Ua.__value = "redact";
  var pa = n(Ua);
  pa.value = pa.__value = "drop";
  var ml = n(pa);
  ml.value = ml.__value = "off", Pr(ea);
  var Va = n(ar, 2), gl = d(Va), xl = n(d(gl)), ps = n(gl, 2), _s = n(d(ps)), yl = n(Va, 2), hs = d(yl), bs = n(yl, 2), Ht = x(bs), Cr = n(Vt, 2);
  {
    var ms = (O) => {
      var ze = vu(), it = d(ze), yt = n(d(it), 2), lr = x(yt), Wt = n(it, 2), Et = n(d(Wt), 2), sr = x(Et), It = n(Wt, 2), Gt = n(d(It), 2), nr = x(Gt, !0), ir = n(It, 2), or = n(d(ir), 2), xr = d(or), Ot = x(xr, !0);
      I(() => {
        m(lr, `${t.ingestManifest.kept_examples ?? ""} / ${t.ingestManifest.kept_val_examples ?? ""}`), m(sr, `${t.ingestManifest.redacted_turns ?? ""} / ${t.ingestManifest.skipped_secret_turns ?? ""}`), m(nr, t.ingestManifest.skipped_invalid), m(Ot, t.ingestManifest.train_sft_sha256);
      }), g(O, ze);
    };
    A(Cr, (O) => {
      t.ingestManifest && O(ms);
    });
  }
  var wl = n(ct, 2), oo = d(wl);
  tu(oo, {
    get busyOp() {
      return t.busyOp;
    },
    get captureSummary() {
      return t.captureSummary;
    },
    get onInspectCapture() {
      return t.onInspectCapture;
    },
    get onPrepareDataset() {
      return t.onPrepareDataset;
    },
    get onPlanJob() {
      return t.onPlanJob;
    }
  }), I(
    (O) => {
      Oe(C, 1, `subtab ${l(r) === "distill" ? "active" : ""}`, "svelte-1hxpfyd"), De(C, "aria-selected", l(r) === "distill"), Oe(B, 1, `subtab ${l(r) === "hygiene" ? "active" : ""}`, "svelte-1hxpfyd"), De(B, "aria-selected", l(r) === "hygiene"), Oe(ie, 1, `subtab ${l(r) === "ingest" ? "active" : ""}`, "svelte-1hxpfyd"), De(ie, "aria-selected", l(r) === "ingest"), Oe(xe, 1, `subtab ${l(r) === "manual" ? "active" : ""}`, "svelte-1hxpfyd"), De(xe, "aria-selected", l(r) === "manual"), De(Ee, "hidden", l(r) !== "distill"), Le(jt, "disabled", !l(we)), Le(Ie, "disabled", !l(we)), De(nt, "hidden", l(r) !== "hygiene"), Le(Ia, "disabled", O), Le(Ga, "disabled", !l(ge)), Le(bl, "disabled", !l(ge)), De(ct, "hidden", l(r) !== "ingest"), Le(Ht, "disabled", !l(qe)), De(wl, "hidden", l(r) !== "manual");
    },
    [() => !l(T).trim() || t.busyOp !== null]
  ), X("click", C, () => w(r, "distill")), X("click", B, () => w(r, "hygiene")), X("click", ie, () => w(r, "ingest")), X("click", xe, () => w(r, "manual")), ne(he, () => l(a), (O) => w(a, O)), ne(at, () => l(s), (O) => w(s, O)), ne(Ze, () => l(p), (O) => w(p, O)), Fr(Xe, () => l(f), (O) => w(f, Xe.multiple ? Gr(l(f), O) : O)), Fr(st, () => l(i), (O) => w(i, st.multiple ? Gr(l(i), O) : O)), Fr($e, () => l(v), (O) => w(v, $e.multiple ? Gr(l(v), O) : O)), ne(ee, () => l(h), (O) => w(h, O)), zr(ue, () => l(c), (O) => w(c, O)), zr(Je, () => l(y), (O) => w(y, O)), X("click", jt, () => Me(!0)), X("click", Ie, () => Me(!1)), ne(Dr, () => l(T), (O) => w(T, O)), ne(ca, () => l(P), (O) => w(P, O)), zr(Ca, () => l(L), (O) => w(L, O)), zr(Aa, () => l(Q), (O) => w(Q, O)), X("click", Ia, () => t.onInspectCapture(l(T).trim())), X("click", Ga, () => Y(!0)), X("click", bl, () => Y(!1)), ne(mr, () => l(K), (O) => w(K, O)), ne(Ja, () => l(k), (O) => w(k, O)), Fr(gr, () => l(R), (O) => w(R, gr.multiple ? Gr(l(R), O) : O)), Fr(ea, () => l(ve), (O) => w(ve, ea.multiple ? Gr(l(ve), O) : O)), ne(xl, () => l(V), (O) => w(V, O)), ne(_s, () => l($), (O) => w($, O)), zr(hs, () => l(J), (O) => w(J, O)), X("click", Ht, E), g(e, Z), tr();
}
Tr(["click"]);
var pu = /* @__PURE__ */ M('<button type="button" class="btn svelte-91ll7b">Use as Base</button> <button type="button" class="btn svelte-91ll7b">Use as Tuned</button>', 1), _u = /* @__PURE__ */ M('<span class="muted svelte-91ll7b"> </span>'), hu = /* @__PURE__ */ M('<div class="seg win svelte-91ll7b"></div>'), bu = /* @__PURE__ */ M('<div class="seg tie svelte-91ll7b"></div>'), mu = /* @__PURE__ */ M('<div class="seg loss svelte-91ll7b"></div>'), gu = /* @__PURE__ */ M('<div class="wlt-box svelte-91ll7b"><div class="panel-hdr svelte-91ll7b"><span class="k svelte-91ll7b">Paired Eval Win / Loss / Tie</span> <span class="muted svelte-91ll7b"> </span></div> <div class="wlt-bar svelte-91ll7b"><!> <!> <!></div></div>'), xu = /* @__PURE__ */ M('<tr><td class="svelte-91ll7b"><code> </code></td><td class="svelte-91ll7b"><span> </span></td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"><!></td></tr>'), yu = /* @__PURE__ */ M('<div class="table-wrap svelte-91ll7b"><table class="svelte-91ll7b"><thead><tr><th class="svelte-91ll7b">Slice</th><th class="svelte-91ll7b">Status</th><th class="svelte-91ll7b">Count</th><th class="svelte-91ll7b">Strict Pass Δ</th><th class="svelte-91ll7b">Reasoning Δ</th><th class="svelte-91ll7b">Grounding Δ</th><th class="svelte-91ll7b">W / L / T</th></tr></thead><tbody></tbody></table></div>'), wu = /* @__PURE__ */ M('<section class="panel svelte-91ll7b" aria-label="Comparison verdict"><div class="panel-hdr svelte-91ll7b"><div class="title-row svelte-91ll7b"><h3 class="svelte-91ll7b">Gate Verdict</h3> <span> </span></div> <!></div> <div class="gate-pills svelte-91ll7b" aria-label="Individual gate checks"><span> </span> <span> </span> <span> </span> <span> </span> <span> </span></div> <dl class="delta-grid svelte-91ll7b"><div><dt class="svelte-91ll7b">Eval Strict Pass Δ</dt> <dd class="svelte-91ll7b"> </dd></div> <div><dt class="svelte-91ll7b">Eval Reasoning Δ (/60)</dt> <dd class="svelte-91ll7b"> </dd></div> <div><dt class="svelte-91ll7b">Eval Style Δ (/40)</dt> <dd class="svelte-91ll7b"> </dd></div> <div><dt class="svelte-91ll7b">Control Strict Pass Δ</dt> <dd class="svelte-91ll7b"> </dd></div> <div><dt class="svelte-91ll7b">Grounding Violation Δ</dt> <dd class="svelte-91ll7b"> </dd></div> <div><dt class="svelte-91ll7b">Router Escalation Δ</dt> <dd class="svelte-91ll7b"> </dd></div></dl> <!> <!></section>'), ku = /* @__PURE__ */ M('<tr><td class="svelte-91ll7b"><code> </code></td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td></tr>'), Su = /* @__PURE__ */ M('<section class="panel svelte-91ll7b" aria-label="Live grading summary"><h3 class="svelte-91ll7b">Live Grade Summary</h3> <div class="table-wrap svelte-91ll7b"><table class="svelte-91ll7b"><thead><tr><th class="svelte-91ll7b">Split</th><th class="svelte-91ll7b">Tasks</th><th class="svelte-91ll7b">Strict Pass</th><th class="svelte-91ll7b">Mean Score</th><th class="svelte-91ll7b">Reasoning /60</th><th class="svelte-91ll7b">Style /40</th><th class="svelte-91ll7b">Grounding</th><th class="svelte-91ll7b">Latency p50 / p95</th></tr></thead><tbody></tbody></table></div></section>'), ju = /* @__PURE__ */ M(`<div class="stack svelte-91ll7b"><div class="two-col svelte-91ll7b"><section class="panel svelte-91ll7b" aria-label="Go/No-Go report comparison"><h3 class="svelte-91ll7b">Go/No-Go Gate Comparison</h3> <p class="muted svelte-91ll7b">Compare Base vs. Tuned evaluation JSON reports against pre-registered reasoning, strict
        pass, control non-regression, grounding, and per-slice gates.</p> <div class="form svelte-91ll7b"><label class="svelte-91ll7b">Base report JSON path <input placeholder="staging/eval-base.json" class="svelte-91ll7b"/></label> <label class="svelte-91ll7b">Tuned report JSON path <input placeholder="staging/eval-tuned.json" class="svelte-91ll7b"/></label> <label class="svelte-91ll7b">Min slice count (optional, default 6) <input type="number" min="1" placeholder="6" class="svelte-91ll7b"/></label> <div class="row-actions svelte-91ll7b"><button type="button" class="btn primary svelte-91ll7b">Compare Reports</button></div></div></section> <section class="panel svelte-91ll7b" aria-label="Live endpoint grader"><h3 class="svelte-91ll7b">Live Endpoint Grader</h3> <p class="muted svelte-91ll7b">Grade any local OpenAI-compatible <code>/v1</code> endpoint on benchmark splits and save a
        reproducible evaluation report.</p> <div class="form svelte-91ll7b"><div class="field-row svelte-91ll7b"><label class="svelte-91ll7b">Endpoint base URL <input placeholder="http://127.0.0.1:9337/v1" class="svelte-91ll7b"/></label> <label class="svelte-91ll7b">Model ID <input placeholder="Qwen3-4B-Q4_K_M" class="svelte-91ll7b"/></label></div> <label class="svelte-91ll7b">Benchmark tasks JSONL path <input class="svelte-91ll7b"/></label> <div class="field-row svelte-91ll7b"><label class="svelte-91ll7b">Output report JSON path <input class="svelte-91ll7b"/></label> <label class="svelte-91ll7b">Splits <input placeholder="eval,control" class="svelte-91ll7b"/></label></div> <label class="svelte-91ll7b">Local GGUF path (optional, binds model SHA-256) <input placeholder="staging/export/model-Q4_K_M.gguf" class="svelte-91ll7b"/></label> <div class="row-actions svelte-91ll7b"><button type="button" class="btn primary svelte-91ll7b">Run Live Grade</button> <!></div></div></section></div> <!> <!></div>`);
const Pu = {
  hash: "svelte-91ll7b",
  code: `.stack.svelte-91ll7b {display:grid;gap:14px;}.two-col.svelte-91ll7b {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-91ll7b {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-91ll7b {align-items:center;display:flex;gap:10px;}.panel.svelte-91ll7b h3:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-91ll7b {color:var(--md-muted);font-size:0.85rem;margin:0;}.k.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.form.svelte-91ll7b {display:grid;gap:10px;}.field-row.svelte-91ll7b {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}label.svelte-91ll7b {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-91ll7b:focus-visible,
  .btn.svelte-91ll7b:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-91ll7b,
  .gate-pills.svelte-91ll7b {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-91ll7b:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-91ll7b {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-91ll7b {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-91ll7b {border-color:var(--md-bad);color:var(--md-bad);}.delta-grid.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px 14px;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));margin:0;padding:12px;}.delta-grid.svelte-91ll7b dt:where(.svelte-91ll7b) {color:var(--md-muted);font-size:0.78rem;}.delta-grid.svelte-91ll7b dd:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:2px 0 0;}.wlt-box.svelte-91ll7b {display:grid;gap:6px;}.wlt-bar.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:flex;height:10px;overflow:hidden;}.seg.win.svelte-91ll7b {background:var(--md-good);}.seg.tie.svelte-91ll7b {background:var(--md-border);}.seg.loss.svelte-91ll7b {background:var(--md-bad);}.table-wrap.svelte-91ll7b {overflow-x:auto;}table.svelte-91ll7b {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-91ll7b,
  td.svelte-91ll7b {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;}th.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}`
};
function Eu(e, t) {
  er(t, !0), br(e, Pu);
  let r = /* @__PURE__ */ q(""), a = /* @__PURE__ */ q(""), s = /* @__PURE__ */ q(""), i = /* @__PURE__ */ q("http://127.0.0.1:9337/v1"), o = /* @__PURE__ */ q(""), u = /* @__PURE__ */ q("benchmarks/gate0/prompts/exec_tasks.jsonl"), p = /* @__PURE__ */ q("staging/eval-report.json"), f = /* @__PURE__ */ q(""), v = /* @__PURE__ */ q("eval,control"), c = 1024, h = 180, y = /* @__PURE__ */ q(null);
  const S = /* @__PURE__ */ _e(() => t.busyOp === null && l(r).trim().length > 0 && l(a).trim().length > 0), G = /* @__PURE__ */ _e(() => t.busyOp === null && l(i).trim().length > 0 && l(o).trim().length > 0 && l(u).trim().length > 0 && l(p).trim().length > 0), _ = /* @__PURE__ */ _e(() => {
    var D;
    return ((D = t.compareResult) == null ? void 0 : D.verdict) ?? null;
  }), j = /* @__PURE__ */ _e(() => {
    var D;
    return ((D = t.compareResult) == null ? void 0 : D.eval_win_loss_tie) ?? null;
  }), T = /* @__PURE__ */ _e(() => l(j) ? l(j).wins + l(j).losses + l(j).ties : 0), P = /* @__PURE__ */ _e(() => {
    var D;
    return (D = l(_)) != null && D.slices ? Object.entries(l(_).slices) : [];
  }), L = /* @__PURE__ */ _e(() => t.gradeResult ? Object.entries(t.gradeResult) : []);
  function Q(D) {
    return D === "PASS" ? "good" : D === "FAIL" ? "bad" : "neutral";
  }
  function K() {
    const D = Vv({
      baseReportPath: l(r),
      tunedReportPath: l(a),
      minSliceCount: l(s)
    });
    t.onCompare(D);
  }
  async function k() {
    const D = Hv({
      baseUrl: l(i),
      model: l(o),
      tasksPath: l(u),
      outPath: l(p),
      modelGguf: l(f),
      splits: l(v),
      maxTokens: c,
      timeoutSecs: h
    });
    await t.onGrade(D) && w(y, bt(D.out_path));
  }
  var R = ju(), V = d(R), $ = d(V), ve = n(d($), 4), J = d(ve), we = n(d(J)), ge = n(J, 2), qe = n(d(ge)), Me = n(ge, 2), Y = n(d(Me)), E = n(Me, 2), z = x(E), Z = n($, 2), ce = n(d(Z), 4), C = d(ce), B = d(C), ie = n(d(B)), xe = n(B, 2), Ee = n(d(xe)), re = n(C, 2), fe = n(d(re)), oe = n(re, 2), he = d(oe), Re = n(d(he)), We = n(he, 2), at = n(d(We)), lt = n(oe, 2), Ze = n(d(lt)), ot = n(lt, 2), Xe = d(ot), le = n(Xe, 2);
  {
    var be = (D) => {
      var Se = pu(), $e = St(Se), dt = n($e, 2);
      X("click", $e, () => w(r, bt(l(y) ?? ""))), X("click", dt, () => w(a, bt(l(y) ?? ""))), g(D, Se);
    };
    A(le, (D) => {
      l(y) && D(be);
    });
  }
  var Qe = n(V, 2);
  {
    var Ve = (D) => {
      var Se = wu(), $e = d(Se), dt = d($e), U = n(d(dt), 2), Ne = x(U, !0), F = n(dt, 2);
      {
        var ee = (ct) => {
          var zt = _u(), Vt = x(zt);
          I(() => m(Vt, `Slices evaluated: ${l(_).slice_gate.evaluated_slices ?? ""} · skipped:
            ${l(_).slice_gate.skipped_slices ?? ""} (min n=${l(_).slice_gate.min_slice_count ?? ""})`)), g(ct, zt);
        };
        A(F, (ct) => {
          l(_).slice_gate && ct(ee);
        });
      }
      var pe = n($e, 2), se = d(pe), N = x(se), H = n(se, 2), ue = x(H), Te = n(H, 2), Je = x(Te), vt = n(Te, 2), _t = x(vt), et = n(vt, 2), jt = x(et), Ie = n(pe, 2), Ae = d(Ie), ut = n(d(Ae), 2), nt = x(ut, !0), Dt = n(Ae, 2), Pt = n(d(Dt), 2), rr = x(Pt, !0), Dr = n(Dt, 2), Or = n(d(Dr), 2), La = x(Or, !0), ca = n(Dr, 2), fa = n(d(ca), 2), Ca = x(fa, !0), Xr = n(ca, 2), Aa = n(d(Xr), 2), za = x(Aa, !0), Ia = n(Xr, 2), Ga = n(d(Ia), 2), bl = x(Ga, !0), Fa = n(Ie, 2);
      {
        var vs = (ct) => {
          var zt = gu(), Vt = d(zt), Mr = n(d(Vt), 2), mr = x(Mr), ar = n(Vt, 2), Nr = d(ar);
          {
            var Ja = (pt) => {
              var xt = hu();
              I(() => ma(xt, `width: ${l(j).wins / l(T) * 100}%`)), g(pt, xt);
            };
            A(Nr, (pt) => {
              l(j).wins > 0 && pt(Ja);
            });
          }
          var ft = n(Nr, 2);
          {
            var gr = (pt) => {
              var xt = bu();
              I(() => ma(xt, `width: ${l(j).ties / l(T) * 100}%`)), g(pt, xt);
            };
            A(ft, (pt) => {
              l(j).ties > 0 && pt(gr);
            });
          }
          var Lr = n(ft, 2);
          {
            var $r = (pt) => {
              var xt = mu();
              I(() => ma(xt, `width: ${l(j).losses / l(T) * 100}%`)), g(pt, xt);
            };
            A(Lr, (pt) => {
              l(j).losses > 0 && pt($r);
            });
          }
          I(() => {
            m(mr, `${l(j).wins ?? ""}W · ${l(j).ties ?? ""}T · ${l(j).losses ?? ""}L (${l(T) ?? ""} tasks)`), De(ar, "aria-label", `${l(j).wins ?? ""} wins, ${l(j).ties ?? ""} ties, ${l(j).losses ?? ""} losses`);
          }), g(ct, zt);
        };
        A(Fa, (ct) => {
          l(T) > 0 && ct(vs);
        });
      }
      var us = n(Fa, 2);
      {
        var cs = (ct) => {
          var zt = yu(), Vt = d(zt), Mr = n(d(Vt));
          ha(Mr, 21, () => l(P), ([mr, ar]) => mr, (mr, ar) => {
            let Nr = /* @__PURE__ */ As(() => Sn(l(ar), 2)), Ja = () => l(Nr)[0], ft = () => l(Nr)[1];
            var gr = xu(), Lr = d(gr), $r = d(Lr), pt = x($r, !0), xt = n(Lr), Ba = d(xt), fs = x(Ba, !0), ea = n(xt), Ua = x(ea), pa = n(ea), ml = x(pa, !0), Va = n(pa), gl = x(Va, !0), xl = n(Va), ps = x(xl, !0), _s = n(xl), yl = d(_s);
            {
              var hs = (Ht) => {
                var Cr = Fe();
                I(() => m(Cr, `${ft().win_loss_tie.wins ?? ""}/${ft().win_loss_tie.losses ?? ""}/${ft().win_loss_tie.ties ?? ""}`)), g(Ht, Cr);
              }, bs = (Ht) => {
                var Cr = Fe("—");
                g(Ht, Cr);
              };
              A(yl, (Ht) => {
                ft().win_loss_tie ? Ht(hs) : Ht(bs, -1);
              });
            }
            I(
              (Ht, Cr, ms, wl) => {
                m(pt, Ja()), Oe(Ba, 1, `pill ${Ht ?? ""}`, "svelte-91ll7b"), m(fs, ft().status), m(Ua, `${ft().base_count ?? ""}/${ft().tuned_count ?? ""}`), m(ml, Cr), m(gl, ms), m(ps, wl);
              },
              [
                () => Q(ft().status),
                () => yr(ft().strict_pass_pp_delta, " pp"),
                () => yr(ft().reasoning_delta),
                () => yr(ft().grounding_violation_pp_delta, " pp")
              ]
            ), g(mr, gr);
          }), g(ct, zt);
        };
        A(us, (ct) => {
          l(P).length > 0 && ct(cs);
        });
      }
      I(
        (ct, zt, Vt, Mr, mr, ar) => {
          Oe(U, 1, `pill ${l(_).decision === "GO" ? "good" : "bad"}`, "svelte-91ll7b"), m(Ne, l(_).decision), Oe(se, 1, `pill ${l(_).gates.reasoning_gain ? "good" : "bad"}`, "svelte-91ll7b"), m(N, `Reasoning Gain: ${l(_).gates.reasoning_gain ? "PASS" : "FAIL"}`), Oe(H, 1, `pill ${l(_).gates.strict_pass_gain ? "good" : "bad"}`, "svelte-91ll7b"), m(ue, `Strict Pass: ${l(_).gates.strict_pass_gain ? "PASS" : "FAIL"}`), Oe(Te, 1, `pill ${l(_).gates.no_control_regression ? "good" : "bad"}`, "svelte-91ll7b"), m(Je, `Control Holdout: ${l(_).gates.no_control_regression ? "PASS" : "FAIL"}`), Oe(vt, 1, `pill ${l(_).gates.no_grounding_regression ? "good" : "bad"}`, "svelte-91ll7b"), m(_t, `Grounding: ${l(_).gates.no_grounding_regression ? "PASS" : "FAIL"}`), Oe(et, 1, `pill ${l(_).gates.no_slice_regression ? "good" : "bad"}`, "svelte-91ll7b"), m(jt, `Slices: ${l(_).gates.no_slice_regression ? "PASS" : "FAIL"}`), m(nt, ct), m(rr, zt), m(La, Vt), m(Ca, Mr), m(za, mr), m(bl, ar);
        },
        [
          () => yr(l(_).eval_strict_pass_pp_delta, " pp"),
          () => yr(l(_).eval_reasoning_delta),
          () => yr(l(_).eval_style_delta),
          () => yr(l(_).control_strict_pass_pp_delta, " pp"),
          () => yr(l(_).eval_grounding_violation_pp_delta, " pp"),
          () => yr(l(_).eval_escalation_pp_delta, " pp")
        ]
      ), g(D, Se);
    };
    A(Qe, (D) => {
      l(_) && l(j) && D(Ve);
    });
  }
  var st = n(Qe, 2);
  {
    var ae = (D) => {
      var Se = Su(), $e = n(d(Se), 2), dt = d($e), U = n(d(dt));
      ha(U, 21, () => l(L), ([Ne, F]) => Ne, (Ne, F) => {
        let ee = /* @__PURE__ */ As(() => Sn(l(F), 2)), pe = () => l(ee)[0], se = () => l(ee)[1];
        var N = ku(), H = d(N), ue = d(H), Te = x(ue, !0), Je = n(H), vt = x(Je, !0), _t = n(Je), et = x(_t), jt = n(_t), Ie = x(jt, !0), Ae = n(jt), ut = x(Ae, !0), nt = n(Ae), Dt = x(nt, !0), Pt = n(nt), rr = x(Pt), Dr = n(Pt), Or = x(Dr);
        I(
          (La, ca, fa, Ca, Xr, Aa, za) => {
            m(Te, pe()), m(vt, se().count), m(et, `${se().strict_pass ?? ""}/${se().count ?? ""} (${La ?? ""}%)`), m(Ie, ca), m(ut, fa), m(Dt, Ca), m(rr, `${Xr ?? ""}%`), m(Or, `${Aa ?? ""} / ${za ?? ""} ms`);
          },
          [
            () => se().strict_pass_pct.toFixed(1),
            () => se().mean_score.toFixed(1),
            () => se().mean_reasoning_score.toFixed(1),
            () => se().mean_style_score.toFixed(1),
            () => se().grounding_violation_pct.toFixed(1),
            () => se().latency_p50_ms.toFixed(0),
            () => se().latency_p95_ms.toFixed(0)
          ]
        ), g(Ne, N);
      }), g(D, Se);
    };
    A(st, (D) => {
      l(L).length > 0 && D(ae);
    });
  }
  I(() => {
    Le(z, "disabled", !l(S)), Le(Xe, "disabled", !l(G));
  }), ne(we, () => l(r), (D) => w(r, D)), ne(qe, () => l(a), (D) => w(a, D)), ne(Y, () => l(s), (D) => w(s, D)), X("click", z, K), ne(ie, () => l(i), (D) => w(i, D)), ne(Ee, () => l(o), (D) => w(o, D)), ne(fe, () => l(u), (D) => w(u, D)), ne(Re, () => l(p), (D) => w(p, D)), ne(at, () => l(v), (D) => w(v, D)), ne(Ze, () => l(f), (D) => w(f, D)), X("click", Xe, k), g(e, R), tr();
}
Tr(["click"]);
var qu = /* @__PURE__ */ M('<div class="spark-wrap svelte-1p7ogni"><div class="spark-meta svelte-1p7ogni"><span class="k svelte-1p7ogni"> </span> <span class="nums svelte-1p7ogni"> <strong class="svelte-1p7ogni"> </strong> </span></div> <svg class="spark svelte-1p7ogni" preserveAspectRatio="none" role="img"><polyline fill="none" stroke="var(--md-accent)" stroke-width="2" vector-effect="non-scaling-stroke"></polyline></svg></div>');
const Ru = {
  hash: "svelte-1p7ogni",
  code: ".spark-wrap.svelte-1p7ogni {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:6px;padding:10px 12px;}.spark-meta.svelte-1p7ogni {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.k.svelte-1p7ogni {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.nums.svelte-1p7ogni {color:var(--md-muted);font-size:0.85rem;}.nums.svelte-1p7ogni strong:where(.svelte-1p7ogni) {color:var(--md-fg);font-weight:600;}.spark.svelte-1p7ogni {display:block;height:56px;width:100%;}"
};
function Tu(e, t) {
  er(t, !0), br(e, Ru);
  const r = 260, a = 56, s = 6, i = /* @__PURE__ */ _e(() => {
    if (t.points.length === 0) return null;
    const f = Math.min(...t.points), v = Math.max(...t.points), c = v - f || 1, h = t.points.map((y, S) => {
      const G = t.points.length === 1 ? r / 2 : s + S / (t.points.length - 1) * (r - s * 2), _ = a - s - (y - f) / c * (a - s * 2);
      return `${G.toFixed(1)},${_.toFixed(1)}`;
    });
    return {
      first: t.points[0],
      last: t.points[t.points.length - 1],
      min: f,
      max: v,
      polyline: h.join(" ")
    };
  });
  var o = $i(), u = St(o);
  {
    var p = (f) => {
      var v = qu(), c = d(v), h = d(c), y = x(h), S = n(h, 2), G = d(S), _ = n(G), j = x(_, !0), T = n(_), P = n(c, 2);
      De(P, "viewBox", "0 0 260 56");
      var L = x(P);
      I(
        (Q, K, k, R, V) => {
          m(y, `Worker Loss (${t.points.length ?? ""} pts)`), m(G, `start ${Q ?? ""} → latest `), m(j, K), m(T, ` (min
        ${k ?? ""})`), De(P, "aria-label", `Training loss sparkline from ${R ?? ""} to ${V ?? ""}`), De(L, "points", l(i).polyline);
        },
        [
          () => l(i).first.toFixed(4),
          () => l(i).last.toFixed(4),
          () => l(i).min.toFixed(4),
          () => l(i).first.toFixed(4),
          () => l(i).last.toFixed(4)
        ]
      ), g(f, v);
    };
    A(u, (f) => {
      l(i) && f(p);
    });
  }
  g(e, o), tr();
}
const Du = (e, t = Ms, r = Ms) => {
  var a = Cu(), s = St(a);
  {
    var i = (v) => {
      var c = Ou(), h = d(c);
      De(h, "aria-valuemin", 0), De(h, "aria-valuemax", 100);
      var y = x(h), S = n(h, 2), G = d(S), _ = n(G);
      {
        var j = (T) => {
          var P = Fe();
          I(() => m(P, `(${t().progress.completed ?? ""}/${t().progress.total ?? ""})`)), g(T, P);
        };
        A(_, (T) => {
          var P, L;
          ((P = t().progress) == null ? void 0 : P.completed) != null && ((L = t().progress) == null ? void 0 : L.total) != null && T(j);
        });
      }
      I(() => {
        var T;
        De(h, "aria-label", `${t().id ?? ""} progress`), De(h, "aria-valuenow", r()), ma(y, `width: ${r() ?? ""}%`), m(G, `${((T = t().progress) == null ? void 0 : T.stage) ?? "" ?? ""} ${r() ?? ""}% `);
      }), g(v, c);
    }, o = (v) => {
      var c = Mu(), h = x(c, !0);
      I(() => m(h, t().progress.stage)), g(v, c);
    }, u = (v) => {
      var c = Nu();
      g(v, c);
    };
    A(s, (v) => {
      var c;
      r() !== null ? v(i) : (c = t().progress) != null && c.stage ? v(o, 1) : v(u, -1);
    });
  }
  var p = n(s, 2);
  {
    var f = (v) => {
      var c = Lu(), h = d(c);
      {
        var y = (T) => {
          var P = Fe();
          I((L) => m(P, `loss ${L ?? ""}`), [() => t().progress.loss.toFixed(4)]), g(T, P);
        };
        A(h, (T) => {
          var P;
          ((P = t().progress) == null ? void 0 : P.loss) != null && T(y);
        });
      }
      var S = n(h, 2);
      {
        var G = (T) => {
          var P = Fe("·");
          g(T, P);
        };
        A(S, (T) => {
          var P, L;
          ((P = t().progress) == null ? void 0 : P.loss) != null && ((L = t().progress) != null && L.message) && T(G);
        });
      }
      var _ = n(S, 2);
      {
        var j = (T) => {
          var P = Fe();
          I(() => m(P, t().progress.message)), g(T, P);
        };
        A(_, (T) => {
          var P;
          (P = t().progress) != null && P.message && T(j);
        });
      }
      g(v, c);
    };
    A(p, (v) => {
      var c, h;
      (((c = t().progress) == null ? void 0 : c.loss) != null || (h = t().progress) != null && h.message) && v(f);
    });
  }
  g(e, a);
};
var Ou = /* @__PURE__ */ M('<div class="prog svelte-66ywof"><div class="bar svelte-66ywof" role="progressbar"><div class="fill svelte-66ywof"></div></div> <span> <!></span></div>'), Mu = /* @__PURE__ */ M('<span class="muted svelte-66ywof"> </span>'), Nu = /* @__PURE__ */ M('<span class="muted svelte-66ywof">—</span>'), Lu = /* @__PURE__ */ M('<div class="muted svelte-66ywof"><!> <!> <!></div>'), Cu = /* @__PURE__ */ M("<!> <!>", 1), Au = /* @__PURE__ */ M('<p class="muted svelte-66ywof">Loading distillation jobs…</p>'), zu = /* @__PURE__ */ M('<p class="muted svelte-66ywof">No distillation jobs yet. Use <strong>Distill &amp; Data</strong> or run <code>mesh-distill distill</code>.</p>'), Jn = /* @__PURE__ */ M('<div class="detail svelte-66ywof"> </div>'), Iu = /* @__PURE__ */ M('<button type="button" class="btn primary svelte-66ywof"> </button>'), Gu = /* @__PURE__ */ M('<button type="button" class="btn svelte-66ywof">Cancel</button>'), Fu = /* @__PURE__ */ M('<button type="button" class="btn primary svelte-66ywof">Promote</button>'), Ju = /* @__PURE__ */ M('<tr><td class="svelte-66ywof"><button type="button" class="link svelte-66ywof"> </button> <!> <!></td><td class="svelte-66ywof"><div> </div> <div class="muted svelte-66ywof"> </div></td><td class="svelte-66ywof"><span> </span></td><td class="svelte-66ywof"><!></td><td class="row-actions svelte-66ywof"><!> <!> <!> <button type="button" class="btn svelte-66ywof"> </button></td></tr>'), Bu = /* @__PURE__ */ M('<div class="table-wrap svelte-66ywof"><table class="svelte-66ywof"><thead><tr><th class="svelte-66ywof">Job</th><th class="svelte-66ywof">Model &amp; Recipe</th><th class="svelte-66ywof">Phase</th><th class="svelte-66ywof">Progress</th><th class="svelte-66ywof">Actions</th></tr></thead><tbody></tbody></table></div>'), Uu = /* @__PURE__ */ M("· GGUF: <code> </code>", 1), Vu = /* @__PURE__ */ M('<button type="button" class="btn svelte-66ywof"> </button>'), Hu = /* @__PURE__ */ M("<li> </li>"), Wu = /* @__PURE__ */ M('<li class="step current svelte-66ywof"> </li>'), Qu = /* @__PURE__ */ M('<div class="subcard svelte-66ywof"><h4 class="svelte-66ywof">Manual Promotion Overrides</h4> <div class="inline-form svelte-66ywof"><label class="svelte-66ywof">Base report JSON (optional) <input placeholder="staging/eval-base.json" class="svelte-66ywof"/></label> <label class="svelte-66ywof">Tuned report JSON (optional) <input placeholder="staging/eval-tuned.json" class="svelte-66ywof"/></label> <label class="svelte-66ywof">Target slot dir (optional) <input placeholder="/var/lib/mesh-distill/slot" class="svelte-66ywof"/></label></div> <div class="row-actions svelte-66ywof"><button type="button" class="btn primary svelte-66ywof">Verify &amp; Promote Job</button></div></div>'), Ku = /* @__PURE__ */ M("· Gate: <strong> </strong>", 1), Yu = /* @__PURE__ */ M('<li class="svelte-66ywof"><span> </span> <strong> </strong> <span class="muted svelte-66ywof"> </span></li>'), Zu = /* @__PURE__ */ M('<p class="err-line svelte-66ywof"> </p>'), Xu = /* @__PURE__ */ M('<div class="err-list svelte-66ywof"></div>'), $u = /* @__PURE__ */ M('<div class="subcard svelte-66ywof" aria-label="Bundle verification result"><div class="panel-hdr svelte-66ywof"><h4 class="svelte-66ywof">Bundle Integrity</h4> <span> </span></div> <p class="muted svelte-66ywof">Manifest: <code> </code> <!></p> <ul class="checks svelte-66ywof"></ul> <!></div>'), ec = /* @__PURE__ */ M('<pre class="logs svelte-66ywof"> </pre>'), tc = /* @__PURE__ */ M('<p class="muted svelte-66ywof"> </p>'), rc = /* @__PURE__ */ M('<p class="muted svelte-66ywof">No worker log lines recorded yet.</p>'), ac = /* @__PURE__ */ M('<h4 class="svelte-66ywof">Eval Server Log</h4> <pre class="logs svelte-66ywof"> </pre>', 1), lc = /* @__PURE__ */ M('<section class="panel svelte-66ywof"><div class="panel-hdr svelte-66ywof"><div><h3 class="svelte-66ywof"> </h3> <p class="muted svelte-66ywof">Output: <code> </code> <!></p></div> <div class="row-actions svelte-66ywof"><button type="button" class="btn svelte-66ywof">Verify Bundle</button> <!> <button type="button" class="btn svelte-66ywof">Close</button></div></div> <ol class="stepper svelte-66ywof" aria-label="Job lifecycle stages"><!> <!></ol> <!> <!> <!> <div class="log-controls svelte-66ywof"><label class="filter-label svelte-66ywof">Filter logs <input type="search" placeholder="Search worker or eval logs…" class="svelte-66ywof"/></label> <label class="tail-label svelte-66ywof">Tail lines <select class="svelte-66ywof"><option>80 lines</option><option>200 lines</option><option>500 lines</option></select></label></div> <!> <!></section>'), sc = /* @__PURE__ */ M('<section class="panel svelte-66ywof" aria-label="Distillation jobs"><!></section> <!>', 1);
const nc = {
  hash: "svelte-66ywof",
  code: `.panel.svelte-66ywof {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-66ywof {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel-hdr.svelte-66ywof h3:where(.svelte-66ywof),
  .panel.svelte-66ywof h4:where(.svelte-66ywof) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-66ywof,
  .detail.svelte-66ywof {color:var(--md-muted);font-size:0.85rem;margin:0;}.detail.svelte-66ywof {font-size:0.78rem;margin-top:2px;}.table-wrap.svelte-66ywof {overflow-x:auto;}table.svelte-66ywof {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-66ywof,
  td.svelte-66ywof {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;vertical-align:top;}th.svelte-66ywof {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}tr.selected.svelte-66ywof {background:var(--md-panel);}.link.svelte-66ywof {background:none;border:none;border-radius:var(--md-radius);color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.link.svelte-66ywof:focus-visible,
  .btn.svelte-66ywof:focus-visible,
  input.svelte-66ywof:focus-visible,
  select.svelte-66ywof:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-66ywof:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-66ywof {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-66ywof {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.prog.svelte-66ywof {display:grid;font-size:0.78rem;gap:4px;min-width:140px;}.bar.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-66ywof {background:var(--md-accent);height:100%;}.row-actions.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;}.stepper.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;}.step.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.step.done.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.step.current.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.subcard.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.inline-form.svelte-66ywof {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));}.log-controls.svelte-66ywof {display:flex;flex-wrap:wrap;gap:10px;}.filter-label.svelte-66ywof {flex:1;min-width:220px;}.tail-label.svelte-66ywof {min-width:130px;}label.svelte-66ywof {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-66ywof,
  select.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}.checks.svelte-66ywof {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.checks.svelte-66ywof li:where(.svelte-66ywof) {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:8px;}.err-list.svelte-66ywof {display:grid;gap:4px;}.err-line.svelte-66ywof {color:var(--md-bad);font-size:0.85rem;margin:0;}.logs.svelte-66ywof {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;max-height:280px;overflow:auto;padding:10px 12px;white-space:pre-wrap;}`
};
function ic(e, t) {
  er(t, !0), br(e, nc);
  const r = [
    { id: "planned", label: "Planned" },
    { id: "running_sft", label: "SFT" },
    { id: "running_dpo", label: "DPO" },
    { id: "exporting_gguf", label: "Export" },
    { id: "evaluating_gate", label: "Gate" },
    { id: "succeeded", label: "Succeeded" }
  ], a = /* @__PURE__ */ _e(() => t.jobs.find((k) => k.id === t.selectedJobId) ?? null), s = /* @__PURE__ */ _e(() => l(a) ? y(l(a).phase) : -1);
  let i = /* @__PURE__ */ q(""), o = /* @__PURE__ */ q(!1), u = /* @__PURE__ */ q(""), p = /* @__PURE__ */ q(""), f = /* @__PURE__ */ q("");
  const v = /* @__PURE__ */ _e(() => t.jobLogs ? Iv(t.jobLogs.worker_log_tail) : []), c = /* @__PURE__ */ _e(() => {
    var V;
    const k = ((V = t.jobLogs) == null ? void 0 : V.worker_log_tail) ?? [], R = l(i).trim().toLowerCase();
    return R ? k.filter(($) => $.toLowerCase().includes(R)) : k;
  }), h = /* @__PURE__ */ _e(() => {
    var V;
    const k = ((V = t.jobLogs) == null ? void 0 : V.eval_server_log_tail) ?? [], R = l(i).trim().toLowerCase();
    return R ? k.filter(($) => $.toLowerCase().includes(R)) : k;
  });
  function y(k) {
    return r.findIndex((R) => R.id === k);
  }
  function S(k) {
    const R = l(u).trim(), V = l(p).trim(), $ = l(f).trim();
    t.onPromoteJob({
      job_id: k,
      ...R ? { base_report_path: R } : {},
      ...V ? { tuned_report_path: V } : {},
      ...$ ? { slot_dir: $ } : {}
    });
  }
  var G = sc(), _ = St(G), j = d(_);
  {
    var T = (k) => {
      var R = Au();
      g(k, R);
    }, P = (k) => {
      var R = zu();
      g(k, R);
    }, L = (k) => {
      var R = Bu(), V = d(R), $ = n(d(V));
      ha($, 21, () => t.jobs, (ve) => ve.id, (ve, J) => {
        var we = Ju(), ge = d(we), qe = d(ge), Me = x(qe, !0), Y = n(qe, 2);
        {
          var E = (ae) => {
            var D = Jn(), Se = x(D, !0);
            I(() => m(Se, l(J).last_detail)), g(ae, D);
          };
          A(Y, (ae) => {
            l(J).last_detail && ae(E);
          });
        }
        var z = n(Y, 2);
        {
          var Z = (ae) => {
            var D = Jn(), Se = x(D);
            I(() => m(Se, `Preempted ${l(J).preempt_count ?? ""}×`)), g(ae, D);
          };
          A(z, (ae) => {
            l(J).preempt_count > 0 && ae(Z);
          });
        }
        var ce = n(ge), C = d(ce), B = x(C, !0), ie = n(C, 2), xe = x(ie), Ee = n(ce), re = d(Ee), fe = x(re, !0), oe = n(Ee), he = d(oe);
        {
          let ae = /* @__PURE__ */ _e(() => zv(l(J).progress));
          Du(he, () => l(J), () => l(ae));
        }
        var Re = n(oe), We = d(Re);
        {
          var at = (ae) => {
            var D = Iu(), Se = x(D, !0);
            I(() => {
              Le(D, "disabled", t.busyOp !== null), m(Se, l(J).phase === "preempted" ? "Resume" : "Run");
            }), X("click", D, () => t.onRunJob(l(J).id)), g(ae, D);
          }, lt = /* @__PURE__ */ _e(() => Lv(l(J).phase));
          A(We, (ae) => {
            l(lt) && ae(at);
          });
        }
        var Ze = n(We, 2);
        {
          var ot = (ae) => {
            var D = Gu();
            I(() => Le(D, "disabled", t.busyOp !== null)), X("click", D, () => t.onCancelJob(l(J).id)), g(ae, D);
          }, Xe = /* @__PURE__ */ _e(() => Cv(l(J).phase));
          A(Ze, (ae) => {
            l(Xe) && ae(ot);
          });
        }
        var le = n(Ze, 2);
        {
          var be = (ae) => {
            var D = Fu();
            I(() => Le(D, "disabled", t.busyOp !== null)), X("click", D, () => t.onPromoteJob({ job_id: l(J).id })), g(ae, D);
          }, Qe = /* @__PURE__ */ _e(() => Ts(l(J).phase));
          A(le, (ae) => {
            l(Qe) && ae(be);
          });
        }
        var Ve = n(le, 2), st = x(Ve, !0);
        I(
          (ae, D, Se) => {
            Oe(we, 1, mn(t.selectedJobId === l(J).id ? "selected" : ""), "svelte-66ywof"), De(qe, "aria-expanded", t.selectedJobId === l(J).id), m(Me, l(J).id), m(B, l(J).spec.base_model), m(xe, `${ae ?? ""} · ${l(J).spec.quant_type ?? ""}`), Oe(re, 1, `pill ${D ?? ""}`, "svelte-66ywof"), m(fe, Se), m(st, t.selectedJobId === l(J).id ? "Hide Inspector" : "Inspect");
          },
          [
            () => Av(l(J).spec),
            () => Nv(l(J).phase),
            () => Fn(l(J).phase)
          ]
        ), X("click", qe, () => {
          w(o, !1), t.onSelectJob(l(J).id);
        }), X("click", Ve, () => {
          w(o, !1), t.onSelectJob(l(J).id);
        }), g(ve, we);
      }), g(k, R);
    };
    A(j, (k) => {
      t.loading && t.jobs.length === 0 ? k(T) : t.jobs.length === 0 ? k(P, 1) : k(L, -1);
    });
  }
  var Q = n(_, 2);
  {
    var K = (k) => {
      var R = lc(), V = d(R), $ = d(V), ve = d($), J = x(ve), we = n(ve, 2), ge = n(d(we)), qe = x(ge, !0), Me = n(ge, 2);
      {
        var Y = (F) => {
          var ee = Uu(), pe = n(St(ee)), se = x(pe, !0);
          I(() => m(se, l(a).promoted_gguf_path)), g(F, ee);
        };
        A(Me, (F) => {
          l(a).promoted_gguf_path && F(Y);
        });
      }
      var E = n($, 2), z = d(E), Z = n(z, 2);
      {
        var ce = (F) => {
          var ee = Vu(), pe = x(ee, !0);
          I(() => m(pe, l(o) ? "Hide Promote Options" : "Promote with Reports…")), X("click", ee, () => w(o, !l(o))), g(F, ee);
        }, C = /* @__PURE__ */ _e(() => Ts(l(a).phase));
        A(Z, (F) => {
          l(C) && F(ce);
        });
      }
      var B = n(Z, 2), ie = n(V, 2), xe = d(ie);
      ha(xe, 19, () => r, (F) => F.id, (F, ee, pe) => {
        var se = Hu(), N = x(se, !0);
        I(() => {
          Oe(
            se,
            1,
            `step ${l(s) === l(pe) ? "current" : l(s) > l(pe) ? "done" : ""}`,
            "svelte-66ywof"
          ), De(se, "aria-current", l(s) === l(pe) ? "step" : void 0), m(N, l(ee).label);
        }), g(F, se);
      });
      var Ee = n(xe, 2);
      {
        var re = (F) => {
          var ee = Wu(), pe = x(ee, !0);
          I((se) => m(pe, se), [() => Fn(l(a).phase)]), g(F, ee);
        };
        A(Ee, (F) => {
          l(s) === -1 && F(re);
        });
      }
      var fe = n(ie, 2);
      {
        var oe = (F) => {
          var ee = Qu(), pe = n(d(ee), 2), se = d(pe), N = n(d(se)), H = n(se, 2), ue = n(d(H)), Te = n(H, 2), Je = n(d(Te)), vt = n(pe, 2), _t = x(vt);
          I(() => Le(_t, "disabled", t.busyOp !== null)), ne(N, () => l(u), (et) => w(u, et)), ne(ue, () => l(p), (et) => w(p, et)), ne(Je, () => l(f), (et) => w(f, et)), X("click", _t, () => S(l(a).id)), g(F, ee);
        }, he = /* @__PURE__ */ _e(() => l(o) && Ts(l(a).phase));
        A(fe, (F) => {
          l(he) && F(oe);
        });
      }
      var Re = n(fe, 2);
      {
        var We = (F) => {
          var ee = $u(), pe = d(ee), se = n(d(pe), 2), N = x(se, !0), H = n(pe, 2), ue = n(d(H)), Te = x(ue, !0), Je = n(ue, 2);
          {
            var vt = (Ie) => {
              var Ae = Ku(), ut = n(St(Ae)), nt = x(ut, !0);
              I(() => m(nt, t.bundleReport.gate_decision)), g(Ie, Ae);
            };
            A(Je, (Ie) => {
              t.bundleReport.gate_decision && Ie(vt);
            });
          }
          var _t = n(H, 2);
          ha(_t, 21, () => t.bundleReport.checks, (Ie) => Ie.name, (Ie, Ae) => {
            var ut = Yu(), nt = d(ut), Dt = x(nt, !0), Pt = n(nt, 2), rr = x(Pt, !0), Dr = n(Pt, 2), Or = x(Dr, !0);
            I(() => {
              Oe(nt, 1, `pill ${l(Ae).passed ? "good" : "bad"}`, "svelte-66ywof"), m(Dt, l(Ae).passed ? "PASS" : "FAIL"), m(rr, l(Ae).name), m(Or, l(Ae).detail);
            }), g(Ie, ut);
          });
          var et = n(_t, 2);
          {
            var jt = (Ie) => {
              var Ae = Xu();
              ha(Ae, 20, () => t.bundleReport.errors, (ut) => ut, (ut, nt) => {
                var Dt = Zu(), Pt = x(Dt, !0);
                I(() => m(Pt, nt)), g(ut, Dt);
              }), g(Ie, Ae);
            };
            A(et, (Ie) => {
              t.bundleReport.errors.length > 0 && Ie(jt);
            });
          }
          I(
            (Ie) => {
              Oe(
                se,
                1,
                `pill ${t.bundleReport.status === "verified" ? "good" : t.bundleReport.status === "incomplete" ? "warn" : "bad"}`,
                "svelte-66ywof"
              ), m(N, Ie), m(Te, t.bundleReport.manifest_path);
            },
            [() => t.bundleReport.status.toUpperCase()]
          ), g(F, ee);
        };
        A(Re, (F) => {
          t.bundleReport && t.bundleReport.bundle_dir === l(a).spec.output_dir && F(We);
        });
      }
      var at = n(Re, 2);
      {
        var lt = (F) => {
          Tu(F, {
            get points() {
              return l(v);
            }
          });
        };
        A(at, (F) => {
          l(v).length >= 2 && F(lt);
        });
      }
      var Ze = n(at, 2), ot = d(Ze), Xe = n(d(ot)), le = n(ot, 2), be = n(d(le)), Qe = d(be);
      Qe.value = Qe.__value = 80;
      var Ve = n(Qe);
      Ve.value = Ve.__value = 200;
      var st = n(Ve);
      st.value = st.__value = 500;
      var ae;
      Pr(be);
      var D = n(Ze, 2);
      {
        var Se = (F) => {
          var ee = ec(), pe = x(ee, !0);
          I((se) => m(pe, se), [() => l(c).join(`
`)]), g(F, ee);
        }, $e = (F) => {
          var ee = tc(), pe = x(ee);
          I(() => m(pe, `No worker log lines match "${l(i) ?? ""}".`)), g(F, ee);
        }, dt = (F) => {
          var ee = rc();
          g(F, ee);
        };
        A(D, (F) => {
          l(c).length > 0 ? F(Se) : t.jobLogs && t.jobLogs.worker_log_tail.length > 0 ? F($e, 1) : F(dt, -1);
        });
      }
      var U = n(D, 2);
      {
        var Ne = (F) => {
          var ee = ac(), pe = n(St(ee), 2), se = x(pe, !0);
          I((N) => m(se, N), [() => l(h).join(`
`)]), g(F, ee);
        };
        A(U, (F) => {
          l(h).length > 0 && F(Ne);
        });
      }
      I(() => {
        De(R, "aria-label", `Job inspector for ${l(a).id ?? ""}`), m(J, `Inspector · ${l(a).id ?? ""}`), m(qe, l(a).spec.output_dir), Le(z, "disabled", t.busyOp !== null), ae !== (ae = t.logLines) && (be.value = (be.__value = ae) ?? "", gn(be, ae));
      }), X("click", z, () => t.onVerifyBundle(l(a).spec.output_dir)), X("click", B, () => t.onSelectJob(l(a).id)), ne(Xe, () => l(i), (F) => w(i, F)), X("change", be, (F) => t.onChangeLogLines(Number(F.currentTarget.value))), g(k, R);
    };
    A(Q, (k) => {
      l(a) && k(K);
    });
  }
  g(e, G), tr();
}
Tr(["click", "change"]);
var oc = /* @__PURE__ */ M('<p class="muted svelte-1hqtlak"><code> </code></p>'), dc = /* @__PURE__ */ M('<button type="button" class="btn svelte-1hqtlak">Rollback to Previous</button>'), vc = /* @__PURE__ */ M('<span class="pill good svelte-1hqtlak">Present</span>'), uc = /* @__PURE__ */ M('<span class="pill bad svelte-1hqtlak">Missing on Disk</span>'), cc = /* @__PURE__ */ M('<span class="pill good svelte-1hqtlak">Verified</span>'), fc = /* @__PURE__ */ M('<span class="pill bad svelte-1hqtlak">Digest Mismatch</span>'), pc = /* @__PURE__ */ M('<span class="pill svelte-1hqtlak">Unchecked</span>'), _c = /* @__PURE__ */ M('<span class="muted svelte-1hqtlak">(file not on disk)</span>'), hc = /* @__PURE__ */ M("<code> </code> <!>", 1), bc = /* @__PURE__ */ M('<span class="muted svelte-1hqtlak">None recorded</span>'), mc = /* @__PURE__ */ M('<dl class="kv svelte-1hqtlak"><dt class="svelte-1hqtlak">Active GGUF</dt> <dd class="inline-meta svelte-1hqtlak"><code> </code> <!></dd> <dt class="svelte-1hqtlak">Size</dt> <dd class="svelte-1hqtlak"> </dd> <dt class="svelte-1hqtlak">SHA-256</dt> <dd class="inline-meta svelte-1hqtlak"><code> </code> <!></dd> <dt class="svelte-1hqtlak">Rollback Target</dt> <dd class="svelte-1hqtlak"><!></dd></dl>'), gc = /* @__PURE__ */ M(`<p class="muted svelte-1hqtlak">No promoted model in <code> </code> yet. Promote a verified
        job that passes the Go/No-Go gate to activate it here.</p>`), xc = /* @__PURE__ */ M('<dl class="kv svelte-1hqtlak"><dt class="svelte-1hqtlak">Fused SafeTensors</dt> <dd class="svelte-1hqtlak"><code> </code></dd> <dt class="svelte-1hqtlak">BF16 GGUF</dt> <dd class="svelte-1hqtlak"><code> </code></dd> <dt class="svelte-1hqtlak">Quantized GGUF</dt> <dd class="svelte-1hqtlak"><code> </code></dd></dl> <pre class="cmd svelte-1hqtlak"> </pre>', 1), yc = /* @__PURE__ */ M(`<div class="stack svelte-1hqtlak"><section class="panel svelte-1hqtlak" aria-label="Promoted model slot"><div class="panel-hdr svelte-1hqtlak"><div><h3 class="svelte-1hqtlak">Promoted Model Slot</h3> <!></div> <!></div> <!></section> <section class="panel svelte-1hqtlak" aria-label="GGUF export plan preview"><h3 class="svelte-1hqtlak">GGUF Export Plan Preview</h3> <p class="muted svelte-1hqtlak">Inspect the exact SafeTensors → BF16 GGUF → quantized GGUF paths and commands without
      modifying disk.</p> <div class="field-row svelte-1hqtlak"><label class="svelte-1hqtlak">Base model <input class="svelte-1hqtlak"/></label> <label class="svelte-1hqtlak">Adapter directory <input class="svelte-1hqtlak"/></label> <label class="svelte-1hqtlak">Work directory <input class="svelte-1hqtlak"/></label> <label class="svelte-1hqtlak">Quant type <input placeholder="Q4_K_M" class="svelte-1hqtlak"/></label></div> <div class="row-actions svelte-1hqtlak"><button type="button" class="btn primary svelte-1hqtlak">Preview Export Plan</button></div> <!></section></div>`);
const wc = {
  hash: "svelte-1hqtlak",
  code: `.stack.svelte-1hqtlak {display:grid;gap:14px;}.panel.svelte-1hqtlak {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hqtlak {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel.svelte-1hqtlak h3:where(.svelte-1hqtlak) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-1hqtlak {color:var(--md-muted);font-size:0.85rem;margin:0;}.kv.svelte-1hqtlak {display:grid;gap:10px 16px;grid-template-columns:minmax(130px, auto) 1fr;margin:0;}.kv.svelte-1hqtlak dt:where(.svelte-1hqtlak) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1hqtlak dd:where(.svelte-1hqtlak) {font-size:0.9rem;margin:0;word-break:break-all;}.inline-meta.svelte-1hqtlak,
  .row-actions.svelte-1hqtlak {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.field-row.svelte-1hqtlak {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hqtlak {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hqtlak:focus-visible,
  .btn.svelte-1hqtlak:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hqtlak {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hqtlak:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hqtlak {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hqtlak {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-1hqtlak {border-color:var(--md-bad);color:var(--md-bad);}.cmd.svelte-1hqtlak {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;white-space:pre-wrap;}`
};
function kc(e, t) {
  er(t, !0), br(e, wc);
  let r = /* @__PURE__ */ q("Qwen/Qwen3-4B"), a = /* @__PURE__ */ q("staging/job-run/adapter"), s = /* @__PURE__ */ q("staging/job-run/export"), i = /* @__PURE__ */ q("Q4_K_M");
  const o = /* @__PURE__ */ _e(() => t.busyOp === null && l(r).trim().length > 0 && l(a).trim().length > 0 && l(s).trim().length > 0);
  function u() {
    t.onPreviewExportPlan(Wv({
      baseModel: l(r),
      adapterDir: l(a),
      workDir: l(s),
      quantType: l(i)
    }));
  }
  var p = yc(), f = d(p), v = d(f), c = d(v), h = n(d(c), 2);
  {
    var y = (Y) => {
      var E = oc(), z = d(E), Z = x(z, !0);
      I(() => m(Z, t.slot.slot_dir)), g(Y, E);
    };
    A(h, (Y) => {
      var E;
      (E = t.slot) != null && E.slot_dir && Y(y);
    });
  }
  var S = n(c, 2);
  {
    var G = (Y) => {
      var E = dc();
      I(() => Le(E, "disabled", t.busyOp !== null)), X("click", E, function(...z) {
        var Z;
        (Z = t.onRollback) == null || Z.apply(this, z);
      }), g(Y, E);
    };
    A(S, (Y) => {
      var E;
      (E = t.slot) != null && E.rollback_available && Y(G);
    });
  }
  var _ = n(v, 2);
  {
    var j = (Y) => {
      var E = mc(), z = n(d(E), 2), Z = d(z), ce = x(Z, !0), C = n(Z, 2);
      {
        var B = (le) => {
          var be = vc();
          g(le, be);
        }, ie = (le) => {
          var be = uc();
          g(le, be);
        };
        A(C, (le) => {
          t.slot.active_file_exists ? le(B) : le(ie, -1);
        });
      }
      var xe = n(z, 4), Ee = x(xe, !0), re = n(xe, 4), fe = d(re), oe = x(fe, !0), he = n(fe, 2);
      {
        var Re = (le) => {
          var be = cc();
          g(le, be);
        }, We = (le) => {
          var be = fc();
          g(le, be);
        }, at = (le) => {
          var be = pc();
          g(le, be);
        };
        A(he, (le) => {
          t.slot.active_sha256_verified === !0 ? le(Re) : t.slot.active_sha256_verified === !1 ? le(We, 1) : le(at, -1);
        });
      }
      var lt = n(re, 4), Ze = d(lt);
      {
        var ot = (le) => {
          var be = hc(), Qe = St(be), Ve = x(Qe, !0), st = n(Qe, 2);
          {
            var ae = (D) => {
              var Se = _c();
              g(D, Se);
            };
            A(st, (D) => {
              t.slot.rollback_available || D(ae);
            });
          }
          I(() => m(Ve, t.slot.previous_gguf)), g(le, be);
        }, Xe = (le) => {
          var be = bc();
          g(le, be);
        };
        A(Ze, (le) => {
          t.slot.previous_gguf ? le(ot) : le(Xe, -1);
        });
      }
      I(
        (le) => {
          m(ce, t.slot.active_gguf ?? "—"), m(Ee, le), m(oe, t.slot.active_sha256 ?? "—");
        },
        [() => xn(t.slot.active_file_bytes)]
      ), g(Y, E);
    }, T = (Y) => {
      var E = gc(), z = n(d(E)), Z = x(z, !0);
      I(() => {
        var ce;
        return m(Z, ((ce = t.slot) == null ? void 0 : ce.slot_dir) ?? "default slot");
      }), g(Y, E);
    };
    A(_, (Y) => {
      var E;
      (E = t.slot) != null && E.has_active ? Y(j) : Y(T, -1);
    });
  }
  var P = n(f, 2), L = n(d(P), 4), Q = d(L), K = n(d(Q)), k = n(Q, 2), R = n(d(k)), V = n(k, 2), $ = n(d(V)), ve = n(V, 2), J = n(d(ve)), we = n(L, 2), ge = x(we), qe = n(we, 2);
  {
    var Me = (Y) => {
      var E = xc(), z = St(E), Z = n(d(z), 2), ce = d(Z), C = x(ce, !0), B = n(Z, 4), ie = d(B), xe = x(ie, !0), Ee = n(B, 4), re = d(Ee), fe = x(re, !0), oe = n(z, 2), he = x(oe);
      I(
        (Re, We, at) => {
          m(C, t.exportPlan.fused_safetensors_dir), m(xe, t.exportPlan.bf16_gguf), m(fe, t.exportPlan.quant_gguf), m(he, `${Re ?? ""}
${We ?? ""}
${at ?? ""}`);
        },
        [
          () => t.exportPlan.convert_cmd.join(" "),
          () => t.exportPlan.quantize_cmd.join(" "),
          () => t.exportPlan.serve_verify_cmd.join(" ")
        ]
      ), g(Y, E);
    };
    A(qe, (Y) => {
      t.exportPlan && Y(Me);
    });
  }
  I(() => Le(ge, "disabled", !l(o))), ne(K, () => l(r), (Y) => w(r, Y)), ne(R, () => l(a), (Y) => w(a, Y)), ne($, () => l(s), (Y) => w(s, Y)), ne(J, () => l(i), (Y) => w(i, Y)), X("click", ge, u), g(e, p), tr();
}
Tr(["click"]);
var Sc = /* @__PURE__ */ M('<div class="item svelte-jm17rt"><div class="item-body svelte-jm17rt"><strong class="svelte-jm17rt">Enable idle-GPU inference observation</strong> <p class="svelte-jm17rt">In <code>~/.mesh-llm/config.toml</code>, add or update <code></code> under your existing <code>[[plugin]]</code> entry for <code> </code> (or add the full stanza below if none exists), then restart:</p> <pre class="snippet svelte-jm17rt"> </pre></div> <div class="btn-group svelte-jm17rt"><button type="button" class="btn svelte-jm17rt">Copy Line</button> <button type="button" class="btn svelte-jm17rt">Copy Stanza</button></div></div>'), jc = /* @__PURE__ */ M(`<div class="item svelte-jm17rt"><div class="item-body svelte-jm17rt"><strong class="svelte-jm17rt">Install isolated Python training worker</strong> <p class="svelte-jm17rt">Missing packages: <code> </code>.
              Bootstrap the managed worker venv with:</p> <pre class="snippet svelte-jm17rt"></pre></div> <button type="button" class="btn svelte-jm17rt">Copy Command</button></div>`), Pc = /* @__PURE__ */ M('<section class="checklist svelte-jm17rt" aria-label="Setup checklist"><div class="checklist-hdr svelte-jm17rt"><h3 class="svelte-jm17rt">Setup Checklist</h3> <span class="sub svelte-jm17rt">Complete these items before starting local GPU training.</span></div> <div class="items svelte-jm17rt"><!> <!></div></section>');
const Ec = {
  hash: "svelte-jm17rt",
  code: ".checklist.svelte-jm17rt {background:var(--md-panel-strong);border:1px solid var(--md-warn);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.checklist-hdr.svelte-jm17rt {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px 12px;}.checklist-hdr.svelte-jm17rt h3:where(.svelte-jm17rt) {color:var(--md-warn);font-size:1rem;font-weight:600;margin:0;}.sub.svelte-jm17rt {color:var(--md-muted);font-size:0.85rem;}.items.svelte-jm17rt {display:grid;gap:12px;}.item.svelte-jm17rt {align-items:flex-start;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-top:12px;}.item-body.svelte-jm17rt {display:grid;flex:1;gap:6px;min-width:240px;}.item-body.svelte-jm17rt strong:where(.svelte-jm17rt) {font-size:0.9rem;}.item-body.svelte-jm17rt p:where(.svelte-jm17rt) {color:var(--md-muted);font-size:0.85rem;margin:0;}.snippet.svelte-jm17rt {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;}.btn-group.svelte-jm17rt {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-jm17rt {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-jm17rt:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
function qc(e, t) {
  er(t, !0), br(e, Ec);
  const r = /* @__PURE__ */ _e(() => t.status ? lo(t.status.supervisor).needsGrant : !1), a = /* @__PURE__ */ _e(() => {
    var h;
    return ((h = t.preflight) == null ? void 0 : h.worker_deps.missing_deps) ?? [];
  }), s = /* @__PURE__ */ _e(() => t.preflight !== null && !t.preflight.worker_deps.ready_to_train), i = /* @__PURE__ */ _e(() => {
    var h;
    return ((h = t.status) == null ? void 0 : h.plugin_name) ?? "mesh-distill";
  }), o = "allow_inference_observation = true", u = /* @__PURE__ */ _e(() => `[[plugin]]
name = "${l(i)}"
${o}`), p = "mesh-distill setup-worker";
  var f = $i(), v = St(f);
  {
    var c = (h) => {
      var y = Pc(), S = n(d(y), 2), G = d(S);
      {
        var _ = (P) => {
          var L = Sc(), Q = d(L), K = n(d(Q), 2), k = n(d(K), 3);
          k.textContent = "allow_inference_observation = true";
          var R = n(k, 4), V = x(R, !0), $ = n(K, 2), ve = x($, !0), J = n(Q, 2), we = d(J), ge = n(we, 2);
          I(() => {
            m(V, l(i)), m(ve, l(u));
          }), X("click", we, () => t.onCopy("Observation setting", o)), X("click", ge, () => t.onCopy("Full TOML stanza", l(u))), g(P, L);
        };
        A(G, (P) => {
          l(r) && P(_);
        });
      }
      var j = n(G, 2);
      {
        var T = (P) => {
          var L = jc(), Q = d(L), K = n(d(Q), 2), k = n(d(K)), R = x(k, !0), V = n(K, 2);
          V.textContent = "mesh-distill setup-worker";
          var $ = n(Q, 2);
          I((ve) => m(R, ve), [
            () => l(a).join(", ") || "training dependencies"
          ]), X("click", $, () => t.onCopy("Setup command", p)), g(P, L);
        };
        A(j, (P) => {
          l(s) && P(T);
        });
      }
      g(h, y);
    };
    A(v, (h) => {
      (l(r) || l(s)) && h(c);
    });
  }
  g(e, f), tr();
}
Tr(["click"]);
var Bn = /* @__PURE__ */ M("<span> </span>"), Rc = /* @__PURE__ */ M('· Job: <code class="svelte-197eovd"> </code>', 1), Tc = /* @__PURE__ */ M(" <!>", 1), Dc = /* @__PURE__ */ M(" <!> <!> <!> <!>", 1), Oc = /* @__PURE__ */ M("<!> <!>", 1), Mc = /* @__PURE__ */ M('<section class="stats svelte-197eovd" aria-label="System overview"><div class="stat svelte-197eovd"><span class="k svelte-197eovd">Supervisor</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div> <div class="stat svelte-197eovd"><span class="k svelte-197eovd">Compute &amp; Storage</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div> <div class="stat svelte-197eovd"><span class="k svelte-197eovd">Toolchain &amp; Worker</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div></section>');
const Nc = {
  hash: "svelte-197eovd",
  code: ".stats.svelte-197eovd {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.stat.svelte-197eovd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-197eovd {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.v.svelte-197eovd {font-size:1rem;font-weight:600;}.hint.svelte-197eovd {color:var(--md-muted);font-size:0.85rem;line-height:1.4;}code.svelte-197eovd {color:var(--md-fg);font-size:0.85rem;}.pill.svelte-197eovd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-197eovd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-197eovd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-197eovd {border-color:var(--md-bad);color:var(--md-bad);}"
};
function Lc(e, t) {
  er(t, !0), br(e, Nc);
  const r = /* @__PURE__ */ _e(() => t.status ? lo(t.status.supervisor) : null), a = /* @__PURE__ */ _e(() => {
    var E, z;
    return ((z = (E = t.preflight) == null ? void 0 : E.gpus) == null ? void 0 : z[0]) ?? null;
  }), s = /* @__PURE__ */ _e(() => t.preflight ? t.preflight.skippy_quantize_found ? "skippy-quantize" : t.preflight.llama_quantize_found ? "llama-quantize" : "no quantizer" : null);
  var i = Mc(), o = d(i), u = n(d(o), 2), p = d(u);
  {
    var f = (E) => {
      var z = Bn(), Z = x(z, !0);
      I(() => {
        Oe(z, 1, `pill ${l(r).tone ?? ""}`, "svelte-197eovd"), m(Z, l(r).pillLabel);
      }), g(E, z);
    }, v = (E) => {
      var z = Fe("—");
      g(E, z);
    };
    A(p, (E) => {
      l(r) ? E(f) : E(v, -1);
    });
  }
  var c = n(u, 2), h = d(c);
  {
    var y = (E) => {
      var z = Tc(), Z = St(z), ce = n(Z);
      {
        var C = (B) => {
          var ie = Rc(), xe = n(St(ie)), Ee = x(xe, !0);
          I(() => m(Ee, t.status.supervisor.active_job_id)), g(B, ie);
        };
        A(ce, (B) => {
          t.status.supervisor.active_job_id && B(C);
        });
      }
      I(() => m(Z, `Preemptions: ${t.status.supervisor.preemptions_total ?? ""}
        · Active inferences: ${t.status.supervisor.active_inference_count ?? ""} `)), g(E, z);
    }, S = (E) => {
      var z = Fe("Waiting for supervisor status…");
      g(E, z);
    };
    A(h, (E) => {
      t.status ? E(y) : E(S, -1);
    });
  }
  var G = n(o, 2), _ = n(d(G), 2), j = d(_);
  {
    var T = (E) => {
      var z = Fe();
      I(() => m(z, l(a).name)), g(E, z);
    }, P = (E) => {
      var z = Fe();
      I(() => m(z, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""}`)), g(E, z);
    }, L = (E) => {
      var z = Fe("—");
      g(E, z);
    };
    A(j, (E) => {
      l(a) ? E(T) : t.preflight ? E(P, 1) : E(L, -1);
    });
  }
  var Q = n(_, 2), K = d(Q);
  {
    var k = (E) => {
      var z = Dc(), Z = St(z), ce = n(Z);
      {
        var C = (oe) => {
          var he = Fe();
          I((Re) => m(he, `· Disk: ${Re ?? ""} free`), [() => Ds(t.preflight.free_disk_mib)]), g(oe, he);
        };
        A(ce, (oe) => {
          t.preflight.free_disk_mib != null && oe(C);
        });
      }
      var B = n(ce, 2);
      {
        var ie = (oe) => {
          var he = Fe();
          I((Re) => m(he, `· VRAM: ${Re ?? ""} free`), [() => Ds(l(a).vram_free_mib)]), g(oe, he);
        };
        A(B, (oe) => {
          var he;
          ((he = l(a)) == null ? void 0 : he.vram_free_mib) != null && oe(ie);
        });
      }
      var xe = n(B, 2);
      {
        var Ee = (oe) => {
          var he = Fe();
          I(() => m(he, `· ${t.preflight.max_temp_celsius ?? ""}°C`)), g(oe, he);
        };
        A(xe, (oe) => {
          t.preflight.max_temp_celsius != null && oe(Ee);
        });
      }
      var re = n(xe, 2);
      {
        var fe = (oe) => {
          var he = Fe();
          I((Re) => m(he, `· ${Re ?? ""} W`), [() => (t.preflight.board_power_mw / 1e3).toFixed(1)]), g(oe, he);
        };
        A(re, (oe) => {
          t.preflight.board_power_mw != null && oe(fe);
        });
      }
      I((oe) => m(Z, `RAM: ${oe ?? ""} free `), [() => Ds(t.preflight.mem_available_mib)]), g(E, z);
    }, R = (E) => {
      var z = Fe("Probing host hardware…");
      g(E, z);
    };
    A(K, (E) => {
      t.preflight ? E(k) : E(R, -1);
    });
  }
  var V = n(G, 2), $ = n(d(V), 2), ve = d($);
  {
    var J = (E) => {
      var z = Bn(), Z = x(z, !0);
      I(() => {
        Oe(z, 1, `pill ${t.preflight.worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-197eovd"), m(Z, t.preflight.worker_deps.ready_to_train ? "Worker Ready" : "Missing Deps");
      }), g(E, z);
    }, we = (E) => {
      var z = Fe("—");
      g(E, z);
    };
    A(ve, (E) => {
      t.preflight ? E(J) : E(we, -1);
    });
  }
  var ge = n($, 2), qe = d(ge);
  {
    var Me = (E) => {
      var z = Oc(), Z = St(z);
      {
        var ce = (re) => {
          var fe = Fe();
          I(() => m(fe, `Missing ${t.preflight.worker_deps.missing_deps.length ?? ""} Python packages`)), g(re, fe);
        }, C = (re) => {
          var fe = Fe();
          I(() => m(fe, `PyTorch ${t.preflight.worker_deps.torch_version ?? ""}`)), g(re, fe);
        }, B = (re) => {
          var fe = Fe("MLX backend");
          g(re, fe);
        }, ie = (re) => {
          var fe = Fe("Worker configured");
          g(re, fe);
        };
        A(Z, (re) => {
          t.preflight.worker_deps.missing_deps.length > 0 ? re(ce) : t.preflight.worker_deps.torch_version ? re(C, 1) : t.preflight.mlx_lm_found ? re(B, 2) : re(ie, -1);
        });
      }
      var xe = n(Z, 2);
      {
        var Ee = (re) => {
          var fe = Fe();
          I(() => m(fe, `· ${l(s) ?? ""}`)), g(re, fe);
        };
        A(xe, (re) => {
          l(s) && re(Ee);
        });
      }
      g(E, z);
    }, Y = (E) => {
      var z = Fe("Checking worker environment…");
      g(E, z);
    };
    A(qe, (E) => {
      t.preflight ? E(Me) : E(Y, -1);
    });
  }
  g(e, i), tr();
}
var Cc = /* @__PURE__ */ M('<span class="ver svelte-1qah6rb"> </span>'), Ac = /* @__PURE__ */ M('<div class="alert bad svelte-1qah6rb" role="alert"> </div>'), zc = /* @__PURE__ */ M('<div class="shell svelte-1qah6rb"><header class="page-hdr svelte-1qah6rb"><div><div class="title-row svelte-1qah6rb"><h2 class="svelte-1qah6rb"> </h2> <!></div> <p class="sub svelte-1qah6rb">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <button type="button" class="btn svelte-1qah6rb">Refresh</button></header> <!> <!> <!> <nav class="tabs svelte-1qah6rb" aria-label="Distillation views"><button type="button"> </button> <button type="button">Evaluate &amp; Gate</button> <button type="button">Distill &amp; Data</button> <button type="button">Model Slot</button></nav> <!> <div><!></div> <div><!></div> <div><!></div></div>');
const Ic = {
  hash: "svelte-1qah6rb",
  code: `.shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;width:100%;}.page-hdr.svelte-1qah6rb {align-items:flex-start;border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-bottom:12px;}.title-row.svelte-1qah6rb {align-items:center;display:flex;gap:8px;}.page-hdr.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:600;margin:0;}.ver.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.sub.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;margin:4px 0 0;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;padding-bottom:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.9rem;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.tab.svelte-1qah6rb:focus-visible,
  .btn.svelte-1qah6rb:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.alert.bad.svelte-1qah6rb {border:1px solid var(--md-bad);border-radius:var(--md-radius);color:var(--md-bad);font-size:0.85rem;padding:10px 12px;}`
};
function Gc(e, t) {
  er(t, !0), br(e, Ic);
  let r = /* @__PURE__ */ q("jobs"), a = /* @__PURE__ */ q(!0), s = /* @__PURE__ */ q(null), i = /* @__PURE__ */ q(null), o = /* @__PURE__ */ q(null), u = /* @__PURE__ */ q(null), p = /* @__PURE__ */ q([]), f = /* @__PURE__ */ q(null), v = /* @__PURE__ */ q(null), c = /* @__PURE__ */ q(null), h = /* @__PURE__ */ q(80), y = /* @__PURE__ */ q(null), S = /* @__PURE__ */ q(null), G = /* @__PURE__ */ q(null), _ = /* @__PURE__ */ q(null), j = /* @__PURE__ */ q(null), T = /* @__PURE__ */ q(null), P = /* @__PURE__ */ q(null), L = /* @__PURE__ */ q(null), Q = !0, K = null;
  async function k(N = !1, H = !1) {
    if (H && K !== null)
      return;
    K == null || K.abort();
    const ue = new AbortController();
    K = ue;
    try {
      const Te = [
        Ke(t.host, "status", {}, ue.signal),
        Ke(t.host, "list_jobs", {}, ue.signal),
        Ke(t.host, "slot_status", {}, ue.signal)
      ];
      N && Te.push(Ke(t.host, "check", {}, ue.signal));
      const [Je, vt, _t, et] = await Promise.all(Te);
      if (!Q || ue.signal.aborted) return;
      if (w(o, Je), w(p, (vt.jobs ?? []).slice()), w(f, _t), et && w(u, et), l(v)) {
        const jt = await Ke(t.host, "job_logs", { job_id: l(v), lines: l(h) }, ue.signal);
        if (!Q || ue.signal.aborted) return;
        w(c, jt);
      }
      w(s, null);
    } catch (Te) {
      if (ue.signal.aborted || !Q) return;
      w(s, bt(zl(Te)));
    } finally {
      K === ue && (K = null), Q && !ue.signal.aborted && w(a, !1);
    }
  }
  async function R(N, H) {
    w(i, bt(N)), w(s, null);
    try {
      return await H(), await k(!1, !1), !0;
    } catch (ue) {
      const Te = zl(ue);
      return w(s, bt(Te)), t.host.notifications.show({ title: `${N} failed`, description: Te, tone: "error" }), !1;
    } finally {
      w(i, null);
    }
  }
  async function V(N, H) {
    try {
      w(c, await Ke(t.host, "job_logs", { job_id: N, lines: H }));
    } catch (ue) {
      w(c, null), w(s, bt(zl(ue)));
    }
  }
  async function $(N) {
    if (l(v) === N) {
      w(v, null), w(c, null);
      return;
    }
    w(v, bt(N)), await V(N, l(h));
  }
  function ve(N) {
    w(h, bt(N)), l(v) && V(l(v), N);
  }
  function J(N) {
    R("Run job", async () => {
      await Ke(t.host, "run_job", { job_id: N }), t.host.notifications.show({ title: "Training started", description: N, tone: "success" });
    });
  }
  function we(N) {
    R("Cancel job", async () => {
      await Ke(t.host, "cancel_job", { job_id: N }), t.host.notifications.show({ title: "Job cancelled", description: N, tone: "info" });
    });
  }
  function ge(N) {
    R("Promote job", async () => {
      await Ke(t.host, "promote_job", N), t.host.notifications.show({
        title: "Model promoted",
        description: N.job_id,
        tone: "success"
      });
    });
  }
  function qe(N) {
    R("Verify bundle", async () => {
      const H = await Ke(t.host, "verify_bundle", { path: N });
      w(y, H), t.host.notifications.show({
        title: `Bundle ${H.status}`,
        description: H.manifest_path,
        tone: H.status === "verified" ? "success" : "warning"
      });
    });
  }
  function Me() {
    R("Rollback slot", async () => {
      await Ke(t.host, "rollback"), t.host.notifications.show({ title: "Rolled back active model slot", tone: "info" });
    });
  }
  function Y(N) {
    R("Export plan", async () => {
      w(L, await Ke(t.host, "export_plan", N));
    });
  }
  function E(N) {
    R("Compare reports", async () => {
      const H = await Ke(t.host, "compare", N);
      w(T, H), t.host.notifications.show({
        title: `Go/No-Go: ${H.verdict.decision}`,
        tone: H.verdict.decision === "GO" ? "success" : "warning"
      });
    });
  }
  async function z(N) {
    return R("Grade endpoint", async () => {
      w(P, await Ke(t.host, "grade", N)), t.host.notifications.show({
        title: "Endpoint graded",
        description: N.out_path,
        tone: "success"
      });
    });
  }
  async function Z(N) {
    var Te;
    const H = N.dry_run ? "Dry-run distill" : "Start distillation";
    await R(H, async () => {
      const Je = await Ke(t.host, "distill", N);
      w(_, Je), t.host.notifications.show({
        title: N.dry_run ? `Dry-run: ${Je.status}` : `Distill: ${Je.status}`,
        description: Je.detail,
        tone: Je.status === "dry_run_ready" || Je.status === "started" || Je.status === "completed" ? "success" : "warning"
      });
    }) && !N.dry_run && ((Te = l(_)) != null && Te.job) && w(r, "jobs");
  }
  function ce(N) {
    R("Inspect capture", async () => {
      w(S, await Ke(t.host, "capture_inspect", { path: N }));
    });
  }
  async function C(N) {
    await R(N.dry_run ? "Preview capture prune" : "Prune capture", async () => {
      const H = await Ke(t.host, "capture_prune", N);
      w(G, H), t.host.notifications.show({
        title: H.dry_run ? "Prune dry-run complete" : "Capture pruned",
        description: `${H.lines_before} → ${H.lines_kept} lines`,
        tone: H.dry_run ? "info" : "success"
      });
    });
  }
  async function B(N) {
    await R("Ingest dataset", async () => {
      const H = await Ke(t.host, "ingest_dataset", N);
      w(j, H), t.host.notifications.show({
        title: "Dataset ingested",
        description: `${H.kept_examples} training examples written`,
        tone: "success"
      });
    });
  }
  async function ie(N) {
    return R("Prepare dataset", async () => {
      await Ke(t.host, "prepare", N), t.host.notifications.show({
        title: "Dataset prepared",
        description: N.out_dir,
        tone: "success"
      });
    });
  }
  async function xe(N) {
    await R("Plan job", async () => {
      const ue = await Ke(t.host, "plan_job", N);
      t.host.notifications.show({ title: "Job planned", description: ue.id, tone: "success" });
    }) && w(r, "jobs");
  }
  async function Ee(N, H) {
    try {
      await navigator.clipboard.writeText(H), t.host.notifications.show({ title: `${N} copied`, tone: "success" });
    } catch {
      t.host.notifications.show({
        title: "Could not access clipboard",
        description: "Select and copy the snippet manually.",
        tone: "warning"
      });
    }
  }
  Ov(() => {
    Q = !0, k(!0, !1);
    const N = window.setInterval(
      () => {
        k(!1, !0);
      },
      3e3
    );
    return () => {
      Q = !1, K == null || K.abort(), K = null, window.clearInterval(N);
    };
  });
  var re = zc(), fe = d(re), oe = d(fe), he = d(oe), Re = d(he), We = x(Re, !0), at = n(Re, 2);
  {
    var lt = (N) => {
      var H = Cc(), ue = x(H);
      I(() => m(ue, `v${l(o).version ?? ""}`)), g(N, H);
    };
    A(at, (N) => {
      var H;
      (H = l(o)) != null && H.version && N(lt);
    });
  }
  var Ze = n(oe, 2), ot = n(fe, 2);
  {
    var Xe = (N) => {
      var H = Ac(), ue = x(H, !0);
      I(() => m(ue, l(s))), g(N, H);
    };
    A(ot, (N) => {
      l(s) && N(Xe);
    });
  }
  var le = n(ot, 2);
  Lc(le, {
    get status() {
      return l(o);
    },
    get preflight() {
      return l(u);
    }
  });
  var be = n(le, 2);
  qc(be, {
    get status() {
      return l(o);
    },
    get preflight() {
      return l(u);
    },
    onCopy: Ee
  });
  var Qe = n(be, 2), Ve = d(Qe), st = x(Ve), ae = n(Ve, 2), D = n(ae, 2), Se = n(D, 2), $e = n(Qe, 2);
  {
    var dt = (N) => {
      ic(N, {
        get jobs() {
          return l(p);
        },
        get loading() {
          return l(a);
        },
        get busyOp() {
          return l(i);
        },
        get selectedJobId() {
          return l(v);
        },
        get jobLogs() {
          return l(c);
        },
        get logLines() {
          return l(h);
        },
        get bundleReport() {
          return l(y);
        },
        onSelectJob: $,
        onChangeLogLines: ve,
        onRunJob: J,
        onCancelJob: we,
        onPromoteJob: ge,
        onVerifyBundle: qe
      });
    };
    A($e, (N) => {
      l(r) === "jobs" && N(dt);
    });
  }
  var U = n($e, 2), Ne = d(U);
  Eu(Ne, {
    get busyOp() {
      return l(i);
    },
    get compareResult() {
      return l(T);
    },
    get gradeResult() {
      return l(P);
    },
    onCompare: E,
    onGrade: z
  });
  var F = n(U, 2), ee = d(F);
  fu(ee, {
    get busyOp() {
      return l(i);
    },
    get captureSummary() {
      return l(S);
    },
    get pruneSummary() {
      return l(G);
    },
    get distillReport() {
      return l(_);
    },
    get ingestManifest() {
      return l(j);
    },
    onDistill: Z,
    onInspectCapture: ce,
    onPruneCapture: C,
    onIngestDataset: B,
    onPrepareDataset: ie,
    onPlanJob: xe
  });
  var pe = n(F, 2), se = d(pe);
  kc(se, {
    get slot() {
      return l(f);
    },
    get busyOp() {
      return l(i);
    },
    get exportPlan() {
      return l(L);
    },
    onRollback: Me,
    onPreviewExportPlan: Y
  }), I(
    (N) => {
      ma(re, N), m(We, t.page.label), Le(Ze, "disabled", l(i) !== null), Oe(Ve, 1, `tab ${l(r) === "jobs" ? "active" : ""}`, "svelte-1qah6rb"), De(Ve, "aria-current", l(r) === "jobs" ? "page" : void 0), m(st, `Jobs (${l(p).length ?? ""})`), Oe(ae, 1, `tab ${l(r) === "evaluate" ? "active" : ""}`, "svelte-1qah6rb"), De(ae, "aria-current", l(r) === "evaluate" ? "page" : void 0), Oe(D, 1, `tab ${l(r) === "distill" ? "active" : ""}`, "svelte-1qah6rb"), De(D, "aria-current", l(r) === "distill" ? "page" : void 0), Oe(Se, 1, `tab ${l(r) === "slot" ? "active" : ""}`, "svelte-1qah6rb"), De(Se, "aria-current", l(r) === "slot" ? "page" : void 0), De(U, "hidden", l(r) !== "evaluate"), De(F, "hidden", l(r) !== "distill"), De(pe, "hidden", l(r) !== "slot");
    },
    [() => so(t.host.appearance)]
  ), X("click", Ze, () => k(!0, !1)), X("click", Ve, () => w(r, "jobs")), X("click", ae, () => w(r, "evaluate")), X("click", D, () => w(r, "distill")), X("click", Se, () => w(r, "slot")), g(e, re), tr();
}
Tr(["click"]);
var Fc = ["forEach", "isDisjointFrom", "isSubsetOf", "isSupersetOf"], Jc = ["difference", "intersection", "symmetricDifference", "union"], Un = !1, Ea, Rt, Vr, ts, Ma, no, io;
const rs = class rs extends Set {
  /**
   * @param {Iterable<T> | null | undefined} [value]
   */
  constructor(r) {
    super();
    de(this, Ma);
    /** @type {Map<T, Source<boolean>>} */
    de(this, Ea, /* @__PURE__ */ new Map());
    de(this, Rt, /* @__PURE__ */ q(0));
    de(this, Vr, /* @__PURE__ */ q(0));
    de(this, ts, Er || -1);
    if (r) {
      for (var a of r)
        super.add(a);
      b(this, Vr).v = super.size;
    }
    Un || te(this, Ma, io).call(this);
  }
  /** @param {T} value */
  has(r) {
    var a = super.has(r), s = b(this, Ea), i = s.get(r);
    if (i === void 0) {
      if (!a)
        return l(b(this, Rt)), !1;
      i = te(this, Ma, no).call(this, !0), s.set(r, i);
    }
    return l(i), a;
  }
  /** @param {T} value */
  add(r) {
    return na(b(this, Rt)), super.has(r) || (super.add(r), Nt(b(this, Vr), super.size), tl(b(this, Rt))), this;
  }
  /** @param {T} value */
  delete(r) {
    var a = b(this, Ea), s = a.get(r);
    na(b(this, Rt));
    var i = super.delete(r);
    return s !== void 0 && (a.delete(r), Nt(s, !1)), i && (Nt(b(this, Vr), super.size), tl(b(this, Rt))), i;
  }
  clear() {
    if (na(b(this, Rt)), super.size !== 0) {
      super.clear();
      var r = b(this, Ea);
      for (var a of r.values())
        Nt(a, !1);
      r.clear(), Nt(b(this, Vr), 0), tl(b(this, Rt));
    }
  }
  keys() {
    return this.values();
  }
  values() {
    return l(b(this, Rt)), super.values();
  }
  entries() {
    return l(b(this, Rt)), super.entries();
  }
  [Symbol.iterator]() {
    return this.keys();
  }
  get size() {
    return l(b(this, Vr));
  }
};
Ea = new WeakMap(), Rt = new WeakMap(), Vr = new WeakMap(), ts = new WeakMap(), Ma = new WeakSet(), /**
 * If the source is being created inside the same reaction as the SvelteSet instance,
 * we use `state` so that it will not be a dependency of the reaction. Otherwise we
 * use `source` so it will be.
 *
 * @template T
 * @param {T} value
 * @returns {Source<T>}
 */
no = function(r) {
  return Er === b(this, ts) ? /* @__PURE__ */ q(r) : sl(r);
}, // We init as part of the first instance so that we can treeshake this class
io = function() {
  Un = !0;
  var r = rs.prototype, a = Set.prototype;
  for (const s of Fc)
    r[s] = function(...i) {
      return l(b(this, Rt)), a[s].apply(this, i);
    };
  for (const s of Jc)
    r[s] = function(...i) {
      l(b(this, Rt));
      var o = (
        /** @type {Set<T>} */
        a[s].apply(this, i)
      );
      return new rs(o);
    };
};
let Xs = rs;
var Bc = /* @__PURE__ */ M('<section class="guardrails svelte-1d3b9og"><header class="hdr svelte-1d3b9og"><h3 class="svelte-1d3b9og"> </h3> <p class="sub svelte-1d3b9og">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class="grid svelte-1d3b9og"><label class="field toggle svelte-1d3b9og"><input type="checkbox" class="svelte-1d3b9og"/> <span>Preempt active training immediately when local inference starts</span></label> <div class="field svelte-1d3b9og"><label for="md-auto-resume">Auto-resume idle cooldown (s, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-auto-resume" type="number" min="0" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-temp">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class="row svelte-1d3b9og"><input id="md-max-temp" type="number" min="0" max="110" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-min-disk">Min free disk headroom (GiB, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-min-disk" type="number" min="0" max="10000" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-power">Max Jetson INA3221 power (mW, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-max-power" type="number" min="0" max="1000000" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-wall">Max wall time per job (s, 0 or 60–604800)</label> <div class="row svelte-1d3b9og"><input id="md-max-wall" type="number" min="0" max="604800" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div></div></section>');
const Uc = {
  hash: "svelte-1d3b9og",
  code: `.guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:12px;padding:14px 16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.sub.svelte-1d3b9og {color:var(--md-muted);font-size:0.85rem;margin:0;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;font-size:0.85rem;gap:6px;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type="number"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 10px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}input.svelte-1d3b9og:focus-visible,
  button.svelte-1d3b9og:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}`
};
function Vc(e, t) {
  er(t, !0), br(e, Uc);
  function r(C, B) {
    return B === "preempt_on_inference" ? !!(C.preempt_on_inference ?? !0) : Number(C[B] ?? 0);
  }
  let a = /* @__PURE__ */ q({}), s = /* @__PURE__ */ q({});
  const i = new Xs(), o = /* @__PURE__ */ _e(() => {
    const C = t.host.config.visible.settings ?? {};
    return {
      preempt_on_inference: l(a).preempt_on_inference ?? r(C, "preempt_on_inference"),
      auto_resume_idle_secs: l(a).auto_resume_idle_secs ?? r(C, "auto_resume_idle_secs"),
      max_temp_celsius: l(a).max_temp_celsius ?? r(C, "max_temp_celsius"),
      min_free_disk_gib: l(a).min_free_disk_gib ?? r(C, "min_free_disk_gib"),
      max_power_mw: l(a).max_power_mw ?? r(C, "max_power_mw"),
      max_wall_secs: l(a).max_wall_secs ?? r(C, "max_wall_secs")
    };
  });
  function u(C) {
    const B = l(s)[C];
    return B !== void 0 ? B : l(o)[C];
  }
  function p(C, B) {
    w(s, { ...l(s), [C]: B });
  }
  function f(C) {
    if (!(C in l(s))) return;
    const B = { ...l(s) };
    delete B[C], w(s, B);
  }
  async function v(C, B) {
    i.add(C);
    try {
      const ie = await t.host.config.requestMutation({
        plugin: t.host.plugin.name,
        settings: { [C]: B }
      }), xe = ie != null && ie.settings && Object.hasOwn(ie.settings, C) ? r(ie.settings, C) : B;
      w(a, { ...l(a), [C]: xe }), l(s)[C] === B && f(C), t.host.notifications.show({
        title: "Guardrail updated",
        description: `${C} = ${String(xe)}`,
        tone: "success"
      });
    } catch (ie) {
      l(s)[C] === B && f(C), t.host.notifications.show({
        title: "Failed updating guardrail",
        description: zl(ie),
        tone: "error"
      });
    } finally {
      i.delete(C);
    }
  }
  var c = Bc(), h = d(c), y = d(h), S = x(y, !0), G = n(h, 2), _ = d(G), j = d(_), T = n(_, 2), P = n(d(T), 2), L = d(P), Q = n(L, 2), K = n(T, 2), k = n(d(K), 2), R = d(k), V = n(R, 2), $ = n(K, 2), ve = n(d($), 2), J = d(ve), we = n(J, 2), ge = n($, 2), qe = n(d(ge), 2), Me = d(qe), Y = n(Me, 2), E = n(ge, 2), z = n(d(E), 2), Z = d(z), ce = n(Z, 2);
  I(
    (C, B, ie, xe, Ee, re, fe, oe, he, Re, We, at, lt) => {
      ma(c, C), m(S, t.section.title), Tv(j, B), Le(j, "disabled", ie), Wa(L, xe), Le(Q, "disabled", Ee), Wa(R, re), Le(V, "disabled", fe), Wa(J, oe), Le(we, "disabled", he), Wa(Me, Re), Le(Y, "disabled", We), Wa(Z, at), Le(ce, "disabled", lt);
    },
    [
      () => so(t.host.appearance),
      () => u("preempt_on_inference"),
      () => i.has("preempt_on_inference"),
      () => u("auto_resume_idle_secs"),
      () => i.has("auto_resume_idle_secs"),
      () => u("max_temp_celsius"),
      () => i.has("max_temp_celsius"),
      () => u("min_free_disk_gib"),
      () => i.has("min_free_disk_gib"),
      () => u("max_power_mw"),
      () => i.has("max_power_mw"),
      () => u("max_wall_secs"),
      () => i.has("max_wall_secs")
    ]
  ), X("change", j, (C) => {
    const B = C.currentTarget.checked;
    p("preempt_on_inference", B), v("preempt_on_inference", B);
  }), X("input", L, (C) => p("auto_resume_idle_secs", Number(C.currentTarget.value))), X("click", Q, () => v("auto_resume_idle_secs", u("auto_resume_idle_secs"))), X("input", R, (C) => p("max_temp_celsius", Number(C.currentTarget.value))), X("click", V, () => v("max_temp_celsius", u("max_temp_celsius"))), X("input", J, (C) => p("min_free_disk_gib", Number(C.currentTarget.value))), X("click", we, () => v("min_free_disk_gib", u("min_free_disk_gib"))), X("input", Me, (C) => p("max_power_mw", Number(C.currentTarget.value))), X("click", Y, () => v("max_power_mw", u("max_power_mw"))), X("input", Z, (C) => p("max_wall_secs", Number(C.currentTarget.value))), X("click", ce, () => v("max_wall_secs", u("max_wall_secs"))), g(e, c), tr();
}
Tr(["change", "input", "click"]);
async function Qc(e) {
  return {
    pages: {
      jobs: ({ element: t, host: r, page: a }) => {
        const s = Nn(Gc, {
          target: t,
          props: { host: r, page: a }
        });
        return { unmount: () => Ln(s) };
      }
    },
    configSections: {
      guardrails: ({ element: t, host: r, section: a }) => {
        const s = Nn(Vc, {
          target: t,
          props: { host: r, section: a }
        });
        return { unmount: () => Ln(s) };
      }
    }
  };
}
export {
  Qc as registerMeshPluginUi
};
