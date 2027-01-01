// node_modules/svelte/src/internal/shared/utils.js
var ie = Array.isArray, et = Array.prototype.indexOf, uf = Array.prototype.includes, e7 = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible, d = Object.prototype.hasOwnProperty, f = () => {};
function p(e, t) {
	if (Array.isArray(e)) return e;
	if (t === void 0) return Array.from(e);
	if (!(Symbol.iterator in Object(e))) {
		let n = Math.min(t, e.length);
		return Array.from({ length: n }, (t, n) => e[n]);
	}
	let n = [];
	for (let r of e) if (n.push(r), n.length === t) break;
	return n;
}
// node_modules/svelte/src/internal/client/constants.js
var m = 1 << 24, h = 2048, g = 4096, _ = 8192, v = 16384, y = 32768, b = 1 << 25, x = 65536, S = 1 << 19, C = 1 << 28, w = 1 << 21, T = 1 << 22, E = 1 << 23, D = 1 << 26, O = Symbol("$state"), k = Symbol("component"), ee = Symbol("legacy props"), A = Symbol("attributes"), te = Symbol("class"), j = Symbol("style"), ne = Symbol("text"), re = Symbol("form reset"), e = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), 
// node_modules/svelte/src/constants.js
ae = {}, M = Symbol("uninitialized");
function oe(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
// node_modules/svelte/src/internal/client/dom/hydration.js
var N = !1;
function se(e) {
	N = e;
}
var ce = !1;
function le(e) {
	ce = e;
}
var P;
function ue(e) {
	if (e === null) throw oe(), ae;
	return P = e;
}
function de() {
	return ue(/* @__PURE__ */ ca(P));
}
function F(e) {
	if (N) {
		if (/* @__PURE__ */ ca(P) !== null) throw oe(), ae;
		P = e;
	}
}
function fe(e = 1) {
	if (N) {
		for (var t = e, n = P; t--;) n = /* @__PURE__ */ ca(n);
		P = n;
	}
}
function pe(e = !0) {
	for (var t = 0, n = P;;) {
		if (ga(n) === 8) {
			var r = ao(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ ca(n);
		e && io(n), n = i;
	}
}
function me(e) {
	if (!e || ga(e) !== 8) throw oe(), ae;
	return ao(e) ?? "";
}
// node_modules/svelte/src/internal/client/reactivity/equality.js
function he(e) {
	return e === this.v;
}
function ge(e) {
	return !function(e, t) {
		return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
	}(e, this.v);
}
function _e(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function t(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
// node_modules/svelte/src/internal/client/dom/task.js
var tt = [];
function nt() {
	var e = tt;
	tt = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function rt(e) {
	if (tt.length === 0 && !tr) {
		var t = tt;
		queueMicrotask(() => {
			t === tt && nt();
		});
	}
	tt.push(e);
}
function it() {
	for (; tt.length > 0;) nt();
}
// node_modules/svelte/src/internal/client/reactivity/status.js
var at = ~(h | g);
function ot(e, t) {
	e.f = e.f & at | t;
}
function st(e) {
	e.f & 512 || e.edges === null ? ot(e, 0) : ot(e, g);
}
// node_modules/svelte/src/internal/client/context.js
var ct = null;
function lt(e) {
	ct = e;
}
function ut(e, t = !1, n) {
	ct = {
		p: ct,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: rl,
		l: null
	};
}
function dt(e) {
	var t = ct, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) es(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, ct = t.p, ft(e);
}
function ft(e = {}) {
	return i(e, k, { value: !0 }), e;
}
function pt() {
	return !0;
}
// node_modules/svelte/src/internal/client/custom-renderer/state.js
var mt = null;
function ht(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function gt(e) {
	var t = 2 | h;
	return rl !== null && (rl.f |= S), {
		ctx: ct,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: he,
		f: t,
		fn: e,
		reactions: null,
		mv: 0,
		rv: 0,
		v: M,
		wv: 0,
		parent: rl,
		ac: null
	};
}
/*#__NO_SIDE_EFFECTS__*/
function I(e) {
	let t = /* @__PURE__ */ gt(e);
	return ol(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function _t(e) {
	let t = /* @__PURE__ */ gt(e);
	return t.equals = ge, t;
}
function en(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) ds(t[n]);
	}
}
function tn(e) {
	var t = rl, n = e.parent;
	if (!pc && n !== null && e.v !== M && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), st(e), e.v;
	il(n);
	try {
		return en(e), gu(e);
	} finally {
		il(t);
	}
}
function nn(e) {
	if (pu(e)) {
		var t = _n?.records, n = t?.get(e), r = n === void 0 ? null : du(e);
		if (n !== void 0 && cu(n.deps, n.dv, r)) {
			if (fu(r)) return;
			t.delete(e), rd(e, n);
		} else tn(e);
	}
}
function rn(e) {
	return e;
}
function an(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && ld(t);
}
// node_modules/svelte/src/internal/client/reactivity/batch.js
var on = null, sn = null, cn = null, ln = null, un = null;
function dn(e) {
	un = e;
}
function fn(e) {
	var t = un = {
		reverted_values: new Map(un?.reverted_values),
		derived_cache: null,
		parent: un
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function pn(e, t) {
	for (var n = un; n !== null; n = n.parent) {
		var r = n.reverted_values;
		if (t !== void 0) {
			var i = r.get(e);
			if (i === void 0 || i.v === hn(e)) continue;
			r.set(t, {
				v: t.v,
				wv: ou(),
				e: !1,
				assigned: !1
			});
		}
		r.delete(e), n.derived_cache?.clear();
	}
}
var mn = null;
function hn(e) {
	return (mn?.get(e) ?? e).v;
}
var gn = null, _n = null, er = null, tr = !1, nr = null, rr = null, ir = 0, ar = 0;
function or() {
	return ++ar;
}
var sr = 1, cr = null, lr = 0, ur = [], dr = [], fr = class e {
	id = sr++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = null;
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	records = null;
	folded = [];
	#e = null;
	#t = null;
	#n = null;
	#r = [];
	#i = null;
	#a = null;
	#o = [];
	#s = null;
	#c = null;
	is_fork = !1;
	merged = null;
	merge_requests = null;
	constructor() {
		sn === null ? on = sn = this : (sn.next = this, this.prev = sn), sn = this;
	}
	#l() {
		return !1;
	}
	#u(e) {
		if (this.#s?.has(e)) return !0;
		if (this.#c?.has(e)) return !1;
		if (e.f & 268435456) return !0;
		for (var t = this.folded.length - 1; t >= 0; t--) {
			var n = this.folded[t];
			if (n.#s?.has(e)) return !0;
			if (n.#c?.has(e)) return !1;
		}
		return !1;
	}
	is_skipped(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#u(t)) return !0;
		return !1;
	}
	is_blocked_by(e, t = null) {
		return !1;
	}
	is_boundary_ready(e) {
		return !0;
	}
	skip_effect(e) {
		(this.#s ??= /* @__PURE__ */ new Set()).add(e), this.#c?.delete(e);
	}
	unskip_effect(e) {
		(this.#s?.delete(e) || !this.#c?.has(e) && e.f & 268435456) && this.revalidate_branch(e), (this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	get has_skipped_branches() {
		return this.#s !== null && this.#s.size > 0;
	}
	unskip_new_effect(e) {
		(this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	revalidate_branch(e) {
		for (var t = e.first; t !== null; t = t.next) {
			var n = t.f;
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, g), this.revalidate_branch(t));
		}
	}
	#d(e) {
		var t = [];
		for (let i of this.#o) if (!(i.f & 24576 || !(i.f & 6144))) {
			for (var n = i, r = !1; n.parent !== null;) if ((n = n.parent).f & 96) {
				if (n.wv === e) {
					r = !0;
					break;
				}
				n.wv = e;
			}
			r || t.push(n);
		}
		return this.#o = [], t;
	}
	#f() {
		for (var e = this; e !== null;) e = e.#p();
	}
	#p() {
		if (cn = ln = this, this.#n !== null && this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (un?.derived_cache?.clear(), this.started = !0, cr = this.id, this.#a !== null) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = nr = [], r = [], i = rr = [];
		for (lr + 1; this.#o.length > 0;) {
			ir++ > 1e3 && (this.#C(), hr());
			var a = ++lr, o = this.#d(a);
			ur.push(o), dr.push(a);
			try {
				for (let e = 0; e < o.length; e++) {
					var s = o[e];
					s.f & 16384 || this.#m(s, n, r, a);
				}
			} catch (e) {
				let t = this.#l();
				if (t) this.#y(r), this.#y(n), this.#y(this.#o), this.#y(i);
				else {
					for (let e of this.#o) ot(e, 0);
					for (let e of i) ot(e, 0);
				}
				this.#o = [];
				for (let e of o) si(e, 0);
				throw t || this.discard(), e;
			} finally {
				ur.pop(), dr.pop();
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (cn = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 6144 && c.schedule(e, g);
		}
		if (rr = nr = null, this.merge_requests !== null && this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, ht).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
			if (this.merge_requests.clear(), e.length > 0) {
				this.#y(r), this.#y(n);
				for (var l = this, u = e.length; u--;) {
					var d = e[u];
					d !== l && (d.#_(l), l = d);
				}
				return l;
			}
		}
		let f = this.#h();
		if (f) return this.#y(r), this.#y(n), f.#_(this), f;
		this.#S(!0), this.#b(this.#e);
		var p = gr, m = _r;
		try {
			gr = !0, ri(n, ri(r));
		} finally {
			gr = p, _r = m;
		}
		this.#i?.resolve();
		var h = cn;
		if (this.#n?.size || this.#o.length !== 0 && h === null || this.#C(), h !== null && un !== null) for (let [e, t] of un.reverted_values) h.previous.get(e)?.wv !== t.wv && un.reverted_values.delete(e);
		return h;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : pu(i) && ld(i);
				var s = i.first;
				if (s !== null) {
					i = s;
					continue;
				}
			}
			for (; i !== null;) {
				var c = i.next;
				if (c !== null) {
					i = c;
					break;
				}
				i = i.parent;
			}
		}
	}
	#h() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#g(e)) return e;
		return null;
	}
	#g(e) {
		for (let t of this.current.keys()) if (e.current.has(t)) return !0;
		return !1;
	}
	#_(e) {
		if (e.merge_requests !== null) {
			for (let t of e.merge_requests) (this.merge_requests ??= /* @__PURE__ */ new Set()).add(t);
			e.merge_requests.clear();
		}
		for (let [t, n] of e.current) {
			if (!this.previous.has(t)) {
				let n = e.previous.get(t);
				n && this.previous.set(t, n);
			}
			this.current.set(t, n);
		}
		for (let [t, n] of e.records ?? []) t.f & 16 || (this.records?.get(t), (this.records ??= /* @__PURE__ */ new Map()).set(t, n), e.records?.delete(t));
		if (e.#r.length > 0) {
			for (let t of e.#r) this.#r.push(t);
			e.#r.length = 0;
		}
		if (e.#a !== null) {
			for (let [t, n] of e.#a) this.#v(t, n);
			e.#a.clear();
		}
		let t = () => e.discard();
		this.oncommit(t), this.ondiscard(t), e.merged = this, e.#C();
	}
	#v(e, t) {
		(t === 2048 || this.#a?.get(e) !== 2048) && (this.#a ??= /* @__PURE__ */ new Map()).set(e, t);
	}
	#y(e) {
		for (var t = 0; t < e.length; t += 1) {
			var n = e[t], r = n.f & (h | g);
			r !== 0 && (this.#v(n, n.dv === null ? g : r), ot(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === M && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & E) !== 0,
			assigned: (e.f & D) !== 0
		}), a !== void 0 && this.previous.set(e, a)), pc ? pn(e) : a !== void 0 && (un?.reverted_values.set(e, a), un?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : ou(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & T) !== 0
		};
		this.current.set(e, s), gr && (_r ??= /* @__PURE__ */ new Set()).add(e), mn?.set(e, s), n && iu(), gn?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			iu(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | E : e.f & ~E, e.f & 2 && (e.f |= D, st(e));
		}(e, s), n || (ar++, this.mark(e, h, i));
	}
	deactivate() {
		cn = ln = _n = null;
	}
	flush() {
		var e = fn(this.previous);
		try {
			this.#f();
		} finally {
			ir = 0, rr = nr = er = null, un = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, ti?.size ? ti : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, ti?.size ? ti : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (md(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = fn();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					un = t.parent;
				}
			}
		}), e.clear());
	}
	settled() {
		return (this.#i ??= function() {
			var e, t;
			return {
				promise: new Promise((n, r) => {
					e = n, t = r;
				}),
				resolve: e,
				reject: t
			};
		}()).promise;
	}
	static ensure() {
		if (cn === null) {
			let t = cn = new e();
			ln === null && !tr && rt(() => {
				t.started || t.flush();
			});
		}
		return cn;
	}
	activate() {
		cn = this, _n = this, cr !== this.id && (cr = null);
	}
	with_view(e) {
		return _n === this ? e() : function(e) {
			var t = _n;
			_n = null;
			try {
				return e();
			} finally {
				_n = t;
			}
		}(() => (this.activate(), e()));
	}
	get_record(e) {
		return this.records?.get(e);
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) for (var i = pt(), a = r.length, o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== rl) {
				var l = (c & h) === 0;
				if (ts && c & 131072) {
					if (!this.is_fork) {
						l && ot(s, t);
						var u = s;
						ii.size === 0 && rt(ai), ii.set(u, this);
					}
				} else if (c & 2) {
					l && ot(s, t);
					var d = s;
					gn?.delete(d), d.mv !== ar && (d.mv = ar, this.mark(d, g, n));
				} else if (l) {
					var f = s;
					c & 16 && ei !== null && (ot(f, t), ei.add(f)), n === null ? this.schedule(f, t) : (ot(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		er = e, ln === this || !this.started && !this.is_fork && e === _c || !this.started && !this.is_fork && this.prev === null && this.next === null && _n === null ? this.#x(e, t) : (e.f & 2097152 || (t = g), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || ot(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && rd(n, r), ad(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? on = t : e.next = t, t === null ? sn = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function pr(e) {
	return mr(e);
}
function mr(e) {
	var t = tr, n = _n === cn ? null : _n;
	tr = !0;
	try {
		var r;
		for (e && (mr(), r = e());;) {
			if (it(), cn === null) return r;
			cn.flush();
		}
	} finally {
		tr = t, _n = n;
	}
}
function hr() {
	try {
		_e();
	} catch (e) {
		mo(e, er);
	}
}
var gr = !1, _r = null, ei = null, ti = null;
function ni(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function ri(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !cn?.is_skipped(i) && !ni(i) && pu(i)) {
			ei = /* @__PURE__ */ new Set();
			var a = ul;
			if (ld(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && fs(i), ei?.size > 0) {
				var o = un;
				t !== null && fn(t);
				var s = ti;
				ti = new Map(t);
				try {
					for (let e of ei) {
						if (e.f & 24576 || cn?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) ei.has(n) && (ei.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || cn?.is_skipped(n) || ld(n);
						}
					}
				} finally {
					ti = s, ei?.clear(), un = o;
				}
			}
			if (ul !== a && cn !== null && _r !== null) for (let e of _r) {
				var c = cn.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		_r?.clear();
	}
	return ei = null, t;
}
var ii = /* @__PURE__ */ new Map();
function ai() {
	pr(() => {
		let e = ii;
		ii = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = oi.get(t);
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || ot(t, g), pu(t) === !1) || pi(e);
		}
	});
}
var oi = /* @__PURE__ */ new WeakMap();
function si(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		ot(e, 0);
		for (var n = e.first; n !== null;) si(n, t), n = n.next;
	}
}
function ci(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: he,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function L(e, t) {
	let n = ci(e, t);
	return ol(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function li(e, t = !1, n = !0) {
	let r = ci(e);
	return t || (r.equals = ge), r;
}
function ui(e) {
	if (_c !== null) {
		var t = _c.f;
		(t & 131072 || !tl && t & 4194322) && pt() && (al === null || !al.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function R(e, t) {
	return ui(e), di(e, t);
}
function di(e, t) {
	return fi(e, t, rr);
}
function fi(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = mn?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = fr.ensure();
		(e.f & 67110914) == 2050 && tn(e), a.capture(e, t, r, !1, n), pt() && rl !== null && !(rl.f & 6240) && function(e) {
			el !== null && (ll ??= []).push(e);
		}(e);
	} else pc && pn(e);
	return t;
}
function pi(e) {
	ui(e), mi(e);
}
function mi(e) {
	di(e, e.v + 1);
}
function hi(e) {
	return ((pc && e.wv <= mc ? un?.reverted_values.get(e) : void 0) ?? mn?.get(e) ?? e).v;
}
function gi(e) {
	if (typeof e != "object" || !e || O in e || k in e) return e;
	let t = l(e);
	if (t !== s && t !== c) return e;
	var n = /* @__PURE__ */ new Map(), r = ie(e), i = /* @__PURE__ */ L(0), o = null, f = gl, p = (e) => {
		if (gl === f) return e();
		var t = _c, n = gl;
		nl(null), _l(f);
		var r = e();
		return nl(t), _l(n), r;
	};
	r && n.set("length", /* @__PURE__ */ L(e.length, o));
	var m = (e, t) => p(() => {
		var e = t?.writable ? t.value : M, n = /* @__PURE__ */ L(e, o);
		try {
			n.v = gi(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function(e) {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), ui(i);
			var a = n.get(t);
			return a === void 0 ? p(() => {
				var e = /* @__PURE__ */ L(r.value, o);
				return n.set(t, e), e;
			}) : di(a, gi(r.value)), !0;
		},
		deleteProperty(e, t) {
			ui(i);
			var r = n.get(t);
			if (r === void 0) {
				var o = a(e, t);
				if (o === void 0) return !0;
				r = m(t, o), n.set(t, r);
			} else if (hn(r) === M) return pc && pn(r, i), !0;
			return di(r, M), mi(i), !0;
		},
		get(r, i, s) {
			if (i === O) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? a(r, i) : void 0;
				(!l || u?.writable || !u && _c !== null) && (c = p(() => /* @__PURE__ */ L(u ? gi(r[i]) : M, o)), n.set(i, c));
			}
			if (c !== void 0) {
				var d = W(c);
				return d === M ? Reflect.get(t, i, s) : d;
			}
			return Reflect.get(r, i, s);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && _c !== null && (i = m(t, r), n.set(t, i)), i !== void 0) {
				var a = W(i);
				if (a === M) return;
				if (r && "value" in r) r.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return r;
		},
		has(e, r) {
			if (r === O) return !0;
			var i = n.get(r), s = i === void 0 && Reflect.has(e, r);
			return i !== void 0 || (rl !== null || _c !== null) && (!s || a(e, r)?.writable) ? (i === void 0 && (i = p(() => /* @__PURE__ */ L(s ? gi(e[r]) : M, o)), n.set(r, i)), W(i) !== M || r in t) : s;
		},
		set(e, o, c, l) {
			ui(i);
			var d = n.get(o), f = a(e, o), h = d === void 0 ? f !== void 0 : hn(d) !== M;
			if (!h && f === void 0 && o in e && (!(a(t, o) ?? a(s, o))?.writable || !u(e))) return !0;
			if (r && o === "length") for (var g = c; g < hn(d); g += 1) {
				var _ = n.get(g + "");
				_ === void 0 && g in e && (_ = m(g + "", a(e, g)), n.set(g + "", _)), _ !== void 0 && di(_, M);
			}
			if (d === void 0) (!h || f?.writable) && (d = m(o, f), di(d, gi(c)), n.set(o, d));
			else {
				var v = p(() => gi(c));
				di(d, v);
			}
			if (f?.set && f.set.call(l, c), !h) {
				if (r && typeof o == "string" && function(e) {
					var t = e >>> 0;
					return t !== 0xffffffff && String(t) === e;
				}(o)) {
					var y = n.get("length"), b = Number(o);
					b >= hn(y) && di(y, b + 1);
				}
				mi(i);
			}
			return !0;
		},
		ownKeys(e) {
			W(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || hi(t) !== M;
			});
			for (var [r, a] of n) hi(a) !== M && !d.call(e, r) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			(function(e) {
				throw Error("https://svelte.dev/e/state_prototype_fixed");
			})();
		}
	});
}
function _i(e) {
	try {
		if (typeof e == "object" && e && O in e) return e[O];
	} catch {}
	return e;
}
function ea(e, t) {
	return Object.is(_i(e), _i(t));
}
// node_modules/svelte/src/internal/client/dom/operations.js
var ta, na, ra = t, ia = t;
function aa() {
	return document.createTextNode("");
}
function oa() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function sa(e) {
	return ra.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function ca(e) {
	return ia.call(e);
}
function z(e, t) {
	if (!N) return /* @__PURE__ */ sa(e);
	var n = /* @__PURE__ */ sa(P);
	if (n === null) n = no(P, aa());
	else if (t && ga(n) !== 3) {
		var r = aa();
		return ro(n, r), ue(r), r;
	}
	return t && ha(n), ue(n), n;
}
function B(e, t = !1) {
	if (!N) {
		var n = /* @__PURE__ */ sa(e);
		return n instanceof Comment && ao(n) === "" ? /* @__PURE__ */ ca(n) : n;
	}
	if (t) {
		if (ga(P) !== 3) {
			var r = aa();
			return P && ro(P, r), ue(r), r;
		}
		ha(P);
	}
	return P;
}
function V(e, t = !1) {
	if (!N) return /* @__PURE__ */ sa(e);
	var n = z(e, t);
	return F(e), n;
}
function H(e, t = 1, n = !1) {
	let r = N ? P : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ ca(r);
	if (!N) return r;
	if (n) {
		if (ga(r) !== 3) {
			var a = aa();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : ro(r, a), ue(a), a;
		}
		ha(r);
	}
	return ue(r), r;
}
function la(e) {
	e.textContent = "";
}
function ua() {
	return ti !== null && (rl.f & y) !== 0;
}
function da(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function fa() {
	return document.createDocumentFragment();
}
function pa(e = "") {
	return document.createComment(e);
}
function ma(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function ha(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && ga(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function ga(e) {
	if (e != null) return e.nodeType;
}
function _a(e) {
	return e.nodeName;
}
function eo(e) {
	return e.lastChild;
}
function to(e) {
	return e.parentNode;
}
function no(e, t) {
	return e.appendChild(t);
}
function ro(e, t) {
	e.before(t);
}
function io(e) {
	e.remove();
}
function ao(e) {
	return e.nodeValue;
}
function oo(e, t) {
	return e.getAttribute(t);
}
function so(e, t) {
	e.removeAttribute(t);
}
function co(e, t) {
	return e.hasAttribute(t);
}
function lo(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function uo(e, t) {
	e.style.removeProperty(t);
}
function fo(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/svelte/src/internal/client/error-handling.js
function po(e) {
	var t = rl;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	mo(e, t);
}
function mo(e, t) {
	if (e === ae) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
function ho(e, t) {
	var n = rl;
	n !== null && n.f & 8192 && (e |= _);
	var r = {
		ctx: ct,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | h | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null,
		r: mt
	}, i = r;
	if (e & 4) nr === null ? fr.ensure().schedule(r, h) : nr.push(r);
	else if (t !== null) {
		try {
			ld(r);
		} catch (e) {
			throw ds(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= x));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), _c !== null && _c.f & 2 && !(e & 64))) {
		var a = _c;
		(a.effects ??= []).push(i);
	}
	return r;
}
function go(e) {
	let t = ho(0, null);
	return ot(t, 0), t.teardown = e, t;
}
function _o(e) {
	{
		let e = "$effect";
		rl === null && (_c === null && function(e) {
			throw Error("https://svelte.dev/e/effect_orphan");
		}({ rune: e }), function(e) {
			throw Error("https://svelte.dev/e/effect_in_unowned_derived");
		}()), pc && function(e) {
			throw Error("https://svelte.dev/e/effect_in_teardown");
		}({ rune: e });
	}
	var t = rl.f;
	if (!_c && t & 32 && ct !== null && !ct.i) {
		var n = ct;
		(n.e ??= []).push(e);
	} else return es(e);
}
function es(e) {
	return ho(4, e);
}
var ts = !1;
function ns(e) {
	return ho(4, e);
}
function rs(e, t = 0) {
	return ho(t, e);
}
function U(e, t = [], n = [], r = []) {
	(
	// node_modules/svelte/src/internal/client/reactivity/async.js
	function(e, t, n, r) {
		r(t.map(pt() ? gt : _t));
	})(r, t, n, (t) => {
		ho(0, () => {
			e(...t.map(W));
		});
	});
}
function is(e, t = 0) {
	return ho(16 | t, e);
}
function as(e, t = 0) {
	return ho(m | t, e);
}
function os(e) {
	return ho(32 | S, e);
}
function ss(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = pc, r = mc, i = un, a = _c;
		hc(!0), nl(null);
		try {
			t.call(null);
		} catch (t) {
			mo(t, e.parent);
		} finally {
			hc(n, r), dn(i), nl(a);
		}
	}
}
function cs(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && fs(r), us(r)) : ds(r, t), r = i;
	}
}
function ls(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (fs(t), us(t)) : t.f & 32 || ds(t), t = n;
	}
}
function us(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = dr.length - 1; t >= 0; t--) e.wv >= dr[t] && ur[t].push(e);
	}(e);
}
function ds(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (function(e, t) {
		for (; e !== null;) {
			var n = e === t ? null : /* @__PURE__ */ ca(e);
			io(e), e = n;
		}
	}(e.nodes.start, e.nodes.end), n = !0), e.f |= b, cs(e, t && !n), cd(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	ss(e), e.f ^= b, e.f |= v;
	var i = e.parent;
	i !== null && i.first !== null && fs(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function fs(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)), e.prev = e.next = null;
}
function ps(e, t, n = !0) {
	var r = [];
	e.f |= 256, ms(e, r, !0);
	var i = () => {
		n && ds(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = un, s = () => {
			if (!--a) {
				var e = un;
				try {
					o && (o.derived_cache?.clear(), dn(o)), i();
				} finally {
					o && dn(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function ms(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= _;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 268435520)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				ms(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function hs(e) {
	if (e.f & 8448) {
		var t = (e.f & C) === 0;
		t && (e.f &= -257), gs(e, !0, t);
	}
}
function gs(e, t, n) {
	e.f &= ~_, e.f & 6144 && fr.ensure().schedule(e, g);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 268435776 || gs(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function _s(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ ca(n);
		no(t, n), n = i;
	}
}
// node_modules/svelte/src/internal/client/legacy.js
var ec = null, 
// node_modules/svelte/src/internal/client/dom/elements/event-roots.js
tc = /* @__PURE__ */ new Set(), nc = /* @__PURE__ */ new Set(), rc = null;
function ic(e) {
	for (var t = 0; t < e.length; t++) tc.add(e[t]);
	for (var n of nc) n(e);
}
// node_modules/svelte/src/internal/client/dom/elements/misc.js
function ac(e) {
	N && /* @__PURE__ */ sa(e) !== null && la(e);
}
var oc = /* @__PURE__ */ new WeakSet();
function sc() {
	{
		let e = cc;
		rc === null && (rc = e, Node.prototype.addEventListener.call(document, "reset", e, !0), ic(["reset"]));
	}
}
function cc(e) {
	if (!(e.target instanceof HTMLFormElement) || oc.has(e)) return;
	let t = e.target;
	oc.add(e), Promise.resolve().then(function n() {
		if (e.eventPhase !== Event.NONE) setTimeout(n);
		else if (oc.delete(e), !e.defaultPrevented) {
			var r = Reflect.get(HTMLFormElement.prototype, "elements", t);
			for (let e of r) e[re]?.();
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function lc(e) {
	var t = _c, n = rl;
	nl(null), il(null);
	try {
		return e();
	} finally {
		nl(t), il(n);
	}
}
function uc(e, t, n, r = n) {
	e.addEventListener(t, () => {
		(function(e) {
			var t = Node.prototype.getRootNode.call(e);
			t !== document && Node.prototype.addEventListener.call(t, "reset", cc, !0);
		})(e), lc(n);
	});
	let i = e[re];
	e[re] = i ? () => {
		i(), r(!0);
	} : () => r(!0), sc();
}
function dc(e, t) {
	return typeof t == "object" && t ? e.some((e) => e === t || _i(e) === t) : e.includes(t);
}
function fc(e, t) {
	if (ie(e) && t.some((e) => typeof e == "object" && !!e)) {
		var n = /* @__PURE__ */ new Map();
		for (var r of e) {
			var i = _i(r);
			i !== r && n.set(i, r);
		}
		for (var a = 0; a < t.length; a++) t[a] = n.get(t[a]) ?? t[a];
	}
	return gi(t);
}
// node_modules/svelte/src/internal/client/runtime.js
var pc = !1, mc = 0;
function hc(e, t = ul) {
	pc = e, mc = t;
}
var gc = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, _c = null, el = null, tl = !1;
function nl(e) {
	_c = e;
}
var rl = null;
function il(e) {
	rl = e;
}
var al = null;
function ol(e) {
	_c !== null && (_c.f & 2097152 || _c.f & 2) && (al ??= /* @__PURE__ */ new Set()).add(e);
}
var sl = null, cl = null, ll = null, ul = 1, dl = [], fl = 1, pl = 1;
function ml() {
	return pl - fl - (sl === null ? 0 : sl.length);
}
var hl = 0, gl = 0;
function _l(e) {
	gl = e;
}
var eu = 0, tu = null, nu = 0, ru = 0;
function iu() {
	(eu !== 0 || mn !== null) && (tu?.clear(), ru++, nu = or());
}
function au() {
	eu = 0, tu = null;
}
function ou(e = !1) {
	return e || iu(), ++ul;
}
function su(e) {
	return mn === null ? (e.f & 2 && nn(e), e.wv) : e.f & 2 ? rn(e).wv : (mn.get(e) ?? e).wv;
}
function cu(e, t, n = null) {
	if (e !== null) {
		eu !== 0 && mn !== null && (eu += t.length) > 1e5 && (tu ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = su(e[r]);
			if (fu(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function lu(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (fu(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (mn === null ? nn(a) : o = rn(a), fu(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (lu(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (su(a) > t) return !0;
	}
	return !1;
}
function uu(e) {
	return !!(e.f & 4194320) && _n?.get_record(e) || e;
}
function du(e) {
	var t = e.f & 2 ? e.parent : e;
	return fu(t) ? null : t;
}
function fu(e) {
	return e !== null && !!(e.f & 16384);
}
function pu(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = du(e);
	if (t & 67108864) {
		if (lu(e.deps, e.wv, n)) return !0;
	} else {
		var r = uu(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (eu !== 0 && (t & 514) == 2 && mn === null) {
			var o = e, s = nu;
			if (o.mv === s) return !1;
			if (!cu(i, a, n)) return !0;
			s === nu && !fu(n) && (o.mv = s);
		} else if (!cu(i, a, n)) return !0;
	}
	return fu(n) || t & 512 && ot(e, 0), !1;
}
function mu(e, t, n, r = h) {
	var i = e.reactions;
	if (i !== null && !(al !== null && al.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, mu(s, t, n, g);
		} else t === o && fr.ensure().schedule(t, r);
	}
}
var hu = null;
function gu(e) {
	var t = sl, n = fl, r = cl, i = ll, a = _c, o = el, s = al, c = ct, l = tl, u = gl, d = e.f, f = e.deps;
	fl = pl, ll = cl = sl = null, _c = d & 96 ? null : e, al = null, el = e, lt(e.ctx), tl = !1, gl = ++hl;
	var p = hu;
	hu = null;
	try {
		e.f |= w;
		var m = (0, e.fn)();
		if (e.f |= y, ed(e, d, m, !1), ll !== null && pt() && !tl && pl > fl && !(e.f & 6146)) for (var h = or(), g = 0; g < ll.length; g++) mu(ll[g], e, h);
		return ll !== null && a !== null && a === o && a !== e && (i === null ? i = ll : i.push(...ll)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = po(t);
		} finally {
			ed(e, d, _, _ === t);
		}
		return _;
	} finally {
		hu?.signal, sl !== null && _u(sl, sl.length), f !== null && _u(f, ml()), e.f ^= w, pl = fl, fl = n, sl = t, cl = r, ll = i, _c = a, el = o, al = s, lt(c), tl = l, gl = u, hu = p;
	}
}
function _u(e, t) {
	if (fl === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = dl.pop();
}
function ed(e, t, n, r) {
	var i = e.deps, a = pl - fl, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && pc) (function(e, t, n, r, i) {
			for (var a = 0, o = ml(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : sl[s - o];
				a = Math.max(a, pd(c));
			}
			gc = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & D) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && mn === null && on !== null && on.next !== null && nd(e, t), sl === null && mn === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && td(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : _n !== null && _n === cn, o = e.deps, s = o, c = ml();
			(sl !== null || c !== o?.length) && (s = c === 0 ? sl : o.slice(0, c).concat(sl ?? []));
			var l = (!a && mn === null ? e.dv : cl) ?? [];
			if (mn === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (mn.get(d) ?? d).wv;
			}
			if (mn !== null && t & 2) {
				var f = e, p = mn.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || nd(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || id(e), h = _c !== null && !tl && !!(e.f & 512), g = e.edges;
			if (a && g !== null) {
				if (sl !== null) {
					e.edges = g = g.slice();
					for (d of sl) uf.call(g, d) || (g.push(d), h && (d.reactions ??= []).push(e));
				}
			} else if (!m && g === o) {
				if (g !== null) for (u = c; u < g.length; u++) sd(e, g[u]);
				if (h && sl !== null) for (d of sl) (d.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var _ = new Set(s);
				if (m) for (var v = on; v !== null; v = v.next) for (d of v.records?.get(e)?.deps ?? []) _.add(d);
				var y = m ? Array.from(_) : s;
				for (d of g ?? []) _.delete(d) || sd(e, d);
				if (h) for (d of _) (d.reactions ??= []).push(e);
				e.edges = y;
			}
			if (a) {
				var b = _n;
				(b.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
					deps: s,
					dv: l,
					v: r,
					e: i,
					wv: function(e, t, n, r) {
						return e.wv;
					}(e, b, r, i),
					ac: hu
				} : {
					deps: s,
					dv: l,
					ac: hu
				});
			} else e.deps = s, e.dv = l, t & 2 && (td(e, r, i), _n?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function td(e, t, n) {
	var r = e.f & ~D;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = ou(!0), r = n ? r | E : r & ~E), e.f = r, st(e);
}
function nd(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = on; i !== null; i = i.next) i !== _n && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & E) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function rd(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | E : n.f & ~E) & ~D, st(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function id(e) {
	for (var t = on; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function ad(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || id(e))) {
		for (var r of t) n !== null && uf.call(n, r) || sd(e, r);
		e.edges = n;
	}
}
function od(e, t) {
	var n = e.reactions ??= [];
	uf.call(n, t) || n.push(t);
}
function sd(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = et.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (sl === null || !uf.call(sl, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, gn?.delete(a)), a.v !== M && st(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), cd(t), cs(t));
		}(a), cd(a);
	}
}
function cd(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) sd(e, t[n]);
}
function ld(e) {
	var t = e.f;
	if (!(t & 16384)) {
		ot(e, 0);
		var n = rl;
		rl = e;
		try {
			if (t & 16777232 ? ls(e) : cs(e), ss(e), e.f & 16384) return;
			var r = gu(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = ul);
		} finally {
			rl = n;
		}
	}
}
async function ud() {
	await Promise.resolve(), pr();
}
function W(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	ec?.add(e);
	var i = null, a = !1;
	if (_c !== null && !tl && !(rl !== null && rl.f & 16384) && (al === null || !al.has(e))) {
		r = n && !(e.f & 512) && !!(_c.f & 512);
		var o = _c.deps;
		if (_c.f & 2097152) e.rv < fl && (fl !== 1 && dl.push(e.rv), e.rv = pl++, sl === null ? (o === null || o[e.rv - fl] !== e) && (sl = [e]) : sl.push(e)), a = !0;
		else {
			i = _c;
			var s = _c.edges;
			s !== null && uf.call(s, e) || (_c.edges = s === null ? [e] : [...s, e]), od(e, _c);
		}
	}
	if (pc) {
		var c = fd(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = !(t & 32768) && u.edges === null;
		if (r && (u.f |= 512), !(t & 512) && !d) {
			var f = eu === 0;
			f && (eu = 1, nu = or());
			try {
				mn === null ? nn(u) : l = rn(u);
			} finally {
				f && au(), r && (an(u), dd(u));
			}
		} else mn === null ? nn(u) : l = rn(u);
		if (l !== void 0 && a) {
			var p = e.rv - fl, m = cl ??= Array(p + 1), h = m[p];
			h === void 0 ? m[p] = l.wv : h !== l.wv && (m[p] = -1);
		}
	} else mn !== null && (l = mn.get(e));
	if (i !== null && function(e, t, n) {
		var r = uu(e), i = r.deps;
		r.dv === null || i !== null && uf.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function dd(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) od(t, e), t.f & 2 && !(t.f & 512) && (an(t), dd(t));
}
function fd(e) {
	var t = e.wv > mc ? void 0 : un?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (un ?? fn()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? mn?.get(e), a = i === void 0 ? (e.f & D) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
	i ??= {
		v: e.v,
		wv: e.wv,
		e: (e.f & E) !== 0,
		assigned: (e.f & D) !== 0
	};
	for (var u = 0; c && u < l; u++) {
		var d = pd(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (tn(e), r = gc, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function pd(e) {
	return (fd(e) ?? mn?.get(e) ?? e).wv;
}
function md(e) {
	var t = tl;
	try {
		return tl = !0, e();
	} finally {
		tl = t;
	}
}
[.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")];
var hd = ["touchstart", "touchmove"];
function gd(e) {
	return hd.includes(e);
}
// node_modules/svelte/src/internal/client/dom/elements/events.js
var _d = Symbol("events"), ef = Symbol("propagation stopped at");
function tf(e, t, n, r = {}) {
	var i = mt != null;
	function a(...e) {
		if (i) return lc(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || sf.call(t, a), r.capture || a[ef] !== t) return lc(() => n?.call(this, a));
	}
	return function(e, t, n, r) {
		e.addEventListener(t, n, r);
	}(t, e, a, r), a;
}
function nf(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = tf(e, t, n, a);
	mt == null && (t === document.body || t === window || t === document || typeof HTMLMediaElement < "u" && t instanceof HTMLMediaElement) && go(() => {
		{
			let n = t, r = e, i = o, s = a;
			n.removeEventListener(r, i, s);
		}
	});
}
function G(e, t, n) {
	(t[_d] ??= {})[e] = n;
}
var rf = /* @__PURE__ */ new Map(), af = null, of = !1;
function sf(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[ef] === t)) {
		n || delete e[ef];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		af = e, of || (of = !0, setTimeout(() => {
			of = !1, af = null;
		}));
		var c = 0, l = af === e && e[_d];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[_d] = t;
				return;
			}
			var d = o.indexOf(t);
			if (d === -1) return;
			u <= d && (c = u);
		}
		if ((s = o[c] || e.target) !== t) {
			i(e, "currentTarget", {
				configurable: !0,
				get() {
					return s || r;
				}
			});
			var f = _c, p = rl;
			nl(null), il(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[_d]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[ef] = t);
						break;
					}
					c++, s = c < o.length ? o[c] : null;
				}
				if (m) {
					for (let e of h) queueMicrotask(() => {
						throw e;
					});
					throw m;
				}
			} finally {
				s = null, e[_d] = t, delete e.currentTarget, nl(f), il(p);
			}
		}
	}
}
// node_modules/svelte/src/internal/client/dom/reconciler.js
var cf = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
// node_modules/svelte/src/internal/client/dom/template.js
function lf(e, t) {
	var n = rl;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function n(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (N) return lf(P, null), P;
		r === void 0 && (r = function(e) {
			var t, n = da("template");
			return n.innerHTML = (t = e.replaceAll("<!>", "<!---->"), cf?.createHTML(t) ?? t), n.content;
		}(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ sa(r)));
		var t = function(e, t) {
			return document.importNode(e, t);
		}(r, !0);
		return n ? lf(/* @__PURE__ */ sa(t), eo(t)) : lf(t, t), t;
	};
}
function df(e = "") {
	if (!N) {
		var t = function(e) {
			return document.createTextNode(e);
		}(e + "");
		return lf(t, t), t;
	}
	var n = P;
	return ga(n) === 3 ? ha(n) : (ro(n, n = aa()), ue(n)), lf(n, n), n;
}
function ff() {
	if (N) return lf(P, null), P;
	var e = fa(), t = pa(""), n = oa();
	return no(e, t), no(e, n), lf(t, n), e;
}
function K(e, t) {
	if (N) {
		var n = rl;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = P), de();
	} else e !== null && ro(e, t);
}
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var pf = x | S, mf = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = N ? P : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	local_pending_count = 0;
	#l = [];
	effect_pending = null;
	effect_pending_subscriber = null;
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = rl;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = rl.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = is(() => {
			if (N) {
				let e = me(this.#t);
				if (de(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, pf), N && (this.#e = P);
	}
	#u() {
		var e = N;
		try {
			this.#a = os(() => this.#r(this.#e));
		} catch (t) {
			e && se(!0), this.error(t);
		}
	}
	#d(e) {
		let t = md(() => this.#n.failed), { reset: n, invoke_onerror: r } = this.#f(e);
		rt(r), t && (this.#s = os(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0, n && function(e) {
				throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
			}(), this.#s !== null && ps(this.#s, () => {
				this.#s = null;
			}), this.#h(() => {
				this.#m();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#p()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					mo(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (v | b)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = os(() => {
				this.#r(this.#e);
			}), fr.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = rl, n = _c, r = ct;
		il(this.#i), nl(this.#i), lt(this.#i.ctx);
		try {
			return fr.ensure().with_view(e);
		} finally {
			il(t), nl(n), lt(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		this.is_pending = !1, this.#o && ps(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (ro(this.#e, this.#c), null);
	}
	queue_effects(e) {
		for (let t of this.#l) ot(t, h), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function q(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[ne] ??= ao(e)) && (e[ne] = n, e.nodeValue = `${n}`);
}
function hf(e, t) {
	return function(e, t) {
		var n = ce;
		le(!1);
		try {
			return gf(e, t);
		} finally {
			le(n);
		}
	}(e, t);
}
function gf(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = function(e) {
		fr.ensure();
		let t = ho(64 | S, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? ps(t, () => {
				ds(t), n(void 0);
			}) : (ds(t), n(void 0));
		});
	}(() => {
		var o = n ?? no(t, oa());
		new mf(o, { pending: () => {} }, (t) => {
			ut({});
			var n = ct;
			if (a && (n.c = a), i && (r.$$events = i), N && lf(t, null), l = e(t, r) || ft(), N && (rl.nodes.end = P, P === null || ga(P) !== 8 || ao(P) !== "]")) throw oe(), ae;
			dt();
		}, s);
		var u = c ? null : function(e) {
			var t = /* @__PURE__ */ new Set(), n = (n) => {
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					if (rc !== null && i === "reset") for (let t of [e, Node.prototype.getRootNode.call(e)]) Node.prototype.addEventListener.call(t, i, rc, !0);
					else if (!t.has(i)) {
						t.add(i);
						var a = gd(i);
						for (let t of [e, document]) {
							var o = rf.get(t);
							o === void 0 && (o = /* @__PURE__ */ new Map(), rf.set(t, o));
							var s = o.get(i);
							s === void 0 ? (Node.prototype.addEventListener.call(t, i, sf, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
						}
					}
				}
			};
			return n(e7(tc)), nc.add(n), () => {
				for (var r of t) for (let t of [e, document]) {
					var i = rf.get(t), a = i.get(r);
					--a == 0 ? (Node.prototype.removeEventListener.call(t, r, sf), i.delete(r), i.size === 0 && rf.delete(t)) : i.set(r, a);
				}
				nc.delete(n);
			};
		}(t);
		return () => {
			if (u?.(), o !== n) {
				var e = to(o);
				e && function(e, t) {
					return e.removeChild(t);
				}(e, o);
			}
		};
	});
	return _f.set(l, u), l;
}
var _f = /* @__PURE__ */ new WeakMap();
function ep(e, t) {
	let n = _f.get(e);
	return n ? (_f.delete(e), n(t)) : Promise.resolve();
}
// node_modules/svelte/src/internal/client/dom/blocks/branches.js
var tp = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	#o = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = mt;
	}
	#s(e, t) {
		if (this.#e.has(t)) {
			if (e && t.is_skipped(e)) ot(e, h), this.#c(t);
			else {
				var n = this.#e.get(t), r = this.#t.get(n);
				if (r) hs(r), this.#r.delete(n);
				else {
					var i = this.#n.get(n);
					i && (this.#t.set(n, i.effect), this.#n.delete(n), io(eo(i.fragment)), ro(this.anchor, i.fragment), r = i.effect, r.f &= ~C, hs(r));
				}
				this.#c(t);
				for (let [e, t] of this.#t) {
					if (e === n || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var n = fa();
							_s(t, n), t.f |= C, hs(t), no(n, oa()), this.#n.set(e, {
								effect: t,
								fragment: n
							});
						} else ds(t);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !r ? (this.#r.add(e), ps(t, i, !1)) : i();
				}
			}
		}
	}
	#c = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (ds(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = cn, r = ua();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = fa(), a = oa();
				no(i, a);
				var o = os(() => t(a));
				o.f |= C, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, os(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), N && (this.anchor = P), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			this.#o ??= this.#s.bind(this, rl), n.oncommit(this.#o), n.ondiscard(this.#c);
		} else if (this.#s(null, n), n !== null && n.has_skipped_branches) {
			var s = this.#t.get(e);
			s !== void 0 && n.unskip_effect(s);
		}
	}
};
// node_modules/svelte/src/internal/client/dom/blocks/if.js
function J(e, t, n = !1) {
	var r;
	N && (r = P, de());
	var i = new tp(e);
	function a(e, t) {
		if (N) {
			var n = me(r);
			if (e !== parseInt(n.substring(1))) {
				var a = pe();
				ue(a), i.anchor = a, se(!1), i.ensure(e, t), se(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	is(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? x : 0);
}
// node_modules/svelte/src/internal/client/dom/blocks/key.js
var np = Symbol("NaN");
// node_modules/svelte/src/internal/shared/attributes.js
function rp(e) {
	return typeof e == "object" ? function(e) {
		var t = [], n = /* @__PURE__ */ new Map();
		function r(e) {
			var r = t.length;
			if (t.push(e), !ip.test(e)) {
				var i = n.get(e);
				i ? i.push(r) : n.set(e, [r]);
			}
		}
		function i() {
			for (t.pop(); t[t.length - 1] === "";) t.pop();
		}
		function a(e) {
			if (e) {
				if (typeof e == "string" || typeof e == "number") {
					t.length && r(" ");
					for (var o of ("" + e).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || []) r(o);
				} else if (ie(e)) for (var s = 0; s < e.length; s++) a(e[s]);
				else if (typeof e == "object") for (var c in e) {
					var l = e[c];
					if (l && c) a(c);
					else if (l === !1) for (var u of c.split(ip)) {
						var d = n.get(u);
						if (d) {
							n.delete(u);
							for (var f of d) f < t.length - 2 ? t[f] = t[f + 1] = "" : (i(), i());
						}
					}
				}
			}
		}
		return a(e), t.join("");
	}(e) : e ?? "";
}
var ip = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function ap(e, t) {
	for (var n = 0; (n = e.indexOf(t, n)) >= 0;) {
		var r = n + t.length;
		if ((n === 0 || ip.test(e[n - 1])) && (r === e.length || ip.test(e[r]))) {
			if (r === e.length) return e.substring(0, n - 1);
			e = e.substring(0, n) + e.substring(r + 1);
		} else n = r;
	}
	return e;
}
function op(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function sp(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function cp(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function lp(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? cp(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= C, _s(a, fa()), hs(a), a !== e.effect.last && (em(e, a.prev, a.next), em(e, e.effect.last, a), em(e, a, null))) : ds(t[i], n);
	}
}
function up(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var dp = /* @__PURE__ */ new WeakMap(), fp = {};
function pp() {
	var e = dp.get(mt ?? fp);
	if (e) return e;
	var t = oa();
	return dp.set(mt ?? fp, t), t;
}
function mp(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = N ? ue(/* @__PURE__ */ sa(c)) : no(c, oa());
	}
	N && de();
	var l = null, u = /* @__PURE__ */ _t(() => {
		var e = n();
		return ie(e) ? e : e == null ? [] : e7(e);
	}), d = /* @__PURE__ */ new Map(), f = 0;
	function p(e) {
		if (!(g.effect.f & 16384)) {
			if (g.pending.delete(e), f === 1) return;
			var n = W(u);
			g.fallback = l, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = hp(e.effect.first), l, u = null, d, f = [], p = [], m, h, g, _;
				if (a) for (_ = 0; _ < o; _ += 1) m = t[_], h = i(m, _), (g = s.get(h).e).f & 268435456 || (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
				for (_ = 0; _ < o; _ += 1) {
					if (m = t[_], h = i(m, _), g = s.get(h).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(g), t.done.delete(g);
					if (g.f & 8192 && (hs(g), a && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), g.f & 268435456) {
						if (g.f ^= C, a && g.nodes?.a?.unfix(), g === c) _p(g, null, n), hs(g);
						else {
							var v = u ? u.next : c;
							g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), em(e, u, g), em(e, g, v), _p(g, v, n), hs(g), u = g, f = [], p = [], c = hp(u.next);
							continue;
						}
					}
					if (g !== c) {
						if (l !== void 0 && l.has(g)) {
							if (f.length < p.length) {
								var y = p[0], b;
								u = y.prev;
								var x = f[0], S = f[f.length - 1];
								for (b = 0; b < f.length; b += 1) _p(f[b], y, n);
								for (b = 0; b < p.length; b += 1) l.delete(p[b]);
								em(e, x.prev, S.next), em(e, u, x), em(e, S, y), c = y, u = S, --_, f = [], p = [];
							} else l.delete(g), _p(g, c, n), em(e, g.prev, g.next), em(e, g, u === null ? e.effect.first : u.next), em(e, u, g), u = g;
							continue;
						}
						for (f = [], p = []; c !== null && c !== g;) (l ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = hp(c.next);
						if (c === null) continue;
					}
					g.f & 268435456 || f.push(g), u = g, c = hp(g.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (lp(e, e7(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var w = [];
					if (l !== void 0) for (g of l) g.f & 8192 || w.push(g);
					for (; c !== null;) !(c.f & 268443648) && c !== e.fallback && w.push(c), c = hp(c.next);
					var T = w.length;
					if (T > 0) {
						var E = r & 4 && o === 0 ? n : null;
						if (a) {
							for (_ = 0; _ < T; _ += 1) {
								var D = w[_].nodes?.a;
								D?.measure(), D?.capture_size();
							}
							for (_ = 0; _ < T; _ += 1) w[_].nodes?.a?.set_position();
							for (_ = 0; _ < T; _ += 1) w[_].nodes?.a?.set_transform();
						}
						(
						// node_modules/svelte/src/internal/client/dom/blocks/each.js
						function(e, t, n) {
							for (var r = [], i = t.length, a, o = 0; o < i; o++) {
								let n = t[o];
								ps(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											lp(e, e7(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
										}
									} else r.push(n);
								}, !1);
							}
							if (r.length === i) {
								var s = n !== null && e.pending.size === 0;
								if (s) {
									var c = n, l = to(c);
									la(l), no(l, c), e.items.clear();
								}
								lp(e, t, !s);
							} else {
								a = {
									pending: new Set(t),
									done: new Set(r)
								};
								for (let e of r) a.pending.delete(e);
								(e.outrogroups ??= /* @__PURE__ */ new Set()).add(a);
							}
						})(e, w, E);
					}
				}
				a && rt(() => {
					if (d !== void 0) for (g of d) g.nodes?.a?.apply();
				});
			}(g, n, o, t, r), l !== null && (n.length === 0 ? l.f & 268435456 ? (l.f ^= C, _p(l, null, o)) : hs(l) : ps(l, () => {
				l = null;
			})), h();
		}
	}
	function m(e) {
		g.pending.delete(e), g.effect.f & 16384 || h();
	}
	function h() {
		for (var e, t = g.effect.last; t !== null;) {
			var n = t.prev;
			if (t.f & 32 && t !== l) {
				if (!(t.f & 268435456)) break;
				!(e ??= cp(g)).has(t) && !up(g, t) && ds(t);
			}
			t = n;
		}
	}
	var g = {
		effect: is(() => {
			var e = ++f === 1, c = W(u), h = c.length;
			let g = !1;
			N && me(o) === "[!" != (h === 0) && (o = pe(), ue(o), se(!1), g = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = cn, y = ua() || !1, b = 0; b < h; b += 1) {
				N && ga(P) === 8 && ao(P) === "]" && (o = P, g = !0, se(!1));
				var x = c[b], S = r(x, b), w = e ? null : s.get(S);
				w ? (w.v && fi(w.v, x), w.i && fi(w.i, b), y && v.unskip_effect(w.e)) : (w = gp(s, e ? o : pp(), x, S, b, i, t, n), e || (w.e.f |= C), y && v.unskip_new_effect(w.e), s.set(S, w)), _.add(S);
			}
			if (h === 0 && a && !l && (e ? l = os(() => a(o)) : (l = os(() => a(pp())), l.f |= C, y && v.unskip_new_effect(l))), y && l !== null && (h === 0 ? v.unskip_effect(l) : v.skip_effect(l)), h > _.size && function(e) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}({
				a: "",
				b: "",
				value: ""
			}), N && h > 0 && ue(pe()), !e || y) {
				if (d.set(v, _), y) {
					if (s.size !== _.size) for (let [e, t] of s) _.has(e) || v.skip_effect(t.e);
					v.oncommit(p), v.ondiscard(m);
				} else if (p(v), v !== null && v.has_skipped_branches) {
					for (let e of _) {
						var T = s.get(e);
						T !== void 0 && v.unskip_effect(T.e);
					}
					h === 0 && l !== null && v.unskip_effect(l);
				}
			}
			g && se(!0), W(u);
		}),
		flags: t,
		items: s,
		pending: d,
		outrogroups: null,
		fallback: l
	};
	N && (o = P);
}
function hp(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function gp(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? ci(n) : /* @__PURE__ */ li(n, !1, !1) : null, l = o & 2 ? ci(i) : null;
	return {
		v: c,
		i: l,
		e: os(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function _p(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 268435456) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ ca(r);
		if (ro(a, r), r === i) return;
		r = o;
	}
}
function em(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/svelte/src/internal/client/dom/css.js
function tm(e, t) {
	ns(() => {
		e = rl?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = da("style");
			e.id = t.hash, e.textContent = t.code, no(r, e);
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/class.js
function Y(e, t, n, r, i, a) {
	var o = e[te];
	if (N || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) for (var i of Object.keys(n)) n[i] ? r = r ? r + " " + i : i : r.length && (r = ap(r, i));
			return r === "" ? null : r;
		}(n, r, a);
		N && s === oo(e, "class") || (s == null ? so(e, "class") : t ? e.className = s : ma(e, "class", s)), e[te] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && fo(e, c, l);
	}
	return a;
}
// node_modules/svelte/src/internal/client/dom/elements/style.js
function nm(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? uo(e, i) : lo(e, i, a, r));
	}
}
function rm(e, t, n, r) {
	var i = e[j];
	if (N || i !== t) {
		var a = function(e, t) {
			if (t) {
				var n = "", r, i;
				if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
					e = String(e).trim();
					var a = !1, o = 0, s = [];
					r && s.push(...Object.keys(r).map(sp)), i && s.push(...Object.keys(i).map(sp));
					var c = 0, l = "", u = null;
					let t = e.length;
					for (var d = 0; d <= t; d++) {
						var f = e[d];
						if (a) a === f && (a = !1);
						else if (f === "/" && e[d + 1] === "*") {
							var p = e.indexOf("*/", d + 2);
							if (p === -1) break;
							l += e.slice(c, d), d = p + 1, c = d + 1;
						} else f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" ? o-- : o === 0 && (f === ":" && u === null ? u = sp((l + e.slice(c, d)).trim()) : (f === ";" || d === t) && (u !== null && !s.includes(u) && (l += e.slice(c, d), n += " " + l.trim() + ";"), c = d + 1, l = "", u = null));
					}
				}
				return r && (n += op(r)), i && (n += op(i, !0)), (n = n.trim()) === "" ? null : n;
			}
			return e == null ? null : String(e);
		}(t, r);
		N && a === oo(e, "style") || (a == null ? so(e, "style") : function(e, t) {
			e.style.cssText = t;
		}(e, a)), e[j] = t;
	} else r && (Array.isArray(r) ? (nm(e, n?.[0], r[0]), nm(e, n?.[1], r[1], "important")) : nm(e, n, r));
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function im(e, t) {
	t ? co(e, "selected") || ma(e, "selected", "") : so(e, "selected");
}
function am(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!ie(t)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var r of e.options) r.selected = dc(t, cm(r));
	} else {
		for (r of e.options) if (ea(cm(r), t)) {
			e.size > 1 && !r.selected ? e.selectedIndex = r.index : r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function om(e) {
	var t = new MutationObserver((t) => {
		t.every(lm) || ("__defaultValue" in e && function(e, t) {
			var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
			if (!r || ie(i)) {
				e.selectedIndex;
				for (var a of e.options) {
					var o = cm(a);
					im(a, r ? dc(i, o) : ea(o, n));
				}
			}
		}(e, !1), "__value" in e && am(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), go(() => {
		t.disconnect();
	});
}
function sm(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	uc(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), cm);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && cm(o);
		}
		n(a), e.__value = a, cn !== null && r.add(cn);
	}), ns(() => {
		var a = t();
		if (e === document.activeElement && r.has(_n)) {
			if (e.multiple && ie(a)) for (let e = 0; e < a.length; e++) a[e];
		} else {
			if (am(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = cm(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function cm(e) {
	return "__value" in e ? e.__value : e.value;
}
function lm(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/svelte/src/internal/client/dom/elements/attributes.js
var um = Symbol("is custom element"), dm = Symbol("is html"), fm = e ? "link" : "LINK";
function X(e) {
	if (N) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, co(e, "value")) {
					var n = e.value, r = /^(email|number|password|search|tel|text|url)$/.test(e.type);
					r && (e.value = n), Q(e, "value", null), r || (e.value = n);
				}
				if (co(e, "checked")) {
					var i = e.checked;
					Q(e, "checked", null), e.checked = i;
				}
			}
		};
		e[re] = n, rt(n), sc();
	}
}
function Z(e, t, n) {
	var r = hm(e);
	t in r && r[t] === n || (r[t] = n, e[t] = n);
}
function pm(e, t) {
	var n = hm(e);
	n.value === (n.value = t ?? void 0) || mt == null && typeof t == "string" && e.value === t || function(e, t) {
		t == null && typeof e.value == "number" ? e.removeAttribute("value") : e.value = t ?? "";
	}(e, t);
}
function mm(e, t) {
	var n = hm(e);
	n.checked !== (n.checked = t ?? void 0) && (e.checked = t);
}
function Q(e, t, n, r) {
	var i = hm(e);
	if (!(N && (i[t] = oo(e, t), t === "src" || t === "srcset" || t === "href" && _a(e) === fm))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? so(e, t) : typeof n != "string" && function(e) {
			var t = oo(e, "is"), n = t || _a(e), r = gm.get(n);
			if (r) return r;
			r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || gm.set(n, r);
			for (var i, a = e, s = Element.prototype; s !== a;) {
				for (var c in i = o(a)) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
				a = l(a);
			}
			return r;
		}(e).has(t) ? e[t] = n : (!N || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && ma(e, t, n));
	}
}
function hm(e) {
	return e[A] ??= {
		[um]: _a(e).includes("-"),
		[dm]: mt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var gm = /* @__PURE__ */ new Map();
// node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function $(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	uc(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = eh(e) ? th(a) : a, n(a), cn !== null && r.add(cn), await ud(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (N && e.defaultValue !== e.value || md(t) == null && e.value) && (n(eh(e) ? th(e.value) : e.value), cn !== null && r.add(cn)), rs(() => {
		var n = t();
		e === document.activeElement && r.has(_n) || eh(e) && n === th(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function _m(e, t, n = t) {
	uc(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (N && e.defaultChecked !== e.checked || md(t) == null) && n(e.checked), rs(() => {
		e.checked = !!t();
	});
}
function eh(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function th(e) {
	return e === "" ? null : +e;
}
// node_modules/svelte/src/internal/client/reactivity/store.js
var nh = !1;
// node_modules/svelte/src/internal/client/reactivity/props.js
function rh(e, t, n, r) {
	var i = !!(n & 8), o = !!(n & 16), s = r, c = !0, l = void 0, u = () => o ? (l ??= /* @__PURE__ */ gt(r), W(l)) : (c && (c = !1, s = o ? md(r) : r), s);
	let d;
	if (i) {
		var f = O in e || ee in e;
		d = a(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = function(e) {
		var t = nh;
		try {
			return nh = !1, [e(), nh];
		} finally {
			nh = t;
		}
	}(() => e[t]) : p = e[t], p === void 0 && r !== void 0 && (p = u(), d && (function(e) {
		throw Error("https://svelte.dev/e/props_invalid_value");
	}({ key: t }), d(p)));
	var h = () => {
		var n = e[t];
		return n === void 0 ? u() : (c = !0, n);
	};
	if (!(n & 4)) return h;
	if (d) {
		var g = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!t || g || m) && d(t ? h() : e), e) : h();
		});
	}
	var _ = (n & 1 ? gt : _t)(h);
	i && W(_);
	var v = rl;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? W(_) : i ? gi(e) : e;
			return R(_, n), s !== void 0 && (s = n), e;
		}
		return v.f & 16384 ? _.v : W(_);
	});
}
// node_modules/svelte/src/index-client.js
function ih(e) {
	ct === null && (
	// node_modules/svelte/src/internal/shared/errors.js
	function(e) {
		throw Error("https://svelte.dev/e/lifecycle_outside_component");
	})({ name: "onMount" }), _o(() => {
		let t = md(e);
		if (typeof t == "function") return t;
	});
}
// node_modules/svelte/src/internal/disclose-version.js
(function() {
	if (ta === void 0) {
		ta = window, na = document;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		ra = a(t, "firstChild").get, ia = a(t, "nextSibling").get, u(e) && (e[te] = void 0, e[A] = null, e[j] = void 0, e.__e = void 0), u(n) && (n[ne] = void 0);
	}
})(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// src/lib/payloads.ts
function ah(e) {
	return e.split(/\r?\n|,/).map((e) => e.trim()).filter((e) => e.length > 0);
}
function oh(e, t, n) {
	let r = String(e ?? "").trim();
	if (r.length === 0) return;
	let i = Number(r);
	if (!Number.isInteger(i) || i < 1 || n !== void 0 && i > n) throw Error(n === void 0 ? `${t} must be a positive integer.` : `${t} must be an integer between 1 and ${n}.`);
	return i;
}
function sh(e) {
	let t = e.baseReportPath.trim(), n = e.tunedReportPath.trim();
	if (!t || !n) throw Error("Both base and tuned evaluation report paths are required.");
	let r = oh(e.minSliceCount, "Min slice count");
	return {
		base_report_path: t,
		tuned_report_path: n,
		...r === void 0 ? {} : { min_slice_count: r }
	};
}
// src/lib/api.ts
async function ch(e, t, n = {}, r) {
	return await e.network.json(`tools/${t}`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(n),
		signal: r
	});
}
function lh(e) {
	throw Error(`Unhandled JobPhase: ${String(e)}`);
}
function uh(e) {
	switch (e) {
		case "planned": return "Planned";
		case "running_sft": return "Running SFT";
		case "running_dpo": return "Running DPO";
		case "exporting_gguf": return "Exporting GGUF";
		case "evaluating_gate": return "Evaluating Gate";
		case "succeeded": return "Succeeded";
		case "preempted": return "Preempted";
		case "cancelled": return "Cancelled";
		case "rejected_by_gate": return "Rejected by Gate";
		case "failed": return "Failed";
		default: return lh(e);
	}
}
function dh(e) {
	switch (e) {
		case "succeeded": return "good";
		case "running_sft":
		case "running_dpo":
		case "exporting_gguf":
		case "evaluating_gate":
		case "preempted": return "warn";
		case "failed":
		case "cancelled":
		case "rejected_by_gate": return "bad";
		case "planned": return "neutral";
		default: return lh(e);
	}
}
function fh(e) {
	return e === "planned" || e === "preempted";
}
function ph(e) {
	return e === "planned" || e === "preempted" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
}
function mh(e) {
	return e === "succeeded";
}
function hh(e) {
	return e === "planned" || e === "preempted" || e === "succeeded" || e === "cancelled" || e === "rejected_by_gate" || e === "failed";
}
function gh(e) {
	return e.recipe ? e.recipe : e.train_dpo_path ? "sft-dpo-lora" : "sft-lora";
}
function _h(e) {
	if (!e?.total || e.total <= 0) return null;
	let t = e.completed ?? 0;
	return Math.min(100, Math.max(0, Math.round(t / e.total * 100)));
}
function eg(e) {
	let t = e.observation_state;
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
function tg(e) {
	if (e == null || !Number.isFinite(e) || e < 0) return "—";
	if (e < 1024) return `${e} B`;
	let t = [
		"KiB",
		"MiB",
		"GiB",
		"TiB"
	], n = e / 1024, r = 0;
	for (; n >= 1024 && r < t.length - 1;) n /= 1024, r += 1;
	return `${n >= 10 ? n.toFixed(1) : n.toFixed(2)} ${t[r]}`;
}
function ng(e) {
	return e == null || !Number.isFinite(e) || e < 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} GiB` : `${Math.round(e)} MiB`;
}
function rg(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = /* @__PURE__ */ new Date(e * 1e3);
	return Number.isNaN(t.getTime()) ? "—" : t.toISOString().replace("T", " ").slice(0, 16) + "Z";
}
function ig(e, t = "") {
	return Number.isFinite(e) ? `${e > 0 ? "+" : ""}${e.toFixed(1)}${t}` : "—";
}
function ag(e) {
	return e instanceof Error ? e.message : String(e);
}
// src/lib/profiles.ts
var og = [
	"Qwen/Qwen3-4B",
	"Qwen/Qwen3-1.7B",
	"Qwen/Qwen3-8B",
	"Qwen/Qwen2.5-3B-Instruct",
	"meta-llama/Llama-3.2-3B-Instruct"
], sg = [
	"Q4_K_M",
	"Q5_K_M",
	"Q6_K",
	"Q8_0",
	"BF16"
], cg = [
	{
		id: "edge",
		label: "Edge / 8 GB GPU",
		hardware_hint: "Jetson Orin Nano & 8–12 GB CUDA",
		builtin: !0,
		base_model: "Qwen/Qwen3-4B",
		recipe: "sft-dpo-lora",
		secret_policy: "redact",
		recover_verified_drafts: !0,
		min_examples: 10,
		max_seq_len: 2048,
		lora_r: 16,
		lora_alpha: 32,
		checkpoint_interval_steps: 25,
		max_wall_secs: 3600,
		quant_type: "Q4_K_M",
		export_gguf: !0
	},
	{
		id: "workstation",
		label: "Workstation / 16+ GB GPU",
		hardware_hint: "Desktop & server CUDA GPUs (16+ GiB VRAM)",
		builtin: !0,
		base_model: "Qwen/Qwen3-4B",
		recipe: "sft-dpo-lora",
		secret_policy: "redact",
		recover_verified_drafts: !0,
		min_examples: 10,
		max_seq_len: 2048,
		lora_r: 16,
		lora_alpha: 32,
		checkpoint_interval_steps: 50,
		max_wall_secs: 7200,
		quant_type: "Q4_K_M",
		export_gguf: !0
	},
	{
		id: "apple-silicon",
		label: "Apple Silicon (MLX)",
		hardware_hint: "macOS arm64 unified memory",
		builtin: !0,
		base_model: "Qwen/Qwen3-4B",
		recipe: "sft-lora",
		secret_policy: "redact",
		recover_verified_drafts: !0,
		min_examples: 10,
		max_seq_len: 2048,
		lora_r: 16,
		lora_alpha: 32,
		checkpoint_interval_steps: 25,
		max_wall_secs: 3600,
		quant_type: "Q4_K_M",
		export_gguf: !0
	}
];
function lg(e, t) {
	return e.find((e) => e.id === t) ?? cg.find((e) => e.id === t) ?? e[0] ?? cg[0];
}
function ug(e) {
	if (!e.builtin) return !1;
	let t = cg.find((t) => t.id === e.id);
	return t ? e.label !== t.label || e.hardware_hint !== t.hardware_hint || e.base_model !== t.base_model || e.recipe !== t.recipe || e.secret_policy !== t.secret_policy || e.recover_verified_drafts !== t.recover_verified_drafts || e.min_examples !== t.min_examples || e.max_seq_len !== t.max_seq_len || e.lora_r !== t.lora_r || e.lora_alpha !== t.lora_alpha || e.checkpoint_interval_steps !== t.checkpoint_interval_steps || e.max_wall_secs !== t.max_wall_secs || e.export_gguf !== t.export_gguf || e.quant_type !== t.quant_type : !1;
}
function dg(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = Math.round(e / 60), n = Math.floor(t / 60), r = t % 60;
	return n === 0 ? `${t}m` : r === 0 ? `${n}h` : `${n}h ${r}m`;
}
function fg(e) {
	if (!e) return {
		profile: "edge",
		reason: "Safe default for 8–12 GB GPUs until hardware probe completes."
	};
	if (e?.os === "macos" && e?.arch === "aarch64") return {
		profile: "apple-silicon",
		reason: "Apple Silicon detected — selects MLX SFT-only recipe automatically."
	};
	if (e.jetson_tegra) return {
		profile: "edge",
		reason: "NVIDIA Jetson detected — bounded 1h wall limit and Q4_K_M export."
	};
	let t = e.gpus.reduce((e, t) => Math.max(e, t.vram_total_mib ?? 0), 0);
	return t >= 16e3 ? {
		profile: "workstation",
		reason: `Detected ${Math.round(t / 1024)} GiB GPU — 2h wall cap and full SFT+DPO.`
	} : {
		profile: "edge",
		reason: "Conservative 8–12 GB GPU defaults with 1h wall cap and Q4_K_M export."
	};
}
var pg = "mesh-distill.ui-mode";
function mg(e) {
	if (!e) return "—";
	let t = e.split(/[\\/]/).filter(Boolean);
	return t[t.length - 1] ?? e;
}
// src/lib/theme.ts
function hg(e) {
	let t = e.tokens, n = {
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
	return Object.entries(n).map(([e, t]) => `${e}: ${t}`).join("; ");
}
// src/components/CaptureAndPlanTab.svelte
var gg = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Benchmark tasks JSONL path <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), _g = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), e_ = /* @__PURE__ */ n("<div class=\"span-2 svelte-17jdxoj\"><dt class=\"svelte-17jdxoj\">Time range</dt> <dd class=\"svelte-17jdxoj\"> </dd></div>"), t_ = /* @__PURE__ */ n("<dl class=\"inspect-grid svelte-17jdxoj\"><div><dt class=\"svelte-17jdxoj\">Lines (valid / total)</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Synthesized / Multi-draft</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Turns with secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-17jdxoj\">File size</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <!></dl>"), n_ = /* @__PURE__ */ n("<option></option>"), r_ = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">DPO JSONL path <input class=\"svelte-17jdxoj\"/></label>"), i_ = /* @__PURE__ */ n("<div class=\"two-col svelte-17jdxoj\"><section class=\"panel svelte-17jdxoj\" aria-label=\"Inspect and prepare captures\"><h3 class=\"svelte-17jdxoj\">Inspect &amp; Prepare Captures</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Verification mode <select class=\"svelte-17jdxoj\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <!> <div class=\"field-row svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Dataset output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Secret policy <select class=\"svelte-17jdxoj\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn svelte-17jdxoj\">Inspect</button> <button type=\"button\" class=\"btn primary svelte-17jdxoj\">Prepare Dataset</button></div> <!></div></section> <section class=\"panel svelte-17jdxoj\" aria-label=\"Plan new distillation job\"><h3 class=\"svelte-17jdxoj\">Plan New Distillation Job</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Base model <input list=\"md-plan-models\" class=\"svelte-17jdxoj\"/></label> <datalist id=\"md-plan-models\"></datalist> <label class=\"svelte-17jdxoj\">Recipe <select class=\"svelte-17jdxoj\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class=\"svelte-17jdxoj\">SFT JSONL path <input class=\"svelte-17jdxoj\"/></label> <!> <label class=\"svelte-17jdxoj\">Output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Export &amp; quantize GGUF after training</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn primary svelte-17jdxoj\">Plan Job</button></div></div></section></div>"), a_ = {
	hash: "svelte-17jdxoj",
	code: ".two-col.svelte-17jdxoj {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-17jdxoj {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-17jdxoj h3:where(.svelte-17jdxoj) {font-size:1rem;margin:0;}.form.svelte-17jdxoj {display:grid;gap:10px;}.field-row.svelte-17jdxoj {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}.form.svelte-17jdxoj label:where(.svelte-17jdxoj) {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.form.svelte-17jdxoj label.chk:where(.svelte-17jdxoj) {align-items:center;display:flex;gap:8px;}input.svelte-17jdxoj,\n  select.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-17jdxoj:focus-visible,\n  select.svelte-17jdxoj:focus-visible,\n  .btn.svelte-17jdxoj:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-17jdxoj {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-17jdxoj {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-17jdxoj:disabled {cursor:not-allowed;opacity:0.5;}.inspect-grid.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(2, minmax(0, 1fr));margin:2px 0 0;padding:10px 12px;}.inspect-grid.svelte-17jdxoj dt:where(.svelte-17jdxoj) {color:var(--md-muted);font-size:0.78rem;}.inspect-grid.svelte-17jdxoj dd:where(.svelte-17jdxoj) {font-size:0.85rem;font-weight:600;margin:2px 0 0;}.span-2.svelte-17jdxoj {grid-column:1 / -1;}.warn-text.svelte-17jdxoj {color:var(--md-warn);}"
};
ic(["click"]);
// src/components/CaptureHygienePanel.svelte
var o_ = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-5504rd\"> </button>"), s_ = /* @__PURE__ */ n("<div class=\"chip-bar svelte-5504rd\" aria-label=\"Detected capture files for hygiene\"><span class=\"chip-label svelte-5504rd\">Detected:</span> <!></div>"), c_ = /* @__PURE__ */ n("<div class=\"span-2 svelte-5504rd\"><dt class=\"svelte-5504rd\">Timestamp Range</dt> <dd class=\"svelte-5504rd\"> </dd></div>"), l_ = /* @__PURE__ */ n("<span class=\"pill good svelte-5504rd\">Synthesized</span>"), u_ = /* @__PURE__ */ n("<span class=\"pill svelte-5504rd\"> </span>"), d_ = /* @__PURE__ */ n("<span class=\"pill warn svelte-5504rd\">Secret redacted</span>"), f_ = /* @__PURE__ */ n("<p class=\"sample-line svelte-5504rd\"><strong class=\"svelte-5504rd\">Prompt:</strong> </p>"), p_ = /* @__PURE__ */ n("<p class=\"sample-line svelte-5504rd\"><strong class=\"svelte-5504rd\">Response:</strong> </p>"), m_ = /* @__PURE__ */ n("<article class=\"sample-item svelte-5504rd\"><div class=\"sample-meta svelte-5504rd\"><code> </code> <!> <!> <!></div> <!> <!></article>"), h_ = /* @__PURE__ */ n("<div class=\"subcard svelte-5504rd\" aria-label=\"Sample captured turns\"><div class=\"panel-hdr svelte-5504rd\"><h4 class=\"svelte-5504rd\">Sample Captured Turns (Redacted)</h4> <span class=\"muted svelte-5504rd\"> </span></div> <div class=\"sample-list svelte-5504rd\"></div></div>"), g_ = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-5504rd\"><div><dt class=\"svelte-5504rd\">Valid / Total Lines</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Synthesized / Multi-Draft</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Turns With Secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-5504rd\">File Size</dt> <dd class=\"svelte-5504rd\"> </dd></div> <!></dl> <!>", 1), __ = /* @__PURE__ */ n("<div class=\"subcard svelte-5504rd\" aria-label=\"Capture prune result\"><div class=\"panel-hdr svelte-5504rd\"><h4 class=\"svelte-5504rd\">Prune Summary</h4> <span> </span></div> <dl class=\"metric-grid svelte-5504rd\"><div><dt class=\"svelte-5504rd\">Before → Kept</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Removed (Age)</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Removed (Secrets)</dt> <dd class=\"svelte-5504rd\"> </dd></div></dl></div>"), e1 = /* @__PURE__ */ n("<section class=\"panel svelte-5504rd\" aria-label=\"Capture inspection and retention pruning\"><h3 class=\"svelte-5504rd\">Capture Inspection &amp; Pruning</h3> <p class=\"muted svelte-5504rd\">Inspect MoA capture logs for secret hits and draft density, then atomically prune old or\n    secret-bearing turns (always preview with Dry-Run first).</p> <div class=\"form svelte-5504rd\"><label class=\"svelte-5504rd\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-5504rd\"/></label> <!> <div class=\"field-row svelte-5504rd\"><label class=\"svelte-5504rd\">Max age in days (optional) <input type=\"number\" min=\"1\" placeholder=\"30\" class=\"svelte-5504rd\"/></label></div> <label class=\"chk svelte-5504rd\"><input type=\"checkbox\" class=\"svelte-5504rd\"/> <span>Drop turns matching credential/secret patterns</span></label> <label class=\"chk svelte-5504rd\"><input type=\"checkbox\" class=\"svelte-5504rd\"/> <span>Also treat email addresses as sensitive</span></label> <div class=\"row-actions svelte-5504rd\"><button type=\"button\" class=\"btn svelte-5504rd\">Inspect File</button> <button type=\"button\" class=\"btn svelte-5504rd\">Preview Prune (Dry-Run)</button> <button type=\"button\" class=\"btn primary svelte-5504rd\">Apply Prune</button></div></div> <!> <!></section>"), t1 = {
	hash: "svelte-5504rd",
	code: ".panel.svelte-5504rd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-5504rd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.panel.svelte-5504rd h3:where(.svelte-5504rd),\n  .subcard.svelte-5504rd h4:where(.svelte-5504rd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-5504rd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-5504rd {display:grid;gap:10px;}.field-row.svelte-5504rd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-5504rd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-5504rd {align-items:center;display:flex;gap:8px;}input.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-5504rd:focus-visible,\n  .btn.svelte-5504rd:focus-visible,\n  .chip.svelte-5504rd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-5504rd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-5504rd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-5504rd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-5504rd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-5504rd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-5504rd {border-color:var(--md-warn);color:var(--md-warn);}.subcard.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.metric-grid.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-5504rd dt:where(.svelte-5504rd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-5504rd dd:where(.svelte-5504rd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-5504rd {grid-column:1 / -1;}.warn-text.svelte-5504rd {color:var(--md-warn);}.chip-bar.svelte-5504rd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-5504rd {color:var(--md-muted);font-size:0.78rem;}.chip.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}.sample-list.svelte-5504rd {display:grid;gap:8px;}.sample-item.svelte-5504rd {background:var(--md-panel-strong);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:4px;padding:8px 10px;}.sample-meta.svelte-5504rd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;font-size:0.78rem;}.sample-line.svelte-5504rd {color:var(--md-muted);font-size:0.85rem;margin:0;word-break:break-word;}.sample-line.svelte-5504rd strong:where(.svelte-5504rd) {color:var(--md-fg);font-weight:600;}"
};
ic(["click"]);
// src/components/DatasetIngestPanel.svelte
var n1 = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-1awknn6\"><div><dt class=\"svelte-1awknn6\">Kept Train / Val</dt> <dd class=\"svelte-1awknn6\"> </dd></div> <div><dt class=\"svelte-1awknn6\">Redacted / Dropped</dt> <dd class=\"svelte-1awknn6\"> </dd></div> <div><dt class=\"svelte-1awknn6\">Skipped Invalid</dt> <dd class=\"svelte-1awknn6\"> </dd></div> <div class=\"span-2 svelte-1awknn6\"><dt class=\"svelte-1awknn6\">train_sft.jsonl SHA-256</dt> <dd class=\"svelte-1awknn6\"><code> </code></dd></div></dl>"), r1 = /* @__PURE__ */ n("<section class=\"panel svelte-1awknn6\" aria-label=\"Ingest consented dataset\"><h3 class=\"svelte-1awknn6\">Ingest Consented External Dataset</h3> <p class=\"muted svelte-1awknn6\">Normalize consented <code>chat</code>, <code>tools</code>, <code>completions</code>, or <code>text</code> JSONL files into secret-scrubbed <code>train_sft.jsonl</code> with split\n    SHA-256 provenance.</p> <div class=\"form svelte-1awknn6\"><label class=\"svelte-1awknn6\">Input JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/consented-chat.jsonl\" class=\"svelte-1awknn6\"></textarea></label> <div class=\"field-row svelte-1awknn6\"><label class=\"svelte-1awknn6\">Output directory <input class=\"svelte-1awknn6\"/></label> <label class=\"svelte-1awknn6\">Input format <select class=\"svelte-1awknn6\"><option>auto (detect per line)</option><option>chat (messages[])</option><option>tools (messages[] + tools[])</option><option>completions (prompt + completion)</option><option>text (raw document)</option></select></label> <label class=\"svelte-1awknn6\">Secret policy <select class=\"svelte-1awknn6\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <div class=\"field-row svelte-1awknn6\"><label class=\"svelte-1awknn6\">Validation JSONL path (optional) <input placeholder=\"/path/to/val.jsonl\" class=\"svelte-1awknn6\"/></label> <label class=\"svelte-1awknn6\">Test JSONL path (optional, hashed only) <input placeholder=\"/path/to/test.jsonl\" class=\"svelte-1awknn6\"/></label></div> <label class=\"chk svelte-1awknn6\"><input type=\"checkbox\" class=\"svelte-1awknn6\"/> <span>Also scrub or drop email addresses</span></label> <div class=\"row-actions svelte-1awknn6\"><button type=\"button\" class=\"btn primary svelte-1awknn6\">Ingest Dataset</button></div></div> <!></section>"), i1 = {
	hash: "svelte-1awknn6",
	code: ".panel.svelte-1awknn6 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-1awknn6 h3:where(.svelte-1awknn6) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1awknn6 {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1awknn6 {display:grid;gap:10px;}.field-row.svelte-1awknn6 {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1awknn6 {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1awknn6 {align-items:center;display:flex;gap:8px;}input.svelte-1awknn6,\n  select.svelte-1awknn6,\n  textarea.svelte-1awknn6 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}textarea.svelte-1awknn6 {resize:vertical;}input.svelte-1awknn6:focus-visible,\n  select.svelte-1awknn6:focus-visible,\n  textarea.svelte-1awknn6:focus-visible,\n  .btn.svelte-1awknn6:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1awknn6 {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1awknn6 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1awknn6 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1awknn6:disabled {cursor:not-allowed;opacity:0.5;}.metric-grid.svelte-1awknn6 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1awknn6 dt:where(.svelte-1awknn6) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1awknn6 dd:where(.svelte-1awknn6) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-1awknn6 {grid-column:1 / -1;}"
};
ic(["click"]);
// src/components/HfModelSearch.svelte
var a1 = /* @__PURE__ */ n("<span class=\"pill warn svelte-16q2rif\">Gated</span>"), o1 = /* @__PURE__ */ n("<li class=\"hf-item svelte-16q2rif\"><div class=\"hf-meta svelte-16q2rif\"><code> </code> <span class=\"muted svelte-16q2rif\"> </span> <!></div> <button type=\"button\" class=\"btn sm svelte-16q2rif\">Use Model</button></li>"), s1 = /* @__PURE__ */ n("<ul class=\"hf-list svelte-16q2rif\"></ul>"), c1 = /* @__PURE__ */ n("<div class=\"hf-panel svelte-16q2rif\" aria-label=\"Hugging Face Hub model search\"><div class=\"hf-row svelte-16q2rif\"><input placeholder=\"Search Hugging Face models (e.g. Qwen3, Llama-3.2)…\" class=\"svelte-16q2rif\"/> <button type=\"button\" class=\"btn primary sm svelte-16q2rif\"> </button></div> <!></div>"), l1 = /* @__PURE__ */ n("<div class=\"hf-box svelte-16q2rif\"><button type=\"button\" class=\"btn sm svelte-16q2rif\"> </button> <!></div>"), u1 = {
	hash: "svelte-16q2rif",
	code: ".hf-box.svelte-16q2rif {display:grid;gap:8px;}.hf-panel.svelte-16q2rif {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:grid;gap:8px;padding:10px;}.hf-row.svelte-16q2rif {display:flex;flex-wrap:wrap;gap:8px;}input.svelte-16q2rif {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1 1 200px;font:inherit;font-size:0.85rem;min-width:0;padding:5px 9px;}input.svelte-16q2rif:focus-visible,\n  .btn.svelte-16q2rif:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.hf-list.svelte-16q2rif {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.hf-item.svelte-16q2rif {align-items:center;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;padding-top:6px;}.hf-meta.svelte-16q2rif {align-items:center;display:flex;flex-wrap:wrap;gap:8px;font-size:0.85rem;}.muted.svelte-16q2rif {color:var(--md-muted);font-size:0.78rem;}.btn.svelte-16q2rif {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;justify-self:start;padding:4px 10px;}.btn.primary.svelte-16q2rif {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-16q2rif:disabled {cursor:not-allowed;opacity:0.55;}.pill.warn.svelte-16q2rif {border:1px solid var(--md-warn);border-radius:999px;color:var(--md-warn);font-size:0.78rem;padding:1px 7px;}"
};
ic(["click", "keydown"]);
// src/components/ProfileEditorCard.svelte
var d1 = /* @__PURE__ */ n("<option></option>"), f1 = /* @__PURE__ */ n("<p class=\"val-err svelte-160n7ou\" role=\"alert\"> </p>"), p1 = /* @__PURE__ */ n("<div class=\"subcard svelte-160n7ou\" aria-label=\"Save hardware profile\"><div class=\"panel-hdr svelte-160n7ou\"><h4 class=\"svelte-160n7ou\">Save Hardware Profile</h4> <button type=\"button\" class=\"btn svelte-160n7ou\">Cancel</button></div> <p class=\"muted svelte-160n7ou\">Saves all profile parameters to <code>profiles.json</code> (shared by CLI <code>--profile</code> and Web UI).</p> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\">Profile ID (lowercase, digits, - or _) <input placeholder=\"rtx4090-8b\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Display name <input placeholder=\"RTX 4090 8B Nightly\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Hardware note (optional) <input placeholder=\"24 GiB CUDA workstation\" class=\"svelte-160n7ou\"/></label></div> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\">Base model <input list=\"md-profile-models\" placeholder=\"Qwen/Qwen3-4B\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Recipe <select class=\"svelte-160n7ou\"><option>sft-dpo-lora (SFT + Draft DPO)</option><option>sft-lora (SFT only)</option></select></label> <label class=\"svelte-160n7ou\">Secret policy <select class=\"svelte-160n7ou\"><option>redact</option><option>drop</option><option>off</option></select></label></div> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\"> <input type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Min verified examples <input type=\"number\" min=\"1\" max=\"100000\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Checkpoint interval (steps) <input type=\"number\" min=\"1\" max=\"10000\" class=\"svelte-160n7ou\"/></label></div> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\">Max sequence length <input type=\"number\" min=\"128\" max=\"65536\" step=\"128\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">LoRA rank (r) <input type=\"number\" min=\"4\" max=\"256\" step=\"4\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">LoRA alpha <input type=\"number\" min=\"4\" max=\"512\" step=\"4\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">GGUF quant type <input list=\"md-profile-quants\" placeholder=\"Q4_K_M\" class=\"svelte-160n7ou\"/></label></div> <div class=\"checks-row svelte-160n7ou\"><label class=\"chk svelte-160n7ou\"><input type=\"checkbox\" class=\"svelte-160n7ou\"/> <span>Export &amp; quantize GGUF</span></label> <label class=\"chk svelte-160n7ou\"><input type=\"checkbox\" class=\"svelte-160n7ou\"/> <span>Recover verified worker drafts</span></label></div> <datalist id=\"md-profile-models\"></datalist> <datalist id=\"md-profile-quants\"></datalist> <!> <div class=\"row-actions svelte-160n7ou\"><button type=\"button\" class=\"btn primary svelte-160n7ou\">Save Profile</button></div></div>"), m1 = {
	hash: "svelte-160n7ou",
	code: ".subcard.svelte-160n7ou {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.panel-hdr.svelte-160n7ou {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.subcard.svelte-160n7ou h4:where(.svelte-160n7ou) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-160n7ou {color:var(--md-muted);font-size:0.85rem;margin:0;}.val-err.svelte-160n7ou {color:var(--md-bad);font-size:0.85rem;margin:0;}.field-row.svelte-160n7ou {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(170px, 1fr));}.checks-row.svelte-160n7ou,\n  .row-actions.svelte-160n7ou {display:flex;flex-wrap:wrap;gap:12px;}label.svelte-160n7ou {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-160n7ou {align-items:center;display:flex;gap:8px;}input.svelte-160n7ou,\n  select.svelte-160n7ou {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-160n7ou:focus-visible,\n  select.svelte-160n7ou:focus-visible,\n  .btn.svelte-160n7ou:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-160n7ou {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-160n7ou {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-160n7ou:disabled {cursor:not-allowed;opacity:0.5;}"
};
ic(["click"]);
// src/components/ProfilePicker.svelte
var h1 = /* @__PURE__ */ n("<span class=\"pill good svelte-wuhoor\">Recommended</span>"), g1 = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Custom</span>"), _1 = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Edited</span>"), e0 = /* @__PURE__ */ n("<span class=\"pill warn svelte-wuhoor\">Unsaved</span>"), t0 = /* @__PURE__ */ n("<span class=\"card-hw svelte-wuhoor\"> </span>"), n0 = /* @__PURE__ */ n("<button type=\"button\" role=\"radio\"><div class=\"card-top svelte-wuhoor\"><span class=\"card-label svelte-wuhoor\"> </span> <div class=\"badges svelte-wuhoor\"><!> <!> <!></div></div> <!> <span class=\"card-summary svelte-wuhoor\"> </span></button>"), r0 = /* @__PURE__ */ n("<div class=\"picker svelte-wuhoor\"><div class=\"picker-hdr svelte-wuhoor\"><span class=\"picker-title svelte-wuhoor\">Hardware Profile</span> <span class=\"picker-hint svelte-wuhoor\"> </span></div> <div class=\"grid svelte-wuhoor\" role=\"radiogroup\" aria-label=\"Hardware training profile\" tabindex=\"-1\"></div></div>"), i0 = {
	hash: "svelte-wuhoor",
	code: ".picker.svelte-wuhoor {display:grid;gap:8px;}.picker-hdr.svelte-wuhoor {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.picker-title.svelte-wuhoor {color:var(--md-fg);font-size:0.85rem;font-weight:600;}.picker-hint.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.grid.svelte-wuhoor {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));}.card.svelte-wuhoor {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);cursor:pointer;display:grid;font:inherit;gap:4px;padding:10px 12px;text-align:left;}.card.selected.svelte-wuhoor {background:var(--md-panel-strong);border-color:var(--md-accent);}.card.svelte-wuhoor:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.card-top.svelte-wuhoor {align-items:center;display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;}.card-label.svelte-wuhoor {font-size:0.9rem;font-weight:600;}.badges.svelte-wuhoor {display:flex;flex-wrap:wrap;gap:4px;}.card-hw.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.card-summary.svelte-wuhoor {color:var(--md-fg);font-size:0.78rem;margin-top:2px;}.pill.svelte-wuhoor {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:1px 8px;}.pill.good.svelte-wuhoor {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-wuhoor {border-color:var(--md-warn);color:var(--md-warn);}"
};
ic(["keydown", "click"]);
// src/components/DistillWizardTab.svelte
var a0 = /* @__PURE__ */ n("<div class=\"subtabs svelte-1hxpfyd\" role=\"tablist\" aria-label=\"Distillation and data tools\"><button type=\"button\" role=\"tab\">One-Shot Distill</button> <button type=\"button\" role=\"tab\">Capture Hygiene</button> <button type=\"button\" role=\"tab\">Dataset Ingest</button> <button type=\"button\" role=\"tab\">Manual Prepare &amp; Plan</button></div>"), o0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Save as New Profile…</button>", 1), s0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-1hxpfyd\"> </button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Keep</button>", 1), c0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button>"), l0 = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><!> <!></div>"), u0 = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-1hxpfyd\"> </button>"), d0 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected capture files\"><span class=\"chip-label svelte-1hxpfyd\">Detected:</span> <!></div>"), f0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\">Reset to profile defaults</button>"), p0 = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button> <!></div>"), m0 = /* @__PURE__ */ n("<option></option>"), h0 = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Benchmark tasks JSONL path (optional, defaults to fleet_sql_tasks.jsonl) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), g0 = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), _0 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected task suites\"><span class=\"chip-label svelte-1hxpfyd\">Detected suites:</span> <!></div>"), ev = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Base evaluation report JSON <input placeholder=\"staging/eval-base.json\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Evaluation tasks JSONL <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-1hxpfyd\"/></label></div>"), tv = /* @__PURE__ */ n("<label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Auto-serve candidate GGUF for Go/No-Go gate &amp; automatic slot promotion</span></label> <!>", 1), nv = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Work directory <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Base model <input list=\"md-distill-models\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Recipe <select class=\"svelte-1hxpfyd\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label></div> <datalist id=\"md-distill-models\"></datalist> <!> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Verification mode <select class=\"svelte-1hxpfyd\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <label class=\"svelte-1hxpfyd\">Secret policy <select class=\"svelte-1hxpfyd\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label> <label class=\"svelte-1hxpfyd\">Min verified examples (yield gate) <input type=\"number\" min=\"1\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\"> <input type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-1hxpfyd\"/></label></div> <!> <!> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Export &amp; quantize GGUF after training</span></label> <!>", 1), rv = /* @__PURE__ */ n("<section class=\"panel svelte-1hxpfyd\" aria-label=\"Distillation preview or launch report\"><div class=\"panel-hdr svelte-1hxpfyd\"><div class=\"title-row svelte-1hxpfyd\"><h3 class=\"svelte-1hxpfyd\">Distill Result</h3> <span> </span></div> <span class=\"muted svelte-1hxpfyd\">Recipe: <code> </code></span></div> <p class=\"muted svelte-1hxpfyd\"> </p> <dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Kept SFT Examples</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Kept DPO Pairs</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Recovered Drafts</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Blocked Eval Leaks</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Redacted / Dropped Secrets</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Capture Lines Read</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div></dl></section>"), iv = /* @__PURE__ */ n("<div class=\"stack svelte-1hxpfyd\"><!> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"One-shot distillation wizard\"><h3 class=\"svelte-1hxpfyd\"> </h3> <p class=\"muted svelte-1hxpfyd\"><!></p> <!> <!> <!> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Capture JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1hxpfyd\"></textarea></label> <!> <!> <!> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\">Dry-Run Yield Preview</button> <button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Start Distillation</button></div></div></section> <!></div> <div class=\"stack svelte-1hxpfyd\"><!></div> <div class=\"stack svelte-1hxpfyd\"><!></div> <div><!></div></div>"), av = {
	hash: "svelte-1hxpfyd",
	code: ".stack.svelte-1hxpfyd {display:grid;gap:14px;}.stack[hidden].svelte-1hxpfyd {display:none;}.subtabs.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.subtab.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.subtab.active.svelte-1hxpfyd {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.panel.svelte-1hxpfyd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}.panel.svelte-1hxpfyd h3:where(.svelte-1hxpfyd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1hxpfyd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1hxpfyd {display:grid;gap:10px;}.field-row.svelte-1hxpfyd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hxpfyd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}input.svelte-1hxpfyd,\n  select.svelte-1hxpfyd,\n  textarea.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}textarea.svelte-1hxpfyd {resize:vertical;}input.svelte-1hxpfyd:focus-visible,\n  select.svelte-1hxpfyd:focus-visible,\n  textarea.svelte-1hxpfyd:focus-visible,\n  .btn.svelte-1hxpfyd:focus-visible,\n  .subtab.svelte-1hxpfyd:focus-visible,\n  .chip.svelte-1hxpfyd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1hxpfyd,\n  .customize-row.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hxpfyd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-1hxpfyd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hxpfyd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hxpfyd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1hxpfyd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.metric-grid.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1hxpfyd dt:where(.svelte-1hxpfyd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1hxpfyd dd:where(.svelte-1hxpfyd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.chip-bar.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-1hxpfyd {color:var(--md-muted);font-size:0.78rem;}.chip.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}"
};
ic(["click"]);
// src/components/ReportLeaderboard.svelte
var ov = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-q9tvsh\">Refresh Reports</button>"), sv = /* @__PURE__ */ n("<p class=\"muted svelte-q9tvsh\">No evaluation JSON reports found yet. Run <strong>Live Endpoint Grader</strong> above to save\n      base and tuned reports for side-by-side comparison.</p>"), cv = /* @__PURE__ */ n("<span class=\"muted svelte-q9tvsh\">—</span>"), lv = /* @__PURE__ */ n("<span class=\"pill bad svelte-q9tvsh\">Invalid</span>"), uv = /* @__PURE__ */ n("<span class=\"pill good svelte-q9tvsh\"> </span>"), dv = /* @__PURE__ */ n("<span class=\"pill svelte-q9tvsh\">Unbound</span>"), fv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn sm primary svelte-q9tvsh\">vs #1</button>"), pv = /* @__PURE__ */ n("<tr><td class=\"rank svelte-q9tvsh\"> </td><td class=\"svelte-q9tvsh\"><div class=\"model-cell svelte-q9tvsh\"><strong> </strong> <code class=\"file-tag svelte-q9tvsh\"> </code></div></td><td class=\"svelte-q9tvsh\"><strong> </strong> <span class=\"muted svelte-q9tvsh\"> </span></td><td class=\"svelte-q9tvsh\"> </td><td class=\"svelte-q9tvsh\"><!></td><td class=\"svelte-q9tvsh\"><!></td><td class=\"svelte-q9tvsh\"><div class=\"row-actions svelte-q9tvsh\"><button type=\"button\" class=\"btn sm svelte-q9tvsh\">Base</button> <button type=\"button\" class=\"btn sm svelte-q9tvsh\">Tuned</button> <!></div></td></tr>"), mv = /* @__PURE__ */ n("<div class=\"table-wrap svelte-q9tvsh\"><table class=\"svelte-q9tvsh\"><thead><tr><th class=\"svelte-q9tvsh\">#</th><th class=\"svelte-q9tvsh\">Model &amp; File</th><th class=\"svelte-q9tvsh\">Eval Strict</th><th class=\"svelte-q9tvsh\">Reasoning</th><th class=\"svelte-q9tvsh\">Control</th><th class=\"svelte-q9tvsh\">Digest</th><th class=\"svelte-q9tvsh\">Actions</th></tr></thead><tbody></tbody></table></div>"), hv = /* @__PURE__ */ n("<section class=\"panel svelte-q9tvsh\" aria-label=\"Evaluation report leaderboard\"><div class=\"panel-hdr svelte-q9tvsh\"><div><h3 class=\"svelte-q9tvsh\"> </h3> <p class=\"muted svelte-q9tvsh\">Discovered evaluation JSON reports ranked by eval strict-pass % and reasoning score.</p></div> <!></div> <!></section>"), gv = {
	hash: "svelte-q9tvsh",
	code: ".panel.svelte-q9tvsh {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-q9tvsh {align-items:flex-start;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.panel.svelte-q9tvsh h3:where(.svelte-q9tvsh) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-q9tvsh {color:var(--md-muted);font-size:0.85rem;margin:0;}.table-wrap.svelte-q9tvsh {overflow-x:auto;}table.svelte-q9tvsh {border-collapse:collapse;font-size:0.85rem;width:100%;}th.svelte-q9tvsh,\n  td.svelte-q9tvsh {border-bottom:1px solid var(--md-border-soft);padding:8px 10px;text-align:left;vertical-align:middle;}th.svelte-q9tvsh {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}.rank.svelte-q9tvsh {color:var(--md-muted);font-variant-numeric:tabular-nums;width:28px;}.model-cell.svelte-q9tvsh {display:grid;gap:2px;}.file-tag.svelte-q9tvsh {color:var(--md-muted);font-size:0.78rem;}.row-actions.svelte-q9tvsh {display:flex;flex-wrap:wrap;gap:6px;}.btn.svelte-q9tvsh {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.sm.svelte-q9tvsh {font-size:0.78rem;padding:3px 8px;}.btn.primary.svelte-q9tvsh {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-q9tvsh:disabled {cursor:not-allowed;opacity:0.55;}.btn.svelte-q9tvsh:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.pill.svelte-q9tvsh {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 8px;}.pill.good.svelte-q9tvsh {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-q9tvsh {border-color:var(--md-bad);color:var(--md-bad);}"
};
ic(["click"]);
// src/components/EvaluateGateTab.svelte
var _v = /* @__PURE__ */ n("<span class=\"chip-pair svelte-91ll7b\"><code> </code> <button type=\"button\" class=\"chip svelte-91ll7b\">Base</button> <button type=\"button\" class=\"chip svelte-91ll7b\">Tuned</button></span>"), ey = /* @__PURE__ */ n("<div class=\"chip-bar svelte-91ll7b\" aria-label=\"Detected evaluation reports\"><span class=\"chip-label svelte-91ll7b\">Detected reports:</span> <!></div>"), ty = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-91ll7b\"> </button>"), ny = /* @__PURE__ */ n("<div class=\"chip-bar svelte-91ll7b\" aria-label=\"Detected benchmark task suites\"><span class=\"chip-label svelte-91ll7b\">Detected suites:</span> <!></div>"), ry = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-91ll7b\">Use as Base</button> <button type=\"button\" class=\"btn svelte-91ll7b\">Use as Tuned</button>", 1), iy = /* @__PURE__ */ n("<span class=\"muted svelte-91ll7b\"> </span>"), ay = /* @__PURE__ */ n("<div class=\"seg win svelte-91ll7b\"></div>"), oy = /* @__PURE__ */ n("<div class=\"seg tie svelte-91ll7b\"></div>"), sy = /* @__PURE__ */ n("<div class=\"seg loss svelte-91ll7b\"></div>"), cy = /* @__PURE__ */ n("<div class=\"wlt-box svelte-91ll7b\"><div class=\"panel-hdr svelte-91ll7b\"><span class=\"k svelte-91ll7b\">Paired Eval Win / Loss / Tie</span> <span class=\"muted svelte-91ll7b\"> </span></div> <div class=\"wlt-bar svelte-91ll7b\"><!> <!> <!></div></div>"), ly = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><span> </span></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"><!></td></tr>"), uy = /* @__PURE__ */ n("<div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Slice</th><th class=\"svelte-91ll7b\">Status</th><th class=\"svelte-91ll7b\">Count</th><th class=\"svelte-91ll7b\">Strict Pass Δ</th><th class=\"svelte-91ll7b\">Reasoning Δ</th><th class=\"svelte-91ll7b\">Grounding Δ</th><th class=\"svelte-91ll7b\">W / L / T</th></tr></thead><tbody></tbody></table></div>"), dy = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><span> </span></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"muted svelte-91ll7b\"><!></td></tr>"), fy = /* @__PURE__ */ n("<div class=\"diff-section svelte-91ll7b\" aria-label=\"Task-by-task Base vs Tuned diff\"><div class=\"panel-hdr svelte-91ll7b\"><span class=\"k svelte-91ll7b\">Task-by-Task Base vs. Tuned Diff</span> <div class=\"chip-bar svelte-91ll7b\" role=\"group\" aria-label=\"Filter task diffs\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div></div> <div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Task</th><th class=\"svelte-91ll7b\">Slice</th><th class=\"svelte-91ll7b\">Outcome</th><th class=\"svelte-91ll7b\">Score (Base → Tuned)</th><th class=\"svelte-91ll7b\">Reasoning (/60)</th><th class=\"svelte-91ll7b\">Notes</th></tr></thead><tbody></tbody></table></div></div>"), py = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Comparison verdict\"><div class=\"panel-hdr svelte-91ll7b\"><div class=\"title-row svelte-91ll7b\"><h3 class=\"svelte-91ll7b\">Gate Verdict</h3> <span> </span></div> <!></div> <div class=\"gate-pills svelte-91ll7b\" aria-label=\"Individual gate checks\"><span> </span> <span> </span> <span> </span> <span> </span> <span> </span></div> <dl class=\"delta-grid svelte-91ll7b\"><div><dt class=\"svelte-91ll7b\">Eval Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Reasoning Δ (/60)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Style Δ (/40)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Control Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Grounding Violation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Router Escalation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div></dl> <!> <!> <!></section>"), my = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td></tr>"), hy = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Live grading summary\"><h3 class=\"svelte-91ll7b\">Live Grade Summary</h3> <div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Split</th><th class=\"svelte-91ll7b\">Tasks</th><th class=\"svelte-91ll7b\">Strict Pass</th><th class=\"svelte-91ll7b\">Mean Score</th><th class=\"svelte-91ll7b\">Reasoning /60</th><th class=\"svelte-91ll7b\">Style /40</th><th class=\"svelte-91ll7b\">Grounding</th><th class=\"svelte-91ll7b\">Latency p50 / p95</th></tr></thead><tbody></tbody></table></div></section>"), gy = /* @__PURE__ */ n("<div class=\"stack svelte-91ll7b\"><div class=\"two-col svelte-91ll7b\"><section class=\"panel svelte-91ll7b\" aria-label=\"Go/No-Go report comparison\"><h3 class=\"svelte-91ll7b\">Go/No-Go Gate Comparison</h3> <p class=\"muted svelte-91ll7b\">Compare Base vs. Tuned evaluation JSON reports against pre-registered reasoning, strict\n        pass, control non-regression, grounding, and per-slice gates.</p> <div class=\"form svelte-91ll7b\"><label class=\"svelte-91ll7b\">Base report JSON path <input placeholder=\"staging/eval-base.json\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Tuned report JSON path <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-91ll7b\"/></label> <!> <label class=\"svelte-91ll7b\">Min slice count (optional, default 6) <input type=\"number\" min=\"1\" placeholder=\"6\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Compare Reports</button></div></div></section> <section class=\"panel svelte-91ll7b\" aria-label=\"Live endpoint grader\"><h3 class=\"svelte-91ll7b\">Live Endpoint Grader</h3> <p class=\"muted svelte-91ll7b\">Grade any local OpenAI-compatible <code>/v1</code> endpoint on benchmark splits and save a\n        reproducible evaluation report.</p> <div class=\"form svelte-91ll7b\"><div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Endpoint base URL <input type=\"url\" placeholder=\"http://127.0.0.1:9337/v1\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Model ID <input placeholder=\"Qwen3-4B-Q4_K_M\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Benchmark tasks JSONL path <input class=\"svelte-91ll7b\"/></label> <!> <div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Output report JSON path <input class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Splits <input placeholder=\"eval,control\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Local GGUF path (optional, binds model SHA-256) <input placeholder=\"staging/export/model-Q4_K_M.gguf\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Run Live Grade</button> <!></div></div></section></div> <!> <!> <!></div>"), _y = {
	hash: "svelte-91ll7b",
	code: ".stack.svelte-91ll7b {display:grid;gap:14px;}.two-col.svelte-91ll7b {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-91ll7b {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-91ll7b {align-items:center;display:flex;gap:10px;}.panel.svelte-91ll7b h3:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-91ll7b {color:var(--md-muted);font-size:0.85rem;margin:0;}.k.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.form.svelte-91ll7b {display:grid;gap:10px;}.field-row.svelte-91ll7b {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}label.svelte-91ll7b {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-91ll7b:focus-visible,\n  .btn.svelte-91ll7b:focus-visible,\n  .chip.svelte-91ll7b:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.chip-bar.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;}.chip-pair.svelte-91ll7b {align-items:center;background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:inline-flex;font-size:0.78rem;gap:6px;padding:2px 6px 2px 10px;}.chip.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:2px 9px;}.chip.active.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.diff-section.svelte-91ll7b {display:grid;gap:8px;}.row-actions.svelte-91ll7b,\n  .gate-pills.svelte-91ll7b {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-91ll7b:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-91ll7b {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-91ll7b {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-91ll7b {border-color:var(--md-bad);color:var(--md-bad);}.delta-grid.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px 14px;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));margin:0;padding:12px;}.delta-grid.svelte-91ll7b dt:where(.svelte-91ll7b) {color:var(--md-muted);font-size:0.78rem;}.delta-grid.svelte-91ll7b dd:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:2px 0 0;}.wlt-box.svelte-91ll7b {display:grid;gap:6px;}.wlt-bar.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:flex;height:10px;overflow:hidden;}.seg.win.svelte-91ll7b {background:var(--md-good);}.seg.tie.svelte-91ll7b {background:var(--md-border);}.seg.loss.svelte-91ll7b {background:var(--md-bad);}.table-wrap.svelte-91ll7b {overflow-x:auto;}table.svelte-91ll7b {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-91ll7b,\n  td.svelte-91ll7b {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;}th.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}"
};
ic(["click"]);
// src/components/LossSparkline.svelte
var e2 = /* @__PURE__ */ n("<div class=\"spark-wrap svelte-1p7ogni\"><div class=\"spark-meta svelte-1p7ogni\"><span class=\"k svelte-1p7ogni\"> </span> <span class=\"nums svelte-1p7ogni\"> <strong class=\"svelte-1p7ogni\"> </strong> </span></div> <svg class=\"spark svelte-1p7ogni\" preserveAspectRatio=\"none\" role=\"img\"><polyline fill=\"none\" stroke=\"var(--md-accent)\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\"></polyline></svg></div>"), t2 = {
	hash: "svelte-1p7ogni",
	code: ".spark-wrap.svelte-1p7ogni {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:6px;padding:10px 12px;}.spark-meta.svelte-1p7ogni {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.k.svelte-1p7ogni {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.nums.svelte-1p7ogni {color:var(--md-muted);font-size:0.85rem;}.nums.svelte-1p7ogni strong:where(.svelte-1p7ogni) {color:var(--md-fg);font-weight:600;}.spark.svelte-1p7ogni {display:block;height:56px;width:100%;}"
}, 
// src/components/JobInspector.svelte
n2 = /* @__PURE__ */ n("· GGUF: <code> </code>", 1), r2 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-7itlk8\">Evaluate in Gate</button>"), i2 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-7itlk8\"> </button>"), a2 = /* @__PURE__ */ n("<li> </li>"), o2 = /* @__PURE__ */ n("<li class=\"step current svelte-7itlk8\"> </li>"), s2 = /* @__PURE__ */ n("<span class=\"muted svelte-7itlk8\">@ <code> </code></span>"), c2 = /* @__PURE__ */ n("<dt class=\"svelte-7itlk8\">DPO Params</dt> <dd class=\"svelte-7itlk8\"> </dd>", 1), l2 = /* @__PURE__ */ n("<dt class=\"svelte-7itlk8\">DPO Dataset</dt> <dd class=\"svelte-7itlk8\"><code> </code></dd>", 1), u2 = /* @__PURE__ */ n("<dt class=\"svelte-7itlk8\">Last Detail</dt> <dd class=\"svelte-7itlk8\"> </dd>", 1), d2 = /* @__PURE__ */ n("<div class=\"subcard svelte-7itlk8\" aria-label=\"Job configuration and hyperparameters\"><h4 class=\"svelte-7itlk8\">Job Configuration</h4> <dl class=\"kv svelte-7itlk8\"><dt class=\"svelte-7itlk8\">Base Model</dt> <dd class=\"svelte-7itlk8\"><code> </code> <!></dd> <dt class=\"svelte-7itlk8\">Recipe &amp; Quant</dt> <dd class=\"svelte-7itlk8\"><code> </code> · <code> </code></dd> <dt class=\"svelte-7itlk8\">LoRA / Context</dt> <dd class=\"svelte-7itlk8\"> </dd> <!> <dt class=\"svelte-7itlk8\">Guardrails &amp; Runs</dt> <dd class=\"svelte-7itlk8\"> <!> <!></dd> <dt class=\"svelte-7itlk8\">Timestamps</dt> <dd class=\"svelte-7itlk8\"> </dd> <dt class=\"svelte-7itlk8\">SFT Dataset</dt> <dd class=\"svelte-7itlk8\"><code> </code></dd> <!> <!></dl></div>"), f2 = /* @__PURE__ */ n("<div class=\"subcard svelte-7itlk8\"><h4 class=\"svelte-7itlk8\">Promote Job with Go/No-Go Reports</h4> <p class=\"muted svelte-7itlk8\">Provide Base and Tuned evaluation report JSON paths to run Go/No-Go verification and\n        atomically promote this job's exported GGUF into the active slot.</p> <div class=\"inline-form svelte-7itlk8\"><label class=\"svelte-7itlk8\">Base report JSON (optional) <input placeholder=\"staging/eval-base.json\" class=\"svelte-7itlk8\"/></label> <label class=\"svelte-7itlk8\">Tuned report JSON (optional) <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-7itlk8\"/></label> <label class=\"svelte-7itlk8\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-7itlk8\"/></label></div> <div class=\"row-actions svelte-7itlk8\"><button type=\"button\" class=\"btn primary svelte-7itlk8\">Verify &amp; Promote Job</button></div></div>"), p2 = /* @__PURE__ */ n("· Gate: <strong> </strong>", 1), m2 = /* @__PURE__ */ n("<li class=\"svelte-7itlk8\"><span> </span> <strong> </strong> <span class=\"muted svelte-7itlk8\"> </span></li>"), h2 = /* @__PURE__ */ n("<p class=\"err-line svelte-7itlk8\"> </p>"), g2 = /* @__PURE__ */ n("<div class=\"err-list svelte-7itlk8\"></div>"), _2 = /* @__PURE__ */ n("<div class=\"subcard svelte-7itlk8\" aria-label=\"Bundle verification result\"><div class=\"panel-hdr svelte-7itlk8\"><h4 class=\"svelte-7itlk8\">Bundle Integrity</h4> <span> </span></div> <p class=\"muted svelte-7itlk8\">Manifest: <code> </code> <!></p> <ul class=\"checks svelte-7itlk8\"></ul> <!></div>"), e4 = /* @__PURE__ */ n("<button type=\"button\"> </button>"), t4 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-7itlk8\">Copy Logs</button>"), n4 = /* @__PURE__ */ n("<pre class=\"logs svelte-7itlk8\"> </pre>"), r4 = /* @__PURE__ */ n("<p class=\"muted svelte-7itlk8\"> </p>"), i4 = /* @__PURE__ */ n("<p class=\"muted svelte-7itlk8\">No worker log lines recorded yet.</p>"), a4 = /* @__PURE__ */ n("<h4 class=\"svelte-7itlk8\">Eval Server Log</h4> <pre class=\"logs svelte-7itlk8\"> </pre>", 1), o4 = /* @__PURE__ */ n("<section class=\"panel svelte-7itlk8\"><div class=\"panel-hdr svelte-7itlk8\"><div><h3 class=\"svelte-7itlk8\"> </h3> <p class=\"muted svelte-7itlk8\">Output: <code> </code> <!></p></div> <div class=\"row-actions svelte-7itlk8\"><button type=\"button\" class=\"btn svelte-7itlk8\"> </button> <button type=\"button\" class=\"btn svelte-7itlk8\">Verify Bundle</button> <!> <!> <button type=\"button\" class=\"btn svelte-7itlk8\">Close</button></div></div> <ol class=\"stepper svelte-7itlk8\" aria-label=\"Job lifecycle stages\"><!> <!></ol> <!> <!> <!> <!> <div class=\"log-controls svelte-7itlk8\"><label class=\"filter-label svelte-7itlk8\">Filter logs <input type=\"search\" placeholder=\"Search worker or eval logs…\" class=\"svelte-7itlk8\"/></label> <label class=\"tail-label svelte-7itlk8\">Tail lines <select class=\"svelte-7itlk8\"><option>80 lines</option><option>200 lines</option><option>500 lines</option></select></label> <!> <button type=\"button\" class=\"btn svelte-7itlk8\"> </button> <!></div> <!> <!></section>"), s4 = {
	hash: "svelte-7itlk8",
	code: ".panel.svelte-7itlk8 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-7itlk8 {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel-hdr.svelte-7itlk8 h3:where(.svelte-7itlk8),\n  .panel.svelte-7itlk8 h4:where(.svelte-7itlk8) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-7itlk8 {color:var(--md-muted);font-size:0.85rem;margin:0;}.row-actions.svelte-7itlk8 {display:flex;flex-wrap:wrap;gap:6px;}.btn.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-7itlk8 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-7itlk8:disabled {cursor:not-allowed;opacity:0.5;}.btn.svelte-7itlk8:focus-visible,\n  input.svelte-7itlk8:focus-visible,\n  select.svelte-7itlk8:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.pill.svelte-7itlk8 {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-7itlk8 {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-7itlk8 {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-7itlk8 {border-color:var(--md-bad);color:var(--md-bad);}.stepper.svelte-7itlk8 {display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;}.step.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.step.done.svelte-7itlk8 {border-color:var(--md-good);color:var(--md-good);}.step.current.svelte-7itlk8 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.subcard.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.inline-form.svelte-7itlk8 {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));}.log-controls.svelte-7itlk8 {display:flex;flex-wrap:wrap;gap:10px;}.filter-label.svelte-7itlk8 {flex:1;min-width:220px;}.tail-label.svelte-7itlk8 {min-width:130px;}label.svelte-7itlk8 {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-7itlk8,\n  select.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}.checks.svelte-7itlk8 {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.checks.svelte-7itlk8 li:where(.svelte-7itlk8) {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:8px;}.err-list.svelte-7itlk8 {display:grid;gap:4px;}.err-line.svelte-7itlk8 {color:var(--md-bad);font-size:0.85rem;margin:0;}.kv.svelte-7itlk8 {display:grid;gap:6px 12px;grid-template-columns:minmax(120px, auto) 1fr;margin:0;}.kv.svelte-7itlk8 dt:where(.svelte-7itlk8) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-7itlk8 dd:where(.svelte-7itlk8) {font-size:0.85rem;margin:0;word-break:break-word;}.logs.svelte-7itlk8 {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;max-height:280px;overflow:auto;padding:10px 12px;white-space:pre-wrap;}"
};
ic(["click", "change"]);
// src/components/JobsTab.svelte
var c4 = (e, t = f, n = f) => {
	var r = p4(), i = B(r), a = (e) => {
		var r = l4(), i = z(r);
		Q(i, "aria-valuemin", 0), Q(i, "aria-valuemax", 100);
		var a = V(i), o = H(i, 2), s = z(o), c = H(s), l = (e) => {
			var n = df();
			U(() => q(n, `(${t().progress.completed ?? ""}/${t().progress.total ?? ""})`)), K(e, n);
		};
		J(c, (e) => {
			t().progress?.completed != null && t().progress?.total != null && e(l);
		}), F(o), F(r), U(() => {
			Q(i, "aria-label", `${t().id ?? ""} progress`), Q(i, "aria-valuenow", n()), rm(a, `width: ${n() ?? ""}%`), q(s, `${t().progress?.stage ?? ""} ${n() ?? ""}% `);
		}), K(e, r);
	}, o = (e) => {
		var n = u4(), r = V(n, !0);
		U(() => q(r, t().progress.stage)), K(e, n);
	}, s = (e) => {
		K(e, d4());
	};
	J(i, (e) => {
		n() === null ? t().progress?.stage ? e(o, 1) : e(s, -1) : e(a);
	});
	var c = H(i, 2), l = (e) => {
		var n = f4(), r = z(n), i = (e) => {
			var n = df();
			U((e) => q(n, `loss ${e ?? ""}`), [() => t().progress.loss.toFixed(4)]), K(e, n);
		};
		J(r, (e) => {
			t().progress?.loss != null && e(i);
		});
		var a = H(r, 2), o = (e) => {
			K(e, df("·"));
		};
		J(a, (e) => {
			t().progress?.loss != null && t().progress?.message && e(o);
		});
		var s = H(a, 2), c = (e) => {
			var n = df();
			U(() => q(n, t().progress.message)), K(e, n);
		};
		J(s, (e) => {
			t().progress?.message && e(c);
		}), F(n), K(e, n);
	};
	J(c, (e) => {
		(t().progress?.loss != null || t().progress?.message) && e(l);
	}), K(e, r);
}, l4 = /* @__PURE__ */ n("<div class=\"prog svelte-66ywof\"><div class=\"bar svelte-66ywof\" role=\"progressbar\"><div class=\"fill svelte-66ywof\"></div></div> <span> <!></span></div>"), u4 = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\"> </span>"), d4 = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\">—</span>"), f4 = /* @__PURE__ */ n("<div class=\"muted svelte-66ywof\"><!> <!> <!></div>"), p4 = /* @__PURE__ */ n("<!> <!>", 1), m4 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">Loading distillation jobs…</p>"), h4 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">No distillation jobs yet. Use <strong>Distill &amp; Data</strong> or run <code>mesh-distill distill</code>.</p>"), g4 = /* @__PURE__ */ n("<div class=\"toolbar svelte-66ywof\"><div class=\"chip-bar svelte-66ywof\" role=\"group\" aria-label=\"Filter jobs by status\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div> <input type=\"search\" class=\"job-search svelte-66ywof\" aria-label=\"Search jobs\" placeholder=\"Filter by ID, model, or detail…\"/></div>"), _4 = /* @__PURE__ */ n("<div class=\"empty-filter svelte-66ywof\"><p class=\"muted svelte-66ywof\">No jobs match the current filter.</p> <button type=\"button\" class=\"btn svelte-66ywof\">Reset filters</button></div>"), e3 = /* @__PURE__ */ n("<div class=\"detail svelte-66ywof\"> </div>"), t3 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-66ywof\"> </button>"), n3 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\"> </button>"), r3 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-66ywof\"> </button> <button type=\"button\" class=\"btn svelte-66ywof\">Keep</button>", 1), i3 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\">Delete</button>"), a3 = /* @__PURE__ */ n("<tr><td class=\"svelte-66ywof\"><button type=\"button\" class=\"link svelte-66ywof\"> </button> <!> <!></td><td class=\"svelte-66ywof\"><div> </div> <div class=\"muted svelte-66ywof\"> </div></td><td class=\"svelte-66ywof\"><span> </span></td><td class=\"svelte-66ywof\"><!></td><td class=\"row-actions svelte-66ywof\"><!> <!> <!> <button type=\"button\" class=\"btn svelte-66ywof\"> </button> <!></td></tr>"), o3 = /* @__PURE__ */ n("<div class=\"table-wrap svelte-66ywof\"><table class=\"svelte-66ywof\"><thead><tr><th class=\"svelte-66ywof\">Job</th><th class=\"svelte-66ywof\">Model &amp; Recipe</th><th class=\"svelte-66ywof\">Phase</th><th class=\"svelte-66ywof\">Progress</th><th class=\"svelte-66ywof\">Actions</th></tr></thead><tbody></tbody></table></div>"), s3 = /* @__PURE__ */ n("<section class=\"panel svelte-66ywof\" aria-label=\"Distillation jobs\"><!></section> <!>", 1), c3 = {
	hash: "svelte-66ywof",
	code: ".panel.svelte-66ywof {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.toolbar.svelte-66ywof {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.chip-bar.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;}.chip.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}.chip.active.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.job-search.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;font-size:0.85rem;min-width:210px;padding:5px 10px;}.muted.svelte-66ywof,\n  .detail.svelte-66ywof {color:var(--md-muted);font-size:0.85rem;margin:0;}.detail.svelte-66ywof {font-size:0.78rem;margin-top:2px;}.table-wrap.svelte-66ywof {overflow-x:auto;}table.svelte-66ywof {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-66ywof,\n  td.svelte-66ywof {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;vertical-align:top;}th.svelte-66ywof {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}tr.selected.svelte-66ywof {background:var(--md-panel);}.link.svelte-66ywof {background:none;border:none;border-radius:var(--md-radius);color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.link.svelte-66ywof:focus-visible,\n  .btn.svelte-66ywof:focus-visible,\n  .chip.svelte-66ywof:focus-visible,\n  .job-search.svelte-66ywof:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-66ywof:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-66ywof {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-66ywof {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.prog.svelte-66ywof {display:grid;font-size:0.78rem;gap:4px;min-width:140px;}.bar.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-66ywof {background:var(--md-accent);height:100%;}.row-actions.svelte-66ywof,\n  .empty-filter.svelte-66ywof {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}"
};
ic(["click"]);
// src/components/DirectPromoteCard.svelte
var l3 = /* @__PURE__ */ n("<div class=\"field-row svelte-16bedfl\"><label class=\"svelte-16bedfl\">Candidate GGUF path <input placeholder=\"staging/export/model-Q4_K_M.gguf\" class=\"svelte-16bedfl\"/></label> <label class=\"svelte-16bedfl\">Base eval report JSON <input placeholder=\"staging/eval-base.json\" class=\"svelte-16bedfl\"/></label> <label class=\"svelte-16bedfl\">Tuned eval report JSON <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-16bedfl\"/></label></div> <div class=\"field-row svelte-16bedfl\"><label class=\"svelte-16bedfl\">Target slot directory (optional) <input placeholder=\"Default promoted slot\" class=\"svelte-16bedfl\"/></label> <label class=\"checkbox-row svelte-16bedfl\"><input type=\"checkbox\" class=\"svelte-16bedfl\"/> <span>Allow promotion when tuned report omits model_sha256</span></label></div> <div class=\"row-actions svelte-16bedfl\"><button type=\"button\" class=\"btn primary svelte-16bedfl\"> </button></div>", 1), u3 = /* @__PURE__ */ n("<section class=\"panel svelte-16bedfl\" aria-label=\"Promote standalone GGUF candidate\"><div class=\"panel-hdr svelte-16bedfl\"><div><h3 class=\"svelte-16bedfl\">Promote Standalone GGUF</h3> <p class=\"muted svelte-16bedfl\">Atomically promote any local GGUF file into the active slot after verifying Base vs. Tuned\n        Go/No-Go evaluation reports, even without a tracked distillation job.</p></div> <button type=\"button\" class=\"btn svelte-16bedfl\"> </button></div> <!></section>"), d3 = {
	hash: "svelte-16bedfl",
	code: ".panel.svelte-16bedfl {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-16bedfl {align-items:flex-start;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.panel.svelte-16bedfl h3:where(.svelte-16bedfl) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-16bedfl {color:var(--md-muted);font-size:0.85rem;margin:0;}.field-row.svelte-16bedfl {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(190px, 1fr));}label.svelte-16bedfl {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.checkbox-row.svelte-16bedfl {align-items:center;display:flex;gap:8px;}input.svelte-16bedfl:not([type=\"checkbox\"]) {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-16bedfl:focus-visible,\n  .btn.svelte-16bedfl:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-16bedfl {display:flex;gap:8px;}.btn.svelte-16bedfl {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-16bedfl {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-16bedfl:disabled {cursor:not-allowed;opacity:0.55;}"
};
ic(["click", "input"]);
// src/components/ModelTestPlayground.svelte
var f3 = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-oprjg8\"> </button>"), p3 = /* @__PURE__ */ n("<span class=\"pill svelte-oprjg8\"> </span>"), m3 = /* @__PURE__ */ n("<div class=\"reply-box svelte-oprjg8\" aria-label=\"Model test response\"><div class=\"reply-meta svelte-oprjg8\"><strong> </strong> <span class=\"pill svelte-oprjg8\"> </span> <!></div> <pre class=\"reply-text svelte-oprjg8\"> </pre></div>"), h3 = /* @__PURE__ */ n("<section class=\"panel svelte-oprjg8\" aria-label=\"Test promoted model playground\"><h3 class=\"svelte-oprjg8\">Quick Smoke-Test Playground</h3> <p class=\"muted svelte-oprjg8\">Send a single bounded prompt to your local OpenAI-compatible <code>/v1</code> endpoint to\n    sanity-check the active promoted model without leaving the console.</p> <div class=\"chip-bar svelte-oprjg8\" aria-label=\"Preset smoke-test prompts\"><span class=\"chip-label svelte-oprjg8\">Presets:</span> <!></div> <div class=\"field-row svelte-oprjg8\"><label class=\"svelte-oprjg8\">Endpoint base URL <input type=\"url\" placeholder=\"http://127.0.0.1:9337/v1\" class=\"svelte-oprjg8\"/></label> <label class=\"svelte-oprjg8\">Model to test <input placeholder=\"Qwen3-4B-Q4_K_M\" class=\"svelte-oprjg8\"/></label> <label class=\"svelte-oprjg8\">Max tokens (1–1024) <input type=\"number\" min=\"1\" max=\"1024\" class=\"svelte-oprjg8\"/></label></div> <label class=\"svelte-oprjg8\">Test prompt <textarea rows=\"3\" placeholder=\"Enter a prompt to test the model…\" class=\"svelte-oprjg8\"></textarea></label> <div class=\"row-actions svelte-oprjg8\"><button type=\"button\" class=\"btn primary svelte-oprjg8\"> </button></div> <!></section>"), g3 = {
	hash: "svelte-oprjg8",
	code: ".panel.svelte-oprjg8 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-oprjg8 h3:where(.svelte-oprjg8) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-oprjg8 {color:var(--md-muted);font-size:0.85rem;margin:0;}.field-row.svelte-oprjg8 {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-oprjg8 {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-oprjg8,\n  textarea.svelte-oprjg8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-oprjg8:focus-visible,\n  textarea.svelte-oprjg8:focus-visible,\n  .btn.svelte-oprjg8:focus-visible,\n  .chip.svelte-oprjg8:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.chip-bar.svelte-oprjg8 {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-oprjg8 {color:var(--md-muted);font-size:0.78rem;}.chip.svelte-oprjg8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}.row-actions.svelte-oprjg8 {display:flex;gap:8px;}.btn.svelte-oprjg8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-oprjg8 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-oprjg8:disabled {cursor:not-allowed;opacity:0.55;}.reply-box.svelte-oprjg8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:grid;gap:8px;padding:10px 12px;}.reply-meta.svelte-oprjg8 {align-items:center;display:flex;flex-wrap:wrap;gap:8px;font-size:0.85rem;}.pill.svelte-oprjg8 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 8px;}.reply-text.svelte-oprjg8 {font-size:0.85rem;margin:0;max-height:240px;overflow:auto;white-space:pre-wrap;word-break:break-word;}"
};
function _3(e, t) {
	ut(t, !0), tm(e, g3);
	let n = [
		{
			label: "JSON Check",
			prompt: "Return a valid JSON object {\"status\": \"ok\", \"checks\": [1, 2, 3]} and nothing else."
		},
		{
			label: "SQL Query",
			prompt: "Write a read-only SQLite SELECT query to return the top 5 customers by total order_amount from orders(customer_id, order_amount)."
		},
		{
			label: "Reasoning Sanity",
			prompt: "A server processes 12 requests/sec and pauses for 5 seconds every minute. How many requests does it complete in 1 minute? Show brief reasoning and final integer."
		}
	], r = /* @__PURE__ */ I(() => {
		let e = t.slot?.active_gguf;
		return e ? mg(e).replace(/\.gguf$/i, "") || "promoted" : "Qwen3-4B-Q4_K_M";
	}), i = /* @__PURE__ */ L("http://127.0.0.1:9337/v1"), a = /* @__PURE__ */ I(() => W(r)), o = /* @__PURE__ */ L(gi(n[0]?.prompt ?? "")), s = /* @__PURE__ */ L(256), c = /* @__PURE__ */ I(() => String(W(s) ?? "").trim()), l = /* @__PURE__ */ I(() => {
		if (W(c).length === 0) return !0;
		let e = Number(W(c));
		return Number.isInteger(e) && e >= 1 && e <= 1024;
	}), u = /* @__PURE__ */ I(() => t.busyOp === null && W(i).trim().length > 0 && W(a).trim().length > 0 && W(o).trim().length > 0 && W(l));
	var d = h3(), f = H(z(d), 4);
	mp(H(z(f), 2), 17, () => n, (e) => e.label, (e, t) => {
		var n = f3(), r = V(n, !0);
		U(() => q(r, W(t).label)), G("click", n, () => R(o, gi(W(t).prompt))), K(e, n);
	}), F(f);
	var p = H(f, 2), m = z(p), h = H(z(m));
	X(h), F(m);
	var g = H(m, 2), _ = H(z(g));
	X(_), F(g);
	var v = H(g, 2), y = H(z(v));
	X(y), F(v), F(p);
	var b = H(p, 2), x = H(z(b));
	ac(x), F(b);
	var S = H(b, 2), C = z(S), w = V(C, !0);
	F(S);
	var T = H(S, 2), E = (e) => {
		var n = m3(), r = z(n), i = z(r), a = V(i, !0), o = H(i, 2), s = V(o), c = H(o, 2), l = (e) => {
			var n = p3(), r = V(n);
			U(() => q(r, `${t.probeResult.prompt_tokens ?? ""}→${t.probeResult.completion_tokens ?? "?"} tok`)), K(e, n);
		};
		J(c, (e) => {
			t.probeResult.prompt_tokens !== null && t.probeResult.prompt_tokens !== void 0 && e(l);
		}), F(r);
		var u = V(H(r, 2), !0);
		F(n), U((e) => {
			q(a, t.probeResult.model), q(s, `${e ?? ""} ms`), q(u, t.probeResult.reply);
		}, [() => t.probeResult.latency_ms.toFixed(1)]), K(e, n);
	};
	J(T, (e) => {
		t.probeResult && e(E);
	}), F(d), U(() => {
		Z(C, "disabled", !W(u)), q(w, t.busyOp === "Test endpoint" ? "Testing…" : "Send Test Prompt");
	}), $(h, () => W(i), (e) => R(i, e)), $(_, () => W(a), (e) => R(a, e)), $(y, () => W(s), (e) => R(s, e)), $(x, () => W(o), (e) => R(o, e)), G("click", C, function() {
		t.onTestEndpoint(function(e) {
			let t = e.baseUrl.trim(), n = e.model.trim(), r = e.prompt.trim();
			if (!t) throw Error("Endpoint base URL is required.");
			if (!n) throw Error("Model identifier is required.");
			if (!r) throw Error("Test prompt is required.");
			let i = e.systemPrompt?.trim(), a = oh(e.maxTokens, "Max tokens", 1024);
			return {
				base_url: t,
				model: n,
				prompt: r,
				...i ? { system_prompt: i } : {},
				...a === void 0 ? {} : { max_tokens: a }
			};
		}({
			baseUrl: W(i),
			model: W(a),
			prompt: W(o),
			maxTokens: W(c)
		}));
	}), K(e, d), dt();
}
ic(["click"]);
// src/components/StageHfCard.svelte
var e6 = /* @__PURE__ */ n("<div class=\"kind-switch svelte-ybmjne\" role=\"group\" aria-label=\"Hugging Face repository type\"><button type=\"button\">Model Repo</button> <button type=\"button\">Dataset Repo</button></div>"), t6 = /* @__PURE__ */ n("<option></option>"), n6 = /* @__PURE__ */ n("<div class=\"field-row svelte-ybmjne\"><label class=\"svelte-ybmjne\">Base eval report JSON <input placeholder=\"staging/eval-base.json\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Tuned eval report JSON <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Output staging directory <input class=\"svelte-ybmjne\"/></label></div> <div class=\"field-row svelte-ybmjne\"><label class=\"svelte-ybmjne\">Target HF model repo ID <input placeholder=\"org/Qwen3-4B-MoA-Distill-GGUF\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Base model ID <input list=\"md-stage-hf-models\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Linked HF dataset repo ID <input placeholder=\"org/moa-distill-dataset\" class=\"svelte-ybmjne\"/></label></div> <datalist id=\"md-stage-hf-models\"></datalist> <div class=\"field-row svelte-ybmjne\"><label class=\"svelte-ybmjne\">Quantized GGUF filename <input class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Adapter directory (optional) <input placeholder=\"staging/job-run/adapter\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Quantized by (optional) <input placeholder=\"your-hf-handle\" class=\"svelte-ybmjne\"/></label></div> <div class=\"row-actions svelte-ybmjne\"><button type=\"button\" class=\"btn primary svelte-ybmjne\"> </button></div>", 1), r6 = /* @__PURE__ */ n("<div class=\"field-row svelte-ybmjne\"><label class=\"svelte-ybmjne\">Prepared dataset directory <input placeholder=\"staging/prepared\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Benchmark tasks JSONL <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Output staging directory <input class=\"svelte-ybmjne\"/></label></div> <div class=\"field-row svelte-ybmjne\"><label class=\"svelte-ybmjne\">Target HF dataset repo ID <input placeholder=\"org/moa-distill-dataset\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Linked HF model repo ID (optional) <input placeholder=\"org/Qwen3-4B-MoA-Distill-GGUF\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Domain summary (optional) <input placeholder=\"SQLite, jq, and CLI tasks\" class=\"svelte-ybmjne\"/></label></div> <div class=\"row-actions svelte-ybmjne\"><button type=\"button\" class=\"btn primary svelte-ybmjne\"> </button></div>", 1), i6 = /* @__PURE__ */ n("<!> <!>", 1), a6 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-ybmjne\">Copy Command</button>"), o6 = /* @__PURE__ */ n("<div class=\"result-box svelte-ybmjne\" aria-label=\"Staged Hugging Face bundle summary\"><div class=\"panel-hdr svelte-ybmjne\"><p class=\"muted svelte-ybmjne\">Staged to <code> </code>. Upload manually when ready:</p> <!></div> <pre class=\"cmd svelte-ybmjne\"> </pre></div>"), s6 = /* @__PURE__ */ n("<section class=\"panel svelte-ybmjne\" aria-label=\"Stage sanitized Hugging Face repository\"><div class=\"panel-hdr svelte-ybmjne\"><div><h3 class=\"svelte-ybmjne\">Stage for Hugging Face Hub</h3> <p class=\"muted svelte-ybmjne\">Generate sanitized, host-path-free Model or Dataset repo directories locally without\n        uploading or sending credentials.</p></div> <button type=\"button\" class=\"btn svelte-ybmjne\"> </button></div> <!> <!></section>"), c6 = {
	hash: "svelte-ybmjne",
	code: ".panel.svelte-ybmjne {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-ybmjne {align-items:flex-start;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.panel.svelte-ybmjne h3:where(.svelte-ybmjne) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-ybmjne {color:var(--md-muted);font-size:0.85rem;margin:0;}.kind-switch.svelte-ybmjne {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:inline-flex;justify-self:start;padding:2px;}.kind-btn.svelte-ybmjne {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:4px 10px;}.kind-btn.active.svelte-ybmjne {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.field-row.svelte-ybmjne {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(190px, 1fr));}label.svelte-ybmjne {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-ybmjne {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-ybmjne:focus-visible,\n  .btn.svelte-ybmjne:focus-visible,\n  .kind-btn.svelte-ybmjne:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-ybmjne {display:flex;gap:8px;}.btn.svelte-ybmjne {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-ybmjne {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-ybmjne:disabled {cursor:not-allowed;opacity:0.55;}.result-box.svelte-ybmjne {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:grid;gap:6px;padding:10px 12px;}.cmd.svelte-ybmjne {font-size:0.85rem;margin:0;overflow-x:auto;white-space:pre-wrap;word-break:break-all;}"
};
ic(["click", "input"]);
// src/components/ModelSlotTab.svelte
var l6 = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\"><code> </code></p>"), u6 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hqtlak\">Rollback to Previous</button>"), d6 = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Present</span>"), f6 = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Missing on Disk</span>"), p6 = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Verified</span>"), m6 = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Digest Mismatch</span>"), h6 = /* @__PURE__ */ n("<span class=\"pill svelte-1hqtlak\">Unchecked</span>"), g6 = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">(file not on disk)</span>"), _6 = /* @__PURE__ */ n("<code> </code> <!>", 1), eb = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">None recorded</span>"), tb = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Active GGUF</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Size</dt> <dd class=\"svelte-1hqtlak\"> </dd> <dt class=\"svelte-1hqtlak\">SHA-256</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Rollback Target</dt> <dd class=\"svelte-1hqtlak\"><!></dd></dl>"), nb = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\">No promoted model in <code> </code> yet. Promote a verified\n        job that passes the Go/No-Go gate to activate it here.</p>"), rb = /* @__PURE__ */ n("<option></option>"), ib = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Fused SafeTensors</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">BF16 GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">Quantized GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd></dl> <pre class=\"cmd svelte-1hqtlak\"> </pre>", 1), ab = /* @__PURE__ */ n("<div class=\"stack svelte-1hqtlak\"><section class=\"panel svelte-1hqtlak\" aria-label=\"Promoted model slot\"><div class=\"panel-hdr svelte-1hqtlak\"><div><h3 class=\"svelte-1hqtlak\">Promoted Model Slot</h3> <!></div> <!></div> <!></section> <!> <!> <!> <section class=\"panel svelte-1hqtlak\" aria-label=\"GGUF export plan preview\"><h3 class=\"svelte-1hqtlak\">GGUF Export Plan Preview</h3> <p class=\"muted svelte-1hqtlak\">Inspect the exact SafeTensors → BF16 GGUF → quantized GGUF paths and commands without\n      modifying disk.</p> <div class=\"field-row svelte-1hqtlak\"><label class=\"svelte-1hqtlak\">Base model <input list=\"md-slot-models\" class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Adapter directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Work directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Quant type <input list=\"md-quant-types\" placeholder=\"Q4_K_M\" class=\"svelte-1hqtlak\"/></label></div> <datalist id=\"md-slot-models\"></datalist> <datalist id=\"md-quant-types\"></datalist> <div class=\"row-actions svelte-1hqtlak\"><button type=\"button\" class=\"btn primary svelte-1hqtlak\">Preview Export Plan</button></div> <!></section></div>"), ob = {
	hash: "svelte-1hqtlak",
	code: ".stack.svelte-1hqtlak {display:grid;gap:14px;}.panel.svelte-1hqtlak {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hqtlak {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel.svelte-1hqtlak h3:where(.svelte-1hqtlak) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-1hqtlak {color:var(--md-muted);font-size:0.85rem;margin:0;}.kv.svelte-1hqtlak {display:grid;gap:10px 16px;grid-template-columns:minmax(130px, auto) 1fr;margin:0;}.kv.svelte-1hqtlak dt:where(.svelte-1hqtlak) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1hqtlak dd:where(.svelte-1hqtlak) {font-size:0.9rem;margin:0;word-break:break-all;}.inline-meta.svelte-1hqtlak,\n  .row-actions.svelte-1hqtlak {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.field-row.svelte-1hqtlak {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hqtlak {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hqtlak:focus-visible,\n  .btn.svelte-1hqtlak:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hqtlak {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hqtlak:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hqtlak {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hqtlak {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-1hqtlak {border-color:var(--md-bad);color:var(--md-bad);}.cmd.svelte-1hqtlak {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;white-space:pre-wrap;}"
};
ic(["click"]);
// src/components/SetupChecklist.svelte
var sb = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\">Enable idle-GPU inference observation</strong> <p class=\"svelte-jm17rt\">In <code>~/.mesh-llm/config.toml</code>, add or update <code></code> under your existing <code>[[plugin]]</code> entry for <code> </code> (or add the full stanza below if none exists), then restart:</p> <pre class=\"snippet svelte-jm17rt\"> </pre></div> <div class=\"btn-group svelte-jm17rt\"><button type=\"button\" class=\"btn svelte-jm17rt\">Copy Line</button> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Stanza</button></div></div>"), cb = /* @__PURE__ */ n(" <code> </code>)", 1), lb = /* @__PURE__ */ n("Capture inspection/pruning, dataset verification, live endpoint grading, Go/No-Go\n                comparison, and slot promotion all work on CPU. Local LoRA/DPO training requires an\n                NVIDIA CUDA or Apple Silicon GPU<!>.", 1), ub = /* @__PURE__ */ n("Missing packages: <code> </code>.\n                Bootstrap the managed worker venv with:", 1), db = /* @__PURE__ */ n("<pre class=\"snippet svelte-jm17rt\"></pre>"), fb = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-jm17rt\"> </button>"), pb = /* @__PURE__ */ n("<div class=\"btn-group svelte-jm17rt\"><!> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Command</button></div>"), mb = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\"> </strong> <p class=\"svelte-jm17rt\"><!></p> <!></div> <!></div>"), hb = /* @__PURE__ */ n("<section class=\"checklist svelte-jm17rt\" aria-label=\"Setup checklist\"><div class=\"checklist-hdr svelte-jm17rt\"><h3 class=\"svelte-jm17rt\">Setup Checklist</h3> <span class=\"sub svelte-jm17rt\">Complete these items before starting local GPU training.</span></div> <div class=\"items svelte-jm17rt\"><!> <!></div></section>"), gb = {
	hash: "svelte-jm17rt",
	code: ".checklist.svelte-jm17rt {background:var(--md-panel-strong);border:1px solid var(--md-warn);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.checklist-hdr.svelte-jm17rt {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px 12px;}.checklist-hdr.svelte-jm17rt h3:where(.svelte-jm17rt) {color:var(--md-warn);font-size:1rem;font-weight:600;margin:0;}.sub.svelte-jm17rt {color:var(--md-muted);font-size:0.85rem;}.items.svelte-jm17rt {display:grid;gap:12px;}.item.svelte-jm17rt {align-items:flex-start;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-top:12px;}.item-body.svelte-jm17rt {display:grid;flex:1;gap:6px;min-width:240px;}.item-body.svelte-jm17rt strong:where(.svelte-jm17rt) {font-size:0.9rem;}.item-body.svelte-jm17rt p:where(.svelte-jm17rt) {color:var(--md-muted);font-size:0.85rem;margin:0;}.snippet.svelte-jm17rt {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;}.btn-group.svelte-jm17rt {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-jm17rt {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-jm17rt {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-jm17rt:disabled {cursor:not-allowed;opacity:0.5;}.btn.svelte-jm17rt:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
ic(["click"]);
// src/components/StatusCards.svelte
var _b = /* @__PURE__ */ n("<span> </span>"), e8 = /* @__PURE__ */ n("· Job: <code class=\"svelte-197eovd\"> </code>", 1), t8 = /* @__PURE__ */ n("· Auto-Distill on <!>", 1), n8 = /* @__PURE__ */ n(" <!> <!>", 1), r8 = /* @__PURE__ */ n("<span class=\"pill svelte-197eovd\">Unified</span>"), i8 = /* @__PURE__ */ n(" <!>", 1), a8 = /* @__PURE__ */ n("<!> <!> <!> <!>", 1), o8 = /* @__PURE__ */ n("<!> <!>", 1), s8 = /* @__PURE__ */ n("<section class=\"stats svelte-197eovd\" aria-label=\"System overview\"><div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Supervisor</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Compute &amp; Storage</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Toolchain &amp; Worker</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div></section>"), c8 = {
	hash: "svelte-197eovd",
	code: ".stats.svelte-197eovd {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.stat.svelte-197eovd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-197eovd {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.v.svelte-197eovd {font-size:1rem;font-weight:600;}.hint.svelte-197eovd {color:var(--md-muted);font-size:0.85rem;line-height:1.4;}code.svelte-197eovd {color:var(--md-fg);font-size:0.85rem;}.pill.svelte-197eovd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-197eovd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-197eovd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-197eovd {border-color:var(--md-bad);color:var(--md-bad);}"
}, 
// src/components/SystemDiagnosticsCard.svelte
l8 = /* @__PURE__ */ n("<span class=\"muted svelte-1o18m09\"> </span>"), u8 = /* @__PURE__ */ n("<dl class=\"kv svelte-1o18m09\"><dt class=\"svelte-1o18m09\">Inference Preemption</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Auto-Resume Cooldown</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Max GPU / SoC Temp</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Max Board / GPU Power</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Min Free Disk</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Max Wall Time</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Auto-Distill</dt> <dd class=\"svelte-1o18m09\"><span> </span> <!></dd> <dt class=\"svelte-1o18m09\">Jobs Directory</dt> <dd class=\"svelte-1o18m09\"><code> </code></dd></dl>"), d8 = /* @__PURE__ */ n("<p class=\"muted svelte-1o18m09\">Waiting for supervisor status…</p>"), f8 = /* @__PURE__ */ n("<span class=\"pill good svelte-1o18m09\">Jetson Tegra</span>"), p8 = /* @__PURE__ */ n("<span class=\"pill svelte-1o18m09\">Unified</span>"), m8 = /* @__PURE__ */ n("<div class=\"gpu-line svelte-1o18m09\"><strong> </strong> <!></div>"), h8 = /* @__PURE__ */ n("<span class=\"muted svelte-1o18m09\">No CUDA/Metal GPU detected (CPU-only host)</span>"), g8 = /* @__PURE__ */ n("<dl class=\"kv svelte-1o18m09\"><dt class=\"svelte-1o18m09\">Platform</dt> <dd class=\"svelte-1o18m09\"> <!></dd> <dt class=\"svelte-1o18m09\">GPUs</dt> <dd class=\"svelte-1o18m09\"><!></dd> <dt class=\"svelte-1o18m09\">RAM</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Swap Free</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Free Disk</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Temperature</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Board / GPU Power</dt> <dd class=\"svelte-1o18m09\"> </dd></dl>"), _8 = /* @__PURE__ */ n("<p class=\"muted svelte-1o18m09\">Probing host hardware…</p>"), ex = /* @__PURE__ */ n("<span class=\"pill good svelte-1o18m09\">CUDA Ready</span>"), tx = /* @__PURE__ */ n("<span class=\"pill good svelte-1o18m09\">Apple Silicon MLX</span>"), nx = /* @__PURE__ */ n("<span class=\"pill warn svelte-1o18m09\">CPU / Not Ready</span>"), rx = /* @__PURE__ */ n("<span> </span>"), ix = /* @__PURE__ */ n("<dl class=\"kv svelte-1o18m09\"><dt class=\"svelte-1o18m09\">Worker Python</dt> <dd class=\"svelte-1o18m09\"><code> </code> <!></dd> <dt class=\"svelte-1o18m09\">Backend</dt> <dd class=\"svelte-1o18m09\"><!></dd> <dt class=\"svelte-1o18m09\">Quantizers</dt> <dd class=\"pill-list svelte-1o18m09\"><span> </span> <span> </span></dd> <dt class=\"svelte-1o18m09\">Host Binaries</dt> <dd class=\"svelte-1o18m09\"><code> </code> <!> <!></dd></dl> <div class=\"pill-list svelte-1o18m09\" aria-label=\"Python worker package availability\"></div>", 1), ax = /* @__PURE__ */ n("<p class=\"muted svelte-1o18m09\">Checking Python worker packages…</p>"), ox = /* @__PURE__ */ n("<section class=\"panel svelte-1o18m09\" aria-label=\"System diagnostics and active guardrails\"><div class=\"panel-hdr svelte-1o18m09\"><div><h3 class=\"svelte-1o18m09\">System Diagnostics &amp; Active Guardrails</h3> <p class=\"muted svelte-1o18m09\">Live hardware telemetry, Python worker toolchain, and admission limits. Edit guardrails or\n        Auto-Distill under Mesh-LLM Settings → Integrations → Distillation Guardrails.</p></div> <button type=\"button\" class=\"btn svelte-1o18m09\">Close</button></div> <div class=\"diag-grid svelte-1o18m09\"><div class=\"subcard svelte-1o18m09\"><h4 class=\"svelte-1o18m09\">Guardrails &amp; Auto-Distill</h4> <!></div> <div class=\"subcard svelte-1o18m09\"><h4 class=\"svelte-1o18m09\">Compute, Memory &amp; Sensors</h4> <!></div> <div class=\"subcard svelte-1o18m09\"><h4 class=\"svelte-1o18m09\">Worker &amp; Export Toolchain</h4> <!></div></div></section>"), sx = {
	hash: "svelte-1o18m09",
	code: ".panel.svelte-1o18m09 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1o18m09 {align-items:flex-start;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.panel.svelte-1o18m09 h3:where(.svelte-1o18m09),\n  .panel.svelte-1o18m09 h4:where(.svelte-1o18m09) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-1o18m09 {color:var(--md-muted);font-size:0.85rem;margin:0;}.diag-grid.svelte-1o18m09 {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));}.subcard.svelte-1o18m09 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.kv.svelte-1o18m09 {display:grid;gap:6px 12px;grid-template-columns:minmax(110px, auto) 1fr;margin:0;}.kv.svelte-1o18m09 dt:where(.svelte-1o18m09) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1o18m09 dd:where(.svelte-1o18m09) {font-size:0.85rem;margin:0;word-break:break-word;}.gpu-line.svelte-1o18m09 {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.pill-list.svelte-1o18m09 {display:flex;flex-wrap:wrap;gap:6px;}.pill.svelte-1o18m09 {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1o18m09 {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1o18m09 {border-color:var(--md-warn);color:var(--md-warn);}.pill.neutral.svelte-1o18m09 {border-color:var(--md-border);color:var(--md-muted);}.btn.svelte-1o18m09 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1o18m09:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
ic(["click"]);
// src/components/WorkflowGuideBanner.svelte
var cx = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-23jk41\"> </button>"), lx = /* @__PURE__ */ n("<li class=\"svelte-23jk41\"><div class=\"extra-copy svelte-23jk41\"><strong> </strong> <code class=\"tool-tag svelte-23jk41\"> </code> <span class=\"muted svelte-23jk41\"> </span></div> <button type=\"button\" class=\"btn svelte-23jk41\"> </button></li>"), ux = /* @__PURE__ */ n("<ol class=\"extra-steps svelte-23jk41\"></ol>"), dx = /* @__PURE__ */ n("<section class=\"guide-banner svelte-23jk41\" aria-label=\"Recommended next step\"><div class=\"guide-main svelte-23jk41\"><div class=\"guide-head svelte-23jk41\"><span class=\"pill accent svelte-23jk41\">Next Step</span> <strong> </strong> <code class=\"tool-tag svelte-23jk41\"> </code></div> <p class=\"muted svelte-23jk41\"> </p></div> <div class=\"guide-actions svelte-23jk41\"><button type=\"button\" class=\"btn primary svelte-23jk41\"> </button> <!> <button type=\"button\" class=\"btn svelte-23jk41\">Hide</button></div> <!></section>"), fx = {
	hash: "svelte-23jk41",
	code: ".guide-banner.svelte-23jk41 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:10px;padding:12px 16px;}.guide-main.svelte-23jk41 {display:grid;gap:4px;}.guide-head.svelte-23jk41 {align-items:center;display:flex;flex-wrap:wrap;font-size:0.9rem;gap:8px;}.guide-actions.svelte-23jk41 {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.muted.svelte-23jk41 {color:var(--md-muted);font-size:0.85rem;margin:0;}.pill.svelte-23jk41 {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.accent.svelte-23jk41 {border-color:var(--md-accent);color:var(--md-accent);}.tool-tag.svelte-23jk41 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-muted);font-size:0.78rem;padding:2px 6px;}.extra-steps.svelte-23jk41 {border-top:1px solid var(--md-border-soft);display:grid;gap:8px;list-style:none;margin:0;padding:10px 0 0;}.extra-steps.svelte-23jk41 li:where(.svelte-23jk41) {align-items:center;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.extra-copy.svelte-23jk41 {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:6px;}.btn.svelte-23jk41 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-23jk41 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-23jk41:disabled {cursor:not-allowed;opacity:0.55;}.btn.svelte-23jk41:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
ic(["click"]);
// src/DistillPage.svelte
var px = /* @__PURE__ */ n("<span class=\"ver svelte-1qah6rb\"> </span>"), mx = /* @__PURE__ */ n("<button type=\"button\">Evaluate &amp; Gate</button>"), hx = /* @__PURE__ */ n("<button type=\"button\">Model Slot</button>"), gx = /* @__PURE__ */ n("<span> </span>"), _x = /* @__PURE__ */ n("<div><div class=\"alert-body svelte-1qah6rb\"><strong> </strong> <!></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Dismiss</button></div>"), e5 = /* @__PURE__ */ n("<code class=\"slot-strip-name svelte-1qah6rb\"> </code> <span> </span>", 1), t5 = /* @__PURE__ */ n("<span class=\"slot-strip-empty svelte-1qah6rb\">No promoted model yet</span>"), n5 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1qah6rb\">Rollback</button>"), r5 = /* @__PURE__ */ n("<section class=\"slot-strip svelte-1qah6rb\" aria-label=\"Promoted model slot summary\"><div class=\"slot-strip-info svelte-1qah6rb\"><span class=\"slot-strip-label svelte-1qah6rb\">Promoted Slot</span> <!></div> <div class=\"slot-strip-actions svelte-1qah6rb\"><button type=\"button\" class=\"btn svelte-1qah6rb\"> </button> <!> <button type=\"button\" class=\"btn svelte-1qah6rb\">Slot Details</button></div></section> <!>", 1), i5 = /* @__PURE__ */ n("<!> <!>", 1), a5 = /* @__PURE__ */ n("<div class=\"shell svelte-1qah6rb\"><header class=\"page-hdr svelte-1qah6rb\"><div><div class=\"title-row svelte-1qah6rb\"><h2 class=\"svelte-1qah6rb\"> </h2> <!></div> <p class=\"sub svelte-1qah6rb\">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <div class=\"hdr-actions svelte-1qah6rb\"><div class=\"mode-switch svelte-1qah6rb\" role=\"group\" aria-label=\"View mode\"><button type=\"button\">Simple</button> <button type=\"button\">Advanced</button></div> <button type=\"button\">Diagnostics</button> <button type=\"button\" class=\"btn svelte-1qah6rb\">Refresh</button></div></header> <!> <!> <!> <!> <nav class=\"tabs svelte-1qah6rb\" aria-label=\"Distillation views\"><button type=\"button\"> </button> <!> <button type=\"button\"> </button> <!></nav> <!> <!> <div><!></div> <div><!></div> <div><!></div></div>"), o5 = {
	hash: "svelte-1qah6rb",
	code: ".shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;width:100%;}.page-hdr.svelte-1qah6rb {align-items:flex-start;border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-bottom:12px;}.title-row.svelte-1qah6rb {align-items:center;display:flex;gap:8px;}.page-hdr.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:600;margin:0;}.ver.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.sub.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;margin:4px 0 0;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;padding-bottom:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.9rem;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.hdr-actions.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.mode-switch.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:inline-flex;padding:2px;}.mode-btn.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:4px 10px;}.mode-btn.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.mode-btn.svelte-1qah6rb:focus-visible,\n  .tab.svelte-1qah6rb:focus-visible,\n  .btn.svelte-1qah6rb:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.slot-strip.svelte-1qah6rb {align-items:center;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;padding:10px 14px;}.slot-strip-info.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;min-width:0;}.slot-strip-label.svelte-1qah6rb {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;}.slot-strip-name.svelte-1qah6rb {font-size:0.85rem;font-weight:600;}.slot-strip-empty.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;}.slot-strip-actions.svelte-1qah6rb {display:flex;flex-wrap:wrap;gap:8px;}.pill.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.active-btn.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-accent);color:var(--md-fg);font-weight:600;}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.alert.svelte-1qah6rb {align-items:flex-start;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);display:flex;flex-wrap:wrap;font-size:0.85rem;gap:10px;justify-content:space-between;padding:10px 12px;}.alert-body.svelte-1qah6rb {display:grid;gap:2px;min-width:0;}.alert.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.alert.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.alert.bad.svelte-1qah6rb {border-color:var(--md-bad);color:var(--md-bad);}"
};
function s5(e, t) {
	ut(t, !0), tm(e, o5);
	let n = /* @__PURE__ */ L(gi(function() {
		try {
			return window.localStorage.getItem("mesh-distill.ui-mode") === "advanced" ? "advanced" : "simple";
		} catch {
			return "simple";
		}
	}())), r = /* @__PURE__ */ L("jobs"), i = /* @__PURE__ */ L(!0), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(!1);
	function s(e) {
		R(n, gi(e)), function(e) {
			try {
				window.localStorage.setItem(pg, e);
			} catch {}
		}(e), e === "simple" && (W(r) === "evaluate" || W(r) === "slot") && R(r, "jobs");
	}
	let c = /* @__PURE__ */ L(null), l = /* @__PURE__ */ L(null), u = /* @__PURE__ */ L(null), d = /* @__PURE__ */ L(null), f = /* @__PURE__ */ L(null), m = /* @__PURE__ */ L(cg), h = /* @__PURE__ */ L(null), g = /* @__PURE__ */ L([]), _ = /* @__PURE__ */ L(null), v = /* @__PURE__ */ L(null), y = /* @__PURE__ */ L(null), b = /* @__PURE__ */ L(80), x = /* @__PURE__ */ L(null), S = /* @__PURE__ */ L(null), C = /* @__PURE__ */ L(null), w = /* @__PURE__ */ L(null), T = /* @__PURE__ */ L(null), E = /* @__PURE__ */ L(null), D = /* @__PURE__ */ L(null), O = /* @__PURE__ */ L([]), k = /* @__PURE__ */ L(gi([])), ee = /* @__PURE__ */ L(null), A = /* @__PURE__ */ L(null), te = /* @__PURE__ */ L(null), j = /* @__PURE__ */ L([]), ne = /* @__PURE__ */ L(null), re = /* @__PURE__ */ L(null), ie = 0, ae = !0, M = null, oe = 0, se = 0;
	async function ce(e = !1, n = !1) {
		if (n && (M !== null || document.hidden)) return;
		M?.abort();
		let r = new AbortController();
		M = r;
		try {
			let n = [
				ch(t.host, "status", {}, r.signal),
				ch(t.host, "list_jobs", {}, r.signal),
				ch(t.host, "slot_status", {}, r.signal)
			];
			e && (n.push(ch(t.host, "check", {}, r.signal)), n.push(ch(t.host, "list_profiles", {}, r.signal).catch(() => null)), n.push(ch(t.host, "discover_paths", {}, r.signal).catch(() => null)), n.push(ch(t.host, "list_reports", W(k).length > 0 ? { extra_paths: W(k) } : {}, r.signal).catch(() => null)), n.push(ch(t.host, "workflow_guide", { include_guide_markdown: !1 }, r.signal).catch(() => null)));
			let [i, a, o, s, l, u, p, x] = await Promise.all(n);
			if (!ae || r.signal.aborted) return;
			R(d, i), R(g, (a.jobs ?? []).slice()), R(_, o), s && R(f, s);
			let S = l?.profiles;
			S && S.length > 0 && R(m, S.slice()), u && R(h, u);
			let C = p?.reports;
			C && R(O, C.slice()), x && R(te, x);
			let w = W(v);
			if (w) {
				let e = ++se, n = await ch(t.host, "job_logs", {
					job_id: w,
					lines: W(b)
				}, r.signal);
				if (!ae || r.signal.aborted) return;
				W(v) === w && e === se && R(y, n);
			}
			oe = 0, (W(c)?.title === "Refresh failed" || W(c)?.title === "Connection interrupted") && R(c, null);
		} catch (e) {
			if (r.signal.aborted || !ae) return;
			n ? (oe += 1) >= 2 && R(c, {
				tone: "warn",
				title: "Connection interrupted",
				detail: `Retrying automatically… (${ag(e)})`
			}) : (oe = 0, R(c, {
				tone: "bad",
				title: "Refresh failed",
				detail: ag(e)
			}));
		} finally {
			M === r && (M = null), ae && !r.signal.aborted && R(i, !1);
		}
	}
	function le(e, n, r) {
		R(c, {
			tone: e,
			title: n,
			detail: r
		}), t.host.notifications.show({
			title: n,
			description: r,
			tone: e === "good" ? "success" : e === "bad" ? "error" : "warning"
		});
	}
	async function P(e, t, n = null, r = !1) {
		R(l, gi(e)), R(u, gi(n)), R(c, null);
		try {
			return await t(), await ce(r, !1), !0;
		} catch (t) {
			let n = ag(t);
			return le("bad", `${e} failed`, n), !1;
		} finally {
			R(l, null), R(u, null);
		}
	}
	function ue() {
		P("Setup worker", async () => {
			let e = await ch(t.host, "setup_worker", {
				backend: "auto",
				dry_run: !1
			});
			le("good", "Worker environment ready", `${e.backend} venv at ${e.venv_dir}`);
		}, null, !0);
	}
	async function pe(e, n) {
		let r = ++se;
		try {
			let i = await ch(t.host, "job_logs", {
				job_id: e,
				lines: n
			});
			if (!ae || W(v) !== e || r !== se) return;
			R(y, i);
		} catch (t) {
			if (!ae || W(v) !== e || r !== se) return;
			R(y, null), R(c, {
				tone: "bad",
				title: "Failed loading logs",
				detail: ag(t)
			});
		}
	}
	async function me(e) {
		W(v) === e ? (se += 1, R(v, null), R(y, null)) : (R(v, gi(e)), R(y, null), await pe(e, W(b)));
	}
	function he(e) {
		R(b, gi(e)), W(v) && pe(W(v), e);
	}
	function ge() {
		let e = W(v);
		if (!e) return;
		let n = ++se;
		ch(t.host, "job_logs", {
			job_id: e,
			lines: W(b)
		}).then((t) => {
			ae && W(v) === e && n === se && R(y, t);
		}).catch(() => {});
	}
	function _e(e) {
		P("Run job", async () => {
			await ch(t.host, "run_job", { job_id: e }), le("good", "Training started", e);
		}, e);
	}
	function et(e) {
		P("Cancel job", async () => {
			await ch(t.host, "cancel_job", { job_id: e }), le("warn", "Job cancelled", e);
		}, e);
	}
	function tt(e) {
		P("Promote job", async () => {
			await ch(t.host, "promote_job", e), le("good", "Model promoted", e.job_id);
		}, e.job_id);
	}
	function nt(e) {
		P("Delete job", async () => {
			await ch(t.host, "delete_job", { job_id: e }), W(v) === e && (R(v, null), R(y, null)), le("good", "Job deleted", `${e} removed from job list (artifacts on disk kept)`);
		}, e);
	}
	function rt(e) {
		P("Verify bundle", async () => {
			let n = await ch(t.host, "verify_bundle", { path: e });
			R(x, n), t.host.notifications.show({
				title: `Bundle ${n.status}`,
				description: n.manifest_path,
				tone: n.status === "verified" ? "success" : "warning"
			});
		});
	}
	function it(e) {
		let t = e.spec.post_train?.promote, n = W(h)?.eval_report_paths ?? [], i = t?.base_report_path ?? n.find((e) => e.toLowerCase().includes("base")) ?? n[0], a = t?.tuned_report_path ?? n.find((t) => t.toLowerCase().includes("tuned") || t.startsWith(e.spec.output_dir)) ?? n.find((e) => e !== i);
		ie += 1, R(re, {
			id: ie,
			basePath: i,
			tunedPath: a
		}), s("advanced"), R(r, "evaluate");
	}
	function at() {
		P("Rollback slot", async () => {
			await ch(t.host, "rollback"), t.host.notifications.show({
				title: "Rolled back active model slot",
				tone: "info"
			});
		});
	}
	function ot(e) {
		P("Test endpoint", async () => {
			R(ee, await ch(t.host, "test_endpoint", e)), le("good", "Model responded", `${W(ee).model} · ${W(ee).latency_ms.toFixed(1)} ms`);
		});
	}
	async function st(e, n) {
		try {
			await navigator.clipboard.writeText(n), t.host.notifications.show({
				title: `${e} copied`,
				tone: "success"
			});
		} catch {
			t.host.notifications.show({
				title: "Could not access clipboard",
				description: "Select and copy the snippet manually.",
				tone: "warning"
			});
		}
	}
	ih(() => {
		ae = !0, ce(!0, !1);
		let e = window.setInterval(() => {
			ce(!1, !0);
		}, 3e3);
		return () => {
			ae = !1, M?.abort(), M = null, window.clearInterval(e);
		};
	});
	var ct = a5();
	nf("storage", ta, function(e) {
		if (e.key !== "mesh-distill.ui-mode") return;
		let t = e.newValue === "advanced" ? "advanced" : "simple";
		R(n, gi(t)), t === "simple" && (W(r) === "evaluate" || W(r) === "slot") && R(r, "jobs");
	}), nf("visibilitychange", na, function() {
		!document.hidden && ae && ce(!1, !0);
	});
	var lt = z(ct), ft = z(lt), mt = z(ft), ht = z(mt), gt = V(ht, !0), en = H(ht, 2), tn = (e) => {
		var t = px(), n = V(t);
		U(() => q(n, `v${W(d).version ?? ""}`)), K(e, t);
	};
	J(en, (e) => {
		W(d)?.version && e(tn);
	}), F(mt), fe(2), F(ft);
	var nn = H(ft, 2), rn = z(nn), an = z(rn), on = H(an, 2);
	F(rn);
	var sn = H(rn, 2), cn = H(sn, 2);
	F(nn), F(lt);
	var ln = H(lt, 2);
	(function(e, t) {
		ut(t, !0), tm(e, c8);
		let n = /* @__PURE__ */ I(() => t.status ? eg(t.status.supervisor) : null), r = /* @__PURE__ */ I(() => t.preflight?.gpus?.[0] ?? null), i = /* @__PURE__ */ I(() => t.preflight ? t.preflight.skippy_quantize_found ? "skippy-quantize" : t.preflight.llama_quantize_found ? "llama-quantize" : "no quantizer" : null);
		var a = s8(), o = z(a), s = H(z(o), 2), c = z(s), l = (e) => {
			var t = _b(), r = V(t, !0);
			U(() => {
				Y(t, 1, `pill ${W(n).tone ?? ""}`, "svelte-197eovd"), q(r, W(n).pillLabel);
			}), K(e, t);
		}, u = (e) => {
			K(e, df("—"));
		};
		J(c, (e) => {
			W(n) ? e(l) : e(u, -1);
		}), F(s);
		var d = H(s, 2), f = z(d), p = (e) => {
			var n = n8(), r = B(n), i = H(r), a = (e) => {
				var n = e8(), r = V(H(B(n)), !0);
				U(() => q(r, t.status.supervisor.active_job_id)), K(e, n);
			};
			J(i, (e) => {
				t.status.supervisor.active_job_id && e(a);
			});
			var o = H(i, 2), s = (e) => {
				var n = t8(), r = H(B(n)), i = (e) => {
					var n = df();
					U(() => q(n, `(${t.status.supervisor.auto_distill_last_status ?? ""})`)), K(e, n);
				};
				J(r, (e) => {
					t.status.supervisor.auto_distill_last_status && e(i);
				}), K(e, n);
			};
			J(o, (e) => {
				t.status.supervisor.auto_distill_enabled && e(s);
			}), U(() => q(r, `Preemptions: ${t.status.supervisor.preemptions_total ?? ""}
        · Active inferences: ${t.status.supervisor.active_inference_count ?? ""} `)), K(e, n);
		}, m = (e) => {
			K(e, df("Waiting for supervisor status…"));
		};
		J(f, (e) => {
			t.status ? e(p) : e(m, -1);
		}), F(d), F(o);
		var h = H(o, 2), g = H(z(h), 2), _ = z(g), v = (e) => {
			var t = i8(), n = B(t), i = H(n), a = (e) => {
				K(e, r8());
			};
			J(i, (e) => {
				W(r).unified_memory && e(a);
			}), U(() => q(n, `${W(r).name ?? ""} `)), K(e, t);
		}, y = (e) => {
			var n = df();
			U(() => q(n, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""}`)), K(e, n);
		}, b = (e) => {
			K(e, df("—"));
		};
		J(_, (e) => {
			W(r) ? e(v) : t.preflight ? e(y, 1) : e(b, -1);
		}), F(g);
		var x = H(g, 2), S = z(x), C = (e) => {
			var n = a8(), i = B(n), a = (e) => {
				var n = df();
				U((e) => q(n, `Unified Mem: ${e ?? ""} free`), [() => ng(t.preflight.mem_available_mib)]), K(e, n);
			}, o = (e) => {
				var n = i8(), i = B(n), a = H(i), o = (e) => {
					var t = df();
					U((e) => q(t, `· VRAM: ${e ?? ""} free`), [() => ng(W(r).vram_free_mib)]), K(e, t);
				};
				J(a, (e) => {
					W(r)?.vram_free_mib != null && e(o);
				}), U((e) => q(i, `RAM: ${e ?? ""} free `), [() => ng(t.preflight.mem_available_mib)]), K(e, n);
			};
			J(i, (e) => {
				W(r)?.unified_memory ? e(a) : e(o, -1);
			});
			var s = H(i, 2), c = (e) => {
				var n = df();
				U((e) => q(n, `· Disk: ${e ?? ""} free`), [() => ng(t.preflight.free_disk_mib)]), K(e, n);
			};
			J(s, (e) => {
				t.preflight.free_disk_mib != null && e(c);
			});
			var l = H(s, 2), u = (e) => {
				var n = df();
				U(() => q(n, `· ${t.preflight.max_temp_celsius ?? ""}°C`)), K(e, n);
			};
			J(l, (e) => {
				t.preflight.max_temp_celsius != null && e(u);
			});
			var d = H(l, 2), f = (e) => {
				var n = df();
				U((e) => q(n, `· ${e ?? ""} W`), [() => (t.preflight.board_power_mw / 1e3).toFixed(1)]), K(e, n);
			};
			J(d, (e) => {
				t.preflight.board_power_mw != null && e(f);
			}), K(e, n);
		}, w = (e) => {
			K(e, df("Probing host hardware…"));
		};
		J(S, (e) => {
			t.preflight ? e(C) : e(w, -1);
		}), F(x), F(h);
		var T = H(h, 2), E = H(z(T), 2), D = z(E), O = (e) => {
			var n = _b(), r = V(n, !0);
			U(() => {
				Y(n, 1, `pill ${t.preflight.worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-197eovd"), q(r, t.preflight.worker_deps.ready_to_train ? "Worker Ready" : "Missing Deps");
			}), K(e, n);
		}, k = (e) => {
			K(e, df("—"));
		};
		J(D, (e) => {
			t.preflight ? e(O) : e(k, -1);
		}), F(E);
		var ee = H(E, 2), A = z(ee), te = (e) => {
			var n = o8(), r = B(n), a = (e) => {
				var n = df();
				U(() => q(n, `Missing ${t.preflight.worker_deps.missing_deps.length ?? ""} Python packages`)), K(e, n);
			}, o = (e) => {
				var n = df();
				U(() => q(n, `PyTorch ${t.preflight.worker_deps.torch_version ?? ""}`)), K(e, n);
			}, s = (e) => {
				K(e, df("MLX backend"));
			}, c = (e) => {
				K(e, df("Worker configured"));
			};
			J(r, (e) => {
				t.preflight.worker_deps.missing_deps.length > 0 ? e(a) : t.preflight.worker_deps.torch_version ? e(o, 1) : t.preflight.mlx_lm_found ? e(s, 2) : e(c, -1);
			});
			var l = H(r, 2), u = (e) => {
				var t = df();
				U(() => q(t, `· ${W(i) ?? ""}`)), K(e, t);
			};
			J(l, (e) => {
				W(i) && e(u);
			}), K(e, n);
		}, j = (e) => {
			K(e, df("Checking worker environment…"));
		};
		J(A, (e) => {
			t.preflight ? e(te) : e(j, -1);
		}), F(ee), F(T), F(a), K(e, a), dt();
	})(ln, {
		get status() {
			return W(d);
		},
		get preflight() {
			return W(f);
		}
	});
	var un = H(ln, 2), dn = (e) => {
		(function(e, t) {
			ut(t, !0), tm(e, sx);
			let n = /* @__PURE__ */ I(() => t.status?.supervisor ?? null), r = /* @__PURE__ */ I(() => t.preflight?.worker_deps ?? null), i = /* @__PURE__ */ I(() => W(r) ? [
				{
					name: "torch",
					ok: !!W(r).torch_version
				},
				{
					name: "transformers",
					ok: W(r).transformers_found
				},
				{
					name: "peft",
					ok: W(r).peft_found
				},
				{
					name: "trl",
					ok: W(r).trl_found
				},
				{
					name: "bitsandbytes",
					ok: W(r).bitsandbytes_found
				},
				{
					name: "datasets",
					ok: W(r).datasets_found
				},
				{
					name: "accelerate",
					ok: W(r).accelerate_found
				},
				{
					name: "mlx_lm",
					ok: W(r).mlx_lm_found
				}
			] : []);
			var a = ox(), o = z(a), s = H(z(o), 2);
			F(o);
			var c = H(o, 2), l = z(c), u = H(z(l), 2), d = (e) => {
				var r = u8(), i = H(z(r), 2), a = V(i, !0), o = H(i, 4), s = V(o, !0), c = H(o, 4), l = V(c, !0), u = H(c, 4), d = V(u, !0), f = H(u, 4), p = V(f, !0), m = H(f, 4), h = V(m, !0), g = H(m, 4), _ = z(g), v = V(_, !0), y = H(_, 2), b = (e) => {
					var t = l8(), r = V(t, !0);
					U(() => q(r, W(n).auto_distill_last_status)), K(e, t);
				};
				J(y, (e) => {
					W(n).auto_distill_last_status && e(b);
				}), F(g);
				var x = H(g, 4), S = V(z(x), !0);
				F(x), F(r), U((e) => {
					q(a, W(n).preempt_policy === "preempt_on_inference" ? "Enabled (yields immediately)" : "Allow concurrent"), q(s, W(n).auto_resume_idle_secs > 0 ? `${W(n).auto_resume_idle_secs} s` : "Disabled"), q(l, W(n).max_temp_celsius ? `${W(n).max_temp_celsius}°C` : "No ceiling"), q(d, e), q(p, W(n).min_free_disk_gib ? `${W(n).min_free_disk_gib} GiB` : "No ceiling"), q(h, W(n).max_wall_secs ? `${W(n).max_wall_secs} s` : "No ceiling"), Y(_, 1, rp(["pill", W(n).auto_distill_enabled ? "good" : "neutral"]), "svelte-1o18m09"), q(v, W(n).auto_distill_enabled ? "Enabled" : "Off"), q(S, t.status?.jobs_dir ?? "—");
				}, [() => W(n).max_power_mw ? `${(W(n).max_power_mw / 1e3).toFixed(1)} W` : "No ceiling"]), K(e, r);
			}, f = (e) => {
				K(e, d8());
			};
			J(u, (e) => {
				W(n) ? e(d) : e(f, -1);
			}), F(l);
			var p = H(l, 2), m = H(z(p), 2), h = (e) => {
				var n = g8(), r = H(z(n), 2), i = z(r), a = H(i), o = (e) => {
					K(e, f8());
				};
				J(a, (e) => {
					t.preflight.jetson_tegra && e(o);
				}), F(r);
				var s = H(r, 4), c = z(s), l = (e) => {
					var n = ff();
					mp(B(n), 17, () => t.preflight.gpus, (e) => e.name, (e, t) => {
						var n = m8(), r = z(n), i = V(r, !0), a = H(r, 2), o = (e) => {
							K(e, p8());
						}, s = (e) => {
							var n = l8(), r = V(n);
							U((e, t) => q(r, `${e ?? ""} / ${t ?? ""} VRAM`), [() => ng(W(t).vram_free_mib), () => ng(W(t).vram_total_mib)]), K(e, n);
						};
						J(a, (e) => {
							W(t).unified_memory ? e(o) : W(t).vram_total_mib != null && e(s, 1);
						}), F(n), U(() => q(i, W(t).name)), K(e, n);
					}), K(e, n);
				}, u = (e) => {
					K(e, h8());
				};
				J(c, (e) => {
					t.preflight.gpus.length > 0 ? e(l) : e(u, -1);
				}), F(s);
				var d = H(s, 4), f = V(d), p = H(d, 4), m = V(p, !0), h = H(p, 4), g = V(h, !0), _ = H(h, 4), v = V(_, !0), y = V(H(_, 4), !0);
				F(n), U((e, n, r, a, o) => {
					q(i, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""} `), q(f, `${e ?? ""} free / ${n ?? ""} total`), q(m, r), q(g, a), q(v, t.preflight.max_temp_celsius == null ? "—" : `${t.preflight.max_temp_celsius}°C`), q(y, o);
				}, [
					() => ng(t.preflight.mem_available_mib),
					() => ng(t.preflight.mem_total_mib),
					() => ng(t.preflight.swap_free_mib),
					() => ng(t.preflight.free_disk_mib),
					() => t.preflight.board_power_mw == null ? "—" : `${(t.preflight.board_power_mw / 1e3).toFixed(2)} W`
				]), K(e, n);
			}, g = (e) => {
				K(e, _8());
			};
			J(m, (e) => {
				t.preflight ? e(h) : e(g, -1);
			}), F(p);
			var _ = H(p, 2), v = H(z(_), 2), y = (e) => {
				var n = ix(), a = B(n), o = H(z(a), 2), s = z(o), c = V(s, !0), l = H(s, 2), u = (e) => {
					var n = l8(), r = V(n);
					U(() => q(r, `(${t.preflight.worker_python_version ?? ""})`)), K(e, n);
				};
				J(l, (e) => {
					t.preflight.worker_python_version && e(u);
				}), F(o);
				var d = H(o, 4), f = z(d), p = (e) => {
					K(e, ex());
				}, m = (e) => {
					K(e, tx());
				}, h = (e) => {
					K(e, nx());
				};
				J(f, (e) => {
					W(r).cuda_available ? e(p) : W(r).mlx_lm_found ? e(m, 1) : e(h, -1);
				}), F(d);
				var g = H(d, 4), _ = z(g), v = V(_), y = H(_, 2), b = V(y);
				F(g);
				var x = H(g, 4), S = z(x), C = V(S, !0), w = H(S, 2), T = (e) => {
					var n = l8(), r = V(n);
					U(() => q(r, `(${t.preflight.mesh_llm_version ?? ""})`)), K(e, n);
				};
				J(w, (e) => {
					t.preflight.mesh_llm_version && e(T);
				});
				var E = H(w, 2), D = (e) => {
					var n = l8(), r = V(n);
					U(() => q(r, `· ${t.preflight.jq_version ?? ""}`)), K(e, n);
				};
				J(E, (e) => {
					t.preflight.jq_version && e(D);
				}), F(x), F(a);
				var O = H(a, 2);
				mp(O, 21, () => W(i), (e) => e.name, (e, t) => {
					var n = rx(), r = V(n);
					U(() => {
						Y(n, 1, rp(["pill", W(t).ok ? "good" : "warn"]), "svelte-1o18m09"), q(r, `${W(t).name ?? ""}: ${W(t).ok ? "ok" : "missing"}`);
					}), K(e, n);
				}), F(O), U(() => {
					q(c, W(r).resolved_python), Y(_, 1, rp(["pill", t.preflight.llama_quantize_found ? "good" : "neutral"]), "svelte-1o18m09"), q(v, `llama-quantize: ${t.preflight.llama_quantize_found ? "OK" : "missing"}`), Y(y, 1, rp(["pill", t.preflight.skippy_quantize_found ? "good" : "neutral"]), "svelte-1o18m09"), q(b, `skippy-quantize: ${t.preflight.skippy_quantize_found ? "OK" : "missing"}`), q(C, t.preflight.resolved_mesh_llm_bin);
				}), K(e, n);
			}, b = (e) => {
				K(e, ax());
			};
			J(v, (e) => {
				t.preflight && W(r) ? e(y) : e(b, -1);
			}), F(_), F(c), F(a), G("click", s, function(...e) {
				t.onClose?.apply(this, e);
			}), K(e, a), dt();
		})(e, {
			get status() {
				return W(d);
			},
			get preflight() {
				return W(f);
			},
			onClose: () => R(a, !1)
		});
	};
	J(un, (e) => {
		W(a) && e(dn);
	});
	var fn = H(un, 2);
	(function(e, t) {
		ut(t, !0), tm(e, gb);
		let n = rh(t, "busyOp", 3, null), r = /* @__PURE__ */ I(() => t.status ? eg(t.status.supervisor).needsGrant : !1), i = /* @__PURE__ */ I(() => t.preflight?.worker_deps.missing_deps ?? []), a = /* @__PURE__ */ I(() => t.preflight !== null && !t.preflight.worker_deps.ready_to_train), o = /* @__PURE__ */ I(() => t.preflight !== null && t.preflight.gpus.length === 0), s = /* @__PURE__ */ I(() => t.status?.plugin_name ?? "mesh-distill"), c = "allow_inference_observation = true", l = /* @__PURE__ */ I(() => `[[plugin]]
name = "${W(s)}"
${c}`);
		var u = ff(), d = B(u), f = (e) => {
			var u = hb(), d = H(z(u), 2), f = z(d), p = (e) => {
				var n = sb(), r = z(n), i = H(z(r), 2), a = H(z(i), 3);
				a.textContent = "allow_inference_observation = true";
				var o = V(H(a, 4), !0);
				fe(), F(i);
				var u = V(H(i, 2), !0);
				F(r);
				var d = H(r, 2), f = z(d), p = H(f, 2);
				F(d), F(n), U(() => {
					q(o, W(s)), q(u, W(l));
				}), G("click", f, () => t.onCopy("Observation setting", c)), G("click", p, () => t.onCopy("Full TOML stanza", W(l))), K(e, n);
			};
			J(f, (e) => {
				W(r) && e(p);
			});
			var m = H(f, 2), h = (e) => {
				var r = mb(), s = z(r), c = z(s), l = V(c, !0), u = H(c, 2), d = z(u), f = (e) => {
					var t = lb(), n = H(B(t)), r = (e) => {
						var t = cb(), n = B(t);
						n.nodeValue = " (missing packages: ";
						var r = V(H(n), !0);
						fe(), U((e) => q(r, e), [() => W(i).join(", ") || "training dependencies"]), K(e, t);
					};
					J(n, (e) => {
						W(a) && e(r);
					}), fe(), K(e, t);
				}, p = (e) => {
					var t = ub(), n = V(H(B(t)), !0);
					fe(), U((e) => q(n, e), [() => W(i).join(", ") || "training dependencies"]), K(e, t);
				};
				J(d, (e) => {
					W(o) ? e(f) : e(p, -1);
				}), F(u);
				var m = H(u, 2), h = (e) => {
					var t = db();
					t.textContent = "mesh-distill setup-worker", K(e, t);
				};
				J(m, (e) => {
					W(a) && e(h);
				}), F(s);
				var g = H(s, 2), _ = (e) => {
					var r = pb(), i = z(r), a = (e) => {
						var r = fb(), i = V(r, !0);
						U(() => {
							Z(r, "disabled", n() !== null), q(i, n() === "Setup worker" ? "Installing worker…" : "Run Setup Worker");
						}), G("click", r, function(...e) {
							t.onSetupWorker?.apply(this, e);
						}), K(e, r);
					};
					J(i, (e) => {
						t.onSetupWorker && e(a);
					});
					var o = H(i, 2);
					F(r), G("click", o, () => t.onCopy("Setup command", "mesh-distill setup-worker")), K(e, r);
				};
				J(g, (e) => {
					W(a) && e(_);
				}), F(r), U(() => q(l, W(o) ? "No local CUDA or Apple Silicon GPU detected (CPU-only workstation)" : "Install isolated Python training worker")), K(e, r);
			};
			J(m, (e) => {
				(W(a) || W(o)) && e(h);
			}), F(d), F(u), K(e, u);
		};
		J(d, (e) => {
			(W(r) || W(a) || W(o)) && e(f);
		}), K(e, u), dt();
	})(fn, {
		get status() {
			return W(d);
		},
		get preflight() {
			return W(f);
		},
		get busyOp() {
			return W(l);
		},
		onCopy: st,
		onSetupWorker: ue
	});
	var pn = H(fn, 2);
	{
		let e = /* @__PURE__ */ I(() => W(f) !== null && !W(f).worker_deps.ready_to_train);
		(function(e, t) {
			ut(t, !0), tm(e, fx);
			let n = rh(t, "hideSetupWorker", 3, !1), r = /* @__PURE__ */ L(!1), i = /* @__PURE__ */ L(!1), a = /* @__PURE__ */ I(() => (t.guide?.recommended_next_steps ?? []).filter((e) => !(n() && e.tool === "setup_worker"))), o = /* @__PURE__ */ I(() => W(a)[0] ?? null), s = /* @__PURE__ */ I(() => W(a).slice(1));
			function c(e) {
				switch (e) {
					case "setup_worker": return "Run Worker Setup";
					case "distill":
					case "prepare":
					case "ingest_dataset":
					case "discover_paths": return "Open Distill & Data";
					case "compare":
					case "grade":
					case "list_reports": return "Open Evaluate & Gate";
					case "test_endpoint":
					case "promote":
					case "stage_hf_model":
					case "stage_hf_dataset": return "Open Model Slot";
					case "job_logs":
					case "job_status":
					case "run_job":
					case "promote_job": return "Open Job";
					default: return "Go";
				}
			}
			var l = ff(), u = B(l), d = (e) => {
				var n = dx(), a = z(n), l = z(a), u = H(z(l), 2), d = V(u, !0), f = V(H(u, 2), !0);
				F(l);
				var p = V(H(l, 2), !0);
				F(a);
				var m = H(a, 2), h = z(m), g = V(h, !0), _ = H(h, 2), v = (e) => {
					var t = cx(), n = V(t, !0);
					U(() => {
						Q(t, "aria-expanded", W(i)), q(n, W(i) ? "Fewer" : `+${W(s).length} More`);
					}), G("click", t, () => R(i, !W(i))), K(e, t);
				};
				J(_, (e) => {
					W(s).length > 0 && e(v);
				});
				var y = H(_, 2);
				F(m);
				var b = H(m, 2), x = (e) => {
					var n = ux();
					mp(n, 21, () => W(s), (e) => e.tool + ":" + e.action, (e, n) => {
						var r = lx(), i = z(r), a = z(i), o = V(a, !0), s = H(a, 2), l = V(s, !0), u = V(H(s, 2), !0);
						F(i);
						var d = H(i, 2), f = V(d, !0);
						F(r), U((e) => {
							q(o, W(n).action), q(l, W(n).tool), q(u, W(n).reason), Z(d, "disabled", t.busyOp !== null), q(f, e);
						}, [() => c(W(n).tool)]), G("click", d, () => t.onJumpToStep(W(n))), K(e, r);
					}), F(n), K(e, n);
				};
				J(b, (e) => {
					W(i) && W(s).length > 0 && e(x);
				}), F(n), U((e) => {
					q(d, W(o).action), q(f, W(o).tool), q(p, W(o).reason), Z(h, "disabled", t.busyOp !== null), q(g, e);
				}, [() => c(W(o).tool)]), G("click", h, () => t.onJumpToStep(W(o))), G("click", y, () => R(r, !0)), K(e, n);
			};
			J(u, (e) => {
				W(o) && !W(r) && e(d);
			}), K(e, l), dt();
		})(pn, {
			get guide() {
				return W(te);
			},
			get busyOp() {
				return W(l);
			},
			get hideSetupWorker() {
				return W(e);
			},
			onJumpToStep: function(e) {
				let t = typeof e.suggested_args.job_id == "string" ? e.suggested_args.job_id : null;
				switch (e.tool) {
					case "setup_worker":
						ue();
						break;
					case "distill":
					case "prepare":
					case "ingest_dataset":
					case "discover_paths":
						R(r, "distill");
						break;
					case "compare":
					case "grade":
					case "list_reports":
						s("advanced"), R(r, "evaluate");
						break;
					case "test_endpoint":
					case "promote":
					case "stage_hf_model":
					case "stage_hf_dataset":
						s("advanced"), R(r, "slot");
						break;
					case "job_logs":
					case "job_status":
					case "run_job":
					case "promote_job":
						R(r, "jobs"), t && (R(v, gi(t)), pe(t, W(b)));
						break;
					default: ce(!0, !1);
				}
			}
		});
	}
	var mn = H(pn, 2), hn = z(mn), gn = V(hn), _n = H(hn, 2), er = (e) => {
		var t = mx();
		U(() => {
			Y(t, 1, rp(["tab", W(r) === "evaluate" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "evaluate" ? "page" : void 0);
		}), G("click", t, () => R(r, "evaluate")), K(e, t);
	};
	J(_n, (e) => {
		W(n) === "advanced" && e(er);
	});
	var tr = H(_n, 2), nr = V(tr, !0), rr = H(tr, 2), ir = (e) => {
		var t = hx();
		U(() => {
			Y(t, 1, rp(["tab", W(r) === "slot" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "slot" ? "page" : void 0);
		}), G("click", t, () => R(r, "slot")), K(e, t);
	};
	J(rr, (e) => {
		W(n) === "advanced" && e(ir);
	}), F(mn);
	var ar = H(mn, 2), or = (e) => {
		var t = _x(), n = z(t), r = z(n), i = V(r, !0), a = H(r, 2), o = (e) => {
			var t = gx(), n = V(t, !0);
			U(() => q(n, W(c).detail)), K(e, t);
		};
		J(a, (e) => {
			W(c).detail && e(o);
		}), F(n);
		var s = H(n, 2);
		F(t), U(() => {
			Y(t, 1, `alert ${W(c).tone ?? ""}`, "svelte-1qah6rb"), Q(t, "role", W(c).tone === "bad" ? "alert" : "status"), q(i, W(c).title);
		}), G("click", s, () => R(c, null)), K(e, t);
	};
	J(ar, (e) => {
		W(c) && e(or);
	});
	var sr = H(ar, 2), cr = (e) => {
		var t = i5(), a = B(t), c = (e) => {
			var t = r5(), n = B(t), i = z(n), a = H(z(i), 2), c = (e) => {
				var t = e5(), n = B(t), r = V(n, !0), i = H(n, 2), a = V(i, !0);
				U((e) => {
					q(r, e), Y(i, 1, rp(["pill", W(_).active_sha256_verified ? "good" : "warn"]), "svelte-1qah6rb"), q(a, W(_).active_sha256_verified ? "Verified" : "Unverified");
				}, [() => mg(W(_).active_gguf)]), K(e, t);
			}, u = (e) => {
				K(e, t5());
			};
			J(a, (e) => {
				W(_).has_active ? e(c) : e(u, -1);
			}), F(i);
			var d = H(i, 2), f = z(d), p = V(f, !0), m = H(f, 2), h = (e) => {
				var t = n5();
				U(() => Z(t, "disabled", W(l) !== null)), G("click", t, at), K(e, t);
			};
			J(m, (e) => {
				W(_).rollback_available && e(h);
			});
			var g = H(m, 2);
			F(d), F(n);
			var v = H(n, 2), y = (e) => {
				_3(e, {
					get slot() {
						return W(_);
					},
					get busyOp() {
						return W(l);
					},
					get probeResult() {
						return W(ee);
					},
					onTestEndpoint: ot
				});
			};
			J(v, (e) => {
				W(o) && e(y);
			}), U(() => {
				Q(f, "aria-expanded", W(o)), q(p, W(o) ? "Hide Test" : "Test Model");
			}), G("click", f, () => R(o, !W(o))), G("click", g, () => {
				s("advanced"), R(r, "slot");
			}), K(e, t);
		};
		J(a, (e) => {
			W(n) === "simple" && W(_) && e(c);
		}), function(e, t) {
			ut(t, !0), tm(e, c3);
			let n = /* @__PURE__ */ I(() => t.jobs.find((e) => e.id === t.selectedJobId) ?? null), r = /* @__PURE__ */ L(!1), i = /* @__PURE__ */ L(null), a = /* @__PURE__ */ L("all"), o = /* @__PURE__ */ L("");
			function s(e) {
				return e === "planned" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
			}
			function c(e) {
				return e === "preempted" || e === "failed" || e === "rejected_by_gate" || e === "cancelled";
			}
			let l = /* @__PURE__ */ I(() => ({
				all: t.jobs.length,
				active: t.jobs.filter((e) => s(e.phase)).length,
				succeeded: t.jobs.filter((e) => e.phase === "succeeded").length,
				attention: t.jobs.filter((e) => c(e.phase)).length
			})), u = /* @__PURE__ */ I(() => {
				let e = W(o).trim().toLowerCase();
				return t.jobs.filter((t) => W(a) === "active" && !s(t.phase) || W(a) === "succeeded" && t.phase !== "succeeded" || W(a) === "attention" && !c(t.phase) ? !1 : !e || t.id.toLowerCase().includes(e) || t.spec.base_model.toLowerCase().includes(e) || gh(t.spec).toLowerCase().includes(e) || (t.last_detail ?? "").toLowerCase().includes(e));
			});
			function d(e) {
				e.spec.post_train?.promote ? t.onPromoteJob({ job_id: e.id }) : (t.selectedJobId !== e.id && t.onSelectJob(e.id), R(r, !0));
			}
			var f = s3(), p = B(f), m = z(p), h = (e) => {
				K(e, m4());
			}, g = (e) => {
				K(e, h4());
			}, _ = (e) => {
				var n = p4(), s = B(n), c = (e) => {
					var t = g4(), n = z(t), r = z(n), i = V(r), s = H(r, 2), c = V(s), u = H(s, 2), d = V(u), f = H(u, 2), p = V(f);
					F(n);
					var m = H(n, 2);
					X(m), F(t), U(() => {
						Y(r, 1, rp(["chip", W(a) === "all" && "active"]), "svelte-66ywof"), Q(r, "aria-pressed", W(a) === "all"), q(i, `All (${W(l).all ?? ""})`), Y(s, 1, rp(["chip", W(a) === "active" && "active"]), "svelte-66ywof"), Q(s, "aria-pressed", W(a) === "active"), q(c, `Active (${W(l).active ?? ""})`), Y(u, 1, rp(["chip", W(a) === "succeeded" && "active"]), "svelte-66ywof"), Q(u, "aria-pressed", W(a) === "succeeded"), q(d, `Succeeded (${W(l).succeeded ?? ""})`), Y(f, 1, rp(["chip", W(a) === "attention" && "active"]), "svelte-66ywof"), Q(f, "aria-pressed", W(a) === "attention"), q(p, `Needs Attention (${W(l).attention ?? ""})`);
					}), G("click", r, () => R(a, "all")), G("click", s, () => R(a, "active")), G("click", u, () => R(a, "succeeded")), G("click", f, () => R(a, "attention")), $(m, () => W(o), (e) => R(o, e)), K(e, t);
				}, f = /* @__PURE__ */ I(() => t.jobs.length > 1 || W(a) !== "all" || W(o).trim().length > 0);
				J(s, (e) => {
					W(f) && e(c);
				});
				var p = H(s, 2), m = (e) => {
					var t = _4(), n = H(z(t), 2);
					F(t), G("click", n, () => {
						R(a, "all"), R(o, "");
					}), K(e, t);
				}, h = (e) => {
					var n = o3(), a = z(n), o = H(z(a));
					mp(o, 21, () => W(u), (e) => e.id, (e, n) => {
						var a = a3(), o = z(a), s = z(o), c = V(s, !0), l = H(s, 2), u = (e) => {
							var t = e3(), r = V(t, !0);
							U(() => q(r, W(n).last_detail)), K(e, t);
						};
						J(l, (e) => {
							W(n).last_detail && e(u);
						});
						var f = H(l, 2), p = (e) => {
							var t = e3(), r = V(t);
							U(() => q(r, `Preempted ${W(n).preempt_count ?? ""}×`)), K(e, t);
						};
						J(f, (e) => {
							W(n).preempt_count > 0 && e(p);
						}), F(o);
						var m = H(o), h = z(m), g = V(h, !0), _ = V(H(h, 2));
						F(m);
						var v = H(m), y = z(v), b = V(y, !0);
						F(v);
						var x = H(v), S = z(x);
						{
							let e = /* @__PURE__ */ I(() => _h(W(n).progress));
							c4(S, () => W(n), () => W(e));
						}
						F(x);
						var C = H(x), w = z(C), T = (e) => {
							var r = t3(), i = V(r, !0);
							U(() => {
								Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Run job" ? "Starting…" : W(n).phase === "preempted" ? "Resume" : "Run");
							}), G("click", r, () => t.onRunJob(W(n).id)), K(e, r);
						}, E = /* @__PURE__ */ I(() => fh(W(n).phase));
						J(w, (e) => {
							W(E) && e(T);
						});
						var D = H(w, 2), O = (e) => {
							var r = n3(), i = V(r, !0);
							U(() => {
								Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Cancel job" ? "Cancelling…" : "Cancel");
							}), G("click", r, () => t.onCancelJob(W(n).id)), K(e, r);
						}, k = /* @__PURE__ */ I(() => ph(W(n).phase));
						J(D, (e) => {
							W(k) && e(O);
						});
						var ee = H(D, 2), A = (e) => {
							var r = t3(), i = V(r, !0);
							U(() => {
								Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Promote job" ? "Promoting…" : "Promote");
							}), G("click", r, () => d(W(n))), K(e, r);
						}, te = /* @__PURE__ */ I(() => mh(W(n).phase));
						J(ee, (e) => {
							W(te) && e(A);
						});
						var j = H(ee, 2), ne = V(j, !0), re = H(j, 2), ie = (e) => {
							var r = ff(), a = B(r), o = (e) => {
								var r = r3(), a = B(r), o = V(a, !0), s = H(a, 2);
								U(() => {
									Z(a, "disabled", t.busyOp !== null), q(o, t.busyJobId === W(n).id && t.busyOp === "Delete job" ? "Deleting…" : "Confirm Delete"), Z(s, "disabled", t.busyOp !== null);
								}), G("click", a, () => {
									R(i, null), t.onDeleteJob(W(n).id);
								}), G("click", s, () => R(i, null)), K(e, r);
							}, s = (e) => {
								var r = i3();
								U(() => Z(r, "disabled", t.busyOp !== null)), G("click", r, () => R(i, gi(W(n).id))), K(e, r);
							};
							J(a, (e) => {
								W(i) === W(n).id ? e(o) : e(s, -1);
							}), K(e, r);
						}, ae = /* @__PURE__ */ I(() => hh(W(n).phase));
						J(re, (e) => {
							W(ae) && e(ie);
						}), F(C), F(a), U((e, r, i) => {
							Y(a, 1, rp(t.selectedJobId === W(n).id ? "selected" : ""), "svelte-66ywof"), Q(s, "aria-expanded", t.selectedJobId === W(n).id), q(c, W(n).id), q(g, W(n).spec.base_model), q(_, `${e ?? ""} · ${W(n).spec.quant_type ?? ""}`), Y(y, 1, `pill ${r ?? ""}`, "svelte-66ywof"), q(b, i), q(ne, t.selectedJobId === W(n).id ? "Hide Inspector" : "Inspect");
						}, [
							() => gh(W(n).spec),
							() => dh(W(n).phase),
							() => uh(W(n).phase)
						]), G("click", s, () => {
							R(r, !1), t.onSelectJob(W(n).id);
						}), G("click", j, () => {
							R(r, !1), t.onSelectJob(W(n).id);
						}), K(e, a);
					}), F(o), F(a), F(n), K(e, n);
				};
				J(p, (e) => {
					W(u).length === 0 ? e(m) : e(h, -1);
				}), K(e, n);
			};
			J(m, (e) => {
				t.loading && t.jobs.length === 0 ? e(h) : t.jobs.length === 0 ? e(g, 1) : e(_, -1);
			}), F(p);
			var v = H(p, 2), y = (e) => {
				var i = ff();
				(function(e, t, n) {
					N && de();
					var r = new tp(e), i = !pt();
					is(() => {
						var e = t();
						e !== e && (e = np), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
					});
				})(B(i), () => W(n).id, (e) => {
					(function(e, t) {
						ut(t, !0), tm(e, s4);
						let n = [
							{
								id: "planned",
								label: "Planned"
							},
							{
								id: "running_sft",
								label: "SFT"
							},
							{
								id: "running_dpo",
								label: "DPO"
							},
							{
								id: "exporting_gguf",
								label: "Export"
							},
							{
								id: "evaluating_gate",
								label: "Gate"
							},
							{
								id: "succeeded",
								label: "Succeeded"
							}
						], r = rh(t, "showPromoteForm", 15, !1), i = /* @__PURE__ */ L(""), a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(!0), s = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(""), l = /* @__PURE__ */ L(""), u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ I(() => {
							var e;
							return W(a)?.jobId === t.job.id ? W(a).enabled : (e = t.job.phase) === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
						});
						_o(() => {
							if (!W(d) || !t.onRefreshLogs) return;
							let e = setInterval(() => {
								document.hidden || t.onRefreshLogs();
							}, 1500);
							return () => clearInterval(e);
						});
						let f = /* @__PURE__ */ I(() => n.findIndex((e) => e.id === t.job.phase)), p = /* @__PURE__ */ I(() => t.jobLogs ? function(e) {
							let t = [], n = /\b['"]?loss['"]?\s*[:=]\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/i;
							for (let r of e) {
								let e = n.exec(r);
								if (!e?.[1]) continue;
								let i = Number(e[1]);
								Number.isFinite(i) && i >= 0 && t.push(i);
							}
							return t;
						}(t.jobLogs.worker_log_tail) : []), m = /* @__PURE__ */ I(() => {
							let e = t.jobLogs?.worker_log_tail ?? [], n = W(i).trim().toLowerCase();
							return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
						});
						function h(e) {
							let t = W(m).length, n = W(m).at(-1);
							W(o) && t > 0 && n !== void 0 && (e.scrollTop = e.scrollHeight);
						}
						let g = /* @__PURE__ */ I(() => {
							let e = t.jobLogs?.eval_server_log_tail ?? [], n = W(i).trim().toLowerCase();
							return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
						});
						function _() {
							let e = W(c).trim(), n = W(l).trim(), r = W(u).trim();
							t.onPromoteJob({
								job_id: t.job.id,
								...e ? { base_report_path: e } : {},
								...n ? { tuned_report_path: n } : {},
								...r ? { slot_dir: r } : {}
							});
						}
						var v = o4(), y = z(v), b = z(y), x = z(b), S = V(x), C = H(x, 2), w = H(z(C)), T = V(w, !0), E = H(w, 2), D = (e) => {
							var n = n2(), r = V(H(B(n)), !0);
							U(() => q(r, t.job.promoted_gguf_path)), K(e, n);
						};
						J(E, (e) => {
							t.job.promoted_gguf_path && e(D);
						}), F(C), F(b);
						var O = H(b, 2), k = z(O), ee = V(k, !0), A = H(k, 2), te = H(A, 2), j = (e) => {
							var n = r2();
							G("click", n, () => t.onOpenInGate(t.job)), K(e, n);
						}, ne = /* @__PURE__ */ I(() => t.onOpenInGate && mh(t.job.phase));
						J(te, (e) => {
							W(ne) && e(j);
						});
						var re = H(te, 2), ie = (e) => {
							var t = i2(), n = V(t, !0);
							U(() => q(n, r() ? "Hide Promote Options" : "Promote with Reports…")), G("click", t, () => r(!r())), K(e, t);
						}, ae = /* @__PURE__ */ I(() => mh(t.job.phase));
						J(re, (e) => {
							W(ae) && e(ie);
						});
						var M = H(re, 2);
						F(O), F(y);
						var oe = H(y, 2), N = z(oe);
						mp(N, 19, () => n, (e) => e.id, (e, t, n) => {
							var r = a2(), i = V(r, !0);
							U(() => {
								Y(r, 1, rp([
									"step",
									W(f) === W(n) && "current",
									W(f) > W(n) && "done"
								]), "svelte-7itlk8"), Q(r, "aria-current", W(f) === W(n) ? "step" : void 0), q(i, W(t).label);
							}), K(e, r);
						});
						var se = H(N, 2), ce = (e) => {
							var n = o2(), r = V(n, !0);
							U((e) => q(r, e), [() => uh(t.job.phase)]), K(e, n);
						};
						J(se, (e) => {
							W(f) === -1 && e(ce);
						}), F(oe);
						var le = H(oe, 2), P = (e) => {
							var n = d2(), r = H(z(n), 2), i = H(z(r), 2), a = z(i), o = V(a, !0), s = H(a, 2), c = (e) => {
								var n = s2(), r = V(H(z(n)), !0);
								F(n), U(() => q(r, t.job.spec.base_model_revision)), K(e, n);
							};
							J(s, (e) => {
								t.job.spec.base_model_revision && e(c);
							}), F(i);
							var l = H(i, 4), u = z(l), d = V(u, !0), f = V(H(u, 2), !0);
							F(l);
							var p = H(l, 4), m = V(p), h = H(p, 2), g = (e) => {
								var n = c2(), r = V(H(B(n), 2));
								U(() => q(r, `beta=${t.job.spec.dpo_beta ?? ""}, lr=${t.job.spec.dpo_learning_rate ?? ""}, epochs=${t.job.spec.dpo_epochs ?? ""}`)), K(e, n);
							}, _ = /* @__PURE__ */ I(() => gh(t.job.spec) === "sft-dpo-lora");
							J(h, (e) => {
								W(_) && e(g);
							});
							var v = H(h, 4), y = z(v), b = H(y), x = (e) => {
								var n = df();
								U(() => q(n, `· Checkpoint every ${t.job.spec.checkpoint_interval_steps ?? ""} steps`)), K(e, n);
							};
							J(b, (e) => {
								t.job.spec.checkpoint_interval_steps && e(x);
							});
							var S = H(b, 2), C = (e) => {
								var n = df();
								U(() => q(n, `· Max wall ${t.job.spec.max_wall_secs ?? ""} s`)), K(e, n);
							};
							J(S, (e) => {
								t.job.spec.max_wall_secs && e(C);
							}), F(v);
							var w = H(v, 4), T = V(w), E = H(w, 4), D = V(z(E), !0);
							F(E);
							var O = H(E, 2), k = (e) => {
								var n = l2(), r = H(B(n), 2), i = V(z(r), !0);
								F(r), U(() => q(i, t.job.spec.train_dpo_path)), K(e, n);
							};
							J(O, (e) => {
								t.job.spec.train_dpo_path && e(k);
							});
							var ee = H(O, 2), A = (e) => {
								var n = u2(), r = V(H(B(n), 2), !0);
								U(() => q(r, t.job.last_detail)), K(e, n);
							};
							J(ee, (e) => {
								t.job.last_detail && e(A);
							}), F(r), F(n), U((e, n, r) => {
								q(o, t.job.spec.base_model), q(d, e), q(f, t.job.spec.quant_type), q(m, `r=${t.job.spec.lora_r ?? ""}, alpha=${t.job.spec.lora_alpha ?? ""}, max_seq_len=${t.job.spec.max_seq_len ?? ""},
          lr=${t.job.spec.learning_rate ?? ""}, sft_epochs=${t.job.spec.sft_epochs ?? ""}`), q(y, `Preemptions: ${t.job.preempt_count ?? ""} `), q(T, `Created ${n ?? ""} · Updated ${r ?? ""}`), q(D, t.job.spec.train_sft_path);
							}, [
								() => gh(t.job.spec),
								() => rg(t.job.created_at_unix_secs),
								() => rg(t.job.updated_at_unix_secs)
							]), K(e, n);
						};
						J(le, (e) => {
							W(s) && e(P);
						});
						var ue = H(le, 2), de = (e) => {
							var n = f2(), r = H(z(n), 4), i = z(r), a = H(z(i));
							X(a), F(i);
							var o = H(i, 2), s = H(z(o));
							X(s), F(o);
							var d = H(o, 2), f = H(z(d));
							X(f), F(d), F(r);
							var p = V(H(r, 2));
							F(n), U(() => Z(p, "disabled", t.busyOp !== null)), $(a, () => W(c), (e) => R(c, e)), $(s, () => W(l), (e) => R(l, e)), $(f, () => W(u), (e) => R(u, e)), G("click", p, _), K(e, n);
						}, fe = /* @__PURE__ */ I(() => r() && mh(t.job.phase));
						J(ue, (e) => {
							W(fe) && e(de);
						});
						var pe = H(ue, 2), me = (e) => {
							var n = _2(), r = z(n), i = H(z(r), 2), a = V(i, !0);
							F(r);
							var o = H(r, 2), s = H(z(o)), c = V(s, !0), l = H(s, 2), u = (e) => {
								var n = p2(), r = V(H(B(n)), !0);
								U(() => q(r, t.bundleReport.gate_decision)), K(e, n);
							};
							J(l, (e) => {
								t.bundleReport.gate_decision && e(u);
							}), F(o);
							var d = H(o, 2);
							mp(d, 21, () => t.bundleReport.checks, (e) => e.name, (e, t) => {
								var n = m2(), r = z(n), i = V(r, !0), a = H(r, 2), o = V(a, !0), s = V(H(a, 2), !0);
								F(n), U(() => {
									Y(r, 1, rp(["pill", W(t).passed ? "good" : "bad"]), "svelte-7itlk8"), q(i, W(t).passed ? "PASS" : "FAIL"), q(o, W(t).name), q(s, W(t).detail);
								}), K(e, n);
							}), F(d);
							var f = H(d, 2), p = (e) => {
								var n = g2();
								mp(n, 20, () => t.bundleReport.errors, (e) => e, (e, t) => {
									var n = h2(), r = V(n, !0);
									U(() => q(r, t)), K(e, n);
								}), F(n), K(e, n);
							};
							J(f, (e) => {
								t.bundleReport.errors.length > 0 && e(p);
							}), F(n), U((e) => {
								Y(i, 1, rp(["pill", t.bundleReport.status === "verified" ? "good" : t.bundleReport.status === "incomplete" ? "warn" : "bad"]), "svelte-7itlk8"), q(a, e), q(c, t.bundleReport.manifest_path);
							}, [() => t.bundleReport.status.toUpperCase()]), K(e, n);
						};
						J(pe, (e) => {
							t.bundleReport && t.bundleReport.bundle_dir === t.job.spec.output_dir && e(me);
						});
						var he = H(pe, 2), ge = (e) => {
							(function(e, t) {
								ut(t, !0), tm(e, t2);
								let n = /* @__PURE__ */ I(() => {
									if (t.points.length === 0) return null;
									let e = Math.min(...t.points), n = Math.max(...t.points), r = n - e || 1, i = t.points.map((n, i) => {
										let a = t.points.length === 1 ? 130 : 6 + i / (t.points.length - 1) * 248, o = 50 - (n - e) / r * 44;
										return `${a.toFixed(1)},${o.toFixed(1)}`;
									});
									return {
										first: t.points[0],
										last: t.points[t.points.length - 1],
										min: e,
										max: n,
										polyline: i.join(" ")
									};
								});
								var r = ff(), i = B(r), a = (e) => {
									var r = e2(), i = z(r), a = z(i), o = V(a), s = H(a, 2), c = z(s), l = H(c), u = V(l, !0), d = H(l);
									F(s), F(i);
									var f = H(i, 2);
									Q(f, "viewBox", "0 0 260 56");
									var p = V(f);
									F(r), U((e, r, i, a, s) => {
										q(o, `Worker Loss (${t.points.length ?? ""} pts)`), q(c, `start ${e ?? ""} → latest `), q(u, r), q(d, ` (min
        ${i ?? ""})`), Q(f, "aria-label", `Training loss sparkline from ${a ?? ""} to ${s ?? ""}`), Q(p, "points", W(n).polyline);
									}, [
										() => W(n).first.toFixed(4),
										() => W(n).last.toFixed(4),
										() => W(n).min.toFixed(4),
										() => W(n).first.toFixed(4),
										() => W(n).last.toFixed(4)
									]), K(e, r);
								};
								J(i, (e) => {
									W(n) && e(a);
								}), K(e, r), dt();
							})(e, { get points() {
								return W(p);
							} });
						};
						J(he, (e) => {
							W(p).length >= 2 && e(ge);
						});
						var _e = H(he, 2), et = z(_e), tt = H(z(et));
						X(tt), F(et);
						var nt = H(et, 2), rt = H(z(nt)), it = z(rt);
						it.value = it.__value = 80;
						var at = H(it);
						at.value = at.__value = 200;
						var ot = H(at);
						ot.value = ot.__value = 500, F(rt);
						var st;
						om(rt), F(nt);
						var ct = H(nt, 2), lt = (e) => {
							var n = e4(), r = V(n, !0);
							U(() => {
								Y(n, 1, rp(["btn", W(d) && "primary"]), "svelte-7itlk8"), Q(n, "aria-pressed", W(d)), q(r, W(d) ? "Live Tail: On" : "Live Tail: Paused");
							}), G("click", n, () => R(a, gi({
								jobId: t.job.id,
								enabled: !W(d)
							}))), K(e, n);
						};
						J(ct, (e) => {
							t.onRefreshLogs && e(lt);
						});
						var ft = H(ct, 2), pt = V(ft, !0), mt = H(ft, 2), ht = (e) => {
							var n = t4();
							G("click", n, () => t.onCopy("Worker logs", W(m).join("\n"))), K(e, n);
						};
						J(mt, (e) => {
							t.onCopy && W(m).length > 0 && e(ht);
						}), F(_e);
						var gt = H(_e, 2), _t = (e) => {
							var t = n4(), n = V(t, !0);
							(
							// node_modules/svelte/src/internal/client/dom/elements/attachments.js
							function(e, t) {
								var n = void 0, r;
								as(() => {
									n !== (n = t()) && (r &&= (ds(r), null), n && (r = os(() => {
										ns(() => n(e));
									})));
								});
							})(t, () => h), U((e) => q(n, e), [() => W(m).join("\n")]), K(e, t);
						}, en = (e) => {
							var t = r4(), n = V(t);
							U(() => q(n, `No worker log lines match "${W(i) ?? ""}".`)), K(e, t);
						}, tn = (e) => {
							K(e, i4());
						};
						J(gt, (e) => {
							W(m).length > 0 ? e(_t) : t.jobLogs && t.jobLogs.worker_log_tail.length > 0 ? e(en, 1) : e(tn, -1);
						});
						var nn = H(gt, 2), rn = (e) => {
							var t = a4(), n = V(H(B(t), 2), !0);
							U((e) => q(n, e), [() => W(g).join("\n")]), K(e, t);
						};
						J(nn, (e) => {
							W(g).length > 0 && e(rn);
						}), F(v), U(() => {
							Q(v, "aria-label", `Job inspector for ${t.job.id ?? ""}`), q(S, `Inspector · ${t.job.id ?? ""}`), q(T, t.job.spec.output_dir), Q(k, "aria-expanded", W(s)), q(ee, W(s) ? "Hide Config" : "Config"), Z(A, "disabled", t.busyOp !== null), st !== (st = t.logLines) && (rt.value = (rt.__value = st) ?? "", am(rt, st)), Q(ft, "aria-pressed", W(o)), q(pt, W(o) ? "Follow Bottom: On" : "Follow Bottom: Off");
						}), G("click", k, () => R(s, !W(s))), G("click", A, () => t.onVerifyBundle(t.job.spec.output_dir)), G("click", M, function(...e) {
							t.onClose?.apply(this, e);
						}), $(tt, () => W(i), (e) => R(i, e)), G("change", rt, (e) => t.onChangeLogLines(Number(e.currentTarget.value))), G("click", ft, () => R(o, !W(o))), K(e, v), dt();
					})(e, {
						get job() {
							return W(n);
						},
						get busyOp() {
							return t.busyOp;
						},
						get jobLogs() {
							return t.jobLogs;
						},
						get logLines() {
							return t.logLines;
						},
						get onRefreshLogs() {
							return t.onRefreshLogs;
						},
						get bundleReport() {
							return t.bundleReport;
						},
						get onChangeLogLines() {
							return t.onChangeLogLines;
						},
						get onPromoteJob() {
							return t.onPromoteJob;
						},
						get onVerifyBundle() {
							return t.onVerifyBundle;
						},
						get onOpenInGate() {
							return t.onOpenInGate;
						},
						get onCopy() {
							return t.onCopy;
						},
						onClose: () => t.onSelectJob(W(n).id),
						get showPromoteForm() {
							return W(r);
						},
						set showPromoteForm(e) {
							R(r, gi(e));
						}
					});
				}), K(e, i);
			};
			J(v, (e) => {
				W(n) && e(y);
			}), K(e, f), dt();
		}(H(a, 2), {
			get jobs() {
				return W(g);
			},
			get loading() {
				return W(i);
			},
			get busyOp() {
				return W(l);
			},
			get busyJobId() {
				return W(u);
			},
			get selectedJobId() {
				return W(v);
			},
			get jobLogs() {
				return W(y);
			},
			get logLines() {
				return W(b);
			},
			get bundleReport() {
				return W(x);
			},
			onSelectJob: me,
			onChangeLogLines: he,
			onRefreshLogs: ge,
			onRunJob: _e,
			onCancelJob: et,
			onPromoteJob: tt,
			onDeleteJob: nt,
			onVerifyBundle: rt,
			onOpenInGate: it,
			onCopy: st
		}), K(e, t);
	};
	J(sr, (e) => {
		W(r) === "jobs" && e(cr);
	});
	var lr = H(sr, 2);
	(function(e, t) {
		ut(t, !0), tm(e, _y);
		let n = rh(t, "discovered", 3, null), r = rh(t, "reports", 19, () => []), i = rh(t, "prefillRequest", 3, null), a = /* @__PURE__ */ L("all"), o = /* @__PURE__ */ I(() => i()?.basePath ?? ""), s = /* @__PURE__ */ I(() => i()?.tunedPath ?? ""), c = /* @__PURE__ */ L(""), l = /* @__PURE__ */ L("http://127.0.0.1:9337/v1"), u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ L("benchmarks/gate0/prompts/exec_tasks.jsonl"), f = /* @__PURE__ */ L("staging/eval-report.json"), m = /* @__PURE__ */ L(""), h = /* @__PURE__ */ L("eval,control"), g = /* @__PURE__ */ L(null), _ = /* @__PURE__ */ I(() => String(W(c) ?? "").trim()), v = /* @__PURE__ */ I(() => {
			if (W(_).length === 0) return !0;
			let e = Number(W(_));
			return Number.isInteger(e) && e >= 1;
		}), y = /* @__PURE__ */ I(() => t.busyOp === null && W(o).trim().length > 0 && W(s).trim().length > 0 && W(v)), b = /* @__PURE__ */ I(() => t.busyOp === null && W(l).trim().length > 0 && W(u).trim().length > 0 && W(d).trim().length > 0 && W(f).trim().length > 0), x = /* @__PURE__ */ I(() => t.compareResult?.verdict ?? null), S = /* @__PURE__ */ I(() => t.compareResult?.eval_win_loss_tie ?? null), C = /* @__PURE__ */ I(() => W(S) ? W(S).wins + W(S).losses + W(S).ties : 0), w = /* @__PURE__ */ I(() => W(x)?.slices ? Object.entries(W(x).slices) : []), T = /* @__PURE__ */ I(() => t.compareResult?.task_diffs ?? []), E = /* @__PURE__ */ I(() => W(a) === "all" ? W(T) : W(T).filter((e) => e.outcome === W(a))), D = /* @__PURE__ */ I(() => ({
			all: W(T).length,
			win: W(T).filter((e) => e.outcome === "win").length,
			loss: W(T).filter((e) => e.outcome === "loss").length,
			tie: W(T).filter((e) => e.outcome === "tie").length
		})), O = /* @__PURE__ */ I(() => t.gradeResult ? Object.entries(t.gradeResult) : []);
		var k = gy(), ee = z(k), A = z(ee), te = H(z(A), 4), j = z(te), ne = H(z(j));
		X(ne), F(j);
		var re = H(j, 2), ie = H(z(re));
		X(ie), F(re);
		var ae = H(re, 2), M = (e) => {
			var t = ey();
			mp(H(z(t), 2), 16, () => n().eval_report_paths.slice(0, 6), (e) => e, (e, t) => {
				var n = _v(), r = z(n), i = V(r, !0), a = H(r, 2), c = H(a, 2);
				F(n), U((e, r, o) => {
					Q(n, "title", t), q(i, e), Q(a, "aria-label", r), Q(c, "aria-label", o);
				}, [
					() => mg(t),
					() => `Use ${mg(t)} as base report`,
					() => `Use ${mg(t)} as tuned report`
				]), G("click", a, () => R(o, t)), G("click", c, () => R(s, t)), K(e, n);
			}), F(t), K(e, t);
		};
		J(ae, (e) => {
			n() && n().eval_report_paths.length > 0 && e(M);
		});
		var oe = H(ae, 2), N = H(z(oe));
		X(N), F(oe);
		var se = V(H(oe, 2));
		F(te), F(A);
		var ce = H(A, 2), le = H(z(ce), 4), P = z(le), ue = z(P), de = H(z(ue));
		X(de), F(ue);
		var pe = H(ue, 2), me = H(z(pe));
		X(me), F(pe), F(P);
		var he = H(P, 2), ge = H(z(he));
		X(ge), F(he);
		var _e = H(he, 2), et = (e) => {
			var t = ny();
			mp(H(z(t), 2), 16, () => n().task_suite_paths.slice(0, 6), (e) => e, (e, t) => {
				var n = ty(), r = V(n, !0);
				U((e) => {
					Q(n, "title", t), q(r, e);
				}, [() => mg(t)]), G("click", n, () => R(d, gi(t))), K(e, n);
			}), F(t), K(e, t);
		};
		J(_e, (e) => {
			n() && n().task_suite_paths.length > 0 && e(et);
		});
		var tt = H(_e, 2), nt = z(tt), rt = H(z(nt));
		X(rt), F(nt);
		var it = H(nt, 2), at = H(z(it));
		X(at), F(it), F(tt);
		var ot = H(tt, 2), st = H(z(ot));
		X(st), F(ot);
		var ct = H(ot, 2), lt = z(ct), ft = H(lt, 2), pt = (e) => {
			var t = ry(), n = B(t), r = H(n, 2);
			G("click", n, () => R(o, W(g) ?? "")), G("click", r, () => R(s, W(g) ?? "")), K(e, t);
		};
		J(ft, (e) => {
			W(g) && e(pt);
		}), F(ct), F(le), F(ce), F(ee);
		var mt = H(ee, 2);
		(function(e, t) {
			ut(t, !0), tm(e, gv);
			let n = /* @__PURE__ */ I(() => t.reports[0] ?? null);
			var r = hv(), i = z(r), a = z(i), o = V(z(a));
			fe(2), F(a);
			var s = H(a, 2), c = (e) => {
				var n = ov();
				U(() => Z(n, "disabled", t.busyOp !== null)), G("click", n, function(...e) {
					t.onRefresh?.apply(this, e);
				}), K(e, n);
			};
			J(s, (e) => {
				t.onRefresh && e(c);
			}), F(i);
			var l = H(i, 2), u = (e) => {
				K(e, sv());
			}, d = (e) => {
				var r = mv(), i = z(r), a = H(z(i));
				mp(a, 23, () => t.reports, (e) => e.path, (e, r, i) => {
					var a = pv(), o = z(a), s = V(o, !0), c = H(o), l = z(c), u = z(l), d = V(u, !0), f = H(u, 2), p = V(f, !0);
					F(l), F(c);
					var m = H(c), h = z(m), g = V(h), _ = V(H(h, 2));
					F(m);
					var v = H(m), y = V(v, !0), b = H(v), x = z(b), S = (e) => {
						var t = df();
						U((e) => q(t, `${e ?? ""}%`), [() => W(r).control_strict_pass_pct.toFixed(1)]), K(e, t);
					}, C = (e) => {
						K(e, cv());
					};
					J(x, (e) => {
						W(r).control_strict_pass_pct !== null && W(r).control_strict_pass_pct !== void 0 ? e(S) : e(C, -1);
					}), F(b);
					var w = H(b), T = z(w), E = (e) => {
						K(e, lv());
					}, D = (e) => {
						var t = uv(), n = V(t, !0);
						U((e) => {
							Q(t, "title", W(r).model_sha256), q(n, e);
						}, [() => W(r).model_sha256.slice(0, 8)]), K(e, t);
					}, O = (e) => {
						K(e, dv());
					};
					J(T, (e) => {
						W(r).valid_summary ? W(r).model_sha256 ? e(D, 1) : e(O, -1) : e(E);
					}), F(w);
					var k = H(w), ee = z(k), A = z(ee), te = H(A, 2), j = H(te, 2), ne = (e) => {
						var i = fv();
						U(() => Z(i, "disabled", t.busyOp !== null)), G("click", i, () => t.onComparePair(W(r).path, W(n).path)), K(e, i);
					};
					J(j, (e) => {
						W(n) && W(n).path !== W(r).path && e(ne);
					}), F(ee), F(k), F(a), U((e, t) => {
						q(s, W(i) + 1), q(d, W(r).model), Q(f, "title", W(r).path), q(p, W(r).file_name), q(g, `${e ?? ""}%`), q(_, `(${W(r).eval_count ?? ""})`), q(y, t);
					}, [() => W(r).eval_strict_pass_pct.toFixed(1), () => W(r).eval_mean_reasoning.toFixed(1)]), G("click", A, () => t.onSelectBase(W(r).path)), G("click", te, () => t.onSelectTuned(W(r).path)), K(e, a);
				}), F(a), F(i), F(r), K(e, r);
			};
			J(l, (e) => {
				t.reports.length === 0 ? e(u) : e(d, -1);
			}), F(r), U(() => q(o, `Experiment Leaderboard (${t.reports.length ?? ""})`)), K(e, r), dt();
		})(mt, {
			get reports() {
				return r();
			},
			get busyOp() {
				return t.busyOp;
			},
			onSelectBase: (e) => R(o, e),
			onSelectTuned: (e) => R(s, e),
			onComparePair: (e, n) => {
				R(o, e), R(s, n), t.onCompare(sh({
					baseReportPath: e,
					tunedReportPath: n,
					minSliceCount: W(_)
				}));
			},
			get onRefresh() {
				return t.onRefreshReports;
			}
		});
		var ht = H(mt, 2), gt = (e) => {
			var t = py(), n = z(t), r = z(n), i = H(z(r), 2), o = V(i, !0);
			F(r);
			var s = H(r, 2), c = (e) => {
				var t = iy(), n = V(t);
				U(() => q(n, `Slices evaluated: ${W(x).slice_gate.evaluated_slices ?? ""} · skipped:
            ${W(x).slice_gate.skipped_slices ?? ""} (min n=${W(x).slice_gate.min_slice_count ?? ""})`)), K(e, t);
			};
			J(s, (e) => {
				W(x).slice_gate && e(c);
			}), F(n);
			var l = H(n, 2), u = z(l), d = V(u), f = H(u, 2), m = V(f), h = H(f, 2), g = V(h), _ = H(h, 2), v = V(_), y = H(_, 2), b = V(y);
			F(l);
			var O = H(l, 2), k = z(O), ee = V(H(z(k), 2), !0);
			F(k);
			var A = H(k, 2), te = V(H(z(A), 2), !0);
			F(A);
			var j = H(A, 2), ne = V(H(z(j), 2), !0);
			F(j);
			var re = H(j, 2), ie = V(H(z(re), 2), !0);
			F(re);
			var ae = H(re, 2), M = V(H(z(ae), 2), !0);
			F(ae);
			var oe = H(ae, 2), N = V(H(z(oe), 2), !0);
			F(oe), F(O);
			var se = H(O, 2), ce = (e) => {
				var t = cy(), n = z(t), r = V(H(z(n), 2));
				F(n);
				var i = H(n, 2), a = z(i), o = (e) => {
					var t = ay();
					U(() => rm(t, `width: ${W(S).wins / W(C) * 100}%`)), K(e, t);
				};
				J(a, (e) => {
					W(S).wins > 0 && e(o);
				});
				var s = H(a, 2), c = (e) => {
					var t = oy();
					U(() => rm(t, `width: ${W(S).ties / W(C) * 100}%`)), K(e, t);
				};
				J(s, (e) => {
					W(S).ties > 0 && e(c);
				});
				var l = H(s, 2), u = (e) => {
					var t = sy();
					U(() => rm(t, `width: ${W(S).losses / W(C) * 100}%`)), K(e, t);
				};
				J(l, (e) => {
					W(S).losses > 0 && e(u);
				}), F(i), F(t), U(() => {
					q(r, `${W(S).wins ?? ""}W · ${W(S).ties ?? ""}T · ${W(S).losses ?? ""}L (${W(C) ?? ""} tasks)`), Q(i, "aria-label", `${W(S).wins ?? ""} wins, ${W(S).ties ?? ""} ties, ${W(S).losses ?? ""} losses`);
				}), K(e, t);
			};
			J(se, (e) => {
				W(C) > 0 && e(ce);
			});
			var le = H(se, 2), P = (e) => {
				var t = uy(), n = z(t), r = H(z(n));
				mp(r, 21, () => W(w), ([e, t]) => e, (e, t) => {
					let n = /* @__PURE__ */ _t(() => p(W(t), 2)), r = () => W(n)[1];
					var i = ly(), a = z(i), o = V(z(a), !0);
					F(a);
					var s = H(a), c = z(s), l = V(c, !0);
					F(s);
					var u = H(s), d = V(u), f = H(u), m = V(f, !0), h = H(f), g = V(h, !0), _ = H(h), v = V(_, !0), y = H(_), b = z(y), x = (e) => {
						var t = df();
						U(() => q(t, `${r().win_loss_tie.wins ?? ""}/${r().win_loss_tie.losses ?? ""}/${r().win_loss_tie.ties ?? ""}`)), K(e, t);
					}, S = (e) => {
						K(e, df("—"));
					};
					J(b, (e) => {
						r().win_loss_tie ? e(x) : e(S, -1);
					}), F(y), F(i), U((e, t, i, a) => {
						q(o, W(n)[0]), Y(c, 1, `pill ${e ?? ""}`, "svelte-91ll7b"), q(l, r().status), q(d, `${r().base_count ?? ""}/${r().tuned_count ?? ""}`), q(m, t), q(g, i), q(v, a);
					}, [
						() => {
							var e = r().status;
							return e === "PASS" ? "good" : e === "FAIL" ? "bad" : "neutral";
						},
						() => ig(r().strict_pass_pp_delta, " pp"),
						() => ig(r().reasoning_delta),
						() => ig(r().grounding_violation_pp_delta, " pp")
					]), K(e, i);
				}), F(r), F(n), F(t), K(e, t);
			};
			J(le, (e) => {
				W(w).length > 0 && e(P);
			});
			var ue = H(le, 2), de = (e) => {
				var t = fy(), n = z(t), r = H(z(n), 2), i = z(r), o = V(i), s = H(i, 2), c = V(s), l = H(s, 2), u = V(l), d = H(l, 2), f = V(d);
				F(r), F(n);
				var p = H(n, 2), m = z(p), h = H(z(m));
				mp(h, 21, () => W(E), (e) => e.task_id, (e, t) => {
					var n = dy(), r = z(n), i = V(z(r), !0);
					F(r);
					var a = H(r), o = V(z(a), !0);
					F(a);
					var s = H(a), c = z(s), l = V(c, !0);
					F(s);
					var u = H(s), d = V(u), f = H(u), p = V(f), m = H(f), h = z(m), g = (e) => {
						var n = df();
						U((e) => q(n, e), [() => W(t).tuned_reasons.join("; ")]), K(e, n);
					}, _ = (e) => {
						var n = df();
						U((e) => q(n, `Fixed: ${e ?? ""}`), [() => W(t).base_reasons.join("; ")]), K(e, n);
					}, v = (e) => {
						K(e, df("—"));
					};
					J(h, (e) => {
						W(t).tuned_reasons && W(t).tuned_reasons.length > 0 ? e(g) : W(t).base_reasons && W(t).base_reasons.length > 0 ? e(_, 1) : e(v, -1);
					}), F(m), F(n), U((e) => {
						q(i, W(t).task_id), q(o, W(t).slice ?? "—"), Y(c, 1, rp([
							"pill",
							W(t).outcome === "win" && "good",
							W(t).outcome === "loss" && "bad"
						]), "svelte-91ll7b"), q(l, e), q(d, `${W(t).base_score ?? ""} → ${W(t).tuned_score ?? ""}
                      (${(W(t).score_delta >= 0 ? `+${W(t).score_delta}` : W(t).score_delta) ?? ""})`), q(p, `${W(t).base_reasoning ?? ""} → ${W(t).tuned_reasoning ?? ""}`);
					}, [() => W(t).outcome.toUpperCase()]), K(e, n);
				}), F(h), F(m), F(p), F(t), U(() => {
					Y(i, 1, rp(["chip", W(a) === "all" && "active"]), "svelte-91ll7b"), Q(i, "aria-pressed", W(a) === "all"), q(o, `All (${W(D).all ?? ""})`), Y(s, 1, rp(["chip", W(a) === "win" && "active"]), "svelte-91ll7b"), Q(s, "aria-pressed", W(a) === "win"), q(c, `Improved (${W(D).win ?? ""})`), Y(l, 1, rp(["chip", W(a) === "loss" && "active"]), "svelte-91ll7b"), Q(l, "aria-pressed", W(a) === "loss"), q(u, `Regressed (${W(D).loss ?? ""})`), Y(d, 1, rp(["chip", W(a) === "tie" && "active"]), "svelte-91ll7b"), Q(d, "aria-pressed", W(a) === "tie"), q(f, `Tied (${W(D).tie ?? ""})`);
				}), G("click", i, () => R(a, "all")), G("click", s, () => R(a, "win")), G("click", l, () => R(a, "loss")), G("click", d, () => R(a, "tie")), K(e, t);
			};
			J(ue, (e) => {
				W(T).length > 0 && e(de);
			}), F(t), U((e, t, n, r, a, s) => {
				Y(i, 1, `pill ${W(x).decision === "GO" ? "good" : "bad"}`, "svelte-91ll7b"), q(o, W(x).decision), Y(u, 1, `pill ${W(x).gates.reasoning_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(d, `Reasoning Gain: ${W(x).gates.reasoning_gain ? "PASS" : "FAIL"}`), Y(f, 1, `pill ${W(x).gates.strict_pass_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(m, `Strict Pass: ${W(x).gates.strict_pass_gain ? "PASS" : "FAIL"}`), Y(h, 1, `pill ${W(x).gates.no_control_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(g, `Control Holdout: ${W(x).gates.no_control_regression ? "PASS" : "FAIL"}`), Y(_, 1, `pill ${W(x).gates.no_grounding_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(v, `Grounding: ${W(x).gates.no_grounding_regression ? "PASS" : "FAIL"}`), Y(y, 1, `pill ${W(x).gates.no_slice_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(b, `Slices: ${W(x).gates.no_slice_regression ? "PASS" : "FAIL"}`), q(ee, e), q(te, t), q(ne, n), q(ie, r), q(M, a), q(N, s);
			}, [
				() => ig(W(x).eval_strict_pass_pp_delta, " pp"),
				() => ig(W(x).eval_reasoning_delta),
				() => ig(W(x).eval_style_delta),
				() => ig(W(x).control_strict_pass_pp_delta, " pp"),
				() => ig(W(x).eval_grounding_violation_pp_delta, " pp"),
				() => ig(W(x).eval_escalation_pp_delta, " pp")
			]), K(e, t);
		};
		J(ht, (e) => {
			W(x) && W(S) && e(gt);
		});
		var en = H(ht, 2), tn = (e) => {
			var t = hy(), n = H(z(t), 2), r = z(n), i = H(z(r));
			mp(i, 21, () => W(O), ([e, t]) => e, (e, t) => {
				let n = /* @__PURE__ */ _t(() => p(W(t), 2)), r = () => W(n)[1];
				var i = my(), a = z(i), o = V(z(a), !0);
				F(a);
				var s = H(a), c = V(s, !0), l = H(s), u = V(l), d = H(l), f = V(d, !0), m = H(d), h = V(m, !0), g = H(m), _ = V(g, !0), v = H(g), y = V(v), b = V(H(v));
				F(i), U((e, t, i, a, s, l, d) => {
					q(o, W(n)[0]), q(c, r().count), q(u, `${r().strict_pass ?? ""}/${r().count ?? ""} (${e ?? ""}%)`), q(f, t), q(h, i), q(_, a), q(y, `${s ?? ""}%`), q(b, `${l ?? ""} / ${d ?? ""} ms`);
				}, [
					() => r().strict_pass_pct.toFixed(1),
					() => r().mean_score.toFixed(1),
					() => r().mean_reasoning_score.toFixed(1),
					() => r().mean_style_score.toFixed(1),
					() => r().grounding_violation_pct.toFixed(1),
					() => r().latency_p50_ms.toFixed(0),
					() => r().latency_p95_ms.toFixed(0)
				]), K(e, i);
			}), F(i), F(r), F(n), F(t), K(e, t);
		};
		J(en, (e) => {
			W(O).length > 0 && e(tn);
		}), F(k), U(() => {
			Z(se, "disabled", !W(y)), Z(lt, "disabled", !W(b));
		}), $(ne, () => W(o), (e) => R(o, e)), $(ie, () => W(s), (e) => R(s, e)), $(N, () => W(c), (e) => R(c, e)), G("click", se, function() {
			let e = sh({
				baseReportPath: W(o),
				tunedReportPath: W(s),
				minSliceCount: W(_)
			});
			t.onCompare(e);
		}), $(de, () => W(l), (e) => R(l, e)), $(me, () => W(u), (e) => R(u, e)), $(ge, () => W(d), (e) => R(d, e)), $(rt, () => W(f), (e) => R(f, e)), $(at, () => W(h), (e) => R(h, e)), $(st, () => W(m), (e) => R(m, e)), G("click", lt, async function() {
			let e = function(e) {
				let t = e.baseUrl.trim(), n = e.model.trim(), r = e.tasksPath.trim(), i = e.outPath.trim(), a = e.splits.trim() || "eval,control";
				if (!t) throw Error("Endpoint base URL is required.");
				if (!n) throw Error("Model identifier is required.");
				if (!r) throw Error("Benchmark tasks JSONL path is required.");
				if (!i) throw Error("Output report JSON path is required.");
				let o = e.modelGguf.trim();
				return {
					base_url: t,
					model: n,
					tasks_path: r,
					out_path: i,
					...o ? { model_gguf: o } : {},
					splits: a,
					max_tokens: e.maxTokens,
					timeout_secs: e.timeoutSecs
				};
			}({
				baseUrl: W(l),
				model: W(u),
				tasksPath: W(d),
				outPath: W(f),
				modelGguf: W(m),
				splits: W(h),
				maxTokens: 1024,
				timeoutSecs: 180
			});
			await t.onGrade(e) && R(g, gi(e.out_path));
		}), K(e, k), dt();
	})(z(lr), {
		get busyOp() {
			return W(l);
		},
		get discovered() {
			return W(h);
		},
		get reports() {
			return W(O);
		},
		get prefillRequest() {
			return W(re);
		},
		get compareResult() {
			return W(E);
		},
		get gradeResult() {
			return W(D);
		},
		onCompare: function(e) {
			P("Compare reports", async () => {
				let n = await ch(t.host, "compare", e);
				R(E, n), t.host.notifications.show({
					title: `Go/No-Go: ${n.verdict.decision}`,
					tone: n.verdict.decision === "GO" ? "success" : "warning"
				});
			});
		},
		onGrade: async function(e) {
			return P("Grade endpoint", async () => {
				R(D, await ch(t.host, "grade", e)), W(k).includes(e.out_path) || R(k, gi([...W(k), e.out_path]));
				let n = await ch(t.host, "list_reports", { extra_paths: W(k) }).catch(() => null);
				n?.reports && R(O, n.reports.slice()), t.host.notifications.show({
					title: "Endpoint graded",
					description: e.out_path,
					tone: "success"
				});
			});
		},
		onRefreshReports: function() {
			P("Refresh reports", async () => {
				let e = await ch(t.host, "list_reports", W(k).length > 0 ? { extra_paths: W(k) } : {});
				R(O, e.reports.slice());
			});
		}
	}), F(lr);
	var ur = H(lr, 2), dr = z(ur);
	{
		let e = /* @__PURE__ */ I(() => W(n) === "simple");
		(function(e, t) {
			ut(t, !0), tm(e, av);
			let n = rh(t, "simpleMode", 3, !1), r = rh(t, "preflight", 3, null), i = rh(t, "profiles", 3, cg), a = rh(t, "discovered", 3, null), o = rh(t, "hfResults", 19, () => []), s = /* @__PURE__ */ L("distill"), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(null), f = /* @__PURE__ */ I(() => fg(r()).profile), p = /* @__PURE__ */ I(() => fg(r()).reason), m = /* @__PURE__ */ I(() => W(f)), h = /* @__PURE__ */ I(() => lg(i(), W(m))), g = /* @__PURE__ */ L(""), _ = /* @__PURE__ */ L("staging/distill"), v = /* @__PURE__ */ L("open_traffic"), y = /* @__PURE__ */ L(""), b = /* @__PURE__ */ L(""), x = /* @__PURE__ */ I(() => W(h).base_model), S = /* @__PURE__ */ I(() => W(h).recipe), C = /* @__PURE__ */ I(() => W(h).secret_policy), w = /* @__PURE__ */ I(() => W(h).recover_verified_drafts), T = /* @__PURE__ */ I(() => W(h).min_examples), E = /* @__PURE__ */ I(() => W(h).export_gguf), D = /* @__PURE__ */ I(() => W(h).max_wall_secs), O = /* @__PURE__ */ I(() => W(h).checkpoint_interval_steps), k = /* @__PURE__ */ L(!1), ee = /* @__PURE__ */ L(""), A = /* @__PURE__ */ L(""), te = /* @__PURE__ */ L(""), j = /* @__PURE__ */ I(() => function(e, t) {
				return t.baseModel.trim() !== e.base_model || t.recipe !== e.recipe || t.secretPolicy !== e.secret_policy || t.recoverVerifiedDrafts !== e.recover_verified_drafts || t.minExamples !== e.min_examples || t.exportGguf !== e.export_gguf || t.maxWallSecs !== e.max_wall_secs;
			}(W(h), {
				baseModel: W(x),
				recipe: W(S),
				secretPolicy: W(C),
				recoverVerifiedDrafts: W(w),
				minExamples: W(T),
				exportGguf: W(E),
				maxWallSecs: W(D)
			})), ne = /* @__PURE__ */ I(() => !W(h).builtin || ug(W(h))), re = /* @__PURE__ */ I(() => ({
				id: W(u) ? `${W(h).id}-custom` : W(h).id,
				label: W(u) ? `${W(h).label} (Custom)` : W(h).label,
				hardware_hint: W(h).hardware_hint,
				base_model: W(x),
				recipe: W(S),
				secret_policy: W(C),
				recover_verified_drafts: W(w),
				min_examples: W(T),
				max_seq_len: W(h).max_seq_len,
				lora_r: W(h).lora_r,
				lora_alpha: W(h).lora_alpha,
				checkpoint_interval_steps: W(O),
				max_wall_secs: W(D),
				quant_type: W(h).quant_type,
				export_gguf: W(E)
			}));
			function ie(e) {
				let t = lg(i(), e);
				R(m, t.id), R(d, null), R(x, t.base_model), R(S, t.recipe), R(C, t.secret_policy), R(w, t.recover_verified_drafts), R(T, t.min_examples), R(E, t.export_gguf), R(D, t.max_wall_secs), R(O, t.checkpoint_interval_steps);
			}
			function ae(e) {
				R(d, null), R(u, gi(e)), R(l, !0);
			}
			async function M(e) {
				t.onSaveProfile && await t.onSaveProfile(e) && (R(m, e.id), R(l, !1));
			}
			async function oe() {
				if (!t.onDeleteProfile) return;
				let e = W(h).id, n = W(h).builtin;
				await t.onDeleteProfile(e) && (R(d, null), n || ie(W(f)));
			}
			let N = /* @__PURE__ */ I(() => t.busyOp === null && ah(W(g)).length > 0 && W(_).trim().length > 0 && W(x).trim().length > 0 && Number.isInteger(W(T)) && W(T) >= 1 && Number.isInteger(W(D)) && W(D) >= 60 && W(D) <= 604800 && (!W(k) || !W(E) || W(ee).trim().length > 0 && W(A).trim().length > 0));
			async function se(e) {
				let n = function(e) {
					let t = ah(e.capturePathsRaw), n = e.workDir.trim(), r = e.baseModel.trim();
					if (t.length === 0) throw Error("At least one capture JSONL path is required.");
					if (!n) throw Error("Work directory is required.");
					if (!r) throw Error("Base model is required.");
					if (!Number.isInteger(e.minExamples) || e.minExamples < 1) throw Error("min_examples must be an integer >= 1.");
					let i = {
						capture_paths: t,
						work_dir: n,
						...e.profile ? { profile: e.profile } : {},
						open_traffic: e.mode === "open_traffic",
						base_model: r,
						recipe: e.recipe,
						secret_policy: e.secretPolicy,
						recover_verified_drafts: e.recoverVerifiedDrafts,
						min_examples: e.minExamples,
						...e.checkpointIntervalSteps != null && e.checkpointIntervalSteps > 0 ? { checkpoint_interval_steps: e.checkpointIntervalSteps } : {},
						...e.maxWallSecs != null && e.maxWallSecs >= 60 ? { max_wall_secs: e.maxWallSecs } : {},
						export_gguf: e.exportGguf,
						dry_run: e.dryRun
					}, a = i;
					if (e.mode === "open_traffic") {
						let t = e.holdoutTasksPath.trim();
						t && (a = {
							...i,
							holdout_tasks_path: t
						});
					} else {
						let t = e.tasksPath.trim();
						t && (a = {
							...i,
							tasks_path: t
						});
					}
					if (e.exportGguf && e.promoteAutoServe) {
						let t = e.promoteBaseReportPath.trim(), n = e.promoteTasksPath.trim();
						if (!t || !n) throw Error("Auto-serve promotion requires both base report path and benchmark tasks path.");
						let r = e.promoteSlotDir.trim();
						return {
							...a,
							promote_auto_serve: !0,
							promote_base_report_path: t,
							promote_tasks_path: n,
							...r ? { promote_slot_dir: r } : {}
						};
					}
					return a;
				}({
					capturePathsRaw: W(g),
					workDir: W(_),
					profile: W(m),
					mode: W(v),
					tasksPath: W(y),
					holdoutTasksPath: W(b),
					baseModel: W(x),
					recipe: W(S),
					secretPolicy: W(C),
					recoverVerifiedDrafts: W(w),
					minExamples: W(T),
					maxWallSecs: W(D),
					checkpointIntervalSteps: W(O),
					exportGguf: W(E),
					promoteAutoServe: W(k),
					promoteBaseReportPath: W(ee),
					promoteTasksPath: W(A),
					promoteSlotDir: W(te),
					dryRun: e
				});
				await t.onDistill(n);
			}
			var ce = iv(), le = z(ce), P = (e) => {
				var t = a0(), n = z(t), r = H(n, 2), i = H(r, 2), a = H(i, 2);
				F(t), U(() => {
					Y(n, 1, rp(["subtab", W(s) === "distill" && "active"]), "svelte-1hxpfyd"), Q(n, "aria-selected", W(s) === "distill"), Y(r, 1, rp(["subtab", W(s) === "hygiene" && "active"]), "svelte-1hxpfyd"), Q(r, "aria-selected", W(s) === "hygiene"), Y(i, 1, rp(["subtab", W(s) === "ingest" && "active"]), "svelte-1hxpfyd"), Q(i, "aria-selected", W(s) === "ingest"), Y(a, 1, rp(["subtab", W(s) === "manual" && "active"]), "svelte-1hxpfyd"), Q(a, "aria-selected", W(s) === "manual");
				}), G("click", n, () => R(s, "distill")), G("click", r, () => R(s, "hygiene")), G("click", i, () => R(s, "ingest")), G("click", a, () => R(s, "manual")), K(e, t);
			};
			J(le, (e) => {
				n() || e(P);
			});
			var ue = H(le, 2), de = z(ue), pe = z(de), me = V(pe, !0), he = H(pe, 2), ge = z(he), _e = (e) => {
				K(e, df("Pick a hardware profile, point at your MoA capture file, and preview or start bounded\n          idle-GPU training."));
			}, et = (e) => {
				K(e, df("Prepare MoA captures, verify the minimum yield gate, and launch an isolated preemptible\n          training job (with optional dry-run preview before touching disk)."));
			};
			J(ge, (e) => {
				n() ? e(_e) : e(et, -1);
			}), F(he);
			var tt = H(he, 2);
			(function(e, t) {
				ut(t, !0), tm(e, i0);
				var n = r0(), r = z(n), i = V(H(z(r), 2), !0);
				F(r);
				var a = H(r, 2);
				mp(a, 21, () => t.profiles, (e) => e.id, (e, n) => {
					var r = n0(), i = z(r), a = z(i), o = V(a, !0), s = H(a, 2), c = z(s), l = (e) => {
						K(e, h1());
					};
					J(c, (e) => {
						t.recommended === W(n).id && e(l);
					});
					var u = H(c, 2), d = (e) => {
						K(e, g1());
					}, f = (e) => {
						K(e, _1());
					}, p = /* @__PURE__ */ I(() => ug(W(n)));
					J(u, (e) => {
						W(n).builtin ? W(p) && e(f, 1) : e(d);
					});
					var m = H(u, 2), h = (e) => {
						K(e, e0());
					};
					J(m, (e) => {
						t.selected === W(n).id && t.customized && e(h);
					}), F(s), F(i);
					var g = H(i, 2), _ = (e) => {
						var t = t0(), r = V(t, !0);
						U(() => q(r, W(n).hardware_hint)), K(e, t);
					};
					J(g, (e) => {
						W(n).hardware_hint && e(_);
					});
					var v = V(H(g, 2), !0);
					F(r), U((e) => {
						Q(r, "tabindex", t.selected === W(n).id ? 0 : -1), Y(r, 1, rp(["card", t.selected === W(n).id && "selected"]), "svelte-wuhoor"), Q(r, "aria-checked", t.selected === W(n).id), q(o, W(n).label), q(v, e);
					}, [() => {
						var e = W(n);
						return `${e.base_model.split("/").pop() ?? e.base_model} · ${e.recipe === "sft-dpo-lora" ? "SFT+DPO" : "SFT only"} · ${dg(e.max_wall_secs)} cap · ${e.quant_type}`;
					}]), G("click", r, () => t.onSelect(W(n).id)), K(e, r);
				}), F(a), F(n), U(() => q(i, t.recommendationReason)), G("keydown", a, function(e) {
					let n = t.profiles.findIndex((e) => e.id === t.selected), r = t.profiles.length;
					if (r === 0) return;
					let i = -1;
					if (e.key === "ArrowRight" || e.key === "ArrowDown" ? i = (n + 1) % r : e.key === "ArrowLeft" || e.key === "ArrowUp" ? i = (n - 1 + r) % r : e.key === "Home" ? i = 0 : e.key === "End" && (i = r - 1), i < 0) return;
					e.preventDefault();
					let a = t.profiles[i];
					a && (t.onSelect(a.id), e.currentTarget.querySelectorAll("[role=\"radio\"]")[i]?.focus());
				}), K(e, n), dt();
			})(tt, {
				get profiles() {
					return i();
				},
				get selected() {
					return W(h).id;
				},
				get recommended() {
					return W(f);
				},
				get customized() {
					return W(j);
				},
				get recommendationReason() {
					return W(p);
				},
				onSelect: ie
			});
			var nt = H(tt, 2), rt = (e) => {
				var n = l0(), r = z(n), i = (e) => {
					var n = o0(), r = B(n), i = V(r), a = H(r, 2);
					U(() => {
						Z(r, "disabled", t.busyOp !== null), q(i, `Edit "${W(h).label ?? ""}"`), Z(a, "disabled", t.busyOp !== null);
					}), G("click", r, () => ae(!1)), G("click", a, () => ae(!0)), K(e, n);
				};
				J(r, (e) => {
					t.onSaveProfile && e(i);
				});
				var a = H(r, 2), o = (e) => {
					var n = ff(), r = B(n), i = (e) => {
						var n = s0(), r = B(n), i = V(r, !0), a = H(r, 2);
						U(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, W(h).builtin ? "Confirm Reset" : "Confirm Delete"), Z(a, "disabled", t.busyOp !== null);
						}), G("click", r, oe), G("click", a, () => R(d, null)), K(e, n);
					}, a = (e) => {
						var n = c0(), r = V(n, !0);
						U(() => {
							Z(n, "disabled", t.busyOp !== null), q(r, W(h).builtin ? "Reset Built-in" : "Delete Profile");
						}), G("click", n, () => R(d, gi(W(h).id))), K(e, n);
					};
					J(r, (e) => {
						W(d) === W(h).id ? e(i) : e(a, -1);
					}), K(e, n);
				};
				J(a, (e) => {
					t.onDeleteProfile && W(ne) && e(o);
				}), F(n), K(e, n);
			};
			J(nt, (e) => {
				(t.onSaveProfile || t.onDeleteProfile) && e(rt);
			});
			var it = H(nt, 2), at = (e) => {
				(function(e, t) {
					ut(t, !0), tm(e, m1);
					let n = /* @__PURE__ */ I(() => t.initialDraft.id), r = /* @__PURE__ */ I(() => t.initialDraft.label), i = /* @__PURE__ */ I(() => t.initialDraft.hardware_hint), a = /* @__PURE__ */ I(() => t.initialDraft.base_model), o = /* @__PURE__ */ I(() => t.initialDraft.recipe), s = /* @__PURE__ */ I(() => t.initialDraft.secret_policy), c = /* @__PURE__ */ I(() => t.initialDraft.recover_verified_drafts), l = /* @__PURE__ */ I(() => t.initialDraft.min_examples), u = /* @__PURE__ */ I(() => t.initialDraft.max_seq_len), d = /* @__PURE__ */ I(() => t.initialDraft.lora_r), f = /* @__PURE__ */ I(() => t.initialDraft.lora_alpha), p = /* @__PURE__ */ I(() => t.initialDraft.checkpoint_interval_steps), m = /* @__PURE__ */ I(() => t.initialDraft.max_wall_secs), h = /* @__PURE__ */ I(() => t.initialDraft.quant_type), g = /* @__PURE__ */ I(() => t.initialDraft.export_gguf), _ = /* @__PURE__ */ I(() => W(n).trim().length === 0 ? "Profile ID is required." : W(a).trim().length === 0 ? "Base model is required." : !Number.isInteger(W(l)) || W(l) < 1 || W(l) > 1e5 ? "Min verified examples must be an integer between 1 and 100,000." : !Number.isInteger(W(m)) || W(m) < 60 || W(m) > 604800 ? "Max wall time must be an integer between 60 and 604,800 seconds." : !Number.isInteger(W(p)) || W(p) < 1 || W(p) > 1e4 ? "Checkpoint interval must be an integer between 1 and 10,000 steps." : !Number.isInteger(W(u)) || W(u) < 128 || W(u) > 65536 ? "Max sequence length must be an integer between 128 and 65,536." : !Number.isInteger(W(d)) || W(d) < 4 || W(d) > 256 ? "LoRA rank (r) must be an integer between 4 and 256." : !Number.isInteger(W(f)) || W(f) < 4 || W(f) > 512 ? "LoRA alpha must be an integer between 4 and 512." : null), v = /* @__PURE__ */ I(() => t.busyOp === null && W(_) === null);
					var y = p1(), b = z(y), x = H(z(b), 2);
					F(b);
					var S = H(b, 4), C = z(S), w = H(z(C));
					X(w), F(C);
					var T = H(C, 2), E = H(z(T));
					X(E), F(T);
					var D = H(T, 2), O = H(z(D));
					X(O), F(D), F(S);
					var k = H(S, 2), ee = z(k), A = H(z(ee));
					X(A), F(ee);
					var te = H(ee, 2), j = H(z(te)), ne = z(j);
					ne.value = ne.__value = "sft-dpo-lora";
					var re = H(ne);
					re.value = re.__value = "sft-lora", F(j), om(j), F(te);
					var ie = H(te, 2), ae = H(z(ie)), M = z(ae);
					M.value = M.__value = "redact";
					var oe = H(M);
					oe.value = oe.__value = "drop";
					var N = H(oe);
					N.value = N.__value = "off", F(ae), om(ae), F(ie), F(k);
					var se = H(k, 2), ce = z(se), le = z(ce), P = H(le);
					X(P), F(ce);
					var ue = H(ce, 2), de = H(z(ue));
					X(de), F(ue);
					var pe = H(ue, 2), me = H(z(pe));
					X(me), F(pe), F(se);
					var he = H(se, 2), ge = z(he), _e = H(z(ge));
					X(_e), F(ge);
					var et = H(ge, 2), tt = H(z(et));
					X(tt), F(et);
					var nt = H(et, 2), rt = H(z(nt));
					X(rt), F(nt);
					var it = H(nt, 2), at = H(z(it));
					X(at), F(it), F(he);
					var ot = H(he, 2), st = z(ot), ct = z(st);
					X(ct), fe(2), F(st);
					var lt = H(st, 2), ft = z(lt);
					X(ft), fe(2), F(lt), F(ot);
					var pt = H(ot, 2);
					mp(pt, 20, () => og, (e) => e, (e, t) => {
						var n = d1(), r = {};
						U(() => {
							r !== (r = t) && (n.value = (n.__value = r) ?? "");
						}), K(e, n);
					}), F(pt);
					var mt = H(pt, 2);
					mp(mt, 20, () => sg, (e) => e, (e, t) => {
						var n = d1(), r = {};
						U(() => {
							r !== (r = t) && (n.value = (n.__value = r) ?? "");
						}), K(e, n);
					}), F(mt);
					var ht = H(mt, 2), gt = (e) => {
						var t = f1(), n = V(t, !0);
						U(() => q(n, W(_))), K(e, t);
					};
					J(ht, (e) => {
						W(_) && e(gt);
					});
					var _t = V(H(ht, 2));
					F(y), U((e) => {
						q(le, `Max wall time (secs · ${e ?? ""}) `), Z(_t, "disabled", !W(v));
					}, [() => dg(W(m))]), G("click", x, function(...e) {
						t.onCancel?.apply(this, e);
					}), $(w, () => W(n), (e) => R(n, e)), $(E, () => W(r), (e) => R(r, e)), $(O, () => W(i), (e) => R(i, e)), $(A, () => W(a), (e) => R(a, e)), sm(j, () => W(o), (e) => R(o, e)), sm(ae, () => W(s), (e) => R(s, e)), $(P, () => W(m), (e) => R(m, e)), $(de, () => W(l), (e) => R(l, e)), $(me, () => W(p), (e) => R(p, e)), $(_e, () => W(u), (e) => R(u, e)), $(tt, () => W(d), (e) => R(d, e)), $(rt, () => W(f), (e) => R(f, e)), $(at, () => W(h), (e) => R(h, e)), _m(ct, () => W(g), (e) => R(g, e)), _m(ft, () => W(c), (e) => R(c, e)), G("click", _t, async function() {
						let e = W(n).trim().toLowerCase();
						await t.onSave({
							id: e,
							label: W(r).trim() || e,
							hardware_hint: W(i).trim(),
							base_model: W(a).trim(),
							recipe: W(o),
							secret_policy: W(s),
							recover_verified_drafts: W(c),
							min_examples: W(l),
							max_seq_len: W(u),
							lora_r: W(d),
							lora_alpha: W(f),
							checkpoint_interval_steps: W(p),
							max_wall_secs: W(m),
							quant_type: W(h).trim() || t.initialDraft.quant_type,
							export_gguf: W(g)
						});
					}), K(e, y), dt();
				})(e, {
					get busyOp() {
						return t.busyOp;
					},
					get initialDraft() {
						return W(re);
					},
					onSave: M,
					onCancel: () => R(l, !1)
				});
			};
			J(it, (e) => {
				W(l) && t.onSaveProfile && e(at);
			});
			var ot = H(it, 2), st = z(ot), ct = H(z(st));
			ac(ct), F(st);
			var lt = H(st, 2), ft = (e) => {
				var t = d0();
				mp(H(z(t), 2), 16, () => a().capture_paths.slice(0, 6), (e) => e, (e, t) => {
					var n = u0(), r = V(n, !0);
					U((e) => {
						Q(n, "title", t), q(r, e);
					}, [() => mg(t)]), G("click", n, () => R(g, gi(function(e, t) {
						let n = ah(e);
						return n.includes(t) ? e : n.length === 0 ? t : `${n.join("\n")}
${t}`;
					}(W(g), t)))), K(e, n);
				}), F(t), K(e, t);
			};
			J(lt, (e) => {
				a() && a().capture_paths.length > 0 && e(ft);
			});
			var pt = H(lt, 2), mt = (e) => {
				var t = p0(), n = z(t), r = V(n, !0), i = H(n, 2), a = (e) => {
					var t = f0();
					G("click", t, () => ie(W(h).id)), K(e, t);
				};
				J(i, (e) => {
					W(j) && e(a);
				}), F(t), U(() => {
					Q(n, "aria-expanded", W(c)), q(r, W(c) ? "Hide parameters" : "Customize parameters");
				}), G("click", n, () => R(c, !W(c))), K(e, t);
			};
			J(pt, (e) => {
				n() && e(mt);
			});
			var ht = H(pt, 2), gt = (e) => {
				var n = nv(), r = B(n), i = z(r), s = H(z(i));
				X(s), F(i);
				var c = H(i, 2), l = H(z(c));
				X(l), F(c);
				var u = H(c, 2), d = H(z(u)), f = z(d);
				f.value = f.__value = "sft-dpo-lora";
				var p = H(f);
				p.value = p.__value = "sft-lora", F(d), om(d), F(u), F(r);
				var m = H(r, 2);
				mp(m, 20, () => og, (e) => e, (e, t) => {
					var n = m0(), r = {};
					U(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), F(m);
				var h = H(m, 2), g = (e) => {
					(function(e, t) {
						ut(t, !0), tm(e, u1);
						let n = /* @__PURE__ */ L(!1), r = /* @__PURE__ */ L("Qwen3-4B");
						function i(e) {
							return e >= 1e6 ? `${(e / 1e6).toFixed(1)}M` : e >= 1e3 ? `${(e / 1e3).toFixed(1)}k` : String(e);
						}
						function a() {
							if (t.busyOp !== null) return;
							let e = W(r).trim();
							e && t.onSearch(e);
						}
						var o = l1(), s = z(o), c = V(s, !0), l = H(s, 2), u = (e) => {
							var o = c1(), s = z(o), c = z(s);
							X(c);
							var l = H(c, 2), u = V(l, !0);
							F(s);
							var d = H(s, 2), f = (e) => {
								var r = s1();
								mp(r, 21, () => t.results, (e) => e.id, (e, r) => {
									var a = o1(), o = z(a), s = z(o), c = V(s, !0), l = H(s, 2), u = V(l), d = H(l, 2), f = (e) => {
										K(e, a1());
									};
									J(d, (e) => {
										W(r).gated && e(f);
									}), F(o);
									var p = H(o, 2);
									F(a), U((e, t) => {
										q(c, W(r).id), q(u, `${e ?? ""} dl · ${t ?? ""} likes`);
									}, [() => i(W(r).downloads), () => i(W(r).likes)]), G("click", p, () => {
										t.onPickModel(W(r).id), R(n, !1);
									}), K(e, a);
								}), F(r), K(e, r);
							};
							J(d, (e) => {
								t.results.length > 0 && e(f);
							}), F(o), U((e) => {
								Z(l, "disabled", e), q(u, t.busyOp === "Search Hugging Face" ? "Searching…" : "Search Hub");
							}, [() => t.busyOp !== null || W(r).trim().length === 0]), G("keydown", c, (e) => {
								e.key === "Enter" && (e.preventDefault(), a());
							}), $(c, () => W(r), (e) => R(r, e)), G("click", l, a), K(e, o);
						};
						J(l, (e) => {
							W(n) && e(u);
						}), F(o), U(() => {
							Q(s, "aria-expanded", W(n)), q(c, W(n) ? "Hide Hugging Face Search" : "Browse Hugging Face Models…");
						}), G("click", s, () => R(n, !W(n))), K(e, o), dt();
					})(e, {
						get busyOp() {
							return t.busyOp;
						},
						get results() {
							return o();
						},
						get onSearch() {
							return t.onSearchHf;
						},
						onPickModel: (e) => R(x, e)
					});
				};
				J(h, (e) => {
					t.onSearchHf && e(g);
				});
				var O = H(h, 2), j = z(O), ne = H(z(j)), re = z(ne);
				re.value = re.__value = "open_traffic";
				var ie = H(re);
				ie.value = ie.__value = "benchmark_tasks", F(ne), om(ne), F(j);
				var ae = H(j, 2), M = H(z(ae)), oe = z(M);
				oe.value = oe.__value = "redact";
				var N = H(oe);
				N.value = N.__value = "drop";
				var se = H(N);
				se.value = se.__value = "off", F(M), om(M), F(ae);
				var ce = H(ae, 2), le = H(z(ce));
				X(le), F(ce);
				var P = H(ce, 2), ue = z(P), de = H(ue);
				X(de), F(P), F(O);
				var pe = H(O, 2), me = (e) => {
					var t = h0(), n = H(z(t));
					X(n), F(t), $(n, () => W(y), (e) => R(y, e)), K(e, t);
				}, he = (e) => {
					var t = g0(), n = H(z(t));
					X(n), F(t), $(n, () => W(b), (e) => R(b, e)), K(e, t);
				};
				J(pe, (e) => {
					W(v) === "benchmark_tasks" ? e(me) : e(he, -1);
				});
				var ge = H(pe, 2), _e = (e) => {
					var t = _0();
					mp(H(z(t), 2), 16, () => a().task_suite_paths.slice(0, 6), (e) => e, (e, t) => {
						var n = u0(), r = V(n, !0);
						U((e) => {
							Q(n, "title", t), q(r, e);
						}, [() => mg(t)]), G("click", n, () => {
							W(v) === "benchmark_tasks" ? R(y, gi(t)) : R(b, gi(t));
						}), K(e, n);
					}), F(t), K(e, t);
				};
				J(ge, (e) => {
					a() && a().task_suite_paths.length > 0 && e(_e);
				});
				var et = H(ge, 2), tt = z(et);
				X(tt), fe(2), F(et);
				var nt = H(et, 2), rt = z(nt);
				X(rt), fe(2), F(nt);
				var it = H(nt, 2), at = (e) => {
					var t = tv(), n = B(t), r = z(n);
					X(r), fe(2), F(n);
					var i = H(n, 2), a = (e) => {
						var t = ev(), n = z(t), r = H(z(n));
						X(r), F(n);
						var i = H(n, 2), a = H(z(i));
						X(a), F(i);
						var o = H(i, 2), s = H(z(o));
						X(s), F(o), F(t), $(r, () => W(ee), (e) => R(ee, e)), $(a, () => W(A), (e) => R(A, e)), $(s, () => W(te), (e) => R(te, e)), K(e, t);
					};
					J(i, (e) => {
						W(k) && e(a);
					}), _m(r, () => W(k), (e) => R(k, e)), K(e, t);
				};
				J(it, (e) => {
					W(E) && e(at);
				}), U((e) => q(ue, `Max wall time (secs · ${e ?? ""}) `), [() => dg(W(D))]), $(s, () => W(_), (e) => R(_, e)), $(l, () => W(x), (e) => R(x, e)), sm(d, () => W(S), (e) => R(S, e)), sm(ne, () => W(v), (e) => R(v, ne.multiple ? fc(W(v), e) : e)), sm(M, () => W(C), (e) => R(C, e)), $(le, () => W(T), (e) => R(T, e)), $(de, () => W(D), (e) => R(D, e)), _m(tt, () => W(w), (e) => R(w, e)), _m(rt, () => W(E), (e) => R(E, e)), K(e, n);
			};
			J(ht, (e) => {
				(!n() || W(c)) && e(gt);
			});
			var _t = H(ht, 2), en = z(_t), tn = H(en, 2);
			F(_t), F(ot), F(de);
			var nn = H(de, 2), rn = (e) => {
				var n = rv(), r = z(n), i = z(r), a = H(z(i), 2), o = V(a, !0);
				F(i);
				var s = H(i, 2), c = V(H(z(s)), !0);
				F(s), F(r);
				var l = H(r, 2), u = V(l, !0), d = H(l, 2), f = z(d), p = V(H(z(f), 2));
				F(f);
				var m = H(f, 2), h = V(H(z(m), 2), !0);
				F(m);
				var g = H(m, 2), _ = V(H(z(g), 2), !0);
				F(g);
				var v = H(g, 2), y = V(H(z(v), 2), !0);
				F(v);
				var b = H(v, 2), x = V(H(z(b), 2));
				F(b);
				var S = H(b, 2), C = V(H(z(S), 2), !0);
				F(S), F(d), F(n), U((e) => {
					Y(a, 1, `pill ${e ?? ""}`, "svelte-1hxpfyd"), q(o, t.distillReport.status), q(c, t.distillReport.recipe), q(u, t.distillReport.detail), q(p, `${t.distillReport.prepare_stats.kept_examples ?? ""} / min ${t.distillReport.min_examples ?? ""}`), q(h, t.distillReport.prepare_stats.kept_dpo_pairs), q(_, t.distillReport.prepare_stats.kept_recovered_drafts), q(y, t.distillReport.prepare_stats.skipped_eval_or_control_leak), q(x, `${t.distillReport.prepare_stats.redacted_turns ?? ""} /
              ${t.distillReport.prepare_stats.skipped_secret_turns ?? ""}`), q(C, t.distillReport.prepare_stats.capture_lines_read);
				}, [() => {
					var e = t.distillReport.status;
					return e === "dry_run_ready" || e === "started" || e === "completed" ? "good" : e === "insufficient_yield" || e === "preempted" ? "warn" : "bad";
				}]), K(e, n);
			};
			J(nn, (e) => {
				t.distillReport && e(rn);
			}), F(ue);
			var an = H(ue, 2);
			(function(e, t) {
				ut(t, !0), tm(e, t1);
				let n = rh(t, "discovered", 3, null), r = /* @__PURE__ */ L(""), i = /* @__PURE__ */ L("30"), a = /* @__PURE__ */ L(!0), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ I(() => String(W(i) ?? "").trim()), c = /* @__PURE__ */ I(() => {
					if (W(s).length === 0) return !0;
					let e = Number(W(s));
					return Number.isInteger(e) && e >= 1;
				}), l = /* @__PURE__ */ I(() => t.busyOp === null && W(r).trim().length > 0 && W(c) && (W(s).length > 0 || W(a)));
				async function u(e) {
					let n = function(e) {
						let t = e.path.trim();
						if (!t) throw Error("Capture JSONL path is required.");
						let n = oh(e.maxAgeDays, "Max age (days)");
						if (n === void 0 && !e.dropSecrets) throw Error("Specify max age (days) or enable dropping secret-bearing turns.");
						return {
							path: t,
							...n === void 0 ? {} : { max_age_days: n },
							drop_secrets: e.dropSecrets,
							check_emails: e.checkEmails,
							dry_run: e.dryRun
						};
					}({
						path: W(r),
						maxAgeDays: W(s),
						dropSecrets: W(a),
						checkEmails: W(o),
						dryRun: e
					});
					await t.onPruneCapture(n);
				}
				var d = e1(), f = H(z(d), 4), p = z(f), m = H(z(p));
				X(m), F(p);
				var h = H(p, 2), g = (e) => {
					var t = s_();
					mp(H(z(t), 2), 16, () => n().capture_paths.slice(0, 6), (e) => e, (e, t) => {
						var n = o_(), i = V(n, !0);
						U((e) => {
							Q(n, "title", t), q(i, e);
						}, [() => mg(t)]), G("click", n, () => R(r, gi(t))), K(e, n);
					}), F(t), K(e, t);
				};
				J(h, (e) => {
					n() && n().capture_paths.length > 0 && e(g);
				});
				var _ = H(h, 2), v = z(_), y = H(z(v));
				X(y), F(v), F(_);
				var b = H(_, 2), x = z(b);
				X(x), fe(2), F(b);
				var S = H(b, 2), C = z(S);
				X(C), fe(2), F(S);
				var w = H(S, 2), T = z(w), E = H(T, 2), D = H(E, 2);
				F(w), F(f);
				var O = H(f, 2), k = (e) => {
					var n = g_(), r = B(n), i = z(r), a = V(H(z(i), 2));
					F(i);
					var o = H(i, 2), s = V(H(z(o), 2));
					F(o);
					var c = H(o, 2), l = H(z(c), 2), u = V(l, !0);
					F(c);
					var d = H(c, 2), f = V(H(z(d), 2), !0);
					F(d);
					var p = H(d, 2), m = (e) => {
						var n = c_(), r = V(H(z(n), 2));
						F(n), U((e, t) => q(r, `${e ?? ""} →
            ${t ?? ""}`), [() => rg(t.captureSummary.oldest_ts_unix_secs), () => rg(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
					};
					J(p, (e) => {
						(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(m);
					}), F(r);
					var h = H(r, 2), g = (e) => {
						var n = h_(), r = z(n), i = V(H(z(r), 2));
						F(r);
						var a = H(r, 2);
						mp(a, 21, () => t.captureSummary.sample_preview, (e) => e.line_number, (e, t) => {
							var n = m_(), r = z(n), i = z(r), a = V(i), o = H(i, 2), s = (e) => {
								K(e, l_());
							};
							J(o, (e) => {
								W(t).synthesized && e(s);
							});
							var c = H(o, 2), l = (e) => {
								var n = u_(), r = V(n);
								U(() => q(r, `${W(t).draft_count ?? ""} drafts`)), K(e, n);
							};
							J(c, (e) => {
								W(t).draft_count > 0 && e(l);
							});
							var u = H(c, 2), d = (e) => {
								K(e, d_());
							};
							J(u, (e) => {
								W(t).has_secret && e(d);
							}), F(r);
							var f = H(r, 2), p = (e) => {
								var n = f_(), r = H(z(n));
								F(n), U(() => q(r, ` ${W(t).prompt_preview ?? ""}`)), K(e, n);
							};
							J(f, (e) => {
								W(t).prompt_preview && e(p);
							});
							var m = H(f, 2), h = (e) => {
								var n = p_(), r = H(z(n));
								F(n), U(() => q(r, ` ${W(t).response_preview ?? ""}`)), K(e, n);
							};
							J(m, (e) => {
								W(t).response_preview && e(h);
							}), F(n), U(() => q(a, `Line #${W(t).line_number ?? ""}`)), K(e, n);
						}), F(a), F(n), U(() => q(i, `Showing first ${t.captureSummary.sample_preview.length ?? ""} of
            ${t.captureSummary.valid_json_lines ?? ""} valid turns`)), K(e, n);
					};
					J(h, (e) => {
						t.captureSummary.sample_preview && t.captureSummary.sample_preview.length > 0 && e(g);
					}), U((e) => {
						q(a, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(s, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(l, 1, rp(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-5504rd"), q(u, t.captureSummary.turns_with_secrets), q(f, e);
					}, [() => tg(t.captureSummary.file_bytes)]), K(e, n);
				};
				J(O, (e) => {
					t.captureSummary && e(k);
				});
				var ee = H(O, 2), A = (e) => {
					var n = __(), r = z(n), i = H(z(r), 2), a = V(i, !0);
					F(r);
					var o = H(r, 2), s = z(o), c = V(H(z(s), 2));
					F(s);
					var l = H(s, 2), u = V(H(z(l), 2), !0);
					F(l);
					var d = H(l, 2), f = V(H(z(d), 2), !0);
					F(d), F(o), F(n), U(() => {
						Y(i, 1, rp(["pill", t.pruneSummary.dry_run ? "warn" : "good"]), "svelte-5504rd"), q(a, t.pruneSummary.dry_run ? "DRY RUN" : "APPLIED"), q(c, `${t.pruneSummary.lines_before ?? ""} → ${t.pruneSummary.lines_kept ?? ""}`), q(u, t.pruneSummary.lines_removed_age), q(f, t.pruneSummary.lines_removed_secrets);
					}), K(e, n);
				};
				J(ee, (e) => {
					t.pruneSummary && e(A);
				}), F(d), U((e) => {
					Z(T, "disabled", e), Z(E, "disabled", !W(l)), Z(D, "disabled", !W(l));
				}, [() => !W(r).trim() || t.busyOp !== null]), $(m, () => W(r), (e) => R(r, e)), $(y, () => W(i), (e) => R(i, e)), _m(x, () => W(a), (e) => R(a, e)), _m(C, () => W(o), (e) => R(o, e)), G("click", T, () => t.onInspectCapture(W(r).trim())), G("click", E, () => u(!0)), G("click", D, () => u(!1)), K(e, d), dt();
			})(z(an), {
				get busyOp() {
					return t.busyOp;
				},
				get discovered() {
					return a();
				},
				get captureSummary() {
					return t.captureSummary;
				},
				get pruneSummary() {
					return t.pruneSummary;
				},
				get onInspectCapture() {
					return t.onInspectCapture;
				},
				get onPruneCapture() {
					return t.onPruneCapture;
				}
			}), F(an);
			var on = H(an, 2);
			(function(e, t) {
				ut(t, !0), tm(e, i1);
				let n = /* @__PURE__ */ L(""), r = /* @__PURE__ */ L("staging/ingested"), i = /* @__PURE__ */ L("auto"), a = /* @__PURE__ */ L(""), o = /* @__PURE__ */ L(""), s = /* @__PURE__ */ L("redact"), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ I(() => t.busyOp === null && ah(W(n)).length > 0 && W(r).trim().length > 0);
				var u = r1(), d = H(z(u), 4), f = z(d), p = H(z(f));
				ac(p), F(f);
				var m = H(f, 2), h = z(m), g = H(z(h));
				X(g), F(h);
				var _ = H(h, 2), v = H(z(_)), y = z(v);
				y.value = y.__value = "auto";
				var b = H(y);
				b.value = b.__value = "chat";
				var x = H(b);
				x.value = x.__value = "tools";
				var S = H(x);
				S.value = S.__value = "completions";
				var C = H(S);
				C.value = C.__value = "text", F(v), om(v), F(_);
				var w = H(_, 2), T = H(z(w)), E = z(T);
				E.value = E.__value = "redact";
				var D = H(E);
				D.value = D.__value = "drop";
				var O = H(D);
				O.value = O.__value = "off", F(T), om(T), F(w), F(m);
				var k = H(m, 2), ee = z(k), A = H(z(ee));
				X(A), F(ee);
				var te = H(ee, 2), j = H(z(te));
				X(j), F(te), F(k);
				var ne = H(k, 2), re = z(ne);
				X(re), fe(2), F(ne);
				var ie = V(H(ne, 2));
				F(d);
				var ae = H(d, 2), M = (e) => {
					var n = n1(), r = z(n), i = V(H(z(r), 2));
					F(r);
					var a = H(r, 2), o = V(H(z(a), 2));
					F(a);
					var s = H(a, 2), c = V(H(z(s), 2), !0);
					F(s);
					var l = H(s, 2), u = H(z(l), 2), d = V(z(u), !0);
					F(u), F(l), F(n), U(() => {
						q(i, `${t.ingestManifest.kept_examples ?? ""} / ${t.ingestManifest.kept_val_examples ?? ""}`), q(o, `${t.ingestManifest.redacted_turns ?? ""} / ${t.ingestManifest.skipped_secret_turns ?? ""}`), q(c, t.ingestManifest.skipped_invalid), q(d, t.ingestManifest.train_sft_sha256);
					}), K(e, n);
				};
				J(ae, (e) => {
					t.ingestManifest && e(M);
				}), F(u), U(() => Z(ie, "disabled", !W(l))), $(p, () => W(n), (e) => R(n, e)), $(g, () => W(r), (e) => R(r, e)), sm(v, () => W(i), (e) => R(i, v.multiple ? fc(W(i), e) : e)), sm(T, () => W(s), (e) => R(s, T.multiple ? fc(W(s), e) : e)), $(A, () => W(a), (e) => R(a, e)), $(j, () => W(o), (e) => R(o, e)), _m(re, () => W(c), (e) => R(c, e)), G("click", ie, async function() {
					let e = function(e) {
						let t = ah(e.inputPathsRaw), n = e.outDir.trim();
						if (t.length === 0) throw Error("At least one input dataset path is required.");
						if (!n) throw Error("Dataset output directory is required.");
						let r = e.valPath.trim(), i = e.testPath.trim();
						return {
							input_paths: t,
							out_dir: n,
							format: e.format,
							...r ? { val_path: r } : {},
							...i ? { test_path: i } : {},
							secret_policy: e.secretPolicy,
							redact_emails: e.redactEmails
						};
					}({
						inputPathsRaw: W(n),
						outDir: W(r),
						format: W(i),
						valPath: W(a),
						testPath: W(o),
						secretPolicy: W(s),
						redactEmails: W(c)
					});
					await t.onIngestDataset(e);
				}), K(e, u), dt();
			})(z(on), {
				get busyOp() {
					return t.busyOp;
				},
				get ingestManifest() {
					return t.ingestManifest;
				},
				get onIngestDataset() {
					return t.onIngestDataset;
				}
			}), F(on);
			var sn = H(on, 2);
			(function(e, t) {
				ut(t, !0), tm(e, a_);
				let n = /* @__PURE__ */ L(""), r = /* @__PURE__ */ L("staging/dataset"), i = /* @__PURE__ */ L("open_traffic"), a = /* @__PURE__ */ L(""), o = /* @__PURE__ */ L(""), s = /* @__PURE__ */ L("redact"), c = /* @__PURE__ */ L(!0), l = /* @__PURE__ */ L("Qwen/Qwen3-4B"), u = /* @__PURE__ */ L("sft-dpo-lora"), d = /* @__PURE__ */ L("staging/dataset/train_sft.jsonl"), f = /* @__PURE__ */ L("staging/dataset/train_dpo.jsonl"), p = /* @__PURE__ */ L("staging/job-run"), m = /* @__PURE__ */ L(!0), h = /* @__PURE__ */ I(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && (W(i) === "open_traffic" || W(a).trim().length > 0)), g = /* @__PURE__ */ I(() => t.busyOp === null && W(l).trim().length > 0 && W(d).trim().length > 0 && W(p).trim().length > 0 && (W(u) === "sft-lora" || W(f).trim().length > 0));
				var _ = i_(), v = z(_), y = H(z(v), 2), b = z(y), x = H(z(b));
				X(x), F(b);
				var S = H(b, 2), C = H(z(S)), w = z(C);
				w.value = w.__value = "open_traffic";
				var T = H(w);
				T.value = T.__value = "benchmark_tasks", F(C), om(C), F(S);
				var E = H(S, 2), D = (e) => {
					var t = gg(), n = H(z(t));
					X(n), F(t), $(n, () => W(a), (e) => R(a, e)), K(e, t);
				}, O = (e) => {
					var t = _g(), n = H(z(t));
					X(n), F(t), $(n, () => W(o), (e) => R(o, e)), K(e, t);
				};
				J(E, (e) => {
					W(i) === "benchmark_tasks" ? e(D) : e(O, -1);
				});
				var k = H(E, 2), ee = z(k), A = H(z(ee));
				X(A), F(ee);
				var te = H(ee, 2), j = H(z(te)), ne = z(j);
				ne.value = ne.__value = "redact";
				var re = H(ne);
				re.value = re.__value = "drop";
				var ie = H(re);
				ie.value = ie.__value = "off", F(j), om(j), F(te), F(k);
				var ae = H(k, 2), M = z(ae);
				X(M), fe(2), F(ae);
				var oe = H(ae, 2), N = z(oe), se = H(N, 2);
				F(oe);
				var ce = H(oe, 2), le = (e) => {
					var n = t_(), r = z(n), i = V(H(z(r), 2));
					F(r);
					var a = H(r, 2), o = V(H(z(a), 2));
					F(a);
					var s = H(a, 2), c = H(z(s), 2), l = V(c, !0);
					F(s);
					var u = H(s, 2), d = V(H(z(u), 2), !0);
					F(u);
					var f = H(u, 2), p = (e) => {
						var n = e_(), r = V(H(z(n), 2));
						F(n), U((e, t) => q(r, `${e ?? ""} →
                ${t ?? ""}`), [() => rg(t.captureSummary.oldest_ts_unix_secs), () => rg(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
					};
					J(f, (e) => {
						(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(p);
					}), F(n), U((e) => {
						q(i, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(o, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(c, 1, rp(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-17jdxoj"), q(l, t.captureSummary.turns_with_secrets), q(d, e);
					}, [() => tg(t.captureSummary.file_bytes)]), K(e, n);
				};
				J(ce, (e) => {
					t.captureSummary && e(le);
				}), F(y), F(v);
				var P = H(v, 2), ue = H(z(P), 2), de = z(ue), pe = H(z(de));
				X(pe), F(de);
				var me = H(de, 2);
				mp(me, 20, () => og, (e) => e, (e, t) => {
					var n = n_(), r = {};
					U(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), F(me);
				var he = H(me, 2), ge = H(z(he)), _e = z(ge);
				_e.value = _e.__value = "sft-dpo-lora";
				var et = H(_e);
				et.value = et.__value = "sft-lora", F(ge), om(ge), F(he);
				var tt = H(he, 2), nt = H(z(tt));
				X(nt), F(tt);
				var rt = H(tt, 2), it = (e) => {
					var t = r_(), n = H(z(t));
					X(n), F(t), $(n, () => W(f), (e) => R(f, e)), K(e, t);
				};
				J(rt, (e) => {
					W(u) === "sft-dpo-lora" && e(it);
				});
				var at = H(rt, 2), ot = H(z(at));
				X(ot), F(at);
				var st = H(at, 2), ct = z(st);
				X(ct), fe(2), F(st);
				var lt = V(H(st, 2));
				F(ue), F(P), F(_), U((e) => {
					Z(N, "disabled", e), Z(se, "disabled", !W(h)), Z(lt, "disabled", !W(g));
				}, [() => !W(n).trim() || t.busyOp !== null]), $(x, () => W(n), (e) => R(n, e)), sm(C, () => W(i), (e) => R(i, C.multiple ? fc(W(i), e) : e)), $(A, () => W(r), (e) => R(r, e)), sm(j, () => W(s), (e) => R(s, j.multiple ? fc(W(s), e) : e)), _m(M, () => W(c), (e) => R(c, e)), G("click", N, () => t.onInspectCapture(W(n).trim())), G("click", se, async function() {
					let e = function(e) {
						let t = e.capturePath.trim(), n = e.outDir.trim();
						if (!t) throw Error("Capture JSONL path is required.");
						if (!n) throw Error("Dataset output directory is required.");
						if (e.mode === "open_traffic") {
							let r = e.holdoutTasksPath.trim();
							return {
								capture_paths: [t],
								out_dir: n,
								open_traffic: !0,
								...r ? { holdout_tasks_path: r } : {},
								secret_policy: e.secretPolicy,
								recover_verified_drafts: e.recoverVerifiedDrafts
							};
						}
						let r = e.tasksPath.trim();
						if (!r) throw Error("Benchmark tasks JSONL path is required unless open-traffic mode is selected.");
						return {
							capture_paths: [t],
							tasks_path: r,
							out_dir: n,
							open_traffic: !1,
							secret_policy: e.secretPolicy,
							recover_verified_drafts: e.recoverVerifiedDrafts
						};
					}({
						capturePath: W(n),
						outDir: W(r),
						mode: W(i),
						tasksPath: W(a),
						holdoutTasksPath: W(o),
						secretPolicy: W(s),
						recoverVerifiedDrafts: W(c)
					});
					await t.onPrepareDataset(e) && (R(d, `${e.out_dir}/train_sft.jsonl`), R(f, `${e.out_dir}/train_dpo.jsonl`));
				}), $(pe, () => W(l), (e) => R(l, e)), sm(ge, () => W(u), (e) => R(u, ge.multiple ? fc(W(u), e) : e)), $(nt, () => W(d), (e) => R(d, e)), $(ot, () => W(p), (e) => R(p, e)), _m(ct, () => W(m), (e) => R(m, e)), G("click", lt, async function() {
					let e = function(e) {
						let t = e.baseModel.trim(), n = e.trainSftPath.trim(), r = e.outputDir.trim(), i = e.trainDpoPath.trim();
						if (!t) throw Error("Base model is required.");
						if (!n) throw Error("SFT JSONL path is required.");
						if (!r) throw Error("Output directory is required.");
						if (e.recipe === "sft-dpo-lora" && !i) throw Error("DPO JSONL path is required for recipe 'sft-dpo-lora'.");
						return {
							base_model: t,
							recipe: e.recipe,
							train_sft_path: n,
							...e.recipe === "sft-dpo-lora" ? { train_dpo_path: i } : {},
							output_dir: r,
							export_gguf: e.exportGguf
						};
					}({
						baseModel: W(l),
						recipe: W(u),
						trainSftPath: W(d),
						trainDpoPath: W(f),
						outputDir: W(p),
						exportGguf: W(m)
					});
					await t.onPlanJob(e);
				}), K(e, _), dt();
			})(z(sn), {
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
			}), F(sn), F(ce), U(() => {
				Q(ue, "hidden", !n() && W(s) !== "distill"), q(me, n() ? "Quick Distill" : "One-Shot Distillation Wizard"), Z(en, "disabled", !W(N)), Z(tn, "disabled", !W(N)), Q(an, "hidden", n() || W(s) !== "hygiene"), Q(on, "hidden", n() || W(s) !== "ingest"), Q(sn, "hidden", n() || W(s) !== "manual");
			}), $(ct, () => W(g), (e) => R(g, e)), G("click", en, () => se(!0)), G("click", tn, () => se(!1)), K(e, ce), dt();
		})(dr, {
			get busyOp() {
				return W(l);
			},
			get simpleMode() {
				return W(e);
			},
			get preflight() {
				return W(f);
			},
			get profiles() {
				return W(m);
			},
			get discovered() {
				return W(h);
			},
			get hfResults() {
				return W(j);
			},
			get captureSummary() {
				return W(S);
			},
			get pruneSummary() {
				return W(C);
			},
			get distillReport() {
				return W(w);
			},
			get ingestManifest() {
				return W(T);
			},
			onDistill: async function(e) {
				await P(e.dry_run ? "Dry-run distill" : "Start distillation", async () => {
					let n = await ch(t.host, "distill", e);
					R(w, n), t.host.notifications.show({
						title: e.dry_run ? `Dry-run: ${n.status}` : `Distill: ${n.status}`,
						description: n.detail,
						tone: n.status === "dry_run_ready" || n.status === "started" || n.status === "completed" ? "success" : "warning"
					});
				}) && !e.dry_run && W(w)?.job && R(r, "jobs");
			},
			onSaveProfile: async function(e) {
				return P("Save profile", async () => {
					let n = await ch(t.host, "save_profile", e);
					n.profiles.length > 0 && R(m, n.profiles.slice()), le("good", "Profile saved", `${n.profile.label} (${n.profile.id})`);
				});
			},
			onDeleteProfile: async function(e) {
				return P("Delete profile", async () => {
					let n = await ch(t.host, "delete_profile", { id: e });
					n.profiles.length > 0 && R(m, n.profiles.slice()), le("good", n.reset_to_builtin ? "Built-in profile reset" : "Profile deleted", n.deleted_id);
				});
			},
			onSearchHf: function(e) {
				P("Search Hugging Face", async () => {
					let n = await ch(t.host, "search_hf", {
						query: e,
						kind: "models",
						limit: 8
					});
					R(j, n.items.slice()), W(j).length === 0 && le("warn", "No Hugging Face models found", e);
				});
			},
			onInspectCapture: function(e) {
				P("Inspect capture", async () => {
					R(S, await ch(t.host, "capture_inspect", { path: e }));
				});
			},
			onPruneCapture: async function(e) {
				await P(e.dry_run ? "Preview capture prune" : "Prune capture", async () => {
					let n = await ch(t.host, "capture_prune", e);
					R(C, n), t.host.notifications.show({
						title: n.dry_run ? "Prune dry-run complete" : "Capture pruned",
						description: `${n.lines_before} → ${n.lines_kept} lines`,
						tone: n.dry_run ? "info" : "success"
					});
				});
			},
			onIngestDataset: async function(e) {
				await P("Ingest dataset", async () => {
					let n = await ch(t.host, "ingest_dataset", e);
					R(T, n), t.host.notifications.show({
						title: "Dataset ingested",
						description: `${n.kept_examples} training examples written`,
						tone: "success"
					});
				});
			},
			onPrepareDataset: async function(e) {
				return P("Prepare dataset", async () => {
					await ch(t.host, "prepare", e), t.host.notifications.show({
						title: "Dataset prepared",
						description: e.out_dir,
						tone: "success"
					});
				});
			},
			onPlanJob: async function(e) {
				await P("Plan job", async () => {
					let n = await ch(t.host, "plan_job", e);
					t.host.notifications.show({
						title: "Job planned",
						description: n.id,
						tone: "success"
					});
				}) && R(r, "jobs");
			}
		});
	}
	F(ur);
	var fr = H(ur, 2);
	(function(e, t) {
		ut(t, !0), tm(e, ob);
		let n = rh(t, "discovered", 3, null), r = rh(t, "probeResult", 3, null), i = rh(t, "stageResult", 3, null), a = /* @__PURE__ */ L("Qwen/Qwen3-4B"), o = /* @__PURE__ */ L("staging/job-run/adapter"), s = /* @__PURE__ */ L("staging/job-run/export"), c = /* @__PURE__ */ L("Q4_K_M"), l = /* @__PURE__ */ I(() => t.busyOp === null && W(a).trim().length > 0 && W(o).trim().length > 0 && W(s).trim().length > 0);
		var u = ab(), d = z(u), f = z(d), p = z(f), m = H(z(p), 2), h = (e) => {
			var n = l6(), r = V(z(n), !0);
			F(n), U(() => q(r, t.slot.slot_dir)), K(e, n);
		};
		J(m, (e) => {
			t.slot?.slot_dir && e(h);
		}), F(p);
		var g = H(p, 2), _ = (e) => {
			var n = u6();
			U(() => Z(n, "disabled", t.busyOp !== null)), G("click", n, function(...e) {
				t.onRollback?.apply(this, e);
			}), K(e, n);
		};
		J(g, (e) => {
			t.slot?.rollback_available && e(_);
		}), F(f);
		var v = H(f, 2), y = (e) => {
			var n = tb(), r = H(z(n), 2), i = z(r), a = V(i, !0), o = H(i, 2), s = (e) => {
				K(e, d6());
			}, c = (e) => {
				K(e, f6());
			};
			J(o, (e) => {
				t.slot.active_file_exists ? e(s) : e(c, -1);
			}), F(r);
			var l = H(r, 4), u = V(l, !0), d = H(l, 4), f = z(d), p = V(f, !0), m = H(f, 2), h = (e) => {
				K(e, p6());
			}, g = (e) => {
				K(e, m6());
			}, _ = (e) => {
				K(e, h6());
			};
			J(m, (e) => {
				t.slot.active_sha256_verified === !0 ? e(h) : t.slot.active_sha256_verified === !1 ? e(g, 1) : e(_, -1);
			}), F(d);
			var v = H(d, 4), y = z(v), b = (e) => {
				var n = _6(), r = B(n), i = V(r, !0), a = H(r, 2), o = (e) => {
					K(e, g6());
				};
				J(a, (e) => {
					t.slot.rollback_available || e(o);
				}), U(() => q(i, t.slot.previous_gguf)), K(e, n);
			}, x = (e) => {
				K(e, eb());
			};
			J(y, (e) => {
				t.slot.previous_gguf ? e(b) : e(x, -1);
			}), F(v), F(n), U((e) => {
				q(a, t.slot.active_gguf ?? "—"), q(u, e), q(p, t.slot.active_sha256 ?? "—");
			}, [() => tg(t.slot.active_file_bytes)]), K(e, n);
		}, b = (e) => {
			var n = nb(), r = V(H(z(n)), !0);
			fe(), F(n), U(() => q(r, t.slot?.slot_dir ?? "default slot")), K(e, n);
		};
		J(v, (e) => {
			t.slot?.has_active ? e(y) : e(b, -1);
		}), F(d);
		var x = H(d, 2), S = (e) => {
			_3(e, {
				get slot() {
					return t.slot;
				},
				get busyOp() {
					return t.busyOp;
				},
				get probeResult() {
					return r();
				},
				get onTestEndpoint() {
					return t.onTestEndpoint;
				}
			});
		};
		J(x, (e) => {
			t.onTestEndpoint && e(S);
		});
		var C = H(x, 2), w = (e) => {
			(function(e, t) {
				ut(t, !0), tm(e, d3);
				let n = rh(t, "discovered", 3, null), r = /* @__PURE__ */ L(!1), i = /* @__PURE__ */ L(""), a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(null), s = /* @__PURE__ */ L(""), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ I(() => n()?.eval_report_paths.find((e) => e.toLowerCase().includes("base")) ?? n()?.eval_report_paths[0] ?? ""), u = /* @__PURE__ */ I(() => n()?.eval_report_paths.find((e) => e.toLowerCase().includes("tuned")) ?? n()?.eval_report_paths[1] ?? ""), d = /* @__PURE__ */ I(() => W(a) ?? W(l)), f = /* @__PURE__ */ I(() => W(o) ?? W(u)), p = /* @__PURE__ */ I(() => t.busyOp === null && W(i).trim().length > 0 && W(d).trim().length > 0 && W(f).trim().length > 0);
				function m() {
					t.onPromote(function(e) {
						let t = e.candidateGguf.trim(), n = e.baseReportPath.trim(), r = e.tunedReportPath.trim();
						if (!t || !n || !r) throw Error("Candidate GGUF path, base report path, and tuned report path are required.");
						let i = e.slotDir?.trim();
						return {
							candidate_gguf: t,
							base_report_path: n,
							tuned_report_path: r,
							...i ? { slot_dir: i } : {},
							...e.allowUnverifiedDigest ? { allow_unverified_digest: !0 } : {}
						};
					}({
						candidateGguf: W(i),
						baseReportPath: W(d),
						tunedReportPath: W(f),
						slotDir: W(s),
						allowUnverifiedDigest: W(c)
					}));
				}
				var h = u3(), g = z(h), _ = H(z(g), 2), v = V(_, !0);
				F(g);
				var y = H(g, 2), b = (e) => {
					var n = l3(), r = B(n), l = z(r), u = H(z(l));
					X(u), F(l);
					var h = H(l, 2), g = H(z(h));
					X(g), F(h);
					var _ = H(h, 2), v = H(z(_));
					X(v), F(_), F(r);
					var y = H(r, 2), b = z(y), x = H(z(b));
					X(x), F(b);
					var S = H(b, 2), C = z(S);
					X(C), fe(2), F(S), F(y);
					var w = H(y, 2), T = z(w), E = V(T, !0);
					F(w), U(() => {
						pm(g, W(d)), pm(v, W(f)), Z(T, "disabled", !W(p)), q(E, t.busyOp === "Promote GGUF" ? "Verifying & Promoting…" : "Verify Gate & Promote GGUF");
					}), $(u, () => W(i), (e) => R(i, e)), G("input", g, (e) => R(a, gi(e.currentTarget.value))), G("input", v, (e) => R(o, gi(e.currentTarget.value))), $(x, () => W(s), (e) => R(s, e)), _m(C, () => W(c), (e) => R(c, e)), G("click", T, m), K(e, n);
				};
				J(y, (e) => {
					W(r) && e(b);
				}), F(h), U(() => {
					Q(_, "aria-expanded", W(r)), q(v, W(r) ? "Hide Form" : "Promote GGUF…");
				}), G("click", _, () => R(r, !W(r))), K(e, h), dt();
			})(e, {
				get discovered() {
					return n();
				},
				get busyOp() {
					return t.busyOp;
				},
				get onPromote() {
					return t.onPromote;
				}
			});
		};
		J(C, (e) => {
			t.onPromote && e(w);
		});
		var T = H(C, 2), E = (e) => {
			(function(e, t) {
				ut(t, !0), tm(e, c6);
				let n = rh(t, "discovered", 3, null), r = /* @__PURE__ */ L(!1), i = /* @__PURE__ */ L("model"), a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(null), s = /* @__PURE__ */ L("staging/hf-model-repo"), c = /* @__PURE__ */ L("your-org/Qwen3-4B-MoA-Distill-GGUF"), l = /* @__PURE__ */ L("Qwen/Qwen3-4B"), u = /* @__PURE__ */ L("your-org/moa-distill-dataset"), d = /* @__PURE__ */ L(null), f = /* @__PURE__ */ L(""), p = /* @__PURE__ */ L(""), m = /* @__PURE__ */ L("staging/prepared"), h = /* @__PURE__ */ L(null), g = /* @__PURE__ */ L("staging/hf-dataset-repo"), _ = /* @__PURE__ */ L("your-org/moa-distill-dataset"), v = /* @__PURE__ */ L("your-org/Qwen3-4B-MoA-Distill-GGUF"), y = /* @__PURE__ */ L(""), b = /* @__PURE__ */ I(() => n()?.eval_report_paths.find((e) => e.toLowerCase().includes("base")) ?? n()?.eval_report_paths[0] ?? ""), x = /* @__PURE__ */ I(() => n()?.eval_report_paths.find((e) => e.toLowerCase().includes("tuned")) ?? n()?.eval_report_paths[1] ?? ""), S = /* @__PURE__ */ I(() => t.slot?.active_gguf ? mg(t.slot.active_gguf) : "model-Q4_K_M.gguf"), C = /* @__PURE__ */ I(() => n()?.task_suite_paths[0] ?? ""), w = /* @__PURE__ */ I(() => W(a) ?? W(b)), T = /* @__PURE__ */ I(() => W(o) ?? W(x)), E = /* @__PURE__ */ I(() => W(d) ?? W(S)), D = /* @__PURE__ */ I(() => W(h) ?? W(C)), O = /* @__PURE__ */ I(() => t.busyOp === null && W(w).trim().length > 0 && W(T).trim().length > 0 && W(s).trim().length > 0 && W(c).trim().length > 0 && W(l).trim().length > 0 && W(u).trim().length > 0 && W(E).trim().length > 0), k = /* @__PURE__ */ I(() => t.busyOp === null && t.onStageHfDataset !== void 0 && W(m).trim().length > 0 && W(D).trim().length > 0 && W(g).trim().length > 0 && W(_).trim().length > 0);
				function ee() {
					t.onStageHfModel(function(e) {
						let t = e.baseReportPath.trim(), n = e.tunedReportPath.trim(), r = e.outDir.trim(), i = e.repoId.trim(), a = e.baseModel.trim(), o = e.datasetRepoId.trim(), s = e.quantGgufName.trim();
						if (!t || !n || !r || !i || !a || !o || !s) throw Error("Base/tuned reports, output directory, repo ID, base model, dataset repo ID, and GGUF filename are required.");
						let c = e.adapterDir?.trim(), l = e.quantGgufSha256?.trim(), u = e.quantizedBy?.trim();
						return {
							base_report_path: t,
							tuned_report_path: n,
							out_dir: r,
							repo_id: i,
							base_model: a,
							dataset_repo_id: o,
							quant_gguf_name: s,
							...c ? { adapter_dir: c } : {},
							...l ? { quant_gguf_sha256: l } : {},
							...e.quantGgufBytes != null && e.quantGgufBytes > 0 ? { quant_gguf_bytes: e.quantGgufBytes } : {},
							...u ? { quantized_by: u } : {}
						};
					}({
						baseReportPath: W(w),
						tunedReportPath: W(T),
						outDir: W(s),
						repoId: W(c),
						baseModel: W(l),
						datasetRepoId: W(u),
						quantGgufName: W(E),
						adapterDir: W(f),
						quantGgufSha256: t.slot?.active_sha256,
						quantGgufBytes: t.slot?.active_file_bytes,
						quantizedBy: W(p)
					}));
				}
				function A() {
					t.onStageHfDataset && t.onStageHfDataset(function(e) {
						let t = e.preparedDir.trim(), n = e.tasksPath.trim(), r = e.outDir.trim(), i = e.repoId.trim();
						if (!t || !n || !r || !i) throw Error("Prepared directory, benchmark tasks path, output directory, and repo ID are required.");
						let a = e.modelRepoId?.trim(), o = e.domainSummary?.trim(), s = e.captureNote?.trim();
						return {
							prepared_dir: t,
							tasks_path: n,
							out_dir: r,
							repo_id: i,
							...a ? { model_repo_id: a } : {},
							...o ? { domain_summary: o } : {},
							...s ? { capture_note: s } : {}
						};
					}({
						preparedDir: W(m),
						tasksPath: W(D),
						outDir: W(g),
						repoId: W(_),
						modelRepoId: W(v),
						domainSummary: W(y)
					}));
				}
				var te = s6(), j = z(te), ne = H(z(j), 2), re = V(ne, !0);
				F(j);
				var ie = H(j, 2), ae = (e) => {
					var n = i6(), r = B(n), b = (e) => {
						var t = e6(), n = z(t), r = H(n, 2);
						F(t), U(() => {
							Y(n, 1, rp(["kind-btn", W(i) === "model" && "active"]), "svelte-ybmjne"), Q(n, "aria-pressed", W(i) === "model"), Y(r, 1, rp(["kind-btn", W(i) === "dataset" && "active"]), "svelte-ybmjne"), Q(r, "aria-pressed", W(i) === "dataset");
						}), G("click", n, () => R(i, "model")), G("click", r, () => R(i, "dataset")), K(e, t);
					};
					J(r, (e) => {
						t.onStageHfDataset && e(b);
					});
					var x = H(r, 2), S = (e) => {
						var n = n6(), r = B(n), i = z(r), m = H(z(i));
						X(m), F(i);
						var h = H(i, 2), g = H(z(h));
						X(g), F(h);
						var _ = H(h, 2), v = H(z(_));
						X(v), F(_), F(r);
						var y = H(r, 2), b = z(y), x = H(z(b));
						X(x), F(b);
						var S = H(b, 2), C = H(z(S));
						X(C), F(S);
						var D = H(S, 2), k = H(z(D));
						X(k), F(D), F(y);
						var A = H(y, 2);
						mp(A, 20, () => og, (e) => e, (e, t) => {
							var n = t6(), r = {};
							U(() => {
								r !== (r = t) && (n.value = (n.__value = r) ?? "");
							}), K(e, n);
						}), F(A);
						var te = H(A, 2), j = z(te), ne = H(z(j));
						X(ne), F(j);
						var re = H(j, 2), ie = H(z(re));
						X(ie), F(re);
						var ae = H(re, 2), M = H(z(ae));
						X(M), F(ae), F(te);
						var oe = H(te, 2), N = z(oe), se = V(N, !0);
						F(oe), U(() => {
							pm(m, W(w)), pm(g, W(T)), pm(ne, W(E)), Z(N, "disabled", !W(O)), q(se, t.busyOp === "Stage HF model" ? "Staging…" : "Stage Sanitized Model Repo");
						}), G("input", m, (e) => R(a, gi(e.currentTarget.value))), G("input", g, (e) => R(o, gi(e.currentTarget.value))), $(v, () => W(s), (e) => R(s, e)), $(x, () => W(c), (e) => R(c, e)), $(C, () => W(l), (e) => R(l, e)), $(k, () => W(u), (e) => R(u, e)), G("input", ne, (e) => R(d, gi(e.currentTarget.value))), $(ie, () => W(f), (e) => R(f, e)), $(M, () => W(p), (e) => R(p, e)), G("click", N, ee), K(e, n);
					}, C = (e) => {
						var n = r6(), r = B(n), i = z(r), a = H(z(i));
						X(a), F(i);
						var o = H(i, 2), s = H(z(o));
						X(s), F(o);
						var c = H(o, 2), l = H(z(c));
						X(l), F(c), F(r);
						var u = H(r, 2), d = z(u), f = H(z(d));
						X(f), F(d);
						var p = H(d, 2), b = H(z(p));
						X(b), F(p);
						var x = H(p, 2), S = H(z(x));
						X(S), F(x), F(u);
						var C = H(u, 2), w = z(C), T = V(w, !0);
						F(C), U(() => {
							pm(s, W(D)), Z(w, "disabled", !W(k)), q(T, t.busyOp === "Stage HF dataset" ? "Staging…" : "Stage Sanitized Dataset Repo");
						}), $(a, () => W(m), (e) => R(m, e)), G("input", s, (e) => R(h, gi(e.currentTarget.value))), $(l, () => W(g), (e) => R(g, e)), $(f, () => W(_), (e) => R(_, e)), $(b, () => W(v), (e) => R(v, e)), $(S, () => W(y), (e) => R(y, e)), G("click", w, A), K(e, n);
					};
					J(x, (e) => {
						W(i) === "model" ? e(S) : e(C, -1);
					}), K(e, n);
				};
				J(ie, (e) => {
					W(r) && e(ae);
				});
				var M = H(ie, 2), oe = (e) => {
					var n = o6(), r = z(n), i = z(r), a = V(H(z(i)), !0);
					fe(), F(i);
					var o = H(i, 2), s = (e) => {
						var n = a6();
						G("click", n, () => t.onCopy("HF upload command", t.stageResult.upload_cmd)), K(e, n);
					};
					J(o, (e) => {
						t.onCopy && e(s);
					}), F(r);
					var c = V(H(r, 2), !0);
					F(n), U(() => {
						q(a, t.stageResult.staged_dir), q(c, t.stageResult.upload_cmd);
					}), K(e, n);
				};
				J(M, (e) => {
					t.stageResult && e(oe);
				}), F(te), U(() => {
					Q(ne, "aria-expanded", W(r)), q(re, W(r) ? "Hide Form" : "Configure Staging…");
				}), G("click", ne, () => R(r, !W(r))), K(e, te), dt();
			})(e, {
				get slot() {
					return t.slot;
				},
				get discovered() {
					return n();
				},
				get busyOp() {
					return t.busyOp;
				},
				get stageResult() {
					return i();
				},
				get onStageHfModel() {
					return t.onStageHfModel;
				},
				get onStageHfDataset() {
					return t.onStageHfDataset;
				},
				get onCopy() {
					return t.onCopy;
				}
			});
		};
		J(T, (e) => {
			t.onStageHfModel && e(E);
		});
		var D = H(T, 2), O = H(z(D), 4), k = z(O), ee = H(z(k));
		X(ee), F(k);
		var A = H(k, 2), te = H(z(A));
		X(te), F(A);
		var j = H(A, 2), ne = H(z(j));
		X(ne), F(j);
		var re = H(j, 2), ie = H(z(re));
		X(ie), F(re), F(O);
		var ae = H(O, 2);
		mp(ae, 20, () => og, (e) => e, (e, t) => {
			var n = rb(), r = {};
			U(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), F(ae);
		var M = H(ae, 2);
		mp(M, 20, () => sg, (e) => e, (e, t) => {
			var n = rb(), r = {};
			U(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), F(M);
		var oe = H(M, 2), N = V(oe), se = H(oe, 2), ce = (e) => {
			var n = ib(), r = B(n), i = H(z(r), 2), a = V(z(i), !0);
			F(i);
			var o = H(i, 4), s = V(z(o), !0);
			F(o);
			var c = H(o, 4), l = V(z(c), !0);
			F(c), F(r);
			var u = V(H(r, 2));
			U((e, n, r) => {
				q(a, t.exportPlan.fused_safetensors_dir), q(s, t.exportPlan.bf16_gguf), q(l, t.exportPlan.quant_gguf), q(u, `${e ?? ""}
${n ?? ""}
${r ?? ""}`);
			}, [
				() => t.exportPlan.convert_cmd.join(" "),
				() => t.exportPlan.quantize_cmd.join(" "),
				() => t.exportPlan.serve_verify_cmd.join(" ")
			]), K(e, n);
		};
		J(se, (e) => {
			t.exportPlan && e(ce);
		}), F(D), F(u), U(() => Z(N, "disabled", !W(l))), $(ee, () => W(a), (e) => R(a, e)), $(te, () => W(o), (e) => R(o, e)), $(ne, () => W(s), (e) => R(s, e)), $(ie, () => W(c), (e) => R(c, e)), G("click", N, function() {
			t.onPreviewExportPlan(function(e) {
				let t = e.baseModel.trim(), n = e.adapterDir.trim(), r = e.workDir.trim(), i = e.quantType.trim() || "Q4_K_M";
				if (!t || !n || !r) throw Error("Base model, adapter directory, and work directory are required.");
				return {
					base_model: t,
					adapter_dir: n,
					work_dir: r,
					quant_type: i
				};
			}({
				baseModel: W(a),
				adapterDir: W(o),
				workDir: W(s),
				quantType: W(c)
			}));
		}), K(e, u), dt();
	})(z(fr), {
		get slot() {
			return W(_);
		},
		get discovered() {
			return W(h);
		},
		get busyOp() {
			return W(l);
		},
		get exportPlan() {
			return W(ne);
		},
		get probeResult() {
			return W(ee);
		},
		get stageResult() {
			return W(A);
		},
		onRollback: at,
		onPromote: function(e) {
			P("Promote GGUF", async () => {
				await ch(t.host, "promote", e), le("good", "Standalone GGUF promoted", mg(e.candidate_gguf));
			});
		},
		onPreviewExportPlan: function(e) {
			P("Export plan", async () => {
				R(ne, await ch(t.host, "export_plan", e));
			});
		},
		onTestEndpoint: ot,
		onStageHfModel: function(e) {
			P("Stage HF model", async () => {
				R(A, await ch(t.host, "stage_hf_model", e)), le("good", "Model staged for Hugging Face", W(A).staged_dir);
			});
		},
		onStageHfDataset: function(e) {
			P("Stage HF dataset", async () => {
				R(A, await ch(t.host, "stage_hf_dataset", e)), le("good", "Dataset staged for Hugging Face", W(A).staged_dir);
			});
		},
		onCopy: st
	}), F(fr), F(ct), U((e) => {
		rm(ct, e), q(gt, t.page.label), Y(an, 1, rp(["mode-btn", W(n) === "simple" && "active"]), "svelte-1qah6rb"), Q(an, "aria-pressed", W(n) === "simple"), Y(on, 1, rp(["mode-btn", W(n) === "advanced" && "active"]), "svelte-1qah6rb"), Q(on, "aria-pressed", W(n) === "advanced"), Y(sn, 1, rp(["btn", W(a) && "active-btn"]), "svelte-1qah6rb"), Q(sn, "aria-expanded", W(a)), Z(cn, "disabled", W(l) !== null), Y(hn, 1, rp(["tab", W(r) === "jobs" && "active"]), "svelte-1qah6rb"), Q(hn, "aria-current", W(r) === "jobs" ? "page" : void 0), q(gn, `Jobs (${W(g).length ?? ""})`), Y(tr, 1, rp(["tab", W(r) === "distill" && "active"]), "svelte-1qah6rb"), Q(tr, "aria-current", W(r) === "distill" ? "page" : void 0), q(nr, W(n) === "simple" ? "Quick Distill" : "Distill & Data"), Q(lr, "hidden", W(n) !== "advanced" || W(r) !== "evaluate"), Q(ur, "hidden", W(r) !== "distill"), Q(fr, "hidden", W(n) !== "advanced" || W(r) !== "slot");
	}, [() => hg(t.host.appearance)]), G("click", an, () => s("simple")), G("click", on, () => s("advanced")), G("click", sn, () => R(a, !W(a))), G("click", cn, () => ce(!0, !1)), G("click", hn, () => R(r, "jobs")), G("click", tr, () => R(r, "distill")), K(e, ct), dt();
}
ic(["click"]);
// node_modules/svelte/src/reactivity/set.js
var c5 = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], l5 = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], u5 = !1, d5 = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ L(0);
	#n = /* @__PURE__ */ L(0);
	#r = gl || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		u5 || this.#a();
	}
	#i(e) {
		return gl === this.#r ? /* @__PURE__ */ L(e) : ci(e);
	}
	#a() {
		u5 = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of c5) t[e] = function(...t) {
			return W(this.#t), n[e].apply(this, t);
		};
		for (let r of l5) t[r] = function(...t) {
			W(this.#t);
			var i = n[r].apply(this, t);
			return new e(i);
		};
	}
	has(e) {
		var t = super.has(e), n = this.#e, r = n.get(e);
		if (r === void 0) {
			if (!t) return W(this.#t), !1;
			r = this.#i(!0), n.set(e, r);
		}
		return W(r), t;
	}
	add(e) {
		return ui(this.#t), super.has(e) || (super.add(e), di(this.#n, super.size), mi(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		ui(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), di(n, !1)), r && (di(this.#n, super.size), mi(this.#t)), r;
	}
	clear() {
		if (ui(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) di(t, !1);
			e.clear(), di(this.#n, 0), mi(this.#t);
		}
	}
	keys() {
		return this.values();
	}
	values() {
		return W(this.#t), super.values();
	}
	entries() {
		return W(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.keys();
	}
	get size() {
		return W(this.#n);
	}
}, 
// src/GuardrailsSection.svelte
f5 = /* @__PURE__ */ n("<section class=\"guardrails svelte-1d3b9og\"><header class=\"hdr svelte-1d3b9og\"><h3 class=\"svelte-1d3b9og\"> </h3> <p class=\"sub svelte-1d3b9og\">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class=\"grid svelte-1d3b9og\"><label class=\"field toggle svelte-1d3b9og\"><input type=\"checkbox\" class=\"svelte-1d3b9og\"/> <span>Preempt active training immediately when local inference starts</span></label> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-resume\">Auto-resume idle cooldown (s, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-resume\" type=\"number\" min=\"0\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-temp\">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-temp\" type=\"number\" min=\"0\" max=\"110\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-min-disk\">Min free disk headroom (GiB, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-min-disk\" type=\"number\" min=\"0\" max=\"10000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-power\">Max Jetson / desktop NVIDIA GPU power (mW, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-power\" type=\"number\" min=\"0\" max=\"1000000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-wall\">Max wall time per job (s, 0 or 60–604800)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-wall\" type=\"number\" min=\"0\" max=\"604800\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div></div> <div class=\"divider svelte-1d3b9og\"></div> <header class=\"hdr svelte-1d3b9og\"><h4 class=\"svelte-1d3b9og\">Autonomous Idle-GPU Auto-Distill (Opt-In)</h4> <p class=\"sub svelte-1d3b9og\">When enabled, idle GPUs periodically check for new MoA captures and launch bounded training\n      automatically using your chosen hardware profile.</p></header> <div class=\"grid svelte-1d3b9og\"><label class=\"field toggle svelte-1d3b9og\"><input type=\"checkbox\" class=\"svelte-1d3b9og\"/> <span>Enable autonomous idle-GPU distillation when new captures accumulate</span></label> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-cap\">Watched capture JSONL path (optional, defaults to env)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-cap\" type=\"text\" placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-min\">Auto-distill min verified examples (1–100000)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-min\" type=\"number\" min=\"1\" max=\"100000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-profile\">Auto-distill hardware profile ID</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-profile\" type=\"text\" placeholder=\"edge\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-cooldown\">Auto-distill cooldown (s, 60–604800)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-cooldown\" type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div></div></section>"), p5 = {
	hash: "svelte-1d3b9og",
	code: ".guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:12px;padding:14px 16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og),\n  .hdr.svelte-1d3b9og h4:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.divider.svelte-1d3b9og {border-top:1px solid var(--md-border-soft);}.sub.svelte-1d3b9og {color:var(--md-muted);font-size:0.85rem;margin:0;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;font-size:0.85rem;gap:6px;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type=\"number\"].svelte-1d3b9og,\n  input[type=\"text\"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 10px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}input.svelte-1d3b9og:focus-visible,\n  button.svelte-1d3b9og:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}"
};
function m5(e, t) {
	ut(t, !0), tm(e, p5);
	function n(e, t) {
		return t === "preempt_on_inference" ? !!(e.preempt_on_inference ?? !0) : t === "auto_distill_enabled" ? !!(e.auto_distill_enabled ?? !1) : t === "auto_distill_capture_path" ? String(e.auto_distill_capture_path ?? "") : t === "auto_distill_profile" ? String(e.auto_distill_profile ?? "edge") : Number(t === "auto_distill_min_examples" ? e.auto_distill_min_examples ?? 25 : t === "auto_distill_cooldown_secs" ? e.auto_distill_cooldown_secs ?? 3600 : e[t] ?? 0);
	}
	let r = /* @__PURE__ */ L({}), i = /* @__PURE__ */ L({}), a = new d5(), o = /* @__PURE__ */ I(() => {
		let e = t.host.config.visible.settings ?? {};
		return {
			preempt_on_inference: W(r).preempt_on_inference ?? n(e, "preempt_on_inference"),
			auto_resume_idle_secs: W(r).auto_resume_idle_secs ?? n(e, "auto_resume_idle_secs"),
			max_temp_celsius: W(r).max_temp_celsius ?? n(e, "max_temp_celsius"),
			min_free_disk_gib: W(r).min_free_disk_gib ?? n(e, "min_free_disk_gib"),
			max_power_mw: W(r).max_power_mw ?? n(e, "max_power_mw"),
			max_wall_secs: W(r).max_wall_secs ?? n(e, "max_wall_secs"),
			auto_distill_enabled: W(r).auto_distill_enabled ?? n(e, "auto_distill_enabled"),
			auto_distill_capture_path: W(r).auto_distill_capture_path ?? n(e, "auto_distill_capture_path"),
			auto_distill_min_examples: W(r).auto_distill_min_examples ?? n(e, "auto_distill_min_examples"),
			auto_distill_profile: W(r).auto_distill_profile ?? n(e, "auto_distill_profile"),
			auto_distill_cooldown_secs: W(r).auto_distill_cooldown_secs ?? n(e, "auto_distill_cooldown_secs")
		};
	});
	function s(e) {
		let t = W(i)[e];
		return t === void 0 ? W(o)[e] : t;
	}
	function c(e, t) {
		R(i, {
			...W(i),
			[e]: t
		});
	}
	function l(e) {
		if (!(e in W(i))) return;
		let t = { ...W(i) };
		delete t[e], R(i, t);
	}
	async function u(e, o) {
		a.add(e);
		try {
			let a = await t.host.config.requestMutation({
				plugin: t.host.plugin.name,
				settings: { [e]: o }
			}), s = a?.settings && Object.hasOwn(a.settings, e) ? n(a.settings, e) : o;
			R(r, {
				...W(r),
				[e]: s
			}), W(i)[e] === o && l(e), t.host.notifications.show({
				title: "Guardrail updated",
				description: `${e} = ${String(s)}`,
				tone: "success"
			});
		} catch (n) {
			W(i)[e] === o && l(e), t.host.notifications.show({
				title: "Failed updating guardrail",
				description: ag(n),
				tone: "error"
			});
		} finally {
			a.delete(e);
		}
	}
	var d = f5(), f = z(d), p = V(z(f), !0);
	fe(2), F(f);
	var m = H(f, 2), h = z(m), g = z(h);
	X(g), fe(2), F(h);
	var _ = H(h, 2), v = H(z(_), 2), y = z(v);
	X(y);
	var b = H(y, 2);
	F(v), F(_);
	var x = H(_, 2), S = H(z(x), 2), C = z(S);
	X(C);
	var w = H(C, 2);
	F(S), F(x);
	var T = H(x, 2), E = H(z(T), 2), D = z(E);
	X(D);
	var O = H(D, 2);
	F(E), F(T);
	var k = H(T, 2), ee = H(z(k), 2), A = z(ee);
	X(A);
	var te = H(A, 2);
	F(ee), F(k);
	var j = H(k, 2), ne = H(z(j), 2), re = z(ne);
	X(re);
	var ie = H(re, 2);
	F(ne), F(j), F(m);
	var ae = H(m, 6), M = z(ae), oe = z(M);
	X(oe), fe(2), F(M);
	var N = H(M, 2), se = H(z(N), 2), ce = z(se);
	X(ce);
	var le = H(ce, 2);
	F(se), F(N);
	var P = H(N, 2), ue = H(z(P), 2), de = z(ue);
	X(de);
	var pe = H(de, 2);
	F(ue), F(P);
	var me = H(P, 2), he = H(z(me), 2), ge = z(he);
	X(ge);
	var _e = H(ge, 2);
	F(he), F(me);
	var et = H(me, 2), tt = H(z(et), 2), nt = z(tt);
	X(nt);
	var rt = H(nt, 2);
	F(tt), F(et), F(ae), F(d), U((e, n, r, i, a, o, s, c, l, u, f, m, h, _, v, x, S, T, E, k, ee, j, ne) => {
		rm(d, e), q(p, t.section.title), mm(g, n), Z(g, "disabled", r), pm(y, i), Z(b, "disabled", a), pm(C, o), Z(w, "disabled", s), pm(D, c), Z(O, "disabled", l), pm(A, u), Z(te, "disabled", f), pm(re, m), Z(ie, "disabled", h), mm(oe, _), Z(oe, "disabled", v), pm(ce, x), Z(le, "disabled", S), pm(de, T), Z(pe, "disabled", E), pm(ge, k), Z(_e, "disabled", ee), pm(nt, j), Z(rt, "disabled", ne);
	}, [
		() => hg(t.host.appearance),
		() => s("preempt_on_inference"),
		() => a.has("preempt_on_inference"),
		() => s("auto_resume_idle_secs"),
		() => a.has("auto_resume_idle_secs"),
		() => s("max_temp_celsius"),
		() => a.has("max_temp_celsius"),
		() => s("min_free_disk_gib"),
		() => a.has("min_free_disk_gib"),
		() => s("max_power_mw"),
		() => a.has("max_power_mw"),
		() => s("max_wall_secs"),
		() => a.has("max_wall_secs"),
		() => s("auto_distill_enabled"),
		() => a.has("auto_distill_enabled"),
		() => s("auto_distill_capture_path"),
		() => a.has("auto_distill_capture_path"),
		() => s("auto_distill_min_examples"),
		() => a.has("auto_distill_min_examples"),
		() => s("auto_distill_profile"),
		() => a.has("auto_distill_profile"),
		() => s("auto_distill_cooldown_secs"),
		() => a.has("auto_distill_cooldown_secs")
	]), G("change", g, (e) => {
		let t = e.currentTarget.checked;
		c("preempt_on_inference", t), u("preempt_on_inference", t);
	}), G("input", y, (e) => c("auto_resume_idle_secs", Number(e.currentTarget.value))), G("click", b, () => u("auto_resume_idle_secs", s("auto_resume_idle_secs"))), G("input", C, (e) => c("max_temp_celsius", Number(e.currentTarget.value))), G("click", w, () => u("max_temp_celsius", s("max_temp_celsius"))), G("input", D, (e) => c("min_free_disk_gib", Number(e.currentTarget.value))), G("click", O, () => u("min_free_disk_gib", s("min_free_disk_gib"))), G("input", A, (e) => c("max_power_mw", Number(e.currentTarget.value))), G("click", te, () => u("max_power_mw", s("max_power_mw"))), G("input", re, (e) => c("max_wall_secs", Number(e.currentTarget.value))), G("click", ie, () => u("max_wall_secs", s("max_wall_secs"))), G("change", oe, (e) => {
		let t = e.currentTarget.checked;
		c("auto_distill_enabled", t), u("auto_distill_enabled", t);
	}), G("input", ce, (e) => c("auto_distill_capture_path", e.currentTarget.value)), G("click", le, () => u("auto_distill_capture_path", s("auto_distill_capture_path"))), G("input", de, (e) => c("auto_distill_min_examples", Number(e.currentTarget.value))), G("click", pe, () => u("auto_distill_min_examples", s("auto_distill_min_examples"))), G("input", ge, (e) => c("auto_distill_profile", e.currentTarget.value)), G("click", _e, () => u("auto_distill_profile", s("auto_distill_profile"))), G("input", nt, (e) => c("auto_distill_cooldown_secs", Number(e.currentTarget.value))), G("click", rt, () => u("auto_distill_cooldown_secs", s("auto_distill_cooldown_secs"))), K(e, d), dt();
}
ic([
	"change",
	"input",
	"click"
]);
// src/components/LogsDistillContribution.svelte
var h5 = /* @__PURE__ */ n("<span class=\"contrib svelte-6nevnw\"><button type=\"button\"> </button></span>"), g5 = {
	hash: "svelte-6nevnw",
	code: ".contrib.svelte-6nevnw {display:inline-flex;align-items:center;}.pill-btn.svelte-6nevnw {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;font-weight:600;padding:2px 10px;white-space:nowrap;}.pill-btn.good.svelte-6nevnw {border-color:var(--md-good);color:var(--md-good);}.pill-btn.warn.svelte-6nevnw {border-color:var(--md-warn);color:var(--md-warn);}.pill-btn.svelte-6nevnw:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
function _5(e, t) {
	ut(t, !0), tm(e, g5);
	let n = /* @__PURE__ */ L(null), r = /* @__PURE__ */ I(() => {
		let e = W(n)?.supervisor;
		return e ? e.active_job_id ? {
			label: `Training ${e.active_job_id}`,
			tone: "warn"
		} : e.idle_gpu ? {
			label: "Distill · Idle GPU",
			tone: "good"
		} : {
			label: `Distill · ${e.active_inference_count} active`,
			tone: "neutral"
		} : {
			label: "Distillation",
			tone: "neutral"
		};
	}), i = /* @__PURE__ */ I(() => t.subject.slot === "logs_request" ? `Open Distillation console (request ${t.subject.requestId})` : "Open Distillation console");
	ih(() => {
		let e = new AbortController();
		return ch(t.host, "status", {}, e.signal).then((t) => {
			e.signal.aborted || R(n, t);
		}).catch(() => {}), () => e.abort();
	});
	var a = h5(), o = z(a), s = V(o, !0);
	F(a), U((e) => {
		rm(a, e), Y(o, 1, rp(["pill-btn", W(r).tone]), "svelte-6nevnw"), Q(o, "title", W(i)), q(s, W(r).label);
	}, [() => hg(t.host.appearance)]), G("click", o, () => t.host.navigation.openPluginPage("jobs")), K(e, a), dt();
}
ic(["click"]);
// src/register-mesh-plugin-ui.ts
async function r(e) {
	return {
		pages: { jobs: ({ element: e, host: t, page: n }) => {
			let r = hf(s5, {
				target: e,
				props: {
					host: t,
					page: n
				}
			});
			return { unmount: () => ep(r) };
		} },
		configSections: { guardrails: ({ element: e, host: t, section: n }) => {
			let r = hf(m5, {
				target: e,
				props: {
					host: t,
					section: n
				}
			});
			return { unmount: () => ep(r) };
		} },
		contributions: { "logs-distill": ({ element: e, host: t, subject: n }) => {
			let r = hf(_5, {
				target: e,
				props: {
					host: t,
					subject: n
				}
			});
			return { unmount: () => ep(r) };
		} }
	};
}
export { r as registerMeshPluginUi };
