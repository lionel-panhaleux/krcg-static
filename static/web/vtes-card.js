var ya = Object.defineProperty;
var ds = (e) => {
  throw TypeError(e);
};
var ma = (e, t, n) => t in e ? ya(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var H = (e, t, n) => ma(e, typeof t != "symbol" ? t + "" : t, n), li = (e, t, n) => t.has(e) || ds("Cannot " + n);
var h = (e, t, n) => (li(e, t, "read from private field"), n ? n.call(e) : t.get(e)), P = (e, t, n) => t.has(e) ? ds("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Ce = (e, t, n, r) => (li(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), N = (e, t, n) => (li(e, t, "access private method"), n);
const wr = Symbol("$state"), Hs = Symbol("component"), ba = Symbol("legacy props"), Cr = Symbol("attributes"), mi = Symbol("class"), bi = Symbol("style"), zn = Symbol("text"), zu = Symbol("hmr anchor");
var Vs;
const wa = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!((Vs = globalThis.document) != null && Vs.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
), or = 3, On = 8, Ca = 1, Ra = 2, Ks = 4, Ta = 8, Aa = 16, Ws = 1, Js = "[", Xs = "[!", wi = "[?", zi = "]", Bt = {}, Me = Symbol("uninitialized"), Zs = "http://www.w3.org/1999/xhtml", Sa = "http://www.w3.org/2000/svg", Da = "http://www.w3.org/1998/Math/MathML", Qs = !1;
function Na() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function fr(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function ka() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
let k = !1;
function Ct(e) {
  k = e;
}
let U;
function Ue(e) {
  if (e === null)
    throw fr(), Bt;
  return U = e;
}
function gn() {
  return Ue(/* @__PURE__ */ Dt(U));
}
function $(e) {
  if (k) {
    if (/* @__PURE__ */ Dt(U) !== null)
      throw fr(), Bt;
    U = e;
  }
}
function Ci(e = !0) {
  for (var t = 0, n = U; ; ) {
    if (ht(n) === On) {
      var r = Mt(n) ?? "";
      if (r === zi) {
        if (t === 0) return n;
        t -= 1;
      } else (r === Js || r === Xs || // "[?" followed by the serialized error, for failed boundaries
      r.startsWith(wi) || // "[1", "[2", etc. for if blocks
      r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
    }
    var i = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ Dt(n)
    );
    e && ns(n), n = i;
  }
}
function Vi(e) {
  if (!e || ht(e) !== On)
    throw fr(), Bt;
  return Mt(e) ?? "";
}
var el = Array.isArray, xa = Array.prototype.indexOf, $n = Array.prototype.includes, jr = Array.from, xr = Object.keys, Wn = Object.defineProperty, Ht = Object.getOwnPropertyDescriptor, Fa = Object.getOwnPropertyDescriptors, Ia = Object.prototype, Oa = Array.prototype, tl = Object.getPrototypeOf, vs = Object.isExtensible;
const $a = () => {
};
function Ba(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function La() {
  var e, t, n = new Promise((r, i) => {
    e = r, t = i;
  });
  return { promise: n, resolve: e, reject: t };
}
function Ma(e) {
  var t = j;
  if (t === null)
    return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Gr(e, t);
}
function Gr(e, t) {
  if (e === Bt)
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
function Ua(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Pa(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function qa() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ya(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function za() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Va() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function nl() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function ja() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ga() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ha() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Ka() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let ji = !1, Wa = !1, Gi = !1, Ye = null;
function Fr(e) {
  Ye = e;
}
function Hr(e, t = !1, n) {
  Ye = {
    p: Ye,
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
    Ye
  ), n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n)
      _l(r);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Ye = t.p, Hi(e);
}
function Hi(e = {}) {
  return Wn(e, Hs, { value: !0 }), e;
}
function rl() {
  return !0;
}
let dn = [];
function il() {
  var e = dn;
  dn = [], Ba(e);
}
function Ki(e) {
  if (dn.length === 0 && !Hn) {
    var t = dn;
    queueMicrotask(() => {
      t === dn && il();
    });
  }
  dn.push(e);
}
function Ja() {
  for (; dn.length > 0; )
    il();
}
function sl(e) {
  return e === this.v;
}
function Xa(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ll(e) {
  return !Xa(e, this.v);
}
let al = null;
function Za(e, t, n, r) {
  var i = t.map(Wr);
  {
    r(i);
    return;
  }
}
function Qa(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
const eo = -7169;
function ct(e, t) {
  e.f = e.f & eo | t;
}
function ur(e) {
  (e.f & 512) !== 0 || e.edges === null ? ct(e, 1024) : ct(e, 4096);
}
// @__NO_SIDE_EFFECTS__
function Wr(e) {
  var t = 2050;
  return j !== null && (j.f |= 524288), {
    ctx: Ye,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: sl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Me
    ),
    wv: 0,
    parent: j,
    ac: null
  };
}
const hs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function F(e) {
  const t = /* @__PURE__ */ Wr(e);
  return Al(t), t;
}
// @__NO_SIDE_EFFECTS__
function to(e) {
  const t = /* @__PURE__ */ Wr(e);
  return t.equals = ll, t;
}
function no(e) {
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
  if (!St && n !== null && e.v !== Me && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (n.f & 24576) !== 0)
    return Na(), ur(e), e.v;
  xn(n);
  try {
    return no(e), kl(e);
  } finally {
    xn(t);
  }
}
function Jn(e) {
  var t = (
    /** @type {Derived} */
    e
  );
  if (Qi(t)) {
    var n = _e == null ? void 0 : _e.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && Mr(r.deps, r.dv) ? (n.delete(t), Il(t, r)) : Jr(t);
  }
}
function Ir(e) {
  var u;
  var t = (
    /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
    je
  ), n = t.get(e);
  if (n !== void 0 || Be !== null && (e.f & 512) === 0 && (n = wo(e), n !== void 0))
    return n;
  var r = Zn, i = (
    /** @type {Batch} */
    _e
  ), s = (
    /** @type {Map<Value, BatchValue>} */
    x.get(e)
  ), l = s ?? e, a = s === void 0 ? (e.f & 67108864) !== 0 : s.assigned, f = (
    /** @type {DerivedRecord | undefined} */
    i.get_record(e)
  );
  return a && !Zi((f ?? e).deps, l.wv) ? n = l : f !== void 0 && Mr(f.deps, f.dv) ? n = f : s === void 0 && !a && e.dv !== null && Mr(e.deps, e.dv) ? n = e : (Jr(e), n = /** @type {DerivedRecord | undefined} */
  ((u = i.records) == null ? void 0 : u.get(e)) ?? e), (e.f & 512) !== 0 ? t.set(e, n) : Be !== null && Co(e, n, r), n;
}
function ro(e) {
  var t;
  if (e.effects !== null)
    for (const n of e.effects)
      (n.teardown || (n.f & 134217728) !== 0) && ((t = n.teardown) == null || t.call(n), n.fn !== null && (n.teardown = $a), es(n), Wi(n));
}
function ol(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Qn(t);
}
function Or(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: sl,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function $e(e, t) {
  const n = Or(e);
  return Al(n), n;
}
// @__NO_SIDE_EFFECTS__
function fl(e, t = !1, n = !0) {
  const r = Or(e);
  return t || (r.equals = ll), r;
}
function Rr(e) {
  V !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!dt || (V.f & 131072) !== 0) && rl() && (V.f & 4325394) !== 0 && (Rt === null || !Rt.has(e)) && Ha();
}
function ge(e, t, n = !1) {
  return Rr(e), jt(e, t, n);
}
function jt(e, t, n = !1) {
  let r = n ? Cn(t) : t;
  return Ri(e, r, Tr);
}
function Ri(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = x == null ? void 0 : x.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = Lt.ensure();
    (e.f & 67110914) === 2050 && Jr(
      /** @type {Derived} */
      e
    ), s.capture(e, t, r, !1, n), j !== null && (j.f & 1024) !== 0 && (j.f & 96) === 0 && (Je === null ? mo([e]) : Je.push(e));
  } else St && ul(e);
  return t;
}
function ps(e) {
  jt(e, e.v + 1);
}
let Zt = null, wn = null, te = null, _r = null, z = null;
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
function ul(e) {
  for (var t = z; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
let x = null, je = null, _e = null, Ai = null;
var ai = /* @__PURE__ */ new Set();
let Hn = !1, Kn = null, Tr = null;
var _s = 0, fn = null, oi = 0;
let io = 1, fi = null;
var rr, ir, Xe, yt, Rn, ot, ft, Wt, Jt, qi, qr, C, Si, Ar, cl, Di, dl, so, vl, hl, pl, Ni, Vn, un, lo, ki, xi, Fi, ao, jn;
const Yr = class Yr {
  constructor() {
    P(this, C);
    H(this, "id", io++);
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
    P(this, rr, /* @__PURE__ */ new Map());
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
     */
    P(this, ir, /* @__PURE__ */ new Map());
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number>}
     */
    P(this, Xe, /* @__PURE__ */ new Map());
    /**
     * Effects whose async work settled, waiting to be removed from `#pending`
     * when this batch starts processing (so another batch flushing first doesn't
     * treat this batch's boundary work as rendered before it flushes)
     * @type {Effect[]}
     */
    P(this, yt, []);
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    P(this, Rn, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number>}
     */
    P(this, ot, /* @__PURE__ */ new Map());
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
    P(this, ft, []);
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect>}
     */
    P(this, Wt, /* @__PURE__ */ new Set());
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect>}
     */
    P(this, Jt, /* @__PURE__ */ new Set());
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
    P(this, qi, !1);
    P(this, qr, !1);
    wn === null ? Zt = wn = this : (wn.next = this, this.prev = wn), wn = this;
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
      if (N(this, C, Ar).call(this, n)) return !0;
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
      (r & 24576) === 0 && !N(this, C, Ar).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, 4096), this.revalidate_branch(n));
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
    var l = this.previous.get(t), a = co(this, t);
    l === void 0 && (l = a == null ? void 0 : a.previous.get(t), l === void 0 && (t.v !== Me || (t.f & 4194306) === 0) && (l = {
      v: t.v,
      wv: t.wv,
      e: (t.f & 8388608) !== 0,
      assigned: (t.f & 67108864) !== 0
    }), l !== void 0 && this.previous.set(t, l)), St ? ul(t) : l !== void 0 && (z == null || z.reverted_values.set(t, l), z == null || z.derived_cache.clear());
    var f = {
      v: n,
      wv: r ? t.wv : Xi(),
      e: i,
      // a write to a derived is an assignment
      assigned: (t.f & 2) !== 0,
      async: (t.f & 4194304) !== 0
    };
    this.current.set(t, f), gr && (Kt ?? (Kt = /* @__PURE__ */ new Set())).add(t), x == null || x.set(t, f), r && Ji(), je == null || je.delete(
      /** @type {Derived} */
      t
    ), !this.is_fork && a !== null && a.previous.set(t, f), !this.is_fork && !r && a === null && vo(t, f), r || (fn = null, oi = 0, this.mark(t, 2048, s), fn = null);
  }
  deactivate() {
    te = _r = x = je = _e = null;
  }
  flush() {
    var n;
    var t = $r(this.previous);
    try {
      if (N(this, C, Di).call(this), ai.size > 0)
        for (const r of ai)
          ai.delete(r), r.linked && !h(r, qr) && N(n = r, C, Di).call(n);
    } finally {
      _s = 0, Ai = null, Kn = null, Tr = null, z = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    N(this, C, ki).call(this, h(this, ir));
    for (const n of this.async_deriveds.values())
      n.reject(hs);
    N(this, C, jn).call(this), (t = h(this, Rn)) == null || t.resolve();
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
    h(this, rr).set(t, Qe != null && Qe.size ? Qe : null);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    h(this, ir).set(t, Qe != null && Qe.size ? Qe : null);
  }
  settled() {
    return (h(this, Rn) ?? Ce(this, Rn, La())).promise;
  }
  static ensure() {
    if (te === null) {
      const t = te = new Yr();
      _r === null && !Hn && Ki(() => {
        t.started || t.flush();
      });
    }
    return te;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    te = this, _e = this, fi !== this.id && (fi = null);
    {
      x = je = null;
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
      if (oi += s, oi > 1e5 && fn === null && (fn = /* @__PURE__ */ new Set()), fn !== null) {
        if (fn.has(t)) return;
        fn.add(t);
      }
      for (var l = 0; l < s; l++) {
        var a = i[l], f = a.f, u = (f & 2048) === 0;
        if ((f & 2) !== 0) {
          u && ct(a, n);
          var c = (
            /** @type {Derived} */
            a
          );
          je == null || je.delete(c), this.mark(c, 4096, r);
        } else if (u) {
          var d = (
            /** @type {Effect} */
            a
          );
          (f & 16) !== 0 && Ve !== null && (ct(d, n), Ve.add(d)), r !== null ? (ct(d, n), r.push(d)) : this.schedule(d, n);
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
    if (Ai = t, _e !== null && _e !== this && t !== V) {
      N(this, C, Vn).call(this, t, (t.f & 2097152) !== 0 ? n : 4096);
      return;
    }
    if (_r !== this && V === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        N(this, C, Vn).call(this, t, 4096);
        return;
      }
      n = 4096;
    }
    N(this, C, xi).call(this, t, n);
  }
};
rr = new WeakMap(), ir = new WeakMap(), Xe = new WeakMap(), yt = new WeakMap(), Rn = new WeakMap(), ot = new WeakMap(), ft = new WeakMap(), Wt = new WeakMap(), Jt = new WeakMap(), qi = new WeakMap(), qr = new WeakMap(), C = new WeakSet(), Si = function() {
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
cl = function() {
  var t = [];
  for (const s of h(this, ft))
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
  return Ce(this, ft, []), t;
}, Di = function() {
  var n;
  for (var t = this; t !== null; )
    t = N(n = t, C, dl).call(n);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
dl = function() {
  var y, w, p, R;
  if (te = _r = this, h(this, yt).length > 0) {
    for (const v of h(this, yt)) {
      var t = h(this, Xe).get(v) ?? 0;
      t <= 1 ? h(this, Xe).delete(v) : h(this, Xe).set(v, t - 1);
    }
    h(this, yt).length = 0;
  }
  if (z == null || z.derived_cache.clear(), this.started = !0, fi = this.id, h(this, ot).size > 0) {
    for (const [v, S] of h(this, ot)) N(this, C, xi).call(this, v, S);
    h(this, ot).clear();
  }
  this.activate();
  for (var n = Kn = [], r = [], i = Tr = []; h(this, ft).length > 0; ) {
    _s++ > 1e3 && (N(this, C, jn).call(this), fo());
    for (const v of N(this, C, cl).call(this))
      try {
        N(this, C, vl).call(this, v, n, r);
      } catch (S) {
        throw Ii(v, !0), N(this, C, Si).call(this) || this.discard(), S;
      }
    if (h(this, ft).length > 0) {
      for (const v of r) h(this, ft).push(v);
      for (const v of n) h(this, ft).push(v);
      r.length = 0, n.length = 0;
    }
  }
  if (te = null, i.length > 0) {
    var s = Yr.ensure();
    for (const v of i)
      (v.f & 1024) === 0 && s.schedule(v, 4096);
  }
  if (Kn = null, Tr = null, this.merge_requests.size > 0) {
    const v = Array.from(this.merge_requests, Qa).filter((S) => S !== this && S.linked && !S.is_fork).sort((S, D) => S.id - D.id);
    if (this.merge_requests.clear(), v.length > 0) {
      N(this, C, un).call(this, r), N(this, C, un).call(this, n);
      for (var l = this, a = v.length; a--; ) {
        var f = v[a];
        f !== l && (N(y = f, C, Ni).call(y, l), l = f);
      }
      return l;
    }
  }
  if (N(this, C, Si).call(this)) {
    N(this, C, un).call(this, r), N(this, C, un).call(this, n);
    for (const v of h(this, Wt))
      Ii(v);
    return i.length > 0 ? (
      /** @type {Batch} */
      /** @type {unknown} */
      te
    ) : null;
  }
  const u = N(this, C, hl).call(this);
  if (u)
    return N(this, C, un).call(this, r), N(this, C, un).call(this, n), N(w = u, C, Ni).call(w, this), u;
  N(this, C, Fi).call(this, !0), N(this, C, ki).call(this, h(this, rr));
  var c = gr, d = Kt;
  try {
    gr = !0;
    var _ = gs(r);
    gs(n, _);
  } finally {
    gr = c, Kt = d;
  }
  (p = h(this, Rn)) == null || p.resolve();
  var E = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    te
  );
  if (h(this, Xe).size === 0 && (h(this, ft).length === 0 || E !== null) && N(this, C, jn).call(this), E !== null && z !== null)
    for (const [v, S] of z.reverted_values)
      ((R = E.previous.get(v)) == null ? void 0 : R.wv) !== S.wv && z.reverted_values.delete(v);
  return E;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
so = function(t) {
}, /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {Effect[]} effects
 * @param {Effect[]} render_effects
 */
vl = function(t, n, r) {
  t.f ^= 1024;
  for (var i = t.first; i !== null; ) {
    var s = i.f, l = (s & 96) !== 0, a = l && (s & 1024) !== 0, f = a || (s & 139264) !== 0 || N(this, C, Ar).call(this, i);
    if (!f && i.fn !== null) {
      l ? i.f ^= 1024 : (s & 4) !== 0 ? n.push(i) : Qi(i) && Qn(i);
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
}, hl = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && N(this, C, pl).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
pl = function(t) {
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
Ni = function(t) {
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
  if (h(t, ot).size > 0) {
    for (const [l, a] of h(t, ot))
      N(this, C, Vn).call(this, l, a);
    h(t, ot).clear();
  }
  const n = () => t.discard();
  this.oncommit(n), this.ondiscard(n), t.merged = this, N(s = t, C, jn).call(s);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
Vn = function(t, n) {
  (n === 2048 || h(this, ot).get(t) !== 2048) && h(this, ot).set(t, n);
}, /**
 * @param {Effect[]} effects
 */
un = function(t) {
  for (var n = 0; n < t.length; n += 1) {
    var r = t[n], i = r.f & 6144;
    i !== 0 && (N(this, C, Vn).call(this, r, r.dv === null ? 4096 : i), ct(r, 1024));
  }
}, lo = function() {
}, /**
 * Runs the commit/discard callbacks.
 * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
 * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
 * run's view, like they would have during the run: of the values that the current teardown context
 * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
 * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
 * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>} callbacks
 */
ki = function(t) {
  Ul(() => {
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
xi = function(t, n) {
  (t.f & 2048) === 0 && ct(t, n), h(this, ft).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
Fi = function(t = !1) {
  var i, s;
  var n = this.records;
  if (n !== null) {
    this.records = null;
    for (const [l, a] of n)
      if ((l.f & 16386) === 0) {
        var r = (l.f & 4194304) !== 0 && ms(a) && !ms(l);
        if (t && !r && (Il(l, a), (l.f & 4194304) !== 0))
          for (let f = Zt; f !== null; f = f.next)
            f !== this && !((i = f.records) != null && i.has(l)) && ((s = f.async_deriveds.get(
              /** @type {Effect} */
              l
            )) == null || s.reject(hs));
        Do(l);
      }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
ao = function() {
}, jn = function() {
  if (this.linked) {
    var t = this.prev, n = this.next;
    t === null ? Zt = n : t.next = n, n === null ? wn = t : n.prev = t, this.linked = !1, N(this, C, Fi).call(this);
  }
};
let Lt = Yr, oo = null;
function I(e) {
  var t = Hn, n = _e !== te ? _e : null;
  Hn = !0;
  try {
    for (var r; ; ) {
      if (Ja(), te === null)
        return (
          /** @type {T} */
          r
        );
      te.flush();
    }
  } finally {
    Hn = t, _e = n;
  }
}
function fo() {
  try {
    za();
  } catch (e) {
    Gr(e, Ai);
  }
}
var gr = !1, Kt = null;
let Ve = null, Qe = null;
function uo(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function gs(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & 24576) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !(te != null && te.is_skipped(i)) && !uo(i) && Qi(i)) {
      Ve = /* @__PURE__ */ new Set();
      var s = Xn;
      if (Qn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && bl(i), (Ve == null ? void 0 : Ve.size) > 0) {
        var l = z;
        t !== null && $r(t);
        var a = Qe;
        Qe = new Map(t);
        try {
          for (const u of Ve) {
            if ((u.f & 24576) !== 0 || te != null && te.is_skipped(u)) continue;
            const c = [u];
            let d = u.parent;
            for (; d !== null; )
              Ve.has(d) && (Ve.delete(d), c.push(d)), d = d.parent;
            for (let _ = c.length - 1; _ >= 0; _--) {
              const E = c[_];
              (E.f & 24576) !== 0 || te != null && te.is_skipped(E) || Qn(E);
            }
          }
        } finally {
          Qe = a, Ve == null || Ve.clear(), z = l;
        }
      }
      if (Xn !== s && te !== null && Kt !== null)
        for (const u of Kt) {
          var f = te.current.get(u);
          f !== void 0 && f.wv > s && (t ?? (t = /* @__PURE__ */ new Map())).set(u, f);
        }
    }
    Kt == null || Kt.clear();
  }
  return Ve = null, t;
}
function co(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); )
    n = n.next;
  return n;
}
function vo(e, t) {
  Ji(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | 8388608 : e.f & -8388609, (e.f & 2) !== 0 && (e.f |= 67108864, ur(
    /** @type {Derived} */
    e
  ));
}
function Ii(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    ct(e, 1024);
    for (var n = e.first; n !== null; )
      Ii(n, t), n = n.next;
  }
}
function ho(e) {
  j === null && (V === null && Ya(), qa()), St && Pa();
}
function po(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function nn(e, t) {
  var n = j;
  n !== null && (n.f & 8192) !== 0 && (e |= 8192);
  var r = {
    ctx: Ye,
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
    r: al
  }, i = r;
  if ((e & 4) !== 0)
    Kn !== null ? Kn.push(r) : Lt.ensure().schedule(r, 2048);
  else if (t !== null) {
    try {
      Qn(r);
    } catch (l) {
      throw et(r), l;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && // either `null`, or a singular child
    (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= 65536));
  }
  if (i !== null && (i.parent = n, n !== null && po(i, n), V !== null && (V.f & 2) !== 0 && (e & 64) === 0)) {
    var s = (
      /** @type {Derived} */
      V
    );
    (s.effects ?? (s.effects = [])).push(i);
  }
  return r;
}
function _o() {
  return V !== null && !dt;
}
function Br(e) {
  ho();
  var t = (
    /** @type {Effect} */
    j.f
  ), n = !V && (t & 32) !== 0 && Ye !== null && !Ye.i;
  if (n) {
    var r = (
      /** @type {ComponentContext} */
      Ye
    );
    (r.e ?? (r.e = [])).push(e);
  } else
    return _l(e);
}
function _l(e) {
  return nn(1048580, e);
}
function go(e) {
  Lt.ensure();
  const t = nn(524352, e);
  return () => {
    et(t);
  };
}
function Eo(e) {
  Lt.ensure();
  const t = nn(524352, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? kn(t, () => {
      et(t), r(void 0);
    }) : (et(t), r(void 0));
  });
}
function gl(e) {
  return nn(4, e);
}
function El(e, t = 0) {
  return nn(8 | t, e);
}
function q(e, t = [], n = [], r = []) {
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
function Qt(e) {
  return nn(524320, e);
}
function yl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = St, r = Zr, i = z, s = V;
    Es(!0), tn(null);
    try {
      t.call(null);
    } catch (l) {
      Gr(l, e.parent);
    } finally {
      Es(n, r), Ti(i), tn(s);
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
function yo(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && et(t), t = n;
  }
}
function et(e, t = !0) {
  var n = !1;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (ml(
      e.nodes.start,
      /** @type {TemplateNode} */
      e.nodes.end
    ), n = !0), e.f |= 33554432, Wi(e, t && !n), es(e);
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const s of r)
        s.stop();
    yl(e);
  } finally {
  }
  e.f ^= 33554432, e.f |= 16384;
  var i = e.parent;
  i !== null && i.first !== null && bl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ml(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Dt(e);
    ns(
      /** @type {ChildNode} */
      e
    ), e = n;
  }
}
function bl(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function kn(e, t, n = !0) {
  var r = [];
  e.f |= 256, wl(e, r, !0);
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
function wl(e, t, n) {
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
        wl(i, t, l ? n : !1);
      }
      i = s;
    }
  }
}
function Lr(e) {
  e.f &= -257, Cl(e, !0);
}
function Cl(e, t) {
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= 8192;
    var n = ji;
    ((e.f & 1024) === 0 || n) && Lt.ensure().schedule(e, 4096);
    for (var r = e.first; r !== null; ) {
      var i = r.next, s = (r.f & 65536) !== 0 || (r.f & 32) !== 0;
      Cl(r, s ? t : !1), r = i;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const a of l)
        (a.is_global || t) && a.in();
  }
}
function Rl(e, t) {
  if (e.nodes)
    try {
      for (var n = e.nodes.start, r = e.nodes.end; n !== null; ) {
        var i = n === r ? null : /* @__PURE__ */ Dt(n);
        vt(t, n), n = i;
      }
    } finally {
    }
}
let St = !1, Zr = 0;
function Es(e, t = Xn) {
  St = e, Zr = t;
}
let Tl = { v: void 0, wv: 0, e: !1, assigned: !1 }, V = null, dt = !1;
function tn(e) {
  V = e;
}
let j = null;
function xn(e) {
  j = e;
}
let Rt = null;
function Al(e) {
  V !== null && ((V.f & 2097152) !== 0 || (V.f & 2) !== 0) && (Rt ?? (Rt = /* @__PURE__ */ new Set())).add(e);
}
let pe = null, Ge = 0, en = null, Je = null;
function mo(e) {
  Je = e;
}
let Xn = 1, vn = 0, _n = vn;
function ys(e) {
  _n = e;
}
let Tt = 0, Be = null, Zn = 0;
function Ji() {
  Tt !== 0 && (Be == null || Be.clear(), Zn++);
}
function bo() {
  Tt = 0, Be = null;
}
function wo(e) {
  if (Be !== null) {
    var t = Be.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Co(e, t, n) {
  Be !== null && n === Zn && Be.set(e, { entry: t, wv: t.wv });
}
function Xi(e = !1) {
  return e || Ji(), ++Xn;
}
function Sl(e) {
  return x === null ? (Jn(e), e.wv) : (e.f & 2) !== 0 ? Ir(
    /** @type {Derived} */
    e
  ).wv : (x.get(e) ?? e).wv;
}
function Mr(e, t) {
  if (e !== null) {
    Tt !== 0 && x !== null && (Tt += t.length, Tt > 1e5 && (Be ?? (Be = /* @__PURE__ */ new Map())));
    for (var n = 0; n < t.length; n++)
      if (Sl(e[n]) !== t[n]) return !1;
  }
  return !0;
}
function Zi(e, t, n = null) {
  if (e !== null)
    for (var r = 0; r < e.length; r++) {
      var i = e[r];
      if ((i.f & 2) === 0) {
        if (Sl(i) > t) return !0;
        continue;
      }
      var s = (
        /** @type {Derived} */
        i
      );
      if (x === null ? Jn(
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
        if (Zi(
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
  return (e.f & 4194320) !== 0 && (_e == null ? void 0 : _e.get_record(e)) || e;
}
function Qi(e) {
  var t = e.f;
  if ((t & 6144) === 0)
    return !1;
  if ((t & 67108864) !== 0) {
    if (Zi(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0)
      return !0;
    var n = Dl(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (x === null) {
      var s = Tt !== 0, l = Zn;
      if (s && (Tt += i.length, Tt > 1e5 && (Be ?? (Be = /* @__PURE__ */ new Map()), (t & 512) === 0 && Be.get(
        /** @type {Derived} */
        e
      ) === null)))
        return !1;
      for (var a = 0, f = i.length; a < f; a++) {
        var u = (
          /** @type {Value[]} */
          r[a]
        );
        if (Jn(u), u.wv !== i[a]) return !0;
      }
      s && (t & 514) === 2 && l === Zn && (Be == null || Be.set(
        /** @type {Derived} */
        e,
        null
      ));
    } else if (!Mr(r, i))
      return !0;
  }
  return (t & 512) !== 0 && ct(e, 1024), !1;
}
function Nl(e, t, n) {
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
        n.add(l), Nl(l, t, n);
      } else if (t === s) {
        var a = (
          /** @type {Batch} */
          te
        );
        a.schedule(t, n === void 0 ? 2048 : 4096);
      }
    }
}
let Gt = null;
function ms({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => (
    /** @type {Value[]} */
    e[r].wv !== n
  ));
}
function Ro(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : _e !== null && _e === te;
}
function kl(e) {
  var t = pe, n = Ge, r = en, i = Je, s = V, l = Rt, a = Ye, f = dt, u = _n, c = e.f;
  pe = /** @type {null | Value[]} */
  null, Ge = 0, en = null, Je = null, V = (c & 96) === 0 ? e : null, Rt = null, Fr(e.ctx), dt = !1, _n = ++vn;
  var d = Gt;
  Gt = null;
  try {
    e.f |= 2097152;
    var _ = (
      /** @type {Function} */
      e.fn
    ), E = _();
    if (e.f |= 32768, bs(e, c, E, !1), rl() && Je !== null && !dt && // bail out if the effect didn't read anything
    (pe !== null || Ge > 0) && (e.f & 6146) === 0)
      for (var y = 0; y < /** @type {Source[]} */
      Je.length; y++)
        Nl(
          Je[y],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (vn++, s.deps !== null)
        for (let p = 0; p < n; p += 1)
          s.deps[p].rv = vn;
      if (t !== null)
        for (const p of t)
          p.rv = vn;
      Je !== null && (i === null ? i = Je : i.push(.../** @type {Source[]} */
      Je));
    }
    return E;
  } catch (p) {
    var w = p;
    try {
      w = Ma(p);
    } finally {
      bs(e, c, w, w === p);
    }
    return w;
  } finally {
    Gt == null || Gt.signal, e.f ^= 2097152, pe = t, Ge = n, en = r, Je = i, V = s, Rt = l, Fr(a), dt = f, _n = u, Gt = d;
  }
}
function bs(e, t, n, r) {
  var i = e.deps, s = Ge + (pe === null ? 0 : pe.length), l = e.dv;
  if ((e.f & 16384) === 0) {
    if ((t & 2) !== 0 && St) {
      for (var a = 0, f = 0; f < s; f++) {
        var u = f < Ge ? (
          /** @type {Value[]} */
          i[f]
        ) : (
          /** @type {Value[]} */
          pe[f - Ge]
        );
        a = Math.max(a, Ml(u));
      }
      Tl = {
        v: n,
        wv: a,
        e: r,
        assigned: (t & 67108864) !== 0
      };
      return;
    }
    if ((t & 2) !== 0 && x === null && Zt !== null && Zt.next !== null && Fl(
      /** @type {Derived} */
      e,
      t
    ), pe === null && x === null && l !== null && s === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
      for (var c = 0; c < s; c++) l[c] = i[c].wv;
      l.length !== s && (l.length = s), (t & 2) !== 0 && xl(
        /** @type {Derived} */
        e,
        n,
        r
      );
      return;
    }
    To(e, t, s, n, r);
  }
}
function xl(e, t, n) {
  var r = e.f & -67108865;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Xi(!0), r = n ? r | 8388608 : r & -8388609), e.f = r, ur(e);
}
function To(e, t, n, r, i) {
  var S, D, K;
  var s = Ro(t);
  if (x !== null && (t & 2) !== 0) {
    var l = x.get(
      /** @type {Derived} */
      e
    );
    l !== void 0 && l.wv !== /** @type {Derived} */
    e.wv && (s = !0);
  }
  var a = e.deps, f = a;
  (pe !== null || Ge !== (a == null ? void 0 : a.length)) && (f = Ge === 0 ? pe : (
    /** @type {Value[]} */
    a.slice(0, Ge).concat(pe ?? [])
  ));
  for (var u = !s && x === null && e.dv !== null ? e.dv : [], c = 0; c < n; c++) {
    var d = (
      /** @type {Value[]} */
      f[c]
    );
    u[c] = Ao(d), x !== null && (t & 2) !== 0 && (u[c] !== d.wv || (d.f & 1026) === 2) && (s = !0);
  }
  u.length !== n && (u.length = n), !s && x !== null && (t & 2) !== 0 && Fl(
    /** @type {Derived} */
    e,
    t
  );
  var _ = s || Ol(e), E = _o() && (e.f & 512) !== 0, y = e.edges;
  if (s && y !== null) {
    if (pe !== null) {
      e.edges = y = y.slice();
      for (d of pe)
        $n.call(y, d) || (y.push(d), E && (d.reactions ?? (d.reactions = [])).push(e));
    }
  } else if (!_ && y === a) {
    if (y !== null)
      for (c = Ge; c < y.length; c++) Ur(e, y[c]);
    if (E && pe !== null)
      for (d of pe) (d.reactions ?? (d.reactions = [])).push(e);
    e.edges = f;
  } else {
    var w = new Set(f);
    if (_)
      for (var p = Zt; p !== null; p = p.next)
        for (d of ((D = (S = p.records) == null ? void 0 : S.get(e)) == null ? void 0 : D.deps) ?? []) w.add(d);
    var R = _ ? Array.from(w) : f;
    for (d of y ?? [])
      w.delete(d) || Ur(e, d);
    if (E)
      for (d of w) (d.reactions ?? (d.reactions = [])).push(e);
    e.edges = R;
  }
  if (s) {
    var v = (
      /** @type {Batch} */
      _e
    );
    (v.records ?? (v.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & 2) !== 0 ? {
        deps: f,
        dv: u,
        v: r,
        e: i,
        wv: So(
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
    e.deps = f, e.dv = u, (t & 2) !== 0 && (xl(
      /** @type {Derived} */
      e,
      r,
      i
    ), (K = _e == null ? void 0 : _e.records) == null || K.delete(e));
}
function Fl(e, t) {
  var s;
  var n = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(n === null || n.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & 67108864) !== 0)
  )
    for (var r, i = Zt; i !== null; i = i.next)
      i !== _e && !((s = i.records) != null && s.has(e)) && (r ?? (r = {
        deps: e.deps,
        dv: n.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & 8388608) !== 0
      }), (i.records ?? (i.records = /* @__PURE__ */ new Map())).set(e, r));
}
function Ao(e) {
  if (x === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var t = (
      /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
      je
    ), n = t.get(
      /** @type {Derived} */
      e
    );
    return n !== void 0 ? n.wv : (en == null ? void 0 : en.get(
      /** @type {Derived} */
      e
    )) ?? -1;
  }
  return (x.get(e) ?? e).wv;
}
function So(e, t, n, r) {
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
function Il(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var n = (
      /** @type {Derived} */
      e
    );
    n.v = t.v, n.wv = /** @type {number} */
    t.wv, n.f = (t.e ? n.f | 8388608 : n.f & -8388609) & -67108865, ur(n);
  }
  e.ac = t.ac ?? null, t.ac = null;
}
function Ol(e) {
  var n;
  for (var t = Zt; t !== null; t = t.next)
    if ((n = t.records) != null && n.has(e)) return !0;
  return !1;
}
function Do(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || Ol(e))) {
    for (
      var r of
      /** @type {Value[]} */
      t
    )
      (n === null || !$n.call(n, r)) && Ur(e, r);
    e.edges = n;
  }
}
function $l(e, t) {
  var n = e.reactions ?? (e.reactions = []);
  $n.call(n, t) || n.push(t);
}
function Ur(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = xa.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (pe === null || !$n.call(pe, t))) {
    var s = (
      /** @type {Derived} */
      t
    );
    (s.f & 512) !== 0 && (s.f ^= 512, je == null || je.delete(s)), s.v !== Me && ur(s), ro(s), es(s);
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
    ct(e, 1024);
    var n = j;
    j = e;
    try {
      (t & 16777232) !== 0 ? yo(e) : Wi(e), yl(e);
      var r = kl(e);
      e.teardown = typeof r == "function" ? r : null, e.wv = Xn;
      var i;
      Qs && Wa && (e.f & 2048) !== 0 && e.edges;
    } finally {
      j = n;
    }
  }
}
function o(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1, i = null;
  if (V !== null && !dt) {
    var s = j !== null && (j.f & 16384) !== 0;
    if (!s && (Rt === null || !Rt.has(e))) {
      r = n && (e.f & 512) === 0 && (V.f & 512) !== 0;
      var l = V.deps;
      if ((V.f & 2097152) !== 0)
        e.rv < vn && (e.rv = vn, pe === null && l !== null && l[Ge] === e ? Ge++ : pe === null ? pe = [e] : pe.push(e));
      else {
        i = V;
        var a = V.edges;
        (a === null || !$n.call(a, e)) && (V.edges = a === null ? [e] : [...a, e]), $l(e, V);
      }
    }
  }
  if (St) {
    var f = Ll(e);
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
        x === null ? Jn(c) : u = Ir(c);
      } finally {
        bo();
      }
    } else x === null ? Jn(c) : u = Ir(c);
    if (u !== void 0 && (c.f & 512) === 0 && V !== null && !dt && (V.f & 2097152) !== 0) {
      var _ = (en ?? (en = /* @__PURE__ */ new Map())).get(c);
      en.set(c, _ === void 0 || _ === u.wv ? u.wv : -1);
    }
    r && !d && (ol(c), Bl(c));
  } else x !== null && (u = x.get(e));
  if (i !== null && No(i, e, u === void 0 ? e.wv : u.wv), u !== void 0 && u !== e) {
    if (u.e) throw u.v;
    return u.v;
  }
  if ((e.f & 8388608) !== 0)
    throw e.v;
  return e.v;
}
function No(e, t, n) {
  var r = Dl(e), i = r.deps;
  r.dv !== null && (i === null || !$n.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function Bl(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      $l(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (ol(
        /** @type {Derived} */
        t
      ), Bl(
        /** @type {Derived} */
        t
      ));
}
function Ll(e) {
  var t = e.wv > Zr || z == null ? void 0 : z.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var n = (
    /** @type {Derived} */
    e
  ), r = (z ?? $r()).derived_cache, i = r.get(n);
  if (i !== void 0) return i;
  var s = t ?? (x == null ? void 0 : x.get(n)), l = s === void 0 ? (n.f & 67108864) !== 0 : s.assigned, a = s === void 0 && !l ? n.dv : null, f = n.deps ?? [], u = l || a !== null, c = (a == null ? void 0 : a.length) ?? f.length;
  s ?? (s = {
    v: n.v,
    wv: n.wv,
    e: (n.f & 8388608) !== 0,
    assigned: (n.f & 67108864) !== 0
  });
  for (var d = 0; u && d < c; d++) {
    var _ = Ml(f[d]);
    u = a === null ? _ <= s.wv : _ === a[d];
  }
  return u ? i = s : (Jr(n), i = Tl, s.wv < i.wv && !s.e && !i.e && n.equals.call(s, i.v) && (i.wv = s.wv)), r.set(n, i), i;
}
function Ml(e) {
  return (Ll(e) ?? (x == null ? void 0 : x.get(e)) ?? e).wv;
}
function Ul(e) {
  var t = dt;
  try {
    return dt = !0, e();
  } finally {
    dt = t;
  }
}
function ui(e) {
  return ((x == null ? void 0 : x.get(e)) ?? e).v;
}
function ws(e) {
  var t = St && e.wv <= Zr ? z == null ? void 0 : z.reverted_values.get(e) : void 0;
  return (t ?? (x == null ? void 0 : x.get(e)) ?? e).v;
}
function Cn(e) {
  if (typeof e != "object" || e === null || wr in e || Hs in e)
    return e;
  const t = tl(e);
  if (t !== Ia && t !== Oa)
    return e;
  var n = /* @__PURE__ */ new Map(), r = el(e), i = /* @__PURE__ */ $e(0), s = _n, l = (f) => {
    if (_n === s)
      return f();
    var u = V, c = _n;
    tn(null), ys(s);
    var d = f();
    return tn(u), ys(c), d;
  };
  r && n.set("length", /* @__PURE__ */ $e(
    /** @type {any[]} */
    e.length
  ));
  var a = (f, u) => l(() => {
    var c = u != null && u.writable ? u.value : Me, d = /* @__PURE__ */ $e(c);
    try {
      d.v = Cn(c);
    } catch {
    }
    return d;
  });
  return new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(f, u, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && ja(), Rr(i);
        var d = n.get(u);
        return d === void 0 ? l(() => {
          var _ = /* @__PURE__ */ $e(c.value);
          return n.set(u, _), _;
        }) : jt(d, c.value, !0), !0;
      },
      deleteProperty(f, u) {
        Rr(i);
        var c = n.get(u);
        return c === void 0 && u in f && (c = a(u, Ht(f, u)), n.set(u, c)), c !== void 0 && (jt(c, Me), ps(i)), !0;
      },
      get(f, u, c) {
        var y;
        if (u === wr)
          return e;
        var d = n.get(u), _ = u in f;
        if (d === void 0 && (!_ || (y = Ht(f, u)) != null && y.writable) && (d = l(() => {
          var w = Cn(_ ? f[u] : Me), p = /* @__PURE__ */ $e(w);
          return p;
        }), n.set(u, d)), d !== void 0) {
          var E = o(d);
          return E === Me ? void 0 : E;
        }
        return Reflect.get(f, u, c);
      },
      getOwnPropertyDescriptor(f, u) {
        var E;
        (E = this.has) == null || E.call(this, f, u);
        var c = Reflect.getOwnPropertyDescriptor(f, u), d = n.get(u);
        if (d !== void 0) {
          var _ = o(d);
          if (_ === Me)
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
            var y = d ? Cn(f[u]) : Me, w = /* @__PURE__ */ $e(y);
            return w;
          }), n.set(u, c));
          var _ = o(c);
          return _ !== Me;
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
            var w = n.get(y + "");
            w === void 0 && y in f && (w = a(y + "", Ht(f, y)), n.set(y + "", w)), w !== void 0 && jt(w, Me);
          }
        var p = Ht(f, u);
        if (_ === void 0)
          (!E || p != null && p.writable) && (_ = a(u, p), jt(_, Cn(c)), n.set(u, _));
        else {
          E = ui(_) !== Me;
          var R = l(() => Cn(c));
          jt(_, R);
        }
        if (p != null && p.set && p.set.call(d, c), !E) {
          if (r && typeof u == "string") {
            var v = (
              /** @type {Source<number>} */
              n.get("length")
            ), S = Number(u);
            Number.isInteger(S) && S >= ui(v) && jt(v, S + 1);
          }
          ps(i);
        }
        return !0;
      },
      ownKeys(f) {
        o(i);
        var u = Reflect.ownKeys(f).filter((_) => {
          var E = n.get(_);
          return E === void 0 || ws(E) !== Me;
        });
        for (var [c, d] of n)
          ws(d) !== Me && !(c in f) && u.push(c);
        return u;
      },
      setPrototypeOf() {
        Ga();
      }
    }
  );
}
var Cs, Pl = nl, ql = nl;
function ko() {
  if (Cs === void 0) {
    Cs = window;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Pl = Ht(t, "firstChild").get, ql = Ht(t, "nextSibling").get, vs(e) && (e[mi] = void 0, e[Cr] = null, e[bi] = void 0, e.__e = void 0), vs(n) && (n[zn] = void 0);
  }
}
function xo(e) {
  return document.createTextNode(e);
}
function er() {
  return document.createTextNode("");
}
function Fn() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Te(e) {
  return (
    /** @type {TemplateNode | null} */
    Pl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Dt(e) {
  return (
    /** @type {TemplateNode | null} */
    ql.call(e)
  );
}
function X(e, t) {
  if (!k)
    return /* @__PURE__ */ Te(e);
  var n = /* @__PURE__ */ Te(U);
  if (n === null)
    n = /** @type {TemplateNode} */
    vt(U, er());
  else if (t && ht(n) !== or) {
    var r = er();
    return At(n, r), Ue(r), r;
  }
  return t && Qr(
    /** @type {Text} */
    n
  ), Ue(n), n;
}
function Et(e, t = !1) {
  if (!k) {
    var n = /* @__PURE__ */ Te(e);
    return Oo(n) && Mt(n) === "" ? /* @__PURE__ */ Dt(n) : n;
  }
  if (t) {
    if (ht(U) !== or) {
      var r = er();
      return U && At(U, r), Ue(r), r;
    }
    Qr(
      /** @type {Text} */
      U
    );
  }
  return U;
}
function Oe(e, t = !1) {
  if (!k)
    return /* @__PURE__ */ Te(e);
  var n = X(e, t);
  return $(e), n;
}
function se(e, t = 1, n = !1) {
  let r = k ? U : e;
  for (var i; t--; )
    i = r, r = /** @type {TemplateNode} */
    /* @__PURE__ */ Dt(r);
  if (!k)
    return r;
  if (n) {
    if (ht(r) !== or) {
      var s = er();
      return r === null ? i && $o(i, s) : At(r, s), Ue(s), s;
    }
    Qr(
      /** @type {Text} */
      r
    );
  }
  return Ue(r), r;
}
function Yl(e) {
  e.textContent = "";
}
function zl() {
  if (Qe === null) return !1;
  var e = (
    /** @type {Effect} */
    j.f
  );
  return (e & 32768) !== 0;
}
function cr(e, t, n) {
  return t == null || t === Zs ? (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    n ? document.createElement(e, { is: n }) : document.createElement(e)
  ) : (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e)
  );
}
function tr() {
  return document.createDocumentFragment();
}
function Fo(e = "") {
  return document.createComment(e);
}
function Io(e, t, n = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Qr(e) {
  if (
    /** @type {string} */
    e.nodeValue.length < 65536
  )
    return;
  let t = e.nextSibling;
  for (; t !== null && ht(t) === or; )
    t.remove(), e.nodeValue += /** @type {string} */
    t.nodeValue, t = e.nextSibling;
}
function Oo(e) {
  return e instanceof Comment;
}
function ht(e) {
  if (e != null)
    return e.nodeType;
}
function ts(e) {
  return e.nodeName;
}
function nr(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function Vl(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function vt(e, t) {
  return e.appendChild(t);
}
function At(e, t) {
  e.before(t);
}
function $o(e, t) {
  e.after(t);
}
function ns(e) {
  e.remove();
}
function Bo(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function Lo(e, t) {
  e.textContent = t;
}
function Mo(e, t) {
  e.nodeValue = t;
}
function Mt(e) {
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
function jl(e, t) {
  return document.importNode(e, t);
}
function Uo(e, t, n, r) {
  e.style.setProperty(t, n, r);
}
function Po(e, t) {
  e.style.removeProperty(t);
}
function qo(e, t) {
  e.style.cssText = t;
}
function Yo(e, t, n) {
  e.classList.toggle(t, n);
}
ko();
const zo = "5";
var js;
typeof window < "u" && ((js = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (js.v = /* @__PURE__ */ new Set())).add(zo);
const Vo = ["touchstart", "touchmove"];
function jo(e) {
  return Vo.includes(e);
}
const Er = Symbol("events"), ci = Symbol("propagation stopped at"), Go = /* @__PURE__ */ new Set(), Rs = /* @__PURE__ */ new Set(), yr = /* @__PURE__ */ new Map();
function Ho(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if (!t.has(s)) {
        t.add(s);
        var l = jo(s);
        for (const u of [e, document]) {
          var a = yr.get(u);
          a === void 0 && (a = /* @__PURE__ */ new Map(), yr.set(u, a));
          var f = a.get(s);
          f === void 0 ? (u.addEventListener(s, Ts, { passive: l }), a.set(s, 1)) : a.set(s, f + 1);
        }
      }
    }
  };
  return n(jr(Go)), Rs.add(n), () => {
    for (var r of t)
      for (const l of [e, document]) {
        var i = (
          /** @type {Map<string, number>} */
          yr.get(l)
        ), s = (
          /** @type {number} */
          i.get(r)
        );
        --s == 0 ? (l.removeEventListener(r, Ts), i.delete(r), i.size === 0 && yr.delete(l)) : i.set(r, s);
      }
    Rs.delete(n);
  };
}
let di = null, vi = !1;
function Ts(e) {
  var p, R;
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
      Wn(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || r;
        }
      });
      var d = V, _ = j;
      tn(null), xn(null);
      try {
        for (var E, y = []; l !== null && l !== t; ) {
          try {
            var w = (R = l[Er]) == null ? void 0 : R[i];
            w != null && (!/** @type {any} */
            l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === l) && w.call(l, e);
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
        l = null, e[Er] = t, delete e.currentTarget, tn(d), xn(_);
      }
    }
  }
}
var Gs;
const hi = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  ((Gs = globalThis == null ? void 0 : globalThis.window) == null ? void 0 : Gs.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Ko(e) {
  return (
    /** @type {string} */
    (hi == null ? void 0 : hi.createHTML(e)) ?? e
  );
}
function Gl(e) {
  var t = cr("template");
  return Oi(t, Ko(e.replaceAll("<!>", "<!---->"))), t.content;
}
function ze(e, t) {
  var n = (
    /** @type {Effect} */
    j
  );
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function Y(e, t) {
  var n = (t & Ws) !== 0, r, i = !e.startsWith("<!>");
  return () => {
    if (k)
      return ze(U, null), U;
    r === void 0 && (r = Gl(i ? e : "<!>" + e), n || (r = /** @type {TemplateNode} */
    /* @__PURE__ */ Te(r)));
    var s = (
      /** @type {TemplateNode} */
      jl(r, !0)
    );
    if (n) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Te(s)
      ), a = (
        /** @type {TemplateNode} */
        nr(s)
      );
      ze(l, a);
    } else
      ze(s, s);
    return s;
  };
}
// @__NO_SIDE_EFFECTS__
function Wo(e, t, n = "svg") {
  var r = !e.startsWith("<!>"), i = (t & Ws) !== 0, s = `<${n}>${r ? e : "<!>" + e}</${n}>`, l;
  return () => {
    if (k)
      return ze(U, null), U;
    if (!l) {
      var a = (
        /** @type {DocumentFragment} */
        Gl(s)
      ), f = (
        /** @type {Element} */
        /* @__PURE__ */ Te(a)
      );
      if (i)
        for (l = tr(); /* @__PURE__ */ Te(f); )
          vt(
            l,
            /** @type {TemplateNode} */
            /* @__PURE__ */ Te(f)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Te(f);
    }
    var u = (
      /** @type {TemplateNode} */
      jl(l, !0)
    );
    if (i) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Te(u)
      ), d = (
        /** @type {TemplateNode} */
        nr(u)
      );
      ze(c, d);
    } else
      ze(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function is(e, t) {
  return /* @__PURE__ */ Wo(e, t, "svg");
}
function pi(e = "") {
  if (!k) {
    var t = xo(e + "");
    return ze(t, t), t;
  }
  var n = U;
  return ht(n) !== or ? (At(n, n = er()), Ue(n)) : Qr(
    /** @type {Text} */
    n
  ), ze(n, n), n;
}
function cn() {
  if (k)
    return ze(U, null), U;
  var e = tr(), t = Fo(""), n = Fn();
  return vt(e, t), vt(e, n), ze(t, n), e;
}
function b(e, t) {
  if (k) {
    var n = (
      /** @type {Effect & { nodes: EffectNodes }} */
      j
    );
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = U), gn();
    return;
  }
  e !== null && At(
    e,
    /** @type {Node} */
    t
  );
}
var Jo = 589824, It, zr, Xt, Tn, mt, An, Sn, hn, Dn, Yi, Nn, Ae, Hl, Kl, Wl, $i, Zo, Bi, Jl, Qo;
class Xo {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, n, r, i) {
    P(this, Ae);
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
    P(this, It);
    /** @type {TemplateNode | null} */
    P(this, zr, k ? U : null);
    /** @type {BoundaryProps} */
    P(this, Xt);
    /** @type {((anchor: Node) => void)} */
    P(this, Tn);
    /** @type {Effect} */
    P(this, mt);
    /** @type {Effect | null} */
    P(this, An, null);
    /** @type {Effect | null} */
    P(this, Sn, null);
    /** @type {Effect | null} */
    P(this, hn, null);
    /** @type {DocumentFragment | null} */
    P(this, Dn, null);
    /**
     * The number of pending async deriveds/expressions. Public so that `pending()` can
     * create the `effect_pending` source with the current count
     */
    H(this, "local_pending_count", 0);
    P(this, Yi, !1);
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    P(this, Nn, []);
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
    Ce(this, It, t), Ce(this, Xt, n), Ce(this, Tn, (l) => {
      var a = (
        /** @type {Effect} */
        j
      );
      a.b = this, a.f |= 128, r(l);
    }), this.parent = /** @type {Effect} */
    j.b, this.transform_error = i ?? ((s = this.parent) == null ? void 0 : s.transform_error) ?? ((l) => l), Ce(this, mt, Xr(() => {
      if (k) {
        const l = Vi(
          /** @type {TemplateNode} */
          h(this, zr)
        );
        if (gn(), l.startsWith(wi)) {
          const f = JSON.parse(l.slice(wi.length));
          N(this, Ae, Kl).call(this, f);
        } else
          N(this, Ae, Hl).call(this);
      } else
        N(this, Ae, Bi).call(this);
    }, Jo)), k && Ce(this, It, U);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    h(this, Nn).push(t);
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    return t.is_boundary_ready(
      /** @type {Effect} */
      h(this, An)
    );
  }
  reveal() {
    if (this.is_pending = !1, h(this, Sn) && kn(h(this, Sn), () => {
      Ce(this, Sn, null);
    }), h(this, Dn))
      try {
        At(h(this, It), h(this, Dn)), Ce(this, Dn, null);
      } finally {
      }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(t) {
    for (const n of h(this, Nn))
      ct(n, 2048), t.push(n);
    h(this, Nn).length = 0;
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
It = new WeakMap(), zr = new WeakMap(), Xt = new WeakMap(), Tn = new WeakMap(), mt = new WeakMap(), An = new WeakMap(), Sn = new WeakMap(), hn = new WeakMap(), Dn = new WeakMap(), Yi = new WeakMap(), Nn = new WeakMap(), Ae = new WeakSet(), Hl = function() {
  var t = k;
  try {
    Ce(this, An, Qt(() => h(this, Tn).call(this, h(this, It))));
  } catch (n) {
    t && Ct(!0), this.error(n);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
Kl = function(t) {
  const n = h(this, Xt).failed, { reset: r, invoke_onerror: i } = N(this, Ae, Wl).call(this, t);
  Ki(i), n && Ce(this, hn, Qt(() => {
    n(
      h(this, It),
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
Wl = function(t) {
  var n = !1, r = !1;
  const i = () => {
    if (!N(this, Ae, $i).call(this)) {
      if (n) {
        ka();
        return;
      }
      n = !0, r && Ka(), h(this, hn) !== null && kn(h(this, hn), () => {
        Ce(this, hn, null);
      }), N(this, Ae, Jl).call(this, () => {
        N(this, Ae, Bi).call(this);
      });
    }
  };
  return { reset: i, invoke_onerror: () => {
    var l, a;
    if (!N(this, Ae, $i).call(this))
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
    this.local_pending_count = 0, Ce(this, An, Qt(() => {
      h(this, Tn).call(this, h(this, It));
    }));
    const r = ji ? h(this, Xt).pending : void 0;
    var t = Lt.ensure(), n;
    r && this.is_ready(t);
  } catch (r) {
    this.error(r);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
Jl = function(t) {
  var n = j, r = V, i = Ye;
  xn(h(this, mt)), tn(h(this, mt)), Fr(h(this, mt).ctx);
  try {
    return Lt.ensure(), t();
  } finally {
    xn(n), tn(r), Fr(i);
  }
}, /**
 * @param {unknown} error
 */
Qo = function(t) {
};
function Re(e, t) {
  var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
  n !== /** @type {any} */
  (e[zn] ?? (e[zn] = Mt(e))) && (e[zn] = n, Mo(e, `${n}`));
}
function Xl(e, t) {
  return Zl(e, t);
}
function ef(e, t) {
  t.intro = t.intro ?? !1;
  const n = t.target, r = k, i = U;
  try {
    for (var s = /* @__PURE__ */ Te(n); s && (ht(s) !== On || Mt(s) !== Js); )
      s = /* @__PURE__ */ Dt(s);
    if (!s)
      throw Bt;
    Ct(!0), Ue(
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
    return l !== Bt && console.warn("Failed to hydrate: ", l), t.recover === !1 && Va(), Yl(n), Ct(!1), Xl(e, t);
  } finally {
    Ct(r), Ue(i);
  }
}
function Zl(e, t) {
  return tf(e, t);
}
function tf(e, { target: t, anchor: n, props: r = {}, events: i, context: s, intro: l = !0, transformError: a, renderer: f }) {
  var u = void 0, c = Eo(() => {
    var d = n ?? /** @type {Text} */
    vt(
      /** @type {Node} */
      t,
      Fn()
    );
    new Xo(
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
          Ye
        );
        if (s && (y.c = s), i && (r.$$events = i), k && ze(
          /** @type {TemplateNode} */
          E,
          null
        ), u = e(E, r) || Hi(), k && (j.nodes.end = U, U === null || ht(U) !== On || Mt(U) !== zi))
          throw fr(), Bt;
        Kr();
      },
      a
    );
    var _ = f ? null : Ho(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (_ == null || _(), d !== n) {
        var E = Vl(
          /** @type {Node} */
          d
        );
        E && Bo(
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
function nf(e, t) {
  const n = Li.get(e);
  return n ? (Li.delete(e), n(t)) : Promise.resolve();
}
var bt, wt, ut, pn, sr, Vr, lr, ar;
class Ql {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, n = !0) {
    /** @type {TemplateNode} */
    H(this, "anchor");
    /** @type {Map<Batch, Key>} */
    P(this, bt, /* @__PURE__ */ new Map());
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
    P(this, wt, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    P(this, ut, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    P(this, pn, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    P(this, sr, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    P(this, Vr, null);
    /**
     * @param {Batch} batch
     */
    P(this, lr, (t) => {
      if (h(this, bt).has(t))
        try {
          var n = (
            /** @type {Key} */
            h(this, bt).get(t)
          ), r = h(this, wt).get(n);
          if (r)
            Lr(r), h(this, pn).delete(n);
          else {
            var i = h(this, ut).get(n);
            i && (Lr(i.effect), h(this, wt).set(n, i.effect), h(this, ut).delete(n), ns(
              /** @type {ChildNode} */
              nr(i.fragment)
            ), At(this.anchor, i.fragment), r = i.effect, r.f &= -33554433);
          }
          h(this, ar).call(this, t);
          for (const [s, l] of h(this, wt)) {
            if (s === n || h(this, pn).has(s)) continue;
            const a = () => {
              if (Array.from(h(this, bt).values()).includes(s)) {
                var u = tr();
                Rl(l, u), vt(u, Fn()), h(this, ut).set(s, { effect: l, fragment: u });
              } else
                et(l);
              h(this, pn).delete(s), h(this, wt).delete(s);
            };
            h(this, sr) || !r ? (h(this, pn).add(s), kn(l, a, !1)) : a();
          }
        } finally {
        }
    });
    /**
     * @param {Batch} batch
     */
    P(this, ar, (t) => {
      for (const r of h(this, bt).keys())
        (r === t || !r.linked) && h(this, bt).delete(r);
      const n = Array.from(h(this, bt).values());
      for (const [r, i] of h(this, ut))
        n.includes(r) || (et(i.effect), h(this, ut).delete(r));
    });
    this.anchor = t, Ce(this, sr, n), Ce(this, Vr, al);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, n) {
    var r = (
      /** @type {Batch} */
      te
    ), i = zl();
    if (n && !h(this, wt).has(t) && !h(this, ut).has(t))
      if (i) {
        var s = tr(), l = Fn();
        vt(s, l);
        var a = Qt(() => n(l));
        a.f |= 33554432, r.unskip_new_effect(a), h(this, ut).set(t, { effect: a, fragment: s });
      } else
        h(this, wt).set(
          t,
          Qt(() => n(this.anchor))
        );
    if (h(this, bt).set(r, t), i) {
      for (const [f, u] of h(this, wt))
        f === t ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [f, u] of h(this, ut))
        f === t ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      r.oncommit(h(this, lr)), r.ondiscard(h(this, ar));
    } else
      k && (this.anchor = U), h(this, lr).call(this, r);
  }
}
bt = new WeakMap(), wt = new WeakMap(), ut = new WeakMap(), pn = new WeakMap(), sr = new WeakMap(), Vr = new WeakMap(), lr = new WeakMap(), ar = new WeakMap();
function rf(e, t, ...n) {
  var r = new Ql(e);
  Xr(() => {
    const i = t() ?? null;
    r.ensure(i, i && ((s) => i(s, ...n)));
  }, 65536);
}
function ie(e, t, n = !1) {
  var r;
  k && (r = U, gn());
  var i = new Ql(e), s = n ? 65536 : 0;
  function l(a, f) {
    if (k) {
      var u = Vi(
        /** @type {TemplateNode} */
        r
      );
      if (a !== parseInt(u.substring(1))) {
        var c = Ci();
        Ue(c), i.anchor = c, Ct(!1), i.ensure(a, f), Ct(!0);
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
const As = [...` 	
\r\f \v\uFEFF`];
function sf(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (n) {
    for (var i of Object.keys(n))
      if (n[i])
        r = r ? r + " " + i : i;
      else if (r.length)
        for (var s = i.length, l = 0; (l = r.indexOf(i, l)) >= 0; ) {
          var a = l + s;
          (l === 0 || As.includes(r[l - 1])) && (a === r.length || As.includes(r[a])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(a + 1) : l = a;
        }
  }
  return r === "" ? null : r;
}
function Ss(e, t = !1) {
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
function lf(e, t) {
  if (t) {
    var n = "", r, i;
    if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
      e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
      var s = !1, l = 0, a = !1, f = [];
      r && f.push(...Object.keys(r).map(_i)), i && f.push(...Object.keys(i).map(_i));
      var u = 0, c = -1;
      const w = e.length;
      for (var d = 0; d < w; d++) {
        var _ = e[d];
        if (a ? _ === "/" && e[d - 1] === "*" && (a = !1) : s ? s === _ && (s = !1) : _ === "/" && e[d + 1] === "*" ? a = !0 : _ === '"' || _ === "'" ? s = _ : _ === "(" ? l++ : _ === ")" && l--, !a && s === !1 && l === 0) {
          if (_ === ":" && c === -1)
            c = d;
          else if (_ === ";" || d === w - 1) {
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
    return r && (n += Ss(r)), i && (n += Ss(i, !0)), n = n.trim(), n === "" ? null : n;
  }
  return e == null ? null : String(e);
}
function it(e, t) {
  return t;
}
function af(e, t, n) {
  for (var r = [], i = t.length, s, l = 0; l < i; l++) {
    let c = t[l];
    kn(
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
        Vl(f)
      );
      Yl(u), vt(u, f), e.items.clear();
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
function ea(e) {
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
  for (var r = e.pending.size > 0 ? ea(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (r != null && r.has(s)) {
      s.f |= 33554432;
      const l = tr();
      Rl(s, l), s !== e.effect.last && (at(e, s.prev, s.next), at(e, e.effect.last, s), at(e, s, null));
    } else
      et(t[i], n);
  }
}
function of(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups)
      if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var Ds = /* @__PURE__ */ new WeakMap(), Ns = {};
function ks() {
  var e = Ds.get(Ns);
  if (e) return e;
  var t = Fn();
  return Ds.set(Ns, t), t;
}
function st(e, t, n, r, i, s = null) {
  var l = e, a = /* @__PURE__ */ new Map(), f = (t & Ks) !== 0;
  if (f) {
    var u = (
      /** @type {Element} */
      e
    );
    l = k ? Ue(/* @__PURE__ */ Te(u)) : (
      /** @type {Text} */
      vt(u, Fn())
    );
  }
  k && gn();
  var c = null, d = /* @__PURE__ */ to(() => {
    var S = n();
    return (
      /** @type {V[]} */
      el(S) ? S : S == null ? [] : jr(S)
    );
  }), _ = /* @__PURE__ */ new Map(), E = !0;
  function y(S) {
    if ((v.effect.f & 16384) === 0) {
      try {
        v.pending.delete(S);
        var D = o(d);
        v.fallback = c, ff(v, D, l, t, r), c !== null && (D.length === 0 ? (c.f & 33554432) === 0 ? Lr(c) : (c.f ^= 33554432, Gn(c, null, l)) : kn(c, () => {
          c = null;
        }));
      } finally {
      }
      p();
    }
  }
  function w(S) {
    v.pending.delete(S), (v.effect.f & 16384) === 0 && p();
  }
  function p() {
    for (var S, D = v.effect.last; D !== null; ) {
      var K = D.prev;
      if ((D.f & 32) !== 0 && D !== c) {
        if ((D.f & 33554432) === 0) break;
        S ?? (S = ea(v)), !S.has(D) && !of(v, D) && et(D);
      }
      D = K;
    }
  }
  var R = Xr(() => {
    var S = (
      /** @type {V[]} */
      o(d)
    ), D = S.length;
    let K = !1;
    if (k) {
      var T = Vi(l) === Xs;
      T !== (D === 0) && (l = Ci(), Ue(l), Ct(!1), K = !0);
    }
    for (var ve = /* @__PURE__ */ new Set(), Z = (
      /** @type {Batch} */
      te
    ), Le = zl(), m = 0; m < D; m += 1) {
      k && ht(U) === On && Mt(U) === zi && (l = /** @type {Comment} */
      U, K = !0, Ct(!1));
      var O = S[m], le = r(O, m), ne = E ? null : a.get(le);
      ne ? (ne.v && Ri(ne.v, O), ne.i && Ri(ne.i, m), Le && Z.unskip_effect(ne.e)) : (ne = uf(
        a,
        E ? l : ks(),
        O,
        le,
        m,
        i,
        t,
        n
      ), E || (ne.e.f |= 33554432, Le && Z.unskip_new_effect(ne.e)), a.set(le, ne)), ve.add(le);
    }
    if (D === 0 && s && !c && (E ? c = Qt(() => s(l)) : (c = Qt(() => s(ks())), c.f |= 33554432, Le && Z.unskip_new_effect(c))), Le && c !== null && (D === 0 ? Z.unskip_effect(c) : Z.skip_effect(c)), D > ve.size && Ua(), k && D > 0 && Ue(Ci()), !E)
      if (_.set(Z, ve), Le) {
        for (const [Se, ke] of a)
          ve.has(Se) || Z.skip_effect(ke.e);
        Z.oncommit(y), Z.ondiscard(w);
      } else
        y(Z);
    K && Ct(!0), o(d);
  }), v = { effect: R, flags: t, items: a, pending: _, outrogroups: null, fallback: c };
  E = !1, k && (l = U);
}
function Pn(e) {
  for (; e !== null && (e.f & 32) === 0; )
    e = e.next;
  return e;
}
function ff(e, t, n, r, i) {
  var O, le, ne, Se, ke, pt, Ee, xe, tt, He;
  var s = (r & Ta) !== 0, l = t.length, a = e.items, f = Pn(e.effect.first), u, c = null, d, _ = [], E = [], y, w, p, R;
  if (s)
    for (R = 0; R < l; R += 1)
      y = t[R], w = i(y, R), p = /** @type {EachItem} */
      a.get(w).e, (p.f & 33554432) === 0 && ((le = (O = p.nodes) == null ? void 0 : O.a) == null || le.measure(), (d ?? (d = /* @__PURE__ */ new Set())).add(p));
  for (R = 0; R < l; R += 1) {
    if (y = t[R], w = i(y, R), p = /** @type {EachItem} */
    a.get(w).e, e.outrogroups !== null)
      for (const re of e.outrogroups)
        re.pending.delete(p), re.done.delete(p);
    if ((p.f & 8192) !== 0 && (Lr(p), s && ((Se = (ne = p.nodes) == null ? void 0 : ne.a) == null || Se.unfix(), (d ?? (d = /* @__PURE__ */ new Set())).delete(p))), (p.f & 33554432) !== 0)
      if (p.f ^= 33554432, p === f)
        Gn(p, null, n);
      else {
        var v = c ? c.next : f;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), at(e, c, p), at(e, p, v), Gn(p, v, n), c = p, _ = [], E = [], f = Pn(c.next);
        continue;
      }
    if (p !== f) {
      if (u !== void 0 && u.has(p)) {
        if (_.length < E.length) {
          var S = E[0], D;
          c = S.prev;
          var K = _[0], T = _[_.length - 1];
          for (D = 0; D < _.length; D += 1)
            Gn(_[D], S, n);
          for (D = 0; D < E.length; D += 1)
            u.delete(E[D]);
          at(e, K.prev, T.next), at(e, c, K), at(e, T, S), f = S, c = T, R -= 1, _ = [], E = [];
        } else
          u.delete(p), Gn(p, f, n), at(e, p.prev, p.next), at(e, p, c === null ? e.effect.first : c.next), at(e, c, p), c = p;
        continue;
      }
      for (_ = [], E = []; f !== null && f !== p; )
        (u ?? (u = /* @__PURE__ */ new Set())).add(f), E.push(f), f = Pn(f.next);
      if (f === null)
        continue;
    }
    (p.f & 33554432) === 0 && _.push(p), c = p, f = Pn(p.next);
  }
  if (e.outrogroups !== null) {
    for (const re of e.outrogroups)
      re.pending.size === 0 && (Mi(e, jr(re.done)), (ke = e.outrogroups) == null || ke.delete(re));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (f !== null || u !== void 0) {
    var ve = [];
    if (u !== void 0)
      for (p of u)
        (p.f & 8192) === 0 && ve.push(p);
    for (; f !== null; )
      (f.f & 8192) === 0 && f !== e.fallback && ve.push(f), f = Pn(f.next);
    var Z = ve.length;
    if (Z > 0) {
      var Le = (r & Ks) !== 0 && l === 0 ? n : null;
      if (s) {
        for (R = 0; R < Z; R += 1) {
          var m = (pt = ve[R].nodes) == null ? void 0 : pt.a;
          m == null || m.measure(), m == null || m.capture_size();
        }
        for (R = 0; R < Z; R += 1) (xe = (Ee = ve[R].nodes) == null ? void 0 : Ee.a) == null || xe.set_position();
        for (R = 0; R < Z; R += 1) (He = (tt = ve[R].nodes) == null ? void 0 : tt.a) == null || He.set_transform();
      }
      af(e, ve, Le);
    }
  }
  s && Ki(() => {
    var re, we;
    if (d !== void 0)
      for (p of d)
        (we = (re = p.nodes) == null ? void 0 : re.a) == null || we.apply();
  });
}
function uf(e, t, n, r, i, s, l, a) {
  var f = (l & Ca) !== 0 ? (l & Aa) === 0 ? /* @__PURE__ */ fl(n, !1, !1) : Or(n) : null, u = (l & Ra) !== 0 ? Or(i) : null;
  return {
    v: f,
    i: u,
    e: Qt(() => (s(t, f ?? n, u ?? i, a), () => {
      e.delete(r);
    }))
  };
}
function Gn(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : n; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Dt(r)
      );
      if (At(s, r), r === i)
        return;
      r = l;
    }
}
function at(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function mr(e, t, n = !1, r = !1, i = !1, s = !1, l) {
  var a = e, f = "";
  if (n) {
    var u = (
      /** @type {Element} */
      e
    );
    k && (a = Ue(/* @__PURE__ */ Te(u)));
  }
  q(() => {
    var c = (
      /** @type {Effect} */
      j
    );
    if (f === (f = t() ?? "")) {
      k && gn();
      return;
    }
    if (n && !k) {
      c.nodes = null, Oi(
        u,
        /** @type {string} */
        f
      ), f !== "" && ze(
        /** @type {TemplateNode} */
        /* @__PURE__ */ Te(u),
        /** @type {TemplateNode} */
        nr(u)
      );
      return;
    }
    if (c.nodes !== null && (ml(
      c.nodes.start,
      /** @type {TemplateNode} */
      c.nodes.end
    ), c.nodes = null), f !== "") {
      if (k) {
        Mt(U);
        for (var d = gn(), _ = d; d !== null && (ht(d) !== On || Mt(d) !== ""); )
          _ = d, d = /* @__PURE__ */ Dt(d);
        if (d === null)
          throw fr(), Bt;
        ze(U, _), a = Ue(d);
        return;
      }
      var E = r ? Sa : i ? Da : void 0, y = (
        /** @type {HTMLTemplateElement | SVGElement | MathMLElement} */
        cr(r ? "svg" : i ? "math" : "template", E)
      );
      Oi(
        y,
        /** @type {any} */
        f
      );
      var w = r || i ? y : (
        /** @type {HTMLTemplateElement} */
        y.content
      );
      if (ze(
        /** @type {TemplateNode} */
        /* @__PURE__ */ Te(w),
        /** @type {TemplateNode} */
        nr(w)
      ), r || i)
        for (; /* @__PURE__ */ Te(w); )
          At(
            a,
            /** @type {TemplateNode} */
            /* @__PURE__ */ Te(w)
          );
      else
        At(a, w);
    }
  });
}
function cf(e, t, n, r, i, s) {
  var f, u;
  if (k && gn(), (f = t.$$host) != null && f.$$shadowRoot) {
    const c = cr("slot");
    b(e, c);
    return;
  }
  var l = (u = t.$$slots) == null ? void 0 : u[n], a = !1;
  l === !0 && (l = t.children, a = !0), l === void 0 || l(e, a ? () => r : r);
}
function ss(e, t) {
  gl(() => {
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
      const l = cr("style");
      l.id = t.hash, Lo(l, t.code), vt(r, l);
    }
  });
}
function lt(e, t, n, r, i, s) {
  var l = (
    /** @type {any} */
    e[mi]
  );
  if (k || l !== n || l === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  Gi) {
    var a = sf(n, r, s);
    (!k || a !== ei(e, "class")) && (a == null ? rs(e, "class") : e.className = a), e[mi] = n;
  } else if (s && i !== s)
    for (var f in s) {
      var u = !!s[f];
      (i == null || u !== !!i[f]) && Yo(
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
    t[i] !== s && (n[i] == null ? Po(
      /** @type {HTMLElement} */
      e,
      i
    ) : Uo(
      /** @type {HTMLElement} */
      e,
      i,
      s,
      r
    ));
  }
}
function $t(e, t, n, r) {
  var i = (
    /** @type {any} */
    e[bi]
  );
  if (k || i !== t || Gi) {
    var s = lf(t, r);
    (!k || s !== ei(e, "style")) && (s == null ? rs(e, "style") : qo(
      /** @type {HTMLElement} */
      e,
      s
    )), e[bi] = t;
  } else r && (Array.isArray(r) ? (gi(e, n == null ? void 0 : n[0], r[0]), gi(e, n == null ? void 0 : n[1], r[1], "important")) : gi(e, n, r));
  return r;
}
const df = Symbol("is custom element"), vf = Symbol("is html"), hf = wa ? "link" : "LINK";
function Ne(e, t, n, r) {
  var i = pf(e);
  if (!(k && (i[t] = ei(e, t), t === "src" || t === "srcset" || t === "href" && ts(e) === hf))) {
    var s = i[t];
    s !== (i[t] = n) && (n == null ? rs(e, t) : typeof n != "string" && _f(e).has(t) ? e[t] = n : k && (typeof n == "number" || typeof n == "boolean") && s === String(n) || Io(e, t, n));
  }
}
function pf(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Cr] ?? (e[Cr] = {
      [df]: ts(e).includes("-"),
      [vf]: e.namespaceURI === Zs
    })
  );
}
var xs = /* @__PURE__ */ new Map();
function _f(e) {
  var t = ei(e, "is"), n = t || ts(e), r = xs.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && xs.set(n, r);
  for (var i, s = e, l = Element.prototype; l !== s; ) {
    i = Fa(s);
    for (var a in i)
      i[a].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      a !== "innerHTML" && a !== "textContent" && a !== "innerText" && r.add(a);
    s = tl(s);
  }
  return r;
}
function Ei(e, t) {
  return e === t || (e == null ? void 0 : e[wr]) === t;
}
function qn(e = Hi(), t, n, r) {
  var i = (
    /** @type {ComponentContext} */
    Ye.r
  ), s = (
    /** @type {Effect} */
    j
  );
  return gl(() => {
    var l, a;
    return El(() => {
      l = a, a = [], Ul(() => {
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
function B(e, t, n, r) {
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
        return ge(c, y), u = !0, i !== void 0 && (i = y), _;
      }
      return St && u || (d.f & 16384) !== 0 ? c.v : o(c);
    })
  );
}
function gf(e) {
  return new Ef(e);
}
var Ot, Ze;
class Ef {
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(t) {
    /** @type {any} */
    P(this, Ot);
    /** @type {Record<string, any>} */
    P(this, Ze);
    var l;
    var n = /* @__PURE__ */ new Map(), r = (a, f) => {
      var u = /* @__PURE__ */ fl(f, !1, !1);
      return n.set(a, u), u;
    };
    const i = new Proxy(
      { ...t.props || {}, $$events: {} },
      {
        get(a, f) {
          return o(n.get(f) ?? r(f, Reflect.get(a, f)));
        },
        has(a, f) {
          return f === ba ? !0 : (o(n.get(f) ?? r(f, Reflect.get(a, f))), Reflect.has(a, f));
        },
        set(a, f, u) {
          return ge(n.get(f) ?? r(f, u), u), Reflect.set(a, f, u);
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
    Ce(this, Ze, t.hydrate ? ef(t.component, s) : Xl(t.component, s)), (!((l = t == null ? void 0 : t.props) != null && l.$$host) || t.sync === !1) && I(), Ce(this, Ot, i.$$events);
    for (const a of Object.keys(h(this, Ze)))
      a === "$set" || a === "$destroy" || a === "$on" || Wn(this, a, {
        get() {
          return h(this, Ze)[a];
        },
        /** @param {any} value */
        set(f) {
          h(this, Ze)[a] = f;
        },
        enumerable: !0
      });
    h(this, Ze).$set = /** @param {Record<string, any>} next */
    (a) => {
      Object.assign(i, a);
    }, h(this, Ze).$destroy = () => {
      nf(h(this, Ze));
    };
  }
  /** @param {Record<string, any>} props */
  $set(t) {
    h(this, Ze).$set(t);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(t, n) {
    h(this, Ot)[t] = h(this, Ot)[t] || [];
    const r = (...i) => n.call(this, ...i);
    return h(this, Ot)[t].push(r), () => {
      h(this, Ot)[t] = h(this, Ot)[t].filter(
        /** @param {any} fn */
        (i) => i !== r
      );
    };
  }
  $destroy() {
    h(this, Ze).$destroy();
  }
}
Ot = new WeakMap(), Ze = new WeakMap();
let ta;
typeof HTMLElement == "function" && (ta = class extends HTMLElement {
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
          const l = cr("slot");
          i !== "default" && (l.name = i), b(s, l);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const n = {}, r = yf(this);
      for (const i of this.$$s)
        i in r && (i === "default" && !this.$$d.children ? (this.$$d.children = t(i), n.default = !0) : n[i] = t(i));
      for (const i of this.attributes) {
        const s = this.$$g_p(i.name);
        s in this.$$d || (this.$$d[s] = Sr(s, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d)
        !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = gf({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: n,
          $$host: this
        }
      }), this.$$me = go(() => {
        El(() => {
          var i;
          this.$$r = !0;
          for (const s of xr(this.$$c)) {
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
    return xr(this.$$p_d).find(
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
function yf(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[
      /** @type {Element} node */
      n.slot || "default"
    ] = !0;
  }), t;
}
function ls(e, t, n, r, i, s) {
  let l = class extends ta {
    constructor() {
      super(e, n, i), this.$$p_d = t;
    }
    static get observedAttributes() {
      return xr(t).map(
        (a) => (t[a].attribute || a).toLowerCase()
      );
    }
  };
  return xr(t).forEach((a) => {
    Wn(l.prototype, a, {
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
    Wn(l.prototype, a, {
      get() {
        var f;
        return (f = this.$$c) == null ? void 0 : f[a];
      }
    });
  }), e.element = /** @type {any} */
  l, l;
}
const mf = "https://static.krcg.org";
function Yn(e) {
  return e.replace(/\/+$/, "");
}
function ti(e) {
  const t = Yn((e == null ? void 0 : e.staticBaseUrl) || mf);
  return {
    staticBaseUrl: t,
    frameBaseUrl: (e == null ? void 0 : e.frameBaseUrl) !== void 0 ? Yn(e.frameBaseUrl) : `${t}/frame`,
    iconBaseUrl: (e == null ? void 0 : e.iconBaseUrl) !== void 0 ? Yn(e.iconBaseUrl) : `${t}/frame/icon`,
    artBaseUrl: (e == null ? void 0 : e.artBaseUrl) !== void 0 ? Yn(e.artBaseUrl) : `${t}/art`,
    svgBaseUrl: (e == null ? void 0 : e.svgBaseUrl) !== void 0 ? Yn(e.svgBaseUrl) : `${t}/svg`,
    cryptBackUrl: (e == null ? void 0 : e.cryptBackUrl) !== void 0 ? e.cryptBackUrl : `${t}/card/cardbackcrypt.webp`,
    libraryBackUrl: (e == null ? void 0 : e.libraryBackUrl) !== void 0 ? e.libraryBackUrl : `${t}/card/cardbacklibrary.webp`,
    vtesJsonUrl: (e == null ? void 0 : e.vtesJsonUrl) !== void 0 ? e.vtesJsonUrl : `${t}/data/v5/vtes.json`
  };
}
const as = ti();
function Nt(e) {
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
}, bf = /* @__PURE__ */ new Set([
  "Avenger",
  "Defender",
  "Innocent",
  "Judge",
  "Martyr",
  "Redeemer",
  "Visionary"
]), na = /* @__PURE__ */ new Set([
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
}, wf = {
  Abomination: "abominations",
  Ahrimane: "ahrimanes",
  "Daughter of Cacophony": "daughtersofcacophony",
  Gargoyle: "gargoyles",
  "Harbinger of Skulls": "harbingersofskulls"
}, Cf = {
  fli: "flight",
  jud: "jus",
  viz: "vin"
}, Rf = {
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
}, Tf = /* @__PURE__ */ new Set([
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
]), Af = {
  caine: "caine",
  cathari: "cathari",
  "death and the soul": "death",
  "power and the inner voice": "power"
};
function ra(e) {
  return !!(e.types.includes("Imbued") || e.kind === "Crypt" && e.clan && bf.has(e.clan));
}
function Sf(e) {
  return na.has(e.toLowerCase());
}
function Df(e) {
  return e.kind !== "Crypt" || ra(e) || e.clan && Tf.has(e.clan) ? !1 : !!(e.clan && Ui[e.clan]);
}
function Nf(e) {
  if (e.kind === "Crypt")
    return ra(e) ? "crypt_imbued" : e.clan && Ui[e.clan] ? Ui[e.clan] : "crypt_generic";
  const t = [...e.types].sort((i, s) => i.localeCompare(s)), n = yi[t.join("+")];
  if (n) return n;
  const r = t[0];
  return r && yi[r] ? yi[r] : "lib_master";
}
function kf(e, t) {
  return `${Nt(t).frameBaseUrl}/${Nf(e)}.webp`;
}
function xf(e, t) {
  const n = Nt(t);
  if (n.artBaseUrl && e.url) {
    const r = e.url.match(/\/card\/([^/?#]+?)\.(?:jpg|jpeg|webp)(?:[?#].*)?$/i);
    if (r)
      return { url: `${n.artBaseUrl}/${r[1]}.webp`, preCropped: !0 };
  }
  return { url: e.url, preCropped: !1 };
}
function Ff(e, t) {
  const n = Nt(t);
  return e ? n.cryptBackUrl : n.libraryBackUrl;
}
function Fs(e, t, n) {
  const r = Nt(n), i = e.toLowerCase(), s = Cf[i] ?? i, l = t && !na.has(s) && s !== "flight" ? "sup" : "inf";
  return `${r.svgBaseUrl}/disc/${l}/${s}.svg`;
}
function If(e, t) {
  const n = Nt(t), r = wf[e] ?? e.toLowerCase().replace(/[^a-z0-9]/g, "");
  return `${n.svgBaseUrl}/clan/${r}.svg`;
}
function Of(e, t) {
  const n = Nt(t), r = Af[e.trim().toLowerCase()];
  return r ? `${n.svgBaseUrl}/path/${r}.svg` : null;
}
function Is(e, t) {
  const n = Nt(t), r = Rf[e];
  return r ? `${n.svgBaseUrl}/icon/${r}.svg` : null;
}
function Os(e, t) {
  return `${Nt(t).svgBaseUrl}/icon/${e}.svg`;
}
function $f(e, t) {
  return `${Nt(t).iconBaseUrl}/${e === "Blood" ? "blood" : "pool"}.webp`;
}
function Bf(e, t) {
  return `${Nt(t).iconBaseUrl}/${e.toLowerCase()}.webp`;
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
const Lf = "krcg_vtes_card_cache", In = "krcg", Mf = 1440 * 60 * 1e3, ni = /* @__PURE__ */ new Map(), Dr = /* @__PURE__ */ new Map();
let dr = null;
function Nr(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function Uf(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [], i = [];
  for (const s of e) {
    t.set(s.id, s);
    const l = Nr(s.printed_name);
    s.suffix && (n.set(Nr(`${s.printed_name} (${s.suffix})`), s), n.set(Nr(`${s.printed_name} ${s.suffix}`), s)), n.has(l) || n.set(l, s), s.kind === "Crypt" ? i.push(s) : r.push(s);
  }
  return r.sort((s, l) => s.printed_name.localeCompare(l.printed_name)), i.sort((s, l) => s.printed_name.localeCompare(l.printed_name)), { byId: t, byName: n, all: e, library: r, crypt: i };
}
function ia(e, t = as.vtesJsonUrl) {
  const n = Uf(e);
  return ni.set(t, n), dr = n, n;
}
function ju() {
  ni.clear(), Dr.clear(), dr = null;
}
function Pi(e) {
  return e ? ni.get(e) ?? null : dr;
}
function os(e, t) {
  const n = t ?? dr;
  if (!(e == null || !n))
    return n.byId.get(e);
}
function sa(e, t) {
  const n = t ?? dr;
  if (!(!e || !n))
    return n.byName.get(Nr(e));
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
  const i = os(e, r);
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
      const t = indexedDB.open(Lf, 1);
      t.onupgradeneeded = () => {
        t.result.objectStoreNames.contains(In) || t.result.createObjectStore(In);
      }, t.onsuccess = () => e(t.result), t.onerror = () => e(null);
    } catch {
      e(null);
    }
  });
}
async function Pf(e) {
  const t = await oa();
  return t ? new Promise((n) => {
    try {
      const i = t.transaction(In, "readonly").objectStore(In).get(e);
      i.onsuccess = () => n(i.result ?? null), i.onerror = () => n(null);
    } catch {
      n(null);
    }
  }) : null;
}
async function qf(e, t) {
  const n = await oa();
  n && await new Promise((r) => {
    try {
      const i = n.transaction(In, "readwrite");
      i.objectStore(In).put({ savedAt: Date.now(), cards: t }, e), i.oncomplete = () => r(), i.onerror = () => r();
    } catch {
      r();
    }
  });
}
function Yf(e) {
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
function zf(e) {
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
    i18n: Yf(e.i18n)
  };
}
async function Vf(e) {
  const t = typeof e == "function" ? { fetch: e } : e ?? {}, n = t.url || as.vtesJsonUrl, r = t.fetch ?? globalThis.fetch, i = t.useCache ?? !0, s = ni.get(n);
  if (s) return s;
  const l = Dr.get(n);
  if (l) return l;
  const a = `v5:${n}`, f = (async () => {
    if (i) {
      const u = await Pf(a);
      if (u && u.cards.length > 3500) {
        const c = ia(u.cards, n);
        return Date.now() - u.savedAt > Mf && $s(n, a, r, i), c;
      }
    }
    return $s(n, a, r, i);
  })();
  Dr.set(n, f);
  try {
    return await f;
  } finally {
    Dr.delete(n);
  }
}
async function $s(e, t, n, r) {
  const i = await n(e);
  if (!i.ok)
    throw new Error(`Failed to fetch KRCG vtes.json (${i.status})`);
  const l = (await i.json()).map(zf), a = ia(l, e);
  return r && qf(t, l), a;
}
const jf = /* @__PURE__ */ new Set([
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
]), Bs = {
  ACTION: "Action",
  "ACTION MODIFIER": "Action Modifier",
  COMBAT: "Combat",
  "POLITICAL ACTION": "Political Action",
  REACTION: "Reaction",
  REFLEX: "Reflex"
}, Gf = /^(Requires |Only usable |Master:|Unique[.,:]|Trifle|Out-of-turn|Do not replace|Play when |Play during |Usable |You may play |Not usable |Gehenna\.|Inquisition\.|Anarch\.|Black Hand\.|Sabbat\.|Camarilla\.|Laibon\.|Independent\.|Red List\.|\+\d+ stealth action\.)/, Hf = /^((?:Camarilla|Sabbat|Anarch|Independent|Laibon)[^:]{0,65}:)(?=\s|$)/, Kf = /^((?:Camarilla|Sabbat|Anarch|Independent|Laibon)[^.]{0,55}\.)(?=\s|$)/, Ls = new RegExp("(?:(?<=^)|(?<=^\\s)|(?<=[.:;]\\s))(\\+\\d+\\s+(?:bleed|strength|stealth|intercept|hand size)\\.(?=\\s|$))|(\\b\\d+\\s+votes?\\.|\\b(?:Red List|Black Hand|Blood cursed|Scarce|Sterile|Infernal|Non-unique|Seraph|Slave|Flight|Merged)\\.?)", "g");
function fa(e) {
  return e.replace(/<([^<>]+)>/g, "$1");
}
function Ms(e, t = !1) {
  const n = [], r = /(\[[A-Za-z0-9 ]{3,20}\]|\(D\)|\u24b9|\([^()]{2,}\))/g;
  let i = 0, s;
  const l = (a) => {
    if (!a) return;
    if (!t) {
      n.push({ kind: "text", text: a });
      return;
    }
    Ls.lastIndex = 0;
    let f = 0, u;
    for (; (u = Ls.exec(a)) !== null; )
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
      else if (Bs[c])
        n.push({ kind: "type", code: Bs[c] });
      else if (jf.has(u)) {
        const _ = f === f.toUpperCase() && f !== u;
        n.push({ kind: "disc", code: u, superior: _ });
      } else
        l(a);
    } else a.startsWith("(") && a.endsWith(")") ? n.push({ kind: "italic", text: a }) : l(a);
    i = s.index + a.length;
  }
  return i < e.length && l(e.slice(i)), n;
}
function Wf(e, t) {
  const n = fa(e).trim();
  if (!n) return [];
  const r = n.split(/\r?\n/).map((s) => s.trim()).filter(Boolean), i = [];
  for (let s = 0; s < r.length; s++) {
    const l = r[s];
    if (t === "Crypt") {
      const u = [];
      let c = l;
      if (s === 0) {
        const d = l.match(Hf) ?? l.match(Kf);
        d && (u.push({ kind: "bold", text: d[1] }), c = l.slice(d[1].length));
      }
      u.push(...Ms(c, !0)), i.push({ style: "normal", tokens: u });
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
    } else (s === 0 && r.length > 1 && !l.startsWith("[") || s === 0 && Gf.test(l)) && (f = "requirement");
    i.push({ style: f, tokens: Ms(l, !1) });
  }
  return i;
}
function Jf(e, t) {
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
const Xf = /^(?:Advanced,\s*)?(Camarilla|Anarch|Independent|Sabbat|Laibon)\b/i, Zf = {
  camarilla: "Camarilla",
  anarch: "Anarch",
  independent: "Independent",
  sabbat: "Sabbat",
  laibon: "Laibon"
};
function Qf(e) {
  if (!e || e.kind !== "Crypt") return null;
  const t = e.text.trim().match(Xf);
  return t ? t[1].toLowerCase() : null;
}
function eu(e) {
  return !e || e === "unknown" ? null : Zf[e.toLowerCase()] ?? e;
}
function Ku(e, t) {
  const n = eu(e);
  return !n || !e || (t == null ? void 0 : t.kind) === "Crypt" && Qf(t) === e.toLowerCase() ? null : n;
}
const Pr = /* @__PURE__ */ new Map(), kr = /* @__PURE__ */ new Map(), tu = "84 84 832 832", nu = "54 54 892 892", Us = "-10 0 1010 1000";
function ru(e, t) {
  const n = e.match(/viewBox="([^"]+)"/i), r = e.indexOf(">", e.search(/<svg\b/i)), i = e.lastIndexOf("</svg>");
  if (r === -1 || i === -1 || i <= r) return null;
  const s = e.slice(r + 1, i).trim(), l = (n == null ? void 0 : n[1]) ?? Us;
  let a = l;
  return l.trim() === Us && (t === "power" ? a = nu : t && (a = tu)), { viewBox: a, inner: s };
}
function ua(e, t) {
  return `${t === "power" ? "P" : t ? "T" : "F"}:${e}`;
}
async function iu(e, t, n = globalThis.fetch) {
  const r = ua(e, t), i = Pr.get(r);
  if (i) return i;
  const s = kr.get(r);
  if (s) return s;
  const l = (async () => {
    try {
      const a = await n(e);
      if (!a.ok) return null;
      const f = await a.text(), u = ru(f, t);
      return u && Pr.set(r, u), u;
    } catch {
      return null;
    } finally {
      kr.delete(r);
    }
  })();
  return kr.set(r, l), l;
}
function su(e, t) {
  return Pr.get(ua(e, t)) ?? null;
}
function Wu() {
  Pr.clear(), kr.clear();
}
var lu = /* @__PURE__ */ Y('<span class="icon-wrap special-type svelte-fkcyoy"><img alt="" class="special-type-img svelte-fkcyoy" draggable="false"/></span>'), au = /* @__PURE__ */ Y('<span class="conv-count svelte-fkcyoy"> </span>'), ou = /* @__PURE__ */ Y('<span class="icon-wrap svelte-fkcyoy"><svg class="icon-svg svelte-fkcyoy" aria-hidden="true"></svg></span>'), fu = /* @__PURE__ */ Y('<span class="conv-count svelte-fkcyoy">C</span>'), uu = /* @__PURE__ */ Y('<span class="conviction-inline svelte-fkcyoy"><!> <!></span>'), cu = /* @__PURE__ */ is('<circle cx="499" cy="496" r="420" fill="#ffffff"></circle>'), du = /* @__PURE__ */ is('<polygon points="500,36 962,498 500,960 38,498" fill="#ffffff"></polygon><g></g>', 1), vu = /* @__PURE__ */ is('<g class="clan-halo-group" style="color: #0b0a0c; stroke: #ffffff; stroke-width: 110; stroke-linejoin: round; stroke-linecap: round; paint-order: stroke fill;"></g>'), hu = /* @__PURE__ */ Y('<span><svg class="icon-svg svelte-fkcyoy" aria-hidden="true"><!><!></svg></span>'), pu = /* @__PURE__ */ Y('<span class="icon-fallback svelte-fkcyoy"> </span>');
const _u = {
  hash: "svelte-fkcyoy",
  code: `.icon-wrap.svelte-fkcyoy {display:inline-flex;align-items:center;justify-content:center;vertical-align:-0.15em;line-height:0;flex-shrink:0;position:relative;}.icon-svg.svelte-fkcyoy {display:block;width:100%;height:100%;overflow:visible;}.special-type.svelte-fkcyoy {filter:drop-shadow(0 1px 2px rgba(0, 0, 0, 0.9));}.special-type-img.svelte-fkcyoy {display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;}.conviction-inline.svelte-fkcyoy {display:inline-flex;align-items:center;gap:0.08em;vertical-align:-0.1em;color:#0b0a0c;}.conv-count.svelte-fkcyoy {font-family:var(--vtes-font-number, var(--font-number, 'Poppins', system-ui, sans-serif));font-weight:800;font-size:0.92em;line-height:1;}.backed-square.svelte-fkcyoy {background:#ffffff;color:#0b0a0c;border-radius:1px;padding:0.05em;}.inline-square.svelte-fkcyoy {background:#ffffff;color:#0b0a0c;}.inline-circle.svelte-fkcyoy {background:#ffffff;color:#0b0a0c;border-radius:50%;}.backed-flight.svelte-fkcyoy {color:#0b0a0c;filter:drop-shadow(0 0 0.7px rgba(11, 10, 12, 0.75));}.backed-flight.svelte-fkcyoy::before {content:'';position:absolute;inset:20% 4%;background:#ffffff;z-index:0;}.backed-flight.svelte-fkcyoy .icon-svg:where(.svelte-fkcyoy) {position:relative;z-index:1;}.backed-circle.svelte-fkcyoy {background:#ffffff;color:#0b0a0c;border-radius:50%;padding:0.06em;box-shadow:0 0 0 0.7px rgba(11, 10, 12, 0.8);}.backed-diamond.svelte-fkcyoy,
  .inline-diamond.svelte-fkcyoy {color:#0b0a0c;}.clan-halo.svelte-fkcyoy {color:#0b0a0c;}.icon-fallback.svelte-fkcyoy {display:inline-flex;align-items:center;justify-content:center;font-size:0.65em;font-weight:700;text-transform:uppercase;background:#1b191b;color:#ede8e0;border:1px solid #463f43;border-radius:2px;line-height:1;}`
};
function be(e, t) {
  Hr(t, !0), ss(e, _u);
  let n = B(t, "kind"), r = B(t, "code", 7, ""), i = B(t, "count", 7, 1), s = B(t, "superior", 7, !1), l = B(t, "size", 7, "1em"), a = B(t, "backed", 7, !1), f = B(t, "halo", 7, !1), u = B(t, "title", 7, ""), c = B(t, "assets", 7, null), d = /* @__PURE__ */ F(() => n() === "flight" || n() === "disc" && (r().toLowerCase() === "fli" || r().toLowerCase() === "flight")), _ = /* @__PURE__ */ F(() => n() === "disc" && Sf(r())), E = /* @__PURE__ */ F(() => !o(_) && !o(d) && (n() === "disc" && !s() || n() === "type")), y = /* @__PURE__ */ F(() => !o(_) && !o(d) && s() && n() === "disc"), w = /* @__PURE__ */ F(() => n() === "type" && (r() === "Event" || r() === "Conviction") ? Bf(r(), c()) : null), p = /* @__PURE__ */ F(() => o(w) ? null : o(d) ? Fs("flight", !1, c()) : n() === "directed" ? Os("directed", c()) : n() === "disc" ? Fs(r(), s(), c()) : n() === "clan" ? r() ? If(r(), c()) : null : n() === "path" ? r() ? Of(r(), c()) : null : n() === "type" ? r() ? Is(r(), c()) : null : n() === "conviction" ? Is("Conviction", c()) : n() === "adv" || n() === "burn" || n() === "merged" ? Os(n(), c()) : null), R = /* @__PURE__ */ F(() => n() === "type" && r() === "Power" ? "power" : n() === "disc" && !s() && !o(_) && !o(d) || n() === "type"), v = /* @__PURE__ */ $e(null);
  Br(() => {
    const m = o(p), O = o(R);
    if (!m) {
      ge(v, null);
      return;
    }
    const le = su(m, O);
    if (le) {
      ge(v, le, !0);
      return;
    }
    let ne = !0;
    return iu(m, O).then((Se) => {
      ne && ge(v, Se, !0);
    }), () => {
      ne = !1;
    };
  });
  var S = {
    get kind() {
      return n();
    },
    set kind(m) {
      n(m), I();
    },
    get code() {
      return r();
    },
    set code(m = "") {
      r(m), I();
    },
    get count() {
      return i();
    },
    set count(m = 1) {
      i(m), I();
    },
    get superior() {
      return s();
    },
    set superior(m = !1) {
      s(m), I();
    },
    get size() {
      return l();
    },
    set size(m = "1em") {
      l(m), I();
    },
    get backed() {
      return a();
    },
    set backed(m = !1) {
      a(m), I();
    },
    get halo() {
      return f();
    },
    set halo(m = !1) {
      f(m), I();
    },
    get title() {
      return u();
    },
    set title(m = "") {
      u(m), I();
    },
    get assets() {
      return c();
    },
    set assets(m = null) {
      c(m), I();
    }
  }, D = cn(), K = Et(D);
  {
    var T = (m) => {
      var O = lu();
      let le;
      var ne = Oe(O);
      q(() => {
        Ne(O, "title", u() || r()), le = $t(O, "", le, { width: l(), height: l() }), Ne(ne, "src", o(w));
      }), b(m, O);
    }, ve = (m) => {
      var O = uu(), le = X(O);
      {
        var ne = (Ee) => {
          var xe = au(), tt = Oe(xe, !0);
          q(() => Re(tt, i())), b(Ee, xe);
        };
        ie(le, (Ee) => {
          i() > 1 && Ee(ne);
        });
      }
      var Se = se(le, 2);
      {
        var ke = (Ee) => {
          var xe = ou();
          let tt;
          var He = X(xe);
          mr(He, () => o(v).inner, !0), $(He), $(xe), q(() => {
            tt = $t(xe, "", tt, { width: l(), height: l() }), Ne(He, "viewBox", o(v).viewBox);
          }), b(Ee, xe);
        }, pt = (Ee) => {
          var xe = fu();
          b(Ee, xe);
        };
        ie(Se, (Ee) => {
          o(v) ? Ee(ke) : Ee(pt, -1);
        });
      }
      $(O), q(() => {
        Ne(O, "title", u() || `${i()} Conviction`), Ne(O, "aria-label", `${i()} Conviction`);
      }), b(m, O);
    }, Z = (m) => {
      var O = hu();
      let le, ne;
      var Se = X(O), ke = X(Se);
      {
        var pt = (re) => {
          var we = cu();
          b(re, we);
        };
        ie(ke, (re) => {
          n() === "directed" && re(pt);
        });
      }
      var Ee = se(ke);
      {
        var xe = (re) => {
          var we = du(), nt = se(Et(we));
          mr(nt, () => o(v).inner, !0), $(nt), q(() => $t(nt, `color: #0b0a0c; stroke: #ffffff; stroke-width: ${a() ? 104 : 84}; stroke-linejoin: miter; stroke-miterlimit: 2; paint-order: stroke fill;`)), b(re, we);
        }, tt = (re) => {
          var we = vu();
          mr(we, () => o(v).inner, !0), $(we), b(re, we);
        }, He = (re) => {
          var we = cn(), nt = Et(we);
          mr(nt, () => o(v).inner, void 0, !0), b(re, we);
        };
        ie(Ee, (re) => {
          o(y) ? re(xe) : f() && (n() === "clan" || n() === "path") ? re(tt, 1) : re(He, -1);
        });
      }
      $(Se), $(O), q(() => {
        le = lt(O, 1, "icon-wrap svelte-fkcyoy", null, le, {
          "backed-circle": a() && o(_),
          "inline-circle": !a() && o(_),
          "backed-flight": a() && o(d),
          "backed-square": a() && o(E),
          "inline-square": !a() && o(E),
          "backed-diamond": a() && o(y),
          "inline-diamond": !a() && o(y),
          "clan-halo": f() && (n() === "clan" || n() === "path")
        }), Ne(O, "title", u() || (o(d) ? "Flight" : n() === "directed" ? "Directed action" : r())), ne = $t(O, "", ne, { width: l(), height: l() }), Ne(Se, "viewBox", o(v).viewBox);
      }), b(m, O);
    }, Le = (m) => {
      var O = pu();
      let le;
      var ne = Oe(O, !0);
      q(
        (Se) => {
          Ne(O, "title", u() || r()), le = $t(O, "", le, { width: l(), height: l() }), Re(ne, Se);
        },
        [() => r().slice(0, 3)]
      ), b(m, O);
    };
    ie(K, (m) => {
      o(w) ? m(T) : n() === "conviction" ? m(ve, 1) : o(v) ? m(Z, 2) : r() && m(Le, 3);
    });
  }
  return b(e, D), Kr(S);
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
var gu = /* @__PURE__ */ Y('<img class="card-back-img svelte-144g258" draggable="false" decoding="async"/>'), Eu = /* @__PURE__ */ Y('<img alt="" loading="lazy" decoding="async"/>'), yu = /* @__PURE__ */ Y('<span class="adv-tag svelte-144g258">ADV</span>'), mu = /* @__PURE__ */ Y('<div class="crypt-clan svelte-144g258"><!></div>'), bu = /* @__PURE__ */ Y('<div class="crypt-path svelte-144g258"><!></div>'), wu = /* @__PURE__ */ Y('<div class="crypt-group svelte-144g258"> </div>'), Ps = /* @__PURE__ */ Y("<div><!></div>"), Cu = /* @__PURE__ */ Y("<div></div>"), qs = /* @__PURE__ */ Y('<strong class="svelte-144g258"> </strong>'), Ys = /* @__PURE__ */ Y('<em class="svelte-144g258"> </em>'), Ru = /* @__PURE__ */ Y('<p class="rules-para crypt-para svelte-144g258"></p>'), Tu = /* @__PURE__ */ Y('<div class="capacity-num-slot svelte-144g258"><span class="capacity-num svelte-144g258"> </span></div>'), Au = /* @__PURE__ */ Y('<!> <!> <!> <!> <div class="crypt-textbox svelte-144g258"><div class="cap-float-spacer svelte-144g258"></div> <div class="cap-float-clearance svelte-144g258"></div> <!></div> <!>', 1), Su = /* @__PURE__ */ Y("<span> </span>"), Du = /* @__PURE__ */ Y('<span class="vote-sub svelte-144g258"> </span>'), zs = /* @__PURE__ */ Y("<div><!> <!></div>"), Nu = /* @__PURE__ */ Y('<div class="lib-type-group svelte-144g258"><!> <!></div>'), br = /* @__PURE__ */ Y('<div class="lib-icon-item svelte-144g258"><!></div>'), ku = /* @__PURE__ */ Y('<div class="lib-mid-col svelte-144g258"><!> <!> <!> <!></div>'), xu = /* @__PURE__ */ Y('<div><img alt="" class="cost-bg svelte-144g258" draggable="false"/> <span class="cost-num svelte-144g258"> </span></div>'), Fu = /* @__PURE__ */ Y('<div class="lib-cost cost-conviction svelte-144g258"><span class="cost-num svelte-144g258"> </span></div>'), Iu = /* @__PURE__ */ Y("<p></p>"), Ou = /* @__PURE__ */ Y('<div></div> <!> <!> <div class="lib-textbox svelte-144g258"></div>', 1), $u = /* @__PURE__ */ Y('<div class="card-footer svelte-144g258"><span class="footer-illus svelte-144g258"><!></span> <span class="footer-copy svelte-144g258"> </span></div>'), Bu = /* @__PURE__ */ Y('<div class="card-face-frame svelte-144g258"><div><!></div> <img alt="" class="layer-frame svelte-144g258" draggable="false" decoding="async"/> <div class="layer-overlay svelte-144g258"><div class="card-title svelte-144g258"><span class="title-text svelte-144g258"> </span> <!></div> <!> <!></div></div>'), Lu = /* @__PURE__ */ Y('<div class="card-loading svelte-144g258"><span> </span></div>');
const Mu = {
  hash: "svelte-144g258",
  code: `.vtes-card-face.svelte-144g258 {position:relative;border-radius:5.0% / 3.6%;overflow:hidden;background:#060507;container-type:inline-size;flex-shrink:0;}.card-face-frame.svelte-144g258 {position:absolute;inset:2.3% 3.2%;border-radius:2.4% / 1.7%;overflow:hidden;background:#0b0a0c;container-type:inline-size;}.card-back-img.svelte-144g258 {display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;}.card-loading.svelte-144g258 {width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#1a1719;border:1px solid #463f43;color:#a89f98;font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-size:11cqw;padding:6%;text-align:center;box-sizing:border-box;}.layer-art.svelte-144g258 {position:absolute;overflow:hidden;background:#141214;z-index:1;}.layer-art.art-crypt.svelte-144g258 {left:18.4%;top:8.5%;width:77.8%;height:70.8%;}.layer-art.art-library.svelte-144g258 {left:17.6%;top:8.3%;width:79.8%;height:49.2%;}.art-img.svelte-144g258 {display:block;position:absolute;pointer-events:none;}.art-img.art-precrop.svelte-144g258 {inset:0;width:100%;height:100%;object-fit:cover;}.art-img.art-scan-crypt.svelte-144g258 {width:138.76%;height:154.32%;left:-28.29%;top:-17.59%;max-width:none;}.art-img.art-scan-lib.svelte-144g258 {width:138.76%;height:223.21%;left:-28.68%;top:-25.45%;max-width:none;}.layer-frame.svelte-144g258 {position:absolute;inset:0;width:100%;height:100%;object-fit:fill;z-index:2;pointer-events:none;}.layer-overlay.svelte-144g258 {position:absolute;inset:0;z-index:3;pointer-events:none;}.card-title.svelte-144g258 {position:absolute;left:2.8%;right:1.8%;top:1.0%;height:7.2%;display:flex;align-items:center;gap:1.6cqw;font-family:var(--vtes-font-title, var(--font-title, 'Philosopher', Georgia, serif));font-weight:700;font-size:7.8cqw;line-height:1.12;color:#faf7f2;text-shadow:0 1px 2px rgba(0, 0, 0, 0.98),
      0 0 3px rgba(0, 0, 0, 0.92);white-space:nowrap;overflow:hidden;}.vtes-card-face.is-miniature.svelte-144g258 .card-title:where(.svelte-144g258) {font-size:8.6cqw;}.title-text.svelte-144g258 {min-width:0;overflow:hidden;text-overflow:ellipsis;}.adv-tag.svelte-144g258 {font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-size:4.2cqw;font-weight:700;padding:0.4cqw 1.4cqw;border-radius:2px;background:rgba(168, 28, 40, 0.9);color:#fff;flex-shrink:0;}.crypt-clan.svelte-144g258 {position:absolute;left:2.0%;top:10.6%;width:11.0%;aspect-ratio:1;}.crypt-path.svelte-144g258 {position:absolute;left:0.7%;top:23.8%;width:13.6%;aspect-ratio:1;}.crypt-group.svelte-144g258 {position:absolute;left:18.6%;top:75.4%;font-family:var(--vtes-font-number, var(--font-number, 'Poppins', system-ui, sans-serif));font-weight:800;font-size:5.0cqw;line-height:1;color:#f6f2ea;text-shadow:0 1px 2px rgba(0, 0, 0, 0.95),
      0 0 2px rgba(0, 0, 0, 0.9);}.crypt-discs.svelte-144g258 {position:absolute;left:2.5%;top:22%;bottom:9.2%;width:10.0%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2.8cqw;}.crypt-discs.has-path.svelte-144g258 {top:35.5%;}.crypt-discs.discs-compact.svelte-144g258 {gap:2.0cqw;}.disc-item.svelte-144g258 {width:96%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;}.disc-item.disc-sup.svelte-144g258 {width:96%;margin:0.45cqw 0;}.disc-item.disc-gained.svelte-144g258 {filter:drop-shadow(0 0 2.5px rgba(242, 185, 80, 0.92));}.crypt-textbox.svelte-144g258 {position:absolute;left:18.6%;right:4.5%;top:80.8%;bottom:3.6%;padding:var(--pad-y) var(--pad-x);color:#050405;font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-size:calc(4.75cqw * var(--font-scale));font-weight:500;line-height:1.12;text-align:left;overflow:hidden;-webkit-font-smoothing:auto;box-sizing:border-box;}.cap-float-spacer.svelte-144g258 {float:right;width:0;height:68%;}.cap-float-clearance.svelte-144g258 {float:right;clear:right;width:11.5%;height:28%;}.capacity-num-slot.svelte-144g258 {position:absolute;left:86.8%;top:90.0%;width:12.6%;height:7.4%;display:flex;align-items:center;justify-content:center;}.capacity-num.svelte-144g258 {font-family:var(--vtes-font-number, var(--font-number, 'Poppins', system-ui, sans-serif));font-weight:800;font-size:6.5cqw;letter-spacing:-0.04em;line-height:1;color:#ffffff;text-shadow:0 1px 2px rgba(0, 0, 0, 0.95),
      0 0 2px rgba(0, 0, 0, 0.85);font-variant-numeric:tabular-nums;}.lib-type-col.svelte-144g258 {position:absolute;left:1.6%;top:12.6%;width:11.2%;display:flex;flex-direction:column;align-items:center;gap:2.2cqw;}.lib-type-col.is-master-only.svelte-144g258 {top:15.8%;}.lib-type-group.svelte-144g258 {width:100%;display:flex;flex-direction:column;align-items:center;gap:1.2cqw;}.lib-mid-col.svelte-144g258 {position:absolute;left:1.6%;top:50%;transform:translateY(-50%);width:11.2%;display:flex;flex-direction:column;align-items:center;gap:2.0cqw;}.lib-icon-item.svelte-144g258 {width:96%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;}.lib-icon-item.is-event-icon.svelte-144g258 {width:100%;height:15.8cqw;aspect-ratio:auto;}.lib-type-text.svelte-144g258 {display:flex;flex-direction:column;align-items:center;text-align:center;font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-weight:700;font-size:2.35cqw;line-height:1.15;letter-spacing:0.01em;color:#f0ebe3;text-shadow:0 1px 2px rgba(0, 0, 0, 0.98),
      0 0 2px rgba(0, 0, 0, 0.95);margin-top:0.6cqw;max-width:100%;}.lib-type-text.type-label-long.svelte-144g258 {font-size:1.8cqw;letter-spacing:-0.02em;}.vote-sub.svelte-144g258 {font-size:2.8cqw;font-weight:700;margin-top:1.4cqw;color:#ffffff;}.lib-cost.svelte-144g258 {position:absolute;left:1.6%;bottom:4.2%;width:11.2%;aspect-ratio:0.56;display:flex;align-items:center;justify-content:center;}.cost-bg.svelte-144g258 {position:absolute;inset:0;width:100%;height:100%;object-fit:contain;}.cost-num.svelte-144g258 {position:absolute;left:50%;top:50%;transform:translate(-50%, -50%);z-index:1;font-family:var(--vtes-font-number, var(--font-number, 'Poppins', system-ui, sans-serif));font-weight:900;font-size:6.2cqw;line-height:1;font-variant-numeric:tabular-nums;color:#ffffff;text-shadow:0 1px 2px rgba(0, 0, 0, 0.95),
      0 0 2px rgba(0, 0, 0, 0.9);}.lib-cost.cost-blood.svelte-144g258 .cost-num:where(.svelte-144g258) {top:68%;font-size:7.2cqw;font-weight:800;}.lib-cost.cost-pool.svelte-144g258 {left:0.7%;bottom:3.4%;width:13.4%;aspect-ratio:0.51;}.lib-cost.cost-pool.svelte-144g258 .cost-num:where(.svelte-144g258) {top:71.5%;font-size:5.4cqw;font-weight:800;color:#0b0a0c;text-shadow:none;}.lib-cost.cost-conviction.svelte-144g258 {aspect-ratio:1;border-radius:50%;background:radial-gradient(circle, #d6b669 0%, #806328 100%);border:1px solid #121011;}.lib-textbox.svelte-144g258 {position:absolute;left:18.6%;right:4.4%;top:63.2%;bottom:4.0%;padding:var(--pad-y) var(--pad-x);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:#050405;font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-size:calc(5.25cqw * var(--font-scale));line-height:1.18;overflow:hidden;gap:0.34em;-webkit-font-smoothing:auto;box-sizing:border-box;}.rules-para.svelte-144g258 {margin:0;width:100%;font-weight:500;color:#050405;text-shadow:0 0 0.12px rgba(0, 0, 0, 0.3);}.rules-para.para-req.svelte-144g258,
  .rules-para.para-sup.svelte-144g258,
  .rules-para.svelte-144g258 strong:where(.svelte-144g258) {font-weight:700;text-shadow:0 0 0.4px rgba(0, 0, 0, 0.72),
      0.22px 0 0 rgba(0, 0, 0, 0.55);}.rules-para.para-inf.svelte-144g258 {font-weight:500;}.rules-para.svelte-144g258 em:where(.svelte-144g258) {font-style:italic;font-weight:500;}.card-footer.svelte-144g258 {position:absolute;left:18.5%;right:4.4%;bottom:0.45%;display:flex;align-items:flex-end;justify-content:space-between;gap:4cqw;font-family:var(--vtes-font-body, var(--font-body, 'Cabin', system-ui, sans-serif));font-size:2.8cqw;line-height:1;font-weight:600;color:rgba(242, 238, 232, 0.85);text-shadow:0 1px 1px #000;white-space:nowrap;}.footer-illus.svelte-144g258 {overflow:hidden;text-overflow:ellipsis;text-align:left;}.footer-copy.svelte-144g258 {flex-shrink:0;font-size:2.15cqw;text-align:right;}`
};
function ca(e, t) {
  Hr(t, !0), ss(e, Mu);
  let n = B(t, "card", 7, null), r = B(t, "cardId", 7, null), i = B(t, "name", 7, null), s = B(t, "width", 7, 244), l = B(t, "faceDown", 7, !1), a = B(t, "cryptBack", 7, !1), f = B(t, "detail", 7, "auto"), u = B(t, "lang", 7, null), c = B(t, "assets", 7, null), d = B(t, "catalog", 7, void 0), _ = B(t, "capacityOverride", 7, null), E = B(t, "disciplinesOverride", 7, null), y = B(t, "footer", 7, !0), w = B(t, "overlay"), p = /* @__PURE__ */ F(() => ti(c())), R = /* @__PURE__ */ F(() => d() === void 0 ? Pi() : d()), v = /* @__PURE__ */ F(() => n() ?? (o(R) ? os(r(), o(R)) ?? (i() ? sa(i(), o(R)) : void 0) : void 0) ?? null), S = /* @__PURE__ */ F(() => Math.round(s() * 7 / 5)), D = /* @__PURE__ */ F(() => f() === "miniature" || f() === "auto" && s() < 175), K = /* @__PURE__ */ F(() => {
    var g;
    return ((g = o(v)) == null ? void 0 : g.kind) === "Crypt";
  }), T = /* @__PURE__ */ F(() => o(v) ? la(o(v), u()) : { name: "", text: "" }), ve = /* @__PURE__ */ F(() => o(v) ? kf(o(v), o(p)) : ""), Z = /* @__PURE__ */ F(() => o(v) ? xf(o(v), o(p)) : null), Le = /* @__PURE__ */ F(() => !!(o(v) && o(K) && o(v).clan && !Df(o(v)))), m = /* @__PURE__ */ F(() => {
    var g;
    return o(K) ? E() ? [...E()] : aa((g = o(v)) == null ? void 0 : g.disciplines).map((L) => ({ ...L, gained: !1 })) : [];
  }), O = /* @__PURE__ */ F(() => {
    var L;
    return !o(v) || o(K) ? [] : (((L = o(v).discipline_requirement) == null ? void 0 : L.disciplines) ?? []).map((ue) => ({
      code: ue.toLowerCase(),
      superior: ue === ue.toUpperCase() && ue !== ue.toLowerCase()
    }));
  }), le = /* @__PURE__ */ F(() => !!(o(v) && !o(K) && o(v).types.length === 1 && o(v).types[0] === "Master")), ne = /* @__PURE__ */ F(() => {
    if (!o(v) || o(K)) return [];
    const g = [];
    for (const L of o(v).types)
      L === "Master" ? g.push({ icons: [], lines: ["MASTER"] }) : L === "Political Action" ? g.push({
        icons: ["Action", "Political Action"],
        lines: ["POLITICAL", "ACTION"],
        sub: "1 Vote"
      }) : L === "Power" ? g.push({ icons: ["Action", "Power"], lines: ["POWER", "ACTION"] }) : L === "Action Modifier" ? g.push({ icons: ["Action Modifier"], lines: ["ACTION", "MODIFIER"] }) : g.push({ icons: [L], lines: [L.toUpperCase()] });
    return g;
  }), Se = /* @__PURE__ */ F(() => o(v) ? Wf(o(T).text, o(v).kind) : []), ke = /* @__PURE__ */ F(() => o(v) ? Jf(o(T).text, o(v).kind) : { fontScale: 1, padXPct: 4.8, padYPct: 4.2, dense: !1 }), pt = /* @__PURE__ */ F(() => {
    var g;
    return _() ?? ((g = o(v)) == null ? void 0 : g.capacity) ?? null;
  }), Ee = /* @__PURE__ */ F(() => {
    var L;
    const g = (L = o(v)) == null ? void 0 : L.group;
    return g ? g.toLowerCase() === "any" ? "ANY" : g.replace(/^G/i, "") : "";
  }), xe = /* @__PURE__ */ F(() => !o(D) && y() !== !1), tt = /* @__PURE__ */ F(() => typeof y() == "string" ? y() : "© Paradox Interactive AB"), He = /* @__PURE__ */ $e(null), re = /* @__PURE__ */ $e(null), we = /* @__PURE__ */ $e(null), nt = /* @__PURE__ */ $e(null), ri = /* @__PURE__ */ $e(null), ii = /* @__PURE__ */ $e(null), vr = /* @__PURE__ */ $e(null), hr = /* @__PURE__ */ $e(null);
  Br(() => {
    var rt;
    const g = o(He), L = o(re), ue = o(we), Ut = o(T).name, En = s(), Pt = o(D);
    if (!g || !L || !Ut || En <= 0) {
      ge(nt, null);
      return;
    }
    let Ke = !1;
    const qt = () => {
      if (Ke || !g || !L || g.clientWidth <= 0) return;
      const kt = Pt ? 8.6 : 7.8, _t = Pt ? 4.6 : 4.2, yn = ue && parseFloat(getComputedStyle(g).columnGap) || 0, rn = g.clientWidth - (ue ? ue.offsetWidth + yn : 0);
      if (rn <= 0) return;
      if (g.style.fontSize = `${kt}cqw`, L.scrollWidth <= rn) {
        ge(nt, kt, !0);
        return;
      }
      let xt = _t, Yt = kt;
      for (let pr = 0; pr < 8; pr++) {
        const Ln = (xt + Yt) / 2;
        g.style.fontSize = `${Ln.toFixed(3)}cqw`, L.scrollWidth <= rn ? xt = Ln : Yt = Ln;
      }
      const zt = Math.floor(Math.max(_t, xt - 0.08) * 100) / 100;
      g.style.fontSize = `${zt}cqw`, ge(nt, zt);
    };
    return qt(), typeof document < "u" && ((rt = document.fonts) != null && rt.ready) && document.fonts.ready.then(qt), () => {
      Ke = !0;
    };
  }), Br(() => {
    var qt, rt;
    const g = o(K) ? o(ri) : o(ii), L = ((qt = o(v)) == null ? void 0 : qt.id) ?? null, ue = o(T).text, Ut = s();
    if (!g || o(D) || !L || !ue || Ut < 150) {
      ge(vr, null), ge(hr, null);
      return;
    }
    let En = !1;
    const Pt = () => {
      if (En || !g || g.clientHeight <= 0) return;
      const kt = o(K) ? 2.4 : 2.8;
      let _t = kt, yn = 5.6;
      const rn = g.style.justifyContent;
      o(K) || (g.style.justifyContent = "flex-start");
      for (let Yt = 0; Yt < 9; Yt++) {
        const zt = (_t + yn) / 2;
        g.style.fontSize = `${zt.toFixed(3)}cqw`, g.scrollHeight <= g.clientHeight && g.scrollWidth <= g.clientWidth ? _t = zt : yn = zt;
      }
      o(K) || (g.style.justifyContent = rn);
      const xt = Math.floor(Math.max(kt, _t - 0.14) * 100) / 100;
      g.style.fontSize = `${xt}cqw`, o(K) ? ge(vr, xt) : ge(hr, xt);
    };
    Pt(), typeof document < "u" && ((rt = document.fonts) != null && rt.ready) && document.fonts.ready.then(Pt);
    const Ke = typeof MutationObserver < "u" ? new MutationObserver(() => {
      Pt();
    }) : null;
    return Ke == null || Ke.observe(g, { childList: !0, subtree: !0 }), () => {
      En = !0, Ke == null || Ke.disconnect();
    };
  });
  var da = {
    get card() {
      return n();
    },
    set card(g = null) {
      n(g), I();
    },
    get cardId() {
      return r();
    },
    set cardId(g = null) {
      r(g), I();
    },
    get name() {
      return i();
    },
    set name(g = null) {
      i(g), I();
    },
    get width() {
      return s();
    },
    set width(g = 244) {
      s(g), I();
    },
    get faceDown() {
      return l();
    },
    set faceDown(g = !1) {
      l(g), I();
    },
    get cryptBack() {
      return a();
    },
    set cryptBack(g = !1) {
      a(g), I();
    },
    get detail() {
      return f();
    },
    set detail(g = "auto") {
      f(g), I();
    },
    get lang() {
      return u();
    },
    set lang(g = null) {
      u(g), I();
    },
    get assets() {
      return c();
    },
    set assets(g = null) {
      c(g), I();
    },
    get catalog() {
      return d();
    },
    set catalog(g = void 0) {
      d(g), I();
    },
    get capacityOverride() {
      return _();
    },
    set capacityOverride(g = null) {
      _(g), I();
    },
    get disciplinesOverride() {
      return E();
    },
    set disciplinesOverride(g = null) {
      E(g), I();
    },
    get footer() {
      return y();
    },
    set footer(g = !0) {
      y(g), I();
    },
    get overlay() {
      return w();
    },
    set overlay(g) {
      w(g), I();
    }
  }, Bn = zs();
  let fs, us;
  var cs = X(Bn);
  {
    var va = (g) => {
      var L = gu();
      q(
        (ue) => {
          Ne(L, "src", ue), Ne(L, "alt", a() ? "Crypt card back" : "Library card back");
        },
        [() => Ff(a(), o(p))]
      ), b(g, L);
    }, ha = (g) => {
      var L = Bu(), ue = X(L);
      let Ut;
      var En = X(ue);
      {
        var Pt = (ce) => {
          var ye = Eu();
          let Fe;
          q(() => {
            Ne(ye, "src", o(Z).url), Fe = lt(ye, 1, "art-img svelte-144g258", null, Fe, {
              "art-precrop": o(Z).preCropped,
              "art-scan-crypt": !o(Z).preCropped && o(K),
              "art-scan-lib": !o(Z).preCropped && !o(K)
            });
          }), b(ce, ye);
        };
        ie(En, (ce) => {
          var ye;
          (ye = o(Z)) != null && ye.url && ce(Pt);
        });
      }
      $(ue);
      var Ke = se(ue, 2), qt = se(Ke, 2), rt = X(qt);
      let kt;
      var _t = X(rt), yn = Oe(_t, !0);
      qn(_t, (ce) => ge(re, ce), () => o(re));
      var rn = se(_t, 2);
      {
        var xt = (ce) => {
          var ye = yu();
          qn(ye, (Fe) => ge(we, Fe), () => o(we)), b(ce, ye);
        };
        ie(rn, (ce) => {
          o(v).advanced && ce(xt);
        });
      }
      $(rt), qn(rt, (ce) => ge(He, ce), () => o(He));
      var Yt = se(rt, 2);
      {
        var zt = (ce) => {
          var ye = Au(), Fe = Et(ye);
          {
            var mn = (G) => {
              var A = mu(), Q = X(A);
              be(Q, {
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
              }), $(A), b(G, A);
            };
            ie(Fe, (G) => {
              o(Le) && o(v).clan && G(mn);
            });
          }
          var sn = se(Fe, 2);
          {
            var Mn = (G) => {
              var A = bu(), Q = X(A);
              {
                let de = /* @__PURE__ */ F(() => `Path of ${o(v).path}`);
                be(Q, {
                  kind: "path",
                  get code() {
                    return o(v).path;
                  },
                  halo: !0,
                  size: "100%",
                  get title() {
                    return o(de);
                  },
                  get assets() {
                    return o(p);
                  }
                });
              }
              $(A), b(G, A);
            };
            ie(sn, (G) => {
              o(v).path && G(Mn);
            });
          }
          var ln = se(sn, 2);
          {
            var an = (G) => {
              var A = wu(), Q = Oe(A, !0);
              q(() => {
                Ne(A, "title", `Group ${o(Ee)}`), Re(Q, o(Ee));
              }), b(G, A);
            };
            ie(ln, (G) => {
              o(Ee) && G(an);
            });
          }
          var on = se(ln, 2);
          {
            var bn = (G) => {
              var A = Cu();
              let Q;
              st(A, 21, () => o(m), it, (de, M) => {
                var J = Ps();
                let ae;
                var De = X(J);
                {
                  let fe = /* @__PURE__ */ F(() => o(M).superior ? o(M).code.toUpperCase() : o(M).code);
                  be(De, {
                    kind: "disc",
                    get code() {
                      return o(M).code;
                    },
                    get superior() {
                      return o(M).superior;
                    },
                    backed: !0,
                    size: "100%",
                    get title() {
                      return o(fe);
                    },
                    get assets() {
                      return o(p);
                    }
                  });
                }
                $(J), q((fe) => ae = lt(J, 1, "disc-item svelte-144g258", null, ae, { "disc-sup": o(M).superior, "disc-gained": fe }), [() => !!o(M).gained]), b(de, J);
              }), $(A), q(
                (de) => Q = lt(A, 1, "crypt-discs svelte-144g258", null, Q, {
                  "has-path": de,
                  "discs-compact": o(m).length >= 6
                }),
                [() => !!o(v).path]
              ), b(G, A);
            };
            ie(on, (G) => {
              o(m).length > 0 && G(bn);
            });
          }
          var Vt = se(on, 2);
          let me;
          var W = se(X(Vt), 4);
          st(W, 17, () => o(Se), it, (G, A) => {
            var Q = Ru();
            st(Q, 21, () => o(A).tokens, it, (de, M) => {
              var J = cn(), ae = Et(J);
              {
                var De = (oe) => {
                  be(oe, {
                    kind: "directed",
                    size: "1.06em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, fe = (oe) => {
                  be(oe, {
                    kind: "disc",
                    get code() {
                      return o(M).code;
                    },
                    get superior() {
                      return o(M).superior;
                    },
                    size: "1.06em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, qe = (oe) => {
                  be(oe, {
                    kind: "type",
                    get code() {
                      return o(M).code;
                    },
                    size: "1.06em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, Ie = (oe) => {
                  be(oe, {
                    kind: "conviction",
                    get count() {
                      return o(M).count;
                    },
                    size: "1.15em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, Ft = (oe) => {
                  {
                    let gt = /* @__PURE__ */ F(() => o(M).icon === "flight" ? "1.32em" : "1.05em");
                    be(oe, {
                      get kind() {
                        return o(M).icon;
                      },
                      get size() {
                        return o(gt);
                      },
                      get assets() {
                        return o(p);
                      }
                    });
                  }
                }, ee = (oe) => {
                  var gt = qs(), si = Oe(gt, !0);
                  q(() => Re(si, o(M).text)), b(oe, gt);
                }, We = (oe) => {
                  var gt = Ys(), si = Oe(gt, !0);
                  q(() => Re(si, o(M).text)), b(oe, gt);
                }, Un = (oe) => {
                  var gt = pi();
                  q(() => Re(gt, o(M).text)), b(oe, gt);
                };
                ie(ae, (oe) => {
                  o(M).kind === "directed" ? oe(De) : o(M).kind === "disc" ? oe(fe, 1) : o(M).kind === "type" ? oe(qe, 2) : o(M).kind === "conviction" ? oe(Ie, 3) : o(M).kind === "icon" ? oe(Ft, 4) : o(M).kind === "bold" ? oe(ee, 5) : o(M).kind === "italic" ? oe(We, 6) : oe(Un, -1);
                });
              }
              b(de, J);
            }), $(Q), b(G, Q);
          }), $(Vt), qn(Vt, (G) => ge(ri, G), () => o(ri));
          var he = se(Vt, 2);
          {
            var Pe = (G) => {
              var A = Tu(), Q = X(A), de = Oe(Q, !0);
              $(A), q(() => {
                Ne(A, "title", `Capacity ${o(pt)}`), Re(de, o(pt));
              }), b(G, A);
            };
            ie(he, (G) => {
              o(pt) != null && G(Pe);
            });
          }
          q(() => me = $t(Vt, "", me, {
            "--font-scale": o(ke).fontScale,
            "--pad-x": `${o(ke).padXPct}%`,
            "--pad-y": `${o(ke).padYPct}%`,
            "font-size": o(vr) != null ? `${o(vr)}cqw` : void 0
          })), b(ce, ye);
        }, pr = (ce) => {
          var ye = Ou(), Fe = Et(ye);
          let mn;
          st(Fe, 21, () => o(ne), it, (me, W) => {
            var he = Nu(), Pe = X(he);
            st(Pe, 17, () => o(W).icons, it, (Q, de) => {
              var M = Ps();
              let J;
              var ae = X(M);
              be(ae, {
                kind: "type",
                get code() {
                  return o(de);
                },
                backed: !0,
                size: "100%",
                get title() {
                  return o(de);
                },
                get assets() {
                  return o(p);
                }
              }), $(M), q(() => J = lt(M, 1, "lib-icon-item svelte-144g258", null, J, { "is-event-icon": o(de) === "Event" })), b(Q, M);
            });
            var G = se(Pe, 2);
            {
              var A = (Q) => {
                var de = zs();
                let M;
                var J = X(de);
                st(J, 17, () => o(W).lines, it, (fe, qe) => {
                  var Ie = Su(), Ft = Oe(Ie, !0);
                  q(() => Re(Ft, o(qe))), b(fe, Ie);
                });
                var ae = se(J, 2);
                {
                  var De = (fe) => {
                    var qe = Du(), Ie = Oe(qe, !0);
                    q(() => Re(Ie, o(W).sub)), b(fe, qe);
                  };
                  ie(ae, (fe) => {
                    o(W).sub && fe(De);
                  });
                }
                $(de), q((fe) => M = lt(de, 1, "lib-type-text svelte-144g258", null, M, { "type-label-long": fe }), [() => o(W).lines.some((fe) => fe.length >= 9)]), b(Q, de);
              };
              ie(G, (Q) => {
                o(D) || Q(A);
              });
            }
            $(he), b(me, he);
          }), $(Fe);
          var sn = se(Fe, 2);
          {
            var Mn = (me) => {
              var W = ku(), he = X(W);
              {
                var Pe = (J) => {
                  var ae = cn(), De = Et(ae);
                  st(De, 17, () => o(v).clan_requirement.slice(0, 2), it, (fe, qe) => {
                    var Ie = br(), Ft = X(Ie);
                    be(Ft, {
                      kind: "clan",
                      get code() {
                        return o(qe);
                      },
                      halo: !0,
                      size: "100%",
                      get title() {
                        return o(qe);
                      },
                      get assets() {
                        return o(p);
                      }
                    }), $(Ie), b(fe, Ie);
                  }), b(J, ae);
                };
                ie(he, (J) => {
                  o(v).clan_requirement && o(v).clan_requirement.length > 0 && J(Pe);
                });
              }
              var G = se(he, 2);
              {
                var A = (J) => {
                  var ae = cn(), De = Et(ae);
                  st(De, 17, () => o(v).path_requirement.slice(0, 2), it, (fe, qe) => {
                    var Ie = br(), Ft = X(Ie);
                    {
                      let ee = /* @__PURE__ */ F(() => `Path of ${o(qe)}`);
                      be(Ft, {
                        kind: "path",
                        get code() {
                          return o(qe);
                        },
                        halo: !0,
                        size: "100%",
                        get title() {
                          return o(ee);
                        },
                        get assets() {
                          return o(p);
                        }
                      });
                    }
                    $(Ie), b(fe, Ie);
                  }), b(J, ae);
                };
                ie(G, (J) => {
                  o(v).path_requirement && o(v).path_requirement.length > 0 && J(A);
                });
              }
              var Q = se(G, 2);
              st(Q, 17, () => o(O), it, (J, ae) => {
                var De = br(), fe = X(De);
                be(fe, {
                  kind: "disc",
                  get code() {
                    return o(ae).code;
                  },
                  get superior() {
                    return o(ae).superior;
                  },
                  backed: !0,
                  size: "100%",
                  get title() {
                    return o(ae).code;
                  },
                  get assets() {
                    return o(p);
                  }
                }), $(De), b(J, De);
              });
              var de = se(Q, 2);
              {
                var M = (J) => {
                  var ae = br(), De = X(ae);
                  be(De, {
                    kind: "burn",
                    size: "100%",
                    title: "Burn option",
                    get assets() {
                      return o(p);
                    }
                  }), $(ae), b(J, ae);
                };
                ie(de, (J) => {
                  o(v).burn_option && J(M);
                });
              }
              $(W), b(me, W);
            };
            ie(sn, (me) => {
              var W, he;
              (o(O).length > 0 || (((W = o(v).clan_requirement) == null ? void 0 : W.length) ?? 0) > 0 || (((he = o(v).path_requirement) == null ? void 0 : he.length) ?? 0) > 0 || o(v).burn_option) && me(Mn);
            });
          }
          var ln = se(sn, 2);
          {
            var an = (me) => {
              var W = xu();
              let he;
              var Pe = X(W), G = se(Pe, 2), A = Oe(G, !0);
              $(W), q(
                (Q) => {
                  he = lt(W, 1, "lib-cost svelte-144g258", null, he, {
                    "cost-blood": o(v).cost.type === "Blood",
                    "cost-pool": o(v).cost.type === "Pool"
                  }), Ne(W, "title", `${o(v).cost.value} ${o(v).cost.type}`), Ne(Pe, "src", Q), Re(A, o(v).cost.value);
                },
                [() => $f(o(v).cost.type, o(p))]
              ), b(me, W);
            }, on = (me) => {
              var W = Fu(), he = X(W), Pe = Oe(he, !0);
              $(W), q(() => {
                Ne(W, "title", `${o(v).cost.value} Conviction`), Re(Pe, o(v).cost.value);
              }), b(me, W);
            };
            ie(ln, (me) => {
              o(v).cost && (o(v).cost.type === "Blood" || o(v).cost.type === "Pool") ? me(an) : o(v).cost && o(v).cost.type === "Conviction" && me(on, 1);
            });
          }
          var bn = se(ln, 2);
          let Vt;
          st(bn, 21, () => o(Se), it, (me, W) => {
            var he = Iu();
            let Pe;
            st(he, 21, () => o(W).tokens, it, (G, A) => {
              var Q = cn(), de = Et(Q);
              {
                var M = (ee) => {
                  be(ee, {
                    kind: "directed",
                    size: "1.08em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, J = (ee) => {
                  be(ee, {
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
                }, ae = (ee) => {
                  be(ee, {
                    kind: "type",
                    get code() {
                      return o(A).code;
                    },
                    size: "1.08em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, De = (ee) => {
                  be(ee, {
                    kind: "conviction",
                    get count() {
                      return o(A).count;
                    },
                    size: "1.18em",
                    get assets() {
                      return o(p);
                    }
                  });
                }, fe = (ee) => {
                  {
                    let We = /* @__PURE__ */ F(() => o(A).icon === "flight" ? "1.32em" : "1.06em");
                    be(ee, {
                      get kind() {
                        return o(A).icon;
                      },
                      get size() {
                        return o(We);
                      },
                      get assets() {
                        return o(p);
                      }
                    });
                  }
                }, qe = (ee) => {
                  var We = qs(), Un = Oe(We, !0);
                  q(() => Re(Un, o(A).text)), b(ee, We);
                }, Ie = (ee) => {
                  var We = Ys(), Un = Oe(We, !0);
                  q(() => Re(Un, o(A).text)), b(ee, We);
                }, Ft = (ee) => {
                  var We = pi();
                  q(() => Re(We, o(A).text)), b(ee, We);
                };
                ie(de, (ee) => {
                  o(A).kind === "directed" ? ee(M) : o(A).kind === "disc" ? ee(J, 1) : o(A).kind === "type" ? ee(ae, 2) : o(A).kind === "conviction" ? ee(De, 3) : o(A).kind === "icon" ? ee(fe, 4) : o(A).kind === "bold" ? ee(qe, 5) : o(A).kind === "italic" ? ee(Ie, 6) : ee(Ft, -1);
                });
              }
              b(G, Q);
            }), $(he), q(() => Pe = lt(he, 1, "rules-para lib-para svelte-144g258", null, Pe, {
              "para-req": o(W).style === "requirement",
              "para-inf": o(W).style === "inferior",
              "para-sup": o(W).style === "superior"
            })), b(me, he);
          }), $(bn), qn(bn, (me) => ge(ii, me), () => o(ii)), q(() => {
            mn = lt(Fe, 1, "lib-type-col svelte-144g258", null, mn, { "is-master-only": o(le) }), Vt = $t(bn, "", Vt, {
              "--font-scale": o(ke).fontScale,
              "--pad-x": `${o(ke).padXPct}%`,
              "--pad-y": `${o(ke).padYPct}%`,
              "font-size": o(hr) != null ? `${o(hr)}cqw` : void 0
            });
          }), b(ce, ye);
        };
        ie(Yt, (ce) => {
          o(K) ? ce(zt) : ce(pr, -1);
        });
      }
      var Ln = se(Yt, 2);
      {
        var Ea = (ce) => {
          var ye = $u(), Fe = X(ye), mn = X(Fe);
          {
            var sn = (an) => {
              var on = pi();
              q(() => Re(on, `Illus. ${o(v).artists[o(v).artists.length - 1] ?? ""}`)), b(an, on);
            };
            ie(mn, (an) => {
              o(v).artists && o(v).artists.length > 0 && an(sn);
            });
          }
          $(Fe);
          var Mn = se(Fe, 2), ln = Oe(Mn, !0);
          $(ye), q(() => Re(ln, o(tt))), b(ce, ye);
        };
        ie(Ln, (ce) => {
          o(xe) && ce(Ea);
        });
      }
      $(qt), $(L), q(() => {
        Ut = lt(ue, 1, "layer-art svelte-144g258", null, Ut, { "art-crypt": o(K), "art-library": !o(K) }), Ne(Ke, "src", o(ve)), kt = $t(rt, "", kt, {
          "font-size": o(nt) != null ? `${o(nt)}cqw` : void 0
        }), Re(yn, o(T).name);
      }), b(g, L);
    }, pa = (g) => {
      var L = Lu(), ue = X(L), Ut = Oe(ue, !0);
      $(L), q(() => Re(Ut, i() ?? (r() != null ? `#${r()}` : "?"))), b(g, L);
    };
    ie(cs, (g) => {
      l() ? g(va) : o(v) ? g(ha, 1) : g(pa, -1);
    });
  }
  var _a = se(cs, 2);
  {
    var ga = (g) => {
      var L = cn(), ue = Et(L);
      rf(ue, w), b(g, L);
    };
    ie(_a, (g) => {
      w() && g(ga);
    });
  }
  return $(Bn), q(() => {
    fs = lt(Bn, 1, "vtes-card-face svelte-144g258", null, fs, { "is-miniature": o(D) }), us = $t(Bn, "", us, { width: `${s()}px`, height: `${o(S)}px` });
  }), b(e, Bn), Kr(da);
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
var Uu = /* @__PURE__ */ Y('<div class="vtes-slot-overlay svelte-fn8rv7"><!></div>');
const Pu = {
  hash: "svelte-fn8rv7",
  code: ":host {display:inline-block;line-height:0;}.vtes-slot-overlay.svelte-fn8rv7 {position:absolute;inset:0;z-index:5;pointer-events:none;}.vtes-slot-overlay.svelte-fn8rv7 ::slotted(*) {pointer-events:auto;}"
};
function qu(e, t) {
  Hr(t, !0), ss(e, Pu);
  let n = B(t, "cardId", 7, null), r = B(t, "name", 7, null), i = B(t, "width", 7, 244), s = B(t, "faceDown", 7, !1), l = B(t, "cryptBack", 7, !1), a = B(t, "detail", 7, "auto"), f = B(t, "lang", 7, null), u = B(t, "noFooter", 7, !1), c = B(t, "footer", 7, null), d = B(t, "staticBase", 7, null), _ = B(t, "card", 7, null), E = B(t, "disciplines", 7, null), y = B(t, "capacity", 7, null), w = B(t, "assets", 7, null), p = /* @__PURE__ */ F(() => ti({
    ...d() ? { staticBaseUrl: d() } : {},
    ...w() ?? {}
  })), R = /* @__PURE__ */ $e(null);
  Br(() => {
    if (_() || s() || n() == null && !r()) return;
    const T = o(p).vtesJsonUrl, ve = Pi(T);
    if (ve) {
      ge(R, ve, !0);
      return;
    }
    ge(R, null);
    let Z = !0;
    return Vf({ url: T }).then((Le) => {
      Z && ge(R, Le, !0);
    }).catch(() => {
    }), () => {
      Z = !1;
    };
  });
  let v = /* @__PURE__ */ F(() => o(R) ?? Pi(o(p).vtesJsonUrl)), S = /* @__PURE__ */ F(() => _() ? _() : n() != null ? os(n(), o(v)) ?? null : r() ? sa(r(), o(v)) ?? null : null), D = /* @__PURE__ */ F(() => u() ? !1 : c() ? c() : !0);
  var K = {
    get cardId() {
      return n();
    },
    set cardId(T = null) {
      n(T), I();
    },
    get name() {
      return r();
    },
    set name(T = null) {
      r(T), I();
    },
    get width() {
      return i();
    },
    set width(T = 244) {
      i(T), I();
    },
    get faceDown() {
      return s();
    },
    set faceDown(T = !1) {
      s(T), I();
    },
    get cryptBack() {
      return l();
    },
    set cryptBack(T = !1) {
      l(T), I();
    },
    get detail() {
      return a();
    },
    set detail(T = "auto") {
      a(T), I();
    },
    get lang() {
      return f();
    },
    set lang(T = null) {
      f(T), I();
    },
    get noFooter() {
      return u();
    },
    set noFooter(T = !1) {
      u(T), I();
    },
    get footer() {
      return c();
    },
    set footer(T = null) {
      c(T), I();
    },
    get staticBase() {
      return d();
    },
    set staticBase(T = null) {
      d(T), I();
    },
    get card() {
      return _();
    },
    set card(T = null) {
      _(T), I();
    },
    get disciplines() {
      return E();
    },
    set disciplines(T = null) {
      E(T), I();
    },
    get capacity() {
      return y();
    },
    set capacity(T = null) {
      y(T), I();
    },
    get assets() {
      return w();
    },
    set assets(T = null) {
      w(T), I();
    }
  };
  {
    const T = (Le) => {
      var m = Uu(), O = X(m);
      cf(O, t, "default", {}), $(m), b(Le, m);
    };
    let ve = /* @__PURE__ */ F(() => i() || 244), Z = /* @__PURE__ */ F(() => a() || "auto");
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
        return o(ve);
      },
      get faceDown() {
        return s();
      },
      get cryptBack() {
        return l();
      },
      get detail() {
        return o(Z);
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
        return o(D);
      },
      overlay: T,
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
  mf as DEFAULT_STATIC_BASE_URL,
  nu as POWER_SQUARE_VIEWBOX,
  tu as TIGHT_SQUARE_VIEWBOX,
  xf as artUrlForCard,
  Uf as buildCardCatalog,
  Ff as cardBackUrl,
  Gu as cardDisplayName,
  Is as cardTypeSvgUrl,
  If as clanSvgUrl,
  ju as clearCardCatalog,
  Wu as clearSvgCache,
  Jf as computeTextMetrics,
  $f as costBadgeUrl,
  ti as createCardAssets,
  Fs as disciplineSvgUrl,
  ru as extractSvgMarkup,
  iu as fetchKrcgSvg,
  sa as findCardByName,
  Vu as formatClanId,
  eu as formatSectLabel,
  Df as frameHasBakedClanCrest,
  Nf as frameKeyForCard,
  kf as frameUrlForCard,
  Ku as gainedSectBadge,
  Pi as getCachedCatalog,
  su as getCachedSvg,
  os as getCard,
  la as getLocalizedCard,
  Os as iconSvgUrl,
  ra as isImbuedCard,
  Sf as isImbuedVirtue,
  Vf as loadCardCatalog,
  Wf as parseCardText,
  Of as pathSvgUrl,
  Qf as printedSectOf,
  Hu as resolveEffectiveDisciplines,
  ia as setCardCatalog,
  zf as slimCard,
  aa as sortCryptDisciplines,
  Bf as specialTypeIconUrl,
  fa as stripCardMarkup
};
