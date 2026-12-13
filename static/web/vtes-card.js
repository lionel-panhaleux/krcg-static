var ma = Object.defineProperty;
var vs = (e) => {
  throw TypeError(e);
};
var ba = (e, t, n) => t in e ? ma(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var H = (e, t, n) => ba(e, typeof t != "symbol" ? t + "" : t, n), li = (e, t, n) => t.has(e) || vs("Cannot " + n);
var h = (e, t, n) => (li(e, t, "read from private field"), n ? n.call(e) : t.get(e)), q = (e, t, n) => t.has(e) ? vs("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Ae = (e, t, n, r) => (li(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), D = (e, t, n) => (li(e, t, "access private method"), n);
const wr = Symbol("$state"), Ks = Symbol("component"), wa = Symbol("legacy props"), Cr = Symbol("attributes"), mi = Symbol("class"), bi = Symbol("style"), Yn = Symbol("text"), zu = Symbol("hmr anchor");
var js;
const Ca = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!((js = globalThis.document) != null && js.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
), ar = 3, Fn = 8, Ra = 1, Ta = 2, Ws = 4, Aa = 8, Sa = 16, Js = 1, Xs = "[", Qs = "[!", wi = "[?", zi = "]", Lt = {}, Le = Symbol("uninitialized"), Zs = "http://www.w3.org/1999/xhtml", Na = "http://www.w3.org/2000/svg", Da = "http://www.w3.org/1998/Math/MathML", el = !1;
function xa() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function or(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function ka() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
let I = !1;
function Ct(e) {
  I = e;
}
let P;
function Me(e) {
  if (e === null)
    throw or(), Lt;
  return P = e;
}
function _n() {
  return Me(/* @__PURE__ */ Nt(P));
}
function U(e) {
  if (I) {
    if (/* @__PURE__ */ Nt(P) !== null)
      throw or(), Lt;
    P = e;
  }
}
function Ci(e = !0) {
  for (var t = 0, n = P; ; ) {
    if (dt(n) === Fn) {
      var r = Ut(n) ?? "";
      if (r === zi) {
        if (t === 0) return n;
        t -= 1;
      } else (r === Xs || r === Qs || // "[?" followed by the serialized error, for failed boundaries
      r.startsWith(wi) || // "[1", "[2", etc. for if blocks
      r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
    }
    var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Nt(n)
    );
    e && ns(n), n = i;
  }
}
function Vi(e) {
  if (!e || dt(e) !== Fn)
    throw or(), Lt;
  return Ut(e) ?? "";
}
var tl = Array.isArray, Fa = Array.prototype.indexOf, In = Array.prototype.includes, jr = Array.from, kr = Object.keys, Kn = Object.defineProperty, Ht = Object.getOwnPropertyDescriptor, Ia = Object.getOwnPropertyDescriptors, Oa = Object.prototype, $a = Array.prototype, nl = Object.getPrototypeOf, hs = Object.isExtensible;
const Ba = () => {
};
function La(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Ma() {
  var e, t, n = new Promise((r, i) => {
    e = r, t = i;
  });
  return { promise: n, resolve: e, reject: t };
}
function Ua(e) {
  var t = j;
  if (t === null)
    return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Gr(e, t);
}
function Gr(e, t) {
  if (e === Lt)
    throw e;
  if (!(t !== null && (t.f & 16384) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & 128) !== 0 && (t.f & 33570816) === 0) {
        if ((t.f & 32768) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (n) {
          e = n;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function Pa(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function qa(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ya() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function za(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Va() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ja() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function rl() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function Ga() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ha() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ka() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Wa() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let ji = !1, Ja = !1, Gi = !1, Ue = null;
function Fr(e) {
  Ue = e;
}
function Hr(e, t = !1, n) {
  Ue = {
    p: Ue,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      j
    ),
    l: null
  };
}
function Kr(e) {
  var t = (
    /** @type {ComponentContext} */
    Ue
  ), n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n)
      gl(r);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Ue = t.p, Hi(e);
}
function Hi(e = {}) {
  return Kn(e, Ks, { value: !0 }), e;
}
function il() {
  return !0;
}
let cn = [];
function sl() {
  var e = cn;
  cn = [], La(e);
}
function Ki(e) {
  if (cn.length === 0 && !Gn) {
    var t = cn;
    queueMicrotask(() => {
      t === cn && sl();
    });
  }
  cn.push(e);
}
function Xa() {
  for (; cn.length > 0; )
    sl();
}
function ll(e) {
  return e === this.v;
}
function Qa(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function al(e) {
  return !Qa(e, this.v);
}
let ol = null;
function Za(e, t, n, r) {
  var i = t.map(Wr);
  {
    r(i);
    return;
  }
}
function eo(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
const to = -7169;
function ft(e, t) {
  e.f = e.f & to | t;
}
function fr(e) {
  (e.f & 512) !== 0 || e.edges === null ? ft(e, 1024) : ft(e, 4096);
}
// @__NO_SIDE_EFFECTS__
function Wr(e) {
  var t = 2050;
  return j !== null && (j.f |= 524288), {
    ctx: Ue,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: ll,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Le
    ),
    wv: 0,
    parent: j,
    ac: null
  };
}
const ps = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function F(e) {
  const t = /* @__PURE__ */ Wr(e);
  return Sl(t), t;
}
// @__NO_SIDE_EFFECTS__
function no(e) {
  const t = /* @__PURE__ */ Wr(e);
  return t.equals = al, t;
}
function ro(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1)
      et(
        /** @type {Effect} */
        t[n]
      );
  }
}
function Jr(e) {
  var t = j, n = e.parent;
  if (!St && n !== null && e.v !== Le && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (n.f & 24576) !== 0)
    return xa(), fr(e), e.v;
  Dn(n);
  try {
    return ro(e), kl(e);
  } finally {
    Dn(t);
  }
}
function Wn(e) {
  var t = (
    /** @type {Derived} */
    e
  );
  if (Zi(t)) {
    var n = he == null ? void 0 : he.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && Mr(r.deps, r.dv) ? (n.delete(t), Ol(t, r)) : Jr(t);
  }
}
function Ir(e) {
  var u;
  var t = (
    /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
    ze
  ), n = t.get(e);
  if (n !== void 0 || $e !== null && (e.f & 512) === 0 && (n = Co(e), n !== void 0))
    return n;
  var r = Xn, i = (
    /** @type {Batch} */
    he
  ), s = (
    /** @type {Map<Value, BatchValue>} */
    O.get(e)
  ), l = s ?? e, a = s === void 0 ? (e.f & 67108864) !== 0 : s.assigned, f = (
    /** @type {DerivedRecord | undefined} */
    i.get_record(e)
  );
  return a && !Qi((f ?? e).deps, l.wv) ? n = l : f !== void 0 && Mr(f.deps, f.dv) ? n = f : s === void 0 && !a && e.dv !== null && Mr(e.deps, e.dv) ? n = e : (Jr(e), n = /** @type {DerivedRecord | undefined} */
  ((u = i.records) == null ? void 0 : u.get(e)) ?? e), (e.f & 512) !== 0 ? t.set(e, n) : $e !== null && Ro(e, n, r), n;
}
function io(e) {
  var t;
  if (e.effects !== null)
    for (const n of e.effects)
      (n.teardown || (n.f & 134217728) !== 0) && ((t = n.teardown) == null || t.call(n), n.fn !== null && (n.teardown = Ba), es(n), Wi(n));
}
function fl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Qn(t);
}
function Or(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: ll,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function Ie(e, t) {
  const n = Or(e);
  return Sl(n), n;
}
// @__NO_SIDE_EFFECTS__
function ul(e, t = !1, n = !0) {
  const r = Or(e);
  return t || (r.equals = al), r;
}
function Rr(e) {
  V !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ut || (V.f & 131072) !== 0) && il() && (V.f & 4325394) !== 0 && (Rt === null || !Rt.has(e)) && Ka();
}
function pe(e, t, n = !1) {
  return Rr(e), jt(e, t, n);
}
function jt(e, t, n = !1) {
  let r = n ? bn(t) : t;
  return Ri(e, r, Tr);
}
function Ri(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = O == null ? void 0 : O.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = Mt.ensure();
    (e.f & 67110914) === 2050 && Jr(
      /** @type {Derived} */
      e
    ), s.capture(e, t, r, !1, n), j !== null && (j.f & 1024) !== 0 && (j.f & 96) === 0 && (Je === null ? bo([e]) : Je.push(e));
  } else St && cl(e);
  return t;
}
function _s(e) {
  jt(e, e.v + 1);
}
let Qt = null, mn = null, Q = null, _r = null, z = null;
function Ti(e) {
  z = e;
}
function $r(e) {
  var t = z = {
    reverted_values: new Map(z == null ? void 0 : z.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: z
  };
  for (const [n, r] of e ?? []) t.reverted_values.set(n, r);
  return t;
}
function cl(e) {
  for (var t = z; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
let O = null, ze = null, he = null, Ai = null;
var ai = /* @__PURE__ */ new Set();
let Gn = !1, Hn = null, Tr = null;
var gs = 0, on = null, oi = 0;
let so = 1, fi = null;
var nr, rr, Xe, yt, wn, lt, at, Wt, Jt, qi, qr, C, Si, Ar, dl, Ni, vl, lo, hl, pl, _l, Di, zn, fn, ao, xi, ki, Fi, oo, Vn;
const Yr = class Yr {
  constructor() {
    q(this, C);
    H(this, "id", so++);
    /** True as soon as `#process` was called */
    H(this, "started", !1);
    H(this, "linked", !0);
    /** @type {Batch | null} */
    H(this, "prev", null);
    /** @type {Batch | null} */
    H(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
    H(this, "async_deriveds", /* @__PURE__ */ new Map());
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    H(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    H(this, "previous", /* @__PURE__ */ new Map());
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    H(this, "records", null);
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    H(this, "folded", []);
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
     */
    q(this, nr, /* @__PURE__ */ new Map());
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
     */
    q(this, rr, /* @__PURE__ */ new Map());
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number>}
     */
    q(this, Xe, /* @__PURE__ */ new Map());
    /**
     * Effects whose async work settled, waiting to be removed from `#pending`
     * when this batch starts processing (so another batch flushing first doesn't
     * treat this batch's boundary work as rendered before it flushes)
     * @type {Effect[]}
     */
    q(this, yt, []);
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    q(this, wn, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number>}
     */
    q(this, lt, /* @__PURE__ */ new Map());
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * marks the path to each effect on the shared effect tree (see #resolve) — is
     * deferred until the batch is processed, so that the markers are created and
     * consumed within a single traversal. Scheduling into other batches (which can
     * happen concurrently, e.g. while a batch is committed) can therefore never
     * observe (and be confused by) this batch's markers.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    q(this, at, []);
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect>}
     */
    q(this, Wt, /* @__PURE__ */ new Set());
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect>}
     */
    q(this, Jt, /* @__PURE__ */ new Set());
    H(this, "is_fork", !1);
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    H(this, "merged", null);
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch>}
     */
    H(this, "merge_requests", /* @__PURE__ */ new Set());
    q(this, qi, !1);
    q(this, qr, !1);
    mn === null ? Qt = mn = this : (mn.next = this, this.prev = mn), mn = this;
  }
  /**
   * Whether `effect` is inside a branch that this batch skips, i.e. doesn't exist in its view of the world
   * @param {Effect} effect
   */
  is_skipped(t) {
    for (var n = (
      /** @type {Effect | null} */
      t
    ); n !== null; n = n.parent)
      if (D(this, C, Ar).call(this, n)) return !0;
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
  is_blocked_by(t, n = null) {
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
    h(this, Wt).add(t), h(this, Jt).delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    (h(this, Wt).delete(t) || !h(this, Jt).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => h(n, Wt).has(t)))) && this.revalidate_branch(t), h(this, Jt).add(t);
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    h(this, Jt).add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var r = n.f;
      (r & 24576) === 0 && !D(this, C, Ar).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, 4096), this.revalidate_branch(n));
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
  capture(t, n, r, i = !1, s = null) {
    var l = this.previous.get(t), a = vo(this, t);
    l === void 0 && (l = a == null ? void 0 : a.previous.get(t), l === void 0 && (t.v !== Le || (t.f & 4194306) === 0) && (l = {
      v: t.v,
      wv: t.wv,
      e: (t.f & 8388608) !== 0,
      assigned: (t.f & 67108864) !== 0
    }), l !== void 0 && this.previous.set(t, l)), St ? cl(t) : l !== void 0 && (z == null || z.reverted_values.set(t, l), z == null || z.derived_cache.clear());
    var f = {
      v: n,
      wv: r ? t.wv : Xi(),
      e: i,
      // a write to a derived is an assignment
      assigned: (t.f & 2) !== 0,
      async: (t.f & 4194304) !== 0
    };
    this.current.set(t, f), gr && (Kt ?? (Kt = /* @__PURE__ */ new Set())).add(t), O == null || O.set(t, f), r && Ji(), ze == null || ze.delete(
      /** @type {Derived} */
      t
    ), !this.is_fork && a !== null && a.previous.set(t, f), !this.is_fork && !r && a === null && ho(t, f), r || (on = null, oi = 0, this.mark(t, 2048, s), on = null);
  }
  deactivate() {
    Q = _r = O = ze = he = null;
  }
  flush() {
    var n;
    var t = $r(this.previous);
    try {
      if (D(this, C, Ni).call(this), ai.size > 0)
        for (const r of ai)
          ai.delete(r), r.linked && !h(r, qr) && D(n = r, C, Ni).call(n);
    } finally {
      gs = 0, Ai = null, Hn = null, Tr = null, z = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    D(this, C, xi).call(this, h(this, rr));
    for (const n of this.async_deriveds.values())
      n.reject(ps);
    D(this, C, Vn).call(this), (t = h(this, wn)) == null || t.resolve();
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
    h(this, nr).set(t, Ze != null && Ze.size ? Ze : null);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    h(this, rr).set(t, Ze != null && Ze.size ? Ze : null);
  }
  settled() {
    return (h(this, wn) ?? Ae(this, wn, Ma())).promise;
  }
  static ensure() {
    if (Q === null) {
      const t = Q = new Yr();
      _r === null && !Gn && Ki(() => {
        t.started || t.flush();
      });
    }
    return Q;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    Q = this, he = this, fi !== this.id && (fi = null);
    {
      O = ze = null;
      return;
    }
  }
  /**
   * The record of `reaction` in this batch's view of the world, i.e. that of this batch
   * or of the (earlier) batches whose changes it includes, if any
   * @param {Reaction} reaction
   * @returns {BatchRecord | undefined}
   */
  get_record(t) {
    var i, s;
    for (var n = (i = this.records) == null ? void 0 : i.get(t), r = this.folded.length; n === void 0 && r--; )
      n = (s = this.folded[r].records) == null ? void 0 : s.get(t);
    return n;
  }
  /**
   * @param {Value} signal
   * @param {number} status should be DIRTY or MAYBE_DIRTY
   * @param {Effect[] | null} [updated_during_traversal]
   * @returns {void}
   */
  mark(t, n, r = null) {
    var i = t.reactions;
    if (i !== null) {
      var s = i.length;
      if (oi += s, oi > 1e5 && on === null && (on = /* @__PURE__ */ new Set()), on !== null) {
        if (on.has(t)) return;
        on.add(t);
      }
      for (var l = 0; l < s; l++) {
        var a = i[l], f = a.f, u = (f & 2048) === 0;
        if ((f & 2) !== 0) {
          u && ft(a, n);
          var c = (
            /** @type {Derived} */
            a
          );
          ze == null || ze.delete(c), this.mark(c, 4096, r);
        } else if (u) {
          var d = (
            /** @type {Effect} */
            a
          );
          (f & 16) !== 0 && Ye !== null && (ft(d, n), Ye.add(d)), r !== null ? (ft(d, n), r.push(d)) : this.schedule(d, n);
        }
      }
    }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed. Its status only applies right
   * away if this is the batch that the current flush processes (next), or if a reaction is running (which
   * may have read what changed). Otherwise, whether an effect is dirty depends on this batch's view of the
   * world, so other batches (which may be processed first) mustn't see it: it is kept with this batch until
   * it is processed, and then checked against the exact versions of its dependencies (i.e. MAYBE_DIRTY)
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(t, n) {
    if (Ai = t, he !== null && he !== this && t !== V) {
      D(this, C, zn).call(this, t, (t.f & 2097152) !== 0 ? n : 4096);
      return;
    }
    if (_r !== this && V === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        D(this, C, zn).call(this, t, 4096);
        return;
      }
      n = 4096;
    }
    D(this, C, ki).call(this, t, n);
  }
};
nr = new WeakMap(), rr = new WeakMap(), Xe = new WeakMap(), yt = new WeakMap(), wn = new WeakMap(), lt = new WeakMap(), at = new WeakMap(), Wt = new WeakMap(), Jt = new WeakMap(), qi = new WeakMap(), qr = new WeakMap(), C = new WeakSet(), Si = function() {
  return !1;
}, /**
 * Whether `effect` is a branch that this batch skips, or that only exists offscreen for other batches
 * @param {Effect} effect
 */
Ar = function(t) {
  return h(this, Wt).has(t) || (t.f & 33554432) !== 0 && !h(this, Jt).has(t);
}, /**
 * Convert the effects that were scheduled in this batch into the root effects
 * that need to be traversed, marking the path to each effect (by clearing the
 * `CLEAN` flag on ancestor branches) so that the traversal can find them.
 * This happens right before traversal rather than at scheduling time, so that
 * the markers left on the (shared) effect tree are created and consumed within
 * a single traversal — scheduling into other batches can never observe them
 * @returns {Effect[]}
 */
dl = function() {
  var t = [];
  for (const s of h(this, at))
    if (!((s.f & 16384) !== 0 || (s.f & 6144) === 0)) {
      for (var n = s, r = !1; n.parent !== null; ) {
        n = n.parent;
        var i = n.f;
        if ((i & 96) !== 0) {
          if ((i & 1024) === 0) {
            r = !0;
            break;
          }
          n.f ^= 1024;
        }
      }
      r || t.push(n);
    }
  return Ae(this, at, []), t;
}, Ni = function() {
  var n;
  for (var t = this; t !== null; )
    t = D(n = t, C, vl).call(n);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
vl = function() {
  var y, b, p, T;
  if (Q = _r = this, h(this, yt).length > 0) {
    for (const v of h(this, yt)) {
      var t = h(this, Xe).get(v) ?? 0;
      t <= 1 ? h(this, Xe).delete(v) : h(this, Xe).set(v, t - 1);
    }
    h(this, yt).length = 0;
  }
  if (z == null || z.derived_cache.clear(), this.started = !0, fi = this.id, h(this, lt).size > 0) {
    for (const [v, S] of h(this, lt)) D(this, C, ki).call(this, v, S);
    h(this, lt).clear();
  }
  this.activate();
  for (var n = Hn = [], r = [], i = Tr = []; h(this, at).length > 0; ) {
    gs++ > 1e3 && (D(this, C, Vn).call(this), uo());
    for (const v of D(this, C, dl).call(this))
      try {
        D(this, C, hl).call(this, v, n, r);
      } catch (S) {
        throw Ii(v, !0), D(this, C, Si).call(this) || this.discard(), S;
      }
    if (h(this, at).length > 0) {
      for (const v of r) h(this, at).push(v);
      for (const v of n) h(this, at).push(v);
      r.length = 0, n.length = 0;
    }
  }
  if (Q = null, i.length > 0) {
    var s = Yr.ensure();
    for (const v of i)
      (v.f & 1024) === 0 && s.schedule(v, 4096);
  }
  if (Hn = null, Tr = null, this.merge_requests.size > 0) {
    const v = Array.from(this.merge_requests, eo).filter((S) => S !== this && S.linked && !S.is_fork).sort((S, N) => S.id - N.id);
    if (this.merge_requests.clear(), v.length > 0) {
      D(this, C, fn).call(this, r), D(this, C, fn).call(this, n);
      for (var l = this, a = v.length; a--; ) {
        var f = v[a];
        f !== l && (D(y = f, C, Di).call(y, l), l = f);
      }
      return l;
    }
  }
  if (D(this, C, Si).call(this)) {
    D(this, C, fn).call(this, r), D(this, C, fn).call(this, n);
    for (const v of h(this, Wt))
      Ii(v);
    return i.length > 0 ? (
      /** @type {Batch} */
      /** @type {unknown} */
      Q
    ) : null;
  }
  const u = D(this, C, pl).call(this);
  if (u)
    return D(this, C, fn).call(this, r), D(this, C, fn).call(this, n), D(b = u, C, Di).call(b, this), u;
  D(this, C, Fi).call(this, !0), D(this, C, xi).call(this, h(this, nr));
  var c = gr, d = Kt;
  try {
    gr = !0;
    var _ = Es(r);
    Es(n, _);
  } finally {
    gr = c, Kt = d;
  }
  (p = h(this, wn)) == null || p.resolve();
  var E = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    Q
  );
  if (h(this, Xe).size === 0 && (h(this, at).length === 0 || E !== null) && D(this, C, Vn).call(this), E !== null && z !== null)
    for (const [v, S] of z.reverted_values)
      ((T = E.previous.get(v)) == null ? void 0 : T.wv) !== S.wv && z.reverted_values.delete(v);
  return E;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
lo = function(t) {
}, /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {Effect[]} effects
 * @param {Effect[]} render_effects
 */
hl = function(t, n, r) {
  t.f ^= 1024;
  for (var i = t.first; i !== null; ) {
    var s = i.f, l = (s & 96) !== 0, a = l && (s & 1024) !== 0, f = a || (s & 139264) !== 0 || D(this, C, Ar).call(this, i);
    if (!f && i.fn !== null) {
      l ? i.f ^= 1024 : (s & 4) !== 0 ? n.push(i) : Zi(i) && Qn(i);
      var u = i.first;
      if (u !== null) {
        i = u;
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
}, pl = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && D(this, C, _l).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
_l = function(t) {
  for (const n of this.current.keys())
    if (t.current.has(n)) return !0;
  return !1;
}, /**
 * Take over the writes of a later batch that depends on this one, because it finished first
 * or aborted one of this batch's runs.
 * Values it produced (async results, deriveds) remain valid; block effects select their
 * branches again for this batch, if needed (their selections are keyed by batch)
 * @param {Batch} batch
 */
Di = function(t) {
  var r, i, s;
  for (const l of t.merge_requests) this.merge_requests.add(l);
  t.merge_requests.clear();
  for (const [l, a] of t.current) {
    if (!this.previous.has(l)) {
      const f = t.previous.get(l);
      f && this.previous.set(l, f);
    }
    this.current.set(l, a);
  }
  for (const [l, a] of t.async_deriveds) {
    const f = this.async_deriveds.get(l);
    f && f !== a && a.promise.then(f.resolve, f.reject), this.async_deriveds.set(l, a);
  }
  for (const [l, a] of t.records ?? [])
    (l.f & 16) === 0 && ((r = this.records) == null || r.get(l), (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(l, a), (i = t.records) == null || i.delete(l));
  if (t.async_deriveds.clear(), h(t, Xe).size > 0) {
    for (const [l, a] of h(t, Xe))
      h(this, Xe).set(l, (h(this, Xe).get(l) ?? 0) + a);
    h(t, Xe).clear();
  }
  if (h(t, yt).length > 0) {
    for (const l of h(t, yt))
      h(this, yt).push(l);
    h(t, yt).length = 0;
  }
  if (h(t, lt).size > 0) {
    for (const [l, a] of h(t, lt))
      D(this, C, zn).call(this, l, a);
    h(t, lt).clear();
  }
  const n = () => t.discard();
  this.oncommit(n), this.ondiscard(n), t.merged = this, D(s = t, C, Vn).call(s);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
zn = function(t, n) {
  (n === 2048 || h(this, lt).get(t) !== 2048) && h(this, lt).set(t, n);
}, /**
 * @param {Effect[]} effects
 */
fn = function(t) {
  for (var n = 0; n < t.length; n += 1) {
    var r = t[n], i = r.f & 6144;
    i !== 0 && (D(this, C, zn).call(this, r, r.dv === null ? 4096 : i), ft(r, 1024));
  }
}, ao = function() {
}, /**
 * Runs the commit/discard callbacks.
 * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
 * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
 * run's view, like they would have during the run: of the values that the current teardown context
 * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
 * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
 * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>} callbacks
 */
xi = function(t) {
  Pl(() => {
    for (const [r, i] of t) {
      if (i === null) {
        r(this);
        continue;
      }
      var n = $r();
      for (const [s, l] of i)
        n.reverted_values.has(s) && n.reverted_values.set(s, l);
      try {
        r(this);
      } finally {
        z = n.parent;
      }
    }
  }), t.clear();
}, /**
 * @param {Effect} effect
 * @param {number} status
 */
ki = function(t, n) {
  (t.f & 2048) === 0 && ft(t, n), h(this, at).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
Fi = function(t = !1) {
  var i, s;
  var n = this.records;
  if (n !== null) {
    this.records = null;
    for (const [l, a] of n)
      if ((l.f & 16386) === 0) {
        var r = (l.f & 4194304) !== 0 && bs(a) && !bs(l);
        if (t && !r && (Ol(l, a), (l.f & 4194304) !== 0))
          for (let f = Qt; f !== null; f = f.next)
            f !== this && !((i = f.records) != null && i.has(l)) && ((s = f.async_deriveds.get(
              /** @type {Effect} */
              l
            )) == null || s.reject(ps));
        Do(l);
      }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
oo = function() {
}, Vn = function() {
  if (this.linked) {
    var t = this.prev, n = this.next;
    t === null ? Qt = n : t.next = n, n === null ? mn = t : n.prev = t, this.linked = !1, D(this, C, Fi).call(this);
  }
};
let Mt = Yr, fo = null;
function L(e) {
  var t = Gn, n = he !== Q ? he : null;
  Gn = !0;
  try {
    for (var r; ; ) {
      if (Xa(), Q === null)
        return (
          /** @type {T} */
          r
        );
      Q.flush();
    }
  } finally {
    Gn = t, he = n;
  }
}
function uo() {
  try {
    Va();
  } catch (e) {
    Gr(e, Ai);
  }
}
var gr = !1, Kt = null;
let Ye = null, Ze = null;
function co(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function Es(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & 24576) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !(Q != null && Q.is_skipped(i)) && !co(i) && Zi(i)) {
      Ye = /* @__PURE__ */ new Set();
      var s = Jn;
      if (Qn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && wl(i), (Ye == null ? void 0 : Ye.size) > 0) {
        var l = z;
        t !== null && $r(t);
        var a = Ze;
        Ze = new Map(t);
        try {
          for (const u of Ye) {
            if ((u.f & 24576) !== 0 || Q != null && Q.is_skipped(u)) continue;
            const c = [u];
            let d = u.parent;
            for (; d !== null; )
              Ye.has(d) && (Ye.delete(d), c.push(d)), d = d.parent;
            for (let _ = c.length - 1; _ >= 0; _--) {
              const E = c[_];
              (E.f & 24576) !== 0 || Q != null && Q.is_skipped(E) || Qn(E);
            }
          }
        } finally {
          Ze = a, Ye == null || Ye.clear(), z = l;
        }
      }
      if (Jn !== s && Q !== null && Kt !== null)
        for (const u of Kt) {
          var f = Q.current.get(u);
          f !== void 0 && f.wv > s && (t ?? (t = /* @__PURE__ */ new Map())).set(u, f);
        }
    }
    Kt == null || Kt.clear();
  }
  return Ye = null, t;
}
function vo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); )
    n = n.next;
  return n;
}
function ho(e, t) {
  Ji(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | 8388608 : e.f & -8388609, (e.f & 2) !== 0 && (e.f |= 67108864, fr(
    /** @type {Derived} */
    e
  ));
}
function Ii(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    ft(e, 1024);
    for (var n = e.first; n !== null; )
      Ii(n, t), n = n.next;
  }
}
function po(e) {
  j === null && (V === null && za(), Ya()), St && qa();
}
function _o(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function nn(e, t) {
  var n = j;
  n !== null && (n.f & 8192) !== 0 && (e |= 8192);
  var r = {
    ctx: Ue,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | 2048 | 512,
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
    r: ol
  }, i = r;
  if ((e & 4) !== 0)
    Hn !== null ? Hn.push(r) : Mt.ensure().schedule(r, 2048);
  else if (t !== null) {
    try {
      Qn(r);
    } catch (l) {
      throw et(r), l;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && // either `null`, or a singular child
    (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= 65536));
  }
  if (i !== null && (i.parent = n, n !== null && _o(i, n), V !== null && (V.f & 2) !== 0 && (e & 64) === 0)) {
    var s = (
      /** @type {Derived} */
      V
    );
    (s.effects ?? (s.effects = [])).push(i);
  }
  return r;
}
function go() {
  return V !== null && !ut;
}
function Br(e) {
  po();
  var t = (
    /** @type {Effect} */
    j.f
  ), n = !V && (t & 32) !== 0 && Ue !== null && !Ue.i;
  if (n) {
    var r = (
      /** @type {ComponentContext} */
      Ue
    );
    (r.e ?? (r.e = [])).push(e);
  } else
    return gl(e);
}
function gl(e) {
  return nn(1048580, e);
}
function Eo(e) {
  Mt.ensure();
  const t = nn(524352, e);
  return () => {
    et(t);
  };
}
function yo(e) {
  Mt.ensure();
  const t = nn(524352, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? Nn(t, () => {
      et(t), r(void 0);
    }) : (et(t), r(void 0));
  });
}
function El(e) {
  return nn(4, e);
}
function yl(e, t = 0) {
  return nn(8 | t, e);
}
function Y(e, t = [], n = [], r = []) {
  Za(r, t, n, (i) => {
    nn(8, () => {
      e(...i.map(o));
    });
  });
}
function Xr(e, t = 0) {
  var n = nn(16 | t, e);
  return n;
}
function Zt(e) {
  return nn(524320, e);
}
function ml(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = St, r = Qr, i = z, s = V;
    ys(!0), tn(null);
    try {
      t.call(null);
    } catch (l) {
      Gr(l, e.parent);
    } finally {
      ys(n, r), Ti(i), tn(s);
    }
  }
}
function Wi(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    var r = n.next;
    (n.f & 64) !== 0 ? n.parent = null : et(n, t), n = r;
  }
}
function mo(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && et(t), t = n;
  }
}
function et(e, t = !0) {
  var n = !1;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (bl(
      e.nodes.start,
      /** @type {TemplateNode} */
      e.nodes.end
    ), n = !0), e.f |= 33554432, Wi(e, t && !n), es(e);
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const s of r)
        s.stop();
    ml(e);
  } finally {
  }
  e.f ^= 33554432, e.f |= 16384;
  var i = e.parent;
  i !== null && i.first !== null && wl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function bl(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Nt(e);
    ns(
      /** @type {ChildNode} */
      e
    ), e = n;
  }
}
function wl(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Nn(e, t, n = !0) {
  var r = [];
  e.f |= 256, Cl(e, r, !0);
  var i = () => {
    n && et(e), t && t();
  }, s = r.length;
  if (s > 0) {
    var l = z, a = () => {
      if (!--s) {
        var u = z;
        try {
          l && (l.derived_cache.clear(), Ti(l)), i();
        } finally {
          l && Ti(u);
        }
      }
    };
    for (var f of r)
      f.out(a);
  } else
    i();
}
function Cl(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= 8192;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const a of r)
        (a.is_global || n) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 64) === 0) {
        var l = (i.f & 65536) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (i.f & 32) !== 0 && (e.f & 16) !== 0;
        Cl(i, t, l ? n : !1);
      }
      i = s;
    }
  }
}
function Lr(e) {
  e.f &= -257, Rl(e, !0);
}
function Rl(e, t) {
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= 8192;
    var n = ji;
    ((e.f & 1024) === 0 || n) && Mt.ensure().schedule(e, 4096);
    for (var r = e.first; r !== null; ) {
      var i = r.next, s = (r.f & 65536) !== 0 || (r.f & 32) !== 0;
      Rl(r, s ? t : !1), r = i;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const a of l)
        (a.is_global || t) && a.in();
  }
}
function Tl(e, t) {
  if (e.nodes)
    try {
      for (var n = e.nodes.start, r = e.nodes.end; n !== null; ) {
        var i = n === r ? null : /* @__PURE__ */ Nt(n);
        ct(t, n), n = i;
      }
    } finally {
    }
}
let St = !1, Qr = 0;
function ys(e, t = Jn) {
  St = e, Qr = t;
}
let Al = { v: void 0, wv: 0, e: !1, assigned: !1 }, V = null, ut = !1;
function tn(e) {
  V = e;
}
let j = null;
function Dn(e) {
  j = e;
}
let Rt = null;
function Sl(e) {
  V !== null && ((V.f & 2097152) !== 0 || (V.f & 2) !== 0) && (Rt ?? (Rt = /* @__PURE__ */ new Set())).add(e);
}
let ve = null, Ve = 0, en = null, Je = null;
function bo(e) {
  Je = e;
}
let Jn = 1, dn = 0, pn = dn;
function ms(e) {
  pn = e;
}
let Tt = 0, $e = null, Xn = 0;
function Ji() {
  Tt !== 0 && ($e == null || $e.clear(), Xn++);
}
function wo() {
  Tt = 0, $e = null;
}
function Co(e) {
  if ($e !== null) {
    var t = $e.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Ro(e, t, n) {
  $e !== null && n === Xn && $e.set(e, { entry: t, wv: t.wv });
}
function Xi(e = !1) {
  return e || Ji(), ++Jn;
}
function Nl(e) {
  return O === null ? (Wn(e), e.wv) : (e.f & 2) !== 0 ? Ir(
    /** @type {Derived} */
    e
  ).wv : (O.get(e) ?? e).wv;
}
function Mr(e, t) {
  if (e !== null) {
    Tt !== 0 && O !== null && (Tt += t.length, Tt > 1e5 && ($e ?? ($e = /* @__PURE__ */ new Map())));
    for (var n = 0; n < t.length; n++)
      if (Nl(e[n]) !== t[n]) return !1;
  }
  return !0;
}
function Qi(e, t, n = null) {
  if (e !== null)
    for (var r = 0; r < e.length; r++) {
      var i = e[r];
      if ((i.f & 2) === 0) {
        if (Nl(i) > t) return !0;
        continue;
      }
      var s = (
        /** @type {Derived} */
        i
      );
      if (O === null ? Wn(
        /** @type {Derived} */
        i
      ) : s = Ir(
        /** @type {Derived} */
        i
      ), s.wv > t) {
        var l = s === i ? (i.f & 67108864) !== 0 : !("dv" in s);
        if (l) return !0;
        if (n === null)
          n = /* @__PURE__ */ new Set();
        else if (n.has(s))
          continue;
        if (Qi(
          /** @type {DerivedRecord} */
          s.deps,
          t,
          n
        ))
          return !0;
        n.add(s);
      }
    }
  return !1;
}
function Dl(e) {
  return (e.f & 4194320) !== 0 && (he == null ? void 0 : he.get_record(e)) || e;
}
function Zi(e) {
  var t = e.f;
  if ((t & 6144) === 0)
    return !1;
  if ((t & 67108864) !== 0) {
    if (Qi(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0)
      return !0;
    var n = Dl(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (O === null) {
      var s = Tt !== 0, l = Xn;
      if (s && (Tt += i.length, Tt > 1e5 && ($e ?? ($e = /* @__PURE__ */ new Map()), (t & 512) === 0 && $e.get(
        /** @type {Derived} */
        e
      ) === null)))
        return !1;
      for (var a = 0, f = i.length; a < f; a++) {
        var u = (
          /** @type {Value[]} */
          r[a]
        );
        if (Wn(u), u.wv !== i[a]) return !0;
      }
      s && (t & 514) === 2 && l === Xn && ($e == null || $e.set(
        /** @type {Derived} */
        e,
        null
      ));
    } else if (!Mr(r, i))
      return !0;
  }
  return (t & 512) !== 0 && ft(e, 1024), !1;
}
function xl(e, t, n) {
  var r = e.reactions;
  if (r !== null && !(Rt !== null && Rt.has(e)))
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if ((s.f & 2) !== 0) {
        var l = (
          /** @type {Derived} */
          s
        );
        if (n ?? (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), xl(l, t, n);
      } else if (t === s) {
        var a = (
          /** @type {Batch} */
          Q
        );
        a.schedule(t, n === void 0 ? 2048 : 4096);
      }
    }
}
let Gt = null;
function bs({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => (
    /** @type {Value[]} */
    e[r].wv !== n
  ));
}
function To(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : he !== null && he === Q;
}
function kl(e) {
  var t = ve, n = Ve, r = en, i = Je, s = V, l = Rt, a = Ue, f = ut, u = pn, c = e.f;
  ve = /** @type {null | Value[]} */
  null, Ve = 0, en = null, Je = null, V = (c & 96) === 0 ? e : null, Rt = null, Fr(e.ctx), ut = !1, pn = ++dn;
  var d = Gt;
  Gt = null;
  try {
    e.f |= 2097152;
    var _ = (
      /** @type {Function} */
      e.fn
    ), E = _();
    if (e.f |= 32768, ws(e, c, E, !1), il() && Je !== null && !ut && // bail out if the effect didn't read anything
    (ve !== null || Ve > 0) && (e.f & 6146) === 0)
      for (var y = 0; y < /** @type {Source[]} */
      Je.length; y++)
        xl(
          Je[y],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (dn++, s.deps !== null)
        for (let p = 0; p < n; p += 1)
          s.deps[p].rv = dn;
      if (t !== null)
        for (const p of t)
          p.rv = dn;
      Je !== null && (i === null ? i = Je : i.push(.../** @type {Source[]} */
      Je));
    }
    return E;
  } catch (p) {
    var b = p;
    try {
      b = Ua(p);
    } finally {
      ws(e, c, b, b === p);
    }
    return b;
  } finally {
    Gt == null || Gt.signal, e.f ^= 2097152, ve = t, Ve = n, en = r, Je = i, V = s, Rt = l, Fr(a), ut = f, pn = u, Gt = d;
  }
}
function ws(e, t, n, r) {
  var i = e.deps, s = Ve + (ve === null ? 0 : ve.length), l = e.dv;
  if ((e.f & 16384) === 0) {
    if ((t & 2) !== 0 && St) {
      for (var a = 0, f = 0; f < s; f++) {
        var u = f < Ve ? (
          /** @type {Value[]} */
          i[f]
        ) : (
          /** @type {Value[]} */
          ve[f - Ve]
        );
        a = Math.max(a, Ul(u));
      }
      Al = {
        v: n,
        wv: a,
        e: r,
        assigned: (t & 67108864) !== 0
      };
      return;
    }
    if ((t & 2) !== 0 && O === null && Qt !== null && Qt.next !== null && Il(
      /** @type {Derived} */
      e,
      t
    ), ve === null && O === null && l !== null && s === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
      for (var c = 0; c < s; c++) l[c] = i[c].wv;
      l.length !== s && (l.length = s), (t & 2) !== 0 && Fl(
        /** @type {Derived} */
        e,
        n,
        r
      );
      return;
    }
    Ao(e, t, s, n, r);
  }
}
function Fl(e, t, n) {
  var r = e.f & -67108865;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Xi(!0), r = n ? r | 8388608 : r & -8388609), e.f = r, fr(e);
}
function Ao(e, t, n, r, i) {
  var S, N, K;
  var s = To(t);
  if (O !== null && (t & 2) !== 0) {
    var l = O.get(
      /** @type {Derived} */
      e
    );
    l !== void 0 && l.wv !== /** @type {Derived} */
    e.wv && (s = !0);
  }
  var a = e.deps, f = a;
  (ve !== null || Ve !== (a == null ? void 0 : a.length)) && (f = Ve === 0 ? ve : (
    /** @type {Value[]} */
    a.slice(0, Ve).concat(ve ?? [])
  ));
  for (var u = !s && O === null && e.dv !== null ? e.dv : [], c = 0; c < n; c++) {
    var d = (
      /** @type {Value[]} */
      f[c]
    );
    u[c] = So(d), O !== null && (t & 2) !== 0 && (u[c] !== d.wv || (d.f & 1026) === 2) && (s = !0);
  }
  u.length !== n && (u.length = n), !s && O !== null && (t & 2) !== 0 && Il(
    /** @type {Derived} */
    e,
    t
  );
  var _ = s || $l(e), E = go() && (e.f & 512) !== 0, y = e.edges;
  if (s && y !== null) {
    if (ve !== null) {
      e.edges = y = y.slice();
      for (d of ve)
        In.call(y, d) || (y.push(d), E && (d.reactions ?? (d.reactions = [])).push(e));
    }
  } else if (!_ && y === a) {
    if (y !== null)
      for (c = Ve; c < y.length; c++) Ur(e, y[c]);
    if (E && ve !== null)
      for (d of ve) (d.reactions ?? (d.reactions = [])).push(e);
    e.edges = f;
  } else {
    var b = new Set(f);
    if (_)
      for (var p = Qt; p !== null; p = p.next)
        for (d of ((N = (S = p.records) == null ? void 0 : S.get(e)) == null ? void 0 : N.deps) ?? []) b.add(d);
    var T = _ ? Array.from(b) : f;
    for (d of y ?? [])
      b.delete(d) || Ur(e, d);
    if (E)
      for (d of b) (d.reactions ?? (d.reactions = [])).push(e);
    e.edges = T;
  }
  if (s) {
    var v = (
      /** @type {Batch} */
      he
    );
    (v.records ?? (v.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & 2) !== 0 ? {
        deps: f,
        dv: u,
        v: r,
        e: i,
        wv: No(
          /** @type {Derived} */
          e,
          v,
          r,
          i
        ),
        ac: Gt
      } : { deps: f, dv: u, ac: Gt }
    );
  } else
    e.deps = f, e.dv = u, (t & 2) !== 0 && (Fl(
      /** @type {Derived} */
      e,
      r,
      i
    ), (K = he == null ? void 0 : he.records) == null || K.delete(e));
}
function Il(e, t) {
  var s;
  var n = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(n === null || n.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & 67108864) !== 0)
  )
    for (var r, i = Qt; i !== null; i = i.next)
      i !== he && !((s = i.records) != null && s.has(e)) && (r ?? (r = {
        deps: e.deps,
        dv: n.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & 8388608) !== 0
      }), (i.records ?? (i.records = /* @__PURE__ */ new Map())).set(e, r));
}
function So(e) {
  if (O === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var t = (
      /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
      ze
    ), n = t.get(
      /** @type {Derived} */
      e
    );
    return n !== void 0 ? n.wv : (en == null ? void 0 : en.get(
      /** @type {Derived} */
      e
    )) ?? -1;
  }
  return (O.get(e) ?? e).wv;
}
function No(e, t, n, r) {
  if (!r) {
    var i = (
      /** @type {DerivedRecord | undefined} */
      t.get_record(e)
    );
    if (i !== void 0 && !i.e && e.equals.call(i, n))
      return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Xi(!0);
}
function Ol(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var n = (
      /** @type {Derived} */
      e
    );
    n.v = t.v, n.wv = /** @type {number} */
    t.wv, n.f = (t.e ? n.f | 8388608 : n.f & -8388609) & -67108865, fr(n);
  }
  e.ac = t.ac ?? null, t.ac = null;
}
function $l(e) {
  var n;
  for (var t = Qt; t !== null; t = t.next)
    if ((n = t.records) != null && n.has(e)) return !0;
  return !1;
}
function Do(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || $l(e))) {
    for (
      var r of
      /** @type {Value[]} */
      t
    )
      (n === null || !In.call(n, r)) && Ur(e, r);
    e.edges = n;
  }
}
function Bl(e, t) {
  var n = e.reactions ?? (e.reactions = []);
  In.call(n, t) || n.push(t);
}
function Ur(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Fa.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ve === null || !In.call(ve, t))) {
    var s = (
      /** @type {Derived} */
      t
    );
    (s.f & 512) !== 0 && (s.f ^= 512, ze == null || ze.delete(s)), s.v !== Le && fr(s), io(s), es(s);
  }
}
function es(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++)
      Ur(e, t[n]);
}
function Qn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    ft(e, 1024);
    var n = j;
    j = e;
    try {
      (t & 16777232) !== 0 ? mo(e) : Wi(e), ml(e);
      var r = kl(e);
      e.teardown = typeof r == "function" ? r : null, e.wv = Jn;
      var i;
      el && Ja && (e.f & 2048) !== 0 && e.edges;
    } finally {
      j = n;
    }
  }
}
function o(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1, i = null;
  if (V !== null && !ut) {
    var s = j !== null && (j.f & 16384) !== 0;
    if (!s && (Rt === null || !Rt.has(e))) {
      r = n && (e.f & 512) === 0 && (V.f & 512) !== 0;
      var l = V.deps;
      if ((V.f & 2097152) !== 0)
        e.rv < dn && (e.rv = dn, ve === null && l !== null && l[Ve] === e ? Ve++ : ve === null ? ve = [e] : ve.push(e));
      else {
        i = V;
        var a = V.edges;
        (a === null || !In.call(a, e)) && (V.edges = a === null ? [e] : [...a, e]), Bl(e, V);
      }
    }
  }
  if (St) {
    var f = Ml(e);
    if (f !== void 0) {
      if (f.e) throw f.v;
      return f.v;
    }
  }
  var u;
  if (n) {
    var c = (
      /** @type {Derived} */
      e
    ), d = (c.f & 32768) === 0;
    if (r && (c.f |= 512), (t & 512) === 0 && !d && Tt === 0) {
      Tt = 1;
      try {
        O === null ? Wn(c) : u = Ir(c);
      } finally {
        wo();
      }
    } else O === null ? Wn(c) : u = Ir(c);
    if (u !== void 0 && (c.f & 512) === 0 && V !== null && !ut && (V.f & 2097152) !== 0) {
      var _ = (en ?? (en = /* @__PURE__ */ new Map())).get(c);
      en.set(c, _ === void 0 || _ === u.wv ? u.wv : -1);
    }
    r && !d && (fl(c), Ll(c));
  } else O !== null && (u = O.get(e));
  if (i !== null && xo(i, e, u === void 0 ? e.wv : u.wv), u !== void 0 && u !== e) {
    if (u.e) throw u.v;
    return u.v;
  }
  if ((e.f & 8388608) !== 0)
    throw e.v;
  return e.v;
}
function xo(e, t, n) {
  var r = Dl(e), i = r.deps;
  r.dv !== null && (i === null || !In.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function Ll(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Bl(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (fl(
        /** @type {Derived} */
        t
      ), Ll(
        /** @type {Derived} */
        t
      ));
}
function Ml(e) {
  var t = e.wv > Qr || z == null ? void 0 : z.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var n = (
    /** @type {Derived} */
    e
  ), r = (z ?? $r()).derived_cache, i = r.get(n);
  if (i !== void 0) return i;
  var s = t ?? (O == null ? void 0 : O.get(n)), l = s === void 0 ? (n.f & 67108864) !== 0 : s.assigned, a = s === void 0 && !l ? n.dv : null, f = n.deps ?? [], u = l || a !== null, c = (a == null ? void 0 : a.length) ?? f.length;
  s ?? (s = {
    v: n.v,
    wv: n.wv,
    e: (n.f & 8388608) !== 0,
    assigned: (n.f & 67108864) !== 0
  });
  for (var d = 0; u && d < c; d++) {
    var _ = Ul(f[d]);
    u = a === null ? _ <= s.wv : _ === a[d];
  }
  return u ? i = s : (Jr(n), i = Al, s.wv < i.wv && !s.e && !i.e && n.equals.call(s, i.v) && (i.wv = s.wv)), r.set(n, i), i;
}
function Ul(e) {
  return (Ml(e) ?? (O == null ? void 0 : O.get(e)) ?? e).wv;
}
function Pl(e) {
  var t = ut;
  try {
    return ut = !0, e();
  } finally {
    ut = t;
  }
}
function ui(e) {
  return ((O == null ? void 0 : O.get(e)) ?? e).v;
}
function Cs(e) {
  var t = St && e.wv <= Qr ? z == null ? void 0 : z.reverted_values.get(e) : void 0;
  return (t ?? (O == null ? void 0 : O.get(e)) ?? e).v;
}
function bn(e) {
  if (typeof e != "object" || e === null || wr in e || Ks in e)
    return e;
  const t = nl(e);
  if (t !== Oa && t !== $a)
    return e;
  var n = /* @__PURE__ */ new Map(), r = tl(e), i = /* @__PURE__ */ Ie(0), s = pn, l = (f) => {
    if (pn === s)
      return f();
    var u = V, c = pn;
    tn(null), ms(s);
    var d = f();
    return tn(u), ms(c), d;
  };
  r && n.set("length", /* @__PURE__ */ Ie(
    /** @type {any[]} */
    e.length
  ));
  var a = (f, u) => l(() => {
    var c = u != null && u.writable ? u.value : Le, d = /* @__PURE__ */ Ie(c);
    try {
      d.v = bn(c);
    } catch {
    }
    return d;
  });
  return new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(f, u, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && Ga(), Rr(i);
        var d = n.get(u);
        return d === void 0 ? l(() => {
          var _ = /* @__PURE__ */ Ie(c.value);
          return n.set(u, _), _;
        }) : jt(d, c.value, !0), !0;
      },
      deleteProperty(f, u) {
        Rr(i);
        var c = n.get(u);
        return c === void 0 && u in f && (c = a(u, Ht(f, u)), n.set(u, c)), c !== void 0 && (jt(c, Le), _s(i)), !0;
      },
      get(f, u, c) {
        var y;
        if (u === wr)
          return e;
        var d = n.get(u), _ = u in f;
        if (d === void 0 && (!_ || (y = Ht(f, u)) != null && y.writable) && (d = l(() => {
          var b = bn(_ ? f[u] : Le), p = /* @__PURE__ */ Ie(b);
          return p;
        }), n.set(u, d)), d !== void 0) {
          var E = o(d);
          return E === Le ? void 0 : E;
        }
        return Reflect.get(f, u, c);
      },
      getOwnPropertyDescriptor(f, u) {
        var E;
        (E = this.has) == null || E.call(this, f, u);
        var c = Reflect.getOwnPropertyDescriptor(f, u), d = n.get(u);
        if (d !== void 0) {
          var _ = o(d);
          if (_ === Le)
            return;
          if (c && "value" in c)
            c.value = _;
          else
            return {
              enumerable: !0,
              configurable: !0,
              value: _,
              writable: !0
            };
        }
        return c;
      },
      has(f, u) {
        var E;
        if (u === wr)
          return !0;
        var c = n.get(u), d = c === void 0 && Reflect.has(f, u);
        if (c !== void 0 || (j !== null || V !== null) && (!d || (E = Ht(f, u)) != null && E.writable)) {
          c === void 0 && (c = l(() => {
            var y = d ? bn(f[u]) : Le, b = /* @__PURE__ */ Ie(y);
            return b;
          }), n.set(u, c));
          var _ = o(c);
          return _ !== Le;
        }
        return d;
      },
      set(f, u, c, d) {
        Rr(i);
        var _ = n.get(u), E = u in f;
        if (r && u === "length")
          for (var y = c; y < ui(
            /** @type {Source<number>} */
            _
          ); y += 1) {
            var b = n.get(y + "");
            b === void 0 && y in f && (b = a(y + "", Ht(f, y)), n.set(y + "", b)), b !== void 0 && jt(b, Le);
          }
        var p = Ht(f, u);
        if (_ === void 0)
          (!E || p != null && p.writable) && (_ = a(u, p), jt(_, bn(c)), n.set(u, _));
        else {
          E = ui(_) !== Le;
          var T = l(() => bn(c));
          jt(_, T);
        }
        if (p != null && p.set && p.set.call(d, c), !E) {
          if (r && typeof u == "string") {
            var v = (
              /** @type {Source<number>} */
              n.get("length")
            ), S = Number(u);
            Number.isInteger(S) && S >= ui(v) && jt(v, S + 1);
          }
          _s(i);
        }
        return !0;
      },
      ownKeys(f) {
        o(i);
        var u = Reflect.ownKeys(f).filter((_) => {
          var E = n.get(_);
          return E === void 0 || Cs(E) !== Le;
        });
        for (var [c, d] of n)
          Cs(d) !== Le && !(c in f) && u.push(c);
        return u;
      },
      setPrototypeOf() {
        Ha();
      }
    }
  );
}
var Rs, ql = rl, Yl = rl;
function ko() {
  if (Rs === void 0) {
    Rs = window;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    ql = Ht(t, "firstChild").get, Yl = Ht(t, "nextSibling").get, hs(e) && (e[mi] = void 0, e[Cr] = null, e[bi] = void 0, e.__e = void 0), hs(n) && (n[Yn] = void 0);
  }
}
function Fo(e) {
  return document.createTextNode(e);
}
function Zn() {
  return document.createTextNode("");
}
function xn() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Se(e) {
  return (
    /** @type {TemplateNode | null} */
    ql.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Nt(e) {
  return (
    /** @type {TemplateNode | null} */
    Yl.call(e)
  );
}
function X(e, t) {
  if (!I)
    return /* @__PURE__ */ Se(e);
  var n = /* @__PURE__ */ Se(P);
  if (n === null)
    n = /** @type {TemplateNode} */
    ct(P, Zn());
  else if (t && dt(n) !== ar) {
    var r = Zn();
    return At(n, r), Me(r), r;
  }
  return t && Zr(
    /** @type {Text} */
    n
  ), Me(n), n;
}
function Et(e, t = !1) {
  if (!I) {
    var n = /* @__PURE__ */ Se(e);
    return $o(n) && Ut(n) === "" ? /* @__PURE__ */ Nt(n) : n;
  }
  if (t) {
    if (dt(P) !== ar) {
      var r = Zn();
      return P && At(P, r), Me(r), r;
    }
    Zr(
      /** @type {Text} */
      P
    );
  }
  return P;
}
function Be(e, t = !1) {
  if (!I)
    return /* @__PURE__ */ Se(e);
  var n = X(e, t);
  return U(e), n;
}
function le(e, t = 1, n = !1) {
  let r = I ? P : e;
  for (var i; t--; )
    i = r, r = /** @type {TemplateNode} */
    /* @__PURE__ */ Nt(r);
  if (!I)
    return r;
  if (n) {
    if (dt(r) !== ar) {
      var s = Zn();
      return r === null ? i && Bo(i, s) : At(r, s), Me(s), s;
    }
    Zr(
      /** @type {Text} */
      r
    );
  }
  return Me(r), r;
}
function zl(e) {
  e.textContent = "";
}
function Vl() {
  if (Ze === null) return !1;
  var e = (
    /** @type {Effect} */
    j.f
  );
  return (e & 32768) !== 0;
}
function ur(e, t, n) {
  return t == null || t === Zs ? (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    n ? document.createElement(e, { is: n }) : document.createElement(e)
  ) : (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e)
  );
}
function er() {
  return document.createDocumentFragment();
}
function Io(e = "") {
  return document.createComment(e);
}
function Oo(e, t, n = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Zr(e) {
  if (
    /** @type {string} */
    e.nodeValue.length < 65536
  )
    return;
  let t = e.nextSibling;
  for (; t !== null && dt(t) === ar; )
    t.remove(), e.nodeValue += /** @type {string} */
    t.nodeValue, t = e.nextSibling;
}
function $o(e) {
  return e instanceof Comment;
}
function dt(e) {
  if (e != null)
    return e.nodeType;
}
function ts(e) {
  return e.nodeName;
}
function tr(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function jl(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function ct(e, t) {
  return e.appendChild(t);
}
function At(e, t) {
  e.before(t);
}
function Bo(e, t) {
  e.after(t);
}
function ns(e) {
  e.remove();
}
function Lo(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function Mo(e, t) {
  e.textContent = t;
}
function Uo(e, t) {
  e.nodeValue = t;
}
function Ut(e) {
  return e.nodeValue;
}
function ei(e, t) {
  return e.getAttribute(t);
}
function rs(e, t) {
  e.removeAttribute(t);
}
function Oi(e, t) {
  e.innerHTML = t;
}
function Gl(e, t) {
  return document.importNode(e, t);
}
function Po(e, t, n, r) {
  e.style.setProperty(t, n, r);
}
function qo(e, t) {
  e.style.removeProperty(t);
}
function Yo(e, t) {
  e.style.cssText = t;
}
function zo(e, t, n) {
  e.classList.toggle(t, n);
}
ko();
const Vo = "5";
var Gs;
typeof window < "u" && ((Gs = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (Gs.v = /* @__PURE__ */ new Set())).add(Vo);
const jo = ["touchstart", "touchmove"];
function Go(e) {
  return jo.includes(e);
}
const Er = Symbol("events"), ci = Symbol("propagation stopped at"), Ho = /* @__PURE__ */ new Set(), Ts = /* @__PURE__ */ new Set(), yr = /* @__PURE__ */ new Map();
function Ko(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if (!t.has(s)) {
        t.add(s);
        var l = Go(s);
        for (const u of [e, document]) {
          var a = yr.get(u);
          a === void 0 && (a = /* @__PURE__ */ new Map(), yr.set(u, a));
          var f = a.get(s);
          f === void 0 ? (u.addEventListener(s, As, { passive: l }), a.set(s, 1)) : a.set(s, f + 1);
        }
      }
    }
  };
  return n(jr(Ho)), Ts.add(n), () => {
    for (var r of t)
      for (const l of [e, document]) {
        var i = (
          /** @type {Map<string, number>} */
          yr.get(l)
        ), s = (
          /** @type {number} */
          i.get(r)
        );
        --s == 0 ? (l.removeEventListener(r, As), i.delete(r), i.size === 0 && yr.delete(l)) : i.set(r, s);
      }
    Ts.delete(n);
  };
}
let di = null, vi = !1;
function As(e) {
  var p, T;
  var t = this, n = e.cancelBubble;
  if (!(n && e[ci] === t)) {
    n || delete e[ci];
    var r = (
      /** @type {Node} */
      t.ownerDocument
    ), i = e.type, s = ((p = e.composedPath) == null ? void 0 : p.call(e)) || [], l = (
      /** @type {null | Element} */
      s[0] || e.target
    );
    di = e, vi || (vi = !0, setTimeout(() => {
      vi = !1, di = null;
    }));
    var a = 0, f = di === e && e[Er];
    if (f) {
      var u = s.indexOf(f);
      if (u !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[Er] = t;
        return;
      }
      var c = s.indexOf(t);
      if (c === -1)
        return;
      u <= c && (a = u);
    }
    if (l = /** @type {Element} */
    s[a] || e.target, l !== t) {
      Kn(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || r;
        }
      });
      var d = V, _ = j;
      tn(null), Dn(null);
      try {
        for (var E, y = []; l !== null && l !== t; ) {
          try {
            var b = (T = l[Er]) == null ? void 0 : T[i];
            b != null && (!/** @type {any} */
            l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === l) && b.call(l, e);
          } catch (v) {
            E ? y.push(v) : E = v;
          }
          if (e.cancelBubble) {
            n || (e[ci] = t);
            break;
          }
          a++, l = a < s.length ? (
            /** @type {Element} */
            s[a]
          ) : null;
        }
        if (E) {
          for (let v of y)
            queueMicrotask(() => {
              throw v;
            });
          throw E;
        }
      } finally {
        l = null, e[Er] = t, delete e.currentTarget, tn(d), Dn(_);
      }
    }
  }
}
var Hs;
const hi = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  ((Hs = globalThis == null ? void 0 : globalThis.window) == null ? void 0 : Hs.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Wo(e) {
  return (
    /** @type {string} */
    (hi == null ? void 0 : hi.createHTML(e)) ?? e
  );
}
function Hl(e) {
  var t = ur("template");
  return Oi(t, Wo(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Pe(e, t) {
  var n = (
    /** @type {Effect} */
    j
  );
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function G(e, t) {
  var n = (t & Js) !== 0, r, i = !e.startsWith("<!>");
  return () => {
    if (I)
      return Pe(P, null), P;
    r === void 0 && (r = Hl(i ? e : "<!>" + e), n || (r = /** @type {TemplateNode} */
    /* @__PURE__ */ Se(r)));
    var s = (
      /** @type {TemplateNode} */
      Gl(r, !0)
    );
    if (n) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Se(s)
      ), a = (
        /** @type {TemplateNode} */
        tr(s)
      );
      Pe(l, a);
    } else
      Pe(s, s);
    return s;
  };
}
// @__NO_SIDE_EFFECTS__
function Jo(e, t, n = "svg") {
  var r = !e.startsWith("<!>"), i = (t & Js) !== 0, s = `<${n}>${r ? e : "<!>" + e}</${n}>`, l;
  return () => {
    if (I)
      return Pe(P, null), P;
    if (!l) {
      var a = (
        /** @type {DocumentFragment} */
        Hl(s)
      ), f = (
        /** @type {Element} */
        /* @__PURE__ */ Se(a)
      );
      if (i)
        for (l = er(); /* @__PURE__ */ Se(f); )
          ct(
            l,
            /** @type {TemplateNode} */
            /* @__PURE__ */ Se(f)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Se(f);
    }
    var u = (
      /** @type {TemplateNode} */
      Gl(l, !0)
    );
    if (i) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Se(u)
      ), d = (
        /** @type {TemplateNode} */
        tr(u)
      );
      Pe(c, d);
    } else
      Pe(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function is(e, t) {
  return /* @__PURE__ */ Jo(e, t, "svg");
}
function pi(e = "") {
  if (!I) {
    var t = Fo(e + "");
    return Pe(t, t), t;
  }
  var n = P;
  return dt(n) !== ar ? (At(n, n = Zn()), Me(n)) : Zr(
    /** @type {Text} */
    n
  ), Pe(n, n), n;
}
function un() {
  if (I)
    return Pe(P, null), P;
  var e = er(), t = Io(""), n = xn();
  return ct(e, t), ct(e, n), Pe(t, n), e;
}
function m(e, t) {
  if (I) {
    var n = (
      /** @type {Effect & { nodes: EffectNodes }} */
      j
    );
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = P), _n();
    return;
  }
  e !== null && At(
    e,
    /** @type {Node} */
    t
  );
}
var Xo = 589824, Ot, zr, Xt, Cn, mt, Rn, Tn, vn, An, Yi, Sn, Ne, Kl, Wl, Jl, $i, Zo, Bi, Xl, ef;
class Qo {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, n, r, i) {
    q(this, Ne);
    /** @type {Boundary | null} */
    H(this, "parent");
    H(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    H(this, "transform_error");
    /** @type {TemplateNode} */
    q(this, Ot);
    /** @type {TemplateNode | null} */
    q(this, zr, I ? P : null);
    /** @type {BoundaryProps} */
    q(this, Xt);
    /** @type {((anchor: Node) => void)} */
    q(this, Cn);
    /** @type {Effect} */
    q(this, mt);
    /** @type {Effect | null} */
    q(this, Rn, null);
    /** @type {Effect | null} */
    q(this, Tn, null);
    /** @type {Effect | null} */
    q(this, vn, null);
    /** @type {DocumentFragment | null} */
    q(this, An, null);
    /**
     * The number of pending async deriveds/expressions. Public so that `pending()` can
     * create the `effect_pending` source with the current count
     */
    H(this, "local_pending_count", 0);
    q(this, Yi, !1);
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    q(this, Sn, []);
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
     * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
     * @type {Source<number> | null}
     */
    H(this, "effect_pending", null);
    /**
     * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
     * @type {(() => void) | null}
     */
    H(this, "effect_pending_subscriber", null);
    var s;
    Ae(this, Ot, t), Ae(this, Xt, n), Ae(this, Cn, (l) => {
      var a = (
        /** @type {Effect} */
        j
      );
      a.b = this, a.f |= 128, r(l);
    }), this.parent = /** @type {Effect} */
    j.b, this.transform_error = i ?? ((s = this.parent) == null ? void 0 : s.transform_error) ?? ((l) => l), Ae(this, mt, Xr(() => {
      if (I) {
        const l = Vi(
          /** @type {TemplateNode} */
          h(this, zr)
        );
        if (_n(), l.startsWith(wi)) {
          const f = JSON.parse(l.slice(wi.length));
          D(this, Ne, Wl).call(this, f);
        } else
          D(this, Ne, Kl).call(this);
      } else
        D(this, Ne, Bi).call(this);
    }, Xo)), I && Ae(this, Ot, P);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    h(this, Sn).push(t);
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    return t.is_boundary_ready(
      /** @type {Effect} */
      h(this, Rn)
    );
  }
  reveal() {
    if (this.is_pending = !1, h(this, Tn) && Nn(h(this, Tn), () => {
      Ae(this, Tn, null);
    }), h(this, An))
      try {
        At(h(this, Ot), h(this, An)), Ae(this, An, null);
      } finally {
      }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(t) {
    for (const n of h(this, Sn))
      ft(n, 2048), t.push(n);
    h(this, Sn).length = 0;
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
Ot = new WeakMap(), zr = new WeakMap(), Xt = new WeakMap(), Cn = new WeakMap(), mt = new WeakMap(), Rn = new WeakMap(), Tn = new WeakMap(), vn = new WeakMap(), An = new WeakMap(), Yi = new WeakMap(), Sn = new WeakMap(), Ne = new WeakSet(), Kl = function() {
  var t = I;
  try {
    Ae(this, Rn, Zt(() => h(this, Cn).call(this, h(this, Ot))));
  } catch (n) {
    t && Ct(!0), this.error(n);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
Wl = function(t) {
  const n = h(this, Xt).failed, { reset: r, invoke_onerror: i } = D(this, Ne, Jl).call(this, t);
  Ki(i), n && Ae(this, vn, Zt(() => {
    n(
      h(this, Ot),
      () => t,
      () => r
    );
  }));
}, /**
 * Creates the `reset` function for a failed boundary, along with a function
 * that invokes `onerror` with it (if provided)
 * @param {unknown} error
 * @returns {{ reset: () => void, invoke_onerror: () => void }}
 */
Jl = function(t) {
  var n = !1, r = !1;
  const i = () => {
    if (!D(this, Ne, $i).call(this)) {
      if (n) {
        ka();
        return;
      }
      n = !0, r && Wa(), h(this, vn) !== null && Nn(h(this, vn), () => {
        Ae(this, vn, null);
      }), D(this, Ne, Xl).call(this, () => {
        D(this, Ne, Bi).call(this);
      });
    }
  };
  return { reset: i, invoke_onerror: () => {
    var l, a;
    if (!D(this, Ne, $i).call(this))
      try {
        r = !0, (a = (l = h(this, Xt)).onerror) == null || a.call(l, t, i), r = !1;
      } catch (f) {
        Gr(f, h(this, mt) && h(this, mt).parent);
      }
  } };
}, $i = function() {
  return (h(this, mt).f & 33570816) !== 0;
}, Zo = function() {
  h(this, Xt).pending;
}, Bi = function() {
  try {
    this.local_pending_count = 0, Ae(this, Rn, Zt(() => {
      h(this, Cn).call(this, h(this, Ot));
    }));
    const r = ji ? h(this, Xt).pending : void 0;
    var t = Mt.ensure(), n;
    r && this.is_ready(t);
  } catch (r) {
    this.error(r);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
Xl = function(t) {
  var n = j, r = V, i = Ue;
  Dn(h(this, mt)), tn(h(this, mt)), Fr(h(this, mt).ctx);
  try {
    return Mt.ensure(), t();
  } finally {
    Dn(n), tn(r), Fr(i);
  }
}, /**
 * @param {unknown} error
 */
ef = function(t) {
};
function De(e, t) {
  var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
  n !== /** @type {any} */
  (e[Yn] ?? (e[Yn] = Ut(e))) && (e[Yn] = n, Uo(e, `${n}`));
}
function Ql(e, t) {
  return Zl(e, t);
}
function tf(e, t) {
  t.intro = t.intro ?? !1;
  const n = t.target, r = I, i = P;
  try {
    for (var s = /* @__PURE__ */ Se(n); s && (dt(s) !== Fn || Ut(s) !== Xs); )
      s = /* @__PURE__ */ Nt(s);
    if (!s)
      throw Lt;
    Ct(!0), Me(
      /** @type {Comment} */
      s
    );
    const l = Zl(e, { ...t, anchor: s });
    return Ct(!1), /**  @type {Exports} */
    l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((a) => a.startsWith("https://svelte.dev/e/")))
      throw l;
    return l !== Lt && console.warn("Failed to hydrate: ", l), t.recover === !1 && ja(), zl(n), Ct(!1), Ql(e, t);
  } finally {
    Ct(r), Me(i);
  }
}
function Zl(e, t) {
  return nf(e, t);
}
function nf(e, { target: t, anchor: n, props: r = {}, events: i, context: s, intro: l = !0, transformError: a, renderer: f }) {
  var u = void 0, c = yo(() => {
    var d = n ?? /** @type {Text} */
    ct(
      /** @type {Node} */
      t,
      xn()
    );
    new Qo(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (E) => {
        Hr({});
        var y = (
          /** @type {ComponentContext} */
          Ue
        );
        if (s && (y.c = s), i && (r.$$events = i), I && Pe(
          /** @type {TemplateNode} */
          E,
          null
        ), u = e(E, r) || Hi(), I && (j.nodes.end = P, P === null || dt(P) !== Fn || Ut(P) !== zi))
          throw or(), Lt;
        Kr();
      },
      a
    );
    var _ = f ? null : Ko(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (_ == null || _(), d !== n) {
        var E = jl(
          /** @type {Node} */
          d
        );
        E && Lo(
          E,
          /** @type {ChildNode} */
          d
        );
      }
    };
  });
  return Li.set(u, c), u;
}
let Li = /* @__PURE__ */ new WeakMap();
function rf(e, t) {
  const n = Li.get(e);
  return n ? (Li.delete(e), n(t)) : Promise.resolve();
}
var bt, wt, ot, hn, ir, Vr, sr, lr;
class ea {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, n = !0) {
    /** @type {TemplateNode} */
    H(this, "anchor");
    /** @type {Map<Batch, Key>} */
    q(this, bt, /* @__PURE__ */ new Map());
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
    q(this, wt, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    q(this, ot, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    q(this, hn, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    q(this, ir, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    q(this, Vr, null);
    /**
     * @param {Batch} batch
     */
    q(this, sr, (t) => {
      if (h(this, bt).has(t))
        try {
          var n = (
            /** @type {Key} */
            h(this, bt).get(t)
          ), r = h(this, wt).get(n);
          if (r)
            Lr(r), h(this, hn).delete(n);
          else {
            var i = h(this, ot).get(n);
            i && (Lr(i.effect), h(this, wt).set(n, i.effect), h(this, ot).delete(n), ns(
              /** @type {ChildNode} */
              tr(i.fragment)
            ), At(this.anchor, i.fragment), r = i.effect, r.f &= -33554433);
          }
          h(this, lr).call(this, t);
          for (const [s, l] of h(this, wt)) {
            if (s === n || h(this, hn).has(s)) continue;
            const a = () => {
              if (Array.from(h(this, bt).values()).includes(s)) {
                var u = er();
                Tl(l, u), ct(u, xn()), h(this, ot).set(s, { effect: l, fragment: u });
              } else
                et(l);
              h(this, hn).delete(s), h(this, wt).delete(s);
            };
            h(this, ir) || !r ? (h(this, hn).add(s), Nn(l, a, !1)) : a();
          }
        } finally {
        }
    });
    /**
     * @param {Batch} batch
     */
    q(this, lr, (t) => {
      for (const r of h(this, bt).keys())
        (r === t || !r.linked) && h(this, bt).delete(r);
      const n = Array.from(h(this, bt).values());
      for (const [r, i] of h(this, ot))
        n.includes(r) || (et(i.effect), h(this, ot).delete(r));
    });
    this.anchor = t, Ae(this, ir, n), Ae(this, Vr, ol);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, n) {
    var r = (
      /** @type {Batch} */
      Q
    ), i = Vl();
    if (n && !h(this, wt).has(t) && !h(this, ot).has(t))
      if (i) {
        var s = er(), l = xn();
        ct(s, l);
        var a = Zt(() => n(l));
        a.f |= 33554432, r.unskip_new_effect(a), h(this, ot).set(t, { effect: a, fragment: s });
      } else
        h(this, wt).set(
          t,
          Zt(() => n(this.anchor))
        );
    if (h(this, bt).set(r, t), i) {
      for (const [f, u] of h(this, wt))
        f === t ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [f, u] of h(this, ot))
        f === t ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      r.oncommit(h(this, sr)), r.ondiscard(h(this, lr));
    } else
      I && (this.anchor = P), h(this, sr).call(this, r);
  }
}
bt = new WeakMap(), wt = new WeakMap(), ot = new WeakMap(), hn = new WeakMap(), ir = new WeakMap(), Vr = new WeakMap(), sr = new WeakMap(), lr = new WeakMap();
function sf(e, t, ...n) {
  var r = new ea(e);
  Xr(() => {
    const i = t() ?? null;
    r.ensure(i, i && ((s) => i(s, ...n)));
  }, 65536);
}
function re(e, t, n = !1) {
  var r;
  I && (r = P, _n());
  var i = new ea(e), s = n ? 65536 : 0;
  function l(a, f) {
    if (I) {
      var u = Vi(
        /** @type {TemplateNode} */
        r
      );
      if (a !== parseInt(u.substring(1))) {
        var c = Ci();
        Me(c), i.anchor = c, Ct(!1), i.ensure(a, f), Ct(!0);
        return;
      }
    }
    i.ensure(a, f);
  }
  Xr(() => {
    var a = !1;
    t((f, u = 0) => {
      a = !0, l(u, f);
    }), a || l(-1, null);
  }, s);
}
const Ss = [...` 	
\r\f \v\uFEFF`];
function lf(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (n) {
    for (var i of Object.keys(n))
      if (n[i])
        r = r ? r + " " + i : i;
      else if (r.length)
        for (var s = i.length, l = 0; (l = r.indexOf(i, l)) >= 0; ) {
          var a = l + s;
          (l === 0 || Ss.includes(r[l - 1])) && (a === r.length || Ss.includes(r[a])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(a + 1) : l = a;
        }
  }
  return r === "" ? null : r;
}
function Ns(e, t = !1) {
  var n = t ? " !important;" : ";", r = "";
  for (var i of Object.keys(e)) {
    var s = e[i];
    s != null && s !== "" && (r += " " + i + ": " + s + n);
  }
  return r;
}
function _i(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function af(e, t) {
  if (t) {
    var n = "", r, i;
    if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
      e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
      var s = !1, l = 0, a = !1, f = [];
      r && f.push(...Object.keys(r).map(_i)), i && f.push(...Object.keys(i).map(_i));
      var u = 0, c = -1;
      const b = e.length;
      for (var d = 0; d < b; d++) {
        var _ = e[d];
        if (a ? _ === "/" && e[d - 1] === "*" && (a = !1) : s ? s === _ && (s = !1) : _ === "/" && e[d + 1] === "*" ? a = !0 : _ === '"' || _ === "'" ? s = _ : _ === "(" ? l++ : _ === ")" && l--, !a && s === !1 && l === 0) {
          if (_ === ":" && c === -1)
            c = d;
          else if (_ === ";" || d === b - 1) {
            if (c !== -1) {
              var E = _i(e.substring(u, c).trim());
              if (!f.includes(E)) {
                _ !== ";" && d++;
                var y = e.substring(u, d).trim();
                n += " " + y + ";";
              }
            }
            u = d + 1, c = -1;
          }
        }
      }
    }
    return r && (n += Ns(r)), i && (n += Ns(i, !0)), n = n.trim(), n === "" ? null : n;
  }
  return e == null ? null : String(e);
}
function rt(e, t) {
  return t;
}
function of(e, t, n) {
  for (var r = [], i = t.length, s, l = 0; l < i; l++) {
    let c = t[l];
    Nn(
      c,
      () => {
        if (s) {
          if (s.pending.delete(c), s.done.add(c), s.pending.size === 0) {
            var d = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Mi(e, jr(s.done)), d.delete(s), d.size === 0 && (e.outrogroups = null);
          }
        } else
          r.push(c);
      },
      !1
    );
  }
  if (r.length === i) {
    var a = n !== null && e.pending.size === 0;
    if (a) {
      var f = (
        /** @type {Element} */
        n
      ), u = (
        /** @type {Element} */
        jl(f)
      );
      zl(u), ct(u, f), e.items.clear();
    }
    Mi(e, t, !a);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(r)
    };
    for (const c of r)
      s.pending.delete(c);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(s);
  }
}
function ta(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values())
    for (const r of n)
      t.add(
        /** @type {EachItem} */
        e.items.get(r).e
      );
  return t;
}
function Mi(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? ta(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (r != null && r.has(s)) {
      s.f |= 33554432;
      const l = er();
      Tl(s, l), s !== e.effect.last && (st(e, s.prev, s.next), st(e, e.effect.last, s), st(e, s, null));
    } else
      et(t[i], n);
  }
}
function ff(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups)
      if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var Ds = /* @__PURE__ */ new WeakMap(), xs = {};
function ks() {
  var e = Ds.get(xs);
  if (e) return e;
  var t = xn();
  return Ds.set(xs, t), t;
}
function it(e, t, n, r, i, s = null) {
  var l = e, a = /* @__PURE__ */ new Map(), f = (t & Ws) !== 0;
  if (f) {
    var u = (
      /** @type {Element} */
      e
    );
    l = I ? Me(/* @__PURE__ */ Se(u)) : (
      /** @type {Text} */
      ct(u, xn())
    );
  }
  I && _n();
  var c = null, d = /* @__PURE__ */ no(() => {
    var S = n();
    return (
      /** @type {V[]} */
      tl(S) ? S : S == null ? [] : jr(S)
    );
  }), _ = /* @__PURE__ */ new Map(), E = !0;
  function y(S) {
    if ((v.effect.f & 16384) === 0) {
      try {
        v.pending.delete(S);
        var N = o(d);
        v.fallback = c, uf(v, N, l, t, r), c !== null && (N.length === 0 ? (c.f & 33554432) === 0 ? Lr(c) : (c.f ^= 33554432, jn(c, null, l)) : Nn(c, () => {
          c = null;
        }));
      } finally {
      }
      p();
    }
  }
  function b(S) {
    v.pending.delete(S), (v.effect.f & 16384) === 0 && p();
  }
  function p() {
    for (var S, N = v.effect.last; N !== null; ) {
      var K = N.prev;
      if ((N.f & 32) !== 0 && N !== c) {
        if ((N.f & 33554432) === 0) break;
        S ?? (S = ta(v)), !S.has(N) && !ff(v, N) && et(N);
      }
      N = K;
    }
  }
  var T = Xr(() => {
    var S = (
      /** @type {V[]} */
      o(d)
    ), N = S.length;
    let K = !1;
    if (I) {
      var x = Vi(l) === Qs;
      x !== (N === 0) && (l = Ci(), Me(l), Ct(!1), K = !0);
    }
    for (var ie = /* @__PURE__ */ new Set(), ae = (
      /** @type {Batch} */
      Q
    ), _e = Vl(), w = 0; w < N; w += 1) {
      I && dt(P) === Fn && Ut(P) === zi && (l = /** @type {Comment} */
      P, K = !0, Ct(!1));
      var $ = S[w], se = r($, w), Z = E ? null : a.get(se);
      Z ? (Z.v && Ri(Z.v, $), Z.i && Ri(Z.i, w), _e && ae.unskip_effect(Z.e)) : (Z = cf(
        a,
        E ? l : ks(),
        $,
        se,
        w,
        i,
        t,
        n
      ), E || (Z.e.f |= 33554432, _e && ae.unskip_new_effect(Z.e)), a.set(se, Z)), ie.add(se);
    }
    if (N === 0 && s && !c && (E ? c = Zt(() => s(l)) : (c = Zt(() => s(ks())), c.f |= 33554432, _e && ae.unskip_new_effect(c))), _e && c !== null && (N === 0 ? ae.unskip_effect(c) : ae.skip_effect(c)), N > ie.size && Pa(), I && N > 0 && Me(Ci()), !E)
      if (_.set(ae, ie), _e) {
        for (const [xe, je] of a)
          ie.has(xe) || ae.skip_effect(je.e);
        ae.oncommit(y), ae.ondiscard(b);
      } else
        y(ae);
    K && Ct(!0), o(d);
  }), v = { effect: T, flags: t, items: a, pending: _, outrogroups: null, fallback: c };
  E = !1, I && (l = P);
}
function Un(e) {
  for (; e !== null && (e.f & 32) === 0; )
    e = e.next;
  return e;
}
function uf(e, t, n, r, i) {
  var $, se, Z, xe, je, qe, ge, we, tt, vt;
  var s = (r & Aa) !== 0, l = t.length, a = e.items, f = Un(e.effect.first), u, c = null, d, _ = [], E = [], y, b, p, T;
  if (s)
    for (T = 0; T < l; T += 1)
      y = t[T], b = i(y, T), p = /** @type {EachItem} */
      a.get(b).e, (p.f & 33554432) === 0 && ((se = ($ = p.nodes) == null ? void 0 : $.a) == null || se.measure(), (d ?? (d = /* @__PURE__ */ new Set())).add(p));
  for (T = 0; T < l; T += 1) {
    if (y = t[T], b = i(y, T), p = /** @type {EachItem} */
    a.get(b).e, e.outrogroups !== null)
      for (const ee of e.outrogroups)
        ee.pending.delete(p), ee.done.delete(p);
    if ((p.f & 8192) !== 0 && (Lr(p), s && ((xe = (Z = p.nodes) == null ? void 0 : Z.a) == null || xe.unfix(), (d ?? (d = /* @__PURE__ */ new Set())).delete(p))), (p.f & 33554432) !== 0)
      if (p.f ^= 33554432, p === f)
        jn(p, null, n);
      else {
        var v = c ? c.next : f;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), st(e, c, p), st(e, p, v), jn(p, v, n), c = p, _ = [], E = [], f = Un(c.next);
        continue;
      }
    if (p !== f) {
      if (u !== void 0 && u.has(p)) {
        if (_.length < E.length) {
          var S = E[0], N;
          c = S.prev;
          var K = _[0], x = _[_.length - 1];
          for (N = 0; N < _.length; N += 1)
            jn(_[N], S, n);
          for (N = 0; N < E.length; N += 1)
            u.delete(E[N]);
          st(e, K.prev, x.next), st(e, c, K), st(e, x, S), f = S, c = x, T -= 1, _ = [], E = [];
        } else
          u.delete(p), jn(p, f, n), st(e, p.prev, p.next), st(e, p, c === null ? e.effect.first : c.next), st(e, c, p), c = p;
        continue;
      }
      for (_ = [], E = []; f !== null && f !== p; )
        (u ?? (u = /* @__PURE__ */ new Set())).add(f), E.push(f), f = Un(f.next);
      if (f === null)
        continue;
    }
    (p.f & 33554432) === 0 && _.push(p), c = p, f = Un(p.next);
  }
  if (e.outrogroups !== null) {
    for (const ee of e.outrogroups)
      ee.pending.size === 0 && (Mi(e, jr(ee.done)), (je = e.outrogroups) == null || je.delete(ee));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (f !== null || u !== void 0) {
    var ie = [];
    if (u !== void 0)
      for (p of u)
        (p.f & 8192) === 0 && ie.push(p);
    for (; f !== null; )
      (f.f & 8192) === 0 && f !== e.fallback && ie.push(f), f = Un(f.next);
    var ae = ie.length;
    if (ae > 0) {
      var _e = (r & Ws) !== 0 && l === 0 ? n : null;
      if (s) {
        for (T = 0; T < ae; T += 1) {
          var w = (qe = ie[T].nodes) == null ? void 0 : qe.a;
          w == null || w.measure(), w == null || w.capture_size();
        }
        for (T = 0; T < ae; T += 1) (we = (ge = ie[T].nodes) == null ? void 0 : ge.a) == null || we.set_position();
        for (T = 0; T < ae; T += 1) (vt = (tt = ie[T].nodes) == null ? void 0 : tt.a) == null || vt.set_transform();
      }
      of(e, ie, _e);
    }
  }
  s && Ki(() => {
    var ee, Ce;
    if (d !== void 0)
      for (p of d)
        (Ce = (ee = p.nodes) == null ? void 0 : ee.a) == null || Ce.apply();
  });
}
function cf(e, t, n, r, i, s, l, a) {
  var f = (l & Ra) !== 0 ? (l & Sa) === 0 ? /* @__PURE__ */ ul(n, !1, !1) : Or(n) : null, u = (l & Ta) !== 0 ? Or(i) : null;
  return {
    v: f,
    i: u,
    e: Zt(() => (s(t, f ?? n, u ?? i, a), () => {
      e.delete(r);
    }))
  };
}
function jn(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : n; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Nt(r)
      );
      if (At(s, r), r === i)
        return;
      r = l;
    }
}
function st(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function mr(e, t, n = !1, r = !1, i = !1, s = !1, l) {
  var a = e, f = "";
  if (n) {
    var u = (
      /** @type {Element} */
      e
    );
    I && (a = Me(/* @__PURE__ */ Se(u)));
  }
  Y(() => {
    var c = (
      /** @type {Effect} */
      j
    );
    if (f === (f = t() ?? "")) {
      I && _n();
      return;
    }
    if (n && !I) {
      c.nodes = null, Oi(
        u,
        /** @type {string} */
        f
      ), f !== "" && Pe(
        /** @type {TemplateNode} */
        /* @__PURE__ */ Se(u),
        /** @type {TemplateNode} */
        tr(u)
      );
      return;
    }
    if (c.nodes !== null && (bl(
      c.nodes.start,
      /** @type {TemplateNode} */
      c.nodes.end
    ), c.nodes = null), f !== "") {
      if (I) {
        Ut(P);
        for (var d = _n(), _ = d; d !== null && (dt(d) !== Fn || Ut(d) !== ""); )
          _ = d, d = /* @__PURE__ */ Nt(d);
        if (d === null)
          throw or(), Lt;
        Pe(P, _), a = Me(d);
        return;
      }
      var E = r ? Na : i ? Da : void 0, y = (
        /** @type {HTMLTemplateElement | SVGElement | MathMLElement} */
        ur(r ? "svg" : i ? "math" : "template", E)
      );
      Oi(
        y,
        /** @type {any} */
        f
      );
      var b = r || i ? y : (
        /** @type {HTMLTemplateElement} */
        y.content
      );
      if (Pe(
        /** @type {TemplateNode} */
        /* @__PURE__ */ Se(b),
        /** @type {TemplateNode} */
        tr(b)
      ), r || i)
        for (; /* @__PURE__ */ Se(b); )
          At(
            a,
            /** @type {TemplateNode} */
            /* @__PURE__ */ Se(b)
          );
      else
        At(a, b);
    }
  });
}
function df(e, t, n, r, i, s) {
  var f, u;
  if (I && _n(), (f = t.$$host) != null && f.$$shadowRoot) {
    const c = ur("slot");
    m(e, c);
    return;
  }
  var l = (u = t.$$slots) == null ? void 0 : u[n], a = !1;
  l === !0 && (l = t.children, a = !0), l === void 0 || l(e, a ? () => r : r);
}
function ss(e, t) {
  El(() => {
    var i, s;
    e = ((s = (i = j == null ? void 0 : j.parent) == null ? void 0 : i.nodes) == null ? void 0 : s.start) ?? e;
    var n = e.getRootNode(), r = (
      /** @type {ShadowRoot} */
      n.host ? (
        /** @type {ShadowRoot} */
        n
      ) : (
        /** @type {Document} */
        n.head ?? /** @type {Document} */
        n.ownerDocument.head
      )
    );
    if (!/** @type {Element} */
    r.querySelector("#" + t.hash)) {
      const l = ur("style");
      l.id = t.hash, Mo(l, t.code), ct(r, l);
    }
  });
}
function We(e, t, n, r, i, s) {
  var l = (
    /** @type {any} */
    e[mi]
  );
  if (I || l !== n || l === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  Gi) {
    var a = lf(n, r, s);
    (!I || a !== ei(e, "class")) && (a == null ? rs(e, "class") : e.className = a), e[mi] = n;
  } else if (s && i !== s)
    for (var f in s) {
      var u = !!s[f];
      (i == null || u !== !!i[f]) && zo(
        /** @type {HTMLElement} */
        e,
        f,
        u
      );
    }
  return s;
}
function gi(e, t = {}, n, r) {
  for (var i in n) {
    var s = n[i];
    t[i] !== s && (n[i] == null ? qo(
      /** @type {HTMLElement} */
      e,
      i
    ) : Po(
      /** @type {HTMLElement} */
      e,
      i,
      s,
      r
    ));
  }
}
function Bt(e, t, n, r) {
  var i = (
    /** @type {any} */
    e[bi]
  );
  if (I || i !== t || Gi) {
    var s = af(t, r);
    (!I || s !== ei(e, "style")) && (s == null ? rs(e, "style") : Yo(
      /** @type {HTMLElement} */
      e,
      s
    )), e[bi] = t;
  } else r && (Array.isArray(r) ? (gi(e, n == null ? void 0 : n[0], r[0]), gi(e, n == null ? void 0 : n[1], r[1], "important")) : gi(e, n, r));
  return r;
}
const vf = Symbol("is custom element"), hf = Symbol("is html"), pf = Ca ? "link" : "LINK";
function Oe(e, t, n, r) {
  var i = _f(e);
  if (!(I && (i[t] = ei(e, t), t === "src" || t === "srcset" || t === "href" && ts(e) === pf))) {
    var s = i[t];
    s !== (i[t] = n) && (n == null ? rs(e, t) : typeof n != "string" && gf(e).has(t) ? e[t] = n : I && (typeof n == "number" || typeof n == "boolean") && s === String(n) || Oo(e, t, n));
  }
}
function _f(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Cr] ?? (e[Cr] = {
      [vf]: ts(e).includes("-"),
      [hf]: e.namespaceURI === Zs
    })
  );
}
var Fs = /* @__PURE__ */ new Map();
function gf(e) {
  var t = ei(e, "is"), n = t || ts(e), r = Fs.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && Fs.set(n, r);
  for (var i, s = e, l = Element.prototype; l !== s; ) {
    i = Ia(s);
    for (var a in i)
      i[a].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      a !== "innerHTML" && a !== "textContent" && a !== "innerText" && r.add(a);
    s = nl(s);
  }
  return r;
}
function Ei(e, t) {
  return e === t || (e == null ? void 0 : e[wr]) === t;
}
function Pn(e = Hi(), t, n, r) {
  var i = (
    /** @type {ComponentContext} */
    Ue.r
  ), s = (
    /** @type {Effect} */
    j
  );
  return El(() => {
    var l, a;
    return yl(() => {
      l = a, a = [], Pl(() => {
        Ei(n(...a), e) || (t(e, ...a), l && Ei(n(...l), e) && t(null, ...l));
      });
    }), () => {
      let f = s;
      for (; f !== i && f.parent !== null && f.parent.f & 33554432; )
        f = f.parent;
      const u = () => {
        a && Ei(n(...a), e) && t(null, ...a);
      }, c = f.teardown;
      f.teardown = () => {
        u(), c == null || c();
      };
    };
  }), e;
}
function M(e, t, n, r) {
  var i = (
    /** @type {V} */
    r
  ), s = !0, l = () => (s && (s = !1, i = /** @type {V} */
  r), i), a;
  a = /** @type {V} */
  e[t], a === void 0 && r !== void 0 && (a = l());
  var f;
  f = () => {
    var _ = (
      /** @type {V} */
      e[t]
    );
    return _ === void 0 ? l() : (s = !0, _);
  };
  var u = !1, c = /* @__PURE__ */ Wr(() => (u = !1, f())), d = (
    /** @type {Effect} */
    j
  );
  return (
    /** @type {() => V} */
    (function(_, E) {
      if (arguments.length > 0) {
        const y = E ? o(c) : _;
        return pe(c, y), u = !0, i !== void 0 && (i = y), _;
      }
      return St && u || (d.f & 16384) !== 0 ? c.v : o(c);
    })
  );
}
function Ef(e) {
  return new yf(e);
}
var $t, Qe;
class yf {
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(t) {
    /** @type {any} */
    q(this, $t);
    /** @type {Record<string, any>} */
    q(this, Qe);
    var l;
    var n = /* @__PURE__ */ new Map(), r = (a, f) => {
      var u = /* @__PURE__ */ ul(f, !1, !1);
      return n.set(a, u), u;
    };
    const i = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(a, f) {
          return o(n.get(f) ?? r(f, Reflect.get(a, f)));
        },
        has(a, f) {
          return f === wa ? !0 : (o(n.get(f) ?? r(f, Reflect.get(a, f))), Reflect.has(a, f));
        },
        set(a, f, u) {
          return pe(n.get(f) ?? r(f, u), u), Reflect.set(a, f, u);
        }
      }
    ), s = {
      target: t.target,
      anchor: t.anchor,
      props: i,
      context: t.context,
      intro: t.intro ?? !1,
      recover: t.recover,
      transformError: t.transformError
    };
    Ae(this, Qe, t.hydrate ? tf(t.component, s) : Ql(t.component, s)), (!((l = t == null ? void 0 : t.props) != null && l.$$host) || t.sync === !1) && L(), Ae(this, $t, i.$$events);
    for (const a of Object.keys(h(this, Qe)))
      a === "$set" || a === "$destroy" || a === "$on" || Kn(this, a, {
        get() {
          return h(this, Qe)[a];
        },
        /** @param {any} value */
        set(f) {
          h(this, Qe)[a] = f;
        },
        enumerable: !0
      });
    h(this, Qe).$set = /** @param {Record<string, any>} next */
    (a) => {
      Object.assign(i, a);
    }, h(this, Qe).$destroy = () => {
      rf(h(this, Qe));
    };
  }
  /** @param {Record<string, any>} props */
  $set(t) {
    h(this, Qe).$set(t);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(t, n) {
    h(this, $t)[t] = h(this, $t)[t] || [];
    const r = (...i) => n.call(this, ...i);
    return h(this, $t)[t].push(r), () => {
      h(this, $t)[t] = h(this, $t)[t].filter(
        /** @param {any} fn */
        (i) => i !== r
      );
    };
  }
  $destroy() {
    h(this, Qe).$destroy();
  }
}
$t = new WeakMap(), Qe = new WeakMap();
let na;
typeof HTMLElement == "function" && (na = class extends HTMLElement {
  /**
   * @param {*} $$componentCtor
   * @param {*} $$slots
   * @param {ShadowRootInit | undefined} shadow_root_init
   */
  constructor(t, n, r) {
    super();
    /** The Svelte component constructor */
    H(this, "$$ctor");
    /** Slots */
    H(this, "$$s");
    /** @type {any} The Svelte component instance */
    H(this, "$$c");
    /** Whether or not the custom element is connected */
    H(this, "$$cn", !1);
    /** @type {Record<string, any>} Component props data */
    H(this, "$$d", {});
    /** `true` if currently in the process of reflecting component props back to attributes */
    H(this, "$$r", !1);
    /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
    H(this, "$$p_d", {});
    /** @type {Record<string, EventListenerOrEventListenerObject[]>} Event listeners */
    H(this, "$$l", {});
    /** @type {Map<EventListenerOrEventListenerObject, Function>} Event listener unsubscribe functions */
    H(this, "$$l_u", /* @__PURE__ */ new Map());
    /** @type {any} The managed render effect for reflecting attributes */
    H(this, "$$me");
    /** @type {ShadowRoot | null} The ShadowRoot of the custom element */
    H(this, "$$shadowRoot", null);
    this.$$ctor = t, this.$$s = n, r && (this.$$shadowRoot = this.attachShadow(r));
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  addEventListener(t, n, r) {
    if (this.$$l[t] = this.$$l[t] || [], this.$$l[t].push(n), this.$$c) {
      const i = this.$$c.$on(t, n);
      this.$$l_u.set(n, i);
    }
    super.addEventListener(t, n, r);
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  removeEventListener(t, n, r) {
    if (super.removeEventListener(t, n, r), this.$$c) {
      const i = this.$$l_u.get(n);
      i && (i(), this.$$l_u.delete(n));
    }
  }
  async connectedCallback() {
    if (this.$$cn = !0, !this.$$c) {
      let t = function(i) {
        return (s) => {
          const l = ur("slot");
          i !== "default" && (l.name = i), m(s, l);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const n = {}, r = mf(this);
      for (const i of this.$$s)
        i in r && (i === "default" && !this.$$d.children ? (this.$$d.children = t(i), n.default = !0) : n[i] = t(i));
      for (const i of this.attributes) {
        const s = this.$$g_p(i.name);
        s in this.$$d || (this.$$d[s] = Sr(s, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d)
        !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = Ef({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: n,
          $$host: this
        }
      }), this.$$me = Eo(() => {
        yl(() => {
          var i;
          this.$$r = !0;
          for (const s of kr(this.$$c)) {
            if (!((i = this.$$p_d[s]) != null && i.reflect)) continue;
            this.$$d[s] = this.$$c[s];
            const l = Sr(
              s,
              this.$$d[s],
              this.$$p_d,
              "toAttribute"
            );
            l == null ? this.removeAttribute(this.$$p_d[s].attribute || s) : this.setAttribute(this.$$p_d[s].attribute || s, l);
          }
          this.$$r = !1;
        });
      });
      for (const i in this.$$l)
        for (const s of this.$$l[i]) {
          const l = this.$$c.$on(i, s);
          this.$$l_u.set(s, l);
        }
      this.$$l = {};
    }
  }
  // We don't need this when working within Svelte code, but for compatibility of people using this outside of Svelte
  // and setting attributes through setAttribute etc, this is helpful
  /**
   * @param {string} attr
   * @param {string} _oldValue
   * @param {string} newValue
   */
  attributeChangedCallback(t, n, r) {
    var i;
    this.$$r || (t = this.$$g_p(t), this.$$d[t] = Sr(t, r, this.$$p_d, "toProp"), (i = this.$$c) == null || i.$set({ [t]: this.$$d[t] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  /**
   * @param {string} attribute_name
   */
  $$g_p(t) {
    return kr(this.$$p_d).find(
      (n) => this.$$p_d[n].attribute === t || !this.$$p_d[n].attribute && n.toLowerCase() === t
    ) || t;
  }
});
function Sr(e, t, n, r) {
  var s;
  const i = (s = n[e]) == null ? void 0 : s.type;
  if (t = i === "Boolean" && typeof t != "boolean" ? t != null : t, !r || !n[e])
    return t;
  if (r === "toAttribute")
    switch (i) {
      case "Object":
      case "Array":
        return t == null ? null : JSON.stringify(t);
      case "Boolean":
        return t ? "" : null;
      case "Number":
        return t ?? null;
      default:
        return t;
    }
  else
    switch (i) {
      case "Object":
      case "Array":
        return t && JSON.parse(t);
      case "Boolean":
        return t;
      // conversion already handled above
      case "Number":
        return t != null ? +t : t;
      default:
        return t;
    }
}
function mf(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[
      /** @type {Element} node */
      n.slot || "default"
    ] = !0;
  }), t;
}
function ls(e, t, n, r, i, s) {
  let l = class extends na {
    constructor() {
      super(e, n, i), this.$$p_d = t;
    }
    static get observedAttributes() {
      return kr(t).map(
        (a) => (t[a].attribute || a).toLowerCase()
      );
    }
  };
  return kr(t).forEach((a) => {
    Kn(l.prototype, a, {
      get() {
        return this.$$c && a in this.$$c ? this.$$c[a] : this.$$d[a];
      },
      set(f) {
        var d;
        f = Sr(a, f, t), this.$$d[a] = f;
        var u = this.$$c;
        if (u) {
          var c = (d = Ht(u, a)) == null ? void 0 : d.get;
          c ? u[a] = f : u.$set({ [a]: f });
        }
      }
    });
  }), r.forEach((a) => {
    Kn(l.prototype, a, {
      get() {
        var f;
        return (f = this.$$c) == null ? void 0 : f[a];
      }
    });
  }), e.element = /** @type {any} */
  l, l;
}
const bf = "https://static.krcg.org";
function qn(e) {
  return e.replace(/\/+$/, "");
}
function ti(e) {
  const t = qn((e == null ? void 0 : e.staticBaseUrl) || bf), n = (e == null ? void 0 : e.svgBaseUrl) !== void 0 ? qn(e.svgBaseUrl) : `${t}/svg`;
  return {
    staticBaseUrl: t,
    frameBaseUrl: (e == null ? void 0 : e.frameBaseUrl) !== void 0 ? qn(e.frameBaseUrl) : `${t}/frame`,
    iconBaseUrl: (e == null ? void 0 : e.iconBaseUrl) !== void 0 ? qn(e.iconBaseUrl) : `${n}/icon`,
    artBaseUrl: (e == null ? void 0 : e.artBaseUrl) !== void 0 ? qn(e.artBaseUrl) : `${t}/art`,
    svgBaseUrl: n,
    cryptBackUrl: (e == null ? void 0 : e.cryptBackUrl) !== void 0 ? e.cryptBackUrl : `${t}/card/cardbackcrypt.webp`,
    libraryBackUrl: (e == null ? void 0 : e.libraryBackUrl) !== void 0 ? e.libraryBackUrl : `${t}/card/cardbacklibrary.webp`,
    vtesJsonUrl: (e == null ? void 0 : e.vtesJsonUrl) !== void 0 ? e.vtesJsonUrl : `${t}/data/v5/vtes.json`
  };
}
const as = ti();
function Dt(e) {
  return e ? e.staticBaseUrl !== void 0 && e.frameBaseUrl !== void 0 && e.iconBaseUrl !== void 0 && e.artBaseUrl !== void 0 && e.svgBaseUrl !== void 0 && e.cryptBackUrl !== void 0 && e.libraryBackUrl !== void 0 && e.vtesJsonUrl !== void 0 ? e : ti(e) : as;
}
const Ui = {
  Abomination: "crypt_abomination",
  Ahrimane: "crypt_ahrimane",
  Akunanse: "crypt_akunanse",
  Baali: "crypt_baali",
  "Banu Haqim": "crypt_banu_haqim",
  "Blood Brother": "crypt_blood_brother",
  Brujah: "crypt_brujah",
  "Brujah antitribu": "crypt_brujah_antitribu",
  Caitiff: "crypt_caitiff",
  "Daughter of Cacophony": "crypt_daughter_of_cacophony",
  Gangrel: "crypt_gangrel",
  "Gangrel antitribu": "crypt_gangrel_antitribu",
  Gargoyle: "crypt_gargoyle",
  Giovanni: "crypt_giovanni",
  Guruhi: "crypt_guruhi",
  "Harbinger of Skulls": "crypt_harbinger_of_skulls",
  Hecata: "crypt_hecata",
  Ishtarri: "crypt_ishtarri",
  Kiasyd: "crypt_kiasyd",
  Lasombra: "crypt_lasombra",
  Malkavian: "crypt_malkavian",
  "Malkavian antitribu": "crypt_malkavian_antitribu",
  Ministry: "crypt_ministry",
  Nagaraja: "crypt_nagaraja",
  Nosferatu: "crypt_nosferatu",
  "Nosferatu antitribu": "crypt_nosferatu_antitribu",
  Osebo: "crypt_osebo",
  Pander: "crypt_pander",
  Ravnos: "crypt_ravnos",
  Salubri: "crypt_salubri",
  "Salubri antitribu": "crypt_salubri_antitribu",
  Samedi: "crypt_samedi",
  Toreador: "crypt_toreador",
  "Toreador antitribu": "crypt_toreador_antitribu",
  Tremere: "crypt_tremere",
  "Tremere antitribu": "crypt_tremere_antitribu",
  "True Brujah": "crypt_true_brujah",
  Tzimisce: "crypt_tzimisce",
  Ventrue: "crypt_ventrue",
  "Ventrue antitribu": "crypt_ventrue_antitribu"
}, wf = /* @__PURE__ */ new Set([
  "Avenger",
  "Defender",
  "Innocent",
  "Judge",
  "Martyr",
  "Redeemer",
  "Visionary"
]), ra = /* @__PURE__ */ new Set([
  "def",
  "inn",
  "jud",
  "jus",
  "mar",
  "red",
  "ven",
  "vin",
  "viz"
]), yi = {
  Action: "lib_action",
  "Action+Ally": "lib_action_ally",
  "Action+Combat": "lib_action_combat",
  "Action+Reaction": "lib_action_reaction",
  "Action+Retainer": "lib_action_retainer",
  "Action Modifier": "lib_action_modifier",
  "Action Modifier+Ally": "lib_action_modifier_ally",
  "Action Modifier+Combat": "lib_action_modifier_combat",
  "Action Modifier+Reaction": "lib_action_modifier_reaction",
  Ally: "lib_ally",
  Combat: "lib_combat",
  "Combat+Equipment": "lib_combat_equipment",
  "Combat+Reaction": "lib_combat_reaction",
  "Combat+Retainer": "lib_combat_retainer",
  Conviction: "lib_conviction",
  Equipment: "lib_equipment",
  Event: "lib_event",
  Master: "lib_master",
  "Political Action": "lib_political_action",
  Power: "lib_power",
  Reaction: "lib_reaction",
  "Reaction+Retainer": "lib_reaction_retainer",
  Retainer: "lib_retainer"
}, Cf = {
  Abomination: "abominations",
  Ahrimane: "ahrimanes",
  "Daughter of Cacophony": "daughtersofcacophony",
  Gargoyle: "gargoyles",
  "Harbinger of Skulls": "harbingersofskulls"
}, Rf = {
  fli: "flight",
  jud: "jus",
  viz: "vin"
}, Tf = {
  Action: "action",
  "Action Modifier": "modifier",
  Ally: "ally",
  Combat: "combat",
  Conviction: "conviction",
  Equipment: "equipment",
  Event: "event",
  Master: "master",
  "Political Action": "political",
  Power: "power",
  Reaction: "reaction",
  Reflex: "reflex",
  Retainer: "retainer"
}, Af = /* @__PURE__ */ new Set([
  "Banu Haqim",
  "Brujah",
  "Gangrel",
  "Hecata",
  "Lasombra",
  "Malkavian",
  "Ministry",
  "Nosferatu",
  "Ravnos",
  "Salubri",
  "Toreador",
  "Tremere",
  "Tzimisce",
  "Ventrue"
]), Sf = {
  caine: "caine",
  cathari: "cathari",
  "death and the soul": "death",
  "power and the inner voice": "power"
};
function os(e) {
  return !!(e.types.includes("Imbued") || e.kind === "Crypt" && e.clan && wf.has(e.clan));
}
function Nf(e) {
  return ra.has(e.toLowerCase());
}
function Df(e) {
  return e.kind !== "Crypt" || os(e) || e.clan && Af.has(e.clan) ? !1 : !!(e.clan && Ui[e.clan]);
}
function xf(e) {
  if (e.kind === "Crypt")
    return os(e) ? "crypt_imbued" : e.clan && Ui[e.clan] ? Ui[e.clan] : "crypt_generic";
  const t = [...e.types].sort((i, s) => i.localeCompare(s)), n = yi[t.join("+")];
  if (n) return n;
  const r = t[0];
  return r && yi[r] ? yi[r] : "lib_master";
}
function kf(e, t) {
  return `${Dt(t).frameBaseUrl}/${xf(e)}.webp`;
}
function Ff(e, t) {
  const n = Dt(t);
  if (n.artBaseUrl && e.url) {
    const r = e.url.match(/\/card\/([^/?#]+?)\.(?:jpg|jpeg|webp)(?:[?#].*)?$/i);
    if (r)
      return { url: `${n.artBaseUrl}/${r[1]}.webp`, preCropped: !0 };
  }
  return { url: e.url, preCropped: !1 };
}
function If(e, t) {
  const n = Dt(t);
  return e ? n.cryptBackUrl : n.libraryBackUrl;
}
function Is(e, t, n) {
  const r = Dt(n), i = e.toLowerCase(), s = Rf[i] ?? i, l = t && !ra.has(s) && s !== "flight" ? "sup" : "inf";
  return `${r.svgBaseUrl}/disc/${l}/${s}.svg`;
}
function Of(e, t) {
  const n = Dt(t), r = Cf[e] ?? e.toLowerCase().replace(/[^a-z0-9]/g, "");
  return `${n.svgBaseUrl}/clan/${r}.svg`;
}
function $f(e, t) {
  const n = Dt(t), r = Sf[e.trim().toLowerCase()];
  return r ? `${n.svgBaseUrl}/path/${r}.svg` : null;
}
function Os(e, t) {
  const n = Dt(t), r = Tf[e];
  return r ? `${n.svgBaseUrl}/icon/${r}.svg` : null;
}
function $s(e, t) {
  return `${Dt(t).svgBaseUrl}/icon/${e}.svg`;
}
function Bf(e, t) {
  return `${Dt(t).iconBaseUrl}/${e.toLowerCase()}-badge.svg`;
}
function Lf(e, t) {
  return `${Dt(t).iconBaseUrl}/${e.toLowerCase()}-badge.svg`;
}
function Vu(e) {
  const t = {
    banu_haqim: "Banu Haqim",
    blood_brother: "Blood Brother",
    brujah_antitribu: "Brujah antitribu",
    daughter_of_cacophony: "Daughter of Cacophony",
    gangrel_antitribu: "Gangrel antitribu",
    harbinger_of_skulls: "Harbinger of Skulls",
    malkavian_antitribu: "Malkavian antitribu",
    nosferatu_antitribu: "Nosferatu antitribu",
    salubri_antitribu: "Salubri antitribu",
    toreador_antitribu: "Toreador antitribu",
    tremere_antitribu: "Tremere antitribu",
    true_brujah: "True Brujah",
    ventrue_antitribu: "Ventrue antitribu"
  };
  return t[e] ? t[e] : e.split("_").map((n) => n ? n[0].toUpperCase() + n.slice(1) : "").join(" ");
}
const Mf = "krcg_vtes_card_cache", kn = "krcg", Uf = 1440 * 60 * 1e3, ni = /* @__PURE__ */ new Map(), Nr = /* @__PURE__ */ new Map();
let cr = null;
function Dr(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function Pf(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [], i = [];
  for (const s of e) {
    t.set(s.id, s);
    const l = Dr(s.printed_name);
    s.suffix && (n.set(Dr(`${s.printed_name} (${s.suffix})`), s), n.set(Dr(`${s.printed_name} ${s.suffix}`), s)), n.has(l) || n.set(l, s), s.kind === "Crypt" ? i.push(s) : r.push(s);
  }
  return r.sort((s, l) => s.printed_name.localeCompare(l.printed_name)), i.sort((s, l) => s.printed_name.localeCompare(l.printed_name)), { byId: t, byName: n, all: e, library: r, crypt: i };
}
function ia(e, t = as.vtesJsonUrl) {
  const n = Pf(e);
  return ni.set(t, n), cr = n, n;
}
function ju() {
  ni.clear(), Nr.clear(), cr = null;
}
function Pi(e) {
  return e ? ni.get(e) ?? null : cr;
}
function fs(e, t) {
  const n = t ?? cr;
  if (!(e == null || !n))
    return n.byId.get(e);
}
function sa(e, t) {
  const n = t ?? cr;
  if (!(!e || !n))
    return n.byName.get(Dr(e));
}
function la(e, t) {
  var s, l;
  if (!t) return { name: e.printed_name, text: e.text };
  const n = t.trim().toLowerCase();
  if (!n || n === "en" || n.startsWith("en-"))
    return { name: e.printed_name, text: e.text };
  const r = n.split("-")[0] ?? n, i = ((s = e.i18n) == null ? void 0 : s[n]) ?? ((l = e.i18n) == null ? void 0 : l[r]);
  return {
    name: (i == null ? void 0 : i.name) || e.printed_name,
    text: (i == null ? void 0 : i.text) || e.text
  };
}
function Gu(e, t, n, r) {
  const i = fs(e, r);
  if (!i) return t ?? (e != null ? `#${e}` : "Card");
  const { name: s } = la(i, n);
  return i.kind === "Crypt" && i.suffix ? `${s} (${i.suffix})` : s;
}
function aa(e) {
  if (!e || e.length === 0) return [];
  const t = [], n = [];
  for (const r of e) {
    if (!r) continue;
    const i = r === r.toUpperCase() && r !== r.toLowerCase(), s = r.toLowerCase();
    i ? n.push(s) : t.push(s);
  }
  return t.sort((r, i) => r.localeCompare(i)), n.sort((r, i) => r.localeCompare(i)), [
    ...t.map((r) => ({ code: r, superior: !1 })),
    ...n.map((r) => ({ code: r, superior: !0 }))
  ];
}
function Hu(e, t, n = !1) {
  if (!t || n)
    return aa(e).map((l) => ({ ...l, gained: !1 }));
  const r = /* @__PURE__ */ new Map();
  for (const l of e ?? []) {
    if (!l) continue;
    const a = l === l.toUpperCase() && l !== l.toLowerCase(), f = l.toLowerCase();
    r.set(f, Math.max(r.get(f) ?? 0, a ? 2 : 1));
  }
  const i = [], s = [];
  for (const l of t) {
    const a = l.discipline.toLowerCase(), u = (l.superior ? 2 : 1) > (r.get(a) ?? 0), c = { code: a, superior: l.superior, gained: u };
    l.superior ? s.push(c) : i.push(c);
  }
  return i.sort((l, a) => l.code.localeCompare(a.code)), s.sort((l, a) => l.code.localeCompare(a.code)), [...i, ...s];
}
function oa() {
  return typeof indexedDB > "u" ? Promise.resolve(null) : new Promise((e) => {
    try {
      const t = indexedDB.open(Mf, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(kn) || t.result.createObjectStore(kn);
      }, t.onsuccess = () => e(t.result), t.onerror = () => e(null);
    } catch {
      e(null);
    }
  });
}
async function qf(e) {
  const t = await oa();
  return t ? new Promise((n) => {
    try {
      const i = t.transaction(kn, "readonly").objectStore(kn).get(e);
      i.onsuccess = () => n(i.result ?? null), i.onerror = () => n(null);
    } catch {
      n(null);
    }
  }) : null;
}
async function Yf(e, t) {
  const n = await oa();
  n && await new Promise((r) => {
    try {
      const i = n.transaction(kn, "readwrite");
      i.objectStore(kn).put({ savedAt: Date.now(), cards: t }, e), i.oncomplete = () => r(), i.onerror = () => r();
    } catch {
      r();
    }
  });
}
function zf(e) {
  if (!e || typeof e != "object") return;
  const t = {};
  let n = !1;
  for (const [r, i] of Object.entries(e)) {
    if (!i || typeof i != "object") continue;
    const s = i, l = typeof s.name == "string" ? s.name : void 0, a = typeof s.text == "string" ? s.text : void 0;
    (l || a) && (t[r.toLowerCase()] = { name: l, text: a }, n = !0);
  }
  return n ? t : void 0;
}
function Vf(e) {
  return {
    id: e.id,
    printed_name: e.printed_name ?? "",
    unicity_suffix: e.unicity_suffix,
    suffix: e.suffix,
    kind: e.kind ?? "Library",
    url: e.url ?? "",
    types: e.types ?? [],
    text: e.text ?? "",
    clan: e.clan ?? null,
    path: e.path ?? null,
    advanced: !!e.advanced,
    capacity: e.capacity ?? null,
    group: e.group ?? null,
    disciplines: e.disciplines ?? void 0,
    title: e.title ?? null,
    cost: e.cost ?? null,
    burn_option: !!e.burn_option,
    trifle: !!e.trifle,
    clan_requirement: e.clan_requirement ?? void 0,
    path_requirement: e.path_requirement ?? void 0,
    discipline_requirement: e.discipline_requirement ?? null,
    artists: e.artists ?? void 0,
    i18n: zf(e.i18n)
  };
}
async function jf(e) {
  const t = typeof e == "function" ? { fetch: e } : e ?? {}, n = t.url || as.vtesJsonUrl, r = t.fetch ?? globalThis.fetch, i = t.useCache ?? !0, s = ni.get(n);
  if (s) return s;
  const l = Nr.get(n);
  if (l) return l;
  const a = `v5:${n}`, f = (async () => {
    if (i) {
      const u = await qf(a);
      if (u && u.cards.length > 3500) {
        const c = ia(u.cards, n);
        return Date.now() - u.savedAt > Uf && Bs(n, a, r, i), c;
      }
    }
    return Bs(n, a, r, i);
  })();
  Nr.set(n, f);
  try {
    return await f;
  } finally {
    Nr.delete(n);
  }
}
async function Bs(e, t, n, r) {
  const i = await n(e);
  if (!i.ok)
    throw new Error(`Failed to fetch KRCG vtes.json (${i.status})`);
  const l = (await i.json()).map(Vf), a = ia(l, e);
  return r && Yf(t, l), a;
}
const Gf = /* @__PURE__ */ new Set([
  "abo",
  "ani",
  "aus",
  "cel",
  "chi",
  "dai",
  "dem",
  "dom",
  "for",
  "mal",
  "mel",
  "myt",
  "nec",
  "obe",
  "obf",
  "obl",
  "obt",
  "pot",
  "pre",
  "pro",
  "qui",
  "san",
  "ser",
  "spi",
  "str",
  "tem",
  "tha",
  "thn",
  "val",
  "vic",
  "vis",
  "def",
  "inn",
  "jud",
  "jus",
  "mar",
  "red",
  "ven",
  "vin",
  "viz"
]), Ls = {
  ACTION: "Action",
  "ACTION MODIFIER": "Action Modifier",
  COMBAT: "Combat",
  "POLITICAL ACTION": "Political Action",
  REACTION: "Reaction",
  REFLEX: "Reflex"
}, Hf = /^(Requires |Only usable |Master:|Unique[.,:]|Trifle|Out-of-turn|Do not replace|Play when |Play during |Usable |You may play |Not usable |Gehenna\.|Inquisition\.|Anarch\.|Black Hand\.|Sabbat\.|Camarilla\.|Laibon\.|Independent\.|Red List\.|\+\d+ stealth action\.)/, Kf = /^((?:Camarilla|Sabbat|Anarch|Independent|Laibon)[^:]{0,65}:)(?=\s|$)/, Wf = /^((?:Camarilla|Sabbat|Anarch|Independent|Laibon)[^.]{0,55}\.)(?=\s|$)/, Ms = new RegExp("(?:(?<=^)|(?<=^\\s)|(?<=[.:;]\\s))(\\+\\d+\\s+(?:bleed|strength|stealth|intercept|hand size)\\.(?=\\s|$))|(\\b\\d+\\s+votes?\\.|\\b(?:Red List|Black Hand|Blood cursed|Scarce|Sterile|Infernal|Non-unique|Seraph|Slave|Flight|Merged)\\.?)", "g");
function fa(e) {
  return e.replace(/<([^<>]+)>/g, "$1");
}
function Us(e, t = !1) {
  const n = [], r = /(\[[A-Za-z0-9 ]{3,20}\]|\(D\)|\u24b9|\([^()]{2,}\))/g;
  let i = 0, s;
  const l = (a) => {
    if (!a) return;
    if (!t) {
      n.push({ kind: "text", text: a });
      return;
    }
    Ms.lastIndex = 0;
    let f = 0, u;
    for (; (u = Ms.exec(a)) !== null; )
      u.index > f && n.push({ kind: "text", text: a.slice(f, u.index) }), n.push({ kind: "bold", text: u[0] }), f = u.index + u[0].length;
    f < a.length && n.push({ kind: "text", text: a.slice(f) });
  };
  for (; (s = r.exec(e)) !== null; ) {
    s.index > i && l(e.slice(i, s.index));
    const a = s[0];
    if (a === "(D)" || a === "Ⓓ")
      n.push({ kind: "directed" });
    else if (a.startsWith("[") && a.endsWith("]")) {
      const f = a.slice(1, -1).trim(), u = f.toLowerCase(), c = f.toUpperCase(), d = c.match(/^(\d+)\s+CONVICTION$/);
      if (u === "fli" || u === "flight")
        n.push({ kind: "icon", icon: "flight" });
      else if (u === "merged")
        n.push({ kind: "icon", icon: "merged" });
      else if (d)
        n.push({ kind: "conviction", count: Number(d[1]) });
      else if (Ls[c])
        n.push({ kind: "type", code: Ls[c] });
      else if (Gf.has(u)) {
        const _ = f === f.toUpperCase() && f !== u;
        n.push({ kind: "disc", code: u, superior: _ });
      } else
        l(a);
    } else a.startsWith("(") && a.endsWith(")") ? n.push({ kind: "italic", text: a }) : l(a);
    i = s.index + a.length;
  }
  return i < e.length && l(e.slice(i)), n;
}
function Jf(e, t) {
  const n = fa(e).trim();
  if (!n) return [];
  const r = n.split(/\r?\n/).map((s) => s.trim()).filter(Boolean), i = [];
  for (let s = 0; s < r.length; s++) {
    const l = r[s];
    if (t === "Crypt") {
      const u = [];
      let c = l;
      if (s === 0) {
        const d = l.match(Kf) ?? l.match(Wf);
        d && (u.push({ kind: "bold", text: d[1] }), c = l.slice(d[1].length));
      }
      u.push(...Us(c, !0)), i.push({ style: "normal", tokens: u });
      continue;
    }
    const a = l.match(/^((?:\[[A-Za-z]{3}\]\s*)+)/);
    let f = "normal";
    if (a) {
      const u = a[1].match(/\[([A-Za-z]{3})\]/g) ?? [];
      f = u.length > 0 && u.every((d) => {
        const _ = d.slice(1, -1);
        return _ === _.toUpperCase() && _ !== _.toLowerCase();
      }) ? "superior" : "inferior";
    } else (s === 0 && r.length > 1 && !l.startsWith("[") || s === 0 && Hf.test(l)) && (f = "requirement");
    i.push({ style: f, tokens: Us(l, !1) });
  }
  return i;
}
function Xf(e, t) {
  const n = fa(e).trim(), r = n.length, i = n ? n.split(/\r?\n/).length : 1;
  if (t === "Crypt") {
    const f = r + (i - 1) * 32;
    let u = 1;
    return f > 115 && (u = 0.9), f > 150 && (u = 0.84), f > 195 && (u = 0.77), f > 250 && (u = 0.7), f > 315 && (u = 0.62), f > 390 && (u = 0.55), {
      fontScale: u,
      padXPct: u < 0.8 ? 2 : 2.8,
      padYPct: u < 0.8 ? 1 : 1.6,
      dense: u < 0.8
    };
  }
  const s = r + (i - 1) * 38;
  let l = 1;
  s > 135 && (l = 0.92), s > 195 && (l = 0.84), s > 260 && (l = 0.76), s > 335 && (l = 0.69), s > 420 && (l = 0.62), s > 520 && (l = 0.56), s > 640 && (l = 0.5);
  const a = l < 0.8;
  return {
    fontScale: l,
    padXPct: a ? 2.2 : 4.8,
    padYPct: a ? 1 : 4.2,
    dense: a
  };
}
const Qf = /^(?:Advanced,\s*)?(Camarilla|Anarch|Independent|Sabbat|Laibon)\b/i, Zf = {
  camarilla: "Camarilla",
  anarch: "Anarch",
  independent: "Independent",
  sabbat: "Sabbat",
  laibon: "Laibon"
};
function eu(e) {
  if (!e || e.kind !== "Crypt") return null;
  const t = e.text.trim().match(Qf);
  return t ? t[1].toLowerCase() : null;
}
function tu(e) {
  return !e || e === "unknown" ? null : Zf[e.toLowerCase()] ?? e;
}
function Ku(e, t) {
  const n = tu(e);
  return !n || !e || (t == null ? void 0 : t.kind) === "Crypt" && eu(t) === e.toLowerCase() ? null : n;
}
const Pr = /* @__PURE__ */ new Map(), xr = /* @__PURE__ */ new Map(), nu = "84 86 832 832", ru = "52 50 896 896", Ps = "-10 0 1010 1000";
function iu(e, t) {
  const n = e.match(/viewBox="([^"]+)"/i), r = e.indexOf(">", e.search(/<svg\b/i)), i = e.lastIndexOf("</svg>");
  if (r === -1 || i === -1 || i <= r) return null;
  const s = e.slice(r + 1, i).trim(), l = (n == null ? void 0 : n[1]) ?? Ps;
  let a = l;
  return l.trim() === Ps && (t === "power" ? a = ru : t && (a = nu)), { viewBox: a, inner: s };
}
function ua(e, t) {
  return `${t === "power" ? "P" : t ? "T" : "F"}:${e}`;
}
async function su(e, t, n = globalThis.fetch) {
  const r = ua(e, t), i = Pr.get(r);
  if (i) return i;
  const s = xr.get(r);
  if (s) return s;
  const l = (async () => {
    try {
      const a = await n(e);
      if (!a.ok) return null;
      const f = await a.text(), u = iu(f, t);
      return u && Pr.set(r, u), u;
    } catch {
      return null;
    } finally {
      xr.delete(r);
    }
  })();
  return xr.set(r, l), l;
}
function lu(e, t) {
  return Pr.get(ua(e, t)) ?? null;
}
function Wu() {
  Pr.clear(), xr.clear();
}
var au = /* @__PURE__ */ G('<span class="icon-wrap special-type svelte-fkcyoy"><img alt="" class="special-type-img svelte-fkcyoy" draggable="false"/></span>'), ou = /* @__PURE__ */ G('<span class="conv-count svelte-fkcyoy"> </span>'), fu = /* @__PURE__ */ G('<span class="icon-wrap svelte-fkcyoy"><svg class="icon-svg svelte-fkcyoy" aria-hidden="true"></svg></span>'), uu = /* @__PURE__ */ G('<span class="conv-count svelte-fkcyoy">C</span>'), cu = /* @__PURE__ */ G('<span class="conviction-inline svelte-fkcyoy"><!> <!></span>'), du = /* @__PURE__ */ is('<circle cx="499" cy="496" r="420" fill="#ffffff"></circle>'), vu = /* @__PURE__ */ is('<polygon points="500,36 962,498 500,960 38,498" fill="#ffffff"></polygon><g></g>', 1), hu = /* @__PURE__ */ is('<g class="clan-halo-group" style="color: #0b0a0c; stroke: #ffffff; stroke-width: 110; stroke-linejoin: round; stroke-linecap: round; paint-order: stroke fill;"></g>'), pu = /* @__PURE__ */ G('<span><svg class="icon-svg svelte-fkcyoy" aria-hidden="true"><!><!></svg></span>'), _u = /* @__PURE__ */ G('<span class="icon-fallback svelte-fkcyoy"> </span>');
const gu = {
  hash: "svelte-fkcyoy",
  code: `.icon-wrap.svelte-fkcyoy {display:inline-flex;align-items:center;justify-content:center;vertical-align:-0.15em;line-height:0;flex-shrink:0;position:relative;box-sizing:border-box;}.icon-svg.svelte-fkcyoy {display:block;width:100%;height:100%;overflow:visible;}.special-type.svelte-fkcyoy {filter:drop-shadow(0 1px 2px rgba(0, 0, 0, 0.9));}.special-type-img.svelte-fkcyoy {display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;}.conviction-inline.svelte-fkcyoy {display:inline-flex;align-items:center;gap:0.08em;vertical-align:-0.1em;color:#0b0a0c;}.conv-count.svelte-fkcyoy {font-family:var(--vtes-font-number, var(--font-number, 'Poppins', system-ui, sans-serif));font-weight:800;font-size:0.92em;line-height:1;}.backed-square.svelte-fkcyoy {background:#ffffff;color:#0b0a0c;border-radius:1px;padding:4%;}.inline-square.svelte-fkcyoy {background:#ffffff;color:#0b0a0c;}.inline-circle.svelte-fkcyoy {background:#ffffff;color:#0b0a0c;border-radius:50%;}.backed-flight.svelte-fkcyoy {color:#0b0a0c;filter:drop-shadow(0 0 0.7px rgba(11, 10, 12, 0.75));}.backed-flight.svelte-fkcyoy::before {content:'';position:absolute;inset:20% 4%;background:#ffffff;z-index:0;}.backed-flight.svelte-fkcyoy .icon-svg:where(.svelte-fkcyoy) {position:relative;z-index:1;}.backed-circle.svelte-fkcyoy {background:#ffffff;color:#0b0a0c;border-radius:50%;padding:4%;box-shadow:0 0 0 0.7px rgba(11, 10, 12, 0.8);}.backed-diamond.svelte-fkcyoy,
  .inline-diamond.svelte-fkcyoy {color:#0b0a0c;}.clan-halo.svelte-fkcyoy {color:#0b0a0c;}.icon-fallback.svelte-fkcyoy {display:inline-flex;align-items:center;justify-content:center;font-size:0.65em;font-weight:700;text-transform:uppercase;background:#1b191b;color:#ede8e0;border:1px solid #463f43;border-radius:2px;line-height:1;}`
};
function be(e, t) {
  Hr(t, !0), ss(e, gu);
  let n = M(t, "kind"), r = M(t, "code", 7, ""), i = M(t, "count", 7, 1), s = M(t, "superior", 7, !1), l = M(t, "size", 7, "1em"), a = M(t, "backed", 7, !1), f = M(t, "halo", 7, !1), u = M(t, "title", 7, ""), c = M(t, "assets", 7, null), d = /* @__PURE__ */ F(() => n() === "flight" || n() === "disc" && (r().toLowerCase() === "fli" || r().toLowerCase() === "flight")), _ = /* @__PURE__ */ F(() => n() === "disc" && Nf(r())), E = /* @__PURE__ */ F(() => !o(_) && !o(d) && (n() === "disc" && !s() || n() === "type")), y = /* @__PURE__ */ F(() => !o(_) && !o(d) && s() && n() === "disc"), b = /* @__PURE__ */ F(() => n() === "type" && (r() === "Event" || r() === "Conviction") ? Lf(r(), c()) : null), p = /* @__PURE__ */ F(() => o(b) ? null : o(d) ? Is("flight", !1, c()) : n() === "directed" ? $s("directed", c()) : n() === "disc" ? Is(r(), s(), c()) : n() === "clan" ? r() ? Of(r(), c()) : null : n() === "path" ? r() ? $f(r(), c()) : null : n() === "type" ? r() ? Os(r(), c()) : null : n() === "conviction" ? Os("Conviction", c()) : n() === "adv" || n() === "burn" || n() === "merged" ? $s(n(), c()) : null), T = /* @__PURE__ */ F(() => n() === "type" && r() === "Power" ? "power" : n() === "disc" && !s() && !o(_) && !o(d) || n() === "type"), v = /* @__PURE__ */ Ie(null);
  Br(() => {
    const w = o(p), $ = o(T);
    if (!w) {
      pe(v, null);
      return;
    }
    const se = lu(w, $);
    if (se) {
      pe(v, se, !0);
      return;
    }
    let Z = !0;
    return su(w, $).then((xe) => {
      Z && pe(v, xe, !0);
    }), () => {
      Z = !1;
    };
  });
  var S = {
    get kind() {
      return n();
    },
    set kind(w) {
      n(w), L();
    },
    get code() {
      return r();
    },
    set code(w = "") {
      r(w), L();
    },
    get count() {
      return i();
    },
    set count(w = 1) {
      i(w), L();
    },
    get superior() {
      return s();
    },
    set superior(w = !1) {
      s(w), L();
    },
    get size() {
      return l();
    },
    set size(w = "1em") {
      l(w), L();
    },
    get backed() {
      return a();
    },
    set backed(w = !1) {
      a(w), L();
    },
    get halo() {
      return f();
    },
    set halo(w = !1) {
      f(w), L();
    },
    get title() {
      return u();
    },
    set title(w = "") {
      u(w), L();
    },
    get assets() {
      return c();
    },
    set assets(w = null) {
      c(w), L();
    }
  }, N = un(), K = Et(N);
  {
    var x = (w) => {
      var $ = au();
      let se;
      var Z = Be($);
      Y(() => {
        Oe($, "title", u() || r()), se = Bt($, "", se, { width: l(), height: l() }), Oe(Z, "src", o(b));
      }), m(w, $);
    }, ie = (w) => {
      var $ = cu(), se = X($);
      {
        var Z = (ge) => {
          var we = ou(), tt = Be(we, !0);
          Y(() => De(tt, i())), m(ge, we);
        };
        re(se, (ge) => {
          i() > 1 && ge(Z);
        });
      }
      var xe = le(se, 2);
      {
        var je = (ge) => {
          var we = fu();
          let tt;
          var vt = X(we);
          mr(vt, () => o(v).inner, !0), U(vt), U(we), Y(() => {
            tt = Bt(we, "", tt, { width: l(), height: l() }), Oe(vt, "viewBox", o(v).viewBox);
          }), m(ge, we);
        }, qe = (ge) => {
          var we = uu();
          m(ge, we);
        };
        re(xe, (ge) => {
          o(v) ? ge(je) : ge(qe, -1);
        });
      }
      U($), Y(() => {
        Oe($, "title", u() || `${i()} Conviction`), Oe($, "aria-label", `${i()} Conviction`);
      }), m(w, $);
    }, ae = (w) => {
      var $ = pu();
      let se, Z;
      var xe = X($), je = X(xe);
      {
        var qe = (ee) => {
          var Ce = du();
          m(ee, Ce);
        };
        re(je, (ee) => {
          n() === "directed" && ee(qe);
        });
      }
      var ge = le(je);
      {
        var we = (ee) => {
          var Ce = vu(), xt = le(Et(Ce));
          mr(xt, () => o(v).inner, !0), U(xt), Y(() => Bt(xt, `color: #0b0a0c; stroke: #ffffff; stroke-width: ${a() ? 104 : 84}; stroke-linejoin: miter; stroke-miterlimit: 2; paint-order: stroke fill;`)), m(ee, Ce);
        }, tt = (ee) => {
          var Ce = hu();
          mr(Ce, () => o(v).inner, !0), U(Ce), m(ee, Ce);
        }, vt = (ee) => {
          var Ce = un(), xt = Et(Ce);
          mr(xt, () => o(v).inner, void 0, !0), m(ee, Ce);
        };
        re(ge, (ee) => {
          o(y) ? ee(we) : f() && (n() === "clan" || n() === "path") ? ee(tt, 1) : ee(vt, -1);
        });
      }
      U(xe), U($), Y(() => {
        se = We($, 1, "icon-wrap svelte-fkcyoy", null, se, {
          "backed-circle": a() && o(_),
          "inline-circle": !a() && o(_),
          "backed-flight": a() && o(d),
          "backed-square": a() && o(E),
          "inline-square": !a() && o(E),
          "backed-diamond": a() && o(y),
          "inline-diamond": !a() && o(y),
          "clan-halo": f() && (n() === "clan" || n() === "path")
        }), Oe($, "title", u() || (o(d) ? "Flight" : n() === "directed" ? "Directed action" : r())), Z = Bt($, "", Z, { width: l(), height: l() }), Oe(xe, "viewBox", o(v).viewBox);
      }), m(w, $);
    }, _e = (w) => {
      var $ = _u();
      let se;
      var Z = Be($, !0);
      Y(
        (xe) => {
          Oe($, "title", u() || r()), se = Bt($, "", se, { width: l(), height: l() }), De(Z, xe);
        },
        [() => r().slice(0, 3)]
      ), m(w, $);
    };
    re(K, (w) => {
      o(b) ? w(x) : n() === "conviction" ? w(ie, 1) : o(v) ? w(ae, 2) : r() && w(_e, 3);
    });
  }
  return m(e, N), Kr(S);
}
ls(
  be,
  {
    kind: {},
    code: {},
    count: {},
    superior: {},
    size: {},
    backed: {},
    halo: {},
    title: {},
    assets: {}
  },
  [],
  [],
  { mode: "open" }
);
var Eu = /* @__PURE__ */ G('<img class="card-back-img svelte-144g258" draggable="false" decoding="async"/>'), yu = /* @__PURE__ */ G('<img alt="" loading="lazy" decoding="async"/>'), mu = /* @__PURE__ */ G('<span class="adv-tag svelte-144g258">ADV</span>'), bu = /* @__PURE__ */ G('<div class="crypt-clan svelte-144g258"><!></div>'), wu = /* @__PURE__ */ G('<div class="crypt-path svelte-144g258"><!></div>'), Cu = /* @__PURE__ */ G('<div class="crypt-group svelte-144g258"> </div>'), qs = /* @__PURE__ */ G("<div><!></div>"), Ru = /* @__PURE__ */ G("<div></div>"), Ys = /* @__PURE__ */ G('<strong class="svelte-144g258"> </strong>'), zs = /* @__PURE__ */ G('<em class="svelte-144g258"> </em>'), Tu = /* @__PURE__ */ G('<p class="rules-para crypt-para svelte-144g258"></p>'), Au = /* @__PURE__ */ G('<div><span class="capacity-num svelte-144g258"> </span></div>'), Su = /* @__PURE__ */ G('<!> <!> <!> <!> <div class="crypt-textbox svelte-144g258"><div class="cap-float-spacer svelte-144g258"></div> <div class="cap-float-clearance svelte-144g258"></div> <!></div> <!>', 1), Nu = /* @__PURE__ */ G("<span> </span>"), Du = /* @__PURE__ */ G('<span class="vote-sub svelte-144g258"> </span>'), Vs = /* @__PURE__ */ G("<div><!> <!></div>"), xu = /* @__PURE__ */ G('<div class="lib-type-group svelte-144g258"><!> <!></div>'), br = /* @__PURE__ */ G('<div class="lib-icon-item svelte-144g258"><!></div>'), ku = /* @__PURE__ */ G('<div class="lib-mid-col svelte-144g258"><!> <!> <!> <!></div>'), Fu = /* @__PURE__ */ G('<div><img alt="" class="cost-bg svelte-144g258" draggable="false"/> <span class="cost-num svelte-144g258"> </span></div>'), Iu = /* @__PURE__ */ G("<p></p>"), Ou = /* @__PURE__ */ G('<div></div> <!> <!> <div class="lib-textbox svelte-144g258"></div>', 1), $u = /* @__PURE__ */ G('<div class="card-footer svelte-144g258"><span class="footer-illus svelte-144g258"><!></span> <span class="footer-copy svelte-144g258"> </span></div>'), Bu = /* @__PURE__ */ G('<div class="card-face-frame svelte-144g258"><div><!></div> <img alt="" class="layer-frame svelte-144g258" draggable="false" decoding="async"/> <div class="layer-overlay svelte-144g258"><div class="card-title svelte-144g258"><span class="title-text svelte-144g258"> </span> <!></div> <!> <!></div></div>'), Lu = /* @__PURE__ */ G('<div class="card-loading svelte-144g258"><span> </span></div>');
const Mu = {
  hash: "svelte-144g258",
  code: `.vtes-card-face.svelte-144g258 {position:relative;border-radius:5.0% / 3.6%;overflow:hidden;background:#060507;container-type:inline-size;flex-shrink:0;}.card-face-frame.svelte-144g258 {position:absolute;inset:2.3% 3.2%;border-radius:2.4% / 1.7%;overflow:hidden;background:#0b0a0c;container-type:inline-size;}.card-back-img.svelte-144g258 {display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;}.card-loading.svelte-144g258 {width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#1a1719;border:1px solid #463f43;color:#a89f98;font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-size:11cqw;padding:6%;text-align:center;box-sizing:border-box;}.layer-art.svelte-144g258 {position:absolute;overflow:hidden;background:#141214;z-index:1;}.layer-art.art-crypt.svelte-144g258 {left:18.4%;top:8.5%;width:77.8%;height:70.8%;}.layer-art.art-library.svelte-144g258 {left:17.6%;top:8.3%;width:79.8%;height:49.2%;}.art-img.svelte-144g258 {display:block;position:absolute;pointer-events:none;}.art-img.art-precrop.svelte-144g258 {inset:0;width:100%;height:100%;object-fit:cover;}.art-img.art-scan-crypt.svelte-144g258 {width:138.76%;height:154.32%;left:-28.29%;top:-17.59%;max-width:none;}.art-img.art-scan-lib.svelte-144g258 {width:138.76%;height:223.21%;left:-28.68%;top:-25.45%;max-width:none;}.layer-frame.svelte-144g258 {position:absolute;inset:0;width:100%;height:100%;object-fit:fill;z-index:2;pointer-events:none;}.layer-overlay.svelte-144g258 {position:absolute;inset:0;z-index:3;pointer-events:none;}.card-title.svelte-144g258 {position:absolute;left:2.8%;right:1.8%;top:1.0%;height:7.2%;display:flex;align-items:center;gap:1.6cqw;font-family:var(--vtes-font-title, var(--font-title, 'Philosopher', Georgia, serif));font-weight:700;font-size:7.8cqw;line-height:1.12;color:#faf7f2;text-shadow:0 1px 2px rgba(0, 0, 0, 0.98),
      0 0 3px rgba(0, 0, 0, 0.92);white-space:nowrap;overflow:hidden;}.vtes-card-face.is-miniature.svelte-144g258 .card-title:where(.svelte-144g258) {font-size:8.6cqw;}.title-text.svelte-144g258 {min-width:0;overflow:hidden;text-overflow:ellipsis;}.adv-tag.svelte-144g258 {font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-size:4.2cqw;font-weight:700;padding:0.4cqw 1.4cqw;border-radius:2px;background:rgba(168, 28, 40, 0.9);color:#fff;flex-shrink:0;}.crypt-clan.svelte-144g258 {position:absolute;left:2.0%;top:10.6%;width:11.0%;aspect-ratio:1;}.crypt-path.svelte-144g258 {position:absolute;left:0.7%;top:23.8%;width:13.6%;aspect-ratio:1;}.crypt-group.svelte-144g258 {position:absolute;left:18.6%;top:75.4%;font-family:var(--vtes-font-number, var(--font-number, 'Poppins', system-ui, sans-serif));font-weight:800;font-size:5.0cqw;line-height:1;color:#f6f2ea;text-shadow:0 1px 2px rgba(0, 0, 0, 0.95),
      0 0 2px rgba(0, 0, 0, 0.9);}.crypt-discs.svelte-144g258 {position:absolute;left:2.5%;top:22%;bottom:9.2%;width:10.0%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2.8cqw;}.crypt-discs.has-path.svelte-144g258 {top:35.5%;}.crypt-discs.discs-compact.svelte-144g258 {gap:2.0cqw;}.disc-item.svelte-144g258 {width:96%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;}.disc-item.disc-sup.svelte-144g258 {width:96%;margin:0.45cqw 0;}.disc-item.disc-gained.svelte-144g258 {filter:drop-shadow(0 0 2.5px rgba(242, 185, 80, 0.92));}.crypt-textbox.svelte-144g258 {position:absolute;left:18.6%;right:4.5%;top:80.8%;bottom:3.6%;padding:var(--pad-y) var(--pad-x);color:#050405;font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-size:calc(4.75cqw * var(--font-scale));font-weight:500;line-height:1.12;text-align:left;overflow:hidden;-webkit-font-smoothing:auto;box-sizing:border-box;}.cap-float-spacer.svelte-144g258 {float:right;width:0;height:68%;}.cap-float-clearance.svelte-144g258 {float:right;clear:right;width:11.5%;height:28%;}.capacity-num-slot.svelte-144g258 {position:absolute;left:87.2%;top:90.85%;width:12.6%;height:7.4%;display:flex;align-items:center;justify-content:center;}.capacity-num-slot.is-imbued.svelte-144g258 {left:87.0%;top:90.3%;}.capacity-num.svelte-144g258 {font-family:var(--vtes-font-number, var(--font-number, 'Poppins', system-ui, sans-serif));font-weight:800;font-size:6.5cqw;letter-spacing:-0.04em;line-height:1;color:#ffffff;text-shadow:0 1px 2px rgba(0, 0, 0, 0.95),
      0 0 2px rgba(0, 0, 0, 0.85);font-variant-numeric:tabular-nums;}.lib-type-col.svelte-144g258 {position:absolute;left:1.6%;top:12.6%;width:11.2%;display:flex;flex-direction:column;align-items:center;gap:2.2cqw;}.lib-type-col.is-master-only.svelte-144g258 {top:15.8%;}.lib-type-group.svelte-144g258 {width:100%;display:flex;flex-direction:column;align-items:center;gap:1.2cqw;}.lib-mid-col.svelte-144g258 {position:absolute;left:1.6%;top:50%;transform:translateY(-50%);width:11.2%;display:flex;flex-direction:column;align-items:center;gap:2.0cqw;}.lib-icon-item.svelte-144g258 {width:96%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;}.lib-icon-item.is-event-icon.svelte-144g258 {width:100%;height:15.8cqw;aspect-ratio:auto;}.lib-type-text.svelte-144g258 {display:flex;flex-direction:column;align-items:center;text-align:center;font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-weight:700;font-size:2.35cqw;line-height:1.15;letter-spacing:0.01em;color:#f0ebe3;text-shadow:0 1px 2px rgba(0, 0, 0, 0.98),
      0 0 2px rgba(0, 0, 0, 0.95);margin-top:0.6cqw;max-width:100%;}.lib-type-text.type-label-long.svelte-144g258 {font-size:1.8cqw;letter-spacing:-0.02em;}.vote-sub.svelte-144g258 {font-size:2.8cqw;font-weight:700;margin-top:1.4cqw;color:#ffffff;}.lib-cost.svelte-144g258 {position:absolute;left:1.6%;bottom:4.2%;width:11.2%;aspect-ratio:0.56;display:flex;align-items:center;justify-content:center;}.cost-bg.svelte-144g258 {position:absolute;inset:0;width:100%;height:100%;object-fit:contain;}.cost-num.svelte-144g258 {position:absolute;left:50%;top:50%;transform:translate(-50%, -50%);z-index:1;font-family:var(--vtes-font-number, var(--font-number, 'Poppins', system-ui, sans-serif));font-weight:900;font-size:6.2cqw;line-height:1;font-variant-numeric:tabular-nums;color:#ffffff;text-shadow:0 1px 2px rgba(0, 0, 0, 0.95),
      0 0 2px rgba(0, 0, 0, 0.9);}.lib-cost.cost-blood.svelte-144g258 {left:1.9%;bottom:4.5%;width:10.6%;}.lib-cost.cost-blood.svelte-144g258 .cost-num:where(.svelte-144g258) {top:67%;font-size:6.9cqw;font-weight:900;}.lib-cost.cost-pool.svelte-144g258 {left:0.7%;bottom:3.4%;width:13.4%;aspect-ratio:0.51;}.lib-cost.cost-pool.svelte-144g258 .cost-num:where(.svelte-144g258) {top:71.5%;font-size:5.9cqw;font-weight:900;color:#0b0a0c;text-shadow:none;}.lib-cost.cost-conviction.svelte-144g258 {left:0.7%;bottom:4.4%;width:13.4%;aspect-ratio:1;filter:drop-shadow(0 1px 2px rgba(0, 0, 0, 0.9));}.lib-cost.cost-conviction.svelte-144g258 .cost-num:where(.svelte-144g258) {left:44.8%;top:51.4%;font-size:5.8cqw;font-weight:900;color:#0b0a0c;text-shadow:none;}.lib-textbox.svelte-144g258 {position:absolute;left:18.6%;right:4.4%;top:63.2%;bottom:4.0%;padding:var(--pad-y) var(--pad-x);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:#050405;font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-size:calc(5.25cqw * var(--font-scale));line-height:1.18;overflow:hidden;gap:0.34em;-webkit-font-smoothing:auto;box-sizing:border-box;}.rules-para.svelte-144g258 {margin:0;width:100%;font-weight:500;color:#050405;text-shadow:0 0 0.12px rgba(0, 0, 0, 0.3);}.rules-para.para-req.svelte-144g258,
  .rules-para.para-sup.svelte-144g258,
  .rules-para.svelte-144g258 strong:where(.svelte-144g258) {font-weight:700;text-shadow:0 0 0.4px rgba(0, 0, 0, 0.72),
      0.22px 0 0 rgba(0, 0, 0, 0.55);}.rules-para.para-inf.svelte-144g258 {font-weight:500;}.rules-para.svelte-144g258 em:where(.svelte-144g258) {font-style:italic;font-weight:500;}.card-footer.svelte-144g258 {position:absolute;left:18.5%;right:4.4%;bottom:0.45%;display:flex;align-items:flex-end;justify-content:space-between;gap:4cqw;font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-size:2.8cqw;line-height:1;font-weight:600;color:rgba(242, 238, 232, 0.85);text-shadow:0 1px 1px #000;white-space:nowrap;}.footer-illus.svelte-144g258 {overflow:hidden;text-overflow:ellipsis;text-align:left;}.footer-copy.svelte-144g258 {flex-shrink:0;font-size:2.15cqw;text-align:right;}`
};
function ca(e, t) {
  Hr(t, !0), ss(e, Mu);
  let n = M(t, "card", 7, null), r = M(t, "cardId", 7, null), i = M(t, "name", 7, null), s = M(t, "width", 7, 244), l = M(t, "faceDown", 7, !1), a = M(t, "cryptBack", 7, !1), f = M(t, "detail", 7, "auto"), u = M(t, "lang", 7, null), c = M(t, "assets", 7, null), d = M(t, "catalog", 7, void 0), _ = M(t, "capacityOverride", 7, null), E = M(t, "disciplinesOverride", 7, null), y = M(t, "footer", 7, !0), b = M(t, "overlay"), p = /* @__PURE__ */ F(() => ti(c())), T = /* @__PURE__ */ F(() => d() === void 0 ? Pi() : d()), v = /* @__PURE__ */ F(() => n() ?? (o(T) ? fs(r(), o(T)) ?? (i() ? sa(i(), o(T)) : void 0) : void 0) ?? null), S = /* @__PURE__ */ F(() => Math.round(s() * 7 / 5)), N = /* @__PURE__ */ F(() => f() === "miniature" || f() === "auto" && s() < 175), K = /* @__PURE__ */ F(() => {
    var g;
    return ((g = o(v)) == null ? void 0 : g.kind) === "Crypt";
  }), x = /* @__PURE__ */ F(() => o(v) ? os(o(v)) : !1), ie = /* @__PURE__ */ F(() => o(v) ? la(o(v), u()) : { name: "", text: "" }), ae = /* @__PURE__ */ F(() => o(v) ? kf(o(v), o(p)) : ""), _e = /* @__PURE__ */ F(() => o(v) ? Ff(o(v), o(p)) : null), w = /* @__PURE__ */ F(() => !!(o(v) && o(K) && o(v).clan && !Df(o(v)))), $ = /* @__PURE__ */ F(() => {
    var g;
    return o(K) ? E() ? [...E()] : aa((g = o(v)) == null ? void 0 : g.disciplines).map((k) => ({ ...k, gained: !1 })) : [];
  }), se = /* @__PURE__ */ F(() => {
    var k;
    return !o(v) || o(K) ? [] : (((k = o(v).discipline_requirement) == null ? void 0 : k.disciplines) ?? []).map((fe) => ({
      code: fe.toLowerCase(),
      superior: fe === fe.toUpperCase() && fe !== fe.toLowerCase()
    }));
  }), Z = /* @__PURE__ */ F(() => !!(o(v) && !o(K) && o(v).types.length === 1 && o(v).types[0] === "Master")), xe = /* @__PURE__ */ F(() => {
    if (!o(v) || o(K)) return [];
    const g = [];
    for (const k of o(v).types)
      k === "Master" ? g.push({ icons: [], lines: ["MASTER"] }) : k === "Political Action" ? g.push({
        icons: ["Action", "Political Action"],
        lines: ["POLITICAL", "ACTION"],
        sub: "1 Vote"
      }) : k === "Power" ? g.push({ icons: ["Action", "Power"], lines: ["POWER", "ACTION"] }) : k === "Ally" ? g.push({ icons: ["Action", "Ally"], lines: ["RECRUIT", "ACTION"] }) : k === "Equipment" ? g.push({ icons: ["Action", "Equipment"], lines: ["EQUIP", "ACTION"] }) : k === "Retainer" ? g.push({ icons: ["Action", "Retainer"], lines: ["EMPLOY", "ACTION"] }) : k === "Action Modifier" ? g.push({ icons: ["Action Modifier"], lines: ["MODIFIER"] }) : g.push({ icons: [k], lines: [k.toUpperCase()] });
    return g;
  }), je = /* @__PURE__ */ F(() => o(v) ? Jf(o(ie).text, o(v).kind) : []), qe = /* @__PURE__ */ F(() => o(v) ? Xf(o(ie).text, o(v).kind) : { fontScale: 1, padXPct: 4.8, padYPct: 4.2, dense: !1 }), ge = /* @__PURE__ */ F(() => {
    var g;
    return _() ?? ((g = o(v)) == null ? void 0 : g.capacity) ?? null;
  }), we = /* @__PURE__ */ F(() => {
    var k;
    const g = (k = o(v)) == null ? void 0 : k.group;
    return g ? g.toLowerCase() === "any" ? "ANY" : g.replace(/^G/i, "") : "";
  }), tt = /* @__PURE__ */ F(() => !o(N) && y() !== !1), vt = /* @__PURE__ */ F(() => typeof y() == "string" ? y() : "© Paradox Interactive AB"), ee = /* @__PURE__ */ Ie(null), Ce = /* @__PURE__ */ Ie(null), xt = /* @__PURE__ */ Ie(null), On = /* @__PURE__ */ Ie(null), ri = /* @__PURE__ */ Ie(null), ii = /* @__PURE__ */ Ie(null), dr = /* @__PURE__ */ Ie(null), vr = /* @__PURE__ */ Ie(null);
  Br(() => {
    var nt;
    const g = o(ee), k = o(Ce), fe = o(xt), Pt = o(ie).name, gn = s(), qt = o(N);
    if (!g || !k || !Pt || gn <= 0) {
      pe(On, null);
      return;
    }
    let Ge = !1;
    const Yt = () => {
      if (Ge || !g || !k || g.clientWidth <= 0) return;
      const kt = qt ? 8.6 : 7.8, ht = qt ? 4.6 : 4.2, En = fe && parseFloat(getComputedStyle(g).columnGap) || 0, rn = g.clientWidth - (fe ? fe.offsetWidth + En : 0);
      if (rn <= 0) return;
      if (g.style.fontSize = `${kt}cqw`, k.scrollWidth <= rn) {
        pe(On, kt, !0);
        return;
      }
      let Ft = ht, zt = kt;
      for (let hr = 0; hr < 8; hr++) {
        const Bn = (Ft + zt) / 2;
        g.style.fontSize = `${Bn.toFixed(3)}cqw`, k.scrollWidth <= rn ? Ft = Bn : zt = Bn;
      }
      const Vt = Math.floor(Math.max(ht, Ft - 0.08) * 100) / 100;
      g.style.fontSize = `${Vt}cqw`, pe(On, Vt);
    };
    return Yt(), typeof document < "u" && ((nt = document.fonts) != null && nt.ready) && document.fonts.ready.then(Yt), () => {
      Ge = !0;
    };
  }), Br(() => {
    var Yt, nt;
    const g = o(K) ? o(ri) : o(ii), k = ((Yt = o(v)) == null ? void 0 : Yt.id) ?? null, fe = o(ie).text, Pt = s();
    if (!g || o(N) || !k || !fe || Pt < 150) {
      pe(dr, null), pe(vr, null);
      return;
    }
    let gn = !1;
    const qt = () => {
      if (gn || !g || g.clientHeight <= 0) return;
      const kt = o(K) ? 2.4 : 2.8;
      let ht = kt, En = 5.6;
      const rn = g.style.justifyContent;
      o(K) || (g.style.justifyContent = "flex-start");
      for (let zt = 0; zt < 9; zt++) {
        const Vt = (ht + En) / 2;
        g.style.fontSize = `${Vt.toFixed(3)}cqw`, g.scrollHeight <= g.clientHeight && g.scrollWidth <= g.clientWidth ? ht = Vt : En = Vt;
      }
      o(K) || (g.style.justifyContent = rn);
      const Ft = Math.floor(Math.max(kt, ht - 0.14) * 100) / 100;
      g.style.fontSize = `${Ft}cqw`, o(K) ? pe(dr, Ft) : pe(vr, Ft);
    };
    qt(), typeof document < "u" && ((nt = document.fonts) != null && nt.ready) && document.fonts.ready.then(qt);
    const Ge = typeof MutationObserver < "u" ? new MutationObserver(() => {
      qt();
    }) : null;
    return Ge == null || Ge.observe(g, { childList: !0, subtree: !0 }), () => {
      gn = !0, Ge == null || Ge.disconnect();
    };
  });
  var da = {
    get card() {
      return n();
    },
    set card(g = null) {
      n(g), L();
    },
    get cardId() {
      return r();
    },
    set cardId(g = null) {
      r(g), L();
    },
    get name() {
      return i();
    },
    set name(g = null) {
      i(g), L();
    },
    get width() {
      return s();
    },
    set width(g = 244) {
      s(g), L();
    },
    get faceDown() {
      return l();
    },
    set faceDown(g = !1) {
      l(g), L();
    },
    get cryptBack() {
      return a();
    },
    set cryptBack(g = !1) {
      a(g), L();
    },
    get detail() {
      return f();
    },
    set detail(g = "auto") {
      f(g), L();
    },
    get lang() {
      return u();
    },
    set lang(g = null) {
      u(g), L();
    },
    get assets() {
      return c();
    },
    set assets(g = null) {
      c(g), L();
    },
    get catalog() {
      return d();
    },
    set catalog(g = void 0) {
      d(g), L();
    },
    get capacityOverride() {
      return _();
    },
    set capacityOverride(g = null) {
      _(g), L();
    },
    get disciplinesOverride() {
      return E();
    },
    set disciplinesOverride(g = null) {
      E(g), L();
    },
    get footer() {
      return y();
    },
    set footer(g = !0) {
      y(g), L();
    },
    get overlay() {
      return b();
    },
    set overlay(g) {
      b(g), L();
    }
  }, $n = Vs();
  let us, cs;
  var ds = X($n);
  {
    var va = (g) => {
      var k = Eu();
      Y(
        (fe) => {
          Oe(k, "src", fe), Oe(k, "alt", a() ? "Crypt card back" : "Library card back");
        },
        [() => If(a(), o(p))]
      ), m(g, k);
    }, ha = (g) => {
      var k = Bu(), fe = X(k);
      let Pt;
      var gn = X(fe);
      {
        var qt = (ue) => {
          var Ee = yu();
          let ke;
          Y(() => {
            Oe(Ee, "src", o(_e).url), ke = We(Ee, 1, "art-img svelte-144g258", null, ke, {
              "art-precrop": o(_e).preCropped,
              "art-scan-crypt": !o(_e).preCropped && o(K),
              "art-scan-lib": !o(_e).preCropped && !o(K)
            });
          }), m(ue, Ee);
        };
        re(gn, (ue) => {
          var Ee;
          (Ee = o(_e)) != null && Ee.url && ue(qt);
        });
      }
      U(fe);
      var Ge = le(fe, 2), Yt = le(Ge, 2), nt = X(Yt);
      let kt;
      var ht = X(nt), En = Be(ht, !0);
      Pn(ht, (ue) => pe(Ce, ue), () => o(Ce));
      var rn = le(ht, 2);
      {
        var Ft = (ue) => {
          var Ee = mu();
          Pn(Ee, (ke) => pe(xt, ke), () => o(xt)), m(ue, Ee);
        };
        re(rn, (ue) => {
          o(v).advanced && ue(Ft);
        });
      }
      U(nt), Pn(nt, (ue) => pe(ee, ue), () => o(ee));
      var zt = le(nt, 2);
      {
        var Vt = (ue) => {
          var Ee = Su(), ke = Et(Ee);
          {
            var yn = (A) => {
              var B = bu(), W = X(B);
              be(W, {
                kind: "clan",
                get code() {
                  return o(v).clan;
                },
                halo: !0,
                size: "100%",
                get title() {
                  return o(v).clan;
                },
                get assets() {
                  return o(p);
                }
              }), U(B), m(A, B);
            };
            re(ke, (A) => {
              o(w) && o(v).clan && A(yn);
            });
          }
          var sn = le(ke, 2);
          {
            var Ln = (A) => {
              var B = wu(), W = X(B);
              {
                let ce = /* @__PURE__ */ F(() => `Path of ${o(v).path}`);
                be(W, {
                  kind: "path",
                  get code() {
                    return o(v).path;
                  },
                  halo: !0,
                  size: "100%",
                  get title() {
                    return o(ce);
                  },
                  get assets() {
                    return o(p);
                  }
                });
              }
              U(B), m(A, B);
            };
            re(sn, (A) => {
              o(v).path && A(Ln);
            });
          }
          var ln = le(sn, 2);
          {
            var an = (A) => {
              var B = Cu(), W = Be(B, !0);
              Y(() => {
                Oe(B, "title", `Group ${o(we)}`), De(W, o(we));
              }), m(A, B);
            };
            re(ln, (A) => {
              o(we) && A(an);
            });
          }
          var pt = le(ln, 2);
          {
            var pr = (A) => {
              var B = Ru();
              let W;
              it(B, 21, () => o($), rt, (ce, R) => {
                var te = qs();
                let Re;
                var de = X(te);
                {
                  let Te = /* @__PURE__ */ F(() => o(R).superior ? o(R).code.toUpperCase() : o(R).code);
                  be(de, {
                    kind: "disc",
                    get code() {
                      return o(R).code;
                    },
                    get superior() {
                      return o(R).superior;
                    },
                    backed: !0,
                    size: "100%",
                    get title() {
                      return o(Te);
                    },
                    get assets() {
                      return o(p);
                    }
                  });
                }
                U(te), Y((Te) => Re = We(te, 1, "disc-item svelte-144g258", null, Re, { "disc-sup": o(R).superior, "disc-gained": Te }), [() => !!o(R).gained]), m(ce, te);
              }), U(B), Y(
                (ce) => W = We(B, 1, "crypt-discs svelte-144g258", null, W, {
                  "has-path": ce,
                  "discs-compact": o($).length >= 6
                }),
                [() => !!o(v).path]
              ), m(A, B);
            };
            re(pt, (A) => {
              o($).length > 0 && A(pr);
            });
          }
          var ye = le(pt, 2);
          let ne;
          var me = le(X(ye), 4);
          it(me, 17, () => o(je), rt, (A, B) => {
            var W = Tu();
            it(W, 21, () => o(B).tokens, rt, (ce, R) => {
              var te = un(), Re = Et(te);
              {
                var de = (oe) => {
                  be(oe, {
                    kind: "directed",
                    size: "1.06em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, Te = (oe) => {
                  be(oe, {
                    kind: "disc",
                    get code() {
                      return o(R).code;
                    },
                    get superior() {
                      return o(R).superior;
                    },
                    size: "1.06em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, Fe = (oe) => {
                  be(oe, {
                    kind: "type",
                    get code() {
                      return o(R).code;
                    },
                    size: "1.06em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, It = (oe) => {
                  be(oe, {
                    kind: "conviction",
                    get count() {
                      return o(R).count;
                    },
                    size: "1.15em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, J = (oe) => {
                  {
                    let gt = /* @__PURE__ */ F(() => o(R).icon === "flight" ? "1.32em" : "1.05em");
                    be(oe, {
                      get kind() {
                        return o(R).icon;
                      },
                      get size() {
                        return o(gt);
                      },
                      get assets() {
                        return o(p);
                      }
                    });
                  }
                }, Ke = (oe) => {
                  var gt = Ys(), si = Be(gt, !0);
                  Y(() => De(si, o(R).text)), m(oe, gt);
                }, Mn = (oe) => {
                  var gt = zs(), si = Be(gt, !0);
                  Y(() => De(si, o(R).text)), m(oe, gt);
                }, ya = (oe) => {
                  var gt = pi();
                  Y(() => De(gt, o(R).text)), m(oe, gt);
                };
                re(Re, (oe) => {
                  o(R).kind === "directed" ? oe(de) : o(R).kind === "disc" ? oe(Te, 1) : o(R).kind === "type" ? oe(Fe, 2) : o(R).kind === "conviction" ? oe(It, 3) : o(R).kind === "icon" ? oe(J, 4) : o(R).kind === "bold" ? oe(Ke, 5) : o(R).kind === "italic" ? oe(Mn, 6) : oe(ya, -1);
                });
              }
              m(ce, te);
            }), U(W), m(A, W);
          }), U(ye), Pn(ye, (A) => pe(ri, A), () => o(ri));
          var He = le(ye, 2);
          {
            var _t = (A) => {
              var B = Au();
              let W;
              var ce = X(B), R = Be(ce, !0);
              U(B), Y(() => {
                W = We(B, 1, "capacity-num-slot svelte-144g258", null, W, { "is-imbued": o(x) }), Oe(B, "title", `Capacity ${o(ge)}`), De(R, o(ge));
              }), m(A, B);
            };
            re(He, (A) => {
              o(ge) != null && A(_t);
            });
          }
          Y(() => ne = Bt(ye, "", ne, {
            "--font-scale": o(qe).fontScale,
            "--pad-x": `${o(qe).padXPct}%`,
            "--pad-y": `${o(qe).padYPct}%`,
            "font-size": o(dr) != null ? `${o(dr)}cqw` : void 0
          })), m(ue, Ee);
        }, hr = (ue) => {
          var Ee = Ou(), ke = Et(Ee);
          let yn;
          it(ke, 21, () => o(xe), rt, (ye, ne) => {
            var me = xu(), He = X(me);
            it(He, 17, () => o(ne).icons, rt, (B, W) => {
              var ce = qs();
              let R;
              var te = X(ce);
              be(te, {
                kind: "type",
                get code() {
                  return o(W);
                },
                backed: !0,
                size: "100%",
                get title() {
                  return o(W);
                },
                get assets() {
                  return o(p);
                }
              }), U(ce), Y(() => R = We(ce, 1, "lib-icon-item svelte-144g258", null, R, { "is-event-icon": o(W) === "Event" })), m(B, ce);
            });
            var _t = le(He, 2);
            {
              var A = (B) => {
                var W = Vs();
                let ce;
                var R = X(W);
                it(R, 17, () => o(ne).lines, rt, (de, Te) => {
                  var Fe = Nu(), It = Be(Fe, !0);
                  Y(() => De(It, o(Te))), m(de, Fe);
                });
                var te = le(R, 2);
                {
                  var Re = (de) => {
                    var Te = Du(), Fe = Be(Te, !0);
                    Y(() => De(Fe, o(ne).sub)), m(de, Te);
                  };
                  re(te, (de) => {
                    o(ne).sub && de(Re);
                  });
                }
                U(W), Y((de) => ce = We(W, 1, "lib-type-text svelte-144g258", null, ce, { "type-label-long": de }), [() => o(ne).lines.some((de) => de.length >= 9)]), m(B, W);
              };
              re(_t, (B) => {
                o(N) || B(A);
              });
            }
            U(me), m(ye, me);
          }), U(ke);
          var sn = le(ke, 2);
          {
            var Ln = (ye) => {
              var ne = ku(), me = X(ne);
              {
                var He = (R) => {
                  var te = un(), Re = Et(te);
                  it(Re, 17, () => o(v).clan_requirement.slice(0, 2), rt, (de, Te) => {
                    var Fe = br(), It = X(Fe);
                    be(It, {
                      kind: "clan",
                      get code() {
                        return o(Te);
                      },
                      halo: !0,
                      size: "100%",
                      get title() {
                        return o(Te);
                      },
                      get assets() {
                        return o(p);
                      }
                    }), U(Fe), m(de, Fe);
                  }), m(R, te);
                };
                re(me, (R) => {
                  o(v).clan_requirement && o(v).clan_requirement.length > 0 && R(He);
                });
              }
              var _t = le(me, 2);
              {
                var A = (R) => {
                  var te = un(), Re = Et(te);
                  it(Re, 17, () => o(v).path_requirement.slice(0, 2), rt, (de, Te) => {
                    var Fe = br(), It = X(Fe);
                    {
                      let J = /* @__PURE__ */ F(() => `Path of ${o(Te)}`);
                      be(It, {
                        kind: "path",
                        get code() {
                          return o(Te);
                        },
                        halo: !0,
                        size: "100%",
                        get title() {
                          return o(J);
                        },
                        get assets() {
                          return o(p);
                        }
                      });
                    }
                    U(Fe), m(de, Fe);
                  }), m(R, te);
                };
                re(_t, (R) => {
                  o(v).path_requirement && o(v).path_requirement.length > 0 && R(A);
                });
              }
              var B = le(_t, 2);
              it(B, 17, () => o(se), rt, (R, te) => {
                var Re = br(), de = X(Re);
                be(de, {
                  kind: "disc",
                  get code() {
                    return o(te).code;
                  },
                  get superior() {
                    return o(te).superior;
                  },
                  backed: !0,
                  size: "100%",
                  get title() {
                    return o(te).code;
                  },
                  get assets() {
                    return o(p);
                  }
                }), U(Re), m(R, Re);
              });
              var W = le(B, 2);
              {
                var ce = (R) => {
                  var te = br(), Re = X(te);
                  be(Re, {
                    kind: "burn",
                    size: "100%",
                    title: "Burn option",
                    get assets() {
                      return o(p);
                    }
                  }), U(te), m(R, te);
                };
                re(W, (R) => {
                  o(v).burn_option && R(ce);
                });
              }
              U(ne), m(ye, ne);
            };
            re(sn, (ye) => {
              var ne, me;
              (o(se).length > 0 || (((ne = o(v).clan_requirement) == null ? void 0 : ne.length) ?? 0) > 0 || (((me = o(v).path_requirement) == null ? void 0 : me.length) ?? 0) > 0 || o(v).burn_option) && ye(Ln);
            });
          }
          var ln = le(sn, 2);
          {
            var an = (ye) => {
              var ne = Fu();
              let me;
              var He = X(ne), _t = le(He, 2), A = Be(_t, !0);
              U(ne), Y(
                (B) => {
                  me = We(ne, 1, "lib-cost svelte-144g258", null, me, {
                    "cost-blood": o(v).cost.type === "Blood",
                    "cost-pool": o(v).cost.type === "Pool",
                    "cost-conviction": o(v).cost.type === "Conviction"
                  }), Oe(ne, "title", `${o(v).cost.value} ${o(v).cost.type}`), Oe(He, "src", B), De(A, o(v).cost.value);
                },
                [() => Bf(o(v).cost.type, o(p))]
              ), m(ye, ne);
            };
            re(ln, (ye) => {
              o(v).cost && (o(v).cost.type === "Blood" || o(v).cost.type === "Pool" || o(v).cost.type === "Conviction") && ye(an);
            });
          }
          var pt = le(ln, 2);
          let pr;
          it(pt, 21, () => o(je), rt, (ye, ne) => {
            var me = Iu();
            let He;
            it(me, 21, () => o(ne).tokens, rt, (_t, A) => {
              var B = un(), W = Et(B);
              {
                var ce = (J) => {
                  be(J, {
                    kind: "directed",
                    size: "1.08em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, R = (J) => {
                  be(J, {
                    kind: "disc",
                    get code() {
                      return o(A).code;
                    },
                    get superior() {
                      return o(A).superior;
                    },
                    size: "1.08em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, te = (J) => {
                  be(J, {
                    kind: "type",
                    get code() {
                      return o(A).code;
                    },
                    size: "1.08em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, Re = (J) => {
                  be(J, {
                    kind: "conviction",
                    get count() {
                      return o(A).count;
                    },
                    size: "1.18em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, de = (J) => {
                  {
                    let Ke = /* @__PURE__ */ F(() => o(A).icon === "flight" ? "1.32em" : "1.06em");
                    be(J, {
                      get kind() {
                        return o(A).icon;
                      },
                      get size() {
                        return o(Ke);
                      },
                      get assets() {
                        return o(p);
                      }
                    });
                  }
                }, Te = (J) => {
                  var Ke = Ys(), Mn = Be(Ke, !0);
                  Y(() => De(Mn, o(A).text)), m(J, Ke);
                }, Fe = (J) => {
                  var Ke = zs(), Mn = Be(Ke, !0);
                  Y(() => De(Mn, o(A).text)), m(J, Ke);
                }, It = (J) => {
                  var Ke = pi();
                  Y(() => De(Ke, o(A).text)), m(J, Ke);
                };
                re(W, (J) => {
                  o(A).kind === "directed" ? J(ce) : o(A).kind === "disc" ? J(R, 1) : o(A).kind === "type" ? J(te, 2) : o(A).kind === "conviction" ? J(Re, 3) : o(A).kind === "icon" ? J(de, 4) : o(A).kind === "bold" ? J(Te, 5) : o(A).kind === "italic" ? J(Fe, 6) : J(It, -1);
                });
              }
              m(_t, B);
            }), U(me), Y(() => He = We(me, 1, "rules-para lib-para svelte-144g258", null, He, {
              "para-req": o(ne).style === "requirement",
              "para-inf": o(ne).style === "inferior",
              "para-sup": o(ne).style === "superior"
            })), m(ye, me);
          }), U(pt), Pn(pt, (ye) => pe(ii, ye), () => o(ii)), Y(() => {
            yn = We(ke, 1, "lib-type-col svelte-144g258", null, yn, { "is-master-only": o(Z) }), pr = Bt(pt, "", pr, {
              "--font-scale": o(qe).fontScale,
              "--pad-x": `${o(qe).padXPct}%`,
              "--pad-y": `${o(qe).padYPct}%`,
              "font-size": o(vr) != null ? `${o(vr)}cqw` : void 0
            });
          }), m(ue, Ee);
        };
        re(zt, (ue) => {
          o(K) ? ue(Vt) : ue(hr, -1);
        });
      }
      var Bn = le(zt, 2);
      {
        var Ea = (ue) => {
          var Ee = $u(), ke = X(Ee), yn = X(ke);
          {
            var sn = (an) => {
              var pt = pi();
              Y(() => De(pt, `Illus. ${o(v).artists[o(v).artists.length - 1] ?? ""}`)), m(an, pt);
            };
            re(yn, (an) => {
              o(v).artists && o(v).artists.length > 0 && an(sn);
            });
          }
          U(ke);
          var Ln = le(ke, 2), ln = Be(Ln, !0);
          U(Ee), Y(() => De(ln, o(vt))), m(ue, Ee);
        };
        re(Bn, (ue) => {
          o(tt) && ue(Ea);
        });
      }
      U(Yt), U(k), Y(() => {
        Pt = We(fe, 1, "layer-art svelte-144g258", null, Pt, { "art-crypt": o(K), "art-library": !o(K) }), Oe(Ge, "src", o(ae)), kt = Bt(nt, "", kt, {
          "font-size": o(On) != null ? `${o(On)}cqw` : void 0
        }), De(En, o(ie).name);
      }), m(g, k);
    }, pa = (g) => {
      var k = Lu(), fe = X(k), Pt = Be(fe, !0);
      U(k), Y(() => De(Pt, i() ?? (r() != null ? `#${r()}` : "?"))), m(g, k);
    };
    re(ds, (g) => {
      l() ? g(va) : o(v) ? g(ha, 1) : g(pa, -1);
    });
  }
  var _a = le(ds, 2);
  {
    var ga = (g) => {
      var k = un(), fe = Et(k);
      sf(fe, b), m(g, k);
    };
    re(_a, (g) => {
      b() && g(ga);
    });
  }
  return U($n), Y(() => {
    us = We($n, 1, "vtes-card-face svelte-144g258", null, us, { "is-miniature": o(N) }), cs = Bt($n, "", cs, { width: `${s()}px`, height: `${o(S)}px` });
  }), m(e, $n), Kr(da);
}
ls(
  ca,
  {
    card: {},
    cardId: {},
    name: {},
    width: {},
    faceDown: {},
    cryptBack: {},
    detail: {},
    lang: {},
    assets: {},
    catalog: {},
    capacityOverride: {},
    disciplinesOverride: {},
    footer: {},
    overlay: {}
  },
  [],
  [],
  { mode: "open" }
);
var Uu = /* @__PURE__ */ G('<div class="vtes-slot-overlay svelte-fn8rv7"><!></div>');
const Pu = {
  hash: "svelte-fn8rv7",
  code: ":host {display:inline-flex;vertical-align:top;}.vtes-slot-overlay.svelte-fn8rv7 {position:absolute;inset:0;z-index:5;pointer-events:none;}.vtes-slot-overlay.svelte-fn8rv7 ::slotted(*) {pointer-events:auto;}"
};
function qu(e, t) {
  Hr(t, !0), ss(e, Pu);
  let n = M(t, "cardId", 7, null), r = M(t, "name", 7, null), i = M(t, "width", 7, 244), s = M(t, "faceDown", 7, !1), l = M(t, "cryptBack", 7, !1), a = M(t, "detail", 7, "auto"), f = M(t, "lang", 7, null), u = M(t, "noFooter", 7, !1), c = M(t, "footer", 7, null), d = M(t, "staticBase", 7, null), _ = M(t, "card", 7, null), E = M(t, "disciplines", 7, null), y = M(t, "capacity", 7, null), b = M(t, "assets", 7, null), p = /* @__PURE__ */ F(() => ti({
    ...d() ? { staticBaseUrl: d() } : {},
    ...b() ?? {}
  })), T = /* @__PURE__ */ Ie(null);
  Br(() => {
    if (_() || s() || n() == null && !r()) return;
    const x = o(p).vtesJsonUrl, ie = Pi(x);
    if (ie) {
      pe(T, ie, !0);
      return;
    }
    pe(T, null);
    let ae = !0;
    return jf({ url: x }).then((_e) => {
      ae && pe(T, _e, !0);
    }).catch(() => {
    }), () => {
      ae = !1;
    };
  });
  let v = /* @__PURE__ */ F(() => o(T) ?? Pi(o(p).vtesJsonUrl)), S = /* @__PURE__ */ F(() => _() ? _() : n() != null ? fs(n(), o(v)) ?? null : r() ? sa(r(), o(v)) ?? null : null), N = /* @__PURE__ */ F(() => u() ? !1 : c() ? c() : !0);
  var K = {
    get cardId() {
      return n();
    },
    set cardId(x = null) {
      n(x), L();
    },
    get name() {
      return r();
    },
    set name(x = null) {
      r(x), L();
    },
    get width() {
      return i();
    },
    set width(x = 244) {
      i(x), L();
    },
    get faceDown() {
      return s();
    },
    set faceDown(x = !1) {
      s(x), L();
    },
    get cryptBack() {
      return l();
    },
    set cryptBack(x = !1) {
      l(x), L();
    },
    get detail() {
      return a();
    },
    set detail(x = "auto") {
      a(x), L();
    },
    get lang() {
      return f();
    },
    set lang(x = null) {
      f(x), L();
    },
    get noFooter() {
      return u();
    },
    set noFooter(x = !1) {
      u(x), L();
    },
    get footer() {
      return c();
    },
    set footer(x = null) {
      c(x), L();
    },
    get staticBase() {
      return d();
    },
    set staticBase(x = null) {
      d(x), L();
    },
    get card() {
      return _();
    },
    set card(x = null) {
      _(x), L();
    },
    get disciplines() {
      return E();
    },
    set disciplines(x = null) {
      E(x), L();
    },
    get capacity() {
      return y();
    },
    set capacity(x = null) {
      y(x), L();
    },
    get assets() {
      return b();
    },
    set assets(x = null) {
      b(x), L();
    }
  };
  {
    const x = (_e) => {
      var w = Uu(), $ = X(w);
      df($, t, "default", {}), U(w), m(_e, w);
    };
    let ie = /* @__PURE__ */ F(() => i() || 244), ae = /* @__PURE__ */ F(() => a() || "auto");
    ca(e, {
      get card() {
        return o(S);
      },
      get cardId() {
        return n();
      },
      get name() {
        return r();
      },
      get width() {
        return o(ie);
      },
      get faceDown() {
        return s();
      },
      get cryptBack() {
        return l();
      },
      get detail() {
        return o(ae);
      },
      get lang() {
        return f();
      },
      get assets() {
        return o(p);
      },
      get catalog() {
        return o(v);
      },
      get capacityOverride() {
        return y();
      },
      get disciplinesOverride() {
        return E();
      },
      get footer() {
        return o(N);
      },
      overlay: x,
      $$slots: { overlay: !0 }
    });
  }
  return Kr(K);
}
customElements.define("vtes-card", ls(
  qu,
  {
    cardId: { attribute: "card-id", type: "Number" },
    name: { attribute: "name", type: "String" },
    width: { attribute: "width", type: "Number" },
    faceDown: { attribute: "face-down", type: "Boolean" },
    cryptBack: { attribute: "crypt-back", type: "Boolean" },
    detail: { attribute: "detail", type: "String" },
    lang: { attribute: "lang", type: "String" },
    noFooter: { attribute: "no-footer", type: "Boolean" },
    footer: { attribute: "footer", type: "String" },
    staticBase: { attribute: "static-base", type: "String" },
    card: { type: "Object" },
    disciplines: { type: "Array" },
    capacity: { type: "Number" },
    assets: { type: "Object" }
  },
  ["default"],
  [],
  { mode: "open" }
));
export {
  as as DEFAULT_CARD_ASSETS,
  bf as DEFAULT_STATIC_BASE_URL,
  ru as POWER_SQUARE_VIEWBOX,
  nu as TIGHT_SQUARE_VIEWBOX,
  Ff as artUrlForCard,
  Pf as buildCardCatalog,
  If as cardBackUrl,
  Gu as cardDisplayName,
  Os as cardTypeSvgUrl,
  Of as clanSvgUrl,
  ju as clearCardCatalog,
  Wu as clearSvgCache,
  Xf as computeTextMetrics,
  Bf as costBadgeUrl,
  ti as createCardAssets,
  Is as disciplineSvgUrl,
  iu as extractSvgMarkup,
  su as fetchKrcgSvg,
  sa as findCardByName,
  Vu as formatClanId,
  tu as formatSectLabel,
  Df as frameHasBakedClanCrest,
  xf as frameKeyForCard,
  kf as frameUrlForCard,
  Ku as gainedSectBadge,
  Pi as getCachedCatalog,
  lu as getCachedSvg,
  fs as getCard,
  la as getLocalizedCard,
  $s as iconSvgUrl,
  os as isImbuedCard,
  Nf as isImbuedVirtue,
  jf as loadCardCatalog,
  Jf as parseCardText,
  $f as pathSvgUrl,
  eu as printedSectOf,
  Hu as resolveEffectiveDisciplines,
  ia as setCardCatalog,
  Vf as slimCard,
  aa as sortCryptDisciplines,
  Lf as specialTypeIconUrl,
  fa as stripCardMarkup
};
