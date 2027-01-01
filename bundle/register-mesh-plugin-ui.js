// node_modules/svelte/src/internal/shared/utils.js
var ae = Array.isArray, et = Array.prototype.indexOf, tf = Array.prototype.includes, r4 = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible, d = Object.prototype.hasOwnProperty, f = () => {};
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
var m = 2048, h = 4096, g = 8192, _ = 16384, v = 32768, y = 1 << 25, b = 65536, x = 1 << 19, S = 1 << 28, C = 1 << 21, w = 1 << 22, T = 1 << 23, E = 1 << 26, D = Symbol("$state"), ee = Symbol("component"), O = Symbol("legacy props"), k = Symbol("attributes"), te = Symbol("class"), ne = Symbol("style"), re = Symbol("text"), ie = Symbol("form reset"), e = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), 
// node_modules/svelte/src/constants.js
oe = {}, A = Symbol("uninitialized");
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
function N(e) {
	if (e === null) throw se(), oe;
	return M = e;
}
function de() {
	return N(/* @__PURE__ */ sa(M));
}
function P(e) {
	if (j) {
		if (/* @__PURE__ */ sa(M) !== null) throw se(), oe;
		M = e;
	}
}
function fe(e = 1) {
	if (j) {
		for (var t = e, n = M; t--;) n = /* @__PURE__ */ sa(n);
		M = n;
	}
}
function pe(e = !0) {
	for (var t = 0, n = M;;) {
		if (ga(n) === 8) {
			var r = ao(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ sa(n);
		e && io(n), n = i;
	}
}
function me(e) {
	if (!e || ga(e) !== 8) throw se(), oe;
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
var at = ~(m | h);
function ot(e, t) {
	e.f = e.f & at | t;
}
function st(e) {
	e.f & 512 || e.edges === null ? ot(e, 0) : ot(e, h);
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
		r: U,
		l: null
	};
}
function dt(e) {
	var t = ct, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) go(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, ct = t.p, ft(e);
}
function ft(e = {}) {
	return i(e, ee, { value: !0 }), e;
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
	var t = 2 | m;
	return U !== null && (U.f |= x), {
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
		v: A,
		wv: 0,
		parent: U,
		ac: null
	};
}
/*#__NO_SIDE_EFFECTS__*/
function F(e) {
	let t = /* @__PURE__ */ gt(e);
	return el(t), t;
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
		for (var n = 0; n < t.length; n += 1) cs(t[n]);
	}
}
function tn(e) {
	var t = U, n = e.parent;
	if (!lc && n !== null && e.v !== A && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), st(e), e.v;
	gc(n);
	try {
		return en(e), uu(e);
	} finally {
		gc(t);
	}
}
function nn(e) {
	if (su(e)) {
		var t = _n?.records, n = t?.get(e), r = n === void 0 ? null : au(e);
		if (n !== void 0 && nu(n.deps, n.dv, r)) {
			if (ou(r)) return;
			t.delete(e), hu(e, n);
		} else tn(e);
	}
}
function rn(e) {
	return e;
}
function an(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && rd(t);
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
				wv: eu(),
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
			for (let e of i) e.f & 6144 && c.schedule(e, h);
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
		var g = cn;
		if (this.#n?.size || this.#o.length !== 0 && g === null || this.#C(), g !== null && un !== null) for (let [e, t] of un.reverted_values) g.previous.get(e)?.wv !== t.wv && un.reverted_values.delete(e);
		return g;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : su(i) && rd(i);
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
			r !== 0 && (this.#v(n, n.dv === null ? h : r), ot(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === A && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & T) !== 0,
			assigned: (e.f & E) !== 0
		}), a !== void 0 && this.previous.set(e, a)), lc ? pn(e) : a !== void 0 && (un?.reverted_values.set(e, a), un?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : eu(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & w) !== 0
		};
		this.current.set(e, s), gr && (_r ??= /* @__PURE__ */ new Set()).add(e), mn?.set(e, s), n && gl(), gn?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			gl(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | T : e.f & ~T, e.f & 2 && (e.f |= E, st(e));
		}(e, s), n || (ar++, this.mark(e, m, i));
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
		e !== null && e.size !== 0 && (cd(() => {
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
			if (i || s !== U) {
				var l = (c & m) === 0;
				if (_o && c & 131072) {
					if (!this.is_fork) {
						l && ot(s, t);
						var u = s;
						ii.size === 0 && rt(ai), ii.set(u, this);
					}
				} else if (c & 2) {
					l && ot(s, t);
					var d = s;
					gn?.delete(d), d.mv !== ar && (d.mv = ar, this.mark(d, h, n));
				} else if (l) {
					var f = s;
					c & 16 && ei !== null && (ot(f, t), ei.add(f)), n === null ? this.schedule(f, t) : (ot(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		er = e, ln === this || !this.started && !this.is_fork && e === H || !this.started && !this.is_fork && this.prev === null && this.next === null && _n === null ? this.#x(e, t) : (e.f & 2097152 || (t = h), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || ot(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && hu(n, r), _u(n));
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
		if (!(i.f & 24576) && !cn?.is_skipped(i) && !ni(i) && su(i)) {
			ei = /* @__PURE__ */ new Set();
			var a = il;
			if (rd(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && ls(i), ei?.size > 0) {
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
							n.f & 24576 || cn?.is_skipped(n) || rd(n);
						}
					}
				} finally {
					ti = s, ei?.clear(), un = o;
				}
			}
			if (il !== a && cn !== null && _r !== null) for (let e of _r) {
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
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || ot(t, h), su(t) === !1) || pi(e);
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
function I(e, t) {
	let n = ci(e, t);
	return el(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function li(e, t = !1, n = !0) {
	let r = ci(e);
	return t || (r.equals = ge), r;
}
function ui(e) {
	if (H !== null) {
		var t = H.f;
		(t & 131072 || !mc && t & 4194322) && pt() && (_c === null || !_c.has(e)) && function(e) {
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
		(e.f & 67110914) == 2050 && tn(e), a.capture(e, t, r, !1, n), pt() && U !== null && !(U.f & 6240) && function(e) {
			pc !== null && (rl ??= []).push(e);
		}(e);
	} else lc && pn(e);
	return t;
}
function pi(e) {
	ui(e), mi(e);
}
function mi(e) {
	di(e, e.v + 1);
}
function hi(e) {
	return ((lc && e.wv <= uc ? un?.reverted_values.get(e) : void 0) ?? mn?.get(e) ?? e).v;
}
function gi(e) {
	if (typeof e != "object" || !e || D in e || ee in e) return e;
	let t = l(e);
	if (t !== s && t !== c) return e;
	var n = /* @__PURE__ */ new Map(), r = ae(e), i = /* @__PURE__ */ I(0), o = null, f = ul, p = (e) => {
		if (ul === f) return e();
		var t = H, n = ul;
		hc(null), dl(f);
		var r = e();
		return hc(t), dl(n), r;
	};
	r && n.set("length", /* @__PURE__ */ I(e.length, o));
	var m = (e, t) => p(() => {
		var e = t?.writable ? t.value : A, n = /* @__PURE__ */ I(e, o);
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
			} else if (hn(r) === A) return lc && pn(r, i), !0;
			return di(r, A), mi(i), !0;
		},
		get(r, i, s) {
			if (i === D) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? a(r, i) : void 0;
				(!l || u?.writable || !u && H !== null) && (c = p(() => /* @__PURE__ */ I(u ? gi(r[i]) : A, o)), n.set(i, c));
			}
			if (c !== void 0) {
				var d = W(c);
				return d === A ? Reflect.get(t, i, s) : d;
			}
			return Reflect.get(r, i, s);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && H !== null && (i = m(t, r), n.set(t, i)), i !== void 0) {
				var a = W(i);
				if (a === A) return;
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
			return i !== void 0 || (U !== null || H !== null) && (!s || a(e, r)?.writable) ? (i === void 0 && (i = p(() => /* @__PURE__ */ I(s ? gi(e[r]) : A, o)), n.set(r, i)), W(i) !== A || r in t) : s;
		},
		set(e, o, c, l) {
			ui(i);
			var d = n.get(o), f = a(e, o), h = d === void 0 ? f !== void 0 : hn(d) !== A;
			if (!h && f === void 0 && o in e && (!(a(t, o) ?? a(s, o))?.writable || !u(e))) return !0;
			if (r && o === "length") for (var g = c; g < hn(d); g += 1) {
				var _ = n.get(g + "");
				_ === void 0 && g in e && (_ = m(g + "", a(e, g)), n.set(g + "", _)), _ !== void 0 && di(_, A);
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
				return t === void 0 || hi(t) !== A;
			});
			for (var [r, a] of n) hi(a) !== A && !d.call(e, r) && t.push(r);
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
var ta, na = t, ra = t;
function ia() {
	return document.createTextNode("");
}
function aa() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function oa(e) {
	return na.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function sa(e) {
	return ra.call(e);
}
function R(e, t) {
	if (!j) return /* @__PURE__ */ oa(e);
	var n = /* @__PURE__ */ oa(M);
	if (n === null) n = no(M, ia());
	else if (t && ga(n) !== 3) {
		var r = ia();
		return ro(n, r), N(r), r;
	}
	return t && ha(n), N(n), n;
}
function ca(e, t = !1) {
	if (!j) {
		var n = /* @__PURE__ */ oa(e);
		return n instanceof Comment && ao(n) === "" ? /* @__PURE__ */ sa(n) : n;
	}
	if (t) {
		if (ga(M) !== 3) {
			var r = ia();
			return M && ro(M, r), N(r), r;
		}
		ha(M);
	}
	return M;
}
function z(e, t = !1) {
	if (!j) return /* @__PURE__ */ oa(e);
	var n = R(e, t);
	return P(e), n;
}
function B(e, t = 1, n = !1) {
	let r = j ? M : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ sa(r);
	if (!j) return r;
	if (n) {
		if (ga(r) !== 3) {
			var a = ia();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : ro(r, a), N(a), a;
		}
		ha(r);
	}
	return N(r), r;
}
function la(e) {
	e.textContent = "";
}
function ua() {
	return ti !== null && (U.f & v) !== 0;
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
	var t = U;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	mo(e, t);
}
function mo(e, t) {
	if (e === oe) throw e;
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
	var n = U;
	n !== null && n.f & 8192 && (e |= g);
	var r = {
		ctx: ct,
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
		r: mt
	}, i = r;
	if (e & 4) nr === null ? fr.ensure().schedule(r, m) : nr.push(r);
	else if (t !== null) {
		try {
			rd(r);
		} catch (e) {
			throw cs(r), e;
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
function go(e) {
	return ho(4, e);
}
var _o = !1;
function es(e) {
	return ho(4, e);
}
function ts(e, t = 0) {
	return ho(t, e);
}
function V(e, t = [], n = [], r = []) {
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
function ns(e, t = 0) {
	return ho(16 | t, e);
}
function rs(e) {
	return ho(32 | x, e);
}
function is(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = lc, r = uc, i = un, a = H;
		dc(!0), hc(null);
		try {
			t.call(null);
		} catch (t) {
			mo(t, e.parent);
		} finally {
			dc(n, r), dn(i), hc(a);
		}
	}
}
function as(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && ls(r), ss(r)) : cs(r, t), r = i;
	}
}
function os(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (ls(t), ss(t)) : t.f & 32 || cs(t), t = n;
	}
}
function ss(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = dr.length - 1; t >= 0; t--) e.wv >= dr[t] && ur[t].push(e);
	}(e);
}
function cs(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (function(e, t) {
		for (; e !== null;) {
			var n = e === t ? null : /* @__PURE__ */ sa(e);
			io(e), e = n;
		}
	}(e.nodes.start, e.nodes.end), n = !0), e.f |= y, as(e, t && !n), nd(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	is(e), e.f ^= y, e.f |= _;
	var i = e.parent;
	i !== null && i.first !== null && ls(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ls(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)), e.prev = e.next = null;
}
function us(e, t, n = !0) {
	var r = [];
	e.f |= 256, ds(e, r, !0);
	var i = () => {
		n && cs(e), t && t();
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
function ds(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= g;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 268435520)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				ds(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function fs(e) {
	if (e.f & 8448) {
		var t = (e.f & S) === 0;
		t && (e.f &= -257), ps(e, !0, t);
	}
}
function ps(e, t, n) {
	e.f &= ~g, e.f & 6144 && fr.ensure().schedule(e, h);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 268435776 || ps(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function ms(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ sa(n);
		no(t, n), n = i;
	}
}
// node_modules/svelte/src/internal/client/legacy.js
var hs = null, 
// node_modules/svelte/src/internal/client/dom/elements/event-roots.js
gs = /* @__PURE__ */ new Set(), _s = /* @__PURE__ */ new Set(), ec = null;
function tc(e) {
	for (var t = 0; t < e.length; t++) gs.add(e[t]);
	for (var n of _s) n(e);
}
// node_modules/svelte/src/internal/client/dom/elements/misc.js
function nc(e) {
	j && /* @__PURE__ */ oa(e) !== null && la(e);
}
var rc = /* @__PURE__ */ new WeakSet();
function ic() {
	{
		let e = ac;
		ec === null && (ec = e, Node.prototype.addEventListener.call(document, "reset", e, !0), tc(["reset"]));
	}
}
function ac(e) {
	if (!(e.target instanceof HTMLFormElement) || rc.has(e)) return;
	let t = e.target;
	rc.add(e), Promise.resolve().then(function n() {
		if (e.eventPhase !== Event.NONE) setTimeout(n);
		else if (rc.delete(e), !e.defaultPrevented) {
			var r = Reflect.get(HTMLFormElement.prototype, "elements", t);
			for (let e of r) e[ie]?.();
		}
	});
}
function oc(e, t, n, r = n) {
	e.addEventListener(t, () => {
		(function(e) {
			var t = Node.prototype.getRootNode.call(e);
			t !== document && Node.prototype.addEventListener.call(t, "reset", ac, !0);
		})(e), (
		// node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
		function(e) {
			var t = H, n = U;
			hc(null), gc(null);
			try {
				return e();
			} finally {
				hc(t), gc(n);
			}
		})(n);
	});
	let i = e[ie];
	e[ie] = i ? () => {
		i(), r(!0);
	} : () => r(!0), ic();
}
function sc(e, t) {
	return typeof t == "object" && t ? e.some((e) => e === t || _i(e) === t) : e.includes(t);
}
function cc(e, t) {
	if (ae(e) && t.some((e) => typeof e == "object" && !!e)) {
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
var lc = !1, uc = 0;
function dc(e, t = il) {
	lc = e, uc = t;
}
var fc = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, H = null, pc = null, mc = !1;
function hc(e) {
	H = e;
}
var U = null;
function gc(e) {
	U = e;
}
var _c = null;
function el(e) {
	H !== null && (H.f & 2097152 || H.f & 2) && (_c ??= /* @__PURE__ */ new Set()).add(e);
}
var tl = null, nl = null, rl = null, il = 1, al = [], ol = 1, sl = 1;
function cl() {
	return sl - ol - (tl === null ? 0 : tl.length);
}
var ll = 0, ul = 0;
function dl(e) {
	ul = e;
}
var fl = 0, pl = null, ml = 0, hl = 0;
function gl() {
	(fl !== 0 || mn !== null) && (pl?.clear(), hl++, ml = or());
}
function _l() {
	fl = 0, pl = null;
}
function eu(e = !1) {
	return e || gl(), ++il;
}
function tu(e) {
	return mn === null ? (e.f & 2 && nn(e), e.wv) : e.f & 2 ? rn(e).wv : (mn.get(e) ?? e).wv;
}
function nu(e, t, n = null) {
	if (e !== null) {
		fl !== 0 && mn !== null && (fl += t.length) > 1e5 && (pl ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = tu(e[r]);
			if (ou(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function ru(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (ou(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (mn === null ? nn(a) : o = rn(a), ou(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (ru(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (tu(a) > t) return !0;
	}
	return !1;
}
function iu(e) {
	return !!(e.f & 4194320) && _n?.get_record(e) || e;
}
function au(e) {
	var t = e.f & 2 ? e.parent : e;
	return ou(t) ? null : t;
}
function ou(e) {
	return e !== null && !!(e.f & 16384);
}
function su(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = au(e);
	if (t & 67108864) {
		if (ru(e.deps, e.wv, n)) return !0;
	} else {
		var r = iu(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (fl !== 0 && (t & 514) == 2 && mn === null) {
			var o = e, s = ml;
			if (o.mv === s) return !1;
			if (!nu(i, a, n)) return !0;
			s === ml && !ou(n) && (o.mv = s);
		} else if (!nu(i, a, n)) return !0;
	}
	return ou(n) || t & 512 && ot(e, 0), !1;
}
function cu(e, t, n, r = m) {
	var i = e.reactions;
	if (i !== null && !(_c !== null && _c.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, cu(s, t, n, h);
		} else t === o && fr.ensure().schedule(t, r);
	}
}
var lu = null;
function uu(e) {
	var t = tl, n = ol, r = nl, i = rl, a = H, o = pc, s = _c, c = ct, l = mc, u = ul, d = e.f, f = e.deps;
	ol = sl, rl = nl = tl = null, H = d & 96 ? null : e, _c = null, pc = e, lt(e.ctx), mc = !1, ul = ++ll;
	var p = lu;
	lu = null;
	try {
		e.f |= C;
		var m = (0, e.fn)();
		if (e.f |= v, fu(e, d, m, !1), rl !== null && pt() && !mc && sl > ol && !(e.f & 6146)) for (var h = or(), g = 0; g < rl.length; g++) cu(rl[g], e, h);
		return rl !== null && a !== null && a === o && a !== e && (i === null ? i = rl : i.push(...rl)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = po(t);
		} finally {
			fu(e, d, _, _ === t);
		}
		return _;
	} finally {
		lu?.signal, tl !== null && du(tl, tl.length), f !== null && du(f, cl()), e.f ^= C, sl = ol, ol = n, tl = t, nl = r, rl = i, H = a, pc = o, _c = s, lt(c), mc = l, ul = u, lu = p;
	}
}
function du(e, t) {
	if (ol === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = al.pop();
}
function fu(e, t, n, r) {
	var i = e.deps, a = sl - ol, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && lc) (function(e, t, n, r, i) {
			for (var a = 0, o = cl(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : tl[s - o];
				a = Math.max(a, sd(c));
			}
			fc = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & E) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && mn === null && on !== null && on.next !== null && mu(e, t), tl === null && mn === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && pu(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : _n !== null && _n === cn, o = e.deps, s = o, c = cl();
			(tl !== null || c !== o?.length) && (s = c === 0 ? tl : o.slice(0, c).concat(tl ?? []));
			var l = (!a && mn === null ? e.dv : nl) ?? [];
			if (mn === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (mn.get(d) ?? d).wv;
			}
			if (mn !== null && t & 2) {
				var f = e, p = mn.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || mu(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || gu(e), h = H !== null && !mc && !!(e.f & 512), g = e.edges;
			if (a && g !== null) {
				if (tl !== null) {
					e.edges = g = g.slice();
					for (d of tl) tf.call(g, d) || (g.push(d), h && (d.reactions ??= []).push(e));
				}
			} else if (!m && g === o) {
				if (g !== null) for (u = c; u < g.length; u++) td(e, g[u]);
				if (h && tl !== null) for (d of tl) (d.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var _ = new Set(s);
				if (m) for (var v = on; v !== null; v = v.next) for (d of v.records?.get(e)?.deps ?? []) _.add(d);
				var y = m ? Array.from(_) : s;
				for (d of g ?? []) _.delete(d) || td(e, d);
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
					ac: lu
				} : {
					deps: s,
					dv: l,
					ac: lu
				});
			} else e.deps = s, e.dv = l, t & 2 && (pu(e, r, i), _n?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function pu(e, t, n) {
	var r = e.f & ~E;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = eu(!0), r = n ? r | T : r & ~T), e.f = r, st(e);
}
function mu(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = on; i !== null; i = i.next) i !== _n && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & T) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function hu(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | T : n.f & ~T) & ~E, st(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function gu(e) {
	for (var t = on; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function _u(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || gu(e))) {
		for (var r of t) n !== null && tf.call(n, r) || td(e, r);
		e.edges = n;
	}
}
function ed(e, t) {
	var n = e.reactions ??= [];
	tf.call(n, t) || n.push(t);
}
function td(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = et.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (tl === null || !tf.call(tl, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, gn?.delete(a)), a.v !== A && st(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), nd(t), as(t));
		}(a), nd(a);
	}
}
function nd(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) td(e, t[n]);
}
function rd(e) {
	var t = e.f;
	if (!(t & 16384)) {
		ot(e, 0);
		var n = U;
		U = e;
		try {
			if (t & 16777232 ? os(e) : as(e), is(e), e.f & 16384) return;
			var r = uu(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = il);
		} finally {
			U = n;
		}
	}
}
async function id() {
	await Promise.resolve(), pr();
}
function W(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	hs?.add(e);
	var i = null, a = !1;
	if (H !== null && !mc && !(U !== null && U.f & 16384) && (_c === null || !_c.has(e))) {
		r = n && !(e.f & 512) && !!(H.f & 512);
		var o = H.deps;
		if (H.f & 2097152) e.rv < ol && (ol !== 1 && al.push(e.rv), e.rv = sl++, tl === null ? (o === null || o[e.rv - ol] !== e) && (tl = [e]) : tl.push(e)), a = !0;
		else {
			i = H;
			var s = H.edges;
			s !== null && tf.call(s, e) || (H.edges = s === null ? [e] : [...s, e]), ed(e, H);
		}
	}
	if (lc) {
		var c = od(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = !(t & 32768) && u.edges === null;
		if (r && (u.f |= 512), !(t & 512) && !d) {
			var f = fl === 0;
			f && (fl = 1, ml = or());
			try {
				mn === null ? nn(u) : l = rn(u);
			} finally {
				f && _l(), r && (an(u), ad(u));
			}
		} else mn === null ? nn(u) : l = rn(u);
		if (l !== void 0 && a) {
			var p = e.rv - ol, m = nl ??= Array(p + 1), h = m[p];
			h === void 0 ? m[p] = l.wv : h !== l.wv && (m[p] = -1);
		}
	} else mn !== null && (l = mn.get(e));
	if (i !== null && function(e, t, n) {
		var r = iu(e), i = r.deps;
		r.dv === null || i !== null && tf.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function ad(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) ed(t, e), t.f & 2 && !(t.f & 512) && (an(t), ad(t));
}
function od(e) {
	var t = e.wv > uc ? void 0 : un?.reverted_values.get(e);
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
		var d = sd(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (tn(e), r = fc, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function sd(e) {
	return (od(e) ?? mn?.get(e) ?? e).wv;
}
function cd(e) {
	var t = mc;
	try {
		return mc = !0, e();
	} finally {
		mc = t;
	}
}
[.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")];
var ld = ["touchstart", "touchmove"];
function ud(e) {
	return ld.includes(e);
}
// node_modules/svelte/src/internal/client/dom/elements/events.js
var dd = Symbol("events"), fd = Symbol("propagation stopped at");
function G(e, t, n) {
	(t[dd] ??= {})[e] = n;
}
var pd = /* @__PURE__ */ new Map(), md = null, hd = !1;
function gd(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[fd] === t)) {
		n || delete e[fd];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		md = e, hd || (hd = !0, setTimeout(() => {
			hd = !1, md = null;
		}));
		var c = 0, l = md === e && e[dd];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[dd] = t;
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
			hc(null), gc(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[dd]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[fd] = t);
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
				s = null, e[dd] = t, delete e.currentTarget, hc(f), gc(p);
			}
		}
	}
}
// node_modules/svelte/src/internal/client/dom/reconciler.js
var _d = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
// node_modules/svelte/src/internal/client/dom/template.js
function ef(e, t) {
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
		if (j) return ef(M, null), M;
		r === void 0 && (r = function(e) {
			var t, n = da("template");
			return n.innerHTML = (t = e.replaceAll("<!>", "<!---->"), _d?.createHTML(t) ?? t), n.content;
		}(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ oa(r)));
		var t = function(e, t) {
			return document.importNode(e, t);
		}(r, !0);
		return n ? ef(/* @__PURE__ */ oa(t), eo(t)) : ef(t, t), t;
	};
}
function nf(e = "") {
	if (!j) {
		var t = function(e) {
			return document.createTextNode(e);
		}(e + "");
		return ef(t, t), t;
	}
	var n = M;
	return ga(n) === 3 ? ha(n) : (ro(n, n = ia()), N(n)), ef(n, n), n;
}
function rf() {
	if (j) return ef(M, null), M;
	var e = fa(), t = pa(""), n = aa();
	return no(e, t), no(e, n), ef(t, n), e;
}
function K(e, t) {
	if (j) {
		var n = U;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = M), de();
	} else e !== null && ro(e, t);
}
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var af = b | x, of = class {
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
		}, this.parent = U.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = ns(() => {
			if (j) {
				let e = me(this.#t);
				if (de(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, af), j && (this.#e = M);
	}
	#u() {
		var e = j;
		try {
			this.#a = rs(() => this.#r(this.#e));
		} catch (t) {
			e && ce(!0), this.error(t);
		}
	}
	#d(e) {
		let t = cd(() => this.#n.failed), { reset: n, invoke_onerror: r } = this.#f(e);
		rt(r), t && (this.#s = rs(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0, n && function(e) {
				throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
			}(), this.#s !== null && us(this.#s, () => {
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
		return (this.#i.f & (_ | y)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = rs(() => {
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
		var t = U, n = H, r = ct;
		gc(this.#i), hc(this.#i), lt(this.#i.ctx);
		try {
			return fr.ensure().with_view(e);
		} finally {
			gc(t), hc(n), lt(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		this.is_pending = !1, this.#o && us(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (ro(this.#e, this.#c), null);
	}
	queue_effects(e) {
		for (let t of this.#l) ot(t, m), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function q(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[re] ??= ao(e)) && (e[re] = n, e.nodeValue = `${n}`);
}
function sf(e, t) {
	return function(e, t) {
		var n = le;
		ue(!1);
		try {
			return cf(e, t);
		} finally {
			ue(n);
		}
	}(e, t);
}
function cf(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = function(e) {
		fr.ensure();
		let t = ho(64 | x, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? us(t, () => {
				cs(t), n(void 0);
			}) : (cs(t), n(void 0));
		});
	}(() => {
		var o = n ?? no(t, aa());
		new of(o, { pending: () => {} }, (t) => {
			ut({});
			var n = ct;
			if (a && (n.c = a), i && (r.$$events = i), j && ef(t, null), l = e(t, r) || ft(), j && (U.nodes.end = M, M === null || ga(M) !== 8 || ao(M) !== "]")) throw se(), oe;
			dt();
		}, s);
		var u = c ? null : function(e) {
			var t = /* @__PURE__ */ new Set(), n = (n) => {
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					if (ec !== null && i === "reset") for (let t of [e, Node.prototype.getRootNode.call(e)]) Node.prototype.addEventListener.call(t, i, ec, !0);
					else if (!t.has(i)) {
						t.add(i);
						var a = ud(i);
						for (let t of [e, document]) {
							var o = pd.get(t);
							o === void 0 && (o = /* @__PURE__ */ new Map(), pd.set(t, o));
							var s = o.get(i);
							s === void 0 ? (Node.prototype.addEventListener.call(t, i, gd, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
						}
					}
				}
			};
			return n(r4(gs)), _s.add(n), () => {
				for (var r of t) for (let t of [e, document]) {
					var i = pd.get(t), a = i.get(r);
					--a == 0 ? (Node.prototype.removeEventListener.call(t, r, gd), i.delete(r), i.size === 0 && pd.delete(t)) : i.set(r, a);
				}
				_s.delete(n);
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
	return lf.set(l, u), l;
}
var lf = /* @__PURE__ */ new WeakMap();
function uf(e, t) {
	let n = lf.get(e);
	return n ? (lf.delete(e), n(t)) : Promise.resolve();
}
// node_modules/svelte/src/internal/client/dom/blocks/branches.js
var df = class {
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
			if (e && t.is_skipped(e)) ot(e, m), this.#c(t);
			else {
				var n = this.#e.get(t), r = this.#t.get(n);
				if (r) fs(r), this.#r.delete(n);
				else {
					var i = this.#n.get(n);
					i && (this.#t.set(n, i.effect), this.#n.delete(n), io(eo(i.fragment)), ro(this.anchor, i.fragment), r = i.effect, r.f &= ~S, fs(r));
				}
				this.#c(t);
				for (let [e, t] of this.#t) {
					if (e === n || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var n = fa();
							ms(t, n), t.f |= S, fs(t), no(n, aa()), this.#n.set(e, {
								effect: t,
								fragment: n
							});
						} else cs(t);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !r ? (this.#r.add(e), us(t, i, !1)) : i();
				}
			}
		}
	}
	#c = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (cs(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = cn, r = ua();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = fa(), a = aa();
				no(i, a);
				var o = rs(() => t(a));
				o.f |= S, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, rs(() => t(this.anchor)));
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
	j && (r = M, de());
	var i = new df(e);
	function a(e, t) {
		if (j) {
			var n = me(r);
			if (e !== parseInt(n.substring(1))) {
				var a = pe();
				N(a), i.anchor = a, ce(!1), i.ensure(e, t), ce(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	ns(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? b : 0);
}
// node_modules/svelte/src/internal/shared/attributes.js
function ff(e) {
	return typeof e == "object" ? function(e) {
		var t = [], n = /* @__PURE__ */ new Map();
		function r(e) {
			var r = t.length;
			if (t.push(e), !pf.test(e)) {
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
				} else if (ae(e)) for (var s = 0; s < e.length; s++) a(e[s]);
				else if (typeof e == "object") for (var c in e) {
					var l = e[c];
					if (l && c) a(c);
					else if (l === !1) for (var u of c.split(pf)) {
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
var pf = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function mf(e, t) {
	for (var n = 0; (n = e.indexOf(t, n)) >= 0;) {
		var r = n + t.length;
		if ((n === 0 || pf.test(e[n - 1])) && (r === e.length || pf.test(e[r]))) {
			if (r === e.length) return e.substring(0, n - 1);
			e = e.substring(0, n) + e.substring(r + 1);
		} else n = r;
	}
	return e;
}
function hf(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function gf(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function _f(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function ep(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? _f(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= S, ms(a, fa()), fs(a), a !== e.effect.last && (lp(e, a.prev, a.next), lp(e, e.effect.last, a), lp(e, a, null))) : cs(t[i], n);
	}
}
function tp(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var np = /* @__PURE__ */ new WeakMap(), rp = {};
function ip() {
	var e = np.get(mt ?? rp);
	if (e) return e;
	var t = aa();
	return np.set(mt ?? rp, t), t;
}
function ap(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = j ? N(/* @__PURE__ */ oa(c)) : no(c, aa());
	}
	j && de();
	var l = null, u = /* @__PURE__ */ _t(() => {
		var e = n();
		return ae(e) ? e : e == null ? [] : r4(e);
	}), d = /* @__PURE__ */ new Map(), f = 0;
	function p(e) {
		if (!(g.effect.f & 16384)) {
			if (g.pending.delete(e), f === 1) return;
			var n = W(u);
			g.fallback = l, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = op(e.effect.first), l, u = null, d, f = [], p = [], m, h, g, _;
				if (a) for (_ = 0; _ < o; _ += 1) m = t[_], h = i(m, _), (g = s.get(h).e).f & 268435456 || (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
				for (_ = 0; _ < o; _ += 1) {
					if (m = t[_], h = i(m, _), g = s.get(h).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(g), t.done.delete(g);
					if (g.f & 8192 && (fs(g), a && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), g.f & 268435456) {
						if (g.f ^= S, a && g.nodes?.a?.unfix(), g === c) cp(g, null, n), fs(g);
						else {
							var v = u ? u.next : c;
							g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), lp(e, u, g), lp(e, g, v), cp(g, v, n), fs(g), u = g, f = [], p = [], c = op(u.next);
							continue;
						}
					}
					if (g !== c) {
						if (l !== void 0 && l.has(g)) {
							if (f.length < p.length) {
								var y = p[0], b;
								u = y.prev;
								var x = f[0], C = f[f.length - 1];
								for (b = 0; b < f.length; b += 1) cp(f[b], y, n);
								for (b = 0; b < p.length; b += 1) l.delete(p[b]);
								lp(e, x.prev, C.next), lp(e, u, x), lp(e, C, y), c = y, u = C, --_, f = [], p = [];
							} else l.delete(g), cp(g, c, n), lp(e, g.prev, g.next), lp(e, g, u === null ? e.effect.first : u.next), lp(e, u, g), u = g;
							continue;
						}
						for (f = [], p = []; c !== null && c !== g;) (l ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = op(c.next);
						if (c === null) continue;
					}
					g.f & 268435456 || f.push(g), u = g, c = op(g.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (ep(e, r4(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var w = [];
					if (l !== void 0) for (g of l) g.f & 8192 || w.push(g);
					for (; c !== null;) !(c.f & 268443648) && c !== e.fallback && w.push(c), c = op(c.next);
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
								us(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											ep(e, r4(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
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
								ep(e, t, !s);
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
			}(g, n, o, t, r), l !== null && (n.length === 0 ? l.f & 268435456 ? (l.f ^= S, cp(l, null, o)) : fs(l) : us(l, () => {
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
				!(e ??= _f(g)).has(t) && !tp(g, t) && cs(t);
			}
			t = n;
		}
	}
	var g = {
		effect: ns(() => {
			var e = ++f === 1, c = W(u), h = c.length;
			let g = !1;
			j && me(o) === "[!" != (h === 0) && (o = pe(), N(o), ce(!1), g = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = cn, y = ua() || !1, b = 0; b < h; b += 1) {
				j && ga(M) === 8 && ao(M) === "]" && (o = M, g = !0, ce(!1));
				var x = c[b], C = r(x, b), w = e ? null : s.get(C);
				w ? (w.v && fi(w.v, x), w.i && fi(w.i, b), y && v.unskip_effect(w.e)) : (w = sp(s, e ? o : ip(), x, C, b, i, t, n), e || (w.e.f |= S), y && v.unskip_new_effect(w.e), s.set(C, w)), _.add(C);
			}
			if (h === 0 && a && !l && (e ? l = rs(() => a(o)) : (l = rs(() => a(ip())), l.f |= S, y && v.unskip_new_effect(l))), y && l !== null && (h === 0 ? v.unskip_effect(l) : v.skip_effect(l)), h > _.size && function(e) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}({
				a: "",
				b: "",
				value: ""
			}), j && h > 0 && N(pe()), !e || y) {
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
function op(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function sp(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? ci(n) : /* @__PURE__ */ li(n, !1, !1) : null, l = o & 2 ? ci(i) : null;
	return {
		v: c,
		i: l,
		e: rs(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function cp(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 268435456) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ sa(r);
		if (ro(a, r), r === i) return;
		r = o;
	}
}
function lp(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/svelte/src/internal/client/dom/css.js
function up(e, t) {
	es(() => {
		e = U?.parent?.nodes?.start ?? e;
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
	if (j || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) for (var i of Object.keys(n)) n[i] ? r = r ? r + " " + i : i : r.length && (r = mf(r, i));
			return r === "" ? null : r;
		}(n, r, a);
		j && s === oo(e, "class") || (s == null ? so(e, "class") : t ? e.className = s : ma(e, "class", s)), e[te] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && fo(e, c, l);
	}
	return a;
}
// node_modules/svelte/src/internal/client/dom/elements/style.js
function dp(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? uo(e, i) : lo(e, i, a, r));
	}
}
function fp(e, t, n, r) {
	var i = e[ne];
	if (j || i !== t) {
		var a = function(e, t) {
			if (t) {
				var n = "", r, i;
				if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
					e = String(e).trim();
					var a = !1, o = 0, s = [];
					r && s.push(...Object.keys(r).map(gf)), i && s.push(...Object.keys(i).map(gf));
					var c = 0, l = "", u = null;
					let t = e.length;
					for (var d = 0; d <= t; d++) {
						var f = e[d];
						if (a) a === f && (a = !1);
						else if (f === "/" && e[d + 1] === "*") {
							var p = e.indexOf("*/", d + 2);
							if (p === -1) break;
							l += e.slice(c, d), d = p + 1, c = d + 1;
						} else f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" ? o-- : o === 0 && (f === ":" && u === null ? u = gf((l + e.slice(c, d)).trim()) : (f === ";" || d === t) && (u !== null && !s.includes(u) && (l += e.slice(c, d), n += " " + l.trim() + ";"), c = d + 1, l = "", u = null));
					}
				}
				return r && (n += hf(r)), i && (n += hf(i, !0)), (n = n.trim()) === "" ? null : n;
			}
			return e == null ? null : String(e);
		}(t, r);
		j && a === oo(e, "style") || (a == null ? so(e, "style") : function(e, t) {
			e.style.cssText = t;
		}(e, a)), e[ne] = t;
	} else r && (Array.isArray(r) ? (dp(e, n?.[0], r[0]), dp(e, n?.[1], r[1], "important")) : dp(e, n, r));
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function pp(e, t) {
	t ? co(e, "selected") || ma(e, "selected", "") : so(e, "selected");
}
function mp(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!ae(t)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var r of e.options) r.selected = sc(t, _p(r));
	} else {
		for (r of e.options) if (ea(_p(r), t)) {
			e.size > 1 && !r.selected ? e.selectedIndex = r.index : r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function hp(e) {
	var t = new MutationObserver((t) => {
		t.every(em) || ("__defaultValue" in e && function(e, t) {
			var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
			if (!r || ae(i)) {
				e.selectedIndex;
				for (var a of e.options) {
					var o = _p(a);
					pp(a, r ? sc(i, o) : ea(o, n));
				}
			}
		}(e, !1), "__value" in e && mp(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), function(e) {
		let t = ho(0, null);
		return ot(t, 0), t.teardown = e, t;
	}(() => {
		t.disconnect();
	});
}
function gp(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	oc(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), _p);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && _p(o);
		}
		n(a), e.__value = a, cn !== null && r.add(cn);
	}), es(() => {
		var a = t();
		if (e === document.activeElement && r.has(_n)) {
			if (e.multiple && ae(a)) for (let e = 0; e < a.length; e++) a[e];
		} else {
			if (mp(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = _p(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function _p(e) {
	return "__value" in e ? e.__value : e.value;
}
function em(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/svelte/src/internal/client/dom/elements/attributes.js
var tm = Symbol("is custom element"), nm = Symbol("is html"), rm = e ? "link" : "LINK";
function X(e) {
	if (j) {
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
		e[ie] = n, rt(n), ic();
	}
}
function Z(e, t, n) {
	var r = am(e);
	t in r && r[t] === n || (r[t] = n, e[t] = n);
}
function im(e, t) {
	var n = am(e);
	n.value === (n.value = t ?? void 0) || mt == null && typeof t == "string" && e.value === t || function(e, t) {
		t == null && typeof e.value == "number" ? e.removeAttribute("value") : e.value = t ?? "";
	}(e, t);
}
function Q(e, t, n, r) {
	var i = am(e);
	if (!(j && (i[t] = oo(e, t), t === "src" || t === "srcset" || t === "href" && _a(e) === rm))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? so(e, t) : typeof n != "string" && function(e) {
			var t = oo(e, "is"), n = t || _a(e), r = om.get(n);
			if (r) return r;
			r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || om.set(n, r);
			for (var i, a = e, s = Element.prototype; s !== a;) {
				for (var c in i = o(a)) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
				a = l(a);
			}
			return r;
		}(e).has(t) ? e[t] = n : (!j || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && ma(e, t, n));
	}
}
function am(e) {
	return e[k] ??= {
		[tm]: _a(e).includes("-"),
		[nm]: mt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var om = /* @__PURE__ */ new Map();
// node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function $(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	oc(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = cm(e) ? lm(a) : a, n(a), cn !== null && r.add(cn), await id(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (j && e.defaultValue !== e.value || cd(t) == null && e.value) && (n(cm(e) ? lm(e.value) : e.value), cn !== null && r.add(cn)), ts(() => {
		var n = t();
		e === document.activeElement && r.has(_n) || cm(e) && n === lm(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function sm(e, t, n = t) {
	oc(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (j && e.defaultChecked !== e.checked || cd(t) == null) && n(e.checked), ts(() => {
		e.checked = !!t();
	});
}
function cm(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function lm(e) {
	return e === "" ? null : +e;
}
// node_modules/svelte/src/internal/client/reactivity/store.js
var um = !1;
// node_modules/svelte/src/internal/client/reactivity/props.js
function dm(e, t, n, r) {
	var i = !!(n & 8), o = !!(n & 16), s = r, c = !0, l = void 0, u = () => o ? (l ??= /* @__PURE__ */ gt(r), W(l)) : (c && (c = !1, s = o ? cd(r) : r), s);
	let d;
	if (i) {
		var f = D in e || O in e;
		d = a(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = function(e) {
		var t = um;
		try {
			return um = !1, [e(), um];
		} finally {
			um = t;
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
		ta = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		na = a(t, "firstChild").get, ra = a(t, "nextSibling").get, u(e) && (e[te] = void 0, e[k] = null, e[ne] = void 0, e.__e = void 0), u(n) && (n[re] = void 0);
	}
})(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// src/lib/api.ts
async function fm(e, t, n = {}, r) {
	return await e.network.json(`tools/${t}`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(n),
		signal: r
	});
}
function pm(e) {
	throw Error(`Unhandled JobPhase: ${String(e)}`);
}
function mm(e) {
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
		default: return pm(e);
	}
}
function hm(e) {
	return e === "succeeded";
}
function gm(e) {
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
function _m(e) {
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
function eh(e) {
	return e == null || !Number.isFinite(e) || e < 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} GiB` : `${Math.round(e)} MiB`;
}
function th(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = /* @__PURE__ */ new Date(e * 1e3);
	return Number.isNaN(t.getTime()) ? "—" : t.toISOString().replace("T", " ").slice(0, 16) + "Z";
}
function nh(e, t = "") {
	return Number.isFinite(e) ? `${e > 0 ? "+" : ""}${e.toFixed(1)}${t}` : "—";
}
function rh(e) {
	return e.split(/\r?\n|,/).map((e) => e.trim()).filter((e) => e.length > 0);
}
function ih(e) {
	return e instanceof Error ? e.message : String(e);
}
// src/lib/profiles.ts
var ah = [
	"Qwen/Qwen3-4B",
	"Qwen/Qwen3-1.7B",
	"Qwen/Qwen3-8B",
	"Qwen/Qwen2.5-3B-Instruct",
	"meta-llama/Llama-3.2-3B-Instruct"
], oh = [
	"Q4_K_M",
	"Q5_K_M",
	"Q6_K",
	"Q8_0",
	"BF16"
], sh = [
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
function ch(e, t) {
	return e.find((e) => e.id === t) ?? sh.find((e) => e.id === t) ?? e[0] ?? sh[0];
}
function lh(e) {
	if (!e.builtin) return !1;
	let t = sh.find((t) => t.id === e.id);
	return t ? e.label !== t.label || e.hardware_hint !== t.hardware_hint || e.base_model !== t.base_model || e.recipe !== t.recipe || e.secret_policy !== t.secret_policy || e.recover_verified_drafts !== t.recover_verified_drafts || e.min_examples !== t.min_examples || e.max_wall_secs !== t.max_wall_secs || e.export_gguf !== t.export_gguf || e.quant_type !== t.quant_type : !1;
}
function uh(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = Math.round(e / 60), n = Math.floor(t / 60), r = t % 60;
	return n === 0 ? `${t}m` : r === 0 ? `${n}h` : `${n}h ${r}m`;
}
function dh(e) {
	return e?.os === "macos" && e?.arch === "aarch64";
}
function fh(e) {
	if (!e) return {
		profile: "edge",
		reason: "Safe default for 8–12 GB GPUs until hardware probe completes."
	};
	if (dh(e)) return {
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
var ph = "mesh-distill.ui-mode";
function mh(e) {
	if (!e) return "—";
	let t = e.split(/[\\/]/).filter(Boolean);
	return t[t.length - 1] ?? e;
}
// src/lib/theme.ts
function hh(e) {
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
var gh = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Benchmark tasks JSONL path <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), _h = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), eg = /* @__PURE__ */ n("<div class=\"span-2 svelte-17jdxoj\"><dt class=\"svelte-17jdxoj\">Time range</dt> <dd class=\"svelte-17jdxoj\"> </dd></div>"), tg = /* @__PURE__ */ n("<dl class=\"inspect-grid svelte-17jdxoj\"><div><dt class=\"svelte-17jdxoj\">Lines (valid / total)</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Synthesized / Multi-draft</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Turns with secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-17jdxoj\">File size</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <!></dl>"), ng = /* @__PURE__ */ n("<option></option>"), rg = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">DPO JSONL path <input class=\"svelte-17jdxoj\"/></label>"), ig = /* @__PURE__ */ n("<div class=\"two-col svelte-17jdxoj\"><section class=\"panel svelte-17jdxoj\" aria-label=\"Inspect and prepare captures\"><h3 class=\"svelte-17jdxoj\">Inspect &amp; Prepare Captures</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Verification mode <select class=\"svelte-17jdxoj\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <!> <div class=\"field-row svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Dataset output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Secret policy <select class=\"svelte-17jdxoj\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn svelte-17jdxoj\">Inspect</button> <button type=\"button\" class=\"btn primary svelte-17jdxoj\">Prepare Dataset</button></div> <!></div></section> <section class=\"panel svelte-17jdxoj\" aria-label=\"Plan new distillation job\"><h3 class=\"svelte-17jdxoj\">Plan New Distillation Job</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Base model <input list=\"md-plan-models\" class=\"svelte-17jdxoj\"/></label> <datalist id=\"md-plan-models\"></datalist> <label class=\"svelte-17jdxoj\">Recipe <select class=\"svelte-17jdxoj\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class=\"svelte-17jdxoj\">SFT JSONL path <input class=\"svelte-17jdxoj\"/></label> <!> <label class=\"svelte-17jdxoj\">Output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Export &amp; quantize GGUF after training</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn primary svelte-17jdxoj\">Plan Job</button></div></div></section></div>"), ag = {
	hash: "svelte-17jdxoj",
	code: ".two-col.svelte-17jdxoj {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-17jdxoj {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-17jdxoj h3:where(.svelte-17jdxoj) {font-size:1rem;margin:0;}.form.svelte-17jdxoj {display:grid;gap:10px;}.field-row.svelte-17jdxoj {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}.form.svelte-17jdxoj label:where(.svelte-17jdxoj) {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.form.svelte-17jdxoj label.chk:where(.svelte-17jdxoj) {align-items:center;display:flex;gap:8px;}input.svelte-17jdxoj,\n  select.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-17jdxoj:focus-visible,\n  select.svelte-17jdxoj:focus-visible,\n  .btn.svelte-17jdxoj:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-17jdxoj {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-17jdxoj {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-17jdxoj:disabled {cursor:not-allowed;opacity:0.5;}.inspect-grid.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(2, minmax(0, 1fr));margin:2px 0 0;padding:10px 12px;}.inspect-grid.svelte-17jdxoj dt:where(.svelte-17jdxoj) {color:var(--md-muted);font-size:0.78rem;}.inspect-grid.svelte-17jdxoj dd:where(.svelte-17jdxoj) {font-size:0.85rem;font-weight:600;margin:2px 0 0;}.span-2.svelte-17jdxoj {grid-column:1 / -1;}.warn-text.svelte-17jdxoj {color:var(--md-warn);}"
};
tc(["click"]);
// src/components/ProfilePicker.svelte
var og = /* @__PURE__ */ n("<span class=\"pill good svelte-wuhoor\">Recommended</span>"), sg = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Custom</span>"), cg = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Edited</span>"), lg = /* @__PURE__ */ n("<span class=\"pill warn svelte-wuhoor\">Unsaved</span>"), ug = /* @__PURE__ */ n("<span class=\"card-hw svelte-wuhoor\"> </span>"), dg = /* @__PURE__ */ n("<button type=\"button\" role=\"radio\"><div class=\"card-top svelte-wuhoor\"><span class=\"card-label svelte-wuhoor\"> </span> <div class=\"badges svelte-wuhoor\"><!> <!> <!></div></div> <!> <span class=\"card-summary svelte-wuhoor\"> </span></button>"), fg = /* @__PURE__ */ n("<div class=\"picker svelte-wuhoor\"><div class=\"picker-hdr svelte-wuhoor\"><span class=\"picker-title svelte-wuhoor\">Hardware Profile</span> <span class=\"picker-hint svelte-wuhoor\"> </span></div> <div class=\"grid svelte-wuhoor\" role=\"radiogroup\" aria-label=\"Hardware training profile\" tabindex=\"-1\"></div></div>"), pg = {
	hash: "svelte-wuhoor",
	code: ".picker.svelte-wuhoor {display:grid;gap:8px;}.picker-hdr.svelte-wuhoor {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.picker-title.svelte-wuhoor {color:var(--md-fg);font-size:0.85rem;font-weight:600;}.picker-hint.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.grid.svelte-wuhoor {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));}.card.svelte-wuhoor {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);cursor:pointer;display:grid;font:inherit;gap:4px;padding:10px 12px;text-align:left;}.card.selected.svelte-wuhoor {background:var(--md-panel-strong);border-color:var(--md-accent);}.card.svelte-wuhoor:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.card-top.svelte-wuhoor {align-items:center;display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;}.card-label.svelte-wuhoor {font-size:0.9rem;font-weight:600;}.badges.svelte-wuhoor {display:flex;flex-wrap:wrap;gap:4px;}.card-hw.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.card-summary.svelte-wuhoor {color:var(--md-fg);font-size:0.78rem;margin-top:2px;}.pill.svelte-wuhoor {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:1px 8px;}.pill.good.svelte-wuhoor {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-wuhoor {border-color:var(--md-warn);color:var(--md-warn);}"
};
tc(["keydown", "click"]);
// src/components/DistillWizardTab.svelte
var mg = /* @__PURE__ */ n("<div class=\"subtabs svelte-1hxpfyd\" role=\"tablist\" aria-label=\"Distillation and data tools\"><button type=\"button\" role=\"tab\">One-Shot Distill</button> <button type=\"button\" role=\"tab\">Capture Hygiene</button> <button type=\"button\" role=\"tab\">Dataset Ingest</button> <button type=\"button\" role=\"tab\">Manual Prepare &amp; Plan</button></div>"), hg = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button>"), gg = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\">Save as New Profile…</button> <!>", 1), _g = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-1hxpfyd\"> </button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Keep</button>", 1), e_ = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><!> <!></div>"), t_ = /* @__PURE__ */ n("<div class=\"subcard svelte-1hxpfyd\" aria-label=\"Save hardware profile\"><div class=\"panel-hdr svelte-1hxpfyd\"><h4 class=\"svelte-1hxpfyd\">Save Hardware Profile</h4> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Cancel</button></div> <p class=\"muted svelte-1hxpfyd\">Saves the current parameters to <code>profiles.json</code> (shared by CLI <code>--profile</code> and Web UI).</p> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Profile ID (lowercase, digits, - or _) <input placeholder=\"rtx4090-8b\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Display name <input placeholder=\"RTX 4090 8B Nightly\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Hardware note (optional) <input placeholder=\"24 GiB CUDA workstation\" class=\"svelte-1hxpfyd\"/></label></div> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Save Profile</button></div></div>"), n_ = /* @__PURE__ */ n("<div class=\"inline-warn svelte-1hxpfyd\" role=\"status\">Apple Silicon MLX currently supports <code>sft-lora</code> only — select <strong>Apple Silicon (MLX)</strong> or switch recipe to <code>sft-lora</code> before\n          launching training.</div>"), r_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\">Reset to profile defaults</button>"), i_ = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button> <!></div>"), a_ = /* @__PURE__ */ n("<option></option>"), o_ = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Benchmark tasks JSONL path (optional, defaults to fleet_sql_tasks.jsonl) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), s_ = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), c_ = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Base evaluation report JSON <input placeholder=\"staging/eval-base.json\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Evaluation tasks JSONL <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-1hxpfyd\"/></label></div>"), l_ = /* @__PURE__ */ n("<label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Auto-serve candidate GGUF for Go/No-Go gate &amp; automatic slot promotion</span></label> <!>", 1), u_ = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Work directory <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Base model <input list=\"md-distill-models\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Recipe <select class=\"svelte-1hxpfyd\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label></div> <datalist id=\"md-distill-models\"></datalist> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Verification mode <select class=\"svelte-1hxpfyd\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <label class=\"svelte-1hxpfyd\">Secret policy <select class=\"svelte-1hxpfyd\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label> <label class=\"svelte-1hxpfyd\">Min verified examples (yield gate) <input type=\"number\" min=\"1\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\"> <input type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-1hxpfyd\"/></label></div> <!> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Export &amp; quantize GGUF after training</span></label> <!>", 1), d_ = /* @__PURE__ */ n("<section class=\"panel svelte-1hxpfyd\" aria-label=\"Distillation preview or launch report\"><div class=\"panel-hdr svelte-1hxpfyd\"><div class=\"title-row svelte-1hxpfyd\"><h3 class=\"svelte-1hxpfyd\">Distill Result</h3> <span> </span></div> <span class=\"muted svelte-1hxpfyd\">Recipe: <code> </code></span></div> <p class=\"muted svelte-1hxpfyd\"> </p> <dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Kept SFT Examples</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Kept DPO Pairs</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Recovered Drafts</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Blocked Eval Leaks</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Redacted / Dropped Secrets</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Capture Lines Read</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div></dl></section>"), f_ = /* @__PURE__ */ n("<div class=\"span-2 svelte-1hxpfyd\"><dt class=\"svelte-1hxpfyd\">Timestamp Range</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div>"), p_ = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Valid / Total Lines</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Synthesized / Multi-Draft</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Turns With Secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-1hxpfyd\">File Size</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <!></dl>"), m_ = /* @__PURE__ */ n("<div class=\"subcard svelte-1hxpfyd\" aria-label=\"Capture prune result\"><div class=\"panel-hdr svelte-1hxpfyd\"><h4 class=\"svelte-1hxpfyd\">Prune Summary</h4> <span> </span></div> <dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Before → Kept</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Removed (Age)</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Removed (Secrets)</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div></dl></div>"), h_ = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Kept Train / Val</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Redacted / Dropped</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Skipped Invalid</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div class=\"span-2 svelte-1hxpfyd\"><dt class=\"svelte-1hxpfyd\">train_sft.jsonl SHA-256</dt> <dd class=\"svelte-1hxpfyd\"><code> </code></dd></div></dl>"), g_ = /* @__PURE__ */ n("<div class=\"stack svelte-1hxpfyd\"><!> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"One-shot distillation wizard\"><h3 class=\"svelte-1hxpfyd\"> </h3> <p class=\"muted svelte-1hxpfyd\"><!></p> <!> <!> <!> <!> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Capture JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1hxpfyd\"></textarea></label> <!> <!> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\">Dry-Run Yield Preview</button> <button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Start Distillation</button></div></div></section> <!></div> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"Capture inspection and retention pruning\"><h3 class=\"svelte-1hxpfyd\">Capture Inspection &amp; Pruning</h3> <p class=\"muted svelte-1hxpfyd\">Inspect MoA capture logs for secret hits and draft density, then atomically prune old or\n        secret-bearing turns (always preview with Dry-Run first).</p> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1hxpfyd\"/></label> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Max age in days (optional) <input type=\"number\" min=\"1\" placeholder=\"30\" class=\"svelte-1hxpfyd\"/></label></div> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Drop turns matching credential/secret patterns</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Also treat email addresses as sensitive</span></label> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\">Inspect File</button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Preview Prune (Dry-Run)</button> <button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Apply Prune</button></div></div> <!> <!></section></div> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"Ingest consented dataset\"><h3 class=\"svelte-1hxpfyd\">Ingest Consented External Dataset</h3> <p class=\"muted svelte-1hxpfyd\">Normalize consented <code>chat</code>, <code>tools</code>, <code>completions</code>, or <code>text</code> JSONL files into secret-scrubbed <code>train_sft.jsonl</code> with split\n        SHA-256 provenance.</p> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Input JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/consented-chat.jsonl\" class=\"svelte-1hxpfyd\"></textarea></label> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Output directory <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Input format <select class=\"svelte-1hxpfyd\"><option>auto (detect per line)</option><option>chat (messages[])</option><option>tools (messages[] + tools[])</option><option>completions (prompt + completion)</option><option>text (raw document)</option></select></label> <label class=\"svelte-1hxpfyd\">Secret policy <select class=\"svelte-1hxpfyd\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Validation JSONL path (optional) <input placeholder=\"/path/to/val.jsonl\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Test JSONL path (optional, hashed only) <input placeholder=\"/path/to/test.jsonl\" class=\"svelte-1hxpfyd\"/></label></div> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Also scrub or drop email addresses</span></label> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Ingest Dataset</button></div></div> <!></section></div> <div><!></div></div>"), __ = {
	hash: "svelte-1hxpfyd",
	code: ".stack.svelte-1hxpfyd {display:grid;gap:14px;}.subtabs.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.subtab.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.subtab.active.svelte-1hxpfyd {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.panel.svelte-1hxpfyd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}.panel.svelte-1hxpfyd h3:where(.svelte-1hxpfyd),\n  .subcard.svelte-1hxpfyd h4:where(.svelte-1hxpfyd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1hxpfyd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1hxpfyd {display:grid;gap:10px;}.field-row.svelte-1hxpfyd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hxpfyd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}input.svelte-1hxpfyd,\n  select.svelte-1hxpfyd,\n  textarea.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}textarea.svelte-1hxpfyd {resize:vertical;}input.svelte-1hxpfyd:focus-visible,\n  select.svelte-1hxpfyd:focus-visible,\n  textarea.svelte-1hxpfyd:focus-visible,\n  .btn.svelte-1hxpfyd:focus-visible,\n  .subtab.svelte-1hxpfyd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hxpfyd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-1hxpfyd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hxpfyd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hxpfyd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1hxpfyd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.subcard.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.metric-grid.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1hxpfyd dt:where(.svelte-1hxpfyd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1hxpfyd dd:where(.svelte-1hxpfyd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-1hxpfyd {grid-column:1 / -1;}.warn-text.svelte-1hxpfyd {color:var(--md-warn);}.inline-warn.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-warn);border-radius:var(--md-radius);color:var(--md-warn);font-size:0.85rem;padding:8px 12px;}.customize-row.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}"
};
tc(["click"]);
// src/components/EvaluateGateTab.svelte
var e1 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-91ll7b\">Use as Base</button> <button type=\"button\" class=\"btn svelte-91ll7b\">Use as Tuned</button>", 1), t1 = /* @__PURE__ */ n("<span class=\"muted svelte-91ll7b\"> </span>"), n1 = /* @__PURE__ */ n("<div class=\"seg win svelte-91ll7b\"></div>"), r1 = /* @__PURE__ */ n("<div class=\"seg tie svelte-91ll7b\"></div>"), i1 = /* @__PURE__ */ n("<div class=\"seg loss svelte-91ll7b\"></div>"), a1 = /* @__PURE__ */ n("<div class=\"wlt-box svelte-91ll7b\"><div class=\"panel-hdr svelte-91ll7b\"><span class=\"k svelte-91ll7b\">Paired Eval Win / Loss / Tie</span> <span class=\"muted svelte-91ll7b\"> </span></div> <div class=\"wlt-bar svelte-91ll7b\"><!> <!> <!></div></div>"), o1 = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><span> </span></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"><!></td></tr>"), s1 = /* @__PURE__ */ n("<div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Slice</th><th class=\"svelte-91ll7b\">Status</th><th class=\"svelte-91ll7b\">Count</th><th class=\"svelte-91ll7b\">Strict Pass Δ</th><th class=\"svelte-91ll7b\">Reasoning Δ</th><th class=\"svelte-91ll7b\">Grounding Δ</th><th class=\"svelte-91ll7b\">W / L / T</th></tr></thead><tbody></tbody></table></div>"), c1 = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Comparison verdict\"><div class=\"panel-hdr svelte-91ll7b\"><div class=\"title-row svelte-91ll7b\"><h3 class=\"svelte-91ll7b\">Gate Verdict</h3> <span> </span></div> <!></div> <div class=\"gate-pills svelte-91ll7b\" aria-label=\"Individual gate checks\"><span> </span> <span> </span> <span> </span> <span> </span> <span> </span></div> <dl class=\"delta-grid svelte-91ll7b\"><div><dt class=\"svelte-91ll7b\">Eval Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Reasoning Δ (/60)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Style Δ (/40)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Control Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Grounding Violation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Router Escalation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div></dl> <!> <!></section>"), l1 = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td></tr>"), u1 = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Live grading summary\"><h3 class=\"svelte-91ll7b\">Live Grade Summary</h3> <div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Split</th><th class=\"svelte-91ll7b\">Tasks</th><th class=\"svelte-91ll7b\">Strict Pass</th><th class=\"svelte-91ll7b\">Mean Score</th><th class=\"svelte-91ll7b\">Reasoning /60</th><th class=\"svelte-91ll7b\">Style /40</th><th class=\"svelte-91ll7b\">Grounding</th><th class=\"svelte-91ll7b\">Latency p50 / p95</th></tr></thead><tbody></tbody></table></div></section>"), d1 = /* @__PURE__ */ n("<div class=\"stack svelte-91ll7b\"><div class=\"two-col svelte-91ll7b\"><section class=\"panel svelte-91ll7b\" aria-label=\"Go/No-Go report comparison\"><h3 class=\"svelte-91ll7b\">Go/No-Go Gate Comparison</h3> <p class=\"muted svelte-91ll7b\">Compare Base vs. Tuned evaluation JSON reports against pre-registered reasoning, strict\n        pass, control non-regression, grounding, and per-slice gates.</p> <div class=\"form svelte-91ll7b\"><label class=\"svelte-91ll7b\">Base report JSON path <input placeholder=\"staging/eval-base.json\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Tuned report JSON path <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Min slice count (optional, default 6) <input type=\"number\" min=\"1\" placeholder=\"6\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Compare Reports</button></div></div></section> <section class=\"panel svelte-91ll7b\" aria-label=\"Live endpoint grader\"><h3 class=\"svelte-91ll7b\">Live Endpoint Grader</h3> <p class=\"muted svelte-91ll7b\">Grade any local OpenAI-compatible <code>/v1</code> endpoint on benchmark splits and save a\n        reproducible evaluation report.</p> <div class=\"form svelte-91ll7b\"><div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Endpoint base URL <input type=\"url\" placeholder=\"http://127.0.0.1:9337/v1\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Model ID <input placeholder=\"Qwen3-4B-Q4_K_M\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Benchmark tasks JSONL path <input class=\"svelte-91ll7b\"/></label> <div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Output report JSON path <input class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Splits <input placeholder=\"eval,control\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Local GGUF path (optional, binds model SHA-256) <input placeholder=\"staging/export/model-Q4_K_M.gguf\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Run Live Grade</button> <!></div></div></section></div> <!> <!></div>"), f1 = {
	hash: "svelte-91ll7b",
	code: ".stack.svelte-91ll7b {display:grid;gap:14px;}.two-col.svelte-91ll7b {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-91ll7b {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-91ll7b {align-items:center;display:flex;gap:10px;}.panel.svelte-91ll7b h3:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-91ll7b {color:var(--md-muted);font-size:0.85rem;margin:0;}.k.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.form.svelte-91ll7b {display:grid;gap:10px;}.field-row.svelte-91ll7b {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}label.svelte-91ll7b {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-91ll7b:focus-visible,\n  .btn.svelte-91ll7b:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-91ll7b,\n  .gate-pills.svelte-91ll7b {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-91ll7b:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-91ll7b {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-91ll7b {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-91ll7b {border-color:var(--md-bad);color:var(--md-bad);}.delta-grid.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px 14px;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));margin:0;padding:12px;}.delta-grid.svelte-91ll7b dt:where(.svelte-91ll7b) {color:var(--md-muted);font-size:0.78rem;}.delta-grid.svelte-91ll7b dd:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:2px 0 0;}.wlt-box.svelte-91ll7b {display:grid;gap:6px;}.wlt-bar.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:flex;height:10px;overflow:hidden;}.seg.win.svelte-91ll7b {background:var(--md-good);}.seg.tie.svelte-91ll7b {background:var(--md-border);}.seg.loss.svelte-91ll7b {background:var(--md-bad);}.table-wrap.svelte-91ll7b {overflow-x:auto;}table.svelte-91ll7b {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-91ll7b,\n  td.svelte-91ll7b {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;}th.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}"
};
tc(["click"]);
// src/components/LossSparkline.svelte
var p1 = /* @__PURE__ */ n("<div class=\"spark-wrap svelte-1p7ogni\"><div class=\"spark-meta svelte-1p7ogni\"><span class=\"k svelte-1p7ogni\"> </span> <span class=\"nums svelte-1p7ogni\"> <strong class=\"svelte-1p7ogni\"> </strong> </span></div> <svg class=\"spark svelte-1p7ogni\" preserveAspectRatio=\"none\" role=\"img\"><polyline fill=\"none\" stroke=\"var(--md-accent)\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\"></polyline></svg></div>"), m1 = {
	hash: "svelte-1p7ogni",
	code: ".spark-wrap.svelte-1p7ogni {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:6px;padding:10px 12px;}.spark-meta.svelte-1p7ogni {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.k.svelte-1p7ogni {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.nums.svelte-1p7ogni {color:var(--md-muted);font-size:0.85rem;}.nums.svelte-1p7ogni strong:where(.svelte-1p7ogni) {color:var(--md-fg);font-weight:600;}.spark.svelte-1p7ogni {display:block;height:56px;width:100%;}"
}, 
// src/components/JobsTab.svelte
h1 = (e, t = f, n = f) => {
	var r = n0(), i = ca(r), a = (e) => {
		var r = g1(), i = R(r);
		Q(i, "aria-valuemin", 0), Q(i, "aria-valuemax", 100);
		var a = z(i), o = B(i, 2), s = R(o), c = B(s), l = (e) => {
			var n = nf();
			V(() => q(n, `(${t().progress.completed ?? ""}/${t().progress.total ?? ""})`)), K(e, n);
		};
		J(c, (e) => {
			t().progress?.completed != null && t().progress?.total != null && e(l);
		}), P(o), P(r), V(() => {
			Q(i, "aria-label", `${t().id ?? ""} progress`), Q(i, "aria-valuenow", n()), fp(a, `width: ${n() ?? ""}%`), q(s, `${t().progress?.stage ?? ""} ${n() ?? ""}% `);
		}), K(e, r);
	}, o = (e) => {
		var n = _1(), r = z(n, !0);
		V(() => q(r, t().progress.stage)), K(e, n);
	}, s = (e) => {
		K(e, e0());
	};
	J(i, (e) => {
		n() === null ? t().progress?.stage ? e(o, 1) : e(s, -1) : e(a);
	});
	var c = B(i, 2), l = (e) => {
		var n = t0(), r = R(n), i = (e) => {
			var n = nf();
			V((e) => q(n, `loss ${e ?? ""}`), [() => t().progress.loss.toFixed(4)]), K(e, n);
		};
		J(r, (e) => {
			t().progress?.loss != null && e(i);
		});
		var a = B(r, 2), o = (e) => {
			K(e, nf("·"));
		};
		J(a, (e) => {
			t().progress?.loss != null && t().progress?.message && e(o);
		});
		var s = B(a, 2), c = (e) => {
			var n = nf();
			V(() => q(n, t().progress.message)), K(e, n);
		};
		J(s, (e) => {
			t().progress?.message && e(c);
		}), P(n), K(e, n);
	};
	J(c, (e) => {
		(t().progress?.loss != null || t().progress?.message) && e(l);
	}), K(e, r);
}, g1 = /* @__PURE__ */ n("<div class=\"prog svelte-66ywof\"><div class=\"bar svelte-66ywof\" role=\"progressbar\"><div class=\"fill svelte-66ywof\"></div></div> <span> <!></span></div>"), _1 = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\"> </span>"), e0 = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\">—</span>"), t0 = /* @__PURE__ */ n("<div class=\"muted svelte-66ywof\"><!> <!> <!></div>"), n0 = /* @__PURE__ */ n("<!> <!>", 1), r0 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">Loading distillation jobs…</p>"), i0 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">No distillation jobs yet. Use <strong>Distill &amp; Data</strong> or run <code>mesh-distill distill</code>.</p>"), a0 = /* @__PURE__ */ n("<div class=\"detail svelte-66ywof\"> </div>"), o0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-66ywof\"> </button>"), s0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\"> </button>"), c0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-66ywof\"> </button> <button type=\"button\" class=\"btn svelte-66ywof\">Keep</button>", 1), l0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\">Delete</button>"), u0 = /* @__PURE__ */ n("<tr><td class=\"svelte-66ywof\"><button type=\"button\" class=\"link svelte-66ywof\"> </button> <!> <!></td><td class=\"svelte-66ywof\"><div> </div> <div class=\"muted svelte-66ywof\"> </div></td><td class=\"svelte-66ywof\"><span> </span></td><td class=\"svelte-66ywof\"><!></td><td class=\"row-actions svelte-66ywof\"><!> <!> <!> <button type=\"button\" class=\"btn svelte-66ywof\"> </button> <!></td></tr>"), d0 = /* @__PURE__ */ n("<div class=\"table-wrap svelte-66ywof\"><table class=\"svelte-66ywof\"><thead><tr><th class=\"svelte-66ywof\">Job</th><th class=\"svelte-66ywof\">Model &amp; Recipe</th><th class=\"svelte-66ywof\">Phase</th><th class=\"svelte-66ywof\">Progress</th><th class=\"svelte-66ywof\">Actions</th></tr></thead><tbody></tbody></table></div>"), f0 = /* @__PURE__ */ n("· GGUF: <code> </code>", 1), p0 = /* @__PURE__ */ n("<li> </li>"), m0 = /* @__PURE__ */ n("<li class=\"step current svelte-66ywof\"> </li>"), h0 = /* @__PURE__ */ n("<div class=\"subcard svelte-66ywof\"><h4 class=\"svelte-66ywof\">Promote Job with Go/No-Go Reports</h4> <p class=\"muted svelte-66ywof\">Provide Base and Tuned evaluation report JSON paths to run Go/No-Go verification and\n          atomically promote this job's exported GGUF into the active slot.</p> <div class=\"inline-form svelte-66ywof\"><label class=\"svelte-66ywof\">Base report JSON (optional) <input placeholder=\"staging/eval-base.json\" class=\"svelte-66ywof\"/></label> <label class=\"svelte-66ywof\">Tuned report JSON (optional) <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-66ywof\"/></label> <label class=\"svelte-66ywof\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-66ywof\"/></label></div> <div class=\"row-actions svelte-66ywof\"><button type=\"button\" class=\"btn primary svelte-66ywof\">Verify &amp; Promote Job</button></div></div>"), g0 = /* @__PURE__ */ n("· Gate: <strong> </strong>", 1), _0 = /* @__PURE__ */ n("<li class=\"svelte-66ywof\"><span> </span> <strong> </strong> <span class=\"muted svelte-66ywof\"> </span></li>"), ev = /* @__PURE__ */ n("<p class=\"err-line svelte-66ywof\"> </p>"), tv = /* @__PURE__ */ n("<div class=\"err-list svelte-66ywof\"></div>"), nv = /* @__PURE__ */ n("<div class=\"subcard svelte-66ywof\" aria-label=\"Bundle verification result\"><div class=\"panel-hdr svelte-66ywof\"><h4 class=\"svelte-66ywof\">Bundle Integrity</h4> <span> </span></div> <p class=\"muted svelte-66ywof\">Manifest: <code> </code> <!></p> <ul class=\"checks svelte-66ywof\"></ul> <!></div>"), rv = /* @__PURE__ */ n("<pre class=\"logs svelte-66ywof\"> </pre>"), iv = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\"> </p>"), av = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">No worker log lines recorded yet.</p>"), ov = /* @__PURE__ */ n("<h4 class=\"svelte-66ywof\">Eval Server Log</h4> <pre class=\"logs svelte-66ywof\"> </pre>", 1), sv = /* @__PURE__ */ n("<section class=\"panel svelte-66ywof\"><div class=\"panel-hdr svelte-66ywof\"><div><h3 class=\"svelte-66ywof\"> </h3> <p class=\"muted svelte-66ywof\">Output: <code> </code> <!></p></div> <div class=\"row-actions svelte-66ywof\"><button type=\"button\" class=\"btn svelte-66ywof\">Verify Bundle</button> <!> <button type=\"button\" class=\"btn svelte-66ywof\">Close</button></div></div> <ol class=\"stepper svelte-66ywof\" aria-label=\"Job lifecycle stages\"><!> <!></ol> <!> <!> <!> <div class=\"log-controls svelte-66ywof\"><label class=\"filter-label svelte-66ywof\">Filter logs <input type=\"search\" placeholder=\"Search worker or eval logs…\" class=\"svelte-66ywof\"/></label> <label class=\"tail-label svelte-66ywof\">Tail lines <select class=\"svelte-66ywof\"><option>80 lines</option><option>200 lines</option><option>500 lines</option></select></label></div> <!> <!></section>"), cv = /* @__PURE__ */ n("<section class=\"panel svelte-66ywof\" aria-label=\"Distillation jobs\"><!></section> <!>", 1), lv = {
	hash: "svelte-66ywof",
	code: ".panel.svelte-66ywof {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-66ywof {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel-hdr.svelte-66ywof h3:where(.svelte-66ywof),\n  .panel.svelte-66ywof h4:where(.svelte-66ywof) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-66ywof,\n  .detail.svelte-66ywof {color:var(--md-muted);font-size:0.85rem;margin:0;}.detail.svelte-66ywof {font-size:0.78rem;margin-top:2px;}.table-wrap.svelte-66ywof {overflow-x:auto;}table.svelte-66ywof {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-66ywof,\n  td.svelte-66ywof {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;vertical-align:top;}th.svelte-66ywof {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}tr.selected.svelte-66ywof {background:var(--md-panel);}.link.svelte-66ywof {background:none;border:none;border-radius:var(--md-radius);color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.link.svelte-66ywof:focus-visible,\n  .btn.svelte-66ywof:focus-visible,\n  input.svelte-66ywof:focus-visible,\n  select.svelte-66ywof:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-66ywof:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-66ywof {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-66ywof {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.prog.svelte-66ywof {display:grid;font-size:0.78rem;gap:4px;min-width:140px;}.bar.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-66ywof {background:var(--md-accent);height:100%;}.row-actions.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;}.stepper.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;}.step.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.step.done.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.step.current.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.subcard.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.inline-form.svelte-66ywof {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));}.log-controls.svelte-66ywof {display:flex;flex-wrap:wrap;gap:10px;}.filter-label.svelte-66ywof {flex:1;min-width:220px;}.tail-label.svelte-66ywof {min-width:130px;}label.svelte-66ywof {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-66ywof,\n  select.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}.checks.svelte-66ywof {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.checks.svelte-66ywof li:where(.svelte-66ywof) {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:8px;}.err-list.svelte-66ywof {display:grid;gap:4px;}.err-line.svelte-66ywof {color:var(--md-bad);font-size:0.85rem;margin:0;}.logs.svelte-66ywof {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;max-height:280px;overflow:auto;padding:10px 12px;white-space:pre-wrap;}"
};
tc(["click", "change"]);
// src/components/ModelSlotTab.svelte
var uv = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\"><code> </code></p>"), dv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hqtlak\">Rollback to Previous</button>"), fv = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Present</span>"), pv = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Missing on Disk</span>"), mv = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Verified</span>"), hv = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Digest Mismatch</span>"), gv = /* @__PURE__ */ n("<span class=\"pill svelte-1hqtlak\">Unchecked</span>"), _v = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">(file not on disk)</span>"), ey = /* @__PURE__ */ n("<code> </code> <!>", 1), ty = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">None recorded</span>"), ny = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Active GGUF</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Size</dt> <dd class=\"svelte-1hqtlak\"> </dd> <dt class=\"svelte-1hqtlak\">SHA-256</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Rollback Target</dt> <dd class=\"svelte-1hqtlak\"><!></dd></dl>"), ry = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\">No promoted model in <code> </code> yet. Promote a verified\n        job that passes the Go/No-Go gate to activate it here.</p>"), iy = /* @__PURE__ */ n("<option></option>"), ay = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Fused SafeTensors</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">BF16 GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">Quantized GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd></dl> <pre class=\"cmd svelte-1hqtlak\"> </pre>", 1), oy = /* @__PURE__ */ n("<div class=\"stack svelte-1hqtlak\"><section class=\"panel svelte-1hqtlak\" aria-label=\"Promoted model slot\"><div class=\"panel-hdr svelte-1hqtlak\"><div><h3 class=\"svelte-1hqtlak\">Promoted Model Slot</h3> <!></div> <!></div> <!></section> <section class=\"panel svelte-1hqtlak\" aria-label=\"GGUF export plan preview\"><h3 class=\"svelte-1hqtlak\">GGUF Export Plan Preview</h3> <p class=\"muted svelte-1hqtlak\">Inspect the exact SafeTensors → BF16 GGUF → quantized GGUF paths and commands without\n      modifying disk.</p> <div class=\"field-row svelte-1hqtlak\"><label class=\"svelte-1hqtlak\">Base model <input list=\"md-slot-models\" class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Adapter directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Work directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Quant type <input list=\"md-quant-types\" placeholder=\"Q4_K_M\" class=\"svelte-1hqtlak\"/></label></div> <datalist id=\"md-slot-models\"></datalist> <datalist id=\"md-quant-types\"></datalist> <div class=\"row-actions svelte-1hqtlak\"><button type=\"button\" class=\"btn primary svelte-1hqtlak\">Preview Export Plan</button></div> <!></section></div>"), sy = {
	hash: "svelte-1hqtlak",
	code: ".stack.svelte-1hqtlak {display:grid;gap:14px;}.panel.svelte-1hqtlak {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hqtlak {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel.svelte-1hqtlak h3:where(.svelte-1hqtlak) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-1hqtlak {color:var(--md-muted);font-size:0.85rem;margin:0;}.kv.svelte-1hqtlak {display:grid;gap:10px 16px;grid-template-columns:minmax(130px, auto) 1fr;margin:0;}.kv.svelte-1hqtlak dt:where(.svelte-1hqtlak) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1hqtlak dd:where(.svelte-1hqtlak) {font-size:0.9rem;margin:0;word-break:break-all;}.inline-meta.svelte-1hqtlak,\n  .row-actions.svelte-1hqtlak {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.field-row.svelte-1hqtlak {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hqtlak {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hqtlak:focus-visible,\n  .btn.svelte-1hqtlak:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hqtlak {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hqtlak:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hqtlak {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hqtlak {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-1hqtlak {border-color:var(--md-bad);color:var(--md-bad);}.cmd.svelte-1hqtlak {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;white-space:pre-wrap;}"
};
tc(["click"]);
// src/components/SetupChecklist.svelte
var cy = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\">Enable idle-GPU inference observation</strong> <p class=\"svelte-jm17rt\">In <code>~/.mesh-llm/config.toml</code>, add or update <code></code> under your existing <code>[[plugin]]</code> entry for <code> </code> (or add the full stanza below if none exists), then restart:</p> <pre class=\"snippet svelte-jm17rt\"> </pre></div> <div class=\"btn-group svelte-jm17rt\"><button type=\"button\" class=\"btn svelte-jm17rt\">Copy Line</button> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Stanza</button></div></div>"), ly = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\">Install isolated Python training worker</strong> <p class=\"svelte-jm17rt\">Missing packages: <code> </code>.\n              Bootstrap the managed worker venv with:</p> <pre class=\"snippet svelte-jm17rt\"></pre></div> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Command</button></div>"), uy = /* @__PURE__ */ n("<section class=\"checklist svelte-jm17rt\" aria-label=\"Setup checklist\"><div class=\"checklist-hdr svelte-jm17rt\"><h3 class=\"svelte-jm17rt\">Setup Checklist</h3> <span class=\"sub svelte-jm17rt\">Complete these items before starting local GPU training.</span></div> <div class=\"items svelte-jm17rt\"><!> <!></div></section>"), dy = {
	hash: "svelte-jm17rt",
	code: ".checklist.svelte-jm17rt {background:var(--md-panel-strong);border:1px solid var(--md-warn);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.checklist-hdr.svelte-jm17rt {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px 12px;}.checklist-hdr.svelte-jm17rt h3:where(.svelte-jm17rt) {color:var(--md-warn);font-size:1rem;font-weight:600;margin:0;}.sub.svelte-jm17rt {color:var(--md-muted);font-size:0.85rem;}.items.svelte-jm17rt {display:grid;gap:12px;}.item.svelte-jm17rt {align-items:flex-start;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-top:12px;}.item-body.svelte-jm17rt {display:grid;flex:1;gap:6px;min-width:240px;}.item-body.svelte-jm17rt strong:where(.svelte-jm17rt) {font-size:0.9rem;}.item-body.svelte-jm17rt p:where(.svelte-jm17rt) {color:var(--md-muted);font-size:0.85rem;margin:0;}.snippet.svelte-jm17rt {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;}.btn-group.svelte-jm17rt {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-jm17rt {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-jm17rt:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
tc(["click"]);
// src/components/StatusCards.svelte
var fy = /* @__PURE__ */ n("<span> </span>"), py = /* @__PURE__ */ n("· Job: <code class=\"svelte-197eovd\"> </code>", 1), my = /* @__PURE__ */ n(" <!>", 1), hy = /* @__PURE__ */ n(" <!> <!> <!> <!>", 1), gy = /* @__PURE__ */ n("<!> <!>", 1), _y = /* @__PURE__ */ n("<section class=\"stats svelte-197eovd\" aria-label=\"System overview\"><div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Supervisor</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Compute &amp; Storage</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Toolchain &amp; Worker</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div></section>"), e2 = {
	hash: "svelte-197eovd",
	code: ".stats.svelte-197eovd {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.stat.svelte-197eovd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-197eovd {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.v.svelte-197eovd {font-size:1rem;font-weight:600;}.hint.svelte-197eovd {color:var(--md-muted);font-size:0.85rem;line-height:1.4;}code.svelte-197eovd {color:var(--md-fg);font-size:0.85rem;}.pill.svelte-197eovd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-197eovd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-197eovd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-197eovd {border-color:var(--md-bad);color:var(--md-bad);}"
}, 
// src/DistillPage.svelte
t2 = /* @__PURE__ */ n("<span class=\"ver svelte-1qah6rb\"> </span>"), n2 = /* @__PURE__ */ n("<button type=\"button\">Evaluate &amp; Gate</button>"), r2 = /* @__PURE__ */ n("<button type=\"button\">Model Slot</button>"), i2 = /* @__PURE__ */ n("<span> </span>"), a2 = /* @__PURE__ */ n("<div><div class=\"alert-body svelte-1qah6rb\"><strong> </strong> <!></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Dismiss</button></div>"), o2 = /* @__PURE__ */ n("<code class=\"slot-strip-name svelte-1qah6rb\"> </code> <span> </span>", 1), s2 = /* @__PURE__ */ n("<span class=\"slot-strip-empty svelte-1qah6rb\">No promoted model yet</span>"), c2 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1qah6rb\">Rollback</button>"), l2 = /* @__PURE__ */ n("<section class=\"slot-strip svelte-1qah6rb\" aria-label=\"Promoted model slot summary\"><div class=\"slot-strip-info svelte-1qah6rb\"><span class=\"slot-strip-label svelte-1qah6rb\">Promoted Slot</span> <!></div> <div class=\"slot-strip-actions svelte-1qah6rb\"><!> <button type=\"button\" class=\"btn svelte-1qah6rb\">Slot Details</button></div></section>"), u2 = /* @__PURE__ */ n("<!> <!>", 1), d2 = /* @__PURE__ */ n("<div class=\"shell svelte-1qah6rb\"><header class=\"page-hdr svelte-1qah6rb\"><div><div class=\"title-row svelte-1qah6rb\"><h2 class=\"svelte-1qah6rb\"> </h2> <!></div> <p class=\"sub svelte-1qah6rb\">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <div class=\"hdr-actions svelte-1qah6rb\"><div class=\"mode-switch svelte-1qah6rb\" role=\"group\" aria-label=\"View mode\"><button type=\"button\">Simple</button> <button type=\"button\">Advanced</button></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Refresh</button></div></header> <!> <!> <nav class=\"tabs svelte-1qah6rb\" aria-label=\"Distillation views\"><button type=\"button\"> </button> <!> <button type=\"button\"> </button> <!></nav> <!> <!> <div><!></div> <div><!></div> <div><!></div></div>"), f2 = {
	hash: "svelte-1qah6rb",
	code: ".shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;width:100%;}.page-hdr.svelte-1qah6rb {align-items:flex-start;border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-bottom:12px;}.title-row.svelte-1qah6rb {align-items:center;display:flex;gap:8px;}.page-hdr.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:600;margin:0;}.ver.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.sub.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;margin:4px 0 0;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;padding-bottom:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.9rem;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.hdr-actions.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.mode-switch.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:inline-flex;padding:2px;}.mode-btn.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:4px 10px;}.mode-btn.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.mode-btn.svelte-1qah6rb:focus-visible,\n  .tab.svelte-1qah6rb:focus-visible,\n  .btn.svelte-1qah6rb:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.slot-strip.svelte-1qah6rb {align-items:center;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;padding:10px 14px;}.slot-strip-info.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;min-width:0;}.slot-strip-label.svelte-1qah6rb {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;}.slot-strip-name.svelte-1qah6rb {font-size:0.85rem;font-weight:600;}.slot-strip-empty.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;}.slot-strip-actions.svelte-1qah6rb {display:flex;flex-wrap:wrap;gap:8px;}.pill.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.alert.svelte-1qah6rb {align-items:flex-start;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);display:flex;flex-wrap:wrap;font-size:0.85rem;gap:10px;justify-content:space-between;padding:10px 12px;}.alert-body.svelte-1qah6rb {display:grid;gap:2px;min-width:0;}.alert.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.alert.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.alert.bad.svelte-1qah6rb {border-color:var(--md-bad);color:var(--md-bad);}"
};
function p2(e, t) {
	ut(t, !0), up(e, f2);
	let n = /* @__PURE__ */ I(gi(function() {
		try {
			return window.localStorage.getItem(ph) === "advanced" ? "advanced" : "simple";
		} catch {
			return "simple";
		}
	}())), r = /* @__PURE__ */ I("jobs"), i = /* @__PURE__ */ I(!0);
	function a(e) {
		L(n, gi(e)), function(e) {
			try {
				window.localStorage.setItem(ph, e);
			} catch {}
		}(e), e === "simple" && (W(r) === "evaluate" || W(r) === "slot") && L(r, "jobs");
	}
	let o = /* @__PURE__ */ I(null), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(null), l = /* @__PURE__ */ I(null), u = /* @__PURE__ */ I(null), d = /* @__PURE__ */ I(sh), f = /* @__PURE__ */ I([]), m = /* @__PURE__ */ I(null), h = /* @__PURE__ */ I(null), g = /* @__PURE__ */ I(null), _ = /* @__PURE__ */ I(80), v = /* @__PURE__ */ I(null), y = /* @__PURE__ */ I(null), b = /* @__PURE__ */ I(null), x = /* @__PURE__ */ I(null), S = /* @__PURE__ */ I(null), C = /* @__PURE__ */ I(null), w = /* @__PURE__ */ I(null), T = /* @__PURE__ */ I(null), E = !0, D = null;
	async function ee(e = !1, n = !1) {
		if (n && D !== null) return;
		D?.abort();
		let r = new AbortController();
		D = r;
		try {
			let n = [
				fm(t.host, "status", {}, r.signal),
				fm(t.host, "list_jobs", {}, r.signal),
				fm(t.host, "slot_status", {}, r.signal)
			];
			e && (n.push(fm(t.host, "check", {}, r.signal)), n.push(fm(t.host, "list_profiles", {}, r.signal).catch(() => null)));
			let [i, a, s, c, p] = await Promise.all(n);
			if (!E || r.signal.aborted) return;
			L(l, i), L(f, (a.jobs ?? []).slice()), L(m, s), c && L(u, c);
			let v = p?.profiles;
			if (v && v.length > 0 && L(d, v.slice()), W(h)) {
				let e = await fm(t.host, "job_logs", {
					job_id: W(h),
					lines: W(_)
				}, r.signal);
				if (!E || r.signal.aborted) return;
				L(g, e);
			}
			W(o)?.title === "Refresh failed" && L(o, null);
		} catch (e) {
			if (r.signal.aborted || !E) return;
			L(o, {
				tone: "bad",
				title: "Refresh failed",
				detail: ih(e)
			});
		} finally {
			D === r && (D = null), E && !r.signal.aborted && L(i, !1);
		}
	}
	function O(e, n, r) {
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
	async function k(e, t, n = null) {
		L(s, gi(e)), L(c, gi(n)), L(o, null);
		try {
			return await t(), await ee(!1, !1), !0;
		} catch (t) {
			let n = ih(t);
			return O("bad", `${e} failed`, n), !1;
		} finally {
			L(s, null), L(c, null);
		}
	}
	async function te(e, n) {
		try {
			L(g, await fm(t.host, "job_logs", {
				job_id: e,
				lines: n
			}));
		} catch (e) {
			L(g, null), L(o, {
				tone: "bad",
				title: "Failed loading logs",
				detail: ih(e)
			});
		}
	}
	async function ne(e) {
		W(h) === e ? (L(h, null), L(g, null)) : (L(h, gi(e)), await te(e, W(_)));
	}
	function re(e) {
		L(_, gi(e)), W(h) && te(W(h), e);
	}
	function ie(e) {
		k("Run job", async () => {
			await fm(t.host, "run_job", { job_id: e }), O("good", "Training started", e);
		}, e);
	}
	function ae(e) {
		k("Cancel job", async () => {
			await fm(t.host, "cancel_job", { job_id: e }), O("warn", "Job cancelled", e);
		}, e);
	}
	function oe(e) {
		k("Promote job", async () => {
			await fm(t.host, "promote_job", e), O("good", "Model promoted", e.job_id);
		}, e.job_id);
	}
	function A(e) {
		k("Delete job", async () => {
			await fm(t.host, "delete_job", { job_id: e }), W(h) === e && (L(h, null), L(g, null)), O("good", "Job deleted", `${e} removed from job list (artifacts on disk kept)`);
		}, e);
	}
	function se(e) {
		k("Verify bundle", async () => {
			let n = await fm(t.host, "verify_bundle", { path: e });
			L(v, n), t.host.notifications.show({
				title: `Bundle ${n.status}`,
				description: n.manifest_path,
				tone: n.status === "verified" ? "success" : "warning"
			});
		});
	}
	function j() {
		k("Rollback slot", async () => {
			await fm(t.host, "rollback"), t.host.notifications.show({
				title: "Rolled back active model slot",
				tone: "info"
			});
		});
	}
	(
	// node_modules/svelte/src/index-client.js
	function(e) {
		ct === null && (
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
				}()), lc && function(e) {
					throw Error("https://svelte.dev/e/effect_in_teardown");
				}({ rune: e });
			}
			var t = U.f;
			if (!H && t & 32 && ct !== null && !ct.i) {
				var n = ct;
				(n.e ??= []).push(e);
			} else return go(e);
		}(() => {
			let t = cd(e);
			if (typeof t == "function") return t;
		});
	})(() => {
		E = !0, ee(!0, !1);
		let e = window.setInterval(() => {
			ee(!1, !0);
		}, 3e3);
		return () => {
			E = !1, D?.abort(), D = null, window.clearInterval(e);
		};
	});
	var ce = d2(), le = R(ce), ue = R(le), M = R(ue), N = R(M), de = z(N, !0), pe = B(N, 2), me = (e) => {
		var t = t2(), n = z(t);
		V(() => q(n, `v${W(l).version ?? ""}`)), K(e, t);
	};
	J(pe, (e) => {
		W(l)?.version && e(me);
	}), P(M), fe(2), P(ue);
	var he = B(ue, 2), ge = R(he), _e = R(ge), et = B(_e, 2);
	P(ge);
	var tt = B(ge, 2);
	P(he), P(le);
	var nt = B(le, 2);
	(function(e, t) {
		ut(t, !0), up(e, e2);
		let n = /* @__PURE__ */ F(() => t.status ? gm(t.status.supervisor) : null), r = /* @__PURE__ */ F(() => t.preflight?.gpus?.[0] ?? null), i = /* @__PURE__ */ F(() => t.preflight ? t.preflight.skippy_quantize_found ? "skippy-quantize" : t.preflight.llama_quantize_found ? "llama-quantize" : "no quantizer" : null);
		var a = _y(), o = R(a), s = B(R(o), 2), c = R(s), l = (e) => {
			var t = fy(), r = z(t, !0);
			V(() => {
				Y(t, 1, `pill ${W(n).tone ?? ""}`, "svelte-197eovd"), q(r, W(n).pillLabel);
			}), K(e, t);
		}, u = (e) => {
			K(e, nf("—"));
		};
		J(c, (e) => {
			W(n) ? e(l) : e(u, -1);
		}), P(s);
		var d = B(s, 2), f = R(d), p = (e) => {
			var n = my(), r = ca(n), i = B(r), a = (e) => {
				var n = py(), r = z(B(ca(n)), !0);
				V(() => q(r, t.status.supervisor.active_job_id)), K(e, n);
			};
			J(i, (e) => {
				t.status.supervisor.active_job_id && e(a);
			}), V(() => q(r, `Preemptions: ${t.status.supervisor.preemptions_total ?? ""}
        · Active inferences: ${t.status.supervisor.active_inference_count ?? ""} `)), K(e, n);
		}, m = (e) => {
			K(e, nf("Waiting for supervisor status…"));
		};
		J(f, (e) => {
			t.status ? e(p) : e(m, -1);
		}), P(d), P(o);
		var h = B(o, 2), g = B(R(h), 2), _ = R(g), v = (e) => {
			var t = nf();
			V(() => q(t, W(r).name)), K(e, t);
		}, y = (e) => {
			var n = nf();
			V(() => q(n, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""}`)), K(e, n);
		}, b = (e) => {
			K(e, nf("—"));
		};
		J(_, (e) => {
			W(r) ? e(v) : t.preflight ? e(y, 1) : e(b, -1);
		}), P(g);
		var x = B(g, 2), S = R(x), C = (e) => {
			var n = hy(), i = ca(n), a = B(i), o = (e) => {
				var n = nf();
				V((e) => q(n, `· Disk: ${e ?? ""} free`), [() => eh(t.preflight.free_disk_mib)]), K(e, n);
			};
			J(a, (e) => {
				t.preflight.free_disk_mib != null && e(o);
			});
			var s = B(a, 2), c = (e) => {
				var t = nf();
				V((e) => q(t, `· VRAM: ${e ?? ""} free`), [() => eh(W(r).vram_free_mib)]), K(e, t);
			};
			J(s, (e) => {
				W(r)?.vram_free_mib != null && e(c);
			});
			var l = B(s, 2), u = (e) => {
				var n = nf();
				V(() => q(n, `· ${t.preflight.max_temp_celsius ?? ""}°C`)), K(e, n);
			};
			J(l, (e) => {
				t.preflight.max_temp_celsius != null && e(u);
			});
			var d = B(l, 2), f = (e) => {
				var n = nf();
				V((e) => q(n, `· ${e ?? ""} W`), [() => (t.preflight.board_power_mw / 1e3).toFixed(1)]), K(e, n);
			};
			J(d, (e) => {
				t.preflight.board_power_mw != null && e(f);
			}), V((e) => q(i, `RAM: ${e ?? ""} free `), [() => eh(t.preflight.mem_available_mib)]), K(e, n);
		}, w = (e) => {
			K(e, nf("Probing host hardware…"));
		};
		J(S, (e) => {
			t.preflight ? e(C) : e(w, -1);
		}), P(x), P(h);
		var T = B(h, 2), E = B(R(T), 2), D = R(E), ee = (e) => {
			var n = fy(), r = z(n, !0);
			V(() => {
				Y(n, 1, `pill ${t.preflight.worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-197eovd"), q(r, t.preflight.worker_deps.ready_to_train ? "Worker Ready" : "Missing Deps");
			}), K(e, n);
		}, O = (e) => {
			K(e, nf("—"));
		};
		J(D, (e) => {
			t.preflight ? e(ee) : e(O, -1);
		}), P(E);
		var k = B(E, 2), te = R(k), ne = (e) => {
			var n = gy(), r = ca(n), a = (e) => {
				var n = nf();
				V(() => q(n, `Missing ${t.preflight.worker_deps.missing_deps.length ?? ""} Python packages`)), K(e, n);
			}, o = (e) => {
				var n = nf();
				V(() => q(n, `PyTorch ${t.preflight.worker_deps.torch_version ?? ""}`)), K(e, n);
			}, s = (e) => {
				K(e, nf("MLX backend"));
			}, c = (e) => {
				K(e, nf("Worker configured"));
			};
			J(r, (e) => {
				t.preflight.worker_deps.missing_deps.length > 0 ? e(a) : t.preflight.worker_deps.torch_version ? e(o, 1) : t.preflight.mlx_lm_found ? e(s, 2) : e(c, -1);
			});
			var l = B(r, 2), u = (e) => {
				var t = nf();
				V(() => q(t, `· ${W(i) ?? ""}`)), K(e, t);
			};
			J(l, (e) => {
				W(i) && e(u);
			}), K(e, n);
		}, re = (e) => {
			K(e, nf("Checking worker environment…"));
		};
		J(te, (e) => {
			t.preflight ? e(ne) : e(re, -1);
		}), P(k), P(T), P(a), K(e, a), dt();
	})(nt, {
		get status() {
			return W(l);
		},
		get preflight() {
			return W(u);
		}
	});
	var rt = B(nt, 2);
	(function(e, t) {
		ut(t, !0), up(e, dy);
		let n = /* @__PURE__ */ F(() => t.status ? gm(t.status.supervisor).needsGrant : !1), r = /* @__PURE__ */ F(() => t.preflight?.worker_deps.missing_deps ?? []), i = /* @__PURE__ */ F(() => t.preflight !== null && !t.preflight.worker_deps.ready_to_train), a = /* @__PURE__ */ F(() => t.status?.plugin_name ?? "mesh-distill"), o = "allow_inference_observation = true", s = /* @__PURE__ */ F(() => `[[plugin]]
name = "${W(a)}"
${o}`);
		var c = rf(), l = ca(c), u = (e) => {
			var c = uy(), l = B(R(c), 2), u = R(l), d = (e) => {
				var n = cy(), r = R(n), i = B(R(r), 2), c = B(R(i), 3);
				c.textContent = "allow_inference_observation = true";
				var l = z(B(c, 4), !0);
				fe(), P(i);
				var u = z(B(i, 2), !0);
				P(r);
				var d = B(r, 2), f = R(d), p = B(f, 2);
				P(d), P(n), V(() => {
					q(l, W(a)), q(u, W(s));
				}), G("click", f, () => t.onCopy("Observation setting", o)), G("click", p, () => t.onCopy("Full TOML stanza", W(s))), K(e, n);
			};
			J(u, (e) => {
				W(n) && e(d);
			});
			var f = B(u, 2), p = (e) => {
				var n = ly(), i = R(n), a = B(R(i), 2), o = z(B(R(a)), !0);
				fe(), P(a);
				var s = B(a, 2);
				s.textContent = "mesh-distill setup-worker", P(i);
				var c = B(i, 2);
				P(n), V((e) => q(o, e), [() => W(r).join(", ") || "training dependencies"]), G("click", c, () => t.onCopy("Setup command", "mesh-distill setup-worker")), K(e, n);
			};
			J(f, (e) => {
				W(i) && e(p);
			}), P(l), P(c), K(e, c);
		};
		J(l, (e) => {
			(W(n) || W(i)) && e(u);
		}), K(e, c), dt();
	})(rt, {
		get status() {
			return W(l);
		},
		get preflight() {
			return W(u);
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
		}
	});
	var it = B(rt, 2), at = R(it), ot = z(at), st = B(at, 2), lt = (e) => {
		var t = n2();
		V(() => {
			Y(t, 1, ff(["tab", W(r) === "evaluate" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "evaluate" ? "page" : void 0);
		}), G("click", t, () => L(r, "evaluate")), K(e, t);
	};
	J(st, (e) => {
		W(n) === "advanced" && e(lt);
	});
	var ft = B(st, 2), pt = z(ft, !0), mt = B(ft, 2), ht = (e) => {
		var t = r2();
		V(() => {
			Y(t, 1, ff(["tab", W(r) === "slot" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "slot" ? "page" : void 0);
		}), G("click", t, () => L(r, "slot")), K(e, t);
	};
	J(mt, (e) => {
		W(n) === "advanced" && e(ht);
	}), P(it);
	var gt = B(it, 2), en = (e) => {
		var t = a2(), n = R(t), r = R(n), i = z(r, !0), a = B(r, 2), s = (e) => {
			var t = i2(), n = z(t, !0);
			V(() => q(n, W(o).detail)), K(e, t);
		};
		J(a, (e) => {
			W(o).detail && e(s);
		}), P(n);
		var c = B(n, 2);
		P(t), V(() => {
			Y(t, 1, `alert ${W(o).tone ?? ""}`, "svelte-1qah6rb"), Q(t, "role", W(o).tone === "bad" ? "alert" : "status"), q(i, W(o).title);
		}), G("click", c, () => L(o, null)), K(e, t);
	};
	J(gt, (e) => {
		W(o) && e(en);
	});
	var tn = B(gt, 2), nn = (e) => {
		var t = u2(), o = ca(t), l = (e) => {
			var t = l2(), n = R(t), i = B(R(n), 2), o = (e) => {
				var t = o2(), n = ca(t), r = z(n, !0), i = B(n, 2), a = z(i, !0);
				V((e) => {
					q(r, e), Y(i, 1, ff(["pill", W(m).active_sha256_verified ? "good" : "warn"]), "svelte-1qah6rb"), q(a, W(m).active_sha256_verified ? "Verified" : "Unverified");
				}, [() => mh(W(m).active_gguf)]), K(e, t);
			}, c = (e) => {
				K(e, s2());
			};
			J(i, (e) => {
				W(m).has_active ? e(o) : e(c, -1);
			}), P(n);
			var l = B(n, 2), u = R(l), d = (e) => {
				var t = c2();
				V(() => Z(t, "disabled", W(s) !== null)), G("click", t, j), K(e, t);
			};
			J(u, (e) => {
				W(m).rollback_available && e(d);
			});
			var f = B(u, 2);
			P(l), P(t), G("click", f, () => {
				a("advanced"), L(r, "slot");
			}), K(e, t);
		};
		J(o, (e) => {
			W(n) === "simple" && W(m) && e(l);
		}), function(e, t) {
			ut(t, !0), up(e, lv);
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
			], r = /* @__PURE__ */ F(() => t.jobs.find((e) => e.id === t.selectedJobId) ?? null), i = /* @__PURE__ */ F(() => W(r) ? function(e) {
				return n.findIndex((t) => t.id === e);
			}(W(r).phase) : -1), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(""), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ F(() => t.jobLogs ? function(e) {
				let t = [], n = /\b['"]?loss['"]?\s*[:=]\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/i;
				for (let r of e) {
					let e = n.exec(r);
					if (!e?.[1]) continue;
					let i = Number(e[1]);
					Number.isFinite(i) && i >= 0 && t.push(i);
				}
				return t;
			}(t.jobLogs.worker_log_tail) : []), f = /* @__PURE__ */ F(() => {
				let e = t.jobLogs?.worker_log_tail ?? [], n = W(a).trim().toLowerCase();
				return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
			}), p = /* @__PURE__ */ F(() => {
				let e = t.jobLogs?.eval_server_log_tail ?? [], n = W(a).trim().toLowerCase();
				return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
			});
			var m = cv(), h = ca(m), g = R(h), _ = (e) => {
				K(e, r0());
			}, v = (e) => {
				K(e, i0());
			}, y = (e) => {
				var n = d0(), r = R(n), i = B(R(r));
				ap(i, 21, () => t.jobs, (e) => e.id, (e, n) => {
					var r = u0(), i = R(r), a = R(i), c = z(a, !0), l = B(a, 2), u = (e) => {
						var t = a0(), r = z(t, !0);
						V(() => q(r, W(n).last_detail)), K(e, t);
					};
					J(l, (e) => {
						W(n).last_detail && e(u);
					});
					var d = B(l, 2), f = (e) => {
						var t = a0(), r = z(t);
						V(() => q(r, `Preempted ${W(n).preempt_count ?? ""}×`)), K(e, t);
					};
					J(d, (e) => {
						W(n).preempt_count > 0 && e(f);
					}), P(i);
					var p = B(i), m = R(p), h = z(m, !0), g = z(B(m, 2));
					P(p);
					var _ = B(p), v = R(_), y = z(v, !0);
					P(_);
					var b = B(_), x = R(b);
					{
						let e = /* @__PURE__ */ F(() => function(e) {
							if (!e?.total || e.total <= 0) return null;
							let t = e.completed ?? 0;
							return Math.min(100, Math.max(0, Math.round(t / e.total * 100)));
						}(W(n).progress));
						h1(x, () => W(n), () => W(e));
					}
					P(b);
					var S = B(b), C = R(S), w = (e) => {
						var r = o0(), i = z(r, !0);
						V(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Run job" ? "Starting…" : W(n).phase === "preempted" ? "Resume" : "Run");
						}), G("click", r, () => t.onRunJob(W(n).id)), K(e, r);
					}, T = /* @__PURE__ */ F(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted";
					});
					J(C, (e) => {
						W(T) && e(w);
					});
					var E = B(C, 2), D = (e) => {
						var r = s0(), i = z(r, !0);
						V(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Cancel job" ? "Cancelling…" : "Cancel");
						}), G("click", r, () => t.onCancelJob(W(n).id)), K(e, r);
					}, ee = /* @__PURE__ */ F(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
					});
					J(E, (e) => {
						W(ee) && e(D);
					});
					var O = B(E, 2), k = (e) => {
						var r = o0(), i = z(r, !0);
						V(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Promote job" ? "Promoting…" : "Promote");
						}), G("click", r, () => function(e) {
							e.spec.post_train?.promote ? t.onPromoteJob({ job_id: e.id }) : (t.selectedJobId !== e.id && t.onSelectJob(e.id), L(o, !0));
						}(W(n))), K(e, r);
					}, te = /* @__PURE__ */ F(() => hm(W(n).phase));
					J(O, (e) => {
						W(te) && e(k);
					});
					var ne = B(O, 2), re = z(ne, !0), ie = B(ne, 2), ae = (e) => {
						var r = rf(), i = ca(r), a = (e) => {
							var r = c0(), i = ca(r), a = z(i, !0), o = B(i, 2);
							V(() => {
								Z(i, "disabled", t.busyOp !== null), q(a, t.busyJobId === W(n).id && t.busyOp === "Delete job" ? "Deleting…" : "Confirm Delete"), Z(o, "disabled", t.busyOp !== null);
							}), G("click", i, () => {
								L(s, null), t.onDeleteJob(W(n).id);
							}), G("click", o, () => L(s, null)), K(e, r);
						}, o = (e) => {
							var r = l0();
							V(() => Z(r, "disabled", t.busyOp !== null)), G("click", r, () => L(s, gi(W(n).id))), K(e, r);
						};
						J(i, (e) => {
							W(s) === W(n).id ? e(a) : e(o, -1);
						}), K(e, r);
					}, oe = /* @__PURE__ */ F(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted" || e === "succeeded" || e === "cancelled" || e === "rejected_by_gate" || e === "failed";
					});
					J(ie, (e) => {
						W(oe) && e(ae);
					}), P(S), P(r), V((e, i, o) => {
						Y(r, 1, ff(t.selectedJobId === W(n).id ? "selected" : ""), "svelte-66ywof"), Q(a, "aria-expanded", t.selectedJobId === W(n).id), q(c, W(n).id), q(h, W(n).spec.base_model), q(g, `${e ?? ""} · ${W(n).spec.quant_type ?? ""}`), Y(v, 1, `pill ${i ?? ""}`, "svelte-66ywof"), q(y, o), q(re, t.selectedJobId === W(n).id ? "Hide Inspector" : "Inspect");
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
								default: return pm(e);
							}
						}(W(n).phase),
						() => mm(W(n).phase)
					]), G("click", a, () => {
						L(o, !1), t.onSelectJob(W(n).id);
					}), G("click", ne, () => {
						L(o, !1), t.onSelectJob(W(n).id);
					}), K(e, r);
				}), P(i), P(r), P(n), K(e, n);
			};
			J(g, (e) => {
				t.loading && t.jobs.length === 0 ? e(_) : t.jobs.length === 0 ? e(v, 1) : e(y, -1);
			}), P(h);
			var b = B(h, 2), x = (e) => {
				var s = sv(), m = R(s), h = R(m), g = R(h), _ = z(g), v = B(g, 2), y = B(R(v)), b = z(y, !0), x = B(y, 2), S = (e) => {
					var t = f0(), n = z(B(ca(t)), !0);
					V(() => q(n, W(r).promoted_gguf_path)), K(e, t);
				};
				J(x, (e) => {
					W(r).promoted_gguf_path && e(S);
				}), P(v), P(h);
				var C = B(h, 2), w = R(C), T = B(w, 2), E = (e) => {
					var t = s0(), n = z(t, !0);
					V(() => q(n, W(o) ? "Hide Promote Options" : "Promote with Reports…")), G("click", t, () => L(o, !W(o))), K(e, t);
				}, D = /* @__PURE__ */ F(() => hm(W(r).phase));
				J(T, (e) => {
					W(D) && e(E);
				});
				var ee = B(T, 2);
				P(C), P(m);
				var O = B(m, 2), k = R(O);
				ap(k, 19, () => n, (e) => e.id, (e, t, n) => {
					var r = p0(), a = z(r, !0);
					V(() => {
						Y(r, 1, `step ${W(i) === W(n) ? "current" : W(i) > W(n) ? "done" : ""}`, "svelte-66ywof"), Q(r, "aria-current", W(i) === W(n) ? "step" : void 0), q(a, W(t).label);
					}), K(e, r);
				});
				var te = B(k, 2), ne = (e) => {
					var t = m0(), n = z(t, !0);
					V((e) => q(n, e), [() => mm(W(r).phase)]), K(e, t);
				};
				J(te, (e) => {
					W(i) === -1 && e(ne);
				}), P(O);
				var re = B(O, 2), ie = (e) => {
					var n = h0(), i = B(R(n), 4), a = R(i), o = B(R(a));
					X(o), P(a);
					var s = B(a, 2), d = B(R(s));
					X(d), P(s);
					var f = B(s, 2), p = B(R(f));
					X(p), P(f), P(i);
					var m = z(B(i, 2));
					P(n), V(() => Z(m, "disabled", t.busyOp !== null)), $(o, () => W(c), (e) => L(c, e)), $(d, () => W(l), (e) => L(l, e)), $(p, () => W(u), (e) => L(u, e)), G("click", m, () => function(e) {
						let n = W(c).trim(), r = W(l).trim(), i = W(u).trim();
						t.onPromoteJob({
							job_id: e,
							...n ? { base_report_path: n } : {},
							...r ? { tuned_report_path: r } : {},
							...i ? { slot_dir: i } : {}
						});
					}(W(r).id)), K(e, n);
				}, ae = /* @__PURE__ */ F(() => W(o) && hm(W(r).phase));
				J(re, (e) => {
					W(ae) && e(ie);
				});
				var oe = B(re, 2), A = (e) => {
					var n = nv(), r = R(n), i = B(R(r), 2), a = z(i, !0);
					P(r);
					var o = B(r, 2), s = B(R(o)), c = z(s, !0), l = B(s, 2), u = (e) => {
						var n = g0(), r = z(B(ca(n)), !0);
						V(() => q(r, t.bundleReport.gate_decision)), K(e, n);
					};
					J(l, (e) => {
						t.bundleReport.gate_decision && e(u);
					}), P(o);
					var d = B(o, 2);
					ap(d, 21, () => t.bundleReport.checks, (e) => e.name, (e, t) => {
						var n = _0(), r = R(n), i = z(r, !0), a = B(r, 2), o = z(a, !0), s = z(B(a, 2), !0);
						P(n), V(() => {
							Y(r, 1, `pill ${W(t).passed ? "good" : "bad"}`, "svelte-66ywof"), q(i, W(t).passed ? "PASS" : "FAIL"), q(o, W(t).name), q(s, W(t).detail);
						}), K(e, n);
					}), P(d);
					var f = B(d, 2), p = (e) => {
						var n = tv();
						ap(n, 20, () => t.bundleReport.errors, (e) => e, (e, t) => {
							var n = ev(), r = z(n, !0);
							V(() => q(r, t)), K(e, n);
						}), P(n), K(e, n);
					};
					J(f, (e) => {
						t.bundleReport.errors.length > 0 && e(p);
					}), P(n), V((e) => {
						Y(i, 1, `pill ${t.bundleReport.status === "verified" ? "good" : t.bundleReport.status === "incomplete" ? "warn" : "bad"}`, "svelte-66ywof"), q(a, e), q(c, t.bundleReport.manifest_path);
					}, [() => t.bundleReport.status.toUpperCase()]), K(e, n);
				};
				J(oe, (e) => {
					t.bundleReport && t.bundleReport.bundle_dir === W(r).spec.output_dir && e(A);
				});
				var se = B(oe, 2), j = (e) => {
					(function(e, t) {
						ut(t, !0), up(e, m1);
						let n = /* @__PURE__ */ F(() => {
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
						var r = rf(), i = ca(r), a = (e) => {
							var r = p1(), i = R(r), a = R(i), o = z(a), s = B(a, 2), c = R(s), l = B(c), u = z(l, !0), d = B(l);
							P(s), P(i);
							var f = B(i, 2);
							Q(f, "viewBox", "0 0 260 56");
							var p = z(f);
							P(r), V((e, r, i, a, s) => {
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
						return W(d);
					} });
				};
				J(se, (e) => {
					W(d).length >= 2 && e(j);
				});
				var ce = B(se, 2), le = R(ce), ue = B(R(le));
				X(ue), P(le);
				var M = B(le, 2), N = B(R(M)), de = R(N);
				de.value = de.__value = 80;
				var fe = B(de);
				fe.value = fe.__value = 200;
				var pe = B(fe);
				pe.value = pe.__value = 500, P(N);
				var me;
				hp(N), P(M), P(ce);
				var he = B(ce, 2), ge = (e) => {
					var t = rv(), n = z(t, !0);
					V((e) => q(n, e), [() => W(f).join("\n")]), K(e, t);
				}, _e = (e) => {
					var t = iv(), n = z(t);
					V(() => q(n, `No worker log lines match "${W(a) ?? ""}".`)), K(e, t);
				}, et = (e) => {
					K(e, av());
				};
				J(he, (e) => {
					W(f).length > 0 ? e(ge) : t.jobLogs && t.jobLogs.worker_log_tail.length > 0 ? e(_e, 1) : e(et, -1);
				});
				var tt = B(he, 2), nt = (e) => {
					var t = ov(), n = z(B(ca(t), 2), !0);
					V((e) => q(n, e), [() => W(p).join("\n")]), K(e, t);
				};
				J(tt, (e) => {
					W(p).length > 0 && e(nt);
				}), P(s), V(() => {
					Q(s, "aria-label", `Job inspector for ${W(r).id ?? ""}`), q(_, `Inspector · ${W(r).id ?? ""}`), q(b, W(r).spec.output_dir), Z(w, "disabled", t.busyOp !== null), me !== (me = t.logLines) && (N.value = (N.__value = me) ?? "", mp(N, me));
				}), G("click", w, () => t.onVerifyBundle(W(r).spec.output_dir)), G("click", ee, () => t.onSelectJob(W(r).id)), $(ue, () => W(a), (e) => L(a, e)), G("change", N, (e) => t.onChangeLogLines(Number(e.currentTarget.value))), K(e, s);
			};
			J(b, (e) => {
				W(r) && e(x);
			}), K(e, m), dt();
		}(B(o, 2), {
			get jobs() {
				return W(f);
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
				return W(h);
			},
			get jobLogs() {
				return W(g);
			},
			get logLines() {
				return W(_);
			},
			get bundleReport() {
				return W(v);
			},
			onSelectJob: ne,
			onChangeLogLines: re,
			onRunJob: ie,
			onCancelJob: ae,
			onPromoteJob: oe,
			onDeleteJob: A,
			onVerifyBundle: se
		}), K(e, t);
	};
	J(tn, (e) => {
		W(r) === "jobs" && e(nn);
	});
	var rn = B(tn, 2);
	(function(e, t) {
		ut(t, !0), up(e, f1);
		let n = /* @__PURE__ */ I(""), r = /* @__PURE__ */ I(""), i = /* @__PURE__ */ I(""), a = /* @__PURE__ */ I("http://127.0.0.1:9337/v1"), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I("benchmarks/gate0/prompts/exec_tasks.jsonl"), c = /* @__PURE__ */ I("staging/eval-report.json"), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I("eval,control"), d = /* @__PURE__ */ I(null), f = /* @__PURE__ */ F(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0), m = /* @__PURE__ */ F(() => t.busyOp === null && W(a).trim().length > 0 && W(o).trim().length > 0 && W(s).trim().length > 0 && W(c).trim().length > 0), h = /* @__PURE__ */ F(() => t.compareResult?.verdict ?? null), g = /* @__PURE__ */ F(() => t.compareResult?.eval_win_loss_tie ?? null), _ = /* @__PURE__ */ F(() => W(g) ? W(g).wins + W(g).losses + W(g).ties : 0), v = /* @__PURE__ */ F(() => W(h)?.slices ? Object.entries(W(h).slices) : []), y = /* @__PURE__ */ F(() => t.gradeResult ? Object.entries(t.gradeResult) : []);
		var b = d1(), x = R(b), S = R(x), C = B(R(S), 4), w = R(C), T = B(R(w));
		X(T), P(w);
		var E = B(w, 2), D = B(R(E));
		X(D), P(E);
		var ee = B(E, 2), O = B(R(ee));
		X(O), P(ee);
		var k = z(B(ee, 2));
		P(C), P(S);
		var te = B(S, 2), ne = B(R(te), 4), re = R(ne), ie = R(re), ae = B(R(ie));
		X(ae), P(ie);
		var oe = B(ie, 2), A = B(R(oe));
		X(A), P(oe), P(re);
		var se = B(re, 2), j = B(R(se));
		X(j), P(se);
		var ce = B(se, 2), le = R(ce), ue = B(R(le));
		X(ue), P(le);
		var M = B(le, 2), N = B(R(M));
		X(N), P(M), P(ce);
		var de = B(ce, 2), fe = B(R(de));
		X(fe), P(de);
		var pe = B(de, 2), me = R(pe), he = B(me, 2), ge = (e) => {
			var t = e1(), i = ca(t), a = B(i, 2);
			G("click", i, () => L(n, gi(W(d) ?? ""))), G("click", a, () => L(r, gi(W(d) ?? ""))), K(e, t);
		};
		J(he, (e) => {
			W(d) && e(ge);
		}), P(pe), P(ne), P(te), P(x);
		var _e = B(x, 2), et = (e) => {
			var t = c1(), n = R(t), r = R(n), i = B(R(r), 2), a = z(i, !0);
			P(r);
			var o = B(r, 2), s = (e) => {
				var t = t1(), n = z(t);
				V(() => q(n, `Slices evaluated: ${W(h).slice_gate.evaluated_slices ?? ""} · skipped:
            ${W(h).slice_gate.skipped_slices ?? ""} (min n=${W(h).slice_gate.min_slice_count ?? ""})`)), K(e, t);
			};
			J(o, (e) => {
				W(h).slice_gate && e(s);
			}), P(n);
			var c = B(n, 2), l = R(c), u = z(l), d = B(l, 2), f = z(d), m = B(d, 2), y = z(m), b = B(m, 2), x = z(b), S = B(b, 2), C = z(S);
			P(c);
			var w = B(c, 2), T = R(w), E = z(B(R(T), 2), !0);
			P(T);
			var D = B(T, 2), ee = z(B(R(D), 2), !0);
			P(D);
			var O = B(D, 2), k = z(B(R(O), 2), !0);
			P(O);
			var te = B(O, 2), ne = z(B(R(te), 2), !0);
			P(te);
			var re = B(te, 2), ie = z(B(R(re), 2), !0);
			P(re);
			var ae = B(re, 2), oe = z(B(R(ae), 2), !0);
			P(ae), P(w);
			var A = B(w, 2), se = (e) => {
				var t = a1(), n = R(t), r = z(B(R(n), 2));
				P(n);
				var i = B(n, 2), a = R(i), o = (e) => {
					var t = n1();
					V(() => fp(t, `width: ${W(g).wins / W(_) * 100}%`)), K(e, t);
				};
				J(a, (e) => {
					W(g).wins > 0 && e(o);
				});
				var s = B(a, 2), c = (e) => {
					var t = r1();
					V(() => fp(t, `width: ${W(g).ties / W(_) * 100}%`)), K(e, t);
				};
				J(s, (e) => {
					W(g).ties > 0 && e(c);
				});
				var l = B(s, 2), u = (e) => {
					var t = i1();
					V(() => fp(t, `width: ${W(g).losses / W(_) * 100}%`)), K(e, t);
				};
				J(l, (e) => {
					W(g).losses > 0 && e(u);
				}), P(i), P(t), V(() => {
					q(r, `${W(g).wins ?? ""}W · ${W(g).ties ?? ""}T · ${W(g).losses ?? ""}L (${W(_) ?? ""} tasks)`), Q(i, "aria-label", `${W(g).wins ?? ""} wins, ${W(g).ties ?? ""} ties, ${W(g).losses ?? ""} losses`);
				}), K(e, t);
			};
			J(A, (e) => {
				W(_) > 0 && e(se);
			});
			var j = B(A, 2), ce = (e) => {
				var t = s1(), n = R(t), r = B(R(n));
				ap(r, 21, () => W(v), ([e, t]) => e, (e, t) => {
					let n = /* @__PURE__ */ _t(() => p(W(t), 2)), r = () => W(n)[1];
					var i = o1(), a = R(i), o = z(R(a), !0);
					P(a);
					var s = B(a), c = R(s), l = z(c, !0);
					P(s);
					var u = B(s), d = z(u), f = B(u), m = z(f, !0), h = B(f), g = z(h, !0), _ = B(h), v = z(_, !0), y = B(_), b = R(y), x = (e) => {
						var t = nf();
						V(() => q(t, `${r().win_loss_tie.wins ?? ""}/${r().win_loss_tie.losses ?? ""}/${r().win_loss_tie.ties ?? ""}`)), K(e, t);
					}, S = (e) => {
						K(e, nf("—"));
					};
					J(b, (e) => {
						r().win_loss_tie ? e(x) : e(S, -1);
					}), P(y), P(i), V((e, t, i, a) => {
						q(o, W(n)[0]), Y(c, 1, `pill ${e ?? ""}`, "svelte-91ll7b"), q(l, r().status), q(d, `${r().base_count ?? ""}/${r().tuned_count ?? ""}`), q(m, t), q(g, i), q(v, a);
					}, [
						() => {
							var e = r().status;
							return e === "PASS" ? "good" : e === "FAIL" ? "bad" : "neutral";
						},
						() => nh(r().strict_pass_pp_delta, " pp"),
						() => nh(r().reasoning_delta),
						() => nh(r().grounding_violation_pp_delta, " pp")
					]), K(e, i);
				}), P(r), P(n), P(t), K(e, t);
			};
			J(j, (e) => {
				W(v).length > 0 && e(ce);
			}), P(t), V((e, t, n, r, o, s) => {
				Y(i, 1, `pill ${W(h).decision === "GO" ? "good" : "bad"}`, "svelte-91ll7b"), q(a, W(h).decision), Y(l, 1, `pill ${W(h).gates.reasoning_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(u, `Reasoning Gain: ${W(h).gates.reasoning_gain ? "PASS" : "FAIL"}`), Y(d, 1, `pill ${W(h).gates.strict_pass_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(f, `Strict Pass: ${W(h).gates.strict_pass_gain ? "PASS" : "FAIL"}`), Y(m, 1, `pill ${W(h).gates.no_control_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(y, `Control Holdout: ${W(h).gates.no_control_regression ? "PASS" : "FAIL"}`), Y(b, 1, `pill ${W(h).gates.no_grounding_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(x, `Grounding: ${W(h).gates.no_grounding_regression ? "PASS" : "FAIL"}`), Y(S, 1, `pill ${W(h).gates.no_slice_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(C, `Slices: ${W(h).gates.no_slice_regression ? "PASS" : "FAIL"}`), q(E, e), q(ee, t), q(k, n), q(ne, r), q(ie, o), q(oe, s);
			}, [
				() => nh(W(h).eval_strict_pass_pp_delta, " pp"),
				() => nh(W(h).eval_reasoning_delta),
				() => nh(W(h).eval_style_delta),
				() => nh(W(h).control_strict_pass_pp_delta, " pp"),
				() => nh(W(h).eval_grounding_violation_pp_delta, " pp"),
				() => nh(W(h).eval_escalation_pp_delta, " pp")
			]), K(e, t);
		};
		J(_e, (e) => {
			W(h) && W(g) && e(et);
		});
		var tt = B(_e, 2), nt = (e) => {
			var t = u1(), n = B(R(t), 2), r = R(n), i = B(R(r));
			ap(i, 21, () => W(y), ([e, t]) => e, (e, t) => {
				let n = /* @__PURE__ */ _t(() => p(W(t), 2)), r = () => W(n)[1];
				var i = l1(), a = R(i), o = z(R(a), !0);
				P(a);
				var s = B(a), c = z(s, !0), l = B(s), u = z(l), d = B(l), f = z(d, !0), m = B(d), h = z(m, !0), g = B(m), _ = z(g, !0), v = B(g), y = z(v), b = z(B(v));
				P(i), V((e, t, i, a, s, l, d) => {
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
			}), P(i), P(r), P(n), P(t), K(e, t);
		};
		J(tt, (e) => {
			W(y).length > 0 && e(nt);
		}), P(b), V(() => {
			Z(k, "disabled", !W(f)), Z(me, "disabled", !W(m));
		}), $(T, () => W(n), (e) => L(n, e)), $(D, () => W(r), (e) => L(r, e)), $(O, () => W(i), (e) => L(i, e)), G("click", k, function() {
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
				baseReportPath: W(n),
				tunedReportPath: W(r),
				minSliceCount: W(i)
			});
			t.onCompare(e);
		}), $(ae, () => W(a), (e) => L(a, e)), $(A, () => W(o), (e) => L(o, e)), $(j, () => W(s), (e) => L(s, e)), $(ue, () => W(c), (e) => L(c, e)), $(N, () => W(u), (e) => L(u, e)), $(fe, () => W(l), (e) => L(l, e)), G("click", me, async function() {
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
				baseUrl: W(a),
				model: W(o),
				tasksPath: W(s),
				outPath: W(c),
				modelGguf: W(l),
				splits: W(u),
				maxTokens: 1024,
				timeoutSecs: 180
			});
			await t.onGrade(e) && L(d, gi(e.out_path));
		}), K(e, b), dt();
	})(R(rn), {
		get busyOp() {
			return W(s);
		},
		get compareResult() {
			return W(C);
		},
		get gradeResult() {
			return W(w);
		},
		onCompare: function(e) {
			k("Compare reports", async () => {
				let n = await fm(t.host, "compare", e);
				L(C, n), t.host.notifications.show({
					title: `Go/No-Go: ${n.verdict.decision}`,
					tone: n.verdict.decision === "GO" ? "success" : "warning"
				});
			});
		},
		onGrade: async function(e) {
			return k("Grade endpoint", async () => {
				L(w, await fm(t.host, "grade", e)), t.host.notifications.show({
					title: "Endpoint graded",
					description: e.out_path,
					tone: "success"
				});
			});
		}
	}), P(rn);
	var an = B(rn, 2), on = R(an);
	{
		let e = /* @__PURE__ */ F(() => W(n) === "simple");
		(function(e, t) {
			ut(t, !0), up(e, __);
			let n = dm(t, "simpleMode", 3, !1), r = dm(t, "preflight", 3, null), i = dm(t, "profiles", 3, sh), a = /* @__PURE__ */ I("distill"), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(!1), c = /* @__PURE__ */ I(null), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ I(""), f = /* @__PURE__ */ F(() => fh(r()).profile), p = /* @__PURE__ */ F(() => fh(r()).reason), m = /* @__PURE__ */ F(() => W(f)), h = /* @__PURE__ */ F(() => ch(i(), W(m))), g = /* @__PURE__ */ F(() => dh(r())), _ = /* @__PURE__ */ I(""), v = /* @__PURE__ */ I("staging/distill"), y = /* @__PURE__ */ I("open_traffic"), b = /* @__PURE__ */ I(""), x = /* @__PURE__ */ I(""), S = /* @__PURE__ */ F(() => W(h).base_model), C = /* @__PURE__ */ F(() => W(h).recipe), w = /* @__PURE__ */ F(() => W(h).secret_policy), T = /* @__PURE__ */ F(() => W(h).recover_verified_drafts), E = /* @__PURE__ */ F(() => W(h).min_examples), D = /* @__PURE__ */ F(() => W(h).export_gguf), ee = /* @__PURE__ */ F(() => W(h).max_wall_secs), O = /* @__PURE__ */ F(() => W(h).checkpoint_interval_steps), k = /* @__PURE__ */ I(!1), te = /* @__PURE__ */ I(""), ne = /* @__PURE__ */ I(""), re = /* @__PURE__ */ I(""), ie = /* @__PURE__ */ F(() => function(e, t) {
				return t.baseModel.trim() !== e.base_model || t.recipe !== e.recipe || t.secretPolicy !== e.secret_policy || t.recoverVerifiedDrafts !== e.recover_verified_drafts || t.minExamples !== e.min_examples || t.exportGguf !== e.export_gguf || t.maxWallSecs !== e.max_wall_secs;
			}(W(h), {
				baseModel: W(S),
				recipe: W(C),
				secretPolicy: W(w),
				recoverVerifiedDrafts: W(T),
				minExamples: W(E),
				exportGguf: W(D),
				maxWallSecs: W(ee)
			})), ae = /* @__PURE__ */ F(() => !W(h).builtin || lh(W(h))), oe = /* @__PURE__ */ F(() => t.busyOp === null && t.onSaveProfile !== void 0 && W(l).trim().length > 0 && W(S).trim().length > 0);
			function A(e) {
				let t = ch(i(), e);
				L(m, t.id), L(c, null), L(S, t.base_model), L(C, t.recipe), L(w, t.secret_policy), L(T, t.recover_verified_drafts), L(E, t.min_examples), L(D, t.export_gguf), L(ee, t.max_wall_secs), L(O, t.checkpoint_interval_steps);
			}
			function se(e) {
				L(c, null), e ? (L(l, `${W(h).id}-custom`), L(u, `${W(h).label} (Custom)`)) : (L(l, gi(W(h).id)), L(u, gi(W(h).label))), L(d, gi(W(h).hardware_hint)), L(s, !0);
			}
			async function j() {
				if (!t.onSaveProfile) return;
				let e = W(l).trim().toLowerCase();
				await t.onSaveProfile({
					id: e,
					label: W(u).trim() || e,
					hardware_hint: W(d).trim(),
					base_model: W(S).trim(),
					recipe: W(C),
					secret_policy: W(w),
					recover_verified_drafts: W(T),
					min_examples: W(E),
					max_seq_len: W(h).max_seq_len,
					lora_r: W(h).lora_r,
					lora_alpha: W(h).lora_alpha,
					checkpoint_interval_steps: W(O),
					max_wall_secs: W(ee),
					quant_type: W(h).quant_type,
					export_gguf: W(D)
				}) && (L(m, e), L(s, !1));
			}
			async function ce() {
				if (!t.onDeleteProfile) return;
				let e = W(h).id, n = W(h).builtin;
				await t.onDeleteProfile(e) && (L(c, null), n || A(W(f)));
			}
			let le = /* @__PURE__ */ I(""), ue = /* @__PURE__ */ I("30"), M = /* @__PURE__ */ I(!0), N = /* @__PURE__ */ I(!1), de = /* @__PURE__ */ I(""), pe = /* @__PURE__ */ I("staging/ingested"), me = /* @__PURE__ */ I("auto"), he = /* @__PURE__ */ I(""), ge = /* @__PURE__ */ I(""), _e = /* @__PURE__ */ I("redact"), et = /* @__PURE__ */ I(!1), tt = /* @__PURE__ */ F(() => t.busyOp === null && rh(W(_)).length > 0 && W(v).trim().length > 0 && W(S).trim().length > 0 && (!W(k) || !W(D) || W(te).trim().length > 0 && W(ne).trim().length > 0)), nt = /* @__PURE__ */ F(() => t.busyOp === null && W(le).trim().length > 0 && (W(ue).trim().length > 0 || W(M))), rt = /* @__PURE__ */ F(() => t.busyOp === null && rh(W(de)).length > 0 && W(pe).trim().length > 0);
			async function it(e) {
				let n = function(e) {
					let t = rh(e.capturePathsRaw), n = e.workDir.trim(), r = e.baseModel.trim();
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
					capturePathsRaw: W(_),
					workDir: W(v),
					profile: W(m),
					mode: W(y),
					tasksPath: W(b),
					holdoutTasksPath: W(x),
					baseModel: W(S),
					recipe: W(C),
					secretPolicy: W(w),
					recoverVerifiedDrafts: W(T),
					minExamples: W(E),
					maxWallSecs: W(ee),
					checkpointIntervalSteps: W(O),
					exportGguf: W(D),
					promoteAutoServe: W(k),
					promoteBaseReportPath: W(te),
					promoteTasksPath: W(ne),
					promoteSlotDir: W(re),
					dryRun: e
				});
				await t.onDistill(n);
			}
			async function at(e) {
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
					path: W(le),
					maxAgeDays: W(ue),
					dropSecrets: W(M),
					checkEmails: W(N),
					dryRun: e
				});
				await t.onPruneCapture(n);
			}
			var ot = g_(), st = R(ot), ct = (e) => {
				var t = mg(), n = R(t), r = B(n, 2), i = B(r, 2), o = B(i, 2);
				P(t), V(() => {
					Y(n, 1, ff(["subtab", W(a) === "distill" && "active"]), "svelte-1hxpfyd"), Q(n, "aria-selected", W(a) === "distill"), Y(r, 1, ff(["subtab", W(a) === "hygiene" && "active"]), "svelte-1hxpfyd"), Q(r, "aria-selected", W(a) === "hygiene"), Y(i, 1, ff(["subtab", W(a) === "ingest" && "active"]), "svelte-1hxpfyd"), Q(i, "aria-selected", W(a) === "ingest"), Y(o, 1, ff(["subtab", W(a) === "manual" && "active"]), "svelte-1hxpfyd"), Q(o, "aria-selected", W(a) === "manual");
				}), G("click", n, () => L(a, "distill")), G("click", r, () => L(a, "hygiene")), G("click", i, () => L(a, "ingest")), G("click", o, () => L(a, "manual")), K(e, t);
			};
			J(st, (e) => {
				n() || e(ct);
			});
			var lt = B(st, 2), ft = R(lt), pt = R(ft), mt = z(pt, !0), ht = B(pt, 2), gt = R(ht), _t = (e) => {
				K(e, nf("Pick a hardware profile, point at your MoA capture file, and preview or start bounded\n          idle-GPU training."));
			}, en = (e) => {
				K(e, nf("Prepare MoA captures, verify the minimum yield gate, and launch an isolated preemptible\n          training job (with optional dry-run preview before touching disk)."));
			};
			J(gt, (e) => {
				n() ? e(_t) : e(en, -1);
			}), P(ht);
			var tn = B(ht, 2);
			(function(e, t) {
				ut(t, !0), up(e, pg);
				var n = fg(), r = R(n), i = z(B(R(r), 2), !0);
				P(r);
				var a = B(r, 2);
				ap(a, 21, () => t.profiles, (e) => e.id, (e, n) => {
					var r = dg(), i = R(r), a = R(i), o = z(a, !0), s = B(a, 2), c = R(s), l = (e) => {
						K(e, og());
					};
					J(c, (e) => {
						t.recommended === W(n).id && e(l);
					});
					var u = B(c, 2), d = (e) => {
						K(e, sg());
					}, f = (e) => {
						K(e, cg());
					}, p = /* @__PURE__ */ F(() => lh(W(n)));
					J(u, (e) => {
						W(n).builtin ? W(p) && e(f, 1) : e(d);
					});
					var m = B(u, 2), h = (e) => {
						K(e, lg());
					};
					J(m, (e) => {
						t.selected === W(n).id && t.customized && e(h);
					}), P(s), P(i);
					var g = B(i, 2), _ = (e) => {
						var t = ug(), r = z(t, !0);
						V(() => q(r, W(n).hardware_hint)), K(e, t);
					};
					J(g, (e) => {
						W(n).hardware_hint && e(_);
					});
					var v = z(B(g, 2), !0);
					P(r), V((e) => {
						Q(r, "tabindex", t.selected === W(n).id ? 0 : -1), Y(r, 1, ff(["card", t.selected === W(n).id && "selected"]), "svelte-wuhoor"), Q(r, "aria-checked", t.selected === W(n).id), q(o, W(n).label), q(v, e);
					}, [() => {
						var e = W(n);
						return `${e.base_model.split("/").pop() ?? e.base_model} · ${e.recipe === "sft-dpo-lora" ? "SFT+DPO" : "SFT only"} · ${uh(e.max_wall_secs)} cap · ${e.quant_type}`;
					}]), G("click", r, () => t.onSelect(W(n).id)), K(e, r);
				}), P(a), P(n), V(() => q(i, t.recommendationReason)), G("keydown", a, function(e) {
					let n = t.profiles.findIndex((e) => e.id === t.selected), r = t.profiles.length;
					if (r === 0) return;
					let i = -1;
					if (e.key === "ArrowRight" || e.key === "ArrowDown" ? i = (n + 1) % r : e.key === "ArrowLeft" || e.key === "ArrowUp" ? i = (n - 1 + r) % r : e.key === "Home" ? i = 0 : e.key === "End" && (i = r - 1), i < 0) return;
					e.preventDefault();
					let a = t.profiles[i];
					a && (t.onSelect(a.id), e.currentTarget.querySelectorAll("[role=\"radio\"]")[i]?.focus());
				}), K(e, n), dt();
			})(tn, {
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
					return W(ie);
				},
				get recommendationReason() {
					return W(p);
				},
				onSelect: A
			});
			var nn = B(tn, 2), rn = (e) => {
				var n = e_(), r = R(n), i = (e) => {
					var n = gg(), r = ca(n), i = B(r, 2), a = (e) => {
						var n = hg(), r = z(n);
						V(() => {
							Z(n, "disabled", t.busyOp !== null), q(r, `Update "${W(h).label ?? ""}"`);
						}), G("click", n, () => se(!1)), K(e, n);
					};
					J(i, (e) => {
						(W(ie) || !W(h).builtin) && e(a);
					}), V(() => Z(r, "disabled", t.busyOp !== null)), G("click", r, () => se(!0)), K(e, n);
				};
				J(r, (e) => {
					t.onSaveProfile && e(i);
				});
				var a = B(r, 2), o = (e) => {
					var n = rf(), r = ca(n), i = (e) => {
						var n = _g(), r = ca(n), i = z(r, !0), a = B(r, 2);
						V(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, W(h).builtin ? "Confirm Reset" : "Confirm Delete"), Z(a, "disabled", t.busyOp !== null);
						}), G("click", r, ce), G("click", a, () => L(c, null)), K(e, n);
					}, a = (e) => {
						var n = hg(), r = z(n, !0);
						V(() => {
							Z(n, "disabled", t.busyOp !== null), q(r, W(h).builtin ? "Reset Built-in" : "Delete Profile");
						}), G("click", n, () => L(c, gi(W(h).id))), K(e, n);
					};
					J(r, (e) => {
						W(c) === W(h).id ? e(i) : e(a, -1);
					}), K(e, n);
				};
				J(a, (e) => {
					t.onDeleteProfile && W(ae) && e(o);
				}), P(n), K(e, n);
			};
			J(nn, (e) => {
				(t.onSaveProfile || t.onDeleteProfile) && e(rn);
			});
			var an = B(nn, 2), on = (e) => {
				var t = t_(), n = R(t), r = B(R(n), 2);
				P(n);
				var i = B(n, 4), a = R(i), o = B(R(a));
				X(o), P(a);
				var c = B(a, 2), f = B(R(c));
				X(f), P(c);
				var p = B(c, 2), m = B(R(p));
				X(m), P(p), P(i);
				var h = z(B(i, 2));
				P(t), V(() => Z(h, "disabled", !W(oe))), G("click", r, () => L(s, !1)), $(o, () => W(l), (e) => L(l, e)), $(f, () => W(u), (e) => L(u, e)), $(m, () => W(d), (e) => L(d, e)), G("click", h, j), K(e, t);
			};
			J(an, (e) => {
				W(s) && t.onSaveProfile && e(on);
			});
			var sn = B(an, 2), cn = (e) => {
				K(e, n_());
			};
			J(sn, (e) => {
				W(g) && W(C) === "sft-dpo-lora" && e(cn);
			});
			var ln = B(sn, 2), un = R(ln), dn = B(R(un));
			nc(dn), P(un);
			var fn = B(un, 2), pn = (e) => {
				var t = i_(), n = R(t), r = z(n, !0), i = B(n, 2), a = (e) => {
					var t = r_();
					G("click", t, () => A(W(h).id)), K(e, t);
				};
				J(i, (e) => {
					W(ie) && e(a);
				}), P(t), V(() => {
					Q(n, "aria-expanded", W(o)), q(r, W(o) ? "Hide parameters" : "Customize parameters");
				}), G("click", n, () => L(o, !W(o))), K(e, t);
			};
			J(fn, (e) => {
				n() && e(pn);
			});
			var mn = B(fn, 2), hn = (e) => {
				var t = u_(), n = ca(t), r = R(n), i = B(R(r));
				X(i), P(r);
				var a = B(r, 2), o = B(R(a));
				X(o), P(a);
				var s = B(a, 2), c = B(R(s)), l = R(c);
				l.value = l.__value = "sft-dpo-lora";
				var u = B(l);
				u.value = u.__value = "sft-lora", P(c), hp(c), P(s), P(n);
				var d = B(n, 2);
				ap(d, 20, () => ah, (e) => e, (e, t) => {
					var n = a_(), r = {};
					V(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), P(d);
				var f = B(d, 2), p = R(f), m = B(R(p)), h = R(m);
				h.value = h.__value = "open_traffic";
				var g = B(h);
				g.value = g.__value = "benchmark_tasks", P(m), hp(m), P(p);
				var _ = B(p, 2), O = B(R(_)), ie = R(O);
				ie.value = ie.__value = "redact";
				var ae = B(ie);
				ae.value = ae.__value = "drop";
				var oe = B(ae);
				oe.value = oe.__value = "off", P(O), hp(O), P(_);
				var A = B(_, 2), se = B(R(A));
				X(se), P(A);
				var j = B(A, 2), ce = R(j), le = B(ce);
				X(le), P(j), P(f);
				var ue = B(f, 2), M = (e) => {
					var t = o_(), n = B(R(t));
					X(n), P(t), $(n, () => W(b), (e) => L(b, e)), K(e, t);
				}, N = (e) => {
					var t = s_(), n = B(R(t));
					X(n), P(t), $(n, () => W(x), (e) => L(x, e)), K(e, t);
				};
				J(ue, (e) => {
					W(y) === "benchmark_tasks" ? e(M) : e(N, -1);
				});
				var de = B(ue, 2), pe = R(de);
				X(pe), fe(2), P(de);
				var me = B(de, 2), he = R(me);
				X(he), fe(2), P(me);
				var ge = B(me, 2), _e = (e) => {
					var t = l_(), n = ca(t), r = R(n);
					X(r), fe(2), P(n);
					var i = B(n, 2), a = (e) => {
						var t = c_(), n = R(t), r = B(R(n));
						X(r), P(n);
						var i = B(n, 2), a = B(R(i));
						X(a), P(i);
						var o = B(i, 2), s = B(R(o));
						X(s), P(o), P(t), $(r, () => W(te), (e) => L(te, e)), $(a, () => W(ne), (e) => L(ne, e)), $(s, () => W(re), (e) => L(re, e)), K(e, t);
					};
					J(i, (e) => {
						W(k) && e(a);
					}), sm(r, () => W(k), (e) => L(k, e)), K(e, t);
				};
				J(ge, (e) => {
					W(D) && e(_e);
				}), V((e) => q(ce, `Max wall time (secs · ${e ?? ""}) `), [() => uh(W(ee))]), $(i, () => W(v), (e) => L(v, e)), $(o, () => W(S), (e) => L(S, e)), gp(c, () => W(C), (e) => L(C, e)), gp(m, () => W(y), (e) => L(y, m.multiple ? cc(W(y), e) : e)), gp(O, () => W(w), (e) => L(w, e)), $(se, () => W(E), (e) => L(E, e)), $(le, () => W(ee), (e) => L(ee, e)), sm(pe, () => W(T), (e) => L(T, e)), sm(he, () => W(D), (e) => L(D, e)), K(e, t);
			};
			J(mn, (e) => {
				(!n() || W(o)) && e(hn);
			});
			var gn = B(mn, 2), _n = R(gn), er = B(_n, 2);
			P(gn), P(ln), P(ft);
			var tr = B(ft, 2), nr = (e) => {
				var n = d_(), r = R(n), i = R(r), a = B(R(i), 2), o = z(a, !0);
				P(i);
				var s = B(i, 2), c = z(B(R(s)), !0);
				P(s), P(r);
				var l = B(r, 2), u = z(l, !0), d = B(l, 2), f = R(d), p = z(B(R(f), 2));
				P(f);
				var m = B(f, 2), h = z(B(R(m), 2), !0);
				P(m);
				var g = B(m, 2), _ = z(B(R(g), 2), !0);
				P(g);
				var v = B(g, 2), y = z(B(R(v), 2), !0);
				P(v);
				var b = B(v, 2), x = z(B(R(b), 2));
				P(b);
				var S = B(b, 2), C = z(B(R(S), 2), !0);
				P(S), P(d), P(n), V((e) => {
					Y(a, 1, `pill ${e ?? ""}`, "svelte-1hxpfyd"), q(o, t.distillReport.status), q(c, t.distillReport.recipe), q(u, t.distillReport.detail), q(p, `${t.distillReport.prepare_stats.kept_examples ?? ""} / min ${t.distillReport.min_examples ?? ""}`), q(h, t.distillReport.prepare_stats.kept_dpo_pairs), q(_, t.distillReport.prepare_stats.kept_recovered_drafts), q(y, t.distillReport.prepare_stats.skipped_eval_or_control_leak), q(x, `${t.distillReport.prepare_stats.redacted_turns ?? ""} /
              ${t.distillReport.prepare_stats.skipped_secret_turns ?? ""}`), q(C, t.distillReport.prepare_stats.capture_lines_read);
				}, [() => {
					var e = t.distillReport.status;
					return e === "dry_run_ready" || e === "started" || e === "completed" ? "good" : e === "insufficient_yield" || e === "preempted" ? "warn" : "bad";
				}]), K(e, n);
			};
			J(tr, (e) => {
				t.distillReport && e(nr);
			}), P(lt);
			var rr = B(lt, 2), ir = R(rr), ar = B(R(ir), 4), or = R(ar), sr = B(R(or));
			X(sr), P(or);
			var cr = B(or, 2), lr = R(cr), ur = B(R(lr));
			X(ur), P(lr), P(cr);
			var dr = B(cr, 2), fr = R(dr);
			X(fr), fe(2), P(dr);
			var pr = B(dr, 2), mr = R(pr);
			X(mr), fe(2), P(pr);
			var hr = B(pr, 2), gr = R(hr), _r = B(gr, 2), ei = B(_r, 2);
			P(hr), P(ar);
			var ti = B(ar, 2), ni = (e) => {
				var n = p_(), r = R(n), i = z(B(R(r), 2));
				P(r);
				var a = B(r, 2), o = z(B(R(a), 2));
				P(a);
				var s = B(a, 2), c = B(R(s), 2), l = z(c, !0);
				P(s);
				var u = B(s, 2), d = z(B(R(u), 2), !0);
				P(u);
				var f = B(u, 2), p = (e) => {
					var n = f_(), r = z(B(R(n), 2));
					P(n), V((e, t) => q(r, `${e ?? ""} →
                ${t ?? ""}`), [() => th(t.captureSummary.oldest_ts_unix_secs), () => th(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
				};
				J(f, (e) => {
					(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(p);
				}), P(n), V((e) => {
					q(i, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(o, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(c, 1, ff(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-1hxpfyd"), q(l, t.captureSummary.turns_with_secrets), q(d, e);
				}, [() => _m(t.captureSummary.file_bytes)]), K(e, n);
			};
			J(ti, (e) => {
				t.captureSummary && e(ni);
			});
			var ri = B(ti, 2), ii = (e) => {
				var n = m_(), r = R(n), i = B(R(r), 2), a = z(i, !0);
				P(r);
				var o = B(r, 2), s = R(o), c = z(B(R(s), 2));
				P(s);
				var l = B(s, 2), u = z(B(R(l), 2), !0);
				P(l);
				var d = B(l, 2), f = z(B(R(d), 2), !0);
				P(d), P(o), P(n), V(() => {
					Y(i, 1, `pill ${t.pruneSummary.dry_run ? "warn" : "good"}`, "svelte-1hxpfyd"), q(a, t.pruneSummary.dry_run ? "DRY RUN" : "APPLIED"), q(c, `${t.pruneSummary.lines_before ?? ""} → ${t.pruneSummary.lines_kept ?? ""}`), q(u, t.pruneSummary.lines_removed_age), q(f, t.pruneSummary.lines_removed_secrets);
				}), K(e, n);
			};
			J(ri, (e) => {
				t.pruneSummary && e(ii);
			}), P(ir), P(rr);
			var ai = B(rr, 2), oi = R(ai), si = B(R(oi), 4), ci = R(si), li = B(R(ci));
			nc(li), P(ci);
			var ui = B(ci, 2), di = R(ui), fi = B(R(di));
			X(fi), P(di);
			var pi = B(di, 2), mi = B(R(pi)), hi = R(mi);
			hi.value = hi.__value = "auto";
			var _i = B(hi);
			_i.value = _i.__value = "chat";
			var ea = B(_i);
			ea.value = ea.__value = "tools";
			var ta = B(ea);
			ta.value = ta.__value = "completions";
			var na = B(ta);
			na.value = na.__value = "text", P(mi), hp(mi), P(pi);
			var ra = B(pi, 2), ia = B(R(ra)), aa = R(ia);
			aa.value = aa.__value = "redact";
			var oa = B(aa);
			oa.value = oa.__value = "drop";
			var sa = B(oa);
			sa.value = sa.__value = "off", P(ia), hp(ia), P(ra), P(ui);
			var la = B(ui, 2), ua = R(la), da = B(R(ua));
			X(da), P(ua);
			var fa = B(ua, 2), pa = B(R(fa));
			X(pa), P(fa), P(la);
			var ma = B(la, 2), ha = R(ma);
			X(ha), fe(2), P(ma);
			var ga = z(B(ma, 2));
			P(si);
			var _a = B(si, 2), eo = (e) => {
				var n = h_(), r = R(n), i = z(B(R(r), 2));
				P(r);
				var a = B(r, 2), o = z(B(R(a), 2));
				P(a);
				var s = B(a, 2), c = z(B(R(s), 2), !0);
				P(s);
				var l = B(s, 2), u = B(R(l), 2), d = z(R(u), !0);
				P(u), P(l), P(n), V(() => {
					q(i, `${t.ingestManifest.kept_examples ?? ""} / ${t.ingestManifest.kept_val_examples ?? ""}`), q(o, `${t.ingestManifest.redacted_turns ?? ""} / ${t.ingestManifest.skipped_secret_turns ?? ""}`), q(c, t.ingestManifest.skipped_invalid), q(d, t.ingestManifest.train_sft_sha256);
				}), K(e, n);
			};
			J(_a, (e) => {
				t.ingestManifest && e(eo);
			}), P(oi), P(ai);
			var to = B(ai, 2);
			(function(e, t) {
				ut(t, !0), up(e, ag);
				let n = /* @__PURE__ */ I(""), r = /* @__PURE__ */ I("staging/dataset"), i = /* @__PURE__ */ I("open_traffic"), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I("redact"), c = /* @__PURE__ */ I(!0), l = /* @__PURE__ */ I("Qwen/Qwen3-4B"), u = /* @__PURE__ */ I("sft-dpo-lora"), d = /* @__PURE__ */ I("staging/dataset/train_sft.jsonl"), f = /* @__PURE__ */ I("staging/dataset/train_dpo.jsonl"), p = /* @__PURE__ */ I("staging/job-run"), m = /* @__PURE__ */ I(!0), h = /* @__PURE__ */ F(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && (W(i) === "open_traffic" || W(a).trim().length > 0)), g = /* @__PURE__ */ F(() => t.busyOp === null && W(l).trim().length > 0 && W(d).trim().length > 0 && W(p).trim().length > 0 && (W(u) === "sft-lora" || W(f).trim().length > 0));
				var _ = ig(), v = R(_), y = B(R(v), 2), b = R(y), x = B(R(b));
				X(x), P(b);
				var S = B(b, 2), C = B(R(S)), w = R(C);
				w.value = w.__value = "open_traffic";
				var T = B(w);
				T.value = T.__value = "benchmark_tasks", P(C), hp(C), P(S);
				var E = B(S, 2), D = (e) => {
					var t = gh(), n = B(R(t));
					X(n), P(t), $(n, () => W(a), (e) => L(a, e)), K(e, t);
				}, ee = (e) => {
					var t = _h(), n = B(R(t));
					X(n), P(t), $(n, () => W(o), (e) => L(o, e)), K(e, t);
				};
				J(E, (e) => {
					W(i) === "benchmark_tasks" ? e(D) : e(ee, -1);
				});
				var O = B(E, 2), k = R(O), te = B(R(k));
				X(te), P(k);
				var ne = B(k, 2), re = B(R(ne)), ie = R(re);
				ie.value = ie.__value = "redact";
				var ae = B(ie);
				ae.value = ae.__value = "drop";
				var oe = B(ae);
				oe.value = oe.__value = "off", P(re), hp(re), P(ne), P(O);
				var A = B(O, 2), se = R(A);
				X(se), fe(2), P(A);
				var j = B(A, 2), ce = R(j), le = B(ce, 2);
				P(j);
				var ue = B(j, 2), M = (e) => {
					var n = tg(), r = R(n), i = z(B(R(r), 2));
					P(r);
					var a = B(r, 2), o = z(B(R(a), 2));
					P(a);
					var s = B(a, 2), c = B(R(s), 2), l = z(c, !0);
					P(s);
					var u = B(s, 2), d = z(B(R(u), 2), !0);
					P(u);
					var f = B(u, 2), p = (e) => {
						var n = eg(), r = z(B(R(n), 2));
						P(n), V((e, t) => q(r, `${e ?? ""} →
                ${t ?? ""}`), [() => th(t.captureSummary.oldest_ts_unix_secs), () => th(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
					};
					J(f, (e) => {
						(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(p);
					}), P(n), V((e) => {
						q(i, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(o, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(c, 1, ff(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-17jdxoj"), q(l, t.captureSummary.turns_with_secrets), q(d, e);
					}, [() => _m(t.captureSummary.file_bytes)]), K(e, n);
				};
				J(ue, (e) => {
					t.captureSummary && e(M);
				}), P(y), P(v);
				var N = B(v, 2), de = B(R(N), 2), pe = R(de), me = B(R(pe));
				X(me), P(pe);
				var he = B(pe, 2);
				ap(he, 20, () => ah, (e) => e, (e, t) => {
					var n = ng(), r = {};
					V(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), P(he);
				var ge = B(he, 2), _e = B(R(ge)), et = R(_e);
				et.value = et.__value = "sft-dpo-lora";
				var tt = B(et);
				tt.value = tt.__value = "sft-lora", P(_e), hp(_e), P(ge);
				var nt = B(ge, 2), rt = B(R(nt));
				X(rt), P(nt);
				var it = B(nt, 2), at = (e) => {
					var t = rg(), n = B(R(t));
					X(n), P(t), $(n, () => W(f), (e) => L(f, e)), K(e, t);
				};
				J(it, (e) => {
					W(u) === "sft-dpo-lora" && e(at);
				});
				var ot = B(it, 2), st = B(R(ot));
				X(st), P(ot);
				var ct = B(ot, 2), lt = R(ct);
				X(lt), fe(2), P(ct);
				var ft = z(B(ct, 2));
				P(de), P(N), P(_), V((e) => {
					Z(ce, "disabled", e), Z(le, "disabled", !W(h)), Z(ft, "disabled", !W(g));
				}, [() => !W(n).trim() || t.busyOp !== null]), $(x, () => W(n), (e) => L(n, e)), gp(C, () => W(i), (e) => L(i, C.multiple ? cc(W(i), e) : e)), $(te, () => W(r), (e) => L(r, e)), gp(re, () => W(s), (e) => L(s, re.multiple ? cc(W(s), e) : e)), sm(se, () => W(c), (e) => L(c, e)), G("click", ce, () => t.onInspectCapture(W(n).trim())), G("click", le, async function() {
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
				}), $(me, () => W(l), (e) => L(l, e)), gp(_e, () => W(u), (e) => L(u, _e.multiple ? cc(W(u), e) : e)), $(rt, () => W(d), (e) => L(d, e)), $(st, () => W(p), (e) => L(p, e)), sm(lt, () => W(m), (e) => L(m, e)), G("click", ft, async function() {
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
			})(R(to), {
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
			}), P(to), P(ot), V((e) => {
				Q(lt, "hidden", !n() && W(a) !== "distill"), q(mt, n() ? "Quick Distill" : "One-Shot Distillation Wizard"), Z(_n, "disabled", !W(tt)), Z(er, "disabled", !W(tt)), Q(rr, "hidden", n() || W(a) !== "hygiene"), Z(gr, "disabled", e), Z(_r, "disabled", !W(nt)), Z(ei, "disabled", !W(nt)), Q(ai, "hidden", n() || W(a) !== "ingest"), Z(ga, "disabled", !W(rt)), Q(to, "hidden", n() || W(a) !== "manual");
			}, [() => !W(le).trim() || t.busyOp !== null]), $(dn, () => W(_), (e) => L(_, e)), G("click", _n, () => it(!0)), G("click", er, () => it(!1)), $(sr, () => W(le), (e) => L(le, e)), $(ur, () => W(ue), (e) => L(ue, e)), sm(fr, () => W(M), (e) => L(M, e)), sm(mr, () => W(N), (e) => L(N, e)), G("click", gr, () => t.onInspectCapture(W(le).trim())), G("click", _r, () => at(!0)), G("click", ei, () => at(!1)), $(li, () => W(de), (e) => L(de, e)), $(fi, () => W(pe), (e) => L(pe, e)), gp(mi, () => W(me), (e) => L(me, mi.multiple ? cc(W(me), e) : e)), gp(ia, () => W(_e), (e) => L(_e, ia.multiple ? cc(W(_e), e) : e)), $(da, () => W(he), (e) => L(he, e)), $(pa, () => W(ge), (e) => L(ge, e)), sm(ha, () => W(et), (e) => L(et, e)), G("click", ga, async function() {
				let e = function(e) {
					let t = rh(e.inputPathsRaw), n = e.outDir.trim();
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
					inputPathsRaw: W(de),
					outDir: W(pe),
					format: W(me),
					valPath: W(he),
					testPath: W(ge),
					secretPolicy: W(_e),
					redactEmails: W(et)
				});
				await t.onIngestDataset(e);
			}), K(e, ot), dt();
		})(on, {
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
			get captureSummary() {
				return W(y);
			},
			get pruneSummary() {
				return W(b);
			},
			get distillReport() {
				return W(x);
			},
			get ingestManifest() {
				return W(S);
			},
			onDistill: async function(e) {
				await k(e.dry_run ? "Dry-run distill" : "Start distillation", async () => {
					let n = await fm(t.host, "distill", e);
					L(x, n), t.host.notifications.show({
						title: e.dry_run ? `Dry-run: ${n.status}` : `Distill: ${n.status}`,
						description: n.detail,
						tone: n.status === "dry_run_ready" || n.status === "started" || n.status === "completed" ? "success" : "warning"
					});
				}) && !e.dry_run && W(x)?.job && L(r, "jobs");
			},
			onSaveProfile: async function(e) {
				return k("Save profile", async () => {
					let n = await fm(t.host, "save_profile", e);
					n.profiles.length > 0 && L(d, n.profiles.slice()), O("good", "Profile saved", `${n.profile.label} (${n.profile.id})`);
				});
			},
			onDeleteProfile: async function(e) {
				return k("Delete profile", async () => {
					let n = await fm(t.host, "delete_profile", { id: e });
					n.profiles.length > 0 && L(d, n.profiles.slice()), O("good", n.reset_to_builtin ? "Built-in profile reset" : "Profile deleted", n.deleted_id);
				});
			},
			onInspectCapture: function(e) {
				k("Inspect capture", async () => {
					L(y, await fm(t.host, "capture_inspect", { path: e }));
				});
			},
			onPruneCapture: async function(e) {
				await k(e.dry_run ? "Preview capture prune" : "Prune capture", async () => {
					let n = await fm(t.host, "capture_prune", e);
					L(b, n), t.host.notifications.show({
						title: n.dry_run ? "Prune dry-run complete" : "Capture pruned",
						description: `${n.lines_before} → ${n.lines_kept} lines`,
						tone: n.dry_run ? "info" : "success"
					});
				});
			},
			onIngestDataset: async function(e) {
				await k("Ingest dataset", async () => {
					let n = await fm(t.host, "ingest_dataset", e);
					L(S, n), t.host.notifications.show({
						title: "Dataset ingested",
						description: `${n.kept_examples} training examples written`,
						tone: "success"
					});
				});
			},
			onPrepareDataset: async function(e) {
				return k("Prepare dataset", async () => {
					await fm(t.host, "prepare", e), t.host.notifications.show({
						title: "Dataset prepared",
						description: e.out_dir,
						tone: "success"
					});
				});
			},
			onPlanJob: async function(e) {
				await k("Plan job", async () => {
					let n = await fm(t.host, "plan_job", e);
					t.host.notifications.show({
						title: "Job planned",
						description: n.id,
						tone: "success"
					});
				}) && L(r, "jobs");
			}
		});
	}
	P(an);
	var sn = B(an, 2);
	(function(e, t) {
		ut(t, !0), up(e, sy);
		let n = /* @__PURE__ */ I("Qwen/Qwen3-4B"), r = /* @__PURE__ */ I("staging/job-run/adapter"), i = /* @__PURE__ */ I("staging/job-run/export"), a = /* @__PURE__ */ I("Q4_K_M"), o = /* @__PURE__ */ F(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && W(i).trim().length > 0);
		var s = oy(), c = R(s), l = R(c), u = R(l), d = B(R(u), 2), f = (e) => {
			var n = uv(), r = z(R(n), !0);
			P(n), V(() => q(r, t.slot.slot_dir)), K(e, n);
		};
		J(d, (e) => {
			t.slot?.slot_dir && e(f);
		}), P(u);
		var p = B(u, 2), m = (e) => {
			var n = dv();
			V(() => Z(n, "disabled", t.busyOp !== null)), G("click", n, function(...e) {
				t.onRollback?.apply(this, e);
			}), K(e, n);
		};
		J(p, (e) => {
			t.slot?.rollback_available && e(m);
		}), P(l);
		var h = B(l, 2), g = (e) => {
			var n = ny(), r = B(R(n), 2), i = R(r), a = z(i, !0), o = B(i, 2), s = (e) => {
				K(e, fv());
			}, c = (e) => {
				K(e, pv());
			};
			J(o, (e) => {
				t.slot.active_file_exists ? e(s) : e(c, -1);
			}), P(r);
			var l = B(r, 4), u = z(l, !0), d = B(l, 4), f = R(d), p = z(f, !0), m = B(f, 2), h = (e) => {
				K(e, mv());
			}, g = (e) => {
				K(e, hv());
			}, _ = (e) => {
				K(e, gv());
			};
			J(m, (e) => {
				t.slot.active_sha256_verified === !0 ? e(h) : t.slot.active_sha256_verified === !1 ? e(g, 1) : e(_, -1);
			}), P(d);
			var v = B(d, 4), y = R(v), b = (e) => {
				var n = ey(), r = ca(n), i = z(r, !0), a = B(r, 2), o = (e) => {
					K(e, _v());
				};
				J(a, (e) => {
					t.slot.rollback_available || e(o);
				}), V(() => q(i, t.slot.previous_gguf)), K(e, n);
			}, x = (e) => {
				K(e, ty());
			};
			J(y, (e) => {
				t.slot.previous_gguf ? e(b) : e(x, -1);
			}), P(v), P(n), V((e) => {
				q(a, t.slot.active_gguf ?? "—"), q(u, e), q(p, t.slot.active_sha256 ?? "—");
			}, [() => _m(t.slot.active_file_bytes)]), K(e, n);
		}, _ = (e) => {
			var n = ry(), r = z(B(R(n)), !0);
			fe(), P(n), V(() => q(r, t.slot?.slot_dir ?? "default slot")), K(e, n);
		};
		J(h, (e) => {
			t.slot?.has_active ? e(g) : e(_, -1);
		}), P(c);
		var v = B(c, 2), y = B(R(v), 4), b = R(y), x = B(R(b));
		X(x), P(b);
		var S = B(b, 2), C = B(R(S));
		X(C), P(S);
		var w = B(S, 2), T = B(R(w));
		X(T), P(w);
		var E = B(w, 2), D = B(R(E));
		X(D), P(E), P(y);
		var ee = B(y, 2);
		ap(ee, 20, () => ah, (e) => e, (e, t) => {
			var n = iy(), r = {};
			V(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), P(ee);
		var O = B(ee, 2);
		ap(O, 20, () => oh, (e) => e, (e, t) => {
			var n = iy(), r = {};
			V(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), P(O);
		var k = B(O, 2), te = z(k), ne = B(k, 2), re = (e) => {
			var n = ay(), r = ca(n), i = B(R(r), 2), a = z(R(i), !0);
			P(i);
			var o = B(i, 4), s = z(R(o), !0);
			P(o);
			var c = B(o, 4), l = z(R(c), !0);
			P(c), P(r);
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
		J(ne, (e) => {
			t.exportPlan && e(re);
		}), P(v), P(s), V(() => Z(te, "disabled", !W(o))), $(x, () => W(n), (e) => L(n, e)), $(C, () => W(r), (e) => L(r, e)), $(T, () => W(i), (e) => L(i, e)), $(D, () => W(a), (e) => L(a, e)), G("click", te, function() {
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
		}), K(e, s), dt();
	})(R(sn), {
		get slot() {
			return W(m);
		},
		get busyOp() {
			return W(s);
		},
		get exportPlan() {
			return W(T);
		},
		onRollback: j,
		onPreviewExportPlan: function(e) {
			k("Export plan", async () => {
				L(T, await fm(t.host, "export_plan", e));
			});
		}
	}), P(sn), P(ce), V((e) => {
		fp(ce, e), q(de, t.page.label), Y(_e, 1, ff(["mode-btn", W(n) === "simple" && "active"]), "svelte-1qah6rb"), Q(_e, "aria-pressed", W(n) === "simple"), Y(et, 1, ff(["mode-btn", W(n) === "advanced" && "active"]), "svelte-1qah6rb"), Q(et, "aria-pressed", W(n) === "advanced"), Z(tt, "disabled", W(s) !== null), Y(at, 1, ff(["tab", W(r) === "jobs" && "active"]), "svelte-1qah6rb"), Q(at, "aria-current", W(r) === "jobs" ? "page" : void 0), q(ot, `Jobs (${W(f).length ?? ""})`), Y(ft, 1, ff(["tab", W(r) === "distill" && "active"]), "svelte-1qah6rb"), Q(ft, "aria-current", W(r) === "distill" ? "page" : void 0), q(pt, W(n) === "simple" ? "Quick Distill" : "Distill & Data"), Q(rn, "hidden", W(n) !== "advanced" || W(r) !== "evaluate"), Q(an, "hidden", W(r) !== "distill"), Q(sn, "hidden", W(n) !== "advanced" || W(r) !== "slot");
	}, [() => hh(t.host.appearance)]), G("click", _e, () => a("simple")), G("click", et, () => a("advanced")), G("click", tt, () => ee(!0, !1)), G("click", at, () => L(r, "jobs")), G("click", ft, () => L(r, "distill")), K(e, ce), dt();
}
tc(["click"]);
// node_modules/svelte/src/reactivity/set.js
var m2 = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], h2 = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], g2 = !1, _2 = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ I(0);
	#n = /* @__PURE__ */ I(0);
	#r = ul || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		g2 || this.#a();
	}
	#i(e) {
		return ul === this.#r ? /* @__PURE__ */ I(e) : ci(e);
	}
	#a() {
		g2 = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of m2) t[e] = function(...t) {
			return W(this.#t), n[e].apply(this, t);
		};
		for (let r of h2) t[r] = function(...t) {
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
e4 = /* @__PURE__ */ n("<section class=\"guardrails svelte-1d3b9og\"><header class=\"hdr svelte-1d3b9og\"><h3 class=\"svelte-1d3b9og\"> </h3> <p class=\"sub svelte-1d3b9og\">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class=\"grid svelte-1d3b9og\"><label class=\"field toggle svelte-1d3b9og\"><input type=\"checkbox\" class=\"svelte-1d3b9og\"/> <span>Preempt active training immediately when local inference starts</span></label> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-resume\">Auto-resume idle cooldown (s, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-resume\" type=\"number\" min=\"0\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-temp\">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-temp\" type=\"number\" min=\"0\" max=\"110\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-min-disk\">Min free disk headroom (GiB, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-min-disk\" type=\"number\" min=\"0\" max=\"10000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-power\">Max Jetson INA3221 power (mW, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-power\" type=\"number\" min=\"0\" max=\"1000000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-wall\">Max wall time per job (s, 0 or 60–604800)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-wall\" type=\"number\" min=\"0\" max=\"604800\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div></div></section>"), t4 = {
	hash: "svelte-1d3b9og",
	code: ".guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:12px;padding:14px 16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.sub.svelte-1d3b9og {color:var(--md-muted);font-size:0.85rem;margin:0;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;font-size:0.85rem;gap:6px;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type=\"number\"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 10px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}input.svelte-1d3b9og:focus-visible,\n  button.svelte-1d3b9og:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}"
};
function n4(e, t) {
	ut(t, !0), up(e, t4);
	function n(e, t) {
		return t === "preempt_on_inference" ? !!(e.preempt_on_inference ?? !0) : Number(e[t] ?? 0);
	}
	let r = /* @__PURE__ */ I({}), i = /* @__PURE__ */ I({}), a = new _2(), o = /* @__PURE__ */ F(() => {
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
				description: ih(n),
				tone: "error"
			});
		} finally {
			a.delete(e);
		}
	}
	var d = e4(), f = R(d), p = z(R(f), !0);
	fe(2), P(f);
	var m = B(f, 2), h = R(m), g = R(h);
	X(g), fe(2), P(h);
	var _ = B(h, 2), v = B(R(_), 2), y = R(v);
	X(y);
	var b = B(y, 2);
	P(v), P(_);
	var x = B(_, 2), S = B(R(x), 2), C = R(S);
	X(C);
	var w = B(C, 2);
	P(S), P(x);
	var T = B(x, 2), E = B(R(T), 2), D = R(E);
	X(D);
	var ee = B(D, 2);
	P(E), P(T);
	var O = B(T, 2), k = B(R(O), 2), te = R(k);
	X(te);
	var ne = B(te, 2);
	P(k), P(O);
	var re = B(O, 2), ie = B(R(re), 2), ae = R(ie);
	X(ae);
	var oe = B(ae, 2);
	P(ie), P(re), P(m), P(d), V((e, n, r, i, a, o, s, c, l, u, f, m, h) => {
		fp(d, e), q(p, t.section.title), function(e, t) {
			var n = am(e);
			n.checked !== (n.checked = t ?? void 0) && (e.checked = t);
		}(g, n), Z(g, "disabled", r), im(y, i), Z(b, "disabled", a), im(C, o), Z(w, "disabled", s), im(D, c), Z(ee, "disabled", l), im(te, u), Z(ne, "disabled", f), im(ae, m), Z(oe, "disabled", h);
	}, [
		() => hh(t.host.appearance),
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
	}), G("input", y, (e) => c("auto_resume_idle_secs", Number(e.currentTarget.value))), G("click", b, () => u("auto_resume_idle_secs", s("auto_resume_idle_secs"))), G("input", C, (e) => c("max_temp_celsius", Number(e.currentTarget.value))), G("click", w, () => u("max_temp_celsius", s("max_temp_celsius"))), G("input", D, (e) => c("min_free_disk_gib", Number(e.currentTarget.value))), G("click", ee, () => u("min_free_disk_gib", s("min_free_disk_gib"))), G("input", te, (e) => c("max_power_mw", Number(e.currentTarget.value))), G("click", ne, () => u("max_power_mw", s("max_power_mw"))), G("input", ae, (e) => c("max_wall_secs", Number(e.currentTarget.value))), G("click", oe, () => u("max_wall_secs", s("max_wall_secs"))), K(e, d), dt();
}
tc([
	"change",
	"input",
	"click"
]);
// src/register-mesh-plugin-ui.ts
async function r(e) {
	return {
		pages: { jobs: ({ element: e, host: t, page: n }) => {
			let r = sf(p2, {
				target: e,
				props: {
					host: t,
					page: n
				}
			});
			return { unmount: () => uf(r) };
		} },
		configSections: { guardrails: ({ element: e, host: t, section: n }) => {
			let r = sf(n4, {
				target: e,
				props: {
					host: t,
					section: n
				}
			});
			return { unmount: () => uf(r) };
		} }
	};
}
export { r as registerMeshPluginUi };
