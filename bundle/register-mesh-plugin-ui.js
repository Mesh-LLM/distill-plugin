// node_modules/svelte/src/internal/shared/utils.js
var ie = Array.isArray, tt = Array.prototype.indexOf, of = Array.prototype.includes, g4 = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible, d = Object.prototype.hasOwnProperty, f = () => {};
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
var m = 2048, h = 4096, g = 8192, _ = 16384, v = 32768, y = 1 << 25, b = 65536, x = 1 << 19, S = 1 << 28, C = 1 << 21, w = 1 << 22, T = 1 << 23, E = 1 << 26, D = Symbol("$state"), ee = Symbol("component"), O = Symbol("legacy props"), te = Symbol("attributes"), k = Symbol("class"), A = Symbol("style"), ne = Symbol("text"), re = Symbol("form reset"), e = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), 
// node_modules/svelte/src/constants.js
ae = {}, oe = Symbol("uninitialized");
function se(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
// node_modules/svelte/src/internal/client/dom/hydration.js
var j = !1;
function ce(e) {
	j = e;
}
var le = !1;
function ue(e) {
	le = e;
}
var M;
function de(e) {
	if (e === null) throw se(), ae;
	return M = e;
}
function fe() {
	return de(/* @__PURE__ */ ca(M));
}
function N(e) {
	if (j) {
		if (/* @__PURE__ */ ca(M) !== null) throw se(), ae;
		M = e;
	}
}
function pe(e = 1) {
	if (j) {
		for (var t = e, n = M; t--;) n = /* @__PURE__ */ ca(n);
		M = n;
	}
}
function me(e = !0) {
	for (var t = 0, n = M;;) {
		if (_a(n) === 8) {
			var r = oo(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ ca(n);
		e && ao(n), n = i;
	}
}
function he(e) {
	if (!e || _a(e) !== 8) throw se(), ae;
	return oo(e) ?? "";
}
// node_modules/svelte/src/internal/client/reactivity/equality.js
function ge(e) {
	return e === this.v;
}
function _e(e) {
	return !function(e, t) {
		return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
	}(e, this.v);
}
function et(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function t(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
// node_modules/svelte/src/internal/client/dom/task.js
var nt = [];
function rt() {
	var e = nt;
	nt = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function it(e) {
	if (nt.length === 0 && !tr) {
		var t = nt;
		queueMicrotask(() => {
			t === nt && rt();
		});
	}
	nt.push(e);
}
function at() {
	for (; nt.length > 0;) rt();
}
// node_modules/svelte/src/internal/client/reactivity/status.js
var ot = ~(m | h);
function st(e, t) {
	e.f = e.f & ot | t;
}
function ct(e) {
	e.f & 512 || e.edges === null ? st(e, 0) : st(e, h);
}
// node_modules/svelte/src/internal/client/context.js
var lt = null;
function ut(e) {
	lt = e;
}
function dt(e, t = !1, n) {
	lt = {
		p: lt,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: U,
		l: null
	};
}
function ft(e) {
	var t = lt, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) es(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, lt = t.p, pt(e);
}
function pt(e = {}) {
	return i(e, ee, { value: !0 }), e;
}
function mt() {
	return !0;
}
// node_modules/svelte/src/internal/client/custom-renderer/state.js
var ht = null;
function gt(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function _t(e) {
	var t = 2 | m;
	return U !== null && (U.f |= x), {
		ctx: lt,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: ge,
		f: t,
		fn: e,
		reactions: null,
		mv: 0,
		rv: 0,
		v: oe,
		wv: 0,
		parent: U,
		ac: null
	};
}
/*#__NO_SIDE_EFFECTS__*/
function P(e) {
	let t = /* @__PURE__ */ _t(e);
	return rl(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function en(e) {
	let t = /* @__PURE__ */ _t(e);
	return t.equals = _e, t;
}
function tn(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) us(t[n]);
	}
}
function nn(e) {
	var t = U, n = e.parent;
	if (!fc && n !== null && e.v !== oe && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), ct(e), e.v;
	tl(n);
	try {
		return tn(e), pu(e);
	} finally {
		tl(t);
	}
}
function rn(e) {
	if (uu(e)) {
		var t = _n?.records, n = t?.get(e), r = n === void 0 ? null : cu(e);
		if (n !== void 0 && au(n.deps, n.dv, r)) {
			if (lu(r)) return;
			t.delete(e), ed(e, n);
		} else nn(e);
	}
}
function an(e) {
	return e;
}
function on(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && od(t);
}
// node_modules/svelte/src/internal/client/reactivity/batch.js
var sn = null, cn = null, F = null, ln = null, un = null;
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
				wv: ru(),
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
		cn === null ? sn = cn = this : (cn.next = this, this.prev = cn), cn = this;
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
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, h), this.revalidate_branch(t));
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
		if (F = ln = this, this.#n !== null && this.#r.length > 0) {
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
					for (let e of this.#o) st(e, 0);
					for (let e of i) st(e, 0);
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
		if (F = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 6144 && c.schedule(e, h);
		}
		if (rr = nr = null, this.merge_requests !== null && this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, gt).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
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
		var g = F;
		if (this.#n?.size || this.#o.length !== 0 && g === null || this.#C(), g !== null && un !== null) for (let [e, t] of un.reverted_values) g.previous.get(e)?.wv !== t.wv && un.reverted_values.delete(e);
		return g;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : uu(i) && od(i);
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
			var n = e[t], r = n.f & (m | h);
			r !== 0 && (this.#v(n, n.dv === null ? h : r), st(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === oe && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & T) !== 0,
			assigned: (e.f & E) !== 0
		}), a !== void 0 && this.previous.set(e, a)), fc ? pn(e) : a !== void 0 && (un?.reverted_values.set(e, a), un?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : ru(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & w) !== 0
		};
		this.current.set(e, s), gr && (_r ??= /* @__PURE__ */ new Set()).add(e), mn?.set(e, s), n && tu(), gn?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			tu(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | T : e.f & ~T, e.f & 2 && (e.f |= E, ct(e));
		}(e, s), n || (ar++, this.mark(e, m, i));
	}
	deactivate() {
		F = ln = _n = null;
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
		e !== null && e.size !== 0 && (dd(() => {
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
		if (F === null) {
			let t = F = new e();
			ln === null && !tr && it(() => {
				t.started || t.flush();
			});
		}
		return F;
	}
	activate() {
		F = this, _n = this, cr !== this.id && (cr = null);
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
		if (r !== null) for (var i = mt(), a = r.length, o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== U) {
				var l = (c & m) === 0;
				if (ts && c & 131072) {
					if (!this.is_fork) {
						l && st(s, t);
						var u = s;
						ii.size === 0 && it(ai), ii.set(u, this);
					}
				} else if (c & 2) {
					l && st(s, t);
					var d = s;
					gn?.delete(d), d.mv !== ar && (d.mv = ar, this.mark(d, h, n));
				} else if (l) {
					var f = s;
					c & 16 && ei !== null && (st(f, t), ei.add(f)), n === null ? this.schedule(f, t) : (st(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		er = e, ln === this || !this.started && !this.is_fork && e === H || !this.started && !this.is_fork && this.prev === null && this.next === null && _n === null ? this.#x(e, t) : (e.f & 2097152 || (t = h), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || st(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && ed(n, r), nd(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? sn = t : e.next = t, t === null ? cn = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function pr(e) {
	return mr(e);
}
function mr(e) {
	var t = tr, n = _n === F ? null : _n;
	tr = !0;
	try {
		var r;
		for (e && (mr(), r = e());;) {
			if (at(), F === null) return r;
			F.flush();
		}
	} finally {
		tr = t, _n = n;
	}
}
function hr() {
	try {
		et();
	} catch (e) {
		ho(e, er);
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
		if (!(i.f & 24576) && !F?.is_skipped(i) && !ni(i) && uu(i)) {
			ei = /* @__PURE__ */ new Set();
			var a = sl;
			if (od(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && ds(i), ei?.size > 0) {
				var o = un;
				t !== null && fn(t);
				var s = ti;
				ti = new Map(t);
				try {
					for (let e of ei) {
						if (e.f & 24576 || F?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) ei.has(n) && (ei.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || F?.is_skipped(n) || od(n);
						}
					}
				} finally {
					ti = s, ei?.clear(), un = o;
				}
			}
			if (sl !== a && F !== null && _r !== null) for (let e of _r) {
				var c = F.current.get(e);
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
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || st(t, h), uu(t) === !1) || pi(e);
		}
	});
}
var oi = /* @__PURE__ */ new WeakMap();
function si(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		st(e, 0);
		for (var n = e.first; n !== null;) si(n, t), n = n.next;
	}
}
function ci(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: ge,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function I(e, t) {
	let n = ci(e, t);
	return rl(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function li(e, t = !1, n = !0) {
	let r = ci(e);
	return t || (r.equals = _e), r;
}
function ui(e) {
	if (H !== null) {
		var t = H.f;
		(t & 131072 || !_c && t & 4194322) && mt() && (nl === null || !nl.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function L(e, t) {
	return ui(e), di(e, t);
}
function di(e, t) {
	return fi(e, t, rr);
}
function fi(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = mn?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = fr.ensure();
		(e.f & 67110914) == 2050 && nn(e), a.capture(e, t, r, !1, n), mt() && U !== null && !(U.f & 6240) && function(e) {
			gc !== null && (ol ??= []).push(e);
		}(e);
	} else fc && pn(e);
	return t;
}
function pi(e) {
	ui(e), mi(e);
}
function mi(e) {
	di(e, e.v + 1);
}
function hi(e) {
	return ((fc && e.wv <= pc ? un?.reverted_values.get(e) : void 0) ?? mn?.get(e) ?? e).v;
}
function gi(e) {
	if (typeof e != "object" || !e || D in e || ee in e) return e;
	let t = l(e);
	if (t !== s && t !== c) return e;
	var n = /* @__PURE__ */ new Map(), r = ie(e), i = /* @__PURE__ */ I(0), o = null, f = pl, p = (e) => {
		if (pl === f) return e();
		var t = H, n = pl;
		el(null), ml(f);
		var r = e();
		return el(t), ml(n), r;
	};
	r && n.set("length", /* @__PURE__ */ I(e.length, o));
	var m = (e, t) => p(() => {
		var e = t?.writable ? t.value : oe, n = /* @__PURE__ */ I(e, o);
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
				var e = /* @__PURE__ */ I(r.value, o);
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
			} else if (hn(r) === oe) return fc && pn(r, i), !0;
			return di(r, oe), mi(i), !0;
		},
		get(r, i, s) {
			if (i === D) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? a(r, i) : void 0;
				(!l || u?.writable || !u && H !== null) && (c = p(() => /* @__PURE__ */ I(u ? gi(r[i]) : oe, o)), n.set(i, c));
			}
			if (c !== void 0) {
				var d = W(c);
				return d === oe ? Reflect.get(t, i, s) : d;
			}
			return Reflect.get(r, i, s);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && H !== null && (i = m(t, r), n.set(t, i)), i !== void 0) {
				var a = W(i);
				if (a === oe) return;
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
			if (r === D) return !0;
			var i = n.get(r), s = i === void 0 && Reflect.has(e, r);
			return i !== void 0 || (U !== null || H !== null) && (!s || a(e, r)?.writable) ? (i === void 0 && (i = p(() => /* @__PURE__ */ I(s ? gi(e[r]) : oe, o)), n.set(r, i)), W(i) !== oe || r in t) : s;
		},
		set(e, o, c, l) {
			ui(i);
			var d = n.get(o), f = a(e, o), h = d === void 0 ? f !== void 0 : hn(d) !== oe;
			if (!h && f === void 0 && o in e && (!(a(t, o) ?? a(s, o))?.writable || !u(e))) return !0;
			if (r && o === "length") for (var g = c; g < hn(d); g += 1) {
				var _ = n.get(g + "");
				_ === void 0 && g in e && (_ = m(g + "", a(e, g)), n.set(g + "", _)), _ !== void 0 && di(_, oe);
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
				return t === void 0 || hi(t) !== oe;
			});
			for (var [r, a] of n) hi(a) !== oe && !d.call(e, r) && t.push(r);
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
		if (typeof e == "object" && e && D in e) return e[D];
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
function R(e, t) {
	if (!j) return /* @__PURE__ */ sa(e);
	var n = /* @__PURE__ */ sa(M);
	if (n === null) n = ro(M, aa());
	else if (t && _a(n) !== 3) {
		var r = aa();
		return io(n, r), de(r), r;
	}
	return t && ga(n), de(n), n;
}
function la(e, t = !1) {
	if (!j) {
		var n = /* @__PURE__ */ sa(e);
		return n instanceof Comment && oo(n) === "" ? /* @__PURE__ */ ca(n) : n;
	}
	if (t) {
		if (_a(M) !== 3) {
			var r = aa();
			return M && io(M, r), de(r), r;
		}
		ga(M);
	}
	return M;
}
function z(e, t = !1) {
	if (!j) return /* @__PURE__ */ sa(e);
	var n = R(e, t);
	return N(e), n;
}
function B(e, t = 1, n = !1) {
	let r = j ? M : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ ca(r);
	if (!j) return r;
	if (n) {
		if (_a(r) !== 3) {
			var a = aa();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : io(r, a), de(a), a;
		}
		ga(r);
	}
	return de(r), r;
}
function ua(e) {
	e.textContent = "";
}
function da() {
	return ti !== null && (U.f & v) !== 0;
}
function fa(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function pa() {
	return document.createDocumentFragment();
}
function ma(e = "") {
	return document.createComment(e);
}
function ha(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function ga(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && _a(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function _a(e) {
	if (e != null) return e.nodeType;
}
function eo(e) {
	return e.nodeName;
}
function to(e) {
	return e.lastChild;
}
function no(e) {
	return e.parentNode;
}
function ro(e, t) {
	return e.appendChild(t);
}
function io(e, t) {
	e.before(t);
}
function ao(e) {
	e.remove();
}
function oo(e) {
	return e.nodeValue;
}
function so(e, t) {
	return e.getAttribute(t);
}
function co(e, t) {
	e.removeAttribute(t);
}
function lo(e, t) {
	return e.hasAttribute(t);
}
function uo(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function fo(e, t) {
	e.style.removeProperty(t);
}
function po(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/svelte/src/internal/client/error-handling.js
function mo(e) {
	var t = U;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	ho(e, t);
}
function ho(e, t) {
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
function go(e, t) {
	var n = U;
	n !== null && n.f & 8192 && (e |= g);
	var r = {
		ctx: lt,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | m | 512,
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
		r: ht
	}, i = r;
	if (e & 4) nr === null ? fr.ensure().schedule(r, m) : nr.push(r);
	else if (t !== null) {
		try {
			od(r);
		} catch (e) {
			throw us(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= b));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), H !== null && H.f & 2 && !(e & 64))) {
		var a = H;
		(a.effects ??= []).push(i);
	}
	return r;
}
function _o(e) {
	let t = go(0, null);
	return st(t, 0), t.teardown = e, t;
}
function es(e) {
	return go(4, e);
}
var ts = !1;
function ns(e) {
	return go(4, e);
}
function rs(e, t = 0) {
	return go(t, e);
}
function V(e, t = [], n = [], r = []) {
	(
	// node_modules/svelte/src/internal/client/reactivity/async.js
	function(e, t, n, r) {
		r(t.map(mt() ? _t : en));
	})(r, t, n, (t) => {
		go(0, () => {
			e(...t.map(W));
		});
	});
}
function is(e, t = 0) {
	return go(16 | t, e);
}
function as(e) {
	return go(32 | x, e);
}
function os(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = fc, r = pc, i = un, a = H;
		mc(!0), el(null);
		try {
			t.call(null);
		} catch (t) {
			ho(t, e.parent);
		} finally {
			mc(n, r), dn(i), el(a);
		}
	}
}
function ss(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && ds(r), ls(r)) : us(r, t), r = i;
	}
}
function cs(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (ds(t), ls(t)) : t.f & 32 || us(t), t = n;
	}
}
function ls(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = dr.length - 1; t >= 0; t--) e.wv >= dr[t] && ur[t].push(e);
	}(e);
}
function us(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (function(e, t) {
		for (; e !== null;) {
			var n = e === t ? null : /* @__PURE__ */ ca(e);
			ao(e), e = n;
		}
	}(e.nodes.start, e.nodes.end), n = !0), e.f |= y, ss(e, t && !n), ad(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	os(e), e.f ^= y, e.f |= _;
	var i = e.parent;
	i !== null && i.first !== null && ds(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ds(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)), e.prev = e.next = null;
}
function fs(e, t, n = !0) {
	var r = [];
	e.f |= 256, ps(e, r, !0);
	var i = () => {
		n && us(e), t && t();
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
function ps(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= g;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 268435520)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				ps(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function ms(e) {
	if (e.f & 8448) {
		var t = (e.f & S) === 0;
		t && (e.f &= -257), hs(e, !0, t);
	}
}
function hs(e, t, n) {
	e.f &= ~g, e.f & 6144 && fr.ensure().schedule(e, h);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 268435776 || hs(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function gs(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ ca(n);
		ro(t, n), n = i;
	}
}
// node_modules/svelte/src/internal/client/legacy.js
var _s = null, 
// node_modules/svelte/src/internal/client/dom/elements/event-roots.js
ec = /* @__PURE__ */ new Set(), tc = /* @__PURE__ */ new Set(), nc = null;
function rc(e) {
	for (var t = 0; t < e.length; t++) ec.add(e[t]);
	for (var n of tc) n(e);
}
// node_modules/svelte/src/internal/client/dom/elements/misc.js
function ic(e) {
	j && /* @__PURE__ */ sa(e) !== null && ua(e);
}
var ac = /* @__PURE__ */ new WeakSet();
function oc() {
	{
		let e = sc;
		nc === null && (nc = e, Node.prototype.addEventListener.call(document, "reset", e, !0), rc(["reset"]));
	}
}
function sc(e) {
	if (!(e.target instanceof HTMLFormElement) || ac.has(e)) return;
	let t = e.target;
	ac.add(e), Promise.resolve().then(function n() {
		if (e.eventPhase !== Event.NONE) setTimeout(n);
		else if (ac.delete(e), !e.defaultPrevented) {
			var r = Reflect.get(HTMLFormElement.prototype, "elements", t);
			for (let e of r) e[re]?.();
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function cc(e) {
	var t = H, n = U;
	el(null), tl(null);
	try {
		return e();
	} finally {
		el(t), tl(n);
	}
}
function lc(e, t, n, r = n) {
	e.addEventListener(t, () => {
		(function(e) {
			var t = Node.prototype.getRootNode.call(e);
			t !== document && Node.prototype.addEventListener.call(t, "reset", sc, !0);
		})(e), cc(n);
	});
	let i = e[re];
	e[re] = i ? () => {
		i(), r(!0);
	} : () => r(!0), oc();
}
function uc(e, t) {
	return typeof t == "object" && t ? e.some((e) => e === t || _i(e) === t) : e.includes(t);
}
function dc(e, t) {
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
var fc = !1, pc = 0;
function mc(e, t = sl) {
	fc = e, pc = t;
}
var hc = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, H = null, gc = null, _c = !1;
function el(e) {
	H = e;
}
var U = null;
function tl(e) {
	U = e;
}
var nl = null;
function rl(e) {
	H !== null && (H.f & 2097152 || H.f & 2) && (nl ??= /* @__PURE__ */ new Set()).add(e);
}
var il = null, al = null, ol = null, sl = 1, cl = [], ll = 1, ul = 1;
function dl() {
	return ul - ll - (il === null ? 0 : il.length);
}
var fl = 0, pl = 0;
function ml(e) {
	pl = e;
}
var hl = 0, gl = null, _l = 0, eu = 0;
function tu() {
	(hl !== 0 || mn !== null) && (gl?.clear(), eu++, _l = or());
}
function nu() {
	hl = 0, gl = null;
}
function ru(e = !1) {
	return e || tu(), ++sl;
}
function iu(e) {
	return mn === null ? (e.f & 2 && rn(e), e.wv) : e.f & 2 ? an(e).wv : (mn.get(e) ?? e).wv;
}
function au(e, t, n = null) {
	if (e !== null) {
		hl !== 0 && mn !== null && (hl += t.length) > 1e5 && (gl ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = iu(e[r]);
			if (lu(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function ou(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (lu(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (mn === null ? rn(a) : o = an(a), lu(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (ou(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (iu(a) > t) return !0;
	}
	return !1;
}
function su(e) {
	return !!(e.f & 4194320) && _n?.get_record(e) || e;
}
function cu(e) {
	var t = e.f & 2 ? e.parent : e;
	return lu(t) ? null : t;
}
function lu(e) {
	return e !== null && !!(e.f & 16384);
}
function uu(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = cu(e);
	if (t & 67108864) {
		if (ou(e.deps, e.wv, n)) return !0;
	} else {
		var r = su(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (hl !== 0 && (t & 514) == 2 && mn === null) {
			var o = e, s = _l;
			if (o.mv === s) return !1;
			if (!au(i, a, n)) return !0;
			s === _l && !lu(n) && (o.mv = s);
		} else if (!au(i, a, n)) return !0;
	}
	return lu(n) || t & 512 && st(e, 0), !1;
}
function du(e, t, n, r = m) {
	var i = e.reactions;
	if (i !== null && !(nl !== null && nl.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, du(s, t, n, h);
		} else t === o && fr.ensure().schedule(t, r);
	}
}
var fu = null;
function pu(e) {
	var t = il, n = ll, r = al, i = ol, a = H, o = gc, s = nl, c = lt, l = _c, u = pl, d = e.f, f = e.deps;
	ll = ul, ol = al = il = null, H = d & 96 ? null : e, nl = null, gc = e, ut(e.ctx), _c = !1, pl = ++fl;
	var p = fu;
	fu = null;
	try {
		e.f |= C;
		var m = (0, e.fn)();
		if (e.f |= v, hu(e, d, m, !1), ol !== null && mt() && !_c && ul > ll && !(e.f & 6146)) for (var h = or(), g = 0; g < ol.length; g++) du(ol[g], e, h);
		return ol !== null && a !== null && a === o && a !== e && (i === null ? i = ol : i.push(...ol)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = mo(t);
		} finally {
			hu(e, d, _, _ === t);
		}
		return _;
	} finally {
		fu?.signal, il !== null && mu(il, il.length), f !== null && mu(f, dl()), e.f ^= C, ul = ll, ll = n, il = t, al = r, ol = i, H = a, gc = o, nl = s, ut(c), _c = l, pl = u, fu = p;
	}
}
function mu(e, t) {
	if (ll === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = cl.pop();
}
function hu(e, t, n, r) {
	var i = e.deps, a = ul - ll, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && fc) (function(e, t, n, r, i) {
			for (var a = 0, o = dl(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : il[s - o];
				a = Math.max(a, ud(c));
			}
			hc = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & E) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && mn === null && sn !== null && sn.next !== null && _u(e, t), il === null && mn === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && gu(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : _n !== null && _n === F, o = e.deps, s = o, c = dl();
			(il !== null || c !== o?.length) && (s = c === 0 ? il : o.slice(0, c).concat(il ?? []));
			var l = (!a && mn === null ? e.dv : al) ?? [];
			if (mn === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (mn.get(d) ?? d).wv;
			}
			if (mn !== null && t & 2) {
				var f = e, p = mn.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || _u(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || td(e), h = H !== null && !_c && !!(e.f & 512), g = e.edges;
			if (a && g !== null) {
				if (il !== null) {
					e.edges = g = g.slice();
					for (d of il) of.call(g, d) || (g.push(d), h && (d.reactions ??= []).push(e));
				}
			} else if (!m && g === o) {
				if (g !== null) for (u = c; u < g.length; u++) id(e, g[u]);
				if (h && il !== null) for (d of il) (d.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var _ = new Set(s);
				if (m) for (var v = sn; v !== null; v = v.next) for (d of v.records?.get(e)?.deps ?? []) _.add(d);
				var y = m ? Array.from(_) : s;
				for (d of g ?? []) _.delete(d) || id(e, d);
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
					ac: fu
				} : {
					deps: s,
					dv: l,
					ac: fu
				});
			} else e.deps = s, e.dv = l, t & 2 && (gu(e, r, i), _n?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function gu(e, t, n) {
	var r = e.f & ~E;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = ru(!0), r = n ? r | T : r & ~T), e.f = r, ct(e);
}
function _u(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = sn; i !== null; i = i.next) i !== _n && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & T) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function ed(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | T : n.f & ~T) & ~E, ct(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function td(e) {
	for (var t = sn; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function nd(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || td(e))) {
		for (var r of t) n !== null && of.call(n, r) || id(e, r);
		e.edges = n;
	}
}
function rd(e, t) {
	var n = e.reactions ??= [];
	of.call(n, t) || n.push(t);
}
function id(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = tt.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (il === null || !of.call(il, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, gn?.delete(a)), a.v !== oe && ct(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), ad(t), ss(t));
		}(a), ad(a);
	}
}
function ad(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) id(e, t[n]);
}
function od(e) {
	var t = e.f;
	if (!(t & 16384)) {
		st(e, 0);
		var n = U;
		U = e;
		try {
			if (t & 16777232 ? cs(e) : ss(e), os(e), e.f & 16384) return;
			var r = pu(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = sl);
		} finally {
			U = n;
		}
	}
}
async function sd() {
	await Promise.resolve(), pr();
}
function W(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	_s?.add(e);
	var i = null, a = !1;
	if (H !== null && !_c && !(U !== null && U.f & 16384) && (nl === null || !nl.has(e))) {
		r = n && !(e.f & 512) && !!(H.f & 512);
		var o = H.deps;
		if (H.f & 2097152) e.rv < ll && (ll !== 1 && cl.push(e.rv), e.rv = ul++, il === null ? (o === null || o[e.rv - ll] !== e) && (il = [e]) : il.push(e)), a = !0;
		else {
			i = H;
			var s = H.edges;
			s !== null && of.call(s, e) || (H.edges = s === null ? [e] : [...s, e]), rd(e, H);
		}
	}
	if (fc) {
		var c = ld(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = !(t & 32768) && u.edges === null;
		if (r && (u.f |= 512), !(t & 512) && !d) {
			var f = hl === 0;
			f && (hl = 1, _l = or());
			try {
				mn === null ? rn(u) : l = an(u);
			} finally {
				f && nu(), r && (on(u), cd(u));
			}
		} else mn === null ? rn(u) : l = an(u);
		if (l !== void 0 && a) {
			var p = e.rv - ll, m = al ??= Array(p + 1), h = m[p];
			h === void 0 ? m[p] = l.wv : h !== l.wv && (m[p] = -1);
		}
	} else mn !== null && (l = mn.get(e));
	if (i !== null && function(e, t, n) {
		var r = su(e), i = r.deps;
		r.dv === null || i !== null && of.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function cd(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) rd(t, e), t.f & 2 && !(t.f & 512) && (on(t), cd(t));
}
function ld(e) {
	var t = e.wv > pc ? void 0 : un?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (un ?? fn()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? mn?.get(e), a = i === void 0 ? (e.f & E) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
	i ??= {
		v: e.v,
		wv: e.wv,
		e: (e.f & T) !== 0,
		assigned: (e.f & E) !== 0
	};
	for (var u = 0; c && u < l; u++) {
		var d = ud(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (nn(e), r = hc, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function ud(e) {
	return (ld(e) ?? mn?.get(e) ?? e).wv;
}
function dd(e) {
	var t = _c;
	try {
		return _c = !0, e();
	} finally {
		_c = t;
	}
}
[.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")];
var fd = ["touchstart", "touchmove"];
function pd(e) {
	return fd.includes(e);
}
// node_modules/svelte/src/internal/client/dom/elements/events.js
var md = Symbol("events"), hd = Symbol("propagation stopped at");
function gd(e, t, n, r = {}) {
	var i = ht != null;
	function a(...e) {
		if (i) return cc(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || nf.call(t, a), r.capture || a[hd] !== t) return cc(() => n?.call(this, a));
	}
	return function(e, t, n, r) {
		e.addEventListener(t, n, r);
	}(t, e, a, r), a;
}
function G(e, t, n) {
	(t[md] ??= {})[e] = n;
}
var _d = /* @__PURE__ */ new Map(), ef = null, tf = !1;
function nf(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[hd] === t)) {
		n || delete e[hd];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		ef = e, tf || (tf = !0, setTimeout(() => {
			tf = !1, ef = null;
		}));
		var c = 0, l = ef === e && e[md];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[md] = t;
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
			var f = H, p = U;
			el(null), tl(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[md]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[hd] = t);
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
				s = null, e[md] = t, delete e.currentTarget, el(f), tl(p);
			}
		}
	}
}
// node_modules/svelte/src/internal/client/dom/reconciler.js
var rf = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
// node_modules/svelte/src/internal/client/dom/template.js
function af(e, t) {
	var n = U;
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
		if (j) return af(M, null), M;
		r === void 0 && (r = function(e) {
			var t, n = fa("template");
			return n.innerHTML = (t = e.replaceAll("<!>", "<!---->"), rf?.createHTML(t) ?? t), n.content;
		}(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ sa(r)));
		var t = function(e, t) {
			return document.importNode(e, t);
		}(r, !0);
		return n ? af(/* @__PURE__ */ sa(t), to(t)) : af(t, t), t;
	};
}
function sf(e = "") {
	if (!j) {
		var t = function(e) {
			return document.createTextNode(e);
		}(e + "");
		return af(t, t), t;
	}
	var n = M;
	return _a(n) === 3 ? ga(n) : (io(n, n = aa()), de(n)), af(n, n), n;
}
function cf() {
	if (j) return af(M, null), M;
	var e = pa(), t = ma(""), n = oa();
	return ro(e, t), ro(e, n), af(t, n), e;
}
function K(e, t) {
	if (j) {
		var n = U;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = M), fe();
	} else e !== null && io(e, t);
}
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var lf = b | x, uf = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = j ? M : null;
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
			var t = U;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = U.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = is(() => {
			if (j) {
				let e = he(this.#t);
				if (fe(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, lf), j && (this.#e = M);
	}
	#u() {
		var e = j;
		try {
			this.#a = as(() => this.#r(this.#e));
		} catch (t) {
			e && ce(!0), this.error(t);
		}
	}
	#d(e) {
		let t = dd(() => this.#n.failed), { reset: n, invoke_onerror: r } = this.#f(e);
		it(r), t && (this.#s = as(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0, n && function(e) {
				throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
			}(), this.#s !== null && fs(this.#s, () => {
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
					ho(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (_ | y)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = as(() => {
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
		var t = U, n = H, r = lt;
		tl(this.#i), el(this.#i), ut(this.#i.ctx);
		try {
			return fr.ensure().with_view(e);
		} finally {
			tl(t), el(n), ut(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		this.is_pending = !1, this.#o && fs(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (io(this.#e, this.#c), null);
	}
	queue_effects(e) {
		for (let t of this.#l) st(t, m), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function q(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[ne] ??= oo(e)) && (e[ne] = n, e.nodeValue = `${n}`);
}
function df(e, t) {
	return function(e, t) {
		var n = le;
		ue(!1);
		try {
			return ff(e, t);
		} finally {
			ue(n);
		}
	}(e, t);
}
function ff(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = function(e) {
		fr.ensure();
		let t = go(64 | x, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? fs(t, () => {
				us(t), n(void 0);
			}) : (us(t), n(void 0));
		});
	}(() => {
		var o = n ?? ro(t, oa());
		new uf(o, { pending: () => {} }, (t) => {
			dt({});
			var n = lt;
			if (a && (n.c = a), i && (r.$$events = i), j && af(t, null), l = e(t, r) || pt(), j && (U.nodes.end = M, M === null || _a(M) !== 8 || oo(M) !== "]")) throw se(), ae;
			ft();
		}, s);
		var u = c ? null : function(e) {
			var t = /* @__PURE__ */ new Set(), n = (n) => {
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					if (nc !== null && i === "reset") for (let t of [e, Node.prototype.getRootNode.call(e)]) Node.prototype.addEventListener.call(t, i, nc, !0);
					else if (!t.has(i)) {
						t.add(i);
						var a = pd(i);
						for (let t of [e, document]) {
							var o = _d.get(t);
							o === void 0 && (o = /* @__PURE__ */ new Map(), _d.set(t, o));
							var s = o.get(i);
							s === void 0 ? (Node.prototype.addEventListener.call(t, i, nf, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
						}
					}
				}
			};
			return n(g4(ec)), tc.add(n), () => {
				for (var r of t) for (let t of [e, document]) {
					var i = _d.get(t), a = i.get(r);
					--a == 0 ? (Node.prototype.removeEventListener.call(t, r, nf), i.delete(r), i.size === 0 && _d.delete(t)) : i.set(r, a);
				}
				tc.delete(n);
			};
		}(t);
		return () => {
			if (u?.(), o !== n) {
				var e = no(o);
				e && function(e, t) {
					return e.removeChild(t);
				}(e, o);
			}
		};
	});
	return pf.set(l, u), l;
}
var pf = /* @__PURE__ */ new WeakMap();
function mf(e, t) {
	let n = pf.get(e);
	return n ? (pf.delete(e), n(t)) : Promise.resolve();
}
// node_modules/svelte/src/internal/client/dom/blocks/branches.js
var hf = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	#o = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = ht;
	}
	#s(e, t) {
		if (this.#e.has(t)) {
			if (e && t.is_skipped(e)) st(e, m), this.#c(t);
			else {
				var n = this.#e.get(t), r = this.#t.get(n);
				if (r) ms(r), this.#r.delete(n);
				else {
					var i = this.#n.get(n);
					i && (this.#t.set(n, i.effect), this.#n.delete(n), ao(to(i.fragment)), io(this.anchor, i.fragment), r = i.effect, r.f &= ~S, ms(r));
				}
				this.#c(t);
				for (let [e, t] of this.#t) {
					if (e === n || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var n = pa();
							gs(t, n), t.f |= S, ms(t), ro(n, oa()), this.#n.set(e, {
								effect: t,
								fragment: n
							});
						} else us(t);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !r ? (this.#r.add(e), fs(t, i, !1)) : i();
				}
			}
		}
	}
	#c = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (us(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = F, r = da();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = pa(), a = oa();
				ro(i, a);
				var o = as(() => t(a));
				o.f |= S, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, as(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), j && (this.anchor = M), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			this.#o ??= this.#s.bind(this, U), n.oncommit(this.#o), n.ondiscard(this.#c);
		} else if (this.#s(null, n), n !== null && n.has_skipped_branches) {
			var s = this.#t.get(e);
			s !== void 0 && n.unskip_effect(s);
		}
	}
};
// node_modules/svelte/src/internal/client/dom/blocks/if.js
function J(e, t, n = !1) {
	var r;
	j && (r = M, fe());
	var i = new hf(e);
	function a(e, t) {
		if (j) {
			var n = he(r);
			if (e !== parseInt(n.substring(1))) {
				var a = me();
				de(a), i.anchor = a, ce(!1), i.ensure(e, t), ce(!0);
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
	}, n ? b : 0);
}
// node_modules/svelte/src/internal/shared/attributes.js
function gf(e) {
	return typeof e == "object" ? function(e) {
		var t = [], n = /* @__PURE__ */ new Map();
		function r(e) {
			var r = t.length;
			if (t.push(e), !_f.test(e)) {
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
					else if (l === !1) for (var u of c.split(_f)) {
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
var _f = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function ep(e, t) {
	for (var n = 0; (n = e.indexOf(t, n)) >= 0;) {
		var r = n + t.length;
		if ((n === 0 || _f.test(e[n - 1])) && (r === e.length || _f.test(e[r]))) {
			if (r === e.length) return e.substring(0, n - 1);
			e = e.substring(0, n) + e.substring(r + 1);
		} else n = r;
	}
	return e;
}
function tp(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function np(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function rp(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function ip(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? rp(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= S, gs(a, pa()), ms(a), a !== e.effect.last && (pp(e, a.prev, a.next), pp(e, e.effect.last, a), pp(e, a, null))) : us(t[i], n);
	}
}
function ap(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var op = /* @__PURE__ */ new WeakMap(), sp = {};
function cp() {
	var e = op.get(ht ?? sp);
	if (e) return e;
	var t = oa();
	return op.set(ht ?? sp, t), t;
}
function lp(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = j ? de(/* @__PURE__ */ sa(c)) : ro(c, oa());
	}
	j && fe();
	var l = null, u = /* @__PURE__ */ en(() => {
		var e = n();
		return ie(e) ? e : e == null ? [] : g4(e);
	}), d = /* @__PURE__ */ new Map(), f = 0;
	function p(e) {
		if (!(g.effect.f & 16384)) {
			if (g.pending.delete(e), f === 1) return;
			var n = W(u);
			g.fallback = l, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = up(e.effect.first), l, u = null, d, f = [], p = [], m, h, g, _;
				if (a) for (_ = 0; _ < o; _ += 1) m = t[_], h = i(m, _), (g = s.get(h).e).f & 268435456 || (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
				for (_ = 0; _ < o; _ += 1) {
					if (m = t[_], h = i(m, _), g = s.get(h).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(g), t.done.delete(g);
					if (g.f & 8192 && (ms(g), a && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), g.f & 268435456) {
						if (g.f ^= S, a && g.nodes?.a?.unfix(), g === c) fp(g, null, n), ms(g);
						else {
							var v = u ? u.next : c;
							g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), pp(e, u, g), pp(e, g, v), fp(g, v, n), ms(g), u = g, f = [], p = [], c = up(u.next);
							continue;
						}
					}
					if (g !== c) {
						if (l !== void 0 && l.has(g)) {
							if (f.length < p.length) {
								var y = p[0], b;
								u = y.prev;
								var x = f[0], C = f[f.length - 1];
								for (b = 0; b < f.length; b += 1) fp(f[b], y, n);
								for (b = 0; b < p.length; b += 1) l.delete(p[b]);
								pp(e, x.prev, C.next), pp(e, u, x), pp(e, C, y), c = y, u = C, --_, f = [], p = [];
							} else l.delete(g), fp(g, c, n), pp(e, g.prev, g.next), pp(e, g, u === null ? e.effect.first : u.next), pp(e, u, g), u = g;
							continue;
						}
						for (f = [], p = []; c !== null && c !== g;) (l ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = up(c.next);
						if (c === null) continue;
					}
					g.f & 268435456 || f.push(g), u = g, c = up(g.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (ip(e, g4(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var w = [];
					if (l !== void 0) for (g of l) g.f & 8192 || w.push(g);
					for (; c !== null;) !(c.f & 268443648) && c !== e.fallback && w.push(c), c = up(c.next);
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
								fs(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											ip(e, g4(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
										}
									} else r.push(n);
								}, !1);
							}
							if (r.length === i) {
								var s = n !== null && e.pending.size === 0;
								if (s) {
									var c = n, l = no(c);
									ua(l), ro(l, c), e.items.clear();
								}
								ip(e, t, !s);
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
				a && it(() => {
					if (d !== void 0) for (g of d) g.nodes?.a?.apply();
				});
			}(g, n, o, t, r), l !== null && (n.length === 0 ? l.f & 268435456 ? (l.f ^= S, fp(l, null, o)) : ms(l) : fs(l, () => {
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
				!(e ??= rp(g)).has(t) && !ap(g, t) && us(t);
			}
			t = n;
		}
	}
	var g = {
		effect: is(() => {
			var e = ++f === 1, c = W(u), h = c.length;
			let g = !1;
			j && he(o) === "[!" != (h === 0) && (o = me(), de(o), ce(!1), g = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = F, y = da() || !1, b = 0; b < h; b += 1) {
				j && _a(M) === 8 && oo(M) === "]" && (o = M, g = !0, ce(!1));
				var x = c[b], C = r(x, b), w = e ? null : s.get(C);
				w ? (w.v && fi(w.v, x), w.i && fi(w.i, b), y && v.unskip_effect(w.e)) : (w = dp(s, e ? o : cp(), x, C, b, i, t, n), e || (w.e.f |= S), y && v.unskip_new_effect(w.e), s.set(C, w)), _.add(C);
			}
			if (h === 0 && a && !l && (e ? l = as(() => a(o)) : (l = as(() => a(cp())), l.f |= S, y && v.unskip_new_effect(l))), y && l !== null && (h === 0 ? v.unskip_effect(l) : v.skip_effect(l)), h > _.size && function(e) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}({
				a: "",
				b: "",
				value: ""
			}), j && h > 0 && de(me()), !e || y) {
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
			g && ce(!0), W(u);
		}),
		flags: t,
		items: s,
		pending: d,
		outrogroups: null,
		fallback: l
	};
	j && (o = M);
}
function up(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function dp(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? ci(n) : /* @__PURE__ */ li(n, !1, !1) : null, l = o & 2 ? ci(i) : null;
	return {
		v: c,
		i: l,
		e: as(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function fp(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 268435456) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ ca(r);
		if (io(a, r), r === i) return;
		r = o;
	}
}
function pp(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/svelte/src/internal/client/dom/css.js
function mp(e, t) {
	ns(() => {
		e = U?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = fa("style");
			e.id = t.hash, e.textContent = t.code, ro(r, e);
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/class.js
function Y(e, t, n, r, i, a) {
	var o = e[k];
	if (j || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) for (var i of Object.keys(n)) n[i] ? r = r ? r + " " + i : i : r.length && (r = ep(r, i));
			return r === "" ? null : r;
		}(n, r, a);
		j && s === so(e, "class") || (s == null ? co(e, "class") : t ? e.className = s : ha(e, "class", s)), e[k] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && po(e, c, l);
	}
	return a;
}
// node_modules/svelte/src/internal/client/dom/elements/style.js
function hp(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? fo(e, i) : uo(e, i, a, r));
	}
}
function gp(e, t, n, r) {
	var i = e[A];
	if (j || i !== t) {
		var a = function(e, t) {
			if (t) {
				var n = "", r, i;
				if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
					e = String(e).trim();
					var a = !1, o = 0, s = [];
					r && s.push(...Object.keys(r).map(np)), i && s.push(...Object.keys(i).map(np));
					var c = 0, l = "", u = null;
					let t = e.length;
					for (var d = 0; d <= t; d++) {
						var f = e[d];
						if (a) a === f && (a = !1);
						else if (f === "/" && e[d + 1] === "*") {
							var p = e.indexOf("*/", d + 2);
							if (p === -1) break;
							l += e.slice(c, d), d = p + 1, c = d + 1;
						} else f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" ? o-- : o === 0 && (f === ":" && u === null ? u = np((l + e.slice(c, d)).trim()) : (f === ";" || d === t) && (u !== null && !s.includes(u) && (l += e.slice(c, d), n += " " + l.trim() + ";"), c = d + 1, l = "", u = null));
					}
				}
				return r && (n += tp(r)), i && (n += tp(i, !0)), (n = n.trim()) === "" ? null : n;
			}
			return e == null ? null : String(e);
		}(t, r);
		j && a === so(e, "style") || (a == null ? co(e, "style") : function(e, t) {
			e.style.cssText = t;
		}(e, a)), e[A] = t;
	} else r && (Array.isArray(r) ? (hp(e, n?.[0], r[0]), hp(e, n?.[1], r[1], "important")) : hp(e, n, r));
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function _p(e, t) {
	t ? lo(e, "selected") || ha(e, "selected", "") : co(e, "selected");
}
function em(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!ie(t)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var r of e.options) r.selected = uc(t, rm(r));
	} else {
		for (r of e.options) if (ea(rm(r), t)) {
			e.size > 1 && !r.selected ? e.selectedIndex = r.index : r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function tm(e) {
	var t = new MutationObserver((t) => {
		t.every(im) || ("__defaultValue" in e && function(e, t) {
			var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
			if (!r || ie(i)) {
				e.selectedIndex;
				for (var a of e.options) {
					var o = rm(a);
					_p(a, r ? uc(i, o) : ea(o, n));
				}
			}
		}(e, !1), "__value" in e && em(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), _o(() => {
		t.disconnect();
	});
}
function nm(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	lc(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), rm);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && rm(o);
		}
		n(a), e.__value = a, F !== null && r.add(F);
	}), ns(() => {
		var a = t();
		if (e === document.activeElement && r.has(_n)) {
			if (e.multiple && ie(a)) for (let e = 0; e < a.length; e++) a[e];
		} else {
			if (em(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = rm(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function rm(e) {
	return "__value" in e ? e.__value : e.value;
}
function im(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/svelte/src/internal/client/dom/elements/attributes.js
var am = Symbol("is custom element"), om = Symbol("is html"), sm = e ? "link" : "LINK";
function X(e) {
	if (j) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, lo(e, "value")) {
					var n = e.value, r = /^(email|number|password|search|tel|text|url)$/.test(e.type);
					r && (e.value = n), Q(e, "value", null), r || (e.value = n);
				}
				if (lo(e, "checked")) {
					var i = e.checked;
					Q(e, "checked", null), e.checked = i;
				}
			}
		};
		e[re] = n, it(n), oc();
	}
}
function Z(e, t, n) {
	var r = lm(e);
	t in r && r[t] === n || (r[t] = n, e[t] = n);
}
function cm(e, t) {
	var n = lm(e);
	n.value === (n.value = t ?? void 0) || ht == null && typeof t == "string" && e.value === t || function(e, t) {
		t == null && typeof e.value == "number" ? e.removeAttribute("value") : e.value = t ?? "";
	}(e, t);
}
function Q(e, t, n, r) {
	var i = lm(e);
	if (!(j && (i[t] = so(e, t), t === "src" || t === "srcset" || t === "href" && eo(e) === sm))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? co(e, t) : typeof n != "string" && function(e) {
			var t = so(e, "is"), n = t || eo(e), r = um.get(n);
			if (r) return r;
			r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || um.set(n, r);
			for (var i, a = e, s = Element.prototype; s !== a;) {
				for (var c in i = o(a)) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
				a = l(a);
			}
			return r;
		}(e).has(t) ? e[t] = n : (!j || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && ha(e, t, n));
	}
}
function lm(e) {
	return e[te] ??= {
		[am]: eo(e).includes("-"),
		[om]: ht == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var um = /* @__PURE__ */ new Map();
// node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function $(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	lc(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = fm(e) ? pm(a) : a, n(a), F !== null && r.add(F), await sd(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (j && e.defaultValue !== e.value || dd(t) == null && e.value) && (n(fm(e) ? pm(e.value) : e.value), F !== null && r.add(F)), rs(() => {
		var n = t();
		e === document.activeElement && r.has(_n) || fm(e) && n === pm(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function dm(e, t, n = t) {
	lc(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (j && e.defaultChecked !== e.checked || dd(t) == null) && n(e.checked), rs(() => {
		e.checked = !!t();
	});
}
function fm(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function pm(e) {
	return e === "" ? null : +e;
}
// node_modules/svelte/src/internal/client/reactivity/store.js
var mm = !1;
// node_modules/svelte/src/internal/client/reactivity/props.js
function hm(e, t, n, r) {
	var i = !!(n & 8), o = !!(n & 16), s = r, c = !0, l = void 0, u = () => o ? (l ??= /* @__PURE__ */ _t(r), W(l)) : (c && (c = !1, s = o ? dd(r) : r), s);
	let d;
	if (i) {
		var f = D in e || O in e;
		d = a(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = function(e) {
		var t = mm;
		try {
			return mm = !1, [e(), mm];
		} finally {
			mm = t;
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
	var _ = (n & 1 ? _t : en)(h);
	i && W(_);
	var v = U;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? W(_) : i ? gi(e) : e;
			return L(_, n), s !== void 0 && (s = n), e;
		}
		return v.f & 16384 ? _.v : W(_);
	});
}
// node_modules/svelte/src/internal/disclose-version.js
(function() {
	if (ta === void 0) {
		ta = window, na = document;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		ra = a(t, "firstChild").get, ia = a(t, "nextSibling").get, u(e) && (e[k] = void 0, e[te] = null, e[A] = void 0, e.__e = void 0), u(n) && (n[ne] = void 0);
	}
})(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// src/lib/api.ts
async function gm(e, t, n = {}, r) {
	return await e.network.json(`tools/${t}`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(n),
		signal: r
	});
}
function _m(e) {
	throw Error(`Unhandled JobPhase: ${String(e)}`);
}
function eh(e) {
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
		default: return _m(e);
	}
}
function th(e) {
	return e === "succeeded";
}
function nh(e) {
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
function rh(e) {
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
function ih(e) {
	return e == null || !Number.isFinite(e) || e < 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} GiB` : `${Math.round(e)} MiB`;
}
function ah(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = /* @__PURE__ */ new Date(e * 1e3);
	return Number.isNaN(t.getTime()) ? "—" : t.toISOString().replace("T", " ").slice(0, 16) + "Z";
}
function oh(e, t = "") {
	return Number.isFinite(e) ? `${e > 0 ? "+" : ""}${e.toFixed(1)}${t}` : "—";
}
function sh(e) {
	return e.split(/\r?\n|,/).map((e) => e.trim()).filter((e) => e.length > 0);
}
function ch(e) {
	return e instanceof Error ? e.message : String(e);
}
// src/lib/profiles.ts
var lh = [
	"Qwen/Qwen3-4B",
	"Qwen/Qwen3-1.7B",
	"Qwen/Qwen3-8B",
	"Qwen/Qwen2.5-3B-Instruct",
	"meta-llama/Llama-3.2-3B-Instruct"
], uh = [
	"Q4_K_M",
	"Q5_K_M",
	"Q6_K",
	"Q8_0",
	"BF16"
], dh = [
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
function fh(e, t) {
	return e.find((e) => e.id === t) ?? dh.find((e) => e.id === t) ?? e[0] ?? dh[0];
}
function ph(e) {
	if (!e.builtin) return !1;
	let t = dh.find((t) => t.id === e.id);
	return t ? e.label !== t.label || e.hardware_hint !== t.hardware_hint || e.base_model !== t.base_model || e.recipe !== t.recipe || e.secret_policy !== t.secret_policy || e.recover_verified_drafts !== t.recover_verified_drafts || e.min_examples !== t.min_examples || e.max_wall_secs !== t.max_wall_secs || e.export_gguf !== t.export_gguf || e.quant_type !== t.quant_type : !1;
}
function mh(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = Math.round(e / 60), n = Math.floor(t / 60), r = t % 60;
	return n === 0 ? `${t}m` : r === 0 ? `${n}h` : `${n}h ${r}m`;
}
function hh(e) {
	return e?.os === "macos" && e?.arch === "aarch64";
}
function gh(e) {
	if (!e) return {
		profile: "edge",
		reason: "Safe default for 8–12 GB GPUs until hardware probe completes."
	};
	if (hh(e)) return {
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
var _h = "mesh-distill.ui-mode";
function eg(e) {
	if (!e) return "—";
	let t = e.split(/[\\/]/).filter(Boolean);
	return t[t.length - 1] ?? e;
}
// src/lib/theme.ts
function tg(e) {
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
var ng = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Benchmark tasks JSONL path <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), rg = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), ig = /* @__PURE__ */ n("<div class=\"span-2 svelte-17jdxoj\"><dt class=\"svelte-17jdxoj\">Time range</dt> <dd class=\"svelte-17jdxoj\"> </dd></div>"), ag = /* @__PURE__ */ n("<dl class=\"inspect-grid svelte-17jdxoj\"><div><dt class=\"svelte-17jdxoj\">Lines (valid / total)</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Synthesized / Multi-draft</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Turns with secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-17jdxoj\">File size</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <!></dl>"), og = /* @__PURE__ */ n("<option></option>"), sg = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">DPO JSONL path <input class=\"svelte-17jdxoj\"/></label>"), cg = /* @__PURE__ */ n("<div class=\"two-col svelte-17jdxoj\"><section class=\"panel svelte-17jdxoj\" aria-label=\"Inspect and prepare captures\"><h3 class=\"svelte-17jdxoj\">Inspect &amp; Prepare Captures</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Verification mode <select class=\"svelte-17jdxoj\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <!> <div class=\"field-row svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Dataset output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Secret policy <select class=\"svelte-17jdxoj\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn svelte-17jdxoj\">Inspect</button> <button type=\"button\" class=\"btn primary svelte-17jdxoj\">Prepare Dataset</button></div> <!></div></section> <section class=\"panel svelte-17jdxoj\" aria-label=\"Plan new distillation job\"><h3 class=\"svelte-17jdxoj\">Plan New Distillation Job</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Base model <input list=\"md-plan-models\" class=\"svelte-17jdxoj\"/></label> <datalist id=\"md-plan-models\"></datalist> <label class=\"svelte-17jdxoj\">Recipe <select class=\"svelte-17jdxoj\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class=\"svelte-17jdxoj\">SFT JSONL path <input class=\"svelte-17jdxoj\"/></label> <!> <label class=\"svelte-17jdxoj\">Output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Export &amp; quantize GGUF after training</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn primary svelte-17jdxoj\">Plan Job</button></div></div></section></div>"), lg = {
	hash: "svelte-17jdxoj",
	code: ".two-col.svelte-17jdxoj {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-17jdxoj {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-17jdxoj h3:where(.svelte-17jdxoj) {font-size:1rem;margin:0;}.form.svelte-17jdxoj {display:grid;gap:10px;}.field-row.svelte-17jdxoj {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}.form.svelte-17jdxoj label:where(.svelte-17jdxoj) {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.form.svelte-17jdxoj label.chk:where(.svelte-17jdxoj) {align-items:center;display:flex;gap:8px;}input.svelte-17jdxoj,\n  select.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-17jdxoj:focus-visible,\n  select.svelte-17jdxoj:focus-visible,\n  .btn.svelte-17jdxoj:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-17jdxoj {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-17jdxoj {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-17jdxoj:disabled {cursor:not-allowed;opacity:0.5;}.inspect-grid.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(2, minmax(0, 1fr));margin:2px 0 0;padding:10px 12px;}.inspect-grid.svelte-17jdxoj dt:where(.svelte-17jdxoj) {color:var(--md-muted);font-size:0.78rem;}.inspect-grid.svelte-17jdxoj dd:where(.svelte-17jdxoj) {font-size:0.85rem;font-weight:600;margin:2px 0 0;}.span-2.svelte-17jdxoj {grid-column:1 / -1;}.warn-text.svelte-17jdxoj {color:var(--md-warn);}"
};
rc(["click"]);
// src/components/ProfilePicker.svelte
var ug = /* @__PURE__ */ n("<span class=\"pill good svelte-wuhoor\">Recommended</span>"), dg = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Custom</span>"), fg = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Edited</span>"), pg = /* @__PURE__ */ n("<span class=\"pill warn svelte-wuhoor\">Unsaved</span>"), mg = /* @__PURE__ */ n("<span class=\"card-hw svelte-wuhoor\"> </span>"), hg = /* @__PURE__ */ n("<button type=\"button\" role=\"radio\"><div class=\"card-top svelte-wuhoor\"><span class=\"card-label svelte-wuhoor\"> </span> <div class=\"badges svelte-wuhoor\"><!> <!> <!></div></div> <!> <span class=\"card-summary svelte-wuhoor\"> </span></button>"), gg = /* @__PURE__ */ n("<div class=\"picker svelte-wuhoor\"><div class=\"picker-hdr svelte-wuhoor\"><span class=\"picker-title svelte-wuhoor\">Hardware Profile</span> <span class=\"picker-hint svelte-wuhoor\"> </span></div> <div class=\"grid svelte-wuhoor\" role=\"radiogroup\" aria-label=\"Hardware training profile\" tabindex=\"-1\"></div></div>"), _g = {
	hash: "svelte-wuhoor",
	code: ".picker.svelte-wuhoor {display:grid;gap:8px;}.picker-hdr.svelte-wuhoor {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.picker-title.svelte-wuhoor {color:var(--md-fg);font-size:0.85rem;font-weight:600;}.picker-hint.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.grid.svelte-wuhoor {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));}.card.svelte-wuhoor {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);cursor:pointer;display:grid;font:inherit;gap:4px;padding:10px 12px;text-align:left;}.card.selected.svelte-wuhoor {background:var(--md-panel-strong);border-color:var(--md-accent);}.card.svelte-wuhoor:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.card-top.svelte-wuhoor {align-items:center;display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;}.card-label.svelte-wuhoor {font-size:0.9rem;font-weight:600;}.badges.svelte-wuhoor {display:flex;flex-wrap:wrap;gap:4px;}.card-hw.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.card-summary.svelte-wuhoor {color:var(--md-fg);font-size:0.78rem;margin-top:2px;}.pill.svelte-wuhoor {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:1px 8px;}.pill.good.svelte-wuhoor {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-wuhoor {border-color:var(--md-warn);color:var(--md-warn);}"
};
rc(["keydown", "click"]);
// src/components/DistillWizardTab.svelte
var e_ = /* @__PURE__ */ n("<div class=\"subtabs svelte-1hxpfyd\" role=\"tablist\" aria-label=\"Distillation and data tools\"><button type=\"button\" role=\"tab\">One-Shot Distill</button> <button type=\"button\" role=\"tab\">Capture Hygiene</button> <button type=\"button\" role=\"tab\">Dataset Ingest</button> <button type=\"button\" role=\"tab\">Manual Prepare &amp; Plan</button></div>"), t_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button>"), n_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\">Save as New Profile…</button> <!>", 1), r_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-1hxpfyd\"> </button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Keep</button>", 1), i_ = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><!> <!></div>"), a_ = /* @__PURE__ */ n("<div class=\"subcard svelte-1hxpfyd\" aria-label=\"Save hardware profile\"><div class=\"panel-hdr svelte-1hxpfyd\"><h4 class=\"svelte-1hxpfyd\">Save Hardware Profile</h4> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Cancel</button></div> <p class=\"muted svelte-1hxpfyd\">Saves the current parameters to <code>profiles.json</code> (shared by CLI <code>--profile</code> and Web UI).</p> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Profile ID (lowercase, digits, - or _) <input placeholder=\"rtx4090-8b\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Display name <input placeholder=\"RTX 4090 8B Nightly\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Hardware note (optional) <input placeholder=\"24 GiB CUDA workstation\" class=\"svelte-1hxpfyd\"/></label></div> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Save Profile</button></div></div>"), o_ = /* @__PURE__ */ n("<div class=\"inline-warn svelte-1hxpfyd\" role=\"status\">Apple Silicon MLX currently supports <code>sft-lora</code> only — select <strong>Apple Silicon (MLX)</strong> or switch recipe to <code>sft-lora</code> before\n          launching training.</div>"), s_ = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-1hxpfyd\"> </button>"), c_ = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected capture files\"><span class=\"chip-label svelte-1hxpfyd\">Detected:</span> <!></div>"), l_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\">Reset to profile defaults</button>"), u_ = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button> <!></div>"), d_ = /* @__PURE__ */ n("<option></option>"), f_ = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Benchmark tasks JSONL path (optional, defaults to fleet_sql_tasks.jsonl) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), p_ = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), m_ = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected task suites\"><span class=\"chip-label svelte-1hxpfyd\">Detected suites:</span> <!></div>"), h_ = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Base evaluation report JSON <input placeholder=\"staging/eval-base.json\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Evaluation tasks JSONL <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-1hxpfyd\"/></label></div>"), g_ = /* @__PURE__ */ n("<label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Auto-serve candidate GGUF for Go/No-Go gate &amp; automatic slot promotion</span></label> <!>", 1), __ = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Work directory <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Base model <input list=\"md-distill-models\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Recipe <select class=\"svelte-1hxpfyd\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label></div> <datalist id=\"md-distill-models\"></datalist> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Verification mode <select class=\"svelte-1hxpfyd\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <label class=\"svelte-1hxpfyd\">Secret policy <select class=\"svelte-1hxpfyd\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label> <label class=\"svelte-1hxpfyd\">Min verified examples (yield gate) <input type=\"number\" min=\"1\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\"> <input type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-1hxpfyd\"/></label></div> <!> <!> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Export &amp; quantize GGUF after training</span></label> <!>", 1), e1 = /* @__PURE__ */ n("<section class=\"panel svelte-1hxpfyd\" aria-label=\"Distillation preview or launch report\"><div class=\"panel-hdr svelte-1hxpfyd\"><div class=\"title-row svelte-1hxpfyd\"><h3 class=\"svelte-1hxpfyd\">Distill Result</h3> <span> </span></div> <span class=\"muted svelte-1hxpfyd\">Recipe: <code> </code></span></div> <p class=\"muted svelte-1hxpfyd\"> </p> <dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Kept SFT Examples</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Kept DPO Pairs</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Recovered Drafts</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Blocked Eval Leaks</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Redacted / Dropped Secrets</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Capture Lines Read</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div></dl></section>"), t1 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected capture files for hygiene\"><span class=\"chip-label svelte-1hxpfyd\">Detected:</span> <!></div>"), n1 = /* @__PURE__ */ n("<div class=\"span-2 svelte-1hxpfyd\"><dt class=\"svelte-1hxpfyd\">Timestamp Range</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div>"), r1 = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Valid / Total Lines</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Synthesized / Multi-Draft</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Turns With Secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-1hxpfyd\">File Size</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <!></dl>"), i1 = /* @__PURE__ */ n("<div class=\"subcard svelte-1hxpfyd\" aria-label=\"Capture prune result\"><div class=\"panel-hdr svelte-1hxpfyd\"><h4 class=\"svelte-1hxpfyd\">Prune Summary</h4> <span> </span></div> <dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Before → Kept</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Removed (Age)</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Removed (Secrets)</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div></dl></div>"), a1 = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Kept Train / Val</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Redacted / Dropped</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Skipped Invalid</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div class=\"span-2 svelte-1hxpfyd\"><dt class=\"svelte-1hxpfyd\">train_sft.jsonl SHA-256</dt> <dd class=\"svelte-1hxpfyd\"><code> </code></dd></div></dl>"), o1 = /* @__PURE__ */ n("<div class=\"stack svelte-1hxpfyd\"><!> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"One-shot distillation wizard\"><h3 class=\"svelte-1hxpfyd\"> </h3> <p class=\"muted svelte-1hxpfyd\"><!></p> <!> <!> <!> <!> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Capture JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1hxpfyd\"></textarea></label> <!> <!> <!> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\">Dry-Run Yield Preview</button> <button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Start Distillation</button></div></div></section> <!></div> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"Capture inspection and retention pruning\"><h3 class=\"svelte-1hxpfyd\">Capture Inspection &amp; Pruning</h3> <p class=\"muted svelte-1hxpfyd\">Inspect MoA capture logs for secret hits and draft density, then atomically prune old or\n        secret-bearing turns (always preview with Dry-Run first).</p> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1hxpfyd\"/></label> <!> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Max age in days (optional) <input type=\"number\" min=\"1\" placeholder=\"30\" class=\"svelte-1hxpfyd\"/></label></div> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Drop turns matching credential/secret patterns</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Also treat email addresses as sensitive</span></label> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\">Inspect File</button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Preview Prune (Dry-Run)</button> <button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Apply Prune</button></div></div> <!> <!></section></div> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"Ingest consented dataset\"><h3 class=\"svelte-1hxpfyd\">Ingest Consented External Dataset</h3> <p class=\"muted svelte-1hxpfyd\">Normalize consented <code>chat</code>, <code>tools</code>, <code>completions</code>, or <code>text</code> JSONL files into secret-scrubbed <code>train_sft.jsonl</code> with split\n        SHA-256 provenance.</p> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Input JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/consented-chat.jsonl\" class=\"svelte-1hxpfyd\"></textarea></label> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Output directory <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Input format <select class=\"svelte-1hxpfyd\"><option>auto (detect per line)</option><option>chat (messages[])</option><option>tools (messages[] + tools[])</option><option>completions (prompt + completion)</option><option>text (raw document)</option></select></label> <label class=\"svelte-1hxpfyd\">Secret policy <select class=\"svelte-1hxpfyd\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Validation JSONL path (optional) <input placeholder=\"/path/to/val.jsonl\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Test JSONL path (optional, hashed only) <input placeholder=\"/path/to/test.jsonl\" class=\"svelte-1hxpfyd\"/></label></div> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Also scrub or drop email addresses</span></label> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Ingest Dataset</button></div></div> <!></section></div> <div><!></div></div>"), s1 = {
	hash: "svelte-1hxpfyd",
	code: ".stack.svelte-1hxpfyd {display:grid;gap:14px;}.subtabs.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.subtab.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.subtab.active.svelte-1hxpfyd {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.panel.svelte-1hxpfyd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}.panel.svelte-1hxpfyd h3:where(.svelte-1hxpfyd),\n  .subcard.svelte-1hxpfyd h4:where(.svelte-1hxpfyd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1hxpfyd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1hxpfyd {display:grid;gap:10px;}.field-row.svelte-1hxpfyd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hxpfyd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}input.svelte-1hxpfyd,\n  select.svelte-1hxpfyd,\n  textarea.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}textarea.svelte-1hxpfyd {resize:vertical;}input.svelte-1hxpfyd:focus-visible,\n  select.svelte-1hxpfyd:focus-visible,\n  textarea.svelte-1hxpfyd:focus-visible,\n  .btn.svelte-1hxpfyd:focus-visible,\n  .subtab.svelte-1hxpfyd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hxpfyd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-1hxpfyd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hxpfyd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hxpfyd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1hxpfyd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.subcard.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.metric-grid.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1hxpfyd dt:where(.svelte-1hxpfyd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1hxpfyd dd:where(.svelte-1hxpfyd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-1hxpfyd {grid-column:1 / -1;}.warn-text.svelte-1hxpfyd {color:var(--md-warn);}.inline-warn.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-warn);border-radius:var(--md-radius);color:var(--md-warn);font-size:0.85rem;padding:8px 12px;}.customize-row.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.chip-bar.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-1hxpfyd {color:var(--md-muted);font-size:0.78rem;}.chip.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}.chip.svelte-1hxpfyd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
rc(["click"]);
// src/components/EvaluateGateTab.svelte
var c1 = /* @__PURE__ */ n("<span class=\"chip-pair svelte-91ll7b\"><code> </code> <button type=\"button\" class=\"chip svelte-91ll7b\">Base</button> <button type=\"button\" class=\"chip svelte-91ll7b\">Tuned</button></span>"), l1 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-91ll7b\" aria-label=\"Detected evaluation reports\"><span class=\"chip-label svelte-91ll7b\">Detected reports:</span> <!></div>"), u1 = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-91ll7b\"> </button>"), d1 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-91ll7b\" aria-label=\"Detected benchmark task suites\"><span class=\"chip-label svelte-91ll7b\">Detected suites:</span> <!></div>"), f1 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-91ll7b\">Use as Base</button> <button type=\"button\" class=\"btn svelte-91ll7b\">Use as Tuned</button>", 1), p1 = /* @__PURE__ */ n("<span class=\"muted svelte-91ll7b\"> </span>"), m1 = /* @__PURE__ */ n("<div class=\"seg win svelte-91ll7b\"></div>"), h1 = /* @__PURE__ */ n("<div class=\"seg tie svelte-91ll7b\"></div>"), g1 = /* @__PURE__ */ n("<div class=\"seg loss svelte-91ll7b\"></div>"), _1 = /* @__PURE__ */ n("<div class=\"wlt-box svelte-91ll7b\"><div class=\"panel-hdr svelte-91ll7b\"><span class=\"k svelte-91ll7b\">Paired Eval Win / Loss / Tie</span> <span class=\"muted svelte-91ll7b\"> </span></div> <div class=\"wlt-bar svelte-91ll7b\"><!> <!> <!></div></div>"), e0 = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><span> </span></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"><!></td></tr>"), t0 = /* @__PURE__ */ n("<div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Slice</th><th class=\"svelte-91ll7b\">Status</th><th class=\"svelte-91ll7b\">Count</th><th class=\"svelte-91ll7b\">Strict Pass Δ</th><th class=\"svelte-91ll7b\">Reasoning Δ</th><th class=\"svelte-91ll7b\">Grounding Δ</th><th class=\"svelte-91ll7b\">W / L / T</th></tr></thead><tbody></tbody></table></div>"), n0 = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Comparison verdict\"><div class=\"panel-hdr svelte-91ll7b\"><div class=\"title-row svelte-91ll7b\"><h3 class=\"svelte-91ll7b\">Gate Verdict</h3> <span> </span></div> <!></div> <div class=\"gate-pills svelte-91ll7b\" aria-label=\"Individual gate checks\"><span> </span> <span> </span> <span> </span> <span> </span> <span> </span></div> <dl class=\"delta-grid svelte-91ll7b\"><div><dt class=\"svelte-91ll7b\">Eval Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Reasoning Δ (/60)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Style Δ (/40)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Control Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Grounding Violation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Router Escalation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div></dl> <!> <!></section>"), r0 = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td></tr>"), i0 = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Live grading summary\"><h3 class=\"svelte-91ll7b\">Live Grade Summary</h3> <div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Split</th><th class=\"svelte-91ll7b\">Tasks</th><th class=\"svelte-91ll7b\">Strict Pass</th><th class=\"svelte-91ll7b\">Mean Score</th><th class=\"svelte-91ll7b\">Reasoning /60</th><th class=\"svelte-91ll7b\">Style /40</th><th class=\"svelte-91ll7b\">Grounding</th><th class=\"svelte-91ll7b\">Latency p50 / p95</th></tr></thead><tbody></tbody></table></div></section>"), a0 = /* @__PURE__ */ n("<div class=\"stack svelte-91ll7b\"><div class=\"two-col svelte-91ll7b\"><section class=\"panel svelte-91ll7b\" aria-label=\"Go/No-Go report comparison\"><h3 class=\"svelte-91ll7b\">Go/No-Go Gate Comparison</h3> <p class=\"muted svelte-91ll7b\">Compare Base vs. Tuned evaluation JSON reports against pre-registered reasoning, strict\n        pass, control non-regression, grounding, and per-slice gates.</p> <div class=\"form svelte-91ll7b\"><label class=\"svelte-91ll7b\">Base report JSON path <input placeholder=\"staging/eval-base.json\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Tuned report JSON path <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-91ll7b\"/></label> <!> <label class=\"svelte-91ll7b\">Min slice count (optional, default 6) <input type=\"number\" min=\"1\" placeholder=\"6\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Compare Reports</button></div></div></section> <section class=\"panel svelte-91ll7b\" aria-label=\"Live endpoint grader\"><h3 class=\"svelte-91ll7b\">Live Endpoint Grader</h3> <p class=\"muted svelte-91ll7b\">Grade any local OpenAI-compatible <code>/v1</code> endpoint on benchmark splits and save a\n        reproducible evaluation report.</p> <div class=\"form svelte-91ll7b\"><div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Endpoint base URL <input type=\"url\" placeholder=\"http://127.0.0.1:9337/v1\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Model ID <input placeholder=\"Qwen3-4B-Q4_K_M\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Benchmark tasks JSONL path <input class=\"svelte-91ll7b\"/></label> <!> <div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Output report JSON path <input class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Splits <input placeholder=\"eval,control\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Local GGUF path (optional, binds model SHA-256) <input placeholder=\"staging/export/model-Q4_K_M.gguf\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Run Live Grade</button> <!></div></div></section></div> <!> <!></div>"), o0 = {
	hash: "svelte-91ll7b",
	code: ".stack.svelte-91ll7b {display:grid;gap:14px;}.two-col.svelte-91ll7b {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-91ll7b {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-91ll7b {align-items:center;display:flex;gap:10px;}.panel.svelte-91ll7b h3:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-91ll7b {color:var(--md-muted);font-size:0.85rem;margin:0;}.k.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.form.svelte-91ll7b {display:grid;gap:10px;}.field-row.svelte-91ll7b {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}label.svelte-91ll7b {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-91ll7b:focus-visible,\n  .btn.svelte-91ll7b:focus-visible,\n  .chip.svelte-91ll7b:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.chip-bar.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;}.chip-pair.svelte-91ll7b {align-items:center;background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:inline-flex;font-size:0.78rem;gap:6px;padding:2px 6px 2px 10px;}.chip.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:2px 9px;}.row-actions.svelte-91ll7b,\n  .gate-pills.svelte-91ll7b {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-91ll7b:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-91ll7b {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-91ll7b {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-91ll7b {border-color:var(--md-bad);color:var(--md-bad);}.delta-grid.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px 14px;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));margin:0;padding:12px;}.delta-grid.svelte-91ll7b dt:where(.svelte-91ll7b) {color:var(--md-muted);font-size:0.78rem;}.delta-grid.svelte-91ll7b dd:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:2px 0 0;}.wlt-box.svelte-91ll7b {display:grid;gap:6px;}.wlt-bar.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:flex;height:10px;overflow:hidden;}.seg.win.svelte-91ll7b {background:var(--md-good);}.seg.tie.svelte-91ll7b {background:var(--md-border);}.seg.loss.svelte-91ll7b {background:var(--md-bad);}.table-wrap.svelte-91ll7b {overflow-x:auto;}table.svelte-91ll7b {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-91ll7b,\n  td.svelte-91ll7b {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;}th.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}"
};
rc(["click"]);
// src/components/LossSparkline.svelte
var s0 = /* @__PURE__ */ n("<div class=\"spark-wrap svelte-1p7ogni\"><div class=\"spark-meta svelte-1p7ogni\"><span class=\"k svelte-1p7ogni\"> </span> <span class=\"nums svelte-1p7ogni\"> <strong class=\"svelte-1p7ogni\"> </strong> </span></div> <svg class=\"spark svelte-1p7ogni\" preserveAspectRatio=\"none\" role=\"img\"><polyline fill=\"none\" stroke=\"var(--md-accent)\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\"></polyline></svg></div>"), c0 = {
	hash: "svelte-1p7ogni",
	code: ".spark-wrap.svelte-1p7ogni {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:6px;padding:10px 12px;}.spark-meta.svelte-1p7ogni {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.k.svelte-1p7ogni {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.nums.svelte-1p7ogni {color:var(--md-muted);font-size:0.85rem;}.nums.svelte-1p7ogni strong:where(.svelte-1p7ogni) {color:var(--md-fg);font-weight:600;}.spark.svelte-1p7ogni {display:block;height:56px;width:100%;}"
}, 
// src/components/JobsTab.svelte
l0 = (e, t = f, n = f) => {
	var r = m0(), i = la(r), a = (e) => {
		var r = u0(), i = R(r);
		Q(i, "aria-valuemin", 0), Q(i, "aria-valuemax", 100);
		var a = z(i), o = B(i, 2), s = R(o), c = B(s), l = (e) => {
			var n = sf();
			V(() => q(n, `(${t().progress.completed ?? ""}/${t().progress.total ?? ""})`)), K(e, n);
		};
		J(c, (e) => {
			t().progress?.completed != null && t().progress?.total != null && e(l);
		}), N(o), N(r), V(() => {
			Q(i, "aria-label", `${t().id ?? ""} progress`), Q(i, "aria-valuenow", n()), gp(a, `width: ${n() ?? ""}%`), q(s, `${t().progress?.stage ?? ""} ${n() ?? ""}% `);
		}), K(e, r);
	}, o = (e) => {
		var n = d0(), r = z(n, !0);
		V(() => q(r, t().progress.stage)), K(e, n);
	}, s = (e) => {
		K(e, f0());
	};
	J(i, (e) => {
		n() === null ? t().progress?.stage ? e(o, 1) : e(s, -1) : e(a);
	});
	var c = B(i, 2), l = (e) => {
		var n = p0(), r = R(n), i = (e) => {
			var n = sf();
			V((e) => q(n, `loss ${e ?? ""}`), [() => t().progress.loss.toFixed(4)]), K(e, n);
		};
		J(r, (e) => {
			t().progress?.loss != null && e(i);
		});
		var a = B(r, 2), o = (e) => {
			K(e, sf("·"));
		};
		J(a, (e) => {
			t().progress?.loss != null && t().progress?.message && e(o);
		});
		var s = B(a, 2), c = (e) => {
			var n = sf();
			V(() => q(n, t().progress.message)), K(e, n);
		};
		J(s, (e) => {
			t().progress?.message && e(c);
		}), N(n), K(e, n);
	};
	J(c, (e) => {
		(t().progress?.loss != null || t().progress?.message) && e(l);
	}), K(e, r);
}, u0 = /* @__PURE__ */ n("<div class=\"prog svelte-66ywof\"><div class=\"bar svelte-66ywof\" role=\"progressbar\"><div class=\"fill svelte-66ywof\"></div></div> <span> <!></span></div>"), d0 = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\"> </span>"), f0 = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\">—</span>"), p0 = /* @__PURE__ */ n("<div class=\"muted svelte-66ywof\"><!> <!> <!></div>"), m0 = /* @__PURE__ */ n("<!> <!>", 1), h0 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">Loading distillation jobs…</p>"), g0 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">No distillation jobs yet. Use <strong>Distill &amp; Data</strong> or run <code>mesh-distill distill</code>.</p>"), _0 = /* @__PURE__ */ n("<div class=\"detail svelte-66ywof\"> </div>"), ev = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-66ywof\"> </button>"), tv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\"> </button>"), nv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-66ywof\"> </button> <button type=\"button\" class=\"btn svelte-66ywof\">Keep</button>", 1), rv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\">Delete</button>"), iv = /* @__PURE__ */ n("<tr><td class=\"svelte-66ywof\"><button type=\"button\" class=\"link svelte-66ywof\"> </button> <!> <!></td><td class=\"svelte-66ywof\"><div> </div> <div class=\"muted svelte-66ywof\"> </div></td><td class=\"svelte-66ywof\"><span> </span></td><td class=\"svelte-66ywof\"><!></td><td class=\"row-actions svelte-66ywof\"><!> <!> <!> <button type=\"button\" class=\"btn svelte-66ywof\"> </button> <!></td></tr>"), av = /* @__PURE__ */ n("<div class=\"table-wrap svelte-66ywof\"><table class=\"svelte-66ywof\"><thead><tr><th class=\"svelte-66ywof\">Job</th><th class=\"svelte-66ywof\">Model &amp; Recipe</th><th class=\"svelte-66ywof\">Phase</th><th class=\"svelte-66ywof\">Progress</th><th class=\"svelte-66ywof\">Actions</th></tr></thead><tbody></tbody></table></div>"), ov = /* @__PURE__ */ n("· GGUF: <code> </code>", 1), sv = /* @__PURE__ */ n("<li> </li>"), cv = /* @__PURE__ */ n("<li class=\"step current svelte-66ywof\"> </li>"), lv = /* @__PURE__ */ n("<div class=\"subcard svelte-66ywof\"><h4 class=\"svelte-66ywof\">Promote Job with Go/No-Go Reports</h4> <p class=\"muted svelte-66ywof\">Provide Base and Tuned evaluation report JSON paths to run Go/No-Go verification and\n          atomically promote this job's exported GGUF into the active slot.</p> <div class=\"inline-form svelte-66ywof\"><label class=\"svelte-66ywof\">Base report JSON (optional) <input placeholder=\"staging/eval-base.json\" class=\"svelte-66ywof\"/></label> <label class=\"svelte-66ywof\">Tuned report JSON (optional) <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-66ywof\"/></label> <label class=\"svelte-66ywof\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-66ywof\"/></label></div> <div class=\"row-actions svelte-66ywof\"><button type=\"button\" class=\"btn primary svelte-66ywof\">Verify &amp; Promote Job</button></div></div>"), uv = /* @__PURE__ */ n("· Gate: <strong> </strong>", 1), dv = /* @__PURE__ */ n("<li class=\"svelte-66ywof\"><span> </span> <strong> </strong> <span class=\"muted svelte-66ywof\"> </span></li>"), fv = /* @__PURE__ */ n("<p class=\"err-line svelte-66ywof\"> </p>"), pv = /* @__PURE__ */ n("<div class=\"err-list svelte-66ywof\"></div>"), mv = /* @__PURE__ */ n("<div class=\"subcard svelte-66ywof\" aria-label=\"Bundle verification result\"><div class=\"panel-hdr svelte-66ywof\"><h4 class=\"svelte-66ywof\">Bundle Integrity</h4> <span> </span></div> <p class=\"muted svelte-66ywof\">Manifest: <code> </code> <!></p> <ul class=\"checks svelte-66ywof\"></ul> <!></div>"), hv = /* @__PURE__ */ n("<pre class=\"logs svelte-66ywof\"> </pre>"), gv = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\"> </p>"), _v = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">No worker log lines recorded yet.</p>"), ey = /* @__PURE__ */ n("<h4 class=\"svelte-66ywof\">Eval Server Log</h4> <pre class=\"logs svelte-66ywof\"> </pre>", 1), ty = /* @__PURE__ */ n("<section class=\"panel svelte-66ywof\"><div class=\"panel-hdr svelte-66ywof\"><div><h3 class=\"svelte-66ywof\"> </h3> <p class=\"muted svelte-66ywof\">Output: <code> </code> <!></p></div> <div class=\"row-actions svelte-66ywof\"><button type=\"button\" class=\"btn svelte-66ywof\">Verify Bundle</button> <!> <button type=\"button\" class=\"btn svelte-66ywof\">Close</button></div></div> <ol class=\"stepper svelte-66ywof\" aria-label=\"Job lifecycle stages\"><!> <!></ol> <!> <!> <!> <div class=\"log-controls svelte-66ywof\"><label class=\"filter-label svelte-66ywof\">Filter logs <input type=\"search\" placeholder=\"Search worker or eval logs…\" class=\"svelte-66ywof\"/></label> <label class=\"tail-label svelte-66ywof\">Tail lines <select class=\"svelte-66ywof\"><option>80 lines</option><option>200 lines</option><option>500 lines</option></select></label></div> <!> <!></section>"), ny = /* @__PURE__ */ n("<section class=\"panel svelte-66ywof\" aria-label=\"Distillation jobs\"><!></section> <!>", 1), ry = {
	hash: "svelte-66ywof",
	code: ".panel.svelte-66ywof {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-66ywof {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel-hdr.svelte-66ywof h3:where(.svelte-66ywof),\n  .panel.svelte-66ywof h4:where(.svelte-66ywof) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-66ywof,\n  .detail.svelte-66ywof {color:var(--md-muted);font-size:0.85rem;margin:0;}.detail.svelte-66ywof {font-size:0.78rem;margin-top:2px;}.table-wrap.svelte-66ywof {overflow-x:auto;}table.svelte-66ywof {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-66ywof,\n  td.svelte-66ywof {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;vertical-align:top;}th.svelte-66ywof {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}tr.selected.svelte-66ywof {background:var(--md-panel);}.link.svelte-66ywof {background:none;border:none;border-radius:var(--md-radius);color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.link.svelte-66ywof:focus-visible,\n  .btn.svelte-66ywof:focus-visible,\n  input.svelte-66ywof:focus-visible,\n  select.svelte-66ywof:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-66ywof:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-66ywof {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-66ywof {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.prog.svelte-66ywof {display:grid;font-size:0.78rem;gap:4px;min-width:140px;}.bar.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-66ywof {background:var(--md-accent);height:100%;}.row-actions.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;}.stepper.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;}.step.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.step.done.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.step.current.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.subcard.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.inline-form.svelte-66ywof {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));}.log-controls.svelte-66ywof {display:flex;flex-wrap:wrap;gap:10px;}.filter-label.svelte-66ywof {flex:1;min-width:220px;}.tail-label.svelte-66ywof {min-width:130px;}label.svelte-66ywof {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-66ywof,\n  select.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}.checks.svelte-66ywof {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.checks.svelte-66ywof li:where(.svelte-66ywof) {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:8px;}.err-list.svelte-66ywof {display:grid;gap:4px;}.err-line.svelte-66ywof {color:var(--md-bad);font-size:0.85rem;margin:0;}.logs.svelte-66ywof {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;max-height:280px;overflow:auto;padding:10px 12px;white-space:pre-wrap;}"
};
rc(["click", "change"]);
// src/components/ModelSlotTab.svelte
var iy = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\"><code> </code></p>"), ay = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hqtlak\">Rollback to Previous</button>"), oy = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Present</span>"), sy = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Missing on Disk</span>"), cy = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Verified</span>"), ly = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Digest Mismatch</span>"), uy = /* @__PURE__ */ n("<span class=\"pill svelte-1hqtlak\">Unchecked</span>"), dy = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">(file not on disk)</span>"), fy = /* @__PURE__ */ n("<code> </code> <!>", 1), py = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">None recorded</span>"), my = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Active GGUF</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Size</dt> <dd class=\"svelte-1hqtlak\"> </dd> <dt class=\"svelte-1hqtlak\">SHA-256</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Rollback Target</dt> <dd class=\"svelte-1hqtlak\"><!></dd></dl>"), hy = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\">No promoted model in <code> </code> yet. Promote a verified\n        job that passes the Go/No-Go gate to activate it here.</p>"), gy = /* @__PURE__ */ n("<option></option>"), _y = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Fused SafeTensors</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">BF16 GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">Quantized GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd></dl> <pre class=\"cmd svelte-1hqtlak\"> </pre>", 1), e2 = /* @__PURE__ */ n("<div class=\"stack svelte-1hqtlak\"><section class=\"panel svelte-1hqtlak\" aria-label=\"Promoted model slot\"><div class=\"panel-hdr svelte-1hqtlak\"><div><h3 class=\"svelte-1hqtlak\">Promoted Model Slot</h3> <!></div> <!></div> <!></section> <section class=\"panel svelte-1hqtlak\" aria-label=\"GGUF export plan preview\"><h3 class=\"svelte-1hqtlak\">GGUF Export Plan Preview</h3> <p class=\"muted svelte-1hqtlak\">Inspect the exact SafeTensors → BF16 GGUF → quantized GGUF paths and commands without\n      modifying disk.</p> <div class=\"field-row svelte-1hqtlak\"><label class=\"svelte-1hqtlak\">Base model <input list=\"md-slot-models\" class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Adapter directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Work directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Quant type <input list=\"md-quant-types\" placeholder=\"Q4_K_M\" class=\"svelte-1hqtlak\"/></label></div> <datalist id=\"md-slot-models\"></datalist> <datalist id=\"md-quant-types\"></datalist> <div class=\"row-actions svelte-1hqtlak\"><button type=\"button\" class=\"btn primary svelte-1hqtlak\">Preview Export Plan</button></div> <!></section></div>"), t2 = {
	hash: "svelte-1hqtlak",
	code: ".stack.svelte-1hqtlak {display:grid;gap:14px;}.panel.svelte-1hqtlak {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hqtlak {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel.svelte-1hqtlak h3:where(.svelte-1hqtlak) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-1hqtlak {color:var(--md-muted);font-size:0.85rem;margin:0;}.kv.svelte-1hqtlak {display:grid;gap:10px 16px;grid-template-columns:minmax(130px, auto) 1fr;margin:0;}.kv.svelte-1hqtlak dt:where(.svelte-1hqtlak) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1hqtlak dd:where(.svelte-1hqtlak) {font-size:0.9rem;margin:0;word-break:break-all;}.inline-meta.svelte-1hqtlak,\n  .row-actions.svelte-1hqtlak {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.field-row.svelte-1hqtlak {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hqtlak {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hqtlak:focus-visible,\n  .btn.svelte-1hqtlak:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hqtlak {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hqtlak:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hqtlak {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hqtlak {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-1hqtlak {border-color:var(--md-bad);color:var(--md-bad);}.cmd.svelte-1hqtlak {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;white-space:pre-wrap;}"
};
rc(["click"]);
// src/components/SetupChecklist.svelte
var n2 = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\">Enable idle-GPU inference observation</strong> <p class=\"svelte-jm17rt\">In <code>~/.mesh-llm/config.toml</code>, add or update <code></code> under your existing <code>[[plugin]]</code> entry for <code> </code> (or add the full stanza below if none exists), then restart:</p> <pre class=\"snippet svelte-jm17rt\"> </pre></div> <div class=\"btn-group svelte-jm17rt\"><button type=\"button\" class=\"btn svelte-jm17rt\">Copy Line</button> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Stanza</button></div></div>"), r2 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-jm17rt\"> </button>"), i2 = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\">Install isolated Python training worker</strong> <p class=\"svelte-jm17rt\">Missing packages: <code> </code>.\n              Bootstrap the managed worker venv with:</p> <pre class=\"snippet svelte-jm17rt\"></pre></div> <div class=\"btn-group svelte-jm17rt\"><!> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Command</button></div></div>"), a2 = /* @__PURE__ */ n("<section class=\"checklist svelte-jm17rt\" aria-label=\"Setup checklist\"><div class=\"checklist-hdr svelte-jm17rt\"><h3 class=\"svelte-jm17rt\">Setup Checklist</h3> <span class=\"sub svelte-jm17rt\">Complete these items before starting local GPU training.</span></div> <div class=\"items svelte-jm17rt\"><!> <!></div></section>"), o2 = {
	hash: "svelte-jm17rt",
	code: ".checklist.svelte-jm17rt {background:var(--md-panel-strong);border:1px solid var(--md-warn);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.checklist-hdr.svelte-jm17rt {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px 12px;}.checklist-hdr.svelte-jm17rt h3:where(.svelte-jm17rt) {color:var(--md-warn);font-size:1rem;font-weight:600;margin:0;}.sub.svelte-jm17rt {color:var(--md-muted);font-size:0.85rem;}.items.svelte-jm17rt {display:grid;gap:12px;}.item.svelte-jm17rt {align-items:flex-start;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-top:12px;}.item-body.svelte-jm17rt {display:grid;flex:1;gap:6px;min-width:240px;}.item-body.svelte-jm17rt strong:where(.svelte-jm17rt) {font-size:0.9rem;}.item-body.svelte-jm17rt p:where(.svelte-jm17rt) {color:var(--md-muted);font-size:0.85rem;margin:0;}.snippet.svelte-jm17rt {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;}.btn-group.svelte-jm17rt {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-jm17rt {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-jm17rt {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-jm17rt:disabled {cursor:not-allowed;opacity:0.5;}.btn.svelte-jm17rt:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
rc(["click"]);
// src/components/StatusCards.svelte
var s2 = /* @__PURE__ */ n("<span> </span>"), c2 = /* @__PURE__ */ n("· Job: <code class=\"svelte-197eovd\"> </code>", 1), l2 = /* @__PURE__ */ n(" <!>", 1), u2 = /* @__PURE__ */ n(" <!> <!> <!> <!>", 1), d2 = /* @__PURE__ */ n("<!> <!>", 1), f2 = /* @__PURE__ */ n("<section class=\"stats svelte-197eovd\" aria-label=\"System overview\"><div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Supervisor</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Compute &amp; Storage</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Toolchain &amp; Worker</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div></section>"), p2 = {
	hash: "svelte-197eovd",
	code: ".stats.svelte-197eovd {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.stat.svelte-197eovd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-197eovd {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.v.svelte-197eovd {font-size:1rem;font-weight:600;}.hint.svelte-197eovd {color:var(--md-muted);font-size:0.85rem;line-height:1.4;}code.svelte-197eovd {color:var(--md-fg);font-size:0.85rem;}.pill.svelte-197eovd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-197eovd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-197eovd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-197eovd {border-color:var(--md-bad);color:var(--md-bad);}"
}, 
// src/DistillPage.svelte
m2 = /* @__PURE__ */ n("<span class=\"ver svelte-1qah6rb\"> </span>"), h2 = /* @__PURE__ */ n("<button type=\"button\">Evaluate &amp; Gate</button>"), g2 = /* @__PURE__ */ n("<button type=\"button\">Model Slot</button>"), _2 = /* @__PURE__ */ n("<span> </span>"), e4 = /* @__PURE__ */ n("<div><div class=\"alert-body svelte-1qah6rb\"><strong> </strong> <!></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Dismiss</button></div>"), t4 = /* @__PURE__ */ n("<code class=\"slot-strip-name svelte-1qah6rb\"> </code> <span> </span>", 1), n4 = /* @__PURE__ */ n("<span class=\"slot-strip-empty svelte-1qah6rb\">No promoted model yet</span>"), r4 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1qah6rb\">Rollback</button>"), i4 = /* @__PURE__ */ n("<section class=\"slot-strip svelte-1qah6rb\" aria-label=\"Promoted model slot summary\"><div class=\"slot-strip-info svelte-1qah6rb\"><span class=\"slot-strip-label svelte-1qah6rb\">Promoted Slot</span> <!></div> <div class=\"slot-strip-actions svelte-1qah6rb\"><!> <button type=\"button\" class=\"btn svelte-1qah6rb\">Slot Details</button></div></section>"), a4 = /* @__PURE__ */ n("<!> <!>", 1), o4 = /* @__PURE__ */ n("<div class=\"shell svelte-1qah6rb\"><header class=\"page-hdr svelte-1qah6rb\"><div><div class=\"title-row svelte-1qah6rb\"><h2 class=\"svelte-1qah6rb\"> </h2> <!></div> <p class=\"sub svelte-1qah6rb\">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <div class=\"hdr-actions svelte-1qah6rb\"><div class=\"mode-switch svelte-1qah6rb\" role=\"group\" aria-label=\"View mode\"><button type=\"button\">Simple</button> <button type=\"button\">Advanced</button></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Refresh</button></div></header> <!> <!> <nav class=\"tabs svelte-1qah6rb\" aria-label=\"Distillation views\"><button type=\"button\"> </button> <!> <button type=\"button\"> </button> <!></nav> <!> <!> <div><!></div> <div><!></div> <div><!></div></div>"), s4 = {
	hash: "svelte-1qah6rb",
	code: ".shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;width:100%;}.page-hdr.svelte-1qah6rb {align-items:flex-start;border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-bottom:12px;}.title-row.svelte-1qah6rb {align-items:center;display:flex;gap:8px;}.page-hdr.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:600;margin:0;}.ver.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.sub.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;margin:4px 0 0;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;padding-bottom:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.9rem;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.hdr-actions.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.mode-switch.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:inline-flex;padding:2px;}.mode-btn.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:4px 10px;}.mode-btn.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.mode-btn.svelte-1qah6rb:focus-visible,\n  .tab.svelte-1qah6rb:focus-visible,\n  .btn.svelte-1qah6rb:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.slot-strip.svelte-1qah6rb {align-items:center;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;padding:10px 14px;}.slot-strip-info.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;min-width:0;}.slot-strip-label.svelte-1qah6rb {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;}.slot-strip-name.svelte-1qah6rb {font-size:0.85rem;font-weight:600;}.slot-strip-empty.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;}.slot-strip-actions.svelte-1qah6rb {display:flex;flex-wrap:wrap;gap:8px;}.pill.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.alert.svelte-1qah6rb {align-items:flex-start;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);display:flex;flex-wrap:wrap;font-size:0.85rem;gap:10px;justify-content:space-between;padding:10px 12px;}.alert-body.svelte-1qah6rb {display:grid;gap:2px;min-width:0;}.alert.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.alert.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.alert.bad.svelte-1qah6rb {border-color:var(--md-bad);color:var(--md-bad);}"
};
function c4(e, t) {
	dt(t, !0), mp(e, s4);
	let n = /* @__PURE__ */ I(gi(function() {
		try {
			return window.localStorage.getItem(_h) === "advanced" ? "advanced" : "simple";
		} catch {
			return "simple";
		}
	}())), r = /* @__PURE__ */ I("jobs"), i = /* @__PURE__ */ I(!0);
	function a(e) {
		L(n, gi(e)), function(e) {
			try {
				window.localStorage.setItem(_h, e);
			} catch {}
		}(e), e === "simple" && (W(r) === "evaluate" || W(r) === "slot") && L(r, "jobs");
	}
	let o = /* @__PURE__ */ I(null), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(null), l = /* @__PURE__ */ I(null), u = /* @__PURE__ */ I(null), d = /* @__PURE__ */ I(dh), f = /* @__PURE__ */ I(null), m = /* @__PURE__ */ I([]), h = /* @__PURE__ */ I(null), g = /* @__PURE__ */ I(null), _ = /* @__PURE__ */ I(null), v = /* @__PURE__ */ I(80), y = /* @__PURE__ */ I(null), b = /* @__PURE__ */ I(null), x = /* @__PURE__ */ I(null), S = /* @__PURE__ */ I(null), C = /* @__PURE__ */ I(null), w = /* @__PURE__ */ I(null), T = /* @__PURE__ */ I(null), E = /* @__PURE__ */ I(null), D = !0, ee = null, O = 0;
	async function te(e = !1, n = !1) {
		if (n && (ee !== null || document.hidden)) return;
		ee?.abort();
		let r = new AbortController();
		ee = r;
		try {
			let n = [
				gm(t.host, "status", {}, r.signal),
				gm(t.host, "list_jobs", {}, r.signal),
				gm(t.host, "slot_status", {}, r.signal)
			];
			e && (n.push(gm(t.host, "check", {}, r.signal)), n.push(gm(t.host, "list_profiles", {}, r.signal).catch(() => null)), n.push(gm(t.host, "discover_paths", {}, r.signal).catch(() => null)));
			let [i, a, s, c, p, y] = await Promise.all(n);
			if (!D || r.signal.aborted) return;
			L(l, i), L(m, (a.jobs ?? []).slice()), L(h, s), c && L(u, c);
			let b = p?.profiles;
			if (b && b.length > 0 && L(d, b.slice()), y && L(f, y), W(g)) {
				let e = await gm(t.host, "job_logs", {
					job_id: W(g),
					lines: W(v)
				}, r.signal);
				if (!D || r.signal.aborted) return;
				L(_, e);
			}
			O = 0, (W(o)?.title === "Refresh failed" || W(o)?.title === "Connection interrupted") && L(o, null);
		} catch (e) {
			if (r.signal.aborted || !D) return;
			n ? (O += 1) >= 2 && L(o, {
				tone: "warn",
				title: "Connection interrupted",
				detail: `Retrying automatically… (${ch(e)})`
			}) : (O = 0, L(o, {
				tone: "bad",
				title: "Refresh failed",
				detail: ch(e)
			}));
		} finally {
			ee === r && (ee = null), D && !r.signal.aborted && L(i, !1);
		}
	}
	function k(e, n, r) {
		L(o, {
			tone: e,
			title: n,
			detail: r
		}), t.host.notifications.show({
			title: n,
			description: r,
			tone: e === "good" ? "success" : e === "bad" ? "error" : "warning"
		});
	}
	async function A(e, t, n = null, r = !1) {
		L(s, gi(e)), L(c, gi(n)), L(o, null);
		try {
			return await t(), await te(r, !1), !0;
		} catch (t) {
			let n = ch(t);
			return k("bad", `${e} failed`, n), !1;
		} finally {
			L(s, null), L(c, null);
		}
	}
	async function ne(e, n) {
		try {
			L(_, await gm(t.host, "job_logs", {
				job_id: e,
				lines: n
			}));
		} catch (e) {
			L(_, null), L(o, {
				tone: "bad",
				title: "Failed loading logs",
				detail: ch(e)
			});
		}
	}
	async function re(e) {
		W(g) === e ? (L(g, null), L(_, null)) : (L(g, gi(e)), await ne(e, W(v)));
	}
	function ie(e) {
		L(v, gi(e)), W(g) && ne(W(g), e);
	}
	function ae(e) {
		A("Run job", async () => {
			await gm(t.host, "run_job", { job_id: e }), k("good", "Training started", e);
		}, e);
	}
	function oe(e) {
		A("Cancel job", async () => {
			await gm(t.host, "cancel_job", { job_id: e }), k("warn", "Job cancelled", e);
		}, e);
	}
	function se(e) {
		A("Promote job", async () => {
			await gm(t.host, "promote_job", e), k("good", "Model promoted", e.job_id);
		}, e.job_id);
	}
	function j(e) {
		A("Delete job", async () => {
			await gm(t.host, "delete_job", { job_id: e }), W(g) === e && (L(g, null), L(_, null)), k("good", "Job deleted", `${e} removed from job list (artifacts on disk kept)`);
		}, e);
	}
	function ce(e) {
		A("Verify bundle", async () => {
			let n = await gm(t.host, "verify_bundle", { path: e });
			L(y, n), t.host.notifications.show({
				title: `Bundle ${n.status}`,
				description: n.manifest_path,
				tone: n.status === "verified" ? "success" : "warning"
			});
		});
	}
	function le() {
		A("Rollback slot", async () => {
			await gm(t.host, "rollback"), t.host.notifications.show({
				title: "Rolled back active model slot",
				tone: "info"
			});
		});
	}
	(
	// node_modules/svelte/src/index-client.js
	function(e) {
		lt === null && (
		// node_modules/svelte/src/internal/shared/errors.js
		function(e) {
			throw Error("https://svelte.dev/e/lifecycle_outside_component");
		})({ name: "onMount" }), function(e) {
			{
				let e = "$effect";
				U === null && (H === null && function(e) {
					throw Error("https://svelte.dev/e/effect_orphan");
				}({ rune: e }), function(e) {
					throw Error("https://svelte.dev/e/effect_in_unowned_derived");
				}()), fc && function(e) {
					throw Error("https://svelte.dev/e/effect_in_teardown");
				}({ rune: e });
			}
			var t = U.f;
			if (!H && t & 32 && lt !== null && !lt.i) {
				var n = lt;
				(n.e ??= []).push(e);
			} else return es(e);
		}(() => {
			let t = dd(e);
			if (typeof t == "function") return t;
		});
	})(() => {
		D = !0, te(!0, !1);
		let e = window.setInterval(() => {
			te(!1, !0);
		}, 3e3);
		return () => {
			D = !1, ee?.abort(), ee = null, window.clearInterval(e);
		};
	});
	var ue = o4();
	(function(e, t, n, r, i) {
		var a = {
			capture: r,
			passive: i
		}, o = gd(e, t, n, a);
		ht == null && (t === document.body || t === window || t === document || typeof HTMLMediaElement < "u" && t instanceof HTMLMediaElement) && _o(() => {
			{
				let e = t, n = o, r = a;
				e.removeEventListener("visibilitychange", n, r);
			}
		});
	})("visibilitychange", na, function() {
		!document.hidden && D && te(!1, !0);
	});
	var M = R(ue), de = R(M), fe = R(de), me = R(fe), he = z(me, !0), ge = B(me, 2), _e = (e) => {
		var t = m2(), n = z(t);
		V(() => q(n, `v${W(l).version ?? ""}`)), K(e, t);
	};
	J(ge, (e) => {
		W(l)?.version && e(_e);
	}), N(fe), pe(2), N(de);
	var et = B(de, 2), tt = R(et), nt = R(tt), rt = B(nt, 2);
	N(tt);
	var it = B(tt, 2);
	N(et), N(M);
	var at = B(M, 2);
	(function(e, t) {
		dt(t, !0), mp(e, p2);
		let n = /* @__PURE__ */ P(() => t.status ? nh(t.status.supervisor) : null), r = /* @__PURE__ */ P(() => t.preflight?.gpus?.[0] ?? null), i = /* @__PURE__ */ P(() => t.preflight ? t.preflight.skippy_quantize_found ? "skippy-quantize" : t.preflight.llama_quantize_found ? "llama-quantize" : "no quantizer" : null);
		var a = f2(), o = R(a), s = B(R(o), 2), c = R(s), l = (e) => {
			var t = s2(), r = z(t, !0);
			V(() => {
				Y(t, 1, `pill ${W(n).tone ?? ""}`, "svelte-197eovd"), q(r, W(n).pillLabel);
			}), K(e, t);
		}, u = (e) => {
			K(e, sf("—"));
		};
		J(c, (e) => {
			W(n) ? e(l) : e(u, -1);
		}), N(s);
		var d = B(s, 2), f = R(d), p = (e) => {
			var n = l2(), r = la(n), i = B(r), a = (e) => {
				var n = c2(), r = z(B(la(n)), !0);
				V(() => q(r, t.status.supervisor.active_job_id)), K(e, n);
			};
			J(i, (e) => {
				t.status.supervisor.active_job_id && e(a);
			}), V(() => q(r, `Preemptions: ${t.status.supervisor.preemptions_total ?? ""}
        · Active inferences: ${t.status.supervisor.active_inference_count ?? ""} `)), K(e, n);
		}, m = (e) => {
			K(e, sf("Waiting for supervisor status…"));
		};
		J(f, (e) => {
			t.status ? e(p) : e(m, -1);
		}), N(d), N(o);
		var h = B(o, 2), g = B(R(h), 2), _ = R(g), v = (e) => {
			var t = sf();
			V(() => q(t, W(r).name)), K(e, t);
		}, y = (e) => {
			var n = sf();
			V(() => q(n, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""}`)), K(e, n);
		}, b = (e) => {
			K(e, sf("—"));
		};
		J(_, (e) => {
			W(r) ? e(v) : t.preflight ? e(y, 1) : e(b, -1);
		}), N(g);
		var x = B(g, 2), S = R(x), C = (e) => {
			var n = u2(), i = la(n), a = B(i), o = (e) => {
				var n = sf();
				V((e) => q(n, `· Disk: ${e ?? ""} free`), [() => ih(t.preflight.free_disk_mib)]), K(e, n);
			};
			J(a, (e) => {
				t.preflight.free_disk_mib != null && e(o);
			});
			var s = B(a, 2), c = (e) => {
				var t = sf();
				V((e) => q(t, `· VRAM: ${e ?? ""} free`), [() => ih(W(r).vram_free_mib)]), K(e, t);
			};
			J(s, (e) => {
				W(r)?.vram_free_mib != null && e(c);
			});
			var l = B(s, 2), u = (e) => {
				var n = sf();
				V(() => q(n, `· ${t.preflight.max_temp_celsius ?? ""}°C`)), K(e, n);
			};
			J(l, (e) => {
				t.preflight.max_temp_celsius != null && e(u);
			});
			var d = B(l, 2), f = (e) => {
				var n = sf();
				V((e) => q(n, `· ${e ?? ""} W`), [() => (t.preflight.board_power_mw / 1e3).toFixed(1)]), K(e, n);
			};
			J(d, (e) => {
				t.preflight.board_power_mw != null && e(f);
			}), V((e) => q(i, `RAM: ${e ?? ""} free `), [() => ih(t.preflight.mem_available_mib)]), K(e, n);
		}, w = (e) => {
			K(e, sf("Probing host hardware…"));
		};
		J(S, (e) => {
			t.preflight ? e(C) : e(w, -1);
		}), N(x), N(h);
		var T = B(h, 2), E = B(R(T), 2), D = R(E), ee = (e) => {
			var n = s2(), r = z(n, !0);
			V(() => {
				Y(n, 1, `pill ${t.preflight.worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-197eovd"), q(r, t.preflight.worker_deps.ready_to_train ? "Worker Ready" : "Missing Deps");
			}), K(e, n);
		}, O = (e) => {
			K(e, sf("—"));
		};
		J(D, (e) => {
			t.preflight ? e(ee) : e(O, -1);
		}), N(E);
		var te = B(E, 2), k = R(te), A = (e) => {
			var n = d2(), r = la(n), a = (e) => {
				var n = sf();
				V(() => q(n, `Missing ${t.preflight.worker_deps.missing_deps.length ?? ""} Python packages`)), K(e, n);
			}, o = (e) => {
				var n = sf();
				V(() => q(n, `PyTorch ${t.preflight.worker_deps.torch_version ?? ""}`)), K(e, n);
			}, s = (e) => {
				K(e, sf("MLX backend"));
			}, c = (e) => {
				K(e, sf("Worker configured"));
			};
			J(r, (e) => {
				t.preflight.worker_deps.missing_deps.length > 0 ? e(a) : t.preflight.worker_deps.torch_version ? e(o, 1) : t.preflight.mlx_lm_found ? e(s, 2) : e(c, -1);
			});
			var l = B(r, 2), u = (e) => {
				var t = sf();
				V(() => q(t, `· ${W(i) ?? ""}`)), K(e, t);
			};
			J(l, (e) => {
				W(i) && e(u);
			}), K(e, n);
		}, ne = (e) => {
			K(e, sf("Checking worker environment…"));
		};
		J(k, (e) => {
			t.preflight ? e(A) : e(ne, -1);
		}), N(te), N(T), N(a), K(e, a), ft();
	})(at, {
		get status() {
			return W(l);
		},
		get preflight() {
			return W(u);
		}
	});
	var ot = B(at, 2);
	(function(e, t) {
		dt(t, !0), mp(e, o2);
		let n = hm(t, "busyOp", 3, null), r = /* @__PURE__ */ P(() => t.status ? nh(t.status.supervisor).needsGrant : !1), i = /* @__PURE__ */ P(() => t.preflight?.worker_deps.missing_deps ?? []), a = /* @__PURE__ */ P(() => t.preflight !== null && !t.preflight.worker_deps.ready_to_train), o = /* @__PURE__ */ P(() => t.status?.plugin_name ?? "mesh-distill"), s = "allow_inference_observation = true", c = /* @__PURE__ */ P(() => `[[plugin]]
name = "${W(o)}"
${s}`);
		var l = cf(), u = la(l), d = (e) => {
			var l = a2(), u = B(R(l), 2), d = R(u), f = (e) => {
				var n = n2(), r = R(n), i = B(R(r), 2), a = B(R(i), 3);
				a.textContent = "allow_inference_observation = true";
				var l = z(B(a, 4), !0);
				pe(), N(i);
				var u = z(B(i, 2), !0);
				N(r);
				var d = B(r, 2), f = R(d), p = B(f, 2);
				N(d), N(n), V(() => {
					q(l, W(o)), q(u, W(c));
				}), G("click", f, () => t.onCopy("Observation setting", s)), G("click", p, () => t.onCopy("Full TOML stanza", W(c))), K(e, n);
			};
			J(d, (e) => {
				W(r) && e(f);
			});
			var p = B(d, 2), m = (e) => {
				var r = i2(), a = R(r), o = B(R(a), 2), s = z(B(R(o)), !0);
				pe(), N(o);
				var c = B(o, 2);
				c.textContent = "mesh-distill setup-worker", N(a);
				var l = B(a, 2), u = R(l), d = (e) => {
					var r = r2(), i = z(r, !0);
					V(() => {
						Z(r, "disabled", n() !== null), q(i, n() === "Setup worker" ? "Installing worker…" : "Run Setup Worker");
					}), G("click", r, function(...e) {
						t.onSetupWorker?.apply(this, e);
					}), K(e, r);
				};
				J(u, (e) => {
					t.onSetupWorker && e(d);
				});
				var f = B(u, 2);
				N(l), N(r), V((e) => q(s, e), [() => W(i).join(", ") || "training dependencies"]), G("click", f, () => t.onCopy("Setup command", "mesh-distill setup-worker")), K(e, r);
			};
			J(p, (e) => {
				W(a) && e(m);
			}), N(u), N(l), K(e, l);
		};
		J(u, (e) => {
			(W(r) || W(a)) && e(d);
		}), K(e, l), ft();
	})(ot, {
		get status() {
			return W(l);
		},
		get preflight() {
			return W(u);
		},
		get busyOp() {
			return W(s);
		},
		onCopy: async function(e, n) {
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
		},
		onSetupWorker: function() {
			A("Setup worker", async () => {
				let e = await gm(t.host, "setup_worker", {
					backend: "auto",
					dry_run: !1
				});
				k("good", "Worker environment ready", `${e.backend} venv at ${e.venv_dir}`);
			}, null, !0);
		}
	});
	var st = B(ot, 2), ct = R(st), ut = z(ct), pt = B(ct, 2), mt = (e) => {
		var t = h2();
		V(() => {
			Y(t, 1, gf(["tab", W(r) === "evaluate" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "evaluate" ? "page" : void 0);
		}), G("click", t, () => L(r, "evaluate")), K(e, t);
	};
	J(pt, (e) => {
		W(n) === "advanced" && e(mt);
	});
	var gt = B(pt, 2), _t = z(gt, !0), tn = B(gt, 2), nn = (e) => {
		var t = g2();
		V(() => {
			Y(t, 1, gf(["tab", W(r) === "slot" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "slot" ? "page" : void 0);
		}), G("click", t, () => L(r, "slot")), K(e, t);
	};
	J(tn, (e) => {
		W(n) === "advanced" && e(nn);
	}), N(st);
	var rn = B(st, 2), an = (e) => {
		var t = e4(), n = R(t), r = R(n), i = z(r, !0), a = B(r, 2), s = (e) => {
			var t = _2(), n = z(t, !0);
			V(() => q(n, W(o).detail)), K(e, t);
		};
		J(a, (e) => {
			W(o).detail && e(s);
		}), N(n);
		var c = B(n, 2);
		N(t), V(() => {
			Y(t, 1, `alert ${W(o).tone ?? ""}`, "svelte-1qah6rb"), Q(t, "role", W(o).tone === "bad" ? "alert" : "status"), q(i, W(o).title);
		}), G("click", c, () => L(o, null)), K(e, t);
	};
	J(rn, (e) => {
		W(o) && e(an);
	});
	var on = B(rn, 2), sn = (e) => {
		var t = a4(), o = la(t), l = (e) => {
			var t = i4(), n = R(t), i = B(R(n), 2), o = (e) => {
				var t = t4(), n = la(t), r = z(n, !0), i = B(n, 2), a = z(i, !0);
				V((e) => {
					q(r, e), Y(i, 1, gf(["pill", W(h).active_sha256_verified ? "good" : "warn"]), "svelte-1qah6rb"), q(a, W(h).active_sha256_verified ? "Verified" : "Unverified");
				}, [() => eg(W(h).active_gguf)]), K(e, t);
			}, c = (e) => {
				K(e, n4());
			};
			J(i, (e) => {
				W(h).has_active ? e(o) : e(c, -1);
			}), N(n);
			var l = B(n, 2), u = R(l), d = (e) => {
				var t = r4();
				V(() => Z(t, "disabled", W(s) !== null)), G("click", t, le), K(e, t);
			};
			J(u, (e) => {
				W(h).rollback_available && e(d);
			});
			var f = B(u, 2);
			N(l), N(t), G("click", f, () => {
				a("advanced"), L(r, "slot");
			}), K(e, t);
		};
		J(o, (e) => {
			W(n) === "simple" && W(h) && e(l);
		}), function(e, t) {
			dt(t, !0), mp(e, ry);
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
			], r = /* @__PURE__ */ P(() => t.jobs.find((e) => e.id === t.selectedJobId) ?? null), i = /* @__PURE__ */ P(() => W(r) ? function(e) {
				return n.findIndex((t) => t.id === e);
			}(W(r).phase) : -1), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(""), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ P(() => t.jobLogs ? function(e) {
				let t = [], n = /\b['"]?loss['"]?\s*[:=]\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/i;
				for (let r of e) {
					let e = n.exec(r);
					if (!e?.[1]) continue;
					let i = Number(e[1]);
					Number.isFinite(i) && i >= 0 && t.push(i);
				}
				return t;
			}(t.jobLogs.worker_log_tail) : []), f = /* @__PURE__ */ P(() => {
				let e = t.jobLogs?.worker_log_tail ?? [], n = W(a).trim().toLowerCase();
				return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
			}), p = /* @__PURE__ */ P(() => {
				let e = t.jobLogs?.eval_server_log_tail ?? [], n = W(a).trim().toLowerCase();
				return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
			});
			var m = ny(), h = la(m), g = R(h), _ = (e) => {
				K(e, h0());
			}, v = (e) => {
				K(e, g0());
			}, y = (e) => {
				var n = av(), r = R(n), i = B(R(r));
				lp(i, 21, () => t.jobs, (e) => e.id, (e, n) => {
					var r = iv(), i = R(r), a = R(i), c = z(a, !0), l = B(a, 2), u = (e) => {
						var t = _0(), r = z(t, !0);
						V(() => q(r, W(n).last_detail)), K(e, t);
					};
					J(l, (e) => {
						W(n).last_detail && e(u);
					});
					var d = B(l, 2), f = (e) => {
						var t = _0(), r = z(t);
						V(() => q(r, `Preempted ${W(n).preempt_count ?? ""}×`)), K(e, t);
					};
					J(d, (e) => {
						W(n).preempt_count > 0 && e(f);
					}), N(i);
					var p = B(i), m = R(p), h = z(m, !0), g = z(B(m, 2));
					N(p);
					var _ = B(p), v = R(_), y = z(v, !0);
					N(_);
					var b = B(_), x = R(b);
					{
						let e = /* @__PURE__ */ P(() => function(e) {
							if (!e?.total || e.total <= 0) return null;
							let t = e.completed ?? 0;
							return Math.min(100, Math.max(0, Math.round(t / e.total * 100)));
						}(W(n).progress));
						l0(x, () => W(n), () => W(e));
					}
					N(b);
					var S = B(b), C = R(S), w = (e) => {
						var r = ev(), i = z(r, !0);
						V(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Run job" ? "Starting…" : W(n).phase === "preempted" ? "Resume" : "Run");
						}), G("click", r, () => t.onRunJob(W(n).id)), K(e, r);
					}, T = /* @__PURE__ */ P(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted";
					});
					J(C, (e) => {
						W(T) && e(w);
					});
					var E = B(C, 2), D = (e) => {
						var r = tv(), i = z(r, !0);
						V(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Cancel job" ? "Cancelling…" : "Cancel");
						}), G("click", r, () => t.onCancelJob(W(n).id)), K(e, r);
					}, ee = /* @__PURE__ */ P(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
					});
					J(E, (e) => {
						W(ee) && e(D);
					});
					var O = B(E, 2), te = (e) => {
						var r = ev(), i = z(r, !0);
						V(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Promote job" ? "Promoting…" : "Promote");
						}), G("click", r, () => function(e) {
							e.spec.post_train?.promote ? t.onPromoteJob({ job_id: e.id }) : (t.selectedJobId !== e.id && t.onSelectJob(e.id), L(o, !0));
						}(W(n))), K(e, r);
					}, k = /* @__PURE__ */ P(() => th(W(n).phase));
					J(O, (e) => {
						W(k) && e(te);
					});
					var A = B(O, 2), ne = z(A, !0), re = B(A, 2), ie = (e) => {
						var r = cf(), i = la(r), a = (e) => {
							var r = nv(), i = la(r), a = z(i, !0), o = B(i, 2);
							V(() => {
								Z(i, "disabled", t.busyOp !== null), q(a, t.busyJobId === W(n).id && t.busyOp === "Delete job" ? "Deleting…" : "Confirm Delete"), Z(o, "disabled", t.busyOp !== null);
							}), G("click", i, () => {
								L(s, null), t.onDeleteJob(W(n).id);
							}), G("click", o, () => L(s, null)), K(e, r);
						}, o = (e) => {
							var r = rv();
							V(() => Z(r, "disabled", t.busyOp !== null)), G("click", r, () => L(s, gi(W(n).id))), K(e, r);
						};
						J(i, (e) => {
							W(s) === W(n).id ? e(a) : e(o, -1);
						}), K(e, r);
					}, ae = /* @__PURE__ */ P(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted" || e === "succeeded" || e === "cancelled" || e === "rejected_by_gate" || e === "failed";
					});
					J(re, (e) => {
						W(ae) && e(ie);
					}), N(S), N(r), V((e, i, o) => {
						Y(r, 1, gf(t.selectedJobId === W(n).id ? "selected" : ""), "svelte-66ywof"), Q(a, "aria-expanded", t.selectedJobId === W(n).id), q(c, W(n).id), q(h, W(n).spec.base_model), q(g, `${e ?? ""} · ${W(n).spec.quant_type ?? ""}`), Y(v, 1, `pill ${i ?? ""}`, "svelte-66ywof"), q(y, o), q(ne, t.selectedJobId === W(n).id ? "Hide Inspector" : "Inspect");
					}, [
						() => {
							var e = W(n).spec;
							return e.recipe ? e.recipe : e.train_dpo_path ? "sft-dpo-lora" : "sft-lora";
						},
						() => function(e) {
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
								default: return _m(e);
							}
						}(W(n).phase),
						() => eh(W(n).phase)
					]), G("click", a, () => {
						L(o, !1), t.onSelectJob(W(n).id);
					}), G("click", A, () => {
						L(o, !1), t.onSelectJob(W(n).id);
					}), K(e, r);
				}), N(i), N(r), N(n), K(e, n);
			};
			J(g, (e) => {
				t.loading && t.jobs.length === 0 ? e(_) : t.jobs.length === 0 ? e(v, 1) : e(y, -1);
			}), N(h);
			var b = B(h, 2), x = (e) => {
				var s = ty(), m = R(s), h = R(m), g = R(h), _ = z(g), v = B(g, 2), y = B(R(v)), b = z(y, !0), x = B(y, 2), S = (e) => {
					var t = ov(), n = z(B(la(t)), !0);
					V(() => q(n, W(r).promoted_gguf_path)), K(e, t);
				};
				J(x, (e) => {
					W(r).promoted_gguf_path && e(S);
				}), N(v), N(h);
				var C = B(h, 2), w = R(C), T = B(w, 2), E = (e) => {
					var t = tv(), n = z(t, !0);
					V(() => q(n, W(o) ? "Hide Promote Options" : "Promote with Reports…")), G("click", t, () => L(o, !W(o))), K(e, t);
				}, D = /* @__PURE__ */ P(() => th(W(r).phase));
				J(T, (e) => {
					W(D) && e(E);
				});
				var ee = B(T, 2);
				N(C), N(m);
				var O = B(m, 2), te = R(O);
				lp(te, 19, () => n, (e) => e.id, (e, t, n) => {
					var r = sv(), a = z(r, !0);
					V(() => {
						Y(r, 1, `step ${W(i) === W(n) ? "current" : W(i) > W(n) ? "done" : ""}`, "svelte-66ywof"), Q(r, "aria-current", W(i) === W(n) ? "step" : void 0), q(a, W(t).label);
					}), K(e, r);
				});
				var k = B(te, 2), A = (e) => {
					var t = cv(), n = z(t, !0);
					V((e) => q(n, e), [() => eh(W(r).phase)]), K(e, t);
				};
				J(k, (e) => {
					W(i) === -1 && e(A);
				}), N(O);
				var ne = B(O, 2), re = (e) => {
					var n = lv(), i = B(R(n), 4), a = R(i), o = B(R(a));
					X(o), N(a);
					var s = B(a, 2), d = B(R(s));
					X(d), N(s);
					var f = B(s, 2), p = B(R(f));
					X(p), N(f), N(i);
					var m = z(B(i, 2));
					N(n), V(() => Z(m, "disabled", t.busyOp !== null)), $(o, () => W(c), (e) => L(c, e)), $(d, () => W(l), (e) => L(l, e)), $(p, () => W(u), (e) => L(u, e)), G("click", m, () => function(e) {
						let n = W(c).trim(), r = W(l).trim(), i = W(u).trim();
						t.onPromoteJob({
							job_id: e,
							...n ? { base_report_path: n } : {},
							...r ? { tuned_report_path: r } : {},
							...i ? { slot_dir: i } : {}
						});
					}(W(r).id)), K(e, n);
				}, ie = /* @__PURE__ */ P(() => W(o) && th(W(r).phase));
				J(ne, (e) => {
					W(ie) && e(re);
				});
				var ae = B(ne, 2), oe = (e) => {
					var n = mv(), r = R(n), i = B(R(r), 2), a = z(i, !0);
					N(r);
					var o = B(r, 2), s = B(R(o)), c = z(s, !0), l = B(s, 2), u = (e) => {
						var n = uv(), r = z(B(la(n)), !0);
						V(() => q(r, t.bundleReport.gate_decision)), K(e, n);
					};
					J(l, (e) => {
						t.bundleReport.gate_decision && e(u);
					}), N(o);
					var d = B(o, 2);
					lp(d, 21, () => t.bundleReport.checks, (e) => e.name, (e, t) => {
						var n = dv(), r = R(n), i = z(r, !0), a = B(r, 2), o = z(a, !0), s = z(B(a, 2), !0);
						N(n), V(() => {
							Y(r, 1, `pill ${W(t).passed ? "good" : "bad"}`, "svelte-66ywof"), q(i, W(t).passed ? "PASS" : "FAIL"), q(o, W(t).name), q(s, W(t).detail);
						}), K(e, n);
					}), N(d);
					var f = B(d, 2), p = (e) => {
						var n = pv();
						lp(n, 20, () => t.bundleReport.errors, (e) => e, (e, t) => {
							var n = fv(), r = z(n, !0);
							V(() => q(r, t)), K(e, n);
						}), N(n), K(e, n);
					};
					J(f, (e) => {
						t.bundleReport.errors.length > 0 && e(p);
					}), N(n), V((e) => {
						Y(i, 1, `pill ${t.bundleReport.status === "verified" ? "good" : t.bundleReport.status === "incomplete" ? "warn" : "bad"}`, "svelte-66ywof"), q(a, e), q(c, t.bundleReport.manifest_path);
					}, [() => t.bundleReport.status.toUpperCase()]), K(e, n);
				};
				J(ae, (e) => {
					t.bundleReport && t.bundleReport.bundle_dir === W(r).spec.output_dir && e(oe);
				});
				var se = B(ae, 2), j = (e) => {
					(function(e, t) {
						dt(t, !0), mp(e, c0);
						let n = /* @__PURE__ */ P(() => {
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
						var r = cf(), i = la(r), a = (e) => {
							var r = s0(), i = R(r), a = R(i), o = z(a), s = B(a, 2), c = R(s), l = B(c), u = z(l, !0), d = B(l);
							N(s), N(i);
							var f = B(i, 2);
							Q(f, "viewBox", "0 0 260 56");
							var p = z(f);
							N(r), V((e, r, i, a, s) => {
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
						}), K(e, r), ft();
					})(e, { get points() {
						return W(d);
					} });
				};
				J(se, (e) => {
					W(d).length >= 2 && e(j);
				});
				var ce = B(se, 2), le = R(ce), ue = B(R(le));
				X(ue), N(le);
				var M = B(le, 2), de = B(R(M)), fe = R(de);
				fe.value = fe.__value = 80;
				var pe = B(fe);
				pe.value = pe.__value = 200;
				var me = B(pe);
				me.value = me.__value = 500, N(de);
				var he;
				tm(de), N(M), N(ce);
				var ge = B(ce, 2), _e = (e) => {
					var t = hv(), n = z(t, !0);
					V((e) => q(n, e), [() => W(f).join("\n")]), K(e, t);
				}, et = (e) => {
					var t = gv(), n = z(t);
					V(() => q(n, `No worker log lines match "${W(a) ?? ""}".`)), K(e, t);
				}, tt = (e) => {
					K(e, _v());
				};
				J(ge, (e) => {
					W(f).length > 0 ? e(_e) : t.jobLogs && t.jobLogs.worker_log_tail.length > 0 ? e(et, 1) : e(tt, -1);
				});
				var nt = B(ge, 2), rt = (e) => {
					var t = ey(), n = z(B(la(t), 2), !0);
					V((e) => q(n, e), [() => W(p).join("\n")]), K(e, t);
				};
				J(nt, (e) => {
					W(p).length > 0 && e(rt);
				}), N(s), V(() => {
					Q(s, "aria-label", `Job inspector for ${W(r).id ?? ""}`), q(_, `Inspector · ${W(r).id ?? ""}`), q(b, W(r).spec.output_dir), Z(w, "disabled", t.busyOp !== null), he !== (he = t.logLines) && (de.value = (de.__value = he) ?? "", em(de, he));
				}), G("click", w, () => t.onVerifyBundle(W(r).spec.output_dir)), G("click", ee, () => t.onSelectJob(W(r).id)), $(ue, () => W(a), (e) => L(a, e)), G("change", de, (e) => t.onChangeLogLines(Number(e.currentTarget.value))), K(e, s);
			};
			J(b, (e) => {
				W(r) && e(x);
			}), K(e, m), ft();
		}(B(o, 2), {
			get jobs() {
				return W(m);
			},
			get loading() {
				return W(i);
			},
			get busyOp() {
				return W(s);
			},
			get busyJobId() {
				return W(c);
			},
			get selectedJobId() {
				return W(g);
			},
			get jobLogs() {
				return W(_);
			},
			get logLines() {
				return W(v);
			},
			get bundleReport() {
				return W(y);
			},
			onSelectJob: re,
			onChangeLogLines: ie,
			onRunJob: ae,
			onCancelJob: oe,
			onPromoteJob: se,
			onDeleteJob: j,
			onVerifyBundle: ce
		}), K(e, t);
	};
	J(on, (e) => {
		W(r) === "jobs" && e(sn);
	});
	var cn = B(on, 2);
	(function(e, t) {
		dt(t, !0), mp(e, o0);
		let n = hm(t, "discovered", 3, null), r = /* @__PURE__ */ I(""), i = /* @__PURE__ */ I(""), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I("http://127.0.0.1:9337/v1"), s = /* @__PURE__ */ I(""), c = /* @__PURE__ */ I("benchmarks/gate0/prompts/exec_tasks.jsonl"), l = /* @__PURE__ */ I("staging/eval-report.json"), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ I("eval,control"), f = /* @__PURE__ */ I(null), m = /* @__PURE__ */ P(() => t.busyOp === null && W(r).trim().length > 0 && W(i).trim().length > 0), h = /* @__PURE__ */ P(() => t.busyOp === null && W(o).trim().length > 0 && W(s).trim().length > 0 && W(c).trim().length > 0 && W(l).trim().length > 0), g = /* @__PURE__ */ P(() => t.compareResult?.verdict ?? null), _ = /* @__PURE__ */ P(() => t.compareResult?.eval_win_loss_tie ?? null), v = /* @__PURE__ */ P(() => W(_) ? W(_).wins + W(_).losses + W(_).ties : 0), y = /* @__PURE__ */ P(() => W(g)?.slices ? Object.entries(W(g).slices) : []), b = /* @__PURE__ */ P(() => t.gradeResult ? Object.entries(t.gradeResult) : []);
		var x = a0(), S = R(x), C = R(S), w = B(R(C), 4), T = R(w), E = B(R(T));
		X(E), N(T);
		var D = B(T, 2), ee = B(R(D));
		X(ee), N(D);
		var O = B(D, 2), te = (e) => {
			var t = l1();
			lp(B(R(t), 2), 16, () => n().eval_report_paths.slice(0, 6), (e) => e, (e, t) => {
				var n = c1(), a = R(n), o = z(a, !0), s = B(a, 2), c = B(s, 2);
				N(n), V((e, r, i) => {
					Q(n, "title", t), q(o, e), Q(s, "aria-label", r), Q(c, "aria-label", i);
				}, [
					() => eg(t),
					() => `Use ${eg(t)} as base report`,
					() => `Use ${eg(t)} as tuned report`
				]), G("click", s, () => L(r, gi(t))), G("click", c, () => L(i, gi(t))), K(e, n);
			}), N(t), K(e, t);
		};
		J(O, (e) => {
			n() && n().eval_report_paths.length > 0 && e(te);
		});
		var k = B(O, 2), A = B(R(k));
		X(A), N(k);
		var ne = z(B(k, 2));
		N(w), N(C);
		var re = B(C, 2), ie = B(R(re), 4), ae = R(ie), oe = R(ae), se = B(R(oe));
		X(se), N(oe);
		var j = B(oe, 2), ce = B(R(j));
		X(ce), N(j), N(ae);
		var le = B(ae, 2), ue = B(R(le));
		X(ue), N(le);
		var M = B(le, 2), de = (e) => {
			var t = d1();
			lp(B(R(t), 2), 16, () => n().task_suite_paths.slice(0, 6), (e) => e, (e, t) => {
				var n = u1(), r = z(n, !0);
				V((e) => {
					Q(n, "title", t), q(r, e);
				}, [() => eg(t)]), G("click", n, () => L(c, gi(t))), K(e, n);
			}), N(t), K(e, t);
		};
		J(M, (e) => {
			n() && n().task_suite_paths.length > 0 && e(de);
		});
		var fe = B(M, 2), pe = R(fe), me = B(R(pe));
		X(me), N(pe);
		var he = B(pe, 2), ge = B(R(he));
		X(ge), N(he), N(fe);
		var _e = B(fe, 2), et = B(R(_e));
		X(et), N(_e);
		var tt = B(_e, 2), nt = R(tt), rt = B(nt, 2), it = (e) => {
			var t = f1(), n = la(t), a = B(n, 2);
			G("click", n, () => L(r, gi(W(f) ?? ""))), G("click", a, () => L(i, gi(W(f) ?? ""))), K(e, t);
		};
		J(rt, (e) => {
			W(f) && e(it);
		}), N(tt), N(ie), N(re), N(S);
		var at = B(S, 2), ot = (e) => {
			var t = n0(), n = R(t), r = R(n), i = B(R(r), 2), a = z(i, !0);
			N(r);
			var o = B(r, 2), s = (e) => {
				var t = p1(), n = z(t);
				V(() => q(n, `Slices evaluated: ${W(g).slice_gate.evaluated_slices ?? ""} · skipped:
            ${W(g).slice_gate.skipped_slices ?? ""} (min n=${W(g).slice_gate.min_slice_count ?? ""})`)), K(e, t);
			};
			J(o, (e) => {
				W(g).slice_gate && e(s);
			}), N(n);
			var c = B(n, 2), l = R(c), u = z(l), d = B(l, 2), f = z(d), m = B(d, 2), h = z(m), b = B(m, 2), x = z(b), S = B(b, 2), C = z(S);
			N(c);
			var w = B(c, 2), T = R(w), E = z(B(R(T), 2), !0);
			N(T);
			var D = B(T, 2), ee = z(B(R(D), 2), !0);
			N(D);
			var O = B(D, 2), te = z(B(R(O), 2), !0);
			N(O);
			var k = B(O, 2), A = z(B(R(k), 2), !0);
			N(k);
			var ne = B(k, 2), re = z(B(R(ne), 2), !0);
			N(ne);
			var ie = B(ne, 2), ae = z(B(R(ie), 2), !0);
			N(ie), N(w);
			var oe = B(w, 2), se = (e) => {
				var t = _1(), n = R(t), r = z(B(R(n), 2));
				N(n);
				var i = B(n, 2), a = R(i), o = (e) => {
					var t = m1();
					V(() => gp(t, `width: ${W(_).wins / W(v) * 100}%`)), K(e, t);
				};
				J(a, (e) => {
					W(_).wins > 0 && e(o);
				});
				var s = B(a, 2), c = (e) => {
					var t = h1();
					V(() => gp(t, `width: ${W(_).ties / W(v) * 100}%`)), K(e, t);
				};
				J(s, (e) => {
					W(_).ties > 0 && e(c);
				});
				var l = B(s, 2), u = (e) => {
					var t = g1();
					V(() => gp(t, `width: ${W(_).losses / W(v) * 100}%`)), K(e, t);
				};
				J(l, (e) => {
					W(_).losses > 0 && e(u);
				}), N(i), N(t), V(() => {
					q(r, `${W(_).wins ?? ""}W · ${W(_).ties ?? ""}T · ${W(_).losses ?? ""}L (${W(v) ?? ""} tasks)`), Q(i, "aria-label", `${W(_).wins ?? ""} wins, ${W(_).ties ?? ""} ties, ${W(_).losses ?? ""} losses`);
				}), K(e, t);
			};
			J(oe, (e) => {
				W(v) > 0 && e(se);
			});
			var j = B(oe, 2), ce = (e) => {
				var t = t0(), n = R(t), r = B(R(n));
				lp(r, 21, () => W(y), ([e, t]) => e, (e, t) => {
					let n = /* @__PURE__ */ en(() => p(W(t), 2)), r = () => W(n)[1];
					var i = e0(), a = R(i), o = z(R(a), !0);
					N(a);
					var s = B(a), c = R(s), l = z(c, !0);
					N(s);
					var u = B(s), d = z(u), f = B(u), m = z(f, !0), h = B(f), g = z(h, !0), _ = B(h), v = z(_, !0), y = B(_), b = R(y), x = (e) => {
						var t = sf();
						V(() => q(t, `${r().win_loss_tie.wins ?? ""}/${r().win_loss_tie.losses ?? ""}/${r().win_loss_tie.ties ?? ""}`)), K(e, t);
					}, S = (e) => {
						K(e, sf("—"));
					};
					J(b, (e) => {
						r().win_loss_tie ? e(x) : e(S, -1);
					}), N(y), N(i), V((e, t, i, a) => {
						q(o, W(n)[0]), Y(c, 1, `pill ${e ?? ""}`, "svelte-91ll7b"), q(l, r().status), q(d, `${r().base_count ?? ""}/${r().tuned_count ?? ""}`), q(m, t), q(g, i), q(v, a);
					}, [
						() => {
							var e = r().status;
							return e === "PASS" ? "good" : e === "FAIL" ? "bad" : "neutral";
						},
						() => oh(r().strict_pass_pp_delta, " pp"),
						() => oh(r().reasoning_delta),
						() => oh(r().grounding_violation_pp_delta, " pp")
					]), K(e, i);
				}), N(r), N(n), N(t), K(e, t);
			};
			J(j, (e) => {
				W(y).length > 0 && e(ce);
			}), N(t), V((e, t, n, r, o, s) => {
				Y(i, 1, `pill ${W(g).decision === "GO" ? "good" : "bad"}`, "svelte-91ll7b"), q(a, W(g).decision), Y(l, 1, `pill ${W(g).gates.reasoning_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(u, `Reasoning Gain: ${W(g).gates.reasoning_gain ? "PASS" : "FAIL"}`), Y(d, 1, `pill ${W(g).gates.strict_pass_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(f, `Strict Pass: ${W(g).gates.strict_pass_gain ? "PASS" : "FAIL"}`), Y(m, 1, `pill ${W(g).gates.no_control_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(h, `Control Holdout: ${W(g).gates.no_control_regression ? "PASS" : "FAIL"}`), Y(b, 1, `pill ${W(g).gates.no_grounding_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(x, `Grounding: ${W(g).gates.no_grounding_regression ? "PASS" : "FAIL"}`), Y(S, 1, `pill ${W(g).gates.no_slice_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(C, `Slices: ${W(g).gates.no_slice_regression ? "PASS" : "FAIL"}`), q(E, e), q(ee, t), q(te, n), q(A, r), q(re, o), q(ae, s);
			}, [
				() => oh(W(g).eval_strict_pass_pp_delta, " pp"),
				() => oh(W(g).eval_reasoning_delta),
				() => oh(W(g).eval_style_delta),
				() => oh(W(g).control_strict_pass_pp_delta, " pp"),
				() => oh(W(g).eval_grounding_violation_pp_delta, " pp"),
				() => oh(W(g).eval_escalation_pp_delta, " pp")
			]), K(e, t);
		};
		J(at, (e) => {
			W(g) && W(_) && e(ot);
		});
		var st = B(at, 2), ct = (e) => {
			var t = i0(), n = B(R(t), 2), r = R(n), i = B(R(r));
			lp(i, 21, () => W(b), ([e, t]) => e, (e, t) => {
				let n = /* @__PURE__ */ en(() => p(W(t), 2)), r = () => W(n)[1];
				var i = r0(), a = R(i), o = z(R(a), !0);
				N(a);
				var s = B(a), c = z(s, !0), l = B(s), u = z(l), d = B(l), f = z(d, !0), m = B(d), h = z(m, !0), g = B(m), _ = z(g, !0), v = B(g), y = z(v), b = z(B(v));
				N(i), V((e, t, i, a, s, l, d) => {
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
			}), N(i), N(r), N(n), N(t), K(e, t);
		};
		J(st, (e) => {
			W(b).length > 0 && e(ct);
		}), N(x), V(() => {
			Z(ne, "disabled", !W(m)), Z(nt, "disabled", !W(h));
		}), $(E, () => W(r), (e) => L(r, e)), $(ee, () => W(i), (e) => L(i, e)), $(A, () => W(a), (e) => L(a, e)), G("click", ne, function() {
			let e = function(e) {
				let t = e.baseReportPath.trim(), n = e.tunedReportPath.trim();
				if (!t || !n) throw Error("Both base and tuned evaluation report paths are required.");
				let r = e.minSliceCount.trim(), i;
				if (r.length > 0) {
					let e = Number(r);
					if (!Number.isInteger(e) || e < 1) throw Error("Min slice count must be a positive integer.");
					i = e;
				}
				return {
					base_report_path: t,
					tuned_report_path: n,
					...i === void 0 ? {} : { min_slice_count: i }
				};
			}({
				baseReportPath: W(r),
				tunedReportPath: W(i),
				minSliceCount: W(a)
			});
			t.onCompare(e);
		}), $(se, () => W(o), (e) => L(o, e)), $(ce, () => W(s), (e) => L(s, e)), $(ue, () => W(c), (e) => L(c, e)), $(me, () => W(l), (e) => L(l, e)), $(ge, () => W(d), (e) => L(d, e)), $(et, () => W(u), (e) => L(u, e)), G("click", nt, async function() {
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
				baseUrl: W(o),
				model: W(s),
				tasksPath: W(c),
				outPath: W(l),
				modelGguf: W(u),
				splits: W(d),
				maxTokens: 1024,
				timeoutSecs: 180
			});
			await t.onGrade(e) && L(f, gi(e.out_path));
		}), K(e, x), ft();
	})(R(cn), {
		get busyOp() {
			return W(s);
		},
		get discovered() {
			return W(f);
		},
		get compareResult() {
			return W(w);
		},
		get gradeResult() {
			return W(T);
		},
		onCompare: function(e) {
			A("Compare reports", async () => {
				let n = await gm(t.host, "compare", e);
				L(w, n), t.host.notifications.show({
					title: `Go/No-Go: ${n.verdict.decision}`,
					tone: n.verdict.decision === "GO" ? "success" : "warning"
				});
			});
		},
		onGrade: async function(e) {
			return A("Grade endpoint", async () => {
				L(T, await gm(t.host, "grade", e)), t.host.notifications.show({
					title: "Endpoint graded",
					description: e.out_path,
					tone: "success"
				});
			});
		}
	}), N(cn);
	var F = B(cn, 2), ln = R(F);
	{
		let e = /* @__PURE__ */ P(() => W(n) === "simple");
		(function(e, t) {
			dt(t, !0), mp(e, s1);
			let n = hm(t, "simpleMode", 3, !1), r = hm(t, "preflight", 3, null), i = hm(t, "profiles", 3, dh), a = hm(t, "discovered", 3, null), o = /* @__PURE__ */ I("distill"), s = /* @__PURE__ */ I(!1), c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ I(null), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ I(""), f = /* @__PURE__ */ I(""), p = /* @__PURE__ */ P(() => gh(r()).profile), m = /* @__PURE__ */ P(() => gh(r()).reason), h = /* @__PURE__ */ P(() => W(p)), g = /* @__PURE__ */ P(() => fh(i(), W(h))), _ = /* @__PURE__ */ P(() => hh(r())), v = /* @__PURE__ */ I(""), y = /* @__PURE__ */ I("staging/distill"), b = /* @__PURE__ */ I("open_traffic"), x = /* @__PURE__ */ I(""), S = /* @__PURE__ */ I(""), C = /* @__PURE__ */ P(() => W(g).base_model), w = /* @__PURE__ */ P(() => W(g).recipe), T = /* @__PURE__ */ P(() => W(g).secret_policy), E = /* @__PURE__ */ P(() => W(g).recover_verified_drafts), D = /* @__PURE__ */ P(() => W(g).min_examples), ee = /* @__PURE__ */ P(() => W(g).export_gguf), O = /* @__PURE__ */ P(() => W(g).max_wall_secs), te = /* @__PURE__ */ P(() => W(g).checkpoint_interval_steps), k = /* @__PURE__ */ I(!1), A = /* @__PURE__ */ I(""), ne = /* @__PURE__ */ I(""), re = /* @__PURE__ */ I(""), ie = /* @__PURE__ */ P(() => function(e, t) {
				return t.baseModel.trim() !== e.base_model || t.recipe !== e.recipe || t.secretPolicy !== e.secret_policy || t.recoverVerifiedDrafts !== e.recover_verified_drafts || t.minExamples !== e.min_examples || t.exportGguf !== e.export_gguf || t.maxWallSecs !== e.max_wall_secs;
			}(W(g), {
				baseModel: W(C),
				recipe: W(w),
				secretPolicy: W(T),
				recoverVerifiedDrafts: W(E),
				minExamples: W(D),
				exportGguf: W(ee),
				maxWallSecs: W(O)
			})), ae = /* @__PURE__ */ P(() => !W(g).builtin || ph(W(g))), oe = /* @__PURE__ */ P(() => t.busyOp === null && t.onSaveProfile !== void 0 && W(u).trim().length > 0 && W(C).trim().length > 0);
			function se(e) {
				let t = fh(i(), e);
				L(h, t.id), L(l, null), L(C, t.base_model), L(w, t.recipe), L(T, t.secret_policy), L(E, t.recover_verified_drafts), L(D, t.min_examples), L(ee, t.export_gguf), L(O, t.max_wall_secs), L(te, t.checkpoint_interval_steps);
			}
			function j(e) {
				L(l, null), e ? (L(u, `${W(g).id}-custom`), L(d, `${W(g).label} (Custom)`)) : (L(u, gi(W(g).id)), L(d, gi(W(g).label))), L(f, gi(W(g).hardware_hint)), L(c, !0);
			}
			async function ce() {
				if (!t.onSaveProfile) return;
				let e = W(u).trim().toLowerCase();
				await t.onSaveProfile({
					id: e,
					label: W(d).trim() || e,
					hardware_hint: W(f).trim(),
					base_model: W(C).trim(),
					recipe: W(w),
					secret_policy: W(T),
					recover_verified_drafts: W(E),
					min_examples: W(D),
					max_seq_len: W(g).max_seq_len,
					lora_r: W(g).lora_r,
					lora_alpha: W(g).lora_alpha,
					checkpoint_interval_steps: W(te),
					max_wall_secs: W(O),
					quant_type: W(g).quant_type,
					export_gguf: W(ee)
				}) && (L(h, e), L(c, !1));
			}
			async function le() {
				if (!t.onDeleteProfile) return;
				let e = W(g).id, n = W(g).builtin;
				await t.onDeleteProfile(e) && (L(l, null), n || se(W(p)));
			}
			let ue = /* @__PURE__ */ I(""), M = /* @__PURE__ */ I("30"), de = /* @__PURE__ */ I(!0), fe = /* @__PURE__ */ I(!1), me = /* @__PURE__ */ I(""), he = /* @__PURE__ */ I("staging/ingested"), ge = /* @__PURE__ */ I("auto"), _e = /* @__PURE__ */ I(""), et = /* @__PURE__ */ I(""), tt = /* @__PURE__ */ I("redact"), nt = /* @__PURE__ */ I(!1), rt = /* @__PURE__ */ P(() => t.busyOp === null && sh(W(v)).length > 0 && W(y).trim().length > 0 && W(C).trim().length > 0 && (!W(k) || !W(ee) || W(A).trim().length > 0 && W(ne).trim().length > 0)), it = /* @__PURE__ */ P(() => t.busyOp === null && W(ue).trim().length > 0 && (W(M).trim().length > 0 || W(de))), at = /* @__PURE__ */ P(() => t.busyOp === null && sh(W(me)).length > 0 && W(he).trim().length > 0);
			async function ot(e) {
				let n = function(e) {
					let t = sh(e.capturePathsRaw), n = e.workDir.trim(), r = e.baseModel.trim();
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
					capturePathsRaw: W(v),
					workDir: W(y),
					profile: W(h),
					mode: W(b),
					tasksPath: W(x),
					holdoutTasksPath: W(S),
					baseModel: W(C),
					recipe: W(w),
					secretPolicy: W(T),
					recoverVerifiedDrafts: W(E),
					minExamples: W(D),
					maxWallSecs: W(O),
					checkpointIntervalSteps: W(te),
					exportGguf: W(ee),
					promoteAutoServe: W(k),
					promoteBaseReportPath: W(A),
					promoteTasksPath: W(ne),
					promoteSlotDir: W(re),
					dryRun: e
				});
				await t.onDistill(n);
			}
			async function st(e) {
				let n = function(e) {
					let t = e.path.trim();
					if (!t) throw Error("Capture JSONL path is required.");
					let n = e.maxAgeDays.trim(), r;
					if (n.length > 0) {
						let e = Number(n);
						if (!Number.isInteger(e) || e < 1) throw Error("Max age (days) must be a positive integer.");
						r = e;
					}
					if (r === void 0 && !e.dropSecrets) throw Error("Specify max age (days) or enable dropping secret-bearing turns.");
					return {
						path: t,
						...r === void 0 ? {} : { max_age_days: r },
						drop_secrets: e.dropSecrets,
						check_emails: e.checkEmails,
						dry_run: e.dryRun
					};
				}({
					path: W(ue),
					maxAgeDays: W(M),
					dropSecrets: W(de),
					checkEmails: W(fe),
					dryRun: e
				});
				await t.onPruneCapture(n);
			}
			var ct = o1(), lt = R(ct), ut = (e) => {
				var t = e_(), n = R(t), r = B(n, 2), i = B(r, 2), a = B(i, 2);
				N(t), V(() => {
					Y(n, 1, gf(["subtab", W(o) === "distill" && "active"]), "svelte-1hxpfyd"), Q(n, "aria-selected", W(o) === "distill"), Y(r, 1, gf(["subtab", W(o) === "hygiene" && "active"]), "svelte-1hxpfyd"), Q(r, "aria-selected", W(o) === "hygiene"), Y(i, 1, gf(["subtab", W(o) === "ingest" && "active"]), "svelte-1hxpfyd"), Q(i, "aria-selected", W(o) === "ingest"), Y(a, 1, gf(["subtab", W(o) === "manual" && "active"]), "svelte-1hxpfyd"), Q(a, "aria-selected", W(o) === "manual");
				}), G("click", n, () => L(o, "distill")), G("click", r, () => L(o, "hygiene")), G("click", i, () => L(o, "ingest")), G("click", a, () => L(o, "manual")), K(e, t);
			};
			J(lt, (e) => {
				n() || e(ut);
			});
			var pt = B(lt, 2), mt = R(pt), ht = R(mt), gt = z(ht, !0), _t = B(ht, 2), en = R(_t), tn = (e) => {
				K(e, sf("Pick a hardware profile, point at your MoA capture file, and preview or start bounded\n          idle-GPU training."));
			}, nn = (e) => {
				K(e, sf("Prepare MoA captures, verify the minimum yield gate, and launch an isolated preemptible\n          training job (with optional dry-run preview before touching disk)."));
			};
			J(en, (e) => {
				n() ? e(tn) : e(nn, -1);
			}), N(_t);
			var rn = B(_t, 2);
			(function(e, t) {
				dt(t, !0), mp(e, _g);
				var n = gg(), r = R(n), i = z(B(R(r), 2), !0);
				N(r);
				var a = B(r, 2);
				lp(a, 21, () => t.profiles, (e) => e.id, (e, n) => {
					var r = hg(), i = R(r), a = R(i), o = z(a, !0), s = B(a, 2), c = R(s), l = (e) => {
						K(e, ug());
					};
					J(c, (e) => {
						t.recommended === W(n).id && e(l);
					});
					var u = B(c, 2), d = (e) => {
						K(e, dg());
					}, f = (e) => {
						K(e, fg());
					}, p = /* @__PURE__ */ P(() => ph(W(n)));
					J(u, (e) => {
						W(n).builtin ? W(p) && e(f, 1) : e(d);
					});
					var m = B(u, 2), h = (e) => {
						K(e, pg());
					};
					J(m, (e) => {
						t.selected === W(n).id && t.customized && e(h);
					}), N(s), N(i);
					var g = B(i, 2), _ = (e) => {
						var t = mg(), r = z(t, !0);
						V(() => q(r, W(n).hardware_hint)), K(e, t);
					};
					J(g, (e) => {
						W(n).hardware_hint && e(_);
					});
					var v = z(B(g, 2), !0);
					N(r), V((e) => {
						Q(r, "tabindex", t.selected === W(n).id ? 0 : -1), Y(r, 1, gf(["card", t.selected === W(n).id && "selected"]), "svelte-wuhoor"), Q(r, "aria-checked", t.selected === W(n).id), q(o, W(n).label), q(v, e);
					}, [() => {
						var e = W(n);
						return `${e.base_model.split("/").pop() ?? e.base_model} · ${e.recipe === "sft-dpo-lora" ? "SFT+DPO" : "SFT only"} · ${mh(e.max_wall_secs)} cap · ${e.quant_type}`;
					}]), G("click", r, () => t.onSelect(W(n).id)), K(e, r);
				}), N(a), N(n), V(() => q(i, t.recommendationReason)), G("keydown", a, function(e) {
					let n = t.profiles.findIndex((e) => e.id === t.selected), r = t.profiles.length;
					if (r === 0) return;
					let i = -1;
					if (e.key === "ArrowRight" || e.key === "ArrowDown" ? i = (n + 1) % r : e.key === "ArrowLeft" || e.key === "ArrowUp" ? i = (n - 1 + r) % r : e.key === "Home" ? i = 0 : e.key === "End" && (i = r - 1), i < 0) return;
					e.preventDefault();
					let a = t.profiles[i];
					a && (t.onSelect(a.id), e.currentTarget.querySelectorAll("[role=\"radio\"]")[i]?.focus());
				}), K(e, n), ft();
			})(rn, {
				get profiles() {
					return i();
				},
				get selected() {
					return W(g).id;
				},
				get recommended() {
					return W(p);
				},
				get customized() {
					return W(ie);
				},
				get recommendationReason() {
					return W(m);
				},
				onSelect: se
			});
			var an = B(rn, 2), on = (e) => {
				var n = i_(), r = R(n), i = (e) => {
					var n = n_(), r = la(n), i = B(r, 2), a = (e) => {
						var n = t_(), r = z(n);
						V(() => {
							Z(n, "disabled", t.busyOp !== null), q(r, `Update "${W(g).label ?? ""}"`);
						}), G("click", n, () => j(!1)), K(e, n);
					};
					J(i, (e) => {
						(W(ie) || !W(g).builtin) && e(a);
					}), V(() => Z(r, "disabled", t.busyOp !== null)), G("click", r, () => j(!0)), K(e, n);
				};
				J(r, (e) => {
					t.onSaveProfile && e(i);
				});
				var a = B(r, 2), o = (e) => {
					var n = cf(), r = la(n), i = (e) => {
						var n = r_(), r = la(n), i = z(r, !0), a = B(r, 2);
						V(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, W(g).builtin ? "Confirm Reset" : "Confirm Delete"), Z(a, "disabled", t.busyOp !== null);
						}), G("click", r, le), G("click", a, () => L(l, null)), K(e, n);
					}, a = (e) => {
						var n = t_(), r = z(n, !0);
						V(() => {
							Z(n, "disabled", t.busyOp !== null), q(r, W(g).builtin ? "Reset Built-in" : "Delete Profile");
						}), G("click", n, () => L(l, gi(W(g).id))), K(e, n);
					};
					J(r, (e) => {
						W(l) === W(g).id ? e(i) : e(a, -1);
					}), K(e, n);
				};
				J(a, (e) => {
					t.onDeleteProfile && W(ae) && e(o);
				}), N(n), K(e, n);
			};
			J(an, (e) => {
				(t.onSaveProfile || t.onDeleteProfile) && e(on);
			});
			var sn = B(an, 2), cn = (e) => {
				var t = a_(), n = R(t), r = B(R(n), 2);
				N(n);
				var i = B(n, 4), a = R(i), o = B(R(a));
				X(o), N(a);
				var s = B(a, 2), l = B(R(s));
				X(l), N(s);
				var p = B(s, 2), m = B(R(p));
				X(m), N(p), N(i);
				var h = z(B(i, 2));
				N(t), V(() => Z(h, "disabled", !W(oe))), G("click", r, () => L(c, !1)), $(o, () => W(u), (e) => L(u, e)), $(l, () => W(d), (e) => L(d, e)), $(m, () => W(f), (e) => L(f, e)), G("click", h, ce), K(e, t);
			};
			J(sn, (e) => {
				W(c) && t.onSaveProfile && e(cn);
			});
			var F = B(sn, 2), ln = (e) => {
				K(e, o_());
			};
			J(F, (e) => {
				W(_) && W(w) === "sft-dpo-lora" && e(ln);
			});
			var un = B(F, 2), dn = R(un), fn = B(R(dn));
			ic(fn), N(dn);
			var pn = B(dn, 2), mn = (e) => {
				var t = c_();
				lp(B(R(t), 2), 16, () => a().capture_paths.slice(0, 6), (e) => e, (e, t) => {
					var n = s_(), r = z(n, !0);
					V((e) => {
						Q(n, "title", t), q(r, e);
					}, [() => eg(t)]), G("click", n, () => L(v, gi(function(e, t) {
						let n = sh(e);
						return n.includes(t) ? e : n.length === 0 ? t : `${n.join("\n")}
${t}`;
					}(W(v), t)))), K(e, n);
				}), N(t), K(e, t);
			};
			J(pn, (e) => {
				a() && a().capture_paths.length > 0 && e(mn);
			});
			var hn = B(pn, 2), gn = (e) => {
				var t = u_(), n = R(t), r = z(n, !0), i = B(n, 2), a = (e) => {
					var t = l_();
					G("click", t, () => se(W(g).id)), K(e, t);
				};
				J(i, (e) => {
					W(ie) && e(a);
				}), N(t), V(() => {
					Q(n, "aria-expanded", W(s)), q(r, W(s) ? "Hide parameters" : "Customize parameters");
				}), G("click", n, () => L(s, !W(s))), K(e, t);
			};
			J(hn, (e) => {
				n() && e(gn);
			});
			var _n = B(hn, 2), er = (e) => {
				var t = __(), n = la(t), r = R(n), i = B(R(r));
				X(i), N(r);
				var o = B(r, 2), s = B(R(o));
				X(s), N(o);
				var c = B(o, 2), l = B(R(c)), u = R(l);
				u.value = u.__value = "sft-dpo-lora";
				var d = B(u);
				d.value = d.__value = "sft-lora", N(l), tm(l), N(c), N(n);
				var f = B(n, 2);
				lp(f, 20, () => lh, (e) => e, (e, t) => {
					var n = d_(), r = {};
					V(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), N(f);
				var p = B(f, 2), m = R(p), h = B(R(m)), g = R(h);
				g.value = g.__value = "open_traffic";
				var _ = B(g);
				_.value = _.__value = "benchmark_tasks", N(h), tm(h), N(m);
				var v = B(m, 2), te = B(R(v)), ie = R(te);
				ie.value = ie.__value = "redact";
				var ae = B(ie);
				ae.value = ae.__value = "drop";
				var oe = B(ae);
				oe.value = oe.__value = "off", N(te), tm(te), N(v);
				var se = B(v, 2), j = B(R(se));
				X(j), N(se);
				var ce = B(se, 2), le = R(ce), ue = B(le);
				X(ue), N(ce), N(p);
				var M = B(p, 2), de = (e) => {
					var t = f_(), n = B(R(t));
					X(n), N(t), $(n, () => W(x), (e) => L(x, e)), K(e, t);
				}, fe = (e) => {
					var t = p_(), n = B(R(t));
					X(n), N(t), $(n, () => W(S), (e) => L(S, e)), K(e, t);
				};
				J(M, (e) => {
					W(b) === "benchmark_tasks" ? e(de) : e(fe, -1);
				});
				var me = B(M, 2), he = (e) => {
					var t = m_();
					lp(B(R(t), 2), 16, () => a().task_suite_paths.slice(0, 6), (e) => e, (e, t) => {
						var n = s_(), r = z(n, !0);
						V((e) => {
							Q(n, "title", t), q(r, e);
						}, [() => eg(t)]), G("click", n, () => {
							W(b) === "benchmark_tasks" ? L(x, gi(t)) : L(S, gi(t));
						}), K(e, n);
					}), N(t), K(e, t);
				};
				J(me, (e) => {
					a() && a().task_suite_paths.length > 0 && e(he);
				});
				var ge = B(me, 2), _e = R(ge);
				X(_e), pe(2), N(ge);
				var et = B(ge, 2), tt = R(et);
				X(tt), pe(2), N(et);
				var nt = B(et, 2), rt = (e) => {
					var t = g_(), n = la(t), r = R(n);
					X(r), pe(2), N(n);
					var i = B(n, 2), a = (e) => {
						var t = h_(), n = R(t), r = B(R(n));
						X(r), N(n);
						var i = B(n, 2), a = B(R(i));
						X(a), N(i);
						var o = B(i, 2), s = B(R(o));
						X(s), N(o), N(t), $(r, () => W(A), (e) => L(A, e)), $(a, () => W(ne), (e) => L(ne, e)), $(s, () => W(re), (e) => L(re, e)), K(e, t);
					};
					J(i, (e) => {
						W(k) && e(a);
					}), dm(r, () => W(k), (e) => L(k, e)), K(e, t);
				};
				J(nt, (e) => {
					W(ee) && e(rt);
				}), V((e) => q(le, `Max wall time (secs · ${e ?? ""}) `), [() => mh(W(O))]), $(i, () => W(y), (e) => L(y, e)), $(s, () => W(C), (e) => L(C, e)), nm(l, () => W(w), (e) => L(w, e)), nm(h, () => W(b), (e) => L(b, h.multiple ? dc(W(b), e) : e)), nm(te, () => W(T), (e) => L(T, e)), $(j, () => W(D), (e) => L(D, e)), $(ue, () => W(O), (e) => L(O, e)), dm(_e, () => W(E), (e) => L(E, e)), dm(tt, () => W(ee), (e) => L(ee, e)), K(e, t);
			};
			J(_n, (e) => {
				(!n() || W(s)) && e(er);
			});
			var tr = B(_n, 2), nr = R(tr), rr = B(nr, 2);
			N(tr), N(un), N(mt);
			var ir = B(mt, 2), ar = (e) => {
				var n = e1(), r = R(n), i = R(r), a = B(R(i), 2), o = z(a, !0);
				N(i);
				var s = B(i, 2), c = z(B(R(s)), !0);
				N(s), N(r);
				var l = B(r, 2), u = z(l, !0), d = B(l, 2), f = R(d), p = z(B(R(f), 2));
				N(f);
				var m = B(f, 2), h = z(B(R(m), 2), !0);
				N(m);
				var g = B(m, 2), _ = z(B(R(g), 2), !0);
				N(g);
				var v = B(g, 2), y = z(B(R(v), 2), !0);
				N(v);
				var b = B(v, 2), x = z(B(R(b), 2));
				N(b);
				var S = B(b, 2), C = z(B(R(S), 2), !0);
				N(S), N(d), N(n), V((e) => {
					Y(a, 1, `pill ${e ?? ""}`, "svelte-1hxpfyd"), q(o, t.distillReport.status), q(c, t.distillReport.recipe), q(u, t.distillReport.detail), q(p, `${t.distillReport.prepare_stats.kept_examples ?? ""} / min ${t.distillReport.min_examples ?? ""}`), q(h, t.distillReport.prepare_stats.kept_dpo_pairs), q(_, t.distillReport.prepare_stats.kept_recovered_drafts), q(y, t.distillReport.prepare_stats.skipped_eval_or_control_leak), q(x, `${t.distillReport.prepare_stats.redacted_turns ?? ""} /
              ${t.distillReport.prepare_stats.skipped_secret_turns ?? ""}`), q(C, t.distillReport.prepare_stats.capture_lines_read);
				}, [() => {
					var e = t.distillReport.status;
					return e === "dry_run_ready" || e === "started" || e === "completed" ? "good" : e === "insufficient_yield" || e === "preempted" ? "warn" : "bad";
				}]), K(e, n);
			};
			J(ir, (e) => {
				t.distillReport && e(ar);
			}), N(pt);
			var or = B(pt, 2), sr = R(or), cr = B(R(sr), 4), lr = R(cr), ur = B(R(lr));
			X(ur), N(lr);
			var dr = B(lr, 2), fr = (e) => {
				var t = t1();
				lp(B(R(t), 2), 16, () => a().capture_paths.slice(0, 6), (e) => e, (e, t) => {
					var n = s_(), r = z(n, !0);
					V((e) => {
						Q(n, "title", t), q(r, e);
					}, [() => eg(t)]), G("click", n, () => L(ue, gi(t))), K(e, n);
				}), N(t), K(e, t);
			};
			J(dr, (e) => {
				a() && a().capture_paths.length > 0 && e(fr);
			});
			var pr = B(dr, 2), mr = R(pr), hr = B(R(mr));
			X(hr), N(mr), N(pr);
			var gr = B(pr, 2), _r = R(gr);
			X(_r), pe(2), N(gr);
			var ei = B(gr, 2), ti = R(ei);
			X(ti), pe(2), N(ei);
			var ni = B(ei, 2), ri = R(ni), ii = B(ri, 2), ai = B(ii, 2);
			N(ni), N(cr);
			var oi = B(cr, 2), si = (e) => {
				var n = r1(), r = R(n), i = z(B(R(r), 2));
				N(r);
				var a = B(r, 2), o = z(B(R(a), 2));
				N(a);
				var s = B(a, 2), c = B(R(s), 2), l = z(c, !0);
				N(s);
				var u = B(s, 2), d = z(B(R(u), 2), !0);
				N(u);
				var f = B(u, 2), p = (e) => {
					var n = n1(), r = z(B(R(n), 2));
					N(n), V((e, t) => q(r, `${e ?? ""} →
                ${t ?? ""}`), [() => ah(t.captureSummary.oldest_ts_unix_secs), () => ah(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
				};
				J(f, (e) => {
					(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(p);
				}), N(n), V((e) => {
					q(i, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(o, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(c, 1, gf(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-1hxpfyd"), q(l, t.captureSummary.turns_with_secrets), q(d, e);
				}, [() => rh(t.captureSummary.file_bytes)]), K(e, n);
			};
			J(oi, (e) => {
				t.captureSummary && e(si);
			});
			var ci = B(oi, 2), li = (e) => {
				var n = i1(), r = R(n), i = B(R(r), 2), a = z(i, !0);
				N(r);
				var o = B(r, 2), s = R(o), c = z(B(R(s), 2));
				N(s);
				var l = B(s, 2), u = z(B(R(l), 2), !0);
				N(l);
				var d = B(l, 2), f = z(B(R(d), 2), !0);
				N(d), N(o), N(n), V(() => {
					Y(i, 1, `pill ${t.pruneSummary.dry_run ? "warn" : "good"}`, "svelte-1hxpfyd"), q(a, t.pruneSummary.dry_run ? "DRY RUN" : "APPLIED"), q(c, `${t.pruneSummary.lines_before ?? ""} → ${t.pruneSummary.lines_kept ?? ""}`), q(u, t.pruneSummary.lines_removed_age), q(f, t.pruneSummary.lines_removed_secrets);
				}), K(e, n);
			};
			J(ci, (e) => {
				t.pruneSummary && e(li);
			}), N(sr), N(or);
			var ui = B(or, 2), di = R(ui), fi = B(R(di), 4), pi = R(fi), mi = B(R(pi));
			ic(mi), N(pi);
			var hi = B(pi, 2), _i = R(hi), ea = B(R(_i));
			X(ea), N(_i);
			var ta = B(_i, 2), na = B(R(ta)), ra = R(na);
			ra.value = ra.__value = "auto";
			var ia = B(ra);
			ia.value = ia.__value = "chat";
			var aa = B(ia);
			aa.value = aa.__value = "tools";
			var oa = B(aa);
			oa.value = oa.__value = "completions";
			var sa = B(oa);
			sa.value = sa.__value = "text", N(na), tm(na), N(ta);
			var ca = B(ta, 2), ua = B(R(ca)), da = R(ua);
			da.value = da.__value = "redact";
			var fa = B(da);
			fa.value = fa.__value = "drop";
			var pa = B(fa);
			pa.value = pa.__value = "off", N(ua), tm(ua), N(ca), N(hi);
			var ma = B(hi, 2), ha = R(ma), ga = B(R(ha));
			X(ga), N(ha);
			var _a = B(ha, 2), eo = B(R(_a));
			X(eo), N(_a), N(ma);
			var to = B(ma, 2), no = R(to);
			X(no), pe(2), N(to);
			var ro = z(B(to, 2));
			N(fi);
			var io = B(fi, 2), ao = (e) => {
				var n = a1(), r = R(n), i = z(B(R(r), 2));
				N(r);
				var a = B(r, 2), o = z(B(R(a), 2));
				N(a);
				var s = B(a, 2), c = z(B(R(s), 2), !0);
				N(s);
				var l = B(s, 2), u = B(R(l), 2), d = z(R(u), !0);
				N(u), N(l), N(n), V(() => {
					q(i, `${t.ingestManifest.kept_examples ?? ""} / ${t.ingestManifest.kept_val_examples ?? ""}`), q(o, `${t.ingestManifest.redacted_turns ?? ""} / ${t.ingestManifest.skipped_secret_turns ?? ""}`), q(c, t.ingestManifest.skipped_invalid), q(d, t.ingestManifest.train_sft_sha256);
				}), K(e, n);
			};
			J(io, (e) => {
				t.ingestManifest && e(ao);
			}), N(di), N(ui);
			var oo = B(ui, 2);
			(function(e, t) {
				dt(t, !0), mp(e, lg);
				let n = /* @__PURE__ */ I(""), r = /* @__PURE__ */ I("staging/dataset"), i = /* @__PURE__ */ I("open_traffic"), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I("redact"), c = /* @__PURE__ */ I(!0), l = /* @__PURE__ */ I("Qwen/Qwen3-4B"), u = /* @__PURE__ */ I("sft-dpo-lora"), d = /* @__PURE__ */ I("staging/dataset/train_sft.jsonl"), f = /* @__PURE__ */ I("staging/dataset/train_dpo.jsonl"), p = /* @__PURE__ */ I("staging/job-run"), m = /* @__PURE__ */ I(!0), h = /* @__PURE__ */ P(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && (W(i) === "open_traffic" || W(a).trim().length > 0)), g = /* @__PURE__ */ P(() => t.busyOp === null && W(l).trim().length > 0 && W(d).trim().length > 0 && W(p).trim().length > 0 && (W(u) === "sft-lora" || W(f).trim().length > 0));
				var _ = cg(), v = R(_), y = B(R(v), 2), b = R(y), x = B(R(b));
				X(x), N(b);
				var S = B(b, 2), C = B(R(S)), w = R(C);
				w.value = w.__value = "open_traffic";
				var T = B(w);
				T.value = T.__value = "benchmark_tasks", N(C), tm(C), N(S);
				var E = B(S, 2), D = (e) => {
					var t = ng(), n = B(R(t));
					X(n), N(t), $(n, () => W(a), (e) => L(a, e)), K(e, t);
				}, ee = (e) => {
					var t = rg(), n = B(R(t));
					X(n), N(t), $(n, () => W(o), (e) => L(o, e)), K(e, t);
				};
				J(E, (e) => {
					W(i) === "benchmark_tasks" ? e(D) : e(ee, -1);
				});
				var O = B(E, 2), te = R(O), k = B(R(te));
				X(k), N(te);
				var A = B(te, 2), ne = B(R(A)), re = R(ne);
				re.value = re.__value = "redact";
				var ie = B(re);
				ie.value = ie.__value = "drop";
				var ae = B(ie);
				ae.value = ae.__value = "off", N(ne), tm(ne), N(A), N(O);
				var oe = B(O, 2), se = R(oe);
				X(se), pe(2), N(oe);
				var j = B(oe, 2), ce = R(j), le = B(ce, 2);
				N(j);
				var ue = B(j, 2), M = (e) => {
					var n = ag(), r = R(n), i = z(B(R(r), 2));
					N(r);
					var a = B(r, 2), o = z(B(R(a), 2));
					N(a);
					var s = B(a, 2), c = B(R(s), 2), l = z(c, !0);
					N(s);
					var u = B(s, 2), d = z(B(R(u), 2), !0);
					N(u);
					var f = B(u, 2), p = (e) => {
						var n = ig(), r = z(B(R(n), 2));
						N(n), V((e, t) => q(r, `${e ?? ""} →
                ${t ?? ""}`), [() => ah(t.captureSummary.oldest_ts_unix_secs), () => ah(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
					};
					J(f, (e) => {
						(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(p);
					}), N(n), V((e) => {
						q(i, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(o, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(c, 1, gf(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-17jdxoj"), q(l, t.captureSummary.turns_with_secrets), q(d, e);
					}, [() => rh(t.captureSummary.file_bytes)]), K(e, n);
				};
				J(ue, (e) => {
					t.captureSummary && e(M);
				}), N(y), N(v);
				var de = B(v, 2), fe = B(R(de), 2), me = R(fe), he = B(R(me));
				X(he), N(me);
				var ge = B(me, 2);
				lp(ge, 20, () => lh, (e) => e, (e, t) => {
					var n = og(), r = {};
					V(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), N(ge);
				var _e = B(ge, 2), et = B(R(_e)), tt = R(et);
				tt.value = tt.__value = "sft-dpo-lora";
				var nt = B(tt);
				nt.value = nt.__value = "sft-lora", N(et), tm(et), N(_e);
				var rt = B(_e, 2), it = B(R(rt));
				X(it), N(rt);
				var at = B(rt, 2), ot = (e) => {
					var t = sg(), n = B(R(t));
					X(n), N(t), $(n, () => W(f), (e) => L(f, e)), K(e, t);
				};
				J(at, (e) => {
					W(u) === "sft-dpo-lora" && e(ot);
				});
				var st = B(at, 2), ct = B(R(st));
				X(ct), N(st);
				var lt = B(st, 2), ut = R(lt);
				X(ut), pe(2), N(lt);
				var pt = z(B(lt, 2));
				N(fe), N(de), N(_), V((e) => {
					Z(ce, "disabled", e), Z(le, "disabled", !W(h)), Z(pt, "disabled", !W(g));
				}, [() => !W(n).trim() || t.busyOp !== null]), $(x, () => W(n), (e) => L(n, e)), nm(C, () => W(i), (e) => L(i, C.multiple ? dc(W(i), e) : e)), $(k, () => W(r), (e) => L(r, e)), nm(ne, () => W(s), (e) => L(s, ne.multiple ? dc(W(s), e) : e)), dm(se, () => W(c), (e) => L(c, e)), G("click", ce, () => t.onInspectCapture(W(n).trim())), G("click", le, async function() {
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
					await t.onPrepareDataset(e) && (L(d, `${e.out_dir}/train_sft.jsonl`), L(f, `${e.out_dir}/train_dpo.jsonl`));
				}), $(he, () => W(l), (e) => L(l, e)), nm(et, () => W(u), (e) => L(u, et.multiple ? dc(W(u), e) : e)), $(it, () => W(d), (e) => L(d, e)), $(ct, () => W(p), (e) => L(p, e)), dm(ut, () => W(m), (e) => L(m, e)), G("click", pt, async function() {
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
				}), K(e, _), ft();
			})(R(oo), {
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
			}), N(oo), N(ct), V((e) => {
				Q(pt, "hidden", !n() && W(o) !== "distill"), q(gt, n() ? "Quick Distill" : "One-Shot Distillation Wizard"), Z(nr, "disabled", !W(rt)), Z(rr, "disabled", !W(rt)), Q(or, "hidden", n() || W(o) !== "hygiene"), Z(ri, "disabled", e), Z(ii, "disabled", !W(it)), Z(ai, "disabled", !W(it)), Q(ui, "hidden", n() || W(o) !== "ingest"), Z(ro, "disabled", !W(at)), Q(oo, "hidden", n() || W(o) !== "manual");
			}, [() => !W(ue).trim() || t.busyOp !== null]), $(fn, () => W(v), (e) => L(v, e)), G("click", nr, () => ot(!0)), G("click", rr, () => ot(!1)), $(ur, () => W(ue), (e) => L(ue, e)), $(hr, () => W(M), (e) => L(M, e)), dm(_r, () => W(de), (e) => L(de, e)), dm(ti, () => W(fe), (e) => L(fe, e)), G("click", ri, () => t.onInspectCapture(W(ue).trim())), G("click", ii, () => st(!0)), G("click", ai, () => st(!1)), $(mi, () => W(me), (e) => L(me, e)), $(ea, () => W(he), (e) => L(he, e)), nm(na, () => W(ge), (e) => L(ge, na.multiple ? dc(W(ge), e) : e)), nm(ua, () => W(tt), (e) => L(tt, ua.multiple ? dc(W(tt), e) : e)), $(ga, () => W(_e), (e) => L(_e, e)), $(eo, () => W(et), (e) => L(et, e)), dm(no, () => W(nt), (e) => L(nt, e)), G("click", ro, async function() {
				let e = function(e) {
					let t = sh(e.inputPathsRaw), n = e.outDir.trim();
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
					inputPathsRaw: W(me),
					outDir: W(he),
					format: W(ge),
					valPath: W(_e),
					testPath: W(et),
					secretPolicy: W(tt),
					redactEmails: W(nt)
				});
				await t.onIngestDataset(e);
			}), K(e, ct), ft();
		})(ln, {
			get busyOp() {
				return W(s);
			},
			get simpleMode() {
				return W(e);
			},
			get preflight() {
				return W(u);
			},
			get profiles() {
				return W(d);
			},
			get discovered() {
				return W(f);
			},
			get captureSummary() {
				return W(b);
			},
			get pruneSummary() {
				return W(x);
			},
			get distillReport() {
				return W(S);
			},
			get ingestManifest() {
				return W(C);
			},
			onDistill: async function(e) {
				await A(e.dry_run ? "Dry-run distill" : "Start distillation", async () => {
					let n = await gm(t.host, "distill", e);
					L(S, n), t.host.notifications.show({
						title: e.dry_run ? `Dry-run: ${n.status}` : `Distill: ${n.status}`,
						description: n.detail,
						tone: n.status === "dry_run_ready" || n.status === "started" || n.status === "completed" ? "success" : "warning"
					});
				}) && !e.dry_run && W(S)?.job && L(r, "jobs");
			},
			onSaveProfile: async function(e) {
				return A("Save profile", async () => {
					let n = await gm(t.host, "save_profile", e);
					n.profiles.length > 0 && L(d, n.profiles.slice()), k("good", "Profile saved", `${n.profile.label} (${n.profile.id})`);
				});
			},
			onDeleteProfile: async function(e) {
				return A("Delete profile", async () => {
					let n = await gm(t.host, "delete_profile", { id: e });
					n.profiles.length > 0 && L(d, n.profiles.slice()), k("good", n.reset_to_builtin ? "Built-in profile reset" : "Profile deleted", n.deleted_id);
				});
			},
			onInspectCapture: function(e) {
				A("Inspect capture", async () => {
					L(b, await gm(t.host, "capture_inspect", { path: e }));
				});
			},
			onPruneCapture: async function(e) {
				await A(e.dry_run ? "Preview capture prune" : "Prune capture", async () => {
					let n = await gm(t.host, "capture_prune", e);
					L(x, n), t.host.notifications.show({
						title: n.dry_run ? "Prune dry-run complete" : "Capture pruned",
						description: `${n.lines_before} → ${n.lines_kept} lines`,
						tone: n.dry_run ? "info" : "success"
					});
				});
			},
			onIngestDataset: async function(e) {
				await A("Ingest dataset", async () => {
					let n = await gm(t.host, "ingest_dataset", e);
					L(C, n), t.host.notifications.show({
						title: "Dataset ingested",
						description: `${n.kept_examples} training examples written`,
						tone: "success"
					});
				});
			},
			onPrepareDataset: async function(e) {
				return A("Prepare dataset", async () => {
					await gm(t.host, "prepare", e), t.host.notifications.show({
						title: "Dataset prepared",
						description: e.out_dir,
						tone: "success"
					});
				});
			},
			onPlanJob: async function(e) {
				await A("Plan job", async () => {
					let n = await gm(t.host, "plan_job", e);
					t.host.notifications.show({
						title: "Job planned",
						description: n.id,
						tone: "success"
					});
				}) && L(r, "jobs");
			}
		});
	}
	N(F);
	var un = B(F, 2);
	(function(e, t) {
		dt(t, !0), mp(e, t2);
		let n = /* @__PURE__ */ I("Qwen/Qwen3-4B"), r = /* @__PURE__ */ I("staging/job-run/adapter"), i = /* @__PURE__ */ I("staging/job-run/export"), a = /* @__PURE__ */ I("Q4_K_M"), o = /* @__PURE__ */ P(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && W(i).trim().length > 0);
		var s = e2(), c = R(s), l = R(c), u = R(l), d = B(R(u), 2), f = (e) => {
			var n = iy(), r = z(R(n), !0);
			N(n), V(() => q(r, t.slot.slot_dir)), K(e, n);
		};
		J(d, (e) => {
			t.slot?.slot_dir && e(f);
		}), N(u);
		var p = B(u, 2), m = (e) => {
			var n = ay();
			V(() => Z(n, "disabled", t.busyOp !== null)), G("click", n, function(...e) {
				t.onRollback?.apply(this, e);
			}), K(e, n);
		};
		J(p, (e) => {
			t.slot?.rollback_available && e(m);
		}), N(l);
		var h = B(l, 2), g = (e) => {
			var n = my(), r = B(R(n), 2), i = R(r), a = z(i, !0), o = B(i, 2), s = (e) => {
				K(e, oy());
			}, c = (e) => {
				K(e, sy());
			};
			J(o, (e) => {
				t.slot.active_file_exists ? e(s) : e(c, -1);
			}), N(r);
			var l = B(r, 4), u = z(l, !0), d = B(l, 4), f = R(d), p = z(f, !0), m = B(f, 2), h = (e) => {
				K(e, cy());
			}, g = (e) => {
				K(e, ly());
			}, _ = (e) => {
				K(e, uy());
			};
			J(m, (e) => {
				t.slot.active_sha256_verified === !0 ? e(h) : t.slot.active_sha256_verified === !1 ? e(g, 1) : e(_, -1);
			}), N(d);
			var v = B(d, 4), y = R(v), b = (e) => {
				var n = fy(), r = la(n), i = z(r, !0), a = B(r, 2), o = (e) => {
					K(e, dy());
				};
				J(a, (e) => {
					t.slot.rollback_available || e(o);
				}), V(() => q(i, t.slot.previous_gguf)), K(e, n);
			}, x = (e) => {
				K(e, py());
			};
			J(y, (e) => {
				t.slot.previous_gguf ? e(b) : e(x, -1);
			}), N(v), N(n), V((e) => {
				q(a, t.slot.active_gguf ?? "—"), q(u, e), q(p, t.slot.active_sha256 ?? "—");
			}, [() => rh(t.slot.active_file_bytes)]), K(e, n);
		}, _ = (e) => {
			var n = hy(), r = z(B(R(n)), !0);
			pe(), N(n), V(() => q(r, t.slot?.slot_dir ?? "default slot")), K(e, n);
		};
		J(h, (e) => {
			t.slot?.has_active ? e(g) : e(_, -1);
		}), N(c);
		var v = B(c, 2), y = B(R(v), 4), b = R(y), x = B(R(b));
		X(x), N(b);
		var S = B(b, 2), C = B(R(S));
		X(C), N(S);
		var w = B(S, 2), T = B(R(w));
		X(T), N(w);
		var E = B(w, 2), D = B(R(E));
		X(D), N(E), N(y);
		var ee = B(y, 2);
		lp(ee, 20, () => lh, (e) => e, (e, t) => {
			var n = gy(), r = {};
			V(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), N(ee);
		var O = B(ee, 2);
		lp(O, 20, () => uh, (e) => e, (e, t) => {
			var n = gy(), r = {};
			V(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), N(O);
		var te = B(O, 2), k = z(te), A = B(te, 2), ne = (e) => {
			var n = _y(), r = la(n), i = B(R(r), 2), a = z(R(i), !0);
			N(i);
			var o = B(i, 4), s = z(R(o), !0);
			N(o);
			var c = B(o, 4), l = z(R(c), !0);
			N(c), N(r);
			var u = z(B(r, 2));
			V((e, n, r) => {
				q(a, t.exportPlan.fused_safetensors_dir), q(s, t.exportPlan.bf16_gguf), q(l, t.exportPlan.quant_gguf), q(u, `${e ?? ""}
${n ?? ""}
${r ?? ""}`);
			}, [
				() => t.exportPlan.convert_cmd.join(" "),
				() => t.exportPlan.quantize_cmd.join(" "),
				() => t.exportPlan.serve_verify_cmd.join(" ")
			]), K(e, n);
		};
		J(A, (e) => {
			t.exportPlan && e(ne);
		}), N(v), N(s), V(() => Z(k, "disabled", !W(o))), $(x, () => W(n), (e) => L(n, e)), $(C, () => W(r), (e) => L(r, e)), $(T, () => W(i), (e) => L(i, e)), $(D, () => W(a), (e) => L(a, e)), G("click", k, function() {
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
				baseModel: W(n),
				adapterDir: W(r),
				workDir: W(i),
				quantType: W(a)
			}));
		}), K(e, s), ft();
	})(R(un), {
		get slot() {
			return W(h);
		},
		get busyOp() {
			return W(s);
		},
		get exportPlan() {
			return W(E);
		},
		onRollback: le,
		onPreviewExportPlan: function(e) {
			A("Export plan", async () => {
				L(E, await gm(t.host, "export_plan", e));
			});
		}
	}), N(un), N(ue), V((e) => {
		gp(ue, e), q(he, t.page.label), Y(nt, 1, gf(["mode-btn", W(n) === "simple" && "active"]), "svelte-1qah6rb"), Q(nt, "aria-pressed", W(n) === "simple"), Y(rt, 1, gf(["mode-btn", W(n) === "advanced" && "active"]), "svelte-1qah6rb"), Q(rt, "aria-pressed", W(n) === "advanced"), Z(it, "disabled", W(s) !== null), Y(ct, 1, gf(["tab", W(r) === "jobs" && "active"]), "svelte-1qah6rb"), Q(ct, "aria-current", W(r) === "jobs" ? "page" : void 0), q(ut, `Jobs (${W(m).length ?? ""})`), Y(gt, 1, gf(["tab", W(r) === "distill" && "active"]), "svelte-1qah6rb"), Q(gt, "aria-current", W(r) === "distill" ? "page" : void 0), q(_t, W(n) === "simple" ? "Quick Distill" : "Distill & Data"), Q(cn, "hidden", W(n) !== "advanced" || W(r) !== "evaluate"), Q(F, "hidden", W(r) !== "distill"), Q(un, "hidden", W(n) !== "advanced" || W(r) !== "slot");
	}, [() => tg(t.host.appearance)]), G("click", nt, () => a("simple")), G("click", rt, () => a("advanced")), G("click", it, () => te(!0, !1)), G("click", ct, () => L(r, "jobs")), G("click", gt, () => L(r, "distill")), K(e, ue), ft();
}
rc(["click"]);
// node_modules/svelte/src/reactivity/set.js
var l4 = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], u4 = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], d4 = !1, f4 = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ I(0);
	#n = /* @__PURE__ */ I(0);
	#r = pl || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		d4 || this.#a();
	}
	#i(e) {
		return pl === this.#r ? /* @__PURE__ */ I(e) : ci(e);
	}
	#a() {
		d4 = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of l4) t[e] = function(...t) {
			return W(this.#t), n[e].apply(this, t);
		};
		for (let r of u4) t[r] = function(...t) {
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
p4 = /* @__PURE__ */ n("<section class=\"guardrails svelte-1d3b9og\"><header class=\"hdr svelte-1d3b9og\"><h3 class=\"svelte-1d3b9og\"> </h3> <p class=\"sub svelte-1d3b9og\">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class=\"grid svelte-1d3b9og\"><label class=\"field toggle svelte-1d3b9og\"><input type=\"checkbox\" class=\"svelte-1d3b9og\"/> <span>Preempt active training immediately when local inference starts</span></label> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-resume\">Auto-resume idle cooldown (s, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-resume\" type=\"number\" min=\"0\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-temp\">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-temp\" type=\"number\" min=\"0\" max=\"110\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-min-disk\">Min free disk headroom (GiB, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-min-disk\" type=\"number\" min=\"0\" max=\"10000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-power\">Max Jetson INA3221 power (mW, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-power\" type=\"number\" min=\"0\" max=\"1000000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-wall\">Max wall time per job (s, 0 or 60–604800)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-wall\" type=\"number\" min=\"0\" max=\"604800\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div></div></section>"), m4 = {
	hash: "svelte-1d3b9og",
	code: ".guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:12px;padding:14px 16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.sub.svelte-1d3b9og {color:var(--md-muted);font-size:0.85rem;margin:0;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;font-size:0.85rem;gap:6px;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type=\"number\"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 10px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}input.svelte-1d3b9og:focus-visible,\n  button.svelte-1d3b9og:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}"
};
function h4(e, t) {
	dt(t, !0), mp(e, m4);
	function n(e, t) {
		return t === "preempt_on_inference" ? !!(e.preempt_on_inference ?? !0) : Number(e[t] ?? 0);
	}
	let r = /* @__PURE__ */ I({}), i = /* @__PURE__ */ I({}), a = new f4(), o = /* @__PURE__ */ P(() => {
		let e = t.host.config.visible.settings ?? {};
		return {
			preempt_on_inference: W(r).preempt_on_inference ?? n(e, "preempt_on_inference"),
			auto_resume_idle_secs: W(r).auto_resume_idle_secs ?? n(e, "auto_resume_idle_secs"),
			max_temp_celsius: W(r).max_temp_celsius ?? n(e, "max_temp_celsius"),
			min_free_disk_gib: W(r).min_free_disk_gib ?? n(e, "min_free_disk_gib"),
			max_power_mw: W(r).max_power_mw ?? n(e, "max_power_mw"),
			max_wall_secs: W(r).max_wall_secs ?? n(e, "max_wall_secs")
		};
	});
	function s(e) {
		let t = W(i)[e];
		return t === void 0 ? W(o)[e] : t;
	}
	function c(e, t) {
		L(i, {
			...W(i),
			[e]: t
		});
	}
	function l(e) {
		if (!(e in W(i))) return;
		let t = { ...W(i) };
		delete t[e], L(i, t);
	}
	async function u(e, o) {
		a.add(e);
		try {
			let a = await t.host.config.requestMutation({
				plugin: t.host.plugin.name,
				settings: { [e]: o }
			}), s = a?.settings && Object.hasOwn(a.settings, e) ? n(a.settings, e) : o;
			L(r, {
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
				description: ch(n),
				tone: "error"
			});
		} finally {
			a.delete(e);
		}
	}
	var d = p4(), f = R(d), p = z(R(f), !0);
	pe(2), N(f);
	var m = B(f, 2), h = R(m), g = R(h);
	X(g), pe(2), N(h);
	var _ = B(h, 2), v = B(R(_), 2), y = R(v);
	X(y);
	var b = B(y, 2);
	N(v), N(_);
	var x = B(_, 2), S = B(R(x), 2), C = R(S);
	X(C);
	var w = B(C, 2);
	N(S), N(x);
	var T = B(x, 2), E = B(R(T), 2), D = R(E);
	X(D);
	var ee = B(D, 2);
	N(E), N(T);
	var O = B(T, 2), te = B(R(O), 2), k = R(te);
	X(k);
	var A = B(k, 2);
	N(te), N(O);
	var ne = B(O, 2), re = B(R(ne), 2), ie = R(re);
	X(ie);
	var ae = B(ie, 2);
	N(re), N(ne), N(m), N(d), V((e, n, r, i, a, o, s, c, l, u, f, m, h) => {
		gp(d, e), q(p, t.section.title), function(e, t) {
			var n = lm(e);
			n.checked !== (n.checked = t ?? void 0) && (e.checked = t);
		}(g, n), Z(g, "disabled", r), cm(y, i), Z(b, "disabled", a), cm(C, o), Z(w, "disabled", s), cm(D, c), Z(ee, "disabled", l), cm(k, u), Z(A, "disabled", f), cm(ie, m), Z(ae, "disabled", h);
	}, [
		() => tg(t.host.appearance),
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
		() => a.has("max_wall_secs")
	]), G("change", g, (e) => {
		let t = e.currentTarget.checked;
		c("preempt_on_inference", t), u("preempt_on_inference", t);
	}), G("input", y, (e) => c("auto_resume_idle_secs", Number(e.currentTarget.value))), G("click", b, () => u("auto_resume_idle_secs", s("auto_resume_idle_secs"))), G("input", C, (e) => c("max_temp_celsius", Number(e.currentTarget.value))), G("click", w, () => u("max_temp_celsius", s("max_temp_celsius"))), G("input", D, (e) => c("min_free_disk_gib", Number(e.currentTarget.value))), G("click", ee, () => u("min_free_disk_gib", s("min_free_disk_gib"))), G("input", k, (e) => c("max_power_mw", Number(e.currentTarget.value))), G("click", A, () => u("max_power_mw", s("max_power_mw"))), G("input", ie, (e) => c("max_wall_secs", Number(e.currentTarget.value))), G("click", ae, () => u("max_wall_secs", s("max_wall_secs"))), K(e, d), ft();
}
rc([
	"change",
	"input",
	"click"
]);
// src/register-mesh-plugin-ui.ts
async function r(e) {
	return {
		pages: { jobs: ({ element: e, host: t, page: n }) => {
			let r = df(c4, {
				target: e,
				props: {
					host: t,
					page: n
				}
			});
			return { unmount: () => mf(r) };
		} },
		configSections: { guardrails: ({ element: e, host: t, section: n }) => {
			let r = df(h4, {
				target: e,
				props: {
					host: t,
					section: n
				}
			});
			return { unmount: () => mf(r) };
		} }
	};
}
export { r as registerMeshPluginUi };
